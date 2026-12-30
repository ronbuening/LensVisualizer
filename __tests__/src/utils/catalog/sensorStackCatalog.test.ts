/** Which camera stack a choice comes to: mounts, defaults, overrides, and every way a choice cannot be honoured. */
import { describe, expect, it } from "vitest";
import { buildLens, ingestLens } from "../../../../src/optics/buildLens.js";
import type { LensDataV2Input } from "../../../../src/types/lensDataV2.js";
import type { SensorStackPolicyData, SensorStackProfileData } from "../../../../src/types/sensorStack.js";
import { isLensMountId } from "../../../../src/utils/catalog/lensTaxonomy.js";
import type { LensMountId } from "../../../../src/utils/catalog/lensTaxonomy.js";
import {
  GLASS_COMPARISONS,
  resolveSensorStack,
  sensorStackOptions,
} from "../../../../src/utils/catalog/sensorStackCatalog.js";
import {
  SENSOR_STACK_MOUNT_DEFAULTS,
  SENSOR_STACK_MOUNTS_WITHOUT_DEFAULT,
  SENSOR_STACK_PROFILES,
  sensorStackProfile,
} from "../../../../src/utils/catalog/sensorStackProfiles.js";
import { parseSensorStackToken, sensorStackToken } from "../../../../src/utils/state/sensorStackToken.js";

const FOUR_MOUNTS: LensMountId[] = ["l-mount", "canon-rf", "fujifilm-x", "sony-fe"];
const INLINE: SensorStackProfileData = {
  name: "Synthetic body",
  kind: "measured",
  layers: [{ role: "coverGlass", thicknessMm: 1.2, nd: 1.5168, vd: 64.2, gapAfterMm: 0.8 }],
  sources: ["Synthetic"],
};

/** An APS-C prime with 20 mm of reviewed air behind it. */
function lens(policy: Partial<SensorStackPolicyData> = {}, mounts = FOUR_MOUNTS, extra: Partial<LensDataV2Input> = {}) {
  return ingestLens({
    schema: 2,
    key: "test-stack-catalog-lens",
    name: "Test lens",
    catalog: { lensMounts: mounts, imageFormat: "aps-c" },
    elements: [{ id: 1, name: "L1", label: "Element 1", type: "Biconvex Positive", nd: 1.5168, vd: 64.17 }],
    surfaces: [
      { label: "STO", R: "flat", d: 1 },
      { label: "1", R: 25, d: 3, sd: 6, medium: 1 },
      { label: "2", R: -25, d: 23, sd: 6 },
    ],
    focus: { closeFocusM: 0.6 },
    aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8] },
    sensorStack: { source: "air", note: "Synthetic", ...policy },
    layout: { yScFill: 0.55 },
    ...extra,
  }).prescription;
}

/** What a token comes to on a lens: the profile used, or the status or problem that stands in for one. */
function outcome(data: ReturnType<typeof lens>, token: string | null, mounts = data.catalog.lensMounts!) {
  const { lens: system, resolution } = resolveSensorStack(data, mounts, token);
  if (resolution.status === "simulated") return resolution.simulation.profileId;
  /* Everything but a simulation shows the source prescription itself. */
  expect(system).toBe(data);
  return resolution.status === "unavailable" ? resolution.problem : resolution.status;
}

describe("resolveSensorStack", () => {
  it("shows the source prescription without a choice", () => {
    expect(outcome(lens(), null)).toBe("source");
    expect(outcome(lens(), "not a token")).toBe("source");
  });

  it("asks for a mount instead of taking the first of several, unless the lens file names one", () => {
    expect(outcome(lens(), "auto.auto")).toBe("choose-mount");
    expect(outcome(lens({}, [...FOUR_MOUNTS].reverse()), "auto.auto")).toBe("choose-mount");
    expect(outcome(lens({ defaultMount: "fujifilm-x" }), "auto.auto")).toBe("fujifilm-x-design-v1");
    expect(outcome(lens({}, ["fujifilm-x"]), "auto.auto")).toBe("fujifilm-x-design-v1");
    /* The reader's mount outranks the lens file's. */
    expect(outcome(lens({ defaultMount: "fujifilm-x" }), "sony-fe.auto")).toBe("sony-e-aps-c-design-v1");
  });

  it("resolves each mount of a four-mount lens on its own evidence", () => {
    expect(FOUR_MOUNTS.map((mount) => outcome(lens(), `${mount}.auto`))).toEqual([
      "no-default",
      "no-default",
      "fujifilm-x-design-v1",
      "sony-e-aps-c-design-v1",
    ]);
    expect(outcome(lens(), "l-mount.panasonic-lumix-s-design-v1")).toBe("panasonic-lumix-s-design-v1");
    expect(outcome(lens(), "canon-rf.canon-eos-r6-teardown-v1")).toBe("canon-eos-r6-teardown-v1");
  });

  it("takes the mount default for the lens's image format", () => {
    const fullFrame = lens({}, ["sony-fe"], { catalog: { lensMounts: ["sony-fe"], imageFormat: "135-full-frame" } });
    expect(outcome(fullFrame, "sony-fe.auto")).toBe("sony-e-full-frame-design-v1");
  });

  it("prefers the lens file's mount override, then its own default, then the shared one; null ends the search", () => {
    const data = lens({
      profile: INLINE,
      byMount: { "sony-fe": "sony-e-aps-c-teardown-v1", "canon-rf": null },
    });
    expect(outcome(data, "sony-fe.auto")).toBe("sony-e-aps-c-teardown-v1");
    expect(outcome(data, "canon-rf.auto")).toBe("default-off");
    expect(outcome(data, "canon-rf.canon-eos-r6-teardown-v1")).toBe("canon-eos-r6-teardown-v1");
    expect(outcome(data, "l-mount.auto")).toBe("lens-file");
    expect(outcome(data, "l-mount.lens-file")).toBe("lens-file");
    expect(outcome(lens({ profile: null }), "fujifilm-x.auto")).toBe("default-off");
  });

  it("carries a lens file's own stack without a mount, as a fixed-lens camera needs", () => {
    const data = lens({ profile: INLINE }, [], { catalog: { imageFormat: "aps-c" } });
    expect(outcome(data, "auto.auto", [])).toBe("lens-file");
  });

  it("keeps a source's complete assembly unless a stack is named", () => {
    const { role: _role, ...plate } = INLINE.layers[0];
    const data = lens({ source: "assembly", plates: 1, note: undefined }, ["fujifilm-x"], {
      rearPlates: [
        { ...plate, identity: { role: "coverGlass", owner: "camera", basis: "stated", evidence: "Synthetic" } },
      ],
    });
    expect(outcome(data, "auto.auto")).toBe("source-stack");
    expect(outcome(data, "fujifilm-x.fujifilm-x-design-v1")).toBe("fujifilm-x-design-v1");
  });

  it("reports a stale or incompatible choice and never puts another camera in its place", () => {
    expect(outcome(lens(), "nikon-z.auto")).toBe("unknown-mount");
    expect(outcome(lens(), "no-such-mount.auto")).toBe("unknown-mount");
    expect(outcome(lens(), "sony-fe.retired-profile-v0")).toBe("unknown-profile");
    expect(outcome(lens(), "sony-fe.fujifilm-x-design-v1")).toBe("profile-mount");
    expect(outcome(lens(), "sony-fe.lens-file")).toBe("unknown-profile");
    expect(outcome(lens({ source: "unresolved" }), "sony-fe.auto")).toBe("unresolved");
    /* A converter that shares only some mounts narrows the choice. */
    expect(outcome(lens(), "sony-fe.auto", ["fujifilm-x"])).toBe("unknown-mount");
    expect(outcome(lens(), "auto.auto", ["fujifilm-x"])).toBe("fujifilm-x-design-v1");
  });
});

describe("sensorStackOptions", () => {
  it.each<[LensMountId, LensMountId]>([
    ["nikon-f", "nikon-z"],
    ["canon-ef", "canon-rf"],
    ["sony-a", "sony-fe"],
  ])("offers %s lenses the %s body profiles in one direction only", (mount, body) => {
    const data = lens({}, [mount]);
    const options = sensorStackOptions(data, [mount]);
    expect(options.mounts).toEqual([mount]);
    expect(outcome(data, "auto.auto")).toBe("no-default");
    const choices = options.profiles[mount]!;
    expect(choices.some((option) => option.isDefault)).toBe(false);
    expect(new Set(choices.map((option) => option.id)).size).toBe(choices.length);
    const adapted = choices.filter((option) => option.adaptedMount === body);
    const expected = SENSOR_STACK_PROFILES.filter(({ mounts }) => {
      const native = new Set<LensMountId>(mounts);
      return native.has(body) && !native.has(mount);
    });
    expect(adapted.length).toBeGreaterThan(0);
    expect(adapted.map((option) => option.id).sort()).toEqual(expected.map((profile) => profile.id).sort());
    for (const { id } of adapted) {
      expect(outcome(data, `${mount}.${id}.r`)).toBe(id);
      expect(outcome(data, `auto.${id}`)).toBe(id);
    }

    const mirrorless = lens({}, [body]);
    const native = sensorStackOptions(mirrorless, [body]).profiles[body]!;
    expect(native.every((option) => !option.adaptedMount)).toBe(true);
    expect(native.map((option) => option.id)).not.toContain("dslr-representative-v1");
    expect(outcome(mirrorless, `${body}.dslr-representative-v1`)).toBe("profile-mount");
    expect(outcome(mirrorless, "glass.dslr-representative-v1")).toBe("dslr-representative-v1");
  });

  it("orders both menus by maker and model number, including adapted and lens-file choices", () => {
    const data = lens({ profile: { ...INLINE, name: "nikon D91" } }, ["nikon-f"]);
    const choices = sensorStackOptions(data, ["nikon-f"]).profiles["nikon-f"]!;
    expect(GLASS_COMPARISONS.every((option) => !option.adaptedMount)).toBe(true);
    for (const options of [choices, GLASS_COMPARISONS]) {
      const names = options.map((option) => option.profile.name);
      expect(names).toEqual([...names].sort(new Intl.Collator("en", { numeric: true, sensitivity: "base" }).compare));
    }
  });

  it("explains an unreviewed lens without plates and a non-digital system", () => {
    expect(sensorStackOptions({ ...lens(), sensorStack: undefined }, FOUR_MOUNTS)).toMatchObject({
      refusal: "unreviewed",
    });
    expect(sensorStackOptions(lens({ source: "none" }), FOUR_MOUNTS)).toMatchObject({ refusal: "no-sensor" });
  });

  it("compares glass in verified film-plane air without implying a camera mount", () => {
    const film = lens({ source: "none", comparisonAir: true }, ["canon-fd"]);
    expect(outcome(film, null)).toBe("source");
    expect(sensorStackOptions(film, ["canon-fd"])).toMatchObject({ comparisonOnly: true, refusal: null });
    expect(outcome(film, "auto.auto")).toBe("no-sensor");
    expect(outcome(film, "glass.auto")).toBe("choose-glass");
    expect(outcome(film, "glass.nikon-z-design-v1.r")).toBe("nikon-z-design-v1");
    expect(outcome(film, "glass.retired-v1")).toBe("unknown-profile");
    expect(outcome(lens({ source: "none" }), "glass.nikon-z-design-v1")).toBe("no-sensor");
    expect(outcome(lens({ source: "unresolved" }), "glass.nikon-z-design-v1")).toBe("unresolved");
  });

  it("keeps film-era air on a shared mount until the reader chooses glass", () => {
    const film = lens({ source: "air" }, ["nikon-f"]);
    expect(outcome(film, null)).toBe("source");
    expect(outcome(film, "auto.auto")).toBe("no-default");
    expect(outcome(film, "nikon-f.dslr-representative-v1")).toBe("dslr-representative-v1");
    expect(outcome(film, "glass.nikon-z-design-v1")).toBe("nikon-z-design-v1");
    expect(resolveSensorStack(film, ["nikon-f"], null).lens.rearPlates ?? []).toEqual([]);
  });

  it("marks the profile that camera simulation would pick for each mount", () => {
    const options = sensorStackOptions(lens(), FOUR_MOUNTS)!;
    const marked = Object.fromEntries(
      FOUR_MOUNTS.map((mount) => [mount, options.profiles[mount]!.find((option) => option.isDefault)?.id]),
    );
    expect(marked).toEqual({
      "l-mount": undefined,
      "canon-rf": undefined,
      "fujifilm-x": "fujifilm-x-design-v1",
      "sony-fe": "sony-e-aps-c-design-v1",
    });
    expect(options.profiles["canon-rf"]!.length).toBeGreaterThan(0);
  });
});

describe("selection tokens", () => {
  it("round-trip every part and refuse other spellings", () => {
    for (const token of ["auto.auto", "sony-fe.auto", "auto.nikon-z-design-v1.r"]) {
      expect(sensorStackToken(parseSensorStackToken(token)!)).toBe(token);
    }
    for (const token of ["", "sony-fe", "sony-fe.", "sony-fe.auto.x", "a..b", `${"a".repeat(140)}.auto`]) {
      expect(parseSensorStackToken(token), token).toBeNull();
    }
  });
});

describe("the profile registry", () => {
  it("holds versioned ids, known mounts, positive layers and citations that validate as authored profiles", () => {
    const ids = SENSOR_STACK_PROFILES.map((profile) => profile.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const { id, mounts, ...profile } of SENSOR_STACK_PROFILES) {
      expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*-v\d+$/);
      expect(mounts.every(isLensMountId), id).toBe(true);
      const data = lens({ byMount: { "sony-fe": structuredClone(profile) as unknown as SensorStackProfileData } });
      expect(() => buildLens(data), id).not.toThrow();
    }
  });

  it("names a default only from the mount's own profiles, and never for a mount it calls unsettled", () => {
    for (const [mount, entry] of Object.entries(SENSOR_STACK_MOUNT_DEFAULTS)) {
      for (const id of [entry.profile, ...Object.values(entry.byFormat ?? {})]) {
        expect(sensorStackProfile(id)?.mounts, `${mount} ${id}`).toContain(mount);
      }
      expect(Object.keys(SENSOR_STACK_MOUNTS_WITHOUT_DEFAULT)).not.toContain(mount);
    }
  });
});

describe("authored sensor-stack validation", () => {
  const plate = { thicknessMm: 1, nd: 1.5168, vd: 64.2, gapAfterMm: 1, indexReference: "d" as const };
  const camera = { role: "coverGlass", owner: "camera", basis: "stated", evidence: "Synthetic" } as const;
  const errorsOf = (policy: unknown, rearPlates?: unknown) => {
    const source = lens();
    try {
      buildLens({ ...source, sensorStack: policy, ...(rearPlates ? { rearPlates } : {}) } as never);
      return "";
    } catch (error) {
      return String(error);
    }
  };

  it.each([
    ["comparison air on a camera lens", { source: "air", note: "x", comparisonAir: true }, undefined, /comparisonAir/],
    [
      "comparison air behind a plate of unknown ownership",
      { source: "none", note: "x", comparisonAir: true },
      [{ ...plate, identity: { ...camera, role: "protectiveWindow", owner: "unknown" } }],
      /comparisonAir/,
    ],
    ["an unknown source", { source: "maybe", note: "x" }, undefined, /sensorStack\.source must be one of/],
    ["an unknown field", { source: "air", note: "x", extra: 1 }, undefined, /sensorStack\.extra is not a known field/],
    ["a review without its grounds", { source: "air" }, undefined, /sensorStack\.note is required/],
    ["an assembly without plates", { source: "assembly" }, undefined, /sensorStack\.plates must count/],
    [
      "an assembly of unreviewed plates",
      { source: "assembly", plates: 1 },
      [plate],
      /identity is not a camera-owned sensor-stack layer/,
    ],
    [
      "a camera layer the assembly leaves out",
      { source: "assembly", plates: 1 },
      [
        { ...plate, identity: camera },
        { ...plate, identity: camera },
      ],
      /rearPlates\[0\] is a camera-owned sensor-stack layer that sensorStack\.plates leaves out/,
    ],
    [
      "camera glass behind declared air",
      { source: "air", note: "x" },
      [{ ...plate, identity: camera }],
      /rearPlates\[0\] is a camera-owned sensor-stack layer/,
    ],
    [
      "an identity without evidence",
      { source: "assembly", plates: 1 },
      [{ ...plate, identity: { ...camera, evidence: "" } }],
      /identity\.evidence must quote or describe/,
    ],
    [
      "a mount the lens lacks",
      { source: "air", note: "x", defaultMount: "nikon-z" },
      undefined,
      /defaultMount must be/,
    ],
    [
      "an unregistered profile",
      { source: "air", note: "x", profile: "no-such-profile" },
      undefined,
      /is not a registered sensor-stack profile/,
    ],
    [
      "non-finite partial dispersion in an inline profile",
      { source: "air", note: "x", profile: { ...INLINE, layers: [{ ...INLINE.layers[0], dPgF: Infinity }] } },
      undefined,
      /layers\[0\]\.dPgF must be finite/,
    ],
    [
      "a profile of another mount",
      { source: "air", note: "x", byMount: { "sony-fe": "fujifilm-x-design-v1" } },
      undefined,
      /does not stand for a camera of sony-fe/,
    ],
    [
      "a default where nothing can be simulated",
      { source: "unresolved", note: "x", profile: "fujifilm-x-design-v1" },
      undefined,
      /allows no simulation/,
    ],
  ])("refuses %s", (_name, policy, rearPlates, message) => {
    expect(errorsOf(policy, rearPlates)).toMatch(message);
  });

  it("does not require a review: absent metadata stays valid", () => {
    expect(errorsOf(undefined, [plate])).toBe("");
  });
});

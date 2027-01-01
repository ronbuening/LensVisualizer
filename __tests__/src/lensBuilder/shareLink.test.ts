// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it } from "vitest";
import { createTemplate } from "../../../src/lensBuilder/draft.js";
import { withoutNotes } from "../../../src/lensBuilder/share/notes.js";
import { buildShareLink, openSharedLens, sharedLensValue } from "../../../src/lensBuilder/share/shareLink.js";
import { compress, decompress, MAX_TEXT_BYTES } from "../../../src/lensBuilder/share/v1/codec.js";
import v1 from "../../../src/lensBuilder/share/v1/index.js";
import { pack, readGlassTable, unpack } from "../../../src/lensBuilder/share/v1/pack.js";
import { resolveGlass } from "../../../src/optics/glassCatalog.js";
import type { LensDataV2Input } from "../../../src/types/lensDataV2.js";
import { crc32 } from "../../../src/utils/storedZip.js";
import releasedLinks from "./releasedShareLinks.json";

/* Real links people have sent cannot be re-made, so these samples stay as they are. Add samples for a new version. */
const CODECS: Record<string, typeof v1> = { "1": v1 };

const open = async (link: string) => openSharedLens(sharedLensValue(new URL(link).hash)!);
const valueFor = (text: string) => `1.${v1.encode(text)}`;

beforeEach(() => sessionStorage.clear());

describe("released share links", () => {
  it.each(releasedLinks)("version $version still reads and writes: $name", ({ version, payload, text }) => {
    expect(CODECS[version].decode(payload)).toBe(text);
    expect(CODECS[version].encode(text)).toBe(payload);
  });

  it.each([
    ["dictionary.txt", 64_867, 307_544_230],
    ["glasses.txt", 17_620, 1_230_039_806],
  ])("keeps version 1's %s byte for byte", (file, length, checksum) => {
    const bytes = readFileSync(`src/lensBuilder/share/v1/${file}`);
    expect([bytes.length, crc32(bytes)]).toEqual([length, checksum]);
  });
});

describe("share links", () => {
  it("reopens the draft that was shared, in the fragment alone", async () => {
    const draft = withoutNotes({ ...createTemplate(), name: "Prüflinse 試作" });
    const link = await buildShareLink(draft);
    const url = new URL(link);
    expect(url.pathname).toBe("/lens-builder/");
    expect(url.search).toBe("");
    expect(url.hash).toMatch(/^#lens=1\.[\w-]+$/);
    expect(link.length).toBeLessThan(200);
    expect(await open(link)).toEqual({ ok: true, draft });
    expect(await open(`${link})`)).toEqual({ ok: true, draft });
  });

  it("leaves out notes and keeps every text that something reads", async () => {
    const draft: LensDataV2Input = {
      ...createTemplate(),
      publishedAt: "2026-12-01T00:00:00Z",
      source: { errata: [{ status: "unresolved", note: "Misprint" }] },
      sensorStack: { source: "none", note: "What the review rests on" },
    };
    draft.catalog!.specs = ["A spec line"];
    Object.assign(draft.elements[0], { role: "A long description", apdNote: "An inference" });
    const shared = await open(await buildShareLink(draft));
    if (!shared.ok) throw new Error(shared.message);
    expect(shared.draft).toEqual({
      ...createTemplate(),
      subtitle: undefined,
      focus: { closeFocusM: 1 },
      source: draft.source,
      sensorStack: draft.sensorStack,
    });
    expect(Object.keys(shared.draft.elements[0])).toEqual(["id", "name", "label", "type", "nd", "vd", "glass"]);
  });

  it("carries a glass from the picker as a short code", async () => {
    const withGlass = (name: string) => {
      const { nd, vd } = resolveGlass(name)!;
      const draft = createTemplate();
      draft.elements = draft.elements.map((element) => ({ ...element, nd, vd, glass: name }));
      return draft;
    };
    const link = await buildShareLink(withGlass("BAFD14"));
    expect(await open(link)).toMatchObject({ ok: true, draft: { elements: withGlass("BAFD14").elements } });
    const renamed = withGlass("BAFD14");
    renamed.elements = renamed.elements.map((element) => ({ ...element, glass: "BAFD14x" }));
    expect((await buildShareLink(renamed)).length).toBeGreaterThan(link.length + 10);
  });

  it("reads only the lens parameter of a fragment", () => {
    expect(sharedLensValue("")).toBeNull();
    expect(sharedLensValue("#optical-train")).toBeNull();
    expect(sharedLensValue("#lens=1.abc&focus=0.5")).toBe("1.abc");
  });

  it("refuses cut-off, altered, unknown and malformed links with a message", async () => {
    const value = sharedLensValue(new URL(await buildShareLink(createTemplate())).hash)!;
    const middle = value.length >> 1;
    const altered = value.slice(0, middle) + (value[middle] === "A" ? "B" : "A") + value.slice(middle + 1);
    for (const damaged of [value.slice(0, -4), value.slice(0, 12), altered, "1.A", "1.____"])
      expect(await openSharedLens(damaged)).toMatchObject({ ok: false, message: expect.stringContaining("damaged") });
    expect(await openSharedLens("2.abcd")).toMatchObject({ message: expect.stringContaining("does not know") });
    for (const incomplete of ["", "1.", "abc"])
      expect(await openSharedLens(incomplete)).toMatchObject({ message: expect.stringContaining("incomplete") });
  });

  it("holds a decoded draft to the builder's input rules", async () => {
    const hostile = JSON.stringify(createTemplate()).replace('"schema":2', '"__proto__":{"x":1},"schema":2');
    expect(await openSharedLens(valueFor(hostile))).toMatchObject({
      ok: false,
      message: expect.stringContaining("Dangerous"),
    });
    expect(await openSharedLens(valueFor("not JSON"))).toMatchObject({ ok: false });
  });

  it("bounds the work of a link in both directions", async () => {
    const long = "x".repeat(4000);
    const errata = Array.from({ length: 60 }, () => ({ status: "unresolved" as const, note: long }));
    const draft: LensDataV2Input = { ...createTemplate(), source: { errata } };
    await expect(buildShareLink(draft)).rejects.toThrow("too large for a link");
    /* A length of 2 MB in front of a few bytes. */
    expect(() => decompress(Uint8Array.from([255, 255, 127, 1, 2, 3]), new Uint8Array())).toThrow("too long");
    expect(() => decompress(Uint8Array.from([255, 127, 1, 2, 3]), new Uint8Array())).toThrow("cut off");
  });

  it("codes any bytes, including none", () => {
    const dictionary = new TextEncoder().encode('{"a":1}\n');
    const bytes = Uint8Array.from({ length: 3000 }, (_, i) => Math.imul(i, 2654435761) >>> 24);
    for (const text of [new Uint8Array(), Uint8Array.of(0), Uint8Array.of(255), bytes])
      expect(decompress(compress(text, dictionary), dictionary)).toEqual(text);
    expect(() => compress(new Uint8Array(MAX_TEXT_BYTES + 1), dictionary)).toThrow(RangeError);
  });

  it("packs smooth tables and restores any text exactly", () => {
    const glasses = readGlassTable("N-BK7\t1.5168\t64.17\n");
    const table = (values: unknown) => JSON.stringify({ gaps: { "3": { values } }, zoom: { stations: [{ f: 1 }] } });
    const smooth = Array.from({ length: 40 }, (_, i) => [Number((20 - i * 0.317).toFixed(3)), 5 + i]);
    expect(pack(table(smooth), glasses).length).toBeLessThan(table(smooth).length / 2);
    const stations = (rows: unknown) => JSON.stringify({ zoom: { stations: rows } });
    for (const text of [
      table(smooth),
      table([[1e-7], [2]]),
      table([[1e300], [2]]),
      table([[1, 2], [3]]),
      table([["a"], [1]]),
      table([]),
      stations([
        { a: 1.5, b: true },
        { a: 2, b: [1] },
      ]),
      stations([{ a: 1 }, { b: 1 }]),
      stations([{}, {}]),
      '{"elements":[{"nd":1.5168,"vd":64.17,"glass":"N-BK7"},{"g":"aa"}]}',
      '{"g":"zz","name":"\\"g\\":\\"aa\\""}',
      '{ "spaced": 1.0 }',
      "=",
      "",
    ])
      expect(unpack(pack(text, glasses), glasses)).toBe(text);
  });

  it("uses no math whose last digit differs between browsers", () => {
    const source = ["codec", "pack", "index"]
      .map((file) => readFileSync(`src/lensBuilder/share/v1/${file}.ts`, "utf8"))
      .join("\n")
      .replace(/\/\*\*[\s\S]*?\*\//g, "");
    const used = [...source.matchAll(/Math\.(\w+)/g)].map((match) => match[1]);
    expect([...new Set(used)].sort()).toEqual(["abs", "clz32", "floor", "imul", "max", "min", "round"]);
  });
});

/** The neutral model holds the state on screen: its stop, pupil, field, object, gaps and clear radii. */
import { describe, expect, it } from "vitest";
import { buildExportModel, exportPrescription } from "../../../../src/optics/prescriptionExport.js";
import { LINE_NM } from "../../../../src/optics/chromatic.js";
import { entrancePupilAtState } from "../../../../src/optics/fieldGeometry.js";
import { halfFieldAtZoom } from "../../../../src/optics/optics.js";
import { buildLens } from "../../../../src/optics/buildLens.js";
import type { LensDataV2Input } from "../../../../src/types/lensDataV2.js";
import {
  REAR_PLATE_FIXTURE,
  buildRearPlateLens,
  buildRecedingPupilFocusLens,
  buildSimplePositiveElementLens,
} from "../testLensFixtures.js";
import { exportedLines, requestAt, singletFile } from "./exportFixtures.js";

/** The number that follows a command on the only line that has it. */
function valueOf(lines: readonly string[], command: string): number {
  const found = lines.filter((line) => line.trim().startsWith(`${command} `));
  expect(found, command).toHaveLength(1);
  return Number(found[0].trim().split(" ")[1]);
}

function zoomFile(): LensDataV2Input {
  return singletFile({
    zoom: { stations: [{ focalLengthMm: 49 }, { focalLengthMm: 60 }, { focalLengthMm: 70 }] },
    surfaces: [
      { label: "STO", R: "flat" },
      { label: "1", R: 50, d: 5, sd: 12, medium: 1 },
      { label: "2", R: -50, sd: 12 },
    ],
    gaps: {
      STO: {
        values: [
          [2, 2],
          [9, 9],
          [20, 20],
        ],
      },
      "2": {
        values: [
          [47, 53],
          [45, 51],
          [42, 48],
        ],
      },
    },
  });
}

describe("export model", () => {
  it("carries the current stop radius, not the wide-open one", () => {
    const open = requestAt(singletFile());
    const stopped = requestAt(singletFile(), { fNumber: 8 });
    expect(stopped.stopSemiDiameterMm).toBeCloseTo(open.stopSemiDiameterMm / 2, 10);
    const stop = buildExportModel(stopped).surfaces.find(({ isStop }) => isStop)!;
    expect(stop).toMatchObject({ label: "STO", semiDiameter: stopped.stopSemiDiameterMm, clips: true });
    expect(valueOf(exportedLines(stopped, "codev"), "EPD")).toBeCloseTo(
      valueOf(exportedLines(open, "codev"), "EPD") / 2,
      10,
    );
  });

  // Focusing moves this lens's stop toward the front singlet's focus, which recedes the entrance pupil. CODE V takes
  // the pupil; OSLO takes the axial beam's height at surface 1, which stays inside the lens.
  it("gives CODE V the entrance pupil of the focused state and OSLO the beam radius at surface 1", () => {
    const lens = buildRecedingPupilFocusLens("export-receding-pupil", { closeStopGapMm: 44 });
    const [far, near] = [0, 1].map((focusT) => requestAt(lens, { focusT }));
    const pupil = (focusT: number) => entrancePupilAtState(far.stopSemiDiameterMm, focusT, 0, lens).epSD;
    expect(valueOf(exportedLines(far, "codev"), "EPD")).toBe(2 * pupil(0));
    expect(valueOf(exportedLines(far, "oslo"), "EBR")).toBeCloseTo(pupil(0), 12);
    expect(valueOf(exportedLines(near, "codev"), "EPD")).toBe(2 * pupil(1));

    const { objectDistanceMm } = buildExportModel(near);
    // Paraxial ray from the axial object point through the front singlet to the stop, by hand.
    const [index, thickness, gap] = [1.5168, 5, 44];
    const marginal = (height: number) => {
      let u = (height / objectDistanceMm! - (height * (index - 1)) / 50) / index;
      const rear = height + thickness * u;
      u = index * u + (rear * (1 - index)) / 50;
      return rear + gap * u;
    };
    const beam = valueOf(exportedLines(near, "oslo"), "EBR");
    expect(marginal(beam)).toBeCloseTo(near.stopSemiDiameterMm, 9);
    expect(beam).toBeLessThan(pupil(1) / 2);
  });

  it("interpolates the half field between zoom stations", () => {
    const lens = buildLens(zoomFile());
    const model = buildExportModel(requestAt(lens, { zoomT: 0.25 }));
    expect(model.halfFieldDeg).toBe(halfFieldAtZoom(0.25, lens));
    expect(model.halfFieldDeg).toBeCloseTo((lens.zoomHalfFields![0] + lens.zoomHalfFields![1]) / 2, 12);
    expect(model.surfaces[0].thickness).toBe(5.5);
  });

  it("writes the gaps of the aberration-control position", () => {
    const file = singletFile({
      aberrationControl: { label: "SOFT", gaps: { STO: { values: [2, 3] } } },
    });
    expect(buildExportModel(requestAt(file)).surfaces[0].thickness).toBe(2);
    const soft = requestAt(file, { aberrationT: 0.5 });
    expect(buildExportModel(soft).surfaces[0].thickness).toBe(2.5);
    expect(exportedLines(soft, "oslo")).toContain("// SOFT control at 0.5");
  });

  describe("object distance", () => {
    const conjugate = { zoomStation: 0, keyframe: 1, source: "Synthetic" };
    const certified = (objectDistanceMm: number, distanceReference: "first-surface" | "image-plane") =>
      singletFile({ focus: { closeFocusM: 0.5, conjugates: [{ ...conjugate, objectDistanceMm, distanceReference }] } });
    const at = (file: LensDataV2Input, focusT = 1) => {
      const { objectDistanceMm, notes } = buildExportModel(requestAt(file, { focusT }));
      return { objectDistanceMm, notes };
    };

    it("is infinite at infinity focus", () => {
      expect(at(singletFile(), 0)).toEqual({ objectDistanceMm: null, notes: [] });
    });

    it("is the certified one, measured from the first surface, at the station the source tabulates", () => {
      expect(at(certified(480, "first-surface"))).toEqual({ objectDistanceMm: 480, notes: [] });
      // Stop to image is 2 + 5 + 53 mm at close focus.
      expect(at(certified(500, "image-plane"))).toEqual({ objectDistanceMm: 440, notes: [] });
      expect(at(certified(480, "first-surface"), 0.5).notes).toEqual(["estimated-object-distance"]);
    });

    // OSLO Program Reference, p. 121: the field angle is for infinite conjugates, the object height for finite ones.
    it("turns OSLO's field from an angle into the height of the object", () => {
      const [far, near] = [0, 1].map((focusT) =>
        exportedLines(requestAt(certified(480, "first-surface"), { focusT }), "oslo"),
      );
      const angle = valueOf(far, "ANG");
      expect(far.some((line) => line.startsWith("OBH"))).toBe(false);
      expect(near.some((line) => line.startsWith("ANG"))).toBe(false);
      expect((Math.atan(valueOf(near, "OBH") / 480) * 180) / Math.PI).toBeCloseTo(angle, 10);
    });

    it("is otherwise the focus slider's, with a note", () => {
      const file = singletFile({ gaps: {}, focus: { closeFocusM: 0.5 } });
      file.surfaces[2] = { ...file.surfaces[2], d: 47 };
      // Without modeled travel the slider convention applies: 500 mm to the image, less 2 + 5 + 47 mm of lens.
      expect(at(file)).toEqual({ objectDistanceMm: 446, notes: ["estimated-object-distance"] });
    });

    it.each([
      ["a placeholder for an unmodeled close focus", 1e15],
      ["a distance that ends inside the lens", 0.04],
    ])("is infinite, with a note, for %s", (_, closeFocusM) => {
      const file = singletFile({ gaps: {}, focus: { closeFocusM } });
      file.surfaces[2] = { ...file.surfaces[2], d: 47 };
      expect(at(file)).toEqual({ objectDistanceMm: null, notes: ["estimated-object-distance"] });
      const request = requestAt(file, { focusT: 1 });
      expect(exportedLines(request, "zemax")).toContain("  DISZ INFINITY");
      expect(exportedLines(request, "codev")).toContain("SO 0 1E+10");
      expect(exportedLines(request, "oslo")).toContain("  TH 1.0E+20");
    });
  });

  it("does not clip at a cover plate whose rim this site generated", () => {
    const rear = requestAt(buildRearPlateLens());
    const sized = requestAt(
      buildRearPlateLens({ plates: [{ ...REAR_PLATE_FIXTURE, sd: 21 }], key: "export-sized-plate" }),
    );
    const plate = buildExportModel(rear).surfaces.slice(-2);
    expect(plate.map(({ clips }) => clips)).toEqual([false, false]);
    expect(plate[0].thickness).toBe(REAR_PLATE_FIXTURE.thicknessMm);
    expect(plate[1].thickness).toBe(REAR_PLATE_FIXTURE.gapAfterMm);
    expect(
      buildExportModel(sized)
        .surfaces.slice(-2)
        .map(({ clips, semiDiameter }) => [clips, semiDiameter]),
    ).toEqual([
      [true, 21],
      [true, 21],
    ]);
    const cleared = exportedLines(rear, "oslo").filter((line) => line.startsWith("  AP "));
    expect(cleared.slice(-2).every((line) => !line.includes("CHK"))).toBe(true);
    expect(exportedLines(rear, "codev").filter((line) => line.startsWith("  CIR"))).toHaveLength(3);
  });

  it("splits a gap at an extra aperture, and notes one whose plane lies outside its gap", () => {
    const masked = (offsetMm: number) => {
      const file = singletFile();
      file.surfaces[0] = { ...file.surfaces[0], airAperture: { label: "FS", from: "next", offsetMm, sd: 8 } };
      return requestAt(file);
    };
    const inside = buildExportModel(masked(-0.5));
    expect(inside.notes).toEqual([]);
    expect(inside.surfaces.slice(0, 2)).toMatchObject([
      { label: "STO", thickness: 1.5, isStop: true },
      { label: "FS", thickness: 0.5, isStop: false, radius: null, semiDiameter: 8, clips: true, medium: null },
    ]);
    // The front face is convex toward the stop, so this plane lies past its vertex and still in air at the rim.
    const outside = buildExportModel(masked(0.5));
    expect(outside.notes).toEqual(["air-aperture-not-written"]);
    expect(outside.surfaces.map(({ label }) => label)).toEqual(["STO", "1", "2"]);
  });

  it.each([
    ["d", [LINE_NM.d, LINE_NM.F, LINE_NM.C, LINE_NM.g]],
    ["D", [LINE_NM.D, LINE_NM.F, LINE_NM.C, LINE_NM.g]],
    ["e", [LINE_NM.e, LINE_NM.FPrime, LINE_NM.CPrime, LINE_NM.g]],
  ] as const)("writes the source's %s line first, with the index it prints there", (indexReference, lines) => {
    const file = singletFile();
    file.elements[0] = { ...file.elements[0], indexReference, glass: undefined };
    const { wavelengthsNm, primaryLine, surfaces } = buildExportModel(requestAt(file));
    expect(wavelengthsNm).toEqual(lines);
    expect(primaryLine).toBe(indexReference);
    expect(surfaces[1].medium!.indices[0]).toBeCloseTo(1.5168, 12);
  });

  it("says that a cement layer belongs to no element and gives it no Abbe number", () => {
    const file = singletFile({ media: [{ id: "cement", nd: 1.56 }] });
    file.surfaces.splice(
      2,
      1,
      { label: "2", R: -50, d: 0.1, sd: 12, medium: "cement" },
      { label: "3", R: -50, sd: 12 },
    );
    file.gaps = { "3": { values: [[47, 53]] } };
    const table = exportedLines(requestAt(file), "csv");
    expect(table.find((line) => line.startsWith("2,"))).toBe("2,-50,0.1,other medium,,1.56000000,,12,");
  });

  it("reads no authored row: a shifted state keeps its own gaps", () => {
    const request = requestAt(buildSimplePositiveElementLens("export-authored-rows"), { focusT: 0 });
    const surfaces = request.state.surfaces.map((surface, i) => (i === 0 ? { ...surface, d: 7 } : surface));
    const result = exportPrescription({ ...request, state: { ...request.state, surfaces } }, "csv");
    expect(result.ok && result.text).toContain("STO,Infinity,7,air");
  });
});

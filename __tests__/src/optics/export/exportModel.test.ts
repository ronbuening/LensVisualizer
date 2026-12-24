/** The model of a position holds the published gaps, the wide-open stop, the pupil, the field and the clear radii. */
import { describe, expect, it } from "vitest";
import { LINE_NM } from "../../../../src/optics/chromatic.js";
import { entrancePupilAtState } from "../../../../src/optics/fieldGeometry.js";
import { halfFieldAtZoom, wideOpenStopAtZoom } from "../../../../src/optics/optics.js";
import type { LensDataV2Input } from "../../../../src/types/lensDataV2.js";
import { REAR_PLATE_FIXTURE, buildRearPlateLens } from "../testLensFixtures.js";
import {
  exportedLines,
  exportedTable,
  focusingFile,
  modelAt,
  runtimeLens,
  singletFile,
  zoomFile,
} from "./exportFixtures.js";

/** The number that follows a command on the only line that has it. */
function valueOf(lines: readonly string[], command: string): number {
  const found = lines.filter((line) => line.trim().startsWith(`${command} `));
  expect(found, command).toHaveLength(1);
  return Number(found[0].trim().split(" ")[1]);
}

describe("export model", () => {
  it("is wide open at its own zoom station, with that station's half field and gaps", () => {
    const lens = runtimeLens(zoomFile());
    const [wide, , middle] = [0, 1, 2].map((at) => modelAt(lens, at));
    expect(middle.stopSemiDiameterMm).toBe(wideOpenStopAtZoom(0.5, lens));
    expect(middle.surfaces.find(({ isStop }) => isStop)).toMatchObject({
      label: "STO",
      semiDiameter: middle.stopSemiDiameterMm,
      clips: true,
    });
    expect(middle.halfFieldDeg).toBe(halfFieldAtZoom(0.5, lens));
    expect(middle.halfFieldDeg).not.toBe(wide.halfFieldDeg);
    expect(middle.surfaces.map(({ thickness }) => thickness)).toEqual([9.1, 5, 45.3]);
  });

  // The last station is 14.502 + (0.555 - 14.502) in floating point, 0.5549999999999997.
  it("writes a published gap as printed, without the noise of station arithmetic", () => {
    const file = zoomFile();
    file.zoom!.stations[2].published = true;
    file.gaps!.STO.values = [
      [1.4, 1.4],
      [14.502, 14.502],
      [0.555, 0.555],
    ];
    const models = [0, 2, 3].map((at) => modelAt(file, at));
    expect(models[2].state.surfaces[0].d).not.toBe(0.555);
    expect(models.map(({ surfaces }) => surfaces[0].thickness)).toEqual([1.4, 14.502, 0.555]);
  });

  it("keeps the aberration-control ring at neutral", () => {
    const file = singletFile({ aberrationControl: { label: "SOFT", gaps: { STO: { values: [2, 3] } } } });
    expect(modelAt(file).surfaces[0].thickness).toBe(2);
  });

  // The front singlet images the stop. Focused, CODE V still takes that image, the entrance pupil; OSLO takes the axial
  // beam's radius at surface 1, which shrinks as the object comes closer.
  it("gives CODE V the entrance pupil and OSLO the beam radius at surface 1", () => {
    const file = focusingFile({ objectDistanceMm: 200, distanceReference: "first-surface" });
    const [front] = file.elements;
    file.elements.push({ ...front, id: 2, name: "L2" });
    file.surfaces = [
      { label: "1", R: 50, d: 5, sd: 15, medium: 1 },
      { label: "2", R: -50, d: 30, sd: 15 },
      { label: "STO", R: "flat", d: 5 },
      { label: "3", R: 50, d: 5, sd: 15, medium: 2 },
      { label: "4", R: -50, sd: 15 },
    ];
    file.gaps = { "4": { values: [[30, 40]] } };
    const lens = runtimeLens(file);
    const { stopSemiDiameterMm } = modelAt(lens);
    const pupil = (focusT: number) => entrancePupilAtState(stopSemiDiameterMm, focusT, 0, lens).epSD;
    expect(valueOf(exportedLines(lens, "codev", 0), "EPD")).toBe(2 * pupil(0));
    expect(valueOf(exportedLines(lens, "codev", 1), "EPD")).toBe(2 * pupil(1));
    expect(valueOf(exportedLines(lens, "oslo", 0), "EBR")).toBeCloseTo(pupil(0), 12);

    // Paraxial ray from the axial object point through the front singlet to the stop, by hand.
    const [index, thickness, gap] = [1.5168, 5, 30];
    const atStop = (height: number) => {
      let u = (height / 200 - (height * (index - 1)) / 50) / index;
      const rear = height + thickness * u;
      u = index * u + (rear * (1 - index)) / 50;
      return rear + gap * u;
    };
    const beam = valueOf(exportedLines(lens, "oslo", 1), "EBR");
    expect(atStop(beam)).toBeCloseTo(stopSemiDiameterMm, 9);
    expect(beam).toBeLessThan(0.8 * pupil(1));
  });

  // OSLO Program Reference, p. 121: the field angle is for infinite conjugates, the object height for finite ones.
  it("writes a finite object's distance, and turns OSLO's field into the object's height", () => {
    const file = focusingFile({ objectDistanceMm: 480, distanceReference: "first-surface" });
    expect(exportedLines(file, "zemax", 1)).toContain("  DISZ 480");
    expect(exportedLines(file, "codev", 1)).toContain("SO 0 480");
    const [far, near] = [0, 1].map((at) => exportedLines(file, "oslo", at));
    expect(near).toContain("  TH 480");
    expect(far.some((line) => line.startsWith("OBH"))).toBe(false);
    expect(near.some((line) => line.startsWith("ANG"))).toBe(false);
    expect((Math.atan(valueOf(near, "OBH") / 480) * 180) / Math.PI).toBeCloseTo(valueOf(far, "ANG"), 10);
  });

  it("does not clip at a cover plate whose rim this site generated", () => {
    const lens = buildRearPlateLens();
    const plate = modelAt(lens).surfaces.slice(-2);
    expect(plate.map(({ clips, thickness }) => [clips, thickness])).toEqual([
      [false, REAR_PLATE_FIXTURE.thicknessMm],
      [false, REAR_PLATE_FIXTURE.gapAfterMm],
    ]);
    const radii = exportedLines(lens, "oslo").filter((line) => line.startsWith("  AP "));
    expect(radii.map((line) => line.includes("CHK"))).toEqual([true, true, true, false, false]);
    expect(exportedLines(lens, "codev").filter((line) => line.startsWith("  CIR"))).toHaveLength(3);

    const sized = buildRearPlateLens({ plates: [{ ...REAR_PLATE_FIXTURE, sd: 21 }], key: "export-sized-plate" });
    expect(modelAt(sized).surfaces.at(-1)).toMatchObject({ clips: true, semiDiameter: 21 });
  });

  describe("an extra aperture in an air gap", () => {
    const masked = (offsetMm: number, sd: number | number[] = 8): LensDataV2Input => {
      const file = Array.isArray(sd) ? zoomFile() : singletFile();
      file.surfaces[0] = { ...file.surfaces[0], airAperture: { label: "FS", from: "next", offsetMm, sd } };
      return file;
    };

    it("splits the gap where its plane lies inside", () => {
      const { surfaces, notes } = modelAt(masked(-0.5));
      expect(notes).toEqual([]);
      expect(surfaces.slice(0, 2)).toMatchObject([
        { label: "STO", thickness: 1.5, isStop: true },
        { label: "FS", thickness: 0.5, isStop: false, radius: null, semiDiameter: 8, clips: true, medium: null },
      ]);
    });

    // The front face is convex toward the stop, so this plane lies past its vertex and still in air at the rim.
    it("is left out of a lens file, with a note, where its plane lies past the next vertex; the table keeps it", () => {
      const { surfaces, notes } = modelAt(masked(0.5));
      expect(notes).toEqual(["air-aperture-not-written"]);
      expect(surfaces.map(({ label }) => label)).toEqual(["STO", "1", "2"]);
      const table = exportedTable(masked(0.5));
      expect(table.surfaces.slice(1, 3).map((row) => row.split(",").slice(0, 3))).toEqual([
        ["STO", "Infinity", "2.5"],
        ["FS", "Infinity", "-0.5"],
      ]);
      expect(table.comments.some((line) => line.includes("negative thickness"))).toBe(true);
    });

    it("has its radius in the table of positions where it opens with the zoom", () => {
      const { positions, surfaces } = exportedTable(masked(-0.5, [9, 8, 7]));
      expect(positions[0]).toMatch(/,FS_semi_diameter_mm$/);
      expect(positions.slice(1).map((row) => row.split(",").at(-1))).toEqual(["9", "9", "8"]);
      const clear = surfaces[0].split(",").indexOf("clear_semi_diameter_mm");
      expect(surfaces.slice(2).map((row) => row.split(",")[clear])).toEqual(["", "12", "12"]);
    });
  });

  it.each([
    ["d", [LINE_NM.d, LINE_NM.F, LINE_NM.C, LINE_NM.g]],
    ["D", [LINE_NM.D, LINE_NM.F, LINE_NM.C, LINE_NM.g]],
    ["e", [LINE_NM.e, LINE_NM.FPrime, LINE_NM.CPrime, LINE_NM.g]],
  ] as const)("writes the source's %s line first, with the index it prints there", (indexReference, lines) => {
    const file = singletFile();
    file.elements[0] = { ...file.elements[0], indexReference, glass: undefined };
    const { wavelengthsNm, primaryLine, surfaces } = modelAt(file);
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
    expect(exportedTable(file).surfaces[3]).toBe("2,-50,0.1,other medium,,1.56000000,,12,");
  });
});

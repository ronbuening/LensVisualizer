/** Only positions the source publishes can be exported, each with its own name and object distance. */
import { describe, expect, it } from "vitest";
import { publishedFocusStations, publishedZoomStations } from "../../../../src/optics/publishedStations.js";
import { exportPositions, exportPrescription } from "../../../../src/optics/prescriptionExport.js";
import type { LensDataV2Input } from "../../../../src/types/lensDataV2.js";
import { focusingFile, runtimeLens, singletFile, zoomFile } from "./exportFixtures.js";

const names = (file: LensDataV2Input) => exportPositions(runtimeLens(file)).map(({ name }) => name);

describe("export positions", () => {
  it("are the published stations and nothing between or beside them", () => {
    const lens = runtimeLens(zoomFile());
    const positions = exportPositions(lens);
    expect(positions.map(({ zoomIndex, focusIndex }) => [zoomIndex, focusIndex])).toEqual(
      publishedZoomStations(lens).flatMap((zoom) =>
        publishedFocusStations(lens, zoom.index).map((focus) => [zoom.index, focus.index]),
      ),
    );
    expect(positions.map(({ zoomT, focusT }) => [zoomT, focusT])).toEqual([
      [0, 0],
      [0, 1],
      [0.5, 0],
    ]);
  });

  it("refuse a station the source leaves out", () => {
    const lens = runtimeLens(zoomFile());
    // The middle zoom station has no published close row, and the last station is not published at all.
    for (const [zoomIndex, focusIndex] of [
      [1, 1],
      [2, 0],
    ])
      expect(() => exportPrescription(lens, { zoomIndex, focusIndex }, "zemax")).toThrow(RangeError);
  });

  it("are named by focal length on a zoom and by focus distance, as the viewer labels them", () => {
    expect(names(singletFile())).toEqual(["inf"]);
    expect(names(focusingFile({ objectDistanceMm: 380, distanceReference: "image-plane" }))).toEqual(["inf", "0.38m"]);
    const [far, near, middle] = names(zoomFile());
    expect([far, middle]).toEqual(["49.2mm-inf", "60mm-inf"]);
    expect(near).toMatch(/^49\.2mm-0\.\d\d?m$/);
  });

  it("get more decimals when two would share a name", () => {
    const file = zoomFile();
    file.zoom!.stations[0].focalLengthMm = 59.998;
    expect(names(file).filter((name) => name.endsWith("inf"))).toEqual(["59.998mm-inf", "60mm-inf"]);
  });

  it("take the certified object distance, from either reference, to the first surface", () => {
    const at = (distanceReference: "first-surface" | "image-plane") =>
      exportPositions(runtimeLens(focusingFile({ objectDistanceMm: 480, distanceReference })))[1];
    expect(at("first-surface")).toMatchObject({ objectDistanceMm: 480, distanceCertified: true });
    // Stop to image is 2 + 5 + 53 mm at close focus.
    expect(at("image-plane")).toMatchObject({ distanceM: 0.48, objectDistanceMm: 420, distanceCertified: true });
  });

  it("take the focus slider's distance for a published row without a certified one, and say so", () => {
    const position = exportPositions(runtimeLens(focusingFile()))[1];
    expect(position.distanceCertified).toBe(false);
    expect(position.objectDistanceMm).toBeCloseTo(position.distanceM! * 1000 - 60, 9);
  });

  // Validation gives every published focus row some travel, but not a real object. Moving such a row's object to
  // infinity would export a state nobody published.
  it("leave out a published row that is in focus for no real object", () => {
    // Moving the image toward the lens focuses beyond infinity.
    const lens = runtimeLens(
      singletFile({ focus: { closeFocusM: 0.5, published: [1] }, gaps: { "2": { values: [[47, 40]] } } }),
    );
    expect(publishedFocusStations(lens)).toHaveLength(2);
    expect(exportPositions(lens).map(({ name }) => name)).toEqual(["inf"]);
    expect(() => exportPrescription(lens, { zoomIndex: 0, focusIndex: 1 }, "oslo")).toThrow(RangeError);
  });
});

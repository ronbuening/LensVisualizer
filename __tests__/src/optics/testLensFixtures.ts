import { buildFixtureLens, constructionFixtureData } from "./constructionFixtures.js";
import { stateWithZ } from "../../../src/optics/state/preparedGeometry.js";
import { createAnalysisRequest } from "../../../src/optics/analysis/request.js";
import { prepareRuntimeState } from "../../../src/optics/state/runtimeAdapters.js";
import { associateRuntimeView } from "../../../src/optics/prescription/runtimeView.js";
import { compilePrescription, completeCompilation } from "../../../src/optics/prescription/compileCanonical.js";
import { compileConstruction } from "../../../src/optics/prescription/compileConstruction.js";

import { ingestLens } from "../../../src/optics/lensDataConversion.js";
import { paraxialTrace } from "../../../src/optics/first-order/lensConstants.js";
import { canonicalConstructionData } from "../../../src/optics/prescription/constructionData.js";
import { fNumberAtStopdown } from "../../../src/optics/state/aperture.js";
import { stopSemiDiameterForFNumber } from "../../../src/optics/state/apertureStop.js";
import { entrancePupilAtState } from "../../../src/optics/state/fieldAdapters.js";
import ApoLantharRaw from "../../../src/lens-data/voigtlander/VoigtlanderApoLanthar50f2.data.js";
import Nikkor105Raw from "../../../src/lens-data/nikon/NikonNikkor105f14E.data.js";
import NikkorRaw from "../../../src/lens-data/nikon/NikonNikkorZ50f18S.data.js";
import NikkorZ70200Raw from "../../../src/lens-data/nikon/NikonNikkorZ70200f28.data.js";
import NoktonRaw from "../../../src/lens-data/voigtlander/VoigtlanderNokton50f1.data.js";
import Sonnar50f15Raw from "../../../src/lens-data/carl-zeiss-jena/ZeissSonnar50f15.data.js";
import { rearPlateAirEquivalentMm } from "../../../src/optics/prescription/teleconverterCompatibility.js";
import type {
  LensData,
  LensDataInput,
  RearPlateData,
  RuntimeLens,
  SurfaceData,
  VarRange,
} from "../../../src/types/optics.js";
import type { TeleconverterData } from "../../../src/types/teleconverter.js";
import type { LensDataV2Input } from "../../../src/types/lensDataV2.js";
import { createTemplate } from "../../../src/lensBuilder/draft.js";

/**
 * A lens file of either version as the catalog hands it on: read through canonical ingest, whose V1 view applies the
 * schema defaults. Test helpers take merged lens data from here, never by spreading a defaults table.
 */
export function catalogLensData(raw: object): LensData {
  const data = canonicalConstructionData(ingestLens(raw as LensDataInput).prescription);
  for (const surface of data.surfaces) if (surface.label === "STO" && surface.sd === undefined) surface.sd = 1;
  return data;
}

/**
 * Build a lens file or a composed pair — the canonical test-side `buildLens` wrapper. `buildLens` applies the schema
 * defaults through canonical ingest, and builds a composed pair through its canonical association.
 */
export function build(raw: object): RuntimeLens {
  return buildFixtureLens(raw);
}

/**
 * Current physical stop and entrance-pupil semi-diameters at a zoom/stop-down
 * position — the slider math analysis helpers expect, shared by the analysis
 * test files.
 */
export function apertureAt(
  L: RuntimeLens,
  zoomT: number,
  stopdownT = 0,
): { currentPhysStopSD: number; currentEPSD: number } {
  const fNumber = fNumberAtStopdown(stopdownT, zoomT, L);
  // As the aperture control sizes them: the stop rule's stop and its paraxial entrance pupil at infinity focus.
  const currentPhysStopSD = stopSemiDiameterForFNumber(fNumber, zoomT, L);
  return { currentPhysStopSD, currentEPSD: entrancePupilAtState(currentPhysStopSD, 0, zoomT, L).epSD };
}

/* ── Shared pre-built production lenses ──────────────────────────────────
 *
 * buildLens returns a frozen RuntimeLens, and the prepared-state/chief-ray
 * helpers cache by compiled/state identity (src/optics/state/preparedGeometry.ts), so sharing
 * one instance per file makes repeated analysis calls cheap — rebuilding the
 * same production lens per test was a dominant suite cost. Lazily memoized so
 * files only pay for the lenses they use. Never mutate a shared lens
 * (testing_recipes.md); call `build()` for a fresh instance when a test
 * modifies the prescription or exercises construction itself. */
function sharedBuild(raw: object): () => RuntimeLens {
  let L: RuntimeLens | null = null;
  return () => (L ??= build(raw));
}

export const sharedApoLanthar50f2 = sharedBuild(ApoLantharRaw);
export const sharedNikkor105f14 = sharedBuild(Nikkor105Raw);
export const sharedNikkorZ50f18 = sharedBuild(NikkorRaw);
export const sharedNikkorZ70200 = sharedBuild(NikkorZ70200Raw);
export const sharedNokton50f1 = sharedBuild(NoktonRaw);
export const sharedSonnar50f15 = sharedBuild(Sonnar50f15Raw);

const BASE_ELEMENT = {
  id: 1,
  name: "Fixture element",
  label: "L1",
  type: "positive",
  nd: 1.5168,
  vd: 64.17,
};

function buildFixture(overrides: Partial<LensData>): RuntimeLens {
  const data = catalogLensData({
    key: "test-optics-fixture",
    name: "Test optics fixture",
    closeFocusM: 0.5,
    yScFill: 0.55,
    nominalFno: 2,
    fstopSeries: [2, 2.8, 4, 5.6, 8, 11, 16],
    elements: [BASE_ELEMENT],
    surfaces: simplePositiveSurfaces(),
    ...overrides,
  });
  return buildFixtureLens(data);
}

function simplePositiveSurfaces(stopGap = 1, frontGap = 5, imageGap = 80, elementSd = 15): SurfaceData[] {
  return [
    { label: "STO", R: 1e15, nd: 1.0, sd: 15, d: stopGap, elemId: 0 },
    { label: "1", R: 50, nd: 1.5168, sd: elementSd, d: frontGap, elemId: 1 },
    { label: "2", R: -50, nd: 1.0, sd: elementSd, d: imageGap, elemId: 0 },
  ];
}

/**
 * A stop 1 mm ahead of a biconvex singlet. Its stop sits on the launch plane, so an aimed launch lands on its target.
 * A smaller `elementSd` makes the element's rims vignette what the stop admits.
 */
export function buildSimplePositiveElementLens(
  key = "test-simple-positive-element",
  { elementSd = 15 }: { elementSd?: number } = {},
): RuntimeLens {
  return buildFixture({ key, surfaces: simplePositiveSurfaces(1, 5, 80, elementSd) });
}

/**
 * The simple positive element focused near its paraxial back focus, with a curved image surface there; null gives the
 * flat twin. Its Petzval sum is about 1/(n f), so `R: -1 / L.petzvalSum` curves the image onto the Petzval surface.
 */
export function buildCurvedImageLens(
  imageSurface: import("../../../src/types/optics.js").ResolvedImageSurfaceData | null,
  key = imageSurface ? "test-curved-image" : "test-curved-image-flat",
): RuntimeLens {
  /* A cylinder's sections follow the frame, so it carries a format. */
  return buildFixture({
    key,
    surfaces: simplePositiveSurfaces(1, 5, 47.4),
    ...(imageSurface ? { imageSurface } : {}),
    ...(imageSurface?.cylindrical ? { imageFormat: "135-full-frame" as const } : {}),
  });
}

export function buildChromaticPositiveElementLens(
  key = "test-chromatic-positive-element",
  { elementSd = 15 }: { elementSd?: number } = {},
): RuntimeLens {
  return buildFixture({
    key,
    elements: [{ ...BASE_ELEMENT, glass: "N-BK7" }],
    surfaces: simplePositiveSurfaces(1, 5, 80, elementSd),
  });
}

export function buildVariableStopGapLens(
  range: VarRange,
  key = "test-variable-stop-gap",
  focusPositions?: number[],
  overrides: Partial<LensData> = {},
): RuntimeLens {
  const surfaces = simplePositiveSurfaces(Array.isArray(range[0]) ? (range[0] as [number, number])[0] : range[0]);
  return buildFixture({
    key,
    surfaces,
    var: { STO: range },
    focusPositions,
    zoomPositions: Array.isArray(range[0]) ? [24, 50, 100] : undefined,
    nominalFno: Array.isArray(range[0]) ? [2, 2, 2] : 2,
    ...overrides,
  });
}

/**
 * The simple singlet focused by its image gap, `[infinity, close]` in mm. Its paraxial back focus is about 47.54 mm, so
 * a close gap above it focuses on a finite object and one below it focuses beyond infinity.
 */
export function buildImageGapFocusLens(range: [number, number], key = "test-image-gap-focus"): RuntimeLens {
  return buildFixture({ key, surfaces: simplePositiveSurfaces(1, 5, range[0]), var: { "2": range } });
}

/** The singlet's image gaps place the object at about 0.59 m and 0.31 m from the image. */
export function finiteFocusLensFile(): LensDataV2Input {
  return {
    schema: 2,
    key: "test-finite-focus",
    name: "Finite-focus fixture",
    elements: [BASE_ELEMENT],
    surfaces: [
      { label: "STO", R: "flat", d: 1 },
      { label: "1", R: 50, sd: 15, d: 5, medium: 1 },
      { label: "2", R: -50, sd: 15 },
    ],
    aperture: { nominalFNumber: 2, fStops: [2, 2.8, 4, 5.6, 8, 11, 16] },
    layout: { yScFill: 0.55 },
    focus: { range: { kind: "finite", farFocusM: 0.6 }, closeFocusM: 0.3 },
    gaps: { "2": { values: [[52.5, 60]] } },
  };
}

/** Both authored rows focus on real objects, but interpolating the three gaps can give a virtual object. */
export function virtualInteriorFocusFile(): LensDataV2Input {
  const lens = createTemplate();
  for (const surface of lens.surfaces) {
    if (surface.label === "2" || surface.label === "4") delete surface.d;
  }
  lens.gaps = {
    "2": { values: [[6, 18]] },
    "4": { values: [[8, 18]] },
    "6": { values: [[38, 14]] },
  };
  lens.focus = { range: { kind: "finite", farFocusM: 2.806 }, closeFocusM: 1.33 };
  return lens;
}

/** The second station changes the singlet's power and has a different finite distance range. */
export function finiteFocusZoomFile(): LensDataV2Input {
  const lens = finiteFocusLensFile();
  const [, front] = lens.surfaces;
  delete front.d;
  return {
    ...lens,
    zoom: {
      stations: [
        { focalLengthMm: 49, farFocusM: 0.6, closeFocusM: 0.3 },
        { focalLengthMm: 50, farFocusM: 0.8, closeFocusM: 0.42 },
      ],
    },
    gaps: {
      "1": {
        values: [
          [5, 5],
          [8, 8],
        ],
      },
      "2": {
        values: [
          [52.5, 60],
          [50.5, 55],
        ],
      },
    },
  };
}

/** A three-station zoom whose maker states a smallest aperture at each end: f/22 at wide and f/40 at tele. */
export function zoomSmallestApertureFile(
  wideOpen: [number, number, number] = [4, 6, 7],
  maxFNumber: [number, number] = [22, 40],
): LensDataV2Input {
  const lens = finiteFocusLensFile();
  const [, front, rear] = lens.surfaces;
  delete front.d;
  rear.d = 47.5;
  return {
    ...lens,
    key: "test-zoom-smallest-aperture",
    zoom: {
      stations: [49, 50, 51].map((focalLengthMm, index) => ({ focalLengthMm, nominalFNumber: wideOpen[index] })),
    },
    focus: { closeFocusM: 0.5 },
    aperture: { fStops: [8, 16, 22, 32, 40].filter((stop) => stop <= Math.max(...maxFNumber)), maxFNumber },
    gaps: { "1": { values: [[5], [8], [11]].map(([gap]) => [gap, gap]) } },
  };
}

/**
 * Two singlets with the stop between them. Focusing moves the stop and the rear singlet back until the stop sits at the
 * front singlet's rear focus, so at close focus the paraxial entrance pupil is at infinity while the lens images an
 * object about 56 mm ahead, as a macro lens's pupil can recede through infinity before 1:1. A longer `closeStopGapMm`
 * carries the pupil past infinity, so it lies ahead of the lens and beyond the object.
 */
export function buildRecedingPupilFocusLens(
  key = "test-receding-pupil-focus",
  { closeStopGapMm = 47.54 }: { closeStopGapMm?: number } = {},
): RuntimeLens {
  return buildFixture({
    key,
    nominalFno: 4,
    fstopSeries: [4, 5.6, 8, 11, 16],
    elements: [BASE_ELEMENT, { ...BASE_ELEMENT, id: 2, label: "L2" }],
    surfaces: [
      { label: "1", R: 50, nd: 1.5168, sd: 15, d: 5, elemId: 1 },
      { label: "2", R: -50, nd: 1.0, sd: 15, d: 30, elemId: 0 },
      { label: "STO", R: 1e15, nd: 1.0, sd: 5, d: 5, elemId: 0 },
      { label: "3", R: 50, nd: 1.5168, sd: 15, d: 5, elemId: 2 },
      { label: "4", R: -50, nd: 1.0, sd: 15, d: 30, elemId: 0 },
    ],
    var: { "2": [30, closeStopGapMm], "4": [30, 40] },
  });
}

export function buildLayoutLens(thicknesses: readonly [number, number, number]): RuntimeLens {
  return buildFixture({
    key: "test-layout-lens",
    surfaces: [
      { label: "STO", R: 1e15, nd: 1.0, sd: 15, d: thicknesses[0], elemId: 0 },
      { label: "1", R: 100, nd: 1.5168, sd: 15, d: thicknesses[1], elemId: 1 },
      { label: "2", R: -100, nd: 1.0, sd: 15, d: thicknesses[2], elemId: 0 },
    ],
  });
}

export function buildTirLens(key = "test-tir-lens"): RuntimeLens {
  return buildFixture({
    key,
    nominalFno: 4,
    elements: [{ ...BASE_ELEMENT, nd: 2.0, vd: 20 }],
    surfaces: [
      { label: "STO", R: 1e15, nd: 1.0, sd: 20, d: 1, elemId: 0 },
      { label: "1", R: 10, nd: 2.0, sd: 8, d: 5, elemId: 1 },
      { label: "2", R: 1e15, nd: 1.0, sd: 8, d: 10, elemId: 0 },
    ],
  });
}

/**
 * Folded Mangin-style TIR fixture: collimated light enters a flat n = 2 front (MG1), reflects from a steep silvered
 * rear (MG2, R = -40), and must exit back through MG1 from inside the glass. The reflected ray leaves at twice the
 * mirror normal's tilt, so axial-parallel inputs above |R|·sin(θc/2) ≈ 10.35 mm exceed the 30° critical angle at the
 * exit. The paraxial image (EFL 10) forms on the object side at z = 95; an explicit `surfaceOrder` is required because
 * auto mode would terminate incoming rays on that front image plane before they reach the glass.
 */
export function buildFoldedTirLens(key = "test-folded-tir-lens"): RuntimeLens {
  return buildFixture({
    key,
    nominalFno: 4,
    focalLengthDesign: 10,
    elements: [{ ...BASE_ELEMENT, name: "MG", label: "Mangin mirror", type: "Second-Surface Mirror", nd: 2.0, vd: 20 }],
    surfaces: [
      { label: "STO", R: 1e15, nd: 1.0, sd: 15, d: 100, elemId: 0 },
      { label: "MG1", R: 1e15, nd: 2.0, sd: 15, d: 10, elemId: 1 },
      {
        label: "MG2",
        R: -40,
        nd: 1.0,
        sd: 15,
        d: 0,
        elemId: 0,
        interaction: { type: "reflect", incidentSide: "front", inactiveSide: "block", mirrorKind: "second-surface" },
      },
    ],
    groups: [{ text: "MG", fromSurface: "MG1", toSurface: "MG2" }],
    opticalPath: {
      surfaceOrder: ["STO", "MG1", "MG2", "MG1"],
      imagePlane: { z: 95, label: "IMG" },
      maxInteractions: 5,
    },
  });
}

/**
 * Two flat first-surface mirrors facing each other 10 mm apart (MA at z = 5 reflects rays travelling -z, MB at
 * z = 15 reflects rays travelling +z) in auto path mode. Nothing ever leaves the cavity, so a ray launched between
 * them can only end through auto-path loop detection or the `maxInteractions` cap; the image plane behind MB is
 * never reachable.
 */
export function buildFacingFlatMirrorsLens(key = "test-facing-flat-mirrors"): RuntimeLens {
  return buildFixture({
    key,
    nominalFno: 4,
    focalLengthDesign: 100,
    elements: [
      { ...BASE_ELEMENT, id: 1, name: "MA", label: "Mirror A", type: "Flat First-Surface Mirror", nd: 1.0, vd: 0 },
      { ...BASE_ELEMENT, id: 2, name: "MB", label: "Mirror B", type: "Flat First-Surface Mirror", nd: 1.0, vd: 0 },
    ],
    surfaces: [
      { label: "STO", R: 1e15, nd: 1.0, sd: 20, d: 5, elemId: 0 },
      {
        label: "MA",
        R: 1e15,
        nd: 1.0,
        sd: 20,
        d: 10,
        elemId: 1,
        interaction: { type: "reflect", incidentSide: "rear", inactiveSide: "block", mirrorKind: "first-surface" },
      },
      {
        label: "MB",
        R: 1e15,
        nd: 1.0,
        sd: 20,
        d: 0,
        elemId: 2,
        interaction: { type: "reflect", incidentSide: "front", inactiveSide: "block", mirrorKind: "first-surface" },
      },
    ],
    groups: [
      { text: "MA", fromSurface: "MA", toSurface: "MA" },
      { text: "MB", fromSurface: "MB", toSurface: "MB" },
    ],
    opticalPath: { mode: "auto", imagePlane: { z: 50, label: "IMG" }, maxInteractions: 8 },
  });
}

export function buildGhostClippingLens(key = "test-ghost-clipping-lens"): RuntimeLens {
  return buildFixture({
    key,
    nominalFno: 4,
    elements: [{ ...BASE_ELEMENT, nd: 1.5 }],
    surfaces: [
      { label: "STO", R: 1e15, nd: 1.0, sd: 5, d: 1, elemId: 0 },
      { label: "1", R: 50, nd: 1.5, sd: 20, d: 10, elemId: 1 },
      { label: "2", R: -50, nd: 1.0, sd: 20, d: 50, elemId: 0 },
    ],
  });
}

export function buildMissAfterFirstHitLens(key = "test-miss-after-first-hit-lens"): RuntimeLens {
  return buildFixture({
    key,
    nominalFno: 4,
    elements: [{ ...BASE_ELEMENT, nd: 1.5 }],
    surfaces: [
      { label: "STO", R: 1e15, nd: 1.0, sd: 100, d: 10, elemId: 0 },
      { label: "1", R: 20, nd: 1.5, sd: 10, d: 8, elemId: 1 },
      { label: "2", R: -20, nd: 1.0, sd: 10, d: 50, elemId: 0 },
    ],
  });
}

/**
 * Positive meniscus whose concave rear (R = 20, sd = 12) sags 4 mm rearward at its rim. `rimCutDepthMm` cuts that
 * rim flat; at 2 mm the cap ends at r = √76 ≈ 8.718 mm.
 */
export function buildRimCutLens(
  rimCutDepthMm?: number,
  key = "test-rim-cut-lens",
  rearSd = 12,
  rimCutDepthSource?: string,
  overrides: Partial<LensData> = {},
): RuntimeLens {
  return buildFixture({
    key,
    nominalFno: 8,
    ...overrides,
    surfaces: [
      { label: "STO", R: 1e15, nd: 1.0, sd: 6, d: 1, elemId: 0 },
      { label: "1", R: 15, nd: 1.5168, sd: 12, d: 6, elemId: 1 },
      {
        label: "2",
        R: 20,
        nd: 1.0,
        sd: rearSd,
        d: 80,
        elemId: 0,
        ...(rimCutDepthMm === undefined ? {} : { rimCutDepthMm }),
        ...(rimCutDepthSource === undefined ? {} : { rimCutDepthSource }),
      },
    ],
  });
}

/**
 * A stop `stopGap` mm ahead of a singlet whose concave front (R = −20, sd = 12) reaches forward toward it, cut
 * `rimCutDepthMm` deep. A depth equal to `stopGap` puts the land on the stop plane. `A4` makes the front aspheric.
 */
export function buildFrontRimCutLens(
  rimCutDepthMm: number,
  stopGap: number,
  A4 = 0,
  key = "test-front-rim-cut",
): RuntimeLens {
  return buildFixture({
    key,
    nominalFno: 8,
    surfaces: [
      { label: "STO", R: 1e15, nd: 1.0, sd: 6, d: stopGap, elemId: 0 },
      { label: "1", R: -20, nd: 1.5168, sd: 12, d: 6, elemId: 1, rimCutDepthMm },
      { label: "2", R: -40, nd: 1.0, sd: 12, d: 80, elemId: 0 },
    ],
    ...(A4 ? { asph: { "1": { K: 0, A4, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 } } } : {}),
  });
}

/**
 * The rim-cut meniscus (concave rear R = 20, cut `rearDepthMm` deep) and, 10 mm behind it, a second meniscus whose
 * concave front (R = −20, sd = 12) is cut `frontDepthMm` deep: two inferred cuts the outer rays of the beams cross.
 */
export function buildTwoRimCutLens(rearDepthMm: number, frontDepthMm: number, key = "test-two-rim-cuts"): RuntimeLens {
  return buildFixture({
    key,
    nominalFno: 8,
    elements: [BASE_ELEMENT, { ...BASE_ELEMENT, id: 2, name: "Fixture element 2", label: "L2" }],
    surfaces: [
      { label: "STO", R: 1e15, nd: 1.0, sd: 6, d: 1, elemId: 0 },
      { label: "1", R: 15, nd: 1.5168, sd: 12, d: 6, elemId: 1 },
      { label: "2", R: 20, nd: 1.0, sd: 12, d: 10, elemId: 0, rimCutDepthMm: rearDepthMm },
      { label: "3", R: -20, nd: 1.5168, sd: 12, d: 6, elemId: 2, rimCutDepthMm: frontDepthMm },
      { label: "4", R: -15, nd: 1.0, sd: 12, d: 60, elemId: 0 },
    ],
  });
}

/**
 * A two-station zoom on a 1-inch format: a stop, a biconvex singlet (R = ±80) and, 20 mm behind it at the short
 * station and 70 mm at the long one, a meniscus whose concave front (R = −200, sd = 12) is cut `rimCutDepthMm` deep.
 * The chief ray meets the meniscus at the gap times the field's slope, and the slope falls as the focal length grows,
 * so the beams reach furthest there between the stations. `station` builds that station alone, as a prime; `focus`
 * builds a prime that moves the meniscus from the long station's gap at infinity to the short one's close up.
 */
export function buildTwoStationRimCutLens(
  rimCutDepthMm: number,
  station?: 0 | 1,
  key = "test-two-station-rim-cut",
  focus = false,
): RuntimeLens {
  const gaps = [20, 70];
  const stationSurfaces = (gap: number, backFocus = 0): SurfaceData[] => [
    { label: "STO", R: 1e15, nd: 1.0, sd: 4, d: 1, elemId: 0 },
    { label: "1", R: 80, nd: 1.5168, sd: 8, d: 5, elemId: 1 },
    { label: "2", R: -80, nd: 1.0, sd: 8, d: gap, elemId: 0 },
    { label: "3", R: -200, nd: 1.5168, sd: 12, d: 9, elemId: 2, rimCutDepthMm },
    { label: "4", R: -16, nd: 1.0, sd: 12, d: backFocus, elemId: 0 },
  ];
  const backFoci = gaps.map((gap) => paraxialImageDistance(stationSurfaces(gap)));
  const focalLengths = gaps.map((gap) => -1 / paraxialTrace(stationSurfaces(gap), 1, 0, { skipLastTransfer: true }).u);
  const at = focus ? 1 : (station ?? 0);
  const zoom = {
    nominalFno: [8, 8],
    zoomPositions: focalLengths.map((focalLength) => Math.round(focalLength * 100) / 100),
    var: {
      "2": gaps.map((gap): [number, number] => [gap, gap]),
      "4": backFoci.map((gap): [number, number] => [gap, gap]),
    },
  };
  const keyframes = {
    nominalFno: 8,
    var: { "2": [gaps[1], gaps[0]] as [number, number], "4": [backFoci[1], backFoci[0]] as [number, number] },
  };
  return buildFixture({
    key,
    imageFormat: "1-inch-type",
    elements: [BASE_ELEMENT, { ...BASE_ELEMENT, id: 2, name: "Fixture element 2", label: "L2" }],
    surfaces: stationSurfaces(gaps[at], backFoci[at]),
    fstopSeries: [8, 11, 16],
    ...(focus ? keyframes : station === undefined ? zoom : { nominalFno: 8 }),
  });
}

/** A plane window: its clear radius, the gap after it, and that gap at close focus when focus moves it. */
interface FixtureWindow {
  sd: number;
  gap: number;
  closeGap?: number;
}

/**
 * The rim-cut meniscus of `buildRimCutLens()` (concave rear R = 20, cut `rimCutDepthMm` deep) `stopGap` mm behind its
 * stop, on a full-frame format, with plane windows that vignette its off-axis beams. A `front` window ahead of the stop
 * clips the bottom of the stop as the field grows, so the top survives until the beam vanishes and the reach at the
 * cut peaks there; moved away by focus, it makes the beam vanish inside the field the lens traces at infinity. A
 * `rear` window behind the meniscus clips the top of the beam, so the reach peaks where it takes over the top edge.
 * The image stays 80 mm behind the meniscus.
 */
export function buildVignettedRimCutLens({
  rimCutDepthMm,
  stopGap = 1,
  stopCloseGap,
  front,
  rear,
  meniscus = { front: 15, rear: 20, sd: 12 },
  nominalFno = 8,
  key = "test-vignetted-rim-cut",
}: {
  rimCutDepthMm?: number;
  stopGap?: number;
  stopCloseGap?: number;
  front?: FixtureWindow;
  rear?: FixtureWindow;
  meniscus?: { front: number; rear: number; sd: number };
  nominalFno?: number;
  key?: string;
}): RuntimeLens {
  const window = (id: number, at: FixtureWindow, label: string): SurfaceData[] => [
    { label: `${label}1`, R: 1e15, nd: 1.5168, sd: at.sd, d: 2, elemId: id },
    { label: `${label}2`, R: 1e15, nd: 1.0, sd: at.sd, d: at.gap, elemId: 0 },
  ];
  const cut = rimCutDepthMm === undefined ? {} : { rimCutDepthMm };
  return buildFixture({
    key,
    nominalFno,
    fstopSeries: [nominalFno, nominalFno * 2],
    maxFstop: nominalFno * 2,
    imageFormat: "135-full-frame",
    elements: [1, ...(front ? [2] : []), ...(rear ? [3] : [])].map((id) => ({
      ...BASE_ELEMENT,
      id,
      name: `Fixture element ${id}`,
      label: `L${id}`,
    })),
    surfaces: [
      ...(front ? window(2, front, "F") : []),
      { label: "STO", R: 1e15, nd: 1.0, sd: 6, d: stopGap, elemId: 0 },
      { label: "1", R: meniscus.front, nd: 1.5168, sd: meniscus.sd, d: 6, elemId: 1 },
      { label: "2", R: meniscus.rear, nd: 1.0, sd: meniscus.sd, d: rear ? rear.gap : 80, elemId: 0, ...cut },
      ...(rear ? window(3, { sd: rear.sd, gap: 78 - rear.gap }, "R") : []),
    ],
    var: {
      ...(front?.closeGap === undefined ? {} : { F2: [front.gap, front.closeGap] }),
      ...(stopCloseGap === undefined ? {} : { STO: [stopGap, stopCloseGap] }),
    },
  });
}

/** Source-style rear plate: 2 mm N-BK7 cover glass followed by 1 mm air to the image plane. */
export const REAR_PLATE_FIXTURE: RearPlateData = Object.freeze({
  label: "CG",
  thicknessMm: 2,
  nd: 1.5168,
  vd: 64.17,
  glass: "N-BK7",
  gapAfterMm: 1,
});

interface RearPlateLensOptions {
  plates?: RearPlateData[];
  /** Physical gap from the last lens surface to the first plate. */
  gapBefore?: number;
  /** Optional focus variation on the last lens gap (`var["2"]`), physical plate-model values. */
  lastGapRange?: VarRange;
  imageFormat?: LensData["imageFormat"];
  key?: string;
}

/**
 * Simple positive element followed by modeled `rearPlates` (physical patent gaps).
 *
 * Pair with `buildRearPlateAirEquivalentLens()` — the legacy t/n fold of the same stack — to check that the
 * expansion preserves paraxial focus while adding real plate behavior.
 */
export function buildRearPlateLens({
  plates = [REAR_PLATE_FIXTURE],
  gapBefore = 44,
  lastGapRange,
  imageFormat,
  key = "test-rear-plate",
}: RearPlateLensOptions = {}): RuntimeLens {
  return buildFixture({
    key,
    surfaces: simplePositiveSurfaces(1, 5, gapBefore),
    rearPlates: plates,
    ...(lastGapRange ? { var: { "2": lastGapRange } } : {}),
    ...(imageFormat ? { imageFormat } : {}),
  });
}

/** The same stack as `buildRearPlateLens()` with the plates folded into the last gap as Σ(t/n + gapAfter). */
export function buildRearPlateAirEquivalentLens({
  plates = [REAR_PLATE_FIXTURE],
  gapBefore = 44,
  lastGapRange,
  key = "test-rear-plate-air-equivalent",
}: RearPlateLensOptions = {}): RuntimeLens {
  const fold = rearPlateAirEquivalentMm(plates);
  const foldRange = lastGapRange?.map((value) => (value as number) + fold) as VarRange | undefined;
  return buildFixture({
    key,
    surfaces: simplePositiveSurfaces(1, 5, gapBefore + fold),
    ...(foldRange ? { var: { "2": foldRange } } : {}),
  });
}

/* ── Teleconverter fixtures ──────────────────────────────────────────────
 *
 * Hosts are built in exact paraxial focus (last gap = paraxial back focus), so a composed system's focus error
 * is attributable to the composition rather than to the fixture. */

/** Distance behind the last vertex where a paraxial ray launched at unit height with slope `u0` crosses the axis. */
function paraxialImageDistance(surfaces: SurfaceData[], u0 = 0): number {
  const { y, u } = paraxialTrace(surfaces, 1, u0, { skipLastTransfer: true });
  return -y / u;
}

/** Virtual-object distance the fixture converter is designed for, mm behind its first vertex. */
export const TELECONVERTER_FIXTURE_OBJECT_DISTANCE_MM = 30;

/**
 * Plano-concave 1.4x converter: one negative element whose authored back focus is its exact paraxial conjugate.
 *
 * @param overrides - fields replaced on the fixture
 * @returns teleconverter data that passes `validateTeleconverterData`
 */
export function teleconverterFixture(overrides: Partial<TeleconverterData> = {}): TeleconverterData {
  const surfaces: SurfaceData[] = [
    { label: "1", R: -54, d: 2, nd: 1.5168, elemId: 1, sd: 12 },
    { label: "2", R: 1e15, d: 0, nd: 1.0, elemId: 0, sd: 12 },
  ];
  surfaces[1].d = paraxialImageDistance(surfaces, -1 / TELECONVERTER_FIXTURE_OBJECT_DISTANCE_MM);
  return {
    key: "test-teleconverter",
    name: "Test 1.4x converter",
    magnification: 1.4,
    lensMounts: ["nikon-f"],
    elementCount: 1,
    groupCount: 1,
    elements: [{ ...BASE_ELEMENT, name: "TL1", label: "Converter element", type: "Plano-Concave Negative" }],
    surfaces,
    masterImageDistanceMm: TELECONVERTER_FIXTURE_OBJECT_DISTANCE_MM,
    ...overrides,
  };
}

interface TeleconverterHostOptions {
  /** Focus variation added to the infinity back focus, as offsets in mm (`[0, 5]` = unit focus by 5 mm). */
  lastGapFocusOffsets?: [number, number];
  /** Model this plate stack behind the lens; the last gap is shortened so paraxial focus is unchanged. */
  plates?: RearPlateData[];
  overrides?: Partial<LensData>;
}

/**
 * Prime host for converter tests: the simple positive element, in paraxial focus, declaring converter acceptance.
 *
 * @returns defaulted lens data (not built), so tests can compose before building
 */
export function teleconverterHostData({
  lastGapFocusOffsets,
  plates,
  overrides = {},
}: TeleconverterHostOptions = {}): LensData {
  const surfaces = simplePositiveSurfaces(1, 5, 0);
  const airBackFocus = paraxialImageDistance(surfaces);
  const lastGap = airBackFocus - (plates ? rearPlateAirEquivalentMm(plates) : 0);
  surfaces[2].d = lastGap;
  return catalogLensData({
    key: "test-teleconverter-host",
    name: "Test converter host",
    closeFocusM: 0.5,
    yScFill: 0.55,
    nominalFno: 2,
    fstopSeries: [2, 2.8, 4, 5.6, 8, 11, 16],
    lensMounts: ["nikon-f"],
    acceptsTeleconverters: true,
    elementCount: 1,
    groupCount: 1,
    elements: [BASE_ELEMENT],
    surfaces,
    ...(plates ? { rearPlates: plates } : {}),
    ...(lastGapFocusOffsets
      ? { var: { "2": [lastGap + lastGapFocusOffsets[0], lastGap + lastGapFocusOffsets[1]] }, varLabels: [["2", "BF"]] }
      : {}),
    ...overrides,
  });
}

/**
 * Three-station zoom host: two positive elements whose separation is the zoom variable, in paraxial focus at
 * every station.
 *
 * @param overrides - fields replaced on the fixture (e.g. `zoomApertureModel`)
 * @returns defaulted zoom lens data (not built)
 */
export function teleconverterZoomHostData(overrides: Partial<LensData> = {}): LensData {
  const separations = [5, 12, 20];
  const stationSurfaces = (separation: number): SurfaceData[] => [
    { label: "STO", R: 1e15, nd: 1.0, sd: 15, d: 1, elemId: 0 },
    { label: "1", R: 80, nd: 1.5168, sd: 15, d: 4, elemId: 1 },
    { label: "2", R: -80, nd: 1.0, sd: 15, d: separation, elemId: 0 },
    { label: "3", R: 80, nd: 1.5168, sd: 15, d: 4, elemId: 2 },
    { label: "4", R: -80, nd: 1.0, sd: 15, d: 0, elemId: 0 },
  ];
  const backFocus = separations.map((separation) => paraxialImageDistance(stationSurfaces(separation)));
  const focalLengths = separations.map((separation, station) => {
    const surfaces = stationSurfaces(separation);
    surfaces[4].d = backFocus[station];
    return -1 / paraxialTrace(surfaces, 1, 0, { skipLastTransfer: true }).u;
  });
  const surfaces = stationSurfaces(separations[0]);
  surfaces[4].d = backFocus[0];
  return catalogLensData({
    key: "test-teleconverter-zoom-host",
    name: "Test converter zoom host",
    closeFocusM: 0.5,
    yScFill: 0.55,
    nominalFno: 4,
    fstopSeries: [4, 5.6, 8, 11, 16],
    lensMounts: ["nikon-f"],
    acceptsTeleconverters: true,
    elements: [BASE_ELEMENT, { ...BASE_ELEMENT, id: 2, name: "Fixture element 2", label: "L2" }],
    surfaces,
    zoomPositions: focalLengths.map((focalLength) => Math.round(focalLength * 100) / 100),
    var: {
      "2": separations.map((separation) => [separation, separation]),
      "4": backFocus.map((gap) => [gap, gap]),
    },
    varLabels: [
      ["2", "D2"],
      ["4", "BF"],
    ],
    ...overrides,
  });
}

/** Explicit compiler records for synthetic probes that intentionally bypass full-lens validation/constants. */
export function registerRuntimeFixture(runtime: RuntimeLens): RuntimeLens {
  const input = compileConstruction(
    { ...constructionFixtureData(runtime), lensShiftFrac: runtime.lensShiftFrac, surfaces: runtime.S },
    constructionFixtureData(runtime),
  );
  input.stopIdx = runtime.stopIdx;
  input.projection = runtime.projection;
  input.opticalPath = runtime.opticalPath;
  input.isFoldedOptics = runtime.isFoldedOptics;
  const {
    source: _source,
    attachedTeleconverter: _attachedTeleconverter,
    S: _S,
    N: _N,
    ES: _ES,
    elements: _elements,
    lastLensSurfaceIdx: _lastLensSurfaceIdx,
    asphByIdx: _asphByIdx,
    varByIdx: _varByIdx,
    vdByIdx: _vdByIdx,
    spectralByIdx: _spectralByIdx,
    indexByIdx: _indexByIdx,
    varLabels: _varLabels,
    groups: _groups,
    doublets: _doublets,
    perspectiveControl: _perspectiveControl,
    aberrationControl: _aberrationControl,
    projection: _projection,
    opticalPath: _opticalPath,
    stopIdx: _stopIdx,
    labelIdx: _labelIdx,
    ...constants
  } = runtime;
  const prescription = compilePrescription(input, runtime.source, runtime.attachedTeleconverter);
  const compiled = completeCompilation(
    {
      ...prescription,
      lastLensSurfaceIndex: runtime.lastLensSurfaceIdx ?? runtime.N - 1,
      displayElementSpans: runtime.ES,
    },
    Object.freeze(constants),
  );
  associateRuntimeView(compiled, runtime);
  return runtime;
}

/**
 * Build request fixtures from the existing runtime fixture builders.
 * @param L - registered synthetic or catalog runtime fixture
 * @param focusT - normalized focus control
 * @param zoomT - normalized zoom control
 * @param aberrationT - normalized aberration control
 * @returns request using fixture aperture/EFL defaults
 */
export function analysisRequestForLens(L: RuntimeLens, focusT = 0, zoomT = 0, aberrationT = 0) {
  return createAnalysisRequest({
    preparedState: prepareRuntimeState(L, focusT, zoomT, aberrationT),
    dynamicEFL: L.EFL,
    currentEPSD: L.EP?.epSD ?? 0,
    currentPhysStopSD: L.stopPhysSD,
  });
}

/** Build requests from the explicit fixture coordinates used by ray-reference assertions. */
export function analysisRequestAt(
  L: RuntimeLens,
  options: {
    zPos?: readonly number[];
    focusT?: number;
    zoomT?: number;
    aberrationT?: number;
    currentEPSD?: number;
    currentPhysStopSD?: number;
    fieldGeometry?: import("../../../src/optics/fieldGeometry.js").FieldGeometryState;
    sampling?: import("../../../src/optics/analysis/analysisQuality.js").AnalysisSamplingOptions;
  },
) {
  const state = prepareRuntimeState(L, options.focusT ?? 0, options.zoomT ?? 0, options.aberrationT ?? 0);
  return createAnalysisRequest({
    preparedState: options.zPos ? stateWithZ(state, options.zPos) : state,
    dynamicEFL: L.EFL,
    currentEPSD: options.currentEPSD ?? L.EP.epSD,
    currentPhysStopSD: options.currentPhysStopSD ?? L.stopPhysSD,
    fieldGeometry: options.fieldGeometry,
    sampling: options.sampling,
  });
}

/** Preserve synthetic MTF fixtures while moving their entry-call inputs onto a request. */
export function mtfInputs(
  state: import("../../../src/optics/types.js").PreparedGeometry,
  options: import("../../../src/types/mtf.js").MtfOptions,
): [
  import("../../../src/optics/analysis/request.js").AnalysisRequest,
  import("../../../src/types/mtf.js").MtfRequestOptions,
] {
  return [
    createAnalysisRequest({
      preparedState: state,
      dynamicEFL: 0,
      currentEPSD: options.pupilSemiDiameterMm,
      currentPhysStopSD: options.stopSemiDiameterMm,
    }),
    options,
  ];
}

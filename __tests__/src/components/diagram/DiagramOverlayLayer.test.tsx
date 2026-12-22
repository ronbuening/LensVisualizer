// @vitest-environment jsdom
/** Diagram overlay regression tests for pupil markers and unobstructed rendering. */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import DiagramOverlayLayer from "../../../../src/components/diagram/DiagramOverlayLayer.js";
import { createCoordinateTransforms } from "../../../../src/optics/diagramGeometry.js";
import * as fieldGeometry from "../../../../src/optics/fieldGeometry.js";
import { doLayoutForRuntimeLens, stopInnerBlockedSemiDiameter } from "../../../../src/optics/optics.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import themes from "../../../../src/utils/theme/themes.js";
import {
  buildFixtureLens,
  CATALOG_CONSTRUCTION_FIXTURES,
  obstructedConcentricMirror,
} from "../../optics/constructionFixtures.js";

function renderOverlay(lens: RuntimeLens) {
  const { z, imgZ } = doLayoutForRuntimeLens(0, 0, lens);
  const { sx, sy, IX, effectiveSC } = createCoordinateTransforms({
    svgW: lens.svgW,
    svgH: lens.svgH,
    SC: lens.SC,
    YSC: lens.YSC,
    lensShiftFrac: lens.lensShiftFrac,
    imgMM: imgZ,
    scaleRatio: null,
    zExtent: { min: Math.min(...z), max: Math.max(...z) },
  });
  const markup = renderToStaticMarkup(
    <svg>
      <DiagramOverlayLayer
        lens={lens}
        theme={themes.dark}
        dark
        sx={sx}
        sy={sy}
        IX={IX}
        effectiveSC={effectiveSC}
        zPos={z}
        IMG_MM={imgZ}
        shapes={[]}
        stopZ={z[lens.stopIdx]}
        currentPhysStopSD={lens.stopPhysSD}
        chromaticRayFanSpread={null}
        showChromatic={false}
        showPupils
        zoomT={0}
        act={null}
        flashVisible={false}
        flashKey={0}
        flashFading={false}
      />
    </svg>,
  );
  return { markup, sy };
}

function parseOverlay(markup: string): Element {
  return new DOMParser().parseFromString(markup, "text/html").querySelector("svg")!;
}

function expectUnchangedOverlay(lens: RuntimeLens) {
  const { markup: after } = renderOverlay(lens);
  // Returning null selects the original paraxial pupil calculation for the before render.
  const annularPupil = vi.spyOn(fieldGeometry, "annularExitPupilAtState").mockReturnValue(null);
  try {
    expect(after).toBe(renderOverlay(lens).markup);
  } finally {
    annularPupil.mockRestore();
  }

  const { pupilEntrance, pupilExit } = themes.dark;
  const selector = [pupilEntrance, pupilExit]
    .flatMap((color) => [`line[stroke="${color}"]`, `text[fill="${color}"]`, `circle[fill="${color}"]`])
    .join(", ");
  const markers = parseOverlay(after).querySelectorAll(selector);
  expect(Array.from(markers, (marker) => marker.outerHTML).join("\n")).toMatchSnapshot();
}

describe("DiagramOverlayLayer pupil markers", () => {
  it("renders the concentric mirror's exit pupil at the stop's x coordinate with the annulus-pair radius", () => {
    const { markup, sy } = renderOverlay(obstructedConcentricMirror());
    const xp = markup.match(/<text x="([^"]+)"[^>]*>XP<\/text>/);
    const stopLabel = markup.match(/<text x="([^"]+)"[^>]*>STO<\/text>/);
    expect(xp).not.toBeNull();
    expect(stopLabel).not.toBeNull();
    const xpX = Number(xp![1]);
    const stopX = Number(stopLabel![1]);
    expect(Math.abs(xpX - stopX), `XP x: ${xpX} px, stop x: ${stopX} px`).toBeLessThanOrEqual(0.01);

    const xpLine = parseOverlay(markup).querySelector(`line[stroke="${themes.dark.pupilExit}"][stroke-dasharray]`);
    expect(xpLine).not.toBeNull();
    // Independent closed-form spherical reflection at the 1%-field probe, in mm.
    const expectedRadius = 30.654650230789;
    const topY = Number(xpLine!.getAttribute("y1") ?? NaN);
    const bottomY = Number(xpLine!.getAttribute("y2") ?? NaN);
    expect(Math.abs(topY - sy(-expectedRadius)), `XP y1: ${topY} px`).toBeLessThanOrEqual(0.01);
    expect(Math.abs(bottomY - sy(expectedRadius)), `XP y2: ${bottomY} px`).toBeLessThanOrEqual(0.01);
  });

  it("preserves the SVG markup on a refractive lens", () => {
    const lens = buildFixtureLens(CATALOG_CONSTRUCTION_FIXTURES["zeiss-planar-t-50f14"]);
    expectUnchangedOverlay(lens);
  });

  it("preserves the SVG markup on a folded lens with a clear stop", () => {
    const data = structuredClone(CATALOG_CONSTRUCTION_FIXTURES["reference-spherical-primary-mirror"]);
    const primary = data.surfaces[1];
    primary.interaction = { ...primary.interaction!, inactiveSide: "ignore" };
    const lens = buildFixtureLens(data);
    expect(stopInnerBlockedSemiDiameter(lens)).toBe(0);
    expectUnchangedOverlay(lens);
  });
});

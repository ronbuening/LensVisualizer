// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import BokehPreviewGrid from "../../../../../src/components/display/analysis/BokehPreviewGrid.js";
import { projectAnalysisResult } from "../../../../../src/components/hooks/analysisTransport.js";
import Nikon500New from "../../../../../src/lens-data/nikon/NikonReflexNikkor500mmf8New.data.js";
import MovingCassegrain from "../../../../../src/lens-data/reference/ReferenceCassegrainMovingFocus.data.js";
import { computeBokehPreviewPair } from "../../../../../src/optics/analysis.js";
import themes from "../../../../../src/utils/theme/themes.js";
import type { BokehPreviewResult } from "../../../../../src/optics/analysis/aberration/types.js";
import { analysisRequestAt, build } from "../../../optics/testLensFixtures.js";

function field(overrides: Partial<BokehPreviewResult["fields"][number]> = {}): BokehPreviewResult["fields"][number] {
  return {
    fieldFraction: 0,
    label: "Center",
    fieldAngleDeg: 0,
    totalRays: 1,
    passedRays: 1,
    unaimedRays: 0,
    blockedRays: 0,
    usable: true,
    points: [],
    centroidSagittal: 0,
    centroidTangential: 0,
    rmsRadiusMm: 0.1,
    maxRadiusMm: 0.2,
    transmission: 0.75,
    centerToRimRatio: 1.4,
    brightnessCharacter: "center-bright",
    radialProfile: {
      centerDensity: 1,
      rimDensity: 0.7,
      bins: [
        { innerRadiusFraction: 0, outerRadiusFraction: 0.5, radiusFraction: 0.25, density: 1, energyFraction: 0.7 },
        {
          innerRadiusFraction: 0.5,
          outerRadiusFraction: 1,
          radiusFraction: 0.75,
          density: 0.35,
          energyFraction: 0.3,
        },
      ],
    },
    pupilFootprint: {
      samples: [{ index: 0, xFraction: 0.25, yFraction: -0.25, pupilRadius: 0.35, pupilAzimuth: 0, weight: 0.01 }],
      transmission: 0.75,
      centroidSagittal: 0.1,
      centroidTangential: -0.1,
      spanSagittal: 0.5,
      spanTangential: 0.45,
      shiftRadius: 0.2,
      catEyeAspect: 1.1,
    },
    ...overrides,
  };
}

afterEach(() => cleanup());

describe("BokehPreviewGrid", () => {
  it.each([
    [Nikon500New, 0.0055, 0.75, "EDGE-BRIGHT", "C/R < 0.05"],
    [MovingCassegrain, 0, 0, "CENTER-BRIGHT", "C/R > 100"],
  ] as const)("bounds the folded ratio for %s at focus %s after worker projection", (data, focusT, f, label, ratio) => {
    const request = analysisRequestAt(build(data), { focusT, sampling: { bokehFieldFractions: [f] } });
    const pair = projectAnalysisResult("computeBokehPreviewPair", computeBokehPreviewPair(request));
    render(<BokehPreviewGrid result={pair.infinity!} t={themes.dark} />);
    expect(screen.getByText(label)).toBeTruthy();
    expect(screen.getByText(ratio)).toBeTruthy();
    expect(screen.queryByText(/C\/R (0\.00|999\.00)/)).toBeNull();
  });

  it("requires both folded estimates to agree at the displayed precision even for a resolved class", () => {
    render(
      <BokehPreviewGrid
        t={themes.dark}
        result={{
          defocusDeltaMm: 0,
          sharedHalfRangeMm: 0.1,
          fields: [
            { ...field(), label: { text: "Center", ratioRange: [1.398, 1.401] } },
            {
              ...field({ fieldFraction: 0.25 }),
              label: { text: "25%", source: "distant-at-close-focus", ratioRange: [1.396, 1.404] },
            },
          ],
        }}
      />,
    );
    expect(screen.getAllByText("CENTER-BRIGHT")).toHaveLength(2);
    expect(screen.getByText("C/R 1.40")).toBeTruthy();
    expect(screen.getByText("C/R 1.39–1.41")).toBeTruthy();
  });

  it("renders usable fields with brightness labels and mechanical-vignette inset labels", () => {
    render(
      <BokehPreviewGrid
        t={themes.dark}
        result={{
          defocusDeltaMm: -0.12,
          sharedHalfRangeMm: 0.2,
          fields: [
            field({ fieldFraction: 0, label: "Center", brightnessCharacter: "center-bright" }),
            field({ fieldFraction: 0.25, label: "25%", brightnessCharacter: "edge-bright", fieldAngleDeg: 3.5 }),
          ],
        }}
      />,
    );

    expect(screen.getByText("CENTER-BRIGHT")).toBeTruthy();
    expect(screen.getByText("EDGE-BRIGHT")).toBeTruthy();
    expect(screen.getAllByText("MECH")).toHaveLength(2);
    expect(screen.getByText("Front defocus")).toBeTruthy();
  });

  it("renders insufficient-data tiles without crashing", () => {
    render(
      <BokehPreviewGrid
        t={themes.dark}
        result={{
          defocusDeltaMm: 0.05,
          sharedHalfRangeMm: 0.01,
          fields: [
            field({
              usable: false,
              radialProfile: { centerDensity: 0, rimDensity: 0, bins: [] },
              transmission: 0,
              brightnessCharacter: "neutral",
            }),
          ],
        }}
      />,
    );

    expect(screen.getByText("Insufficient data")).toBeTruthy();
    expect(screen.getByText("NEUTRAL")).toBeTruthy();
    expect(screen.getByText("Rear defocus")).toBeTruthy();
  });

  it("keeps the field angle and shows why the brightness is unavailable", () => {
    render(
      <BokehPreviewGrid
        t={themes.dark}
        result={{
          defocusDeltaMm: 0,
          sharedHalfRangeMm: 0.1,
          fields: [
            {
              ...field({ fieldFraction: 0.75, label: "75%", fieldAngleDeg: 3.62, usable: false }),
              brightnessCharacter: { unavailableReason: "reference-pair-incomplete" },
            },
            {
              ...field({ fieldFraction: 0.5, label: "50%", fieldAngleDeg: 2.41 }),
              brightnessCharacter: { unavailableReason: "sampling-did-not-converge", ratioRange: [0.83, 0.98] },
            },
            {
              ...field({ fieldFraction: 0.25, label: "25%", fieldAngleDeg: 1.2 }),
              brightnessCharacter: { unavailableReason: "class-boundary", ratioRange: [1.1495, 1.151] },
            },
          ],
        }}
      />,
    );

    expect(screen.getByText("3.6 deg")).toBeTruthy();
    expect(screen.getByText("Reference pair incomplete")).toBeTruthy();
    expect(screen.getByText("Sampling did not converge")).toBeTruthy();
    expect(screen.getByText("Brightness unavailable")).toBeTruthy();
    expect(screen.getByText("C/R 0.8300–0.9800")).toBeTruthy();
    expect(screen.getByText("C/R 1.1495–1.1510")).toBeTruthy();
    const tile = screen.getByText("25%").closest("g")!;
    expect(tile.textContent).toContain("Brightness is too close to a class boundary to call");
    expect(tile.querySelectorAll("path")).toHaveLength(2);
    expect(tile.textContent).toContain("MECH");
    expect(screen.getAllByText("Insufficient data")).toHaveLength(1);
    expect(screen.queryByText("NEUTRAL")).toBeNull();
    expect(screen.queryByText(/NaN|CENTER-BRIGHT|EDGE-BRIGHT/)).toBeNull();
  });
});

// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ChromaticFieldCurvaturePlot from "../../../../../src/components/display/analysis/ChromaticFieldCurvaturePlot.js";
import FieldCurvatureMeanPlot from "../../../../../src/components/display/analysis/FieldCurvatureMeanPlot.js";
import FieldCurvaturePlot from "../../../../../src/components/display/analysis/FieldCurvaturePlot.js";
import AstigmatismPlot from "../../../../../src/components/display/analysis/AstigmatismPlot.js";
import VignettingChart from "../../../../../src/components/display/analysis/VignettingChart.js";
import ComparisonLineChart from "../../../../../src/components/display/analysis/charts/ComparisonLineChart.js";
import LocaInsetWidget from "../../../../../src/components/diagram/LocaInsetWidget.js";
import ChromaticOverlayContent from "../../../../../src/components/diagram/ChromaticOverlayContent.js";
import ChromaticFanSpreadWidget from "../../../../../src/components/diagram/ChromaticFanSpreadWidget.js";
import {
  angleTicks,
  formatSignedCompactTick,
  linearScale,
  nearestSampleIndex,
  niceTicks,
  unionDomains,
  svgPath,
  symmetricDomain,
} from "../../../../../src/components/display/analysis/charts/chartMath.js";
import themes from "../../../../../src/utils/theme/themes.js";
import type { FieldCurvatureResult } from "../../../../../src/optics/analysis/aberration/types.js";
import type { FieldCurvatureFieldResult } from "../../../../../src/optics/analysis/aberration/types.js";
import type { VignettingSample } from "../../../../../src/optics/analysis/vignetting/vignetting.js";

function field(
  fieldFraction: number,
  petzvalShiftMm: number,
  chiefImageHeight: number,
  usable = true,
  chromaticFieldShifts: FieldCurvatureFieldResult["chromaticFieldShifts"] = null,
): FieldCurvatureFieldResult {
  return {
    fieldFraction,
    label: `${fieldFraction}`,
    fieldAngleDeg: fieldFraction * 20,
    sampleCount: 4,
    validSampleCount: usable ? 4 : 0,
    clippedSampleCount: usable ? 0 : 4,
    chiefImageHeight,
    tangentialBestFocusZ: 0,
    sagittalBestFocusZ: 0,
    petzvalBestFocusZ: 0,
    tangentialShiftMm: 0,
    sagittalShiftMm: 0,
    petzvalShiftMm,
    astigmaticDifferenceMm: 0,
    astigmaticDifferenceUm: 0,
    chromaticFieldShifts,
    usable,
  };
}

function fieldCurvatureResult(fields: ReturnType<typeof field>[]): FieldCurvatureResult {
  return {
    fieldFractions: fields.map((sample) => sample.fieldFraction),
    curveFieldFractions: fields.map((sample) => sample.fieldFraction),
    fields,
    curveFields: fields,
    usableFieldCount: fields.filter((sample) => sample.usable).length,
    imagePlaneZ: 0,
    sharedFocusShiftHalfRangeMm: 0,
    maxAstigmaticDifferenceMm: 0,
    maxAstigmaticDifferenceUm: 0,
    edgeTangentialShiftMm: 0,
    edgeSagittalShiftMm: 0,
    chromaticFocusSpreadMm: null,
  };
}

function vignettingSample(
  fieldAngleDeg: number,
  unvignettedFraction: number | null,
  relativeIllumination: number | null,
): VignettingSample {
  return {
    fieldAngleDeg,
    fieldFraction: fieldAngleDeg / 20,
    unvignettedFraction,
    relativeIllumination,
    sampleCount: 3216,
    transmittedCount: 0,
    blockedCount: 0,
    unaimedCount: 0,
    failedCount: 0,
    unavailableReason: unvignettedFraction === null ? "too-many-unaimed" : null,
    relativeIlluminationReason: relativeIllumination === null ? "cosine-map-folds" : null,
  };
}

const vignetteSamples: VignettingSample[] = [
  vignettingSample(0, 1, 1),
  vignettingSample(10, 0.82, 0.76),
  vignettingSample(20, 0.55, 0.43),
];

describe("analysis chart coverage", () => {
  afterEach(() => cleanup());

  it("renders the Petzval mean plot from usable fields only and shows capped scale state", () => {
    const result = fieldCurvatureResult([
      field(0, 0, 0),
      field(0.5, 2.5, 1),
      field(1, -0.6, 1),
      field(0.75, 99, 99, false),
    ]);

    const { container } = render(<FieldCurvatureMeanPlot result={result} t={themes.dark} />);

    expect(screen.getByText(/Petzval reference curve/i)).toBeTruthy();
    expect(screen.getByText("Current image plane")).toBeTruthy();
    expect(screen.getByText("Scale capped to image circle")).toBeTruthy();
    expect(container.querySelector("polyline")?.getAttribute("points")).not.toContain("99");
    expect(container.querySelectorAll("circle")).toHaveLength(3);
    expect(container.querySelector("polygon")).toBeTruthy();
  });

  it("keeps the Petzval mean plot stable when no field samples are usable", () => {
    const result = fieldCurvatureResult([field(0.5, 3, 2, false)]);
    const { container } = render(<FieldCurvatureMeanPlot result={result} t={themes.dark} />);

    expect(screen.getByText("Current image plane")).toBeTruthy();
    expect(container.querySelector("polyline")).toBeNull();
    expect(container.querySelector("polygon")).toBeNull();
  });

  it("leaves a field without a real-ray focus out of the real-ray plots", () => {
    const measured = (sample: FieldCurvatureFieldResult): FieldCurvatureFieldResult => ({
      ...sample,
      diagnosticTangentialShiftMm: 0.01,
      diagnosticSagittalShiftMm: -0.01,
      diagnosticAstigmaticDifferenceMm: -0.02,
    });
    const all = fieldCurvatureResult([measured(field(0, 0, 0)), measured(field(0.5, 0, 5)), measured(field(1, 0, 10))]);
    const partial = fieldCurvatureResult([measured(field(0, 0, 0)), measured(field(0.5, 0, 5)), field(1, 0, 10)]);
    const circles = (element: React.ReactElement) => {
      const { container } = render(element);
      const count = container.querySelectorAll("circle").length;
      cleanup();
      return count;
    };
    expect(circles(<FieldCurvaturePlot result={partial} t={themes.dark} />)).toBe(
      circles(<FieldCurvaturePlot result={all} t={themes.dark} />) - 1,
    );
    expect(circles(<AstigmatismPlot result={partial} t={themes.dark} mode="realRay" />)).toBe(
      circles(<AstigmatismPlot result={all} t={themes.dark} mode="realRay" />) - 1,
    );
  });

  it("renders violet values in chromatic field-curvature traces", () => {
    const shifts = (base: number): FieldCurvatureFieldResult["chromaticFieldShifts"] => [
      { channel: "R", tangentialShiftMm: base - 0.03, sagittalShiftMm: base - 0.02 },
      { channel: "G", tangentialShiftMm: base, sagittalShiftMm: base + 0.01 },
      { channel: "B", tangentialShiftMm: base + 0.02, sagittalShiftMm: base + 0.03 },
      { channel: "V", tangentialShiftMm: base + 0.04, sagittalShiftMm: base + 0.05 },
    ];
    const result = fieldCurvatureResult([
      field(0, 0, 0, true, shifts(0)),
      field(0.5, 0, 0, true, shifts(0.03)),
      field(1, 0, 0, true, shifts(0.06)),
    ]);

    const { container } = render(<ChromaticFieldCurvaturePlot result={result} t={themes.dark} />);

    expect(screen.getByText("V T/S")).toBeTruthy();
    expect(container.querySelectorAll("polyline")).toHaveLength(8);
  });

  it("renders vignetting fallback for insufficient samples", () => {
    render(<VignettingChart samples={[vignetteSamples[0]]} t={themes.dark} />);

    expect(screen.getByText("Not enough data to plot vignetting curve.")).toBeTruthy();
  });

  it("renders vignetting curves, ticks, labels, and custom dimensions", () => {
    const { container } = render(
      <VignettingChart samples={vignetteSamples} t={themes.dark} width={420} height={260} />,
    );

    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 420 260");
    expect(screen.getByText("Unvignetted")).toBeTruthy();
    expect(screen.getByText("Relative")).toBeTruthy();
    expect(screen.getByText("20°")).toBeTruthy();
    expect(screen.getByText("Field angle (°)")).toBeTruthy();
    expect(container.querySelectorAll("path")).toHaveLength(2);
    expect(container.querySelectorAll("circle")).toHaveLength(6);
  });

  it("extends the axis above 1 when a field is brighter than the axis", () => {
    const { container } = render(
      <VignettingChart samples={[vignettingSample(0, 0.9, 1), vignettingSample(40, 0.8, 1.6)]} t={themes.dark} />,
    );

    expect(screen.getByText("1.50")).toBeTruthy();
    const circles = [...container.querySelectorAll("circle")].map((circle) => Number(circle.getAttribute("cy")));
    // Every dot stays inside the plot: the highest is the edge's illumination, below the frame's top margin.
    expect(Math.min(...circles)).toBeGreaterThan(0);
  });

  it("breaks a curve at a field without a figure instead of drawing through it", () => {
    const { container } = render(
      <VignettingChart
        samples={[vignettingSample(0, 1, 1), vignettingSample(10, 0.9, null), vignettingSample(20, 0.7, 0.5)]}
        t={themes.dark}
      />,
    );

    const [unvignetted, illumination] = [...container.querySelectorAll("path")].map((path) => path.getAttribute("d")!);
    expect(unvignetted.match(/M/g)).toHaveLength(1);
    expect(illumination.match(/M/g)).toHaveLength(2);
    expect(container.querySelectorAll("circle")).toHaveLength(5);
  });

  it("renders LoCA inset channels, formatting, custom placement, and click handling", () => {
    const onClick = vi.fn();
    const { container } = render(
      <svg>
        <LocaInsetWidget
          chromaticRayFanSpread={{
            axialInterceptSpreadMm: 0.0004,
            imagePlaneHeightSpreadMm: 0,
            axialIntercepts: { R: -0.02, G: 0, B: 0.03 },
            imagePlaneHeights: {},
          }}
          effectiveSC={1}
          IMG_MM={0}
          IX={100}
          svgW={400}
          sy={() => 80}
          t={themes.dark}
          width={160}
          height={140}
          originX={12}
          originY={18}
          fontScale={1.4}
          onClick={onClick}
          dispersionQuality="lineIndices"
        />
      </svg>,
    );

    expect(screen.getByText("LoCA")).toBeTruthy();
    expect(screen.getByText("R")).toBeTruthy();
    expect(screen.getByText("G")).toBeTruthy();
    expect(screen.getByText("B")).toBeTruthy();
    expect(screen.getByText("Line indices")).toBeTruthy();
    expect(screen.getByText("0.4 µm")).toBeTruthy();
    expect(container.querySelector("rect")?.getAttribute("x")).toBe("12");

    fireEvent.click(container.querySelector("g")!);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders off-axis fan-spread inset channels and image-plane formatting", () => {
    render(
      <svg>
        <ChromaticFanSpreadWidget
          chromaticRayFanSpread={{
            axialInterceptSpreadMm: 0,
            imagePlaneHeightSpreadMm: 0.0005,
            axialIntercepts: {},
            imagePlaneHeights: { R: -0.00025, G: 0, B: 0.00025 },
          }}
          effectiveSC={1}
          t={themes.dark}
          width={160}
          height={140}
          originX={12}
          originY={18}
          fontScale={1.4}
          dispersionQuality="lineIndices"
        />
      </svg>,
    );

    expect(screen.getByText("FAN")).toBeTruthy();
    expect(screen.getByText("Line indices")).toBeTruthy();
    expect(screen.queryByText("IMAGE HEIGHT")).toBeNull();
    expect(screen.getByText("R")).toBeTruthy();
    expect(screen.getByText("G")).toBeTruthy();
    expect(screen.getByText("B")).toBeTruthy();
    expect(screen.getByText("0.5 µm")).toBeTruthy();
  });

  it("renders LoCA and off-axis fan as the chromatic overlay panels", () => {
    const { container } = render(
      <ChromaticOverlayContent
        chromaticSpreadStale
        chromaticRayFanSpread={{
          axialInterceptSpreadMm: 0.0004,
          imagePlaneHeightSpreadMm: 0,
          axialIntercepts: { R: -0.02, G: 0, B: 0.03 },
          imagePlaneHeights: {},
        }}
        chromaticRayFanSpreads={{
          onAxis: {
            axialInterceptSpreadMm: 0.0004,
            imagePlaneHeightSpreadMm: 0,
            axialIntercepts: { R: -0.02, G: 0, B: 0.03 },
            imagePlaneHeights: {},
          },
          offAxis: {
            axialInterceptSpreadMm: 0.0008,
            imagePlaneHeightSpreadMm: 0.0005,
            axialIntercepts: { R: -0.04, G: 0, B: 0.04 },
            imagePlaneHeights: { R: -0.00025, G: 0, B: 0.00025 },
          },
        }}
        effectiveSC={1}
        IMG_MM={0}
        t={themes.dark}
        dispersionQuality="lineIndices"
      />,
    );

    expect(screen.getByText("LoCA")).toBeTruthy();
    expect(screen.getByText("FAN")).toBeTruthy();
    expect(screen.getAllByText("Line indices")).toHaveLength(2);
    expect(screen.getByText("LoCA / Axial Color")).toBeTruthy();
    expect(screen.getByText("Off-Axis Fan")).toBeTruthy();
    expect(screen.getByText(/OFF-AXIS FAN/)).toBeTruthy();
    expect(screen.getByText(/LoCA \/ axial color/)).toBeTruthy();
    expect(screen.getByText(/Off-axis fan/)).toBeTruthy();
    expect(screen.getByText(/lateral color\/TCA remains a separate chief-ray image-height metric/)).toBeTruthy();
    expect(screen.queryByText("Lateral Color (TCA)")).toBeNull();
    expect(screen.getByText("0.4 µm")).toBeTruthy();
    expect(screen.getAllByText("0.5 µm").length).toBeGreaterThan(0);
    expect(screen.queryByText("0.8 µm")).toBeNull();

    const charts = Array.from(container.querySelectorAll("svg"));
    const inset = screen.getByText("LoCA").closest("g[aria-busy]");
    expect(inset?.getAttribute("aria-busy")).toBe("true");
    expect(inset?.getAttribute("opacity")).toBe("0.65");
    const axial = screen.getByText(/LoCA \/ AXIAL COLOR /);
    expect(axial.getAttribute("aria-busy")).toBe("true");
    expect(axial.style.opacity).toBe("0.65");
    expect(screen.getByText(/OFF-AXIS FAN/).closest("[aria-busy], [style*='opacity']")).toBeNull();
    expect(charts[1].querySelector("[aria-busy]")).toBeNull();
    expect(charts).toHaveLength(2);
    expect(charts.map((chart) => chart.getAttribute("width"))).toEqual(["340", "340"]);
    expect(charts.map((chart) => chart.getAttribute("height"))).toEqual(["280", "280"]);
  });

  it("shares chart math helpers for scales, domains, ticks, and SVG paths", () => {
    const scale = linearScale(-1, 1, 100, 0);
    expect(scale(-1)).toBe(100);
    expect(scale(0)).toBe(50);
    expect(scale(1)).toBe(0);
    expect(symmetricDomain(2, 1.2, 0.5)).toEqual([-2.4, 2.4]);
    expect(niceTicks(-1, 1, 4)).toContain(0);
    expect(angleTicks(23)).toEqual([0, 5, 10, 15, 20]);
    expect(formatSignedCompactTick(0.25)).toBe("+0.25");
    expect(
      svgPath(
        [
          { x: 0, y: 1 },
          { x: 2, y: 3 },
        ],
        (p) => p.x,
        (p) => p.y,
      ),
    ).toBe("M0.0,1.0 L2.0,3.0");
  });

  it("auto-flips the LoCA inset when it would overflow the right edge", () => {
    const { container } = render(
      <svg>
        <LocaInsetWidget
          chromaticRayFanSpread={{
            axialInterceptSpreadMm: 0.02,
            imagePlaneHeightSpreadMm: 0,
            axialIntercepts: { G: 0 },
            imagePlaneHeights: {},
          }}
          effectiveSC={1}
          IMG_MM={0}
          IX={260}
          svgW={300}
          sy={() => 80}
          t={themes.dark}
        />
      </svg>,
    );

    expect(container.querySelector("rect")?.getAttribute("x")).toBe("140");
    expect(screen.getByText("20 µm")).toBeTruthy();
  });
});

describe("chart math for charts that share an axis", () => {
  it("covers every chart's range and ignores charts with nothing to draw", () => {
    expect(unionDomains([{ min: 0, max: 21.6 }, null, { min: 0, max: 14.2 }])).toEqual({ min: 0, max: 21.6 });
    expect(
      unionDomains([
        { min: 2.8, max: 16 },
        { min: 1.4, max: 11 },
      ]),
    ).toEqual({ min: 1.4, max: 16 });
    expect(unionDomains([null, undefined])).toBeNull();
  });

  it("finds the sample a linked crosshair reads, within half a step of the samples", () => {
    const samples = [0, 5, null, 15, 20];
    expect(nearestSampleIndex(samples, 6)).toBe(1);
    expect(nearestSampleIndex(samples, 14)).toBe(3);
    expect(nearestSampleIndex(samples, 22.4)).toBe(4);
    expect(nearestSampleIndex(samples, 23)).toBeNull();
    expect(nearestSampleIndex([8], 8)).toBe(0);
    expect(nearestSampleIndex([8], 9)).toBeNull();
    expect(nearestSampleIndex([null], 1)).toBeNull();
  });
});

describe("ComparisonLineChart", () => {
  const lenses = [
    {
      side: "a" as const,
      name: "Lens A",
      series: [
        {
          key: "first",
          label: "First",
          points: [
            { x: 0, y: 1 },
            { x: 50, y: 0.8 },
            { x: 100, y: 0.5 },
          ],
        },
        { key: "second", label: "Second", points: [{ x: 0, y: 1 }, null, { x: 100, y: 0.4 }] },
      ],
    },
    {
      side: "b" as const,
      name: "Lens B",
      series: [
        {
          key: "first",
          label: "First",
          points: [
            { x: 0, y: 0.9 },
            { x: 100, y: 0.7 },
          ],
        },
      ],
    },
  ];
  const axes = {
    title: "Illumination",
    xLabel: "Field",
    yLabel: "Share",
    xFormat: (x: number) => `${x}%`,
    yFormat: (y: number) => y.toFixed(2),
    yRange: "from-zero" as const,
    yExtent: 1,
  };

  it("draws each lens's series in the lens's color and reads both lenses at one crosshair", () => {
    const { container } = render(<ComparisonLineChart {...axes} lenses={lenses} t={themes.dark} />);
    const curves = [...container.querySelectorAll('[data-testid="comparison-curve"]')];
    expect(curves.map((curve) => `${curve.getAttribute("data-lens")}/${curve.getAttribute("data-series")}`)).toEqual([
      "a/first",
      "a/second",
      "b/first",
    ]);
    const strokes = curves.map((curve) => curve.querySelector("path")!);
    expect(strokes.map((path) => path.getAttribute("stroke"))).toEqual([
      themes.dark.compareSeries[0],
      themes.dark.compareSeries[0],
      themes.dark.compareSeries[1],
    ]);
    // A lens's second series is dashed; its first is solid in both lenses.
    expect(strokes.map((path) => path.getAttribute("stroke-dasharray"))).toEqual([null, "5,3", null]);
    expect(screen.getByRole("figure", { name: "Illumination, both lenses" })).toBeTruthy();

    const chart = screen.getByRole("group", { name: /^Illumination values/ });
    fireEvent.keyDown(chart, { key: "Home" });
    fireEvent.keyDown(chart, { key: "ArrowRight" });
    // Lens B, and lens A's second series, have no sample at 50%: each reads its nearest and says where.
    expect(container.querySelector('[aria-live="polite"]')!.textContent).toBe(
      "50% — A: First 0.80 · Second 1.00 at 0% | B: First 0.90 at 0%",
    );
    fireEvent.keyDown(chart, { key: "End" });
    expect(container.querySelector('[aria-live="polite"]')!.textContent).toBe(
      "100% — A: First 0.50 · Second 0.40 | B: First 0.70",
    );
    fireEvent.keyDown(chart, { key: "Escape" });
    expect(screen.queryByTestId("comparison-crosshair")).toBeNull();
  });

  it("centres a symmetric axis on zero and labels one lens's curve by its side alone", () => {
    const { container } = render(
      <ComparisonLineChart
        {...axes}
        yRange="symmetric"
        yExtent={0.5}
        lenses={[
          {
            side: "b",
            name: "Lens B",
            series: [
              {
                key: "only",
                label: "Only",
                points: [
                  { x: 0, y: 0 },
                  { x: 1, y: -2 },
                ],
              },
            ],
          },
        ]}
        t={themes.dark}
      />,
    );
    const texts = [...container.querySelectorAll("svg text")].map((text) => text.textContent);
    expect(texts).toContain("B");
    expect(texts).not.toContain("Only B");
    expect(texts).toContain("+2");
    expect(texts).toContain("-2");
  });
});

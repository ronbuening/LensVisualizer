// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import DiagramLegend from "../../../../src/components/display/DiagramLegend.js";
import themes from "../../../../src/utils/theme/themes.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import { buildLens } from "../../../../src/optics/buildLens.js";
import { formatDist } from "../../../../src/optics/optics.js";
import { createTemplate, setDraftFocusKind } from "../../../../src/lensBuilder/draft.js";
import { finiteFocusZoomFile } from "../../optics/testLensFixtures.js";

vi.mock("../../../../src/utils/featureFlags.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../../../src/utils/featureFlags.js")>();
  return {
    ...actual,
    ENABLE_ASPH_DIAMOND_FILL: false,
    ENABLE_EDGE_PROJECTION: false,
  };
});

function lens(hasAbbeData = true): RuntimeLens {
  return {
    halfField: 22,
    offAxisFieldFrac: 0.7,
    isZoom: false,
    elements: [{ id: 1, vd: hasAbbeData ? 60 : undefined }],
  } as unknown as RuntimeLens;
}

const defaultAxialSpread = {
  axialInterceptSpreadMm: 0.0012,
  imagePlaneHeightSpreadMm: 0,
  axialIntercepts: {},
  imagePlaneHeights: {},
};
const defaultOffAxisSpread = {
  axialInterceptSpreadMm: 0.0002,
  imagePlaneHeightSpreadMm: 0.0004,
  axialIntercepts: {},
  imagePlaneHeights: {},
};

function renderLegend({
  isWide = true,
  legendExpanded = true,
  showOnAxis = true,
  showOffAxis = "trueAngle",
  showChromatic = true,
  chromR = true,
  chromG = false,
  chromB = true,
  chromV = false,
  rayTracksF = true,
  chromaticSpreadStale = false,
  chromaticRayFanSpread = defaultAxialSpread,
  chromaticRayFanSpreads = chromaticRayFanSpread
    ? {
        onAxis: chromaticRayFanSpread,
        offAxis: defaultOffAxisSpread,
      }
    : { onAxis: null, offAxis: null },
  onLegendExpandedChange = vi.fn(),
  onOpenAbbeDiagram = vi.fn(),
  L = lens(),
}: Partial<Parameters<typeof DiagramLegend>[0]> = {}) {
  return {
    ...render(
      <DiagramLegend
        L={L}
        t={themes.dark}
        isWide={isWide}
        zoomT={0}
        showOnAxis={showOnAxis}
        showOffAxis={showOffAxis}
        showChromatic={showChromatic}
        chromR={chromR}
        chromG={chromG}
        chromB={chromB}
        chromV={chromV}
        chromaticSpreadStale={chromaticSpreadStale}
        chromaticRayFanSpread={chromaticRayFanSpread}
        chromaticRayFanSpreads={chromaticRayFanSpreads}
        rayTracksF={rayTracksF}
        legendExpanded={legendExpanded}
        onLegendExpandedChange={onLegendExpandedChange}
        onOpenAbbeDiagram={onOpenAbbeDiagram}
      />,
    ),
    callbacks: { onLegendExpandedChange, onOpenAbbeDiagram },
  };
}

describe("DiagramLegend", () => {
  afterEach(() => cleanup());

  it("labels both finite fans with their object distance", () => {
    const template = createTemplate();
    const L = buildLens({
      ...setDraftFocusKind(template, "fixed"),
      focus: { closeFocusM: 1, range: { kind: "fixed" } },
      gaps: { "6": { values: [[43.29]] } },
      catalog: { imageCircleMm: 5 },
    });
    renderLegend({ L, rayTracksF: false, showChromatic: false });
    const source = `from object at ${formatDist(0, L)}`;
    expect(screen.getByText(`On-axis rays (${source})`)).toBeTruthy();
    expect(screen.getByText(`Off-axis rays (1.7°) ${source}`)).toBeTruthy();
    expect(screen.queryByText(/∞/)).toBeNull();
  });

  it.each([false, true])("shows the solved finite angle with chromatic mode %s", (showChromatic) => {
    const L = buildLens({ ...finiteFocusZoomFile(), catalog: { imageCircleMm: 5 } });
    renderLegend({ L, showChromatic });
    expect(screen.getByText(`Off-axis rays (1.6°) from object at ${formatDist(0, L)}`)).toBeTruthy();
  });

  it("collapses on mobile and expands through the legend toggle", () => {
    const { callbacks } = renderLegend({ isWide: false, legendExpanded: false });

    expect(screen.getByText("Tap an element for optical details")).toBeTruthy();
    expect(screen.queryByText("Aspheric surface")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /legend/i }));

    expect(callbacks.onLegendExpandedChange).toHaveBeenCalledWith(true);
  });

  it("renders ray mode descriptions and chromatic LoCA/fan-spread readouts", () => {
    const { container } = renderLegend({ showOffAxis: "edge" });

    expect(screen.getByText("Hover an element for optical details")).toBeTruthy();
    expect(screen.getByText("On-axis rays (tracks focus)")).toBeTruthy();
    expect(screen.getByText(/Off-axis rays \(15\.4°/)).toBeTruthy();
    expect(screen.queryByText(/edge proj/)).toBeNull();
    expect(container.querySelector("#legend-asph-dm")).toBeNull();
    expect(screen.getByText("Vignetted (ghost)")).toBeTruthy();
    expect(screen.getByText(/Chromatic \(R\/B\)/)).toBeTruthy();
    expect(screen.getByText("LoCA / Axial color")).toBeTruthy();
    expect(screen.getByText("Off-axis fan spread")).toBeTruthy();
    expect(screen.getAllByText("1 µm").length).toBeGreaterThan(0);
    expect(screen.getByText("0.4 µm")).toBeTruthy();
  });

  it("does not describe missing dispersion as a zero chromatic spread", () => {
    const constantLens = {
      ...lens(false),
      N: 2,
      indexByIdx: { 0: { quality: "constant" }, 1: { quality: "air" } },
    } as unknown as RuntimeLens;
    renderLegend({ L: constantLens });

    expect(screen.getByText("Chromatic (R/B) · No dispersion data")).toBeTruthy();
    expect(screen.queryByText("LoCA / Axial color")).toBeNull();
    expect(screen.queryByText("Off-axis fan spread")).toBeNull();
    expect(screen.queryByText(/µm/)).toBeNull();
  });

  it("keeps LoCA and off-axis fan-spread readouts on their own axis spreads", () => {
    renderLegend({
      chromaticSpreadStale: true,
      chromaticRayFanSpread: {
        axialInterceptSpreadMm: 0.099,
        imagePlaneHeightSpreadMm: 0.088,
        axialIntercepts: {},
        imagePlaneHeights: {},
      },
      chromaticRayFanSpreads: {
        onAxis: {
          axialInterceptSpreadMm: 0.0012,
          imagePlaneHeightSpreadMm: 0.077,
          axialIntercepts: {},
          imagePlaneHeights: {},
        },
        offAxis: {
          axialInterceptSpreadMm: 0.066,
          imagePlaneHeightSpreadMm: 0.0004,
          axialIntercepts: {},
          imagePlaneHeights: {},
        },
      },
    });

    expect(screen.getByText("LoCA / Axial color")).toBeTruthy();
    expect(screen.getByText("Off-axis fan spread")).toBeTruthy();
    for (const value of [screen.getByText("1 µm"), screen.getByText(/LoCA 1 µm/)]) {
      expect(value.getAttribute("aria-busy")).toBe("true");
      expect(value.style.opacity).toBe("0.65");
    }
    for (const value of [screen.getByText("0.4 µm"), screen.getByText(/off-axis fan spread 0.4 µm/)]) {
      expect(value.closest("[aria-busy], [style*='opacity']")).toBeNull();
    }
    expect(screen.queryByText("99 µm")).toBeNull();
    expect(screen.queryByText("88 µm")).toBeNull();
  });

  it("renders the Abbe button only when data and a callback are available", () => {
    const { callbacks, rerender } = renderLegend();

    fireEvent.click(screen.getByRole("button", { name: /Abbe/i }));
    expect(callbacks.onOpenAbbeDiagram).toHaveBeenCalledTimes(1);

    rerender(
      <DiagramLegend
        L={lens(false)}
        t={themes.dark}
        isWide={true}
        zoomT={0}
        showOnAxis={false}
        showOffAxis="off"
        showChromatic={false}
        chromR={false}
        chromG={false}
        chromB={false}
        chromV={false}
        chromaticRayFanSpread={null}
        rayTracksF={false}
        legendExpanded={true}
        onOpenAbbeDiagram={vi.fn()}
      />,
    );

    expect(screen.queryByRole("button", { name: /Abbe/i })).toBeNull();
    expect(screen.queryByText("On-axis rays (tracks focus)")).toBeNull();
    expect(screen.queryByText("Vignetted (ghost)")).toBeNull();
  });

  it("explains both reflecting-surface styles when present", () => {
    const mirrors = {
      ...lens(),
      S: [
        { interaction: { type: "reflect", mirrorKind: "first-surface" } },
        { interaction: { type: "reflect", mirrorKind: "second-surface" } },
      ],
    } as RuntimeLens;
    renderLegend({ L: mirrors });
    expect(screen.getByText("M: reflecting surface")).toBeTruthy();
    expect(screen.getByText("S: silvered rear surface")).toBeTruthy();
  });

  it("discloses the diffractive phase accent only for lenses that use it", () => {
    const phaseLens = {
      ...lens(),
      S: [{ diffractive: { kind: "radial-polynomial" } }],
    } as RuntimeLens;

    const { rerender } = renderLegend({ L: phaseLens });
    expect(screen.getByText("Diffractive phase surface")).toBeTruthy();

    rerender(
      <DiagramLegend
        L={lens()}
        t={themes.dark}
        isWide={true}
        zoomT={0}
        showOnAxis={false}
        showOffAxis="off"
        showChromatic={false}
        chromR={false}
        chromG={false}
        chromB={false}
        chromV={false}
        chromaticRayFanSpread={null}
        rayTracksF={false}
        legendExpanded={true}
      />,
    );
    expect(screen.queryByText("Diffractive phase surface")).toBeNull();
  });
});

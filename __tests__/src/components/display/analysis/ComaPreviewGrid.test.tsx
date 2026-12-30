// @vitest-environment jsdom

import { describe, it, expect, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import ComaTab from "../../../../../src/components/display/analysis/ComaTab.js";
import { prepareRuntimeState } from "../../../../../src/optics/optics.js";
import { CATALOG_CONSTRUCTION_FIXTURES } from "../../../optics/constructionFixtures.js";
import { build } from "../../../optics/testLensFixtures.js";
import ComaPreviewGrid from "../../../../../src/components/display/analysis/ComaPreviewGrid.js";
import ComaPreviewSection from "../../../../../src/components/display/analysis/aberrations/ComaPreviewSection.js";
import type {
  ComaPointCloudPreviewResult,
  ComaPreviewResult,
} from "../../../../../src/optics/analysis/aberration/types.js";
import type { Theme } from "../../../../../src/types/theme.js";
import CanonRf50 from "../../../../../src/lens-data/canon/CanonRF50mmf12L.data.js";

const theme = {
  panelBg: "#111",
  panelBorder: "#222",
  muted: "#999",
  axis: "#666",
  value: "#0f0",
  label: "#eee",
} as unknown as Theme;

afterEach(() => {
  cleanup();
});

function meridionalResult(): ComaPreviewResult {
  return {
    fieldFractions: [0, 0.25, 0.5, 0.75],
    usableFieldCount: 4,
    sharedRelativeHalfRangeMm: 0.2,
    fields: [
      {
        fieldFraction: 0,
        label: "Center",
        fieldAngleDeg: 0,
        sampleCount: 51,
        validSampleCount: 3,
        clippedSampleCount: 0,
        unaimedSampleCount: 0,
        blockedSampleCount: 0,
        chiefIntercept: 0,
        minRelativeIntercept: -0.1,
        maxRelativeIntercept: 0.1,
        usable: true,
        samples: [
          {
            index: 0,
            pupilFraction: -1,
            launchHeight: -10,
            imageHeight: -0.1,
            relativeImageHeight: -0.1,
            clipped: false,
            unaimedReason: null,
          },
          {
            index: 25,
            pupilFraction: 0,
            launchHeight: 0,
            imageHeight: 0,
            relativeImageHeight: 0,
            clipped: false,
            unaimedReason: null,
          },
          {
            index: 50,
            pupilFraction: 1,
            launchHeight: 10,
            imageHeight: 0.1,
            relativeImageHeight: 0.1,
            clipped: false,
            unaimedReason: null,
          },
        ],
      },
      {
        fieldFraction: 0.25,
        label: "25%",
        fieldAngleDeg: 5,
        sampleCount: 51,
        validSampleCount: 3,
        clippedSampleCount: 0,
        unaimedSampleCount: 0,
        blockedSampleCount: 0,
        chiefIntercept: 0,
        minRelativeIntercept: -0.08,
        maxRelativeIntercept: 0.08,
        usable: true,
        samples: [
          {
            index: 0,
            pupilFraction: -1,
            launchHeight: -10,
            imageHeight: -0.08,
            relativeImageHeight: -0.08,
            clipped: false,
            unaimedReason: null,
          },
          {
            index: 25,
            pupilFraction: 0,
            launchHeight: 0,
            imageHeight: 0,
            relativeImageHeight: 0,
            clipped: false,
            unaimedReason: null,
          },
          {
            index: 50,
            pupilFraction: 1,
            launchHeight: 10,
            imageHeight: 0.08,
            relativeImageHeight: 0.08,
            clipped: false,
            unaimedReason: null,
          },
        ],
      },
      {
        fieldFraction: 0.5,
        label: "50%",
        fieldAngleDeg: 10,
        sampleCount: 51,
        validSampleCount: 3,
        clippedSampleCount: 0,
        unaimedSampleCount: 0,
        blockedSampleCount: 0,
        chiefIntercept: 0,
        minRelativeIntercept: -0.06,
        maxRelativeIntercept: 0.06,
        usable: true,
        samples: [
          {
            index: 0,
            pupilFraction: -1,
            launchHeight: -10,
            imageHeight: -0.06,
            relativeImageHeight: -0.06,
            clipped: false,
            unaimedReason: null,
          },
          {
            index: 25,
            pupilFraction: 0,
            launchHeight: 0,
            imageHeight: 0,
            relativeImageHeight: 0,
            clipped: false,
            unaimedReason: null,
          },
          {
            index: 50,
            pupilFraction: 1,
            launchHeight: 10,
            imageHeight: 0.06,
            relativeImageHeight: 0.06,
            clipped: false,
            unaimedReason: null,
          },
        ],
      },
      {
        fieldFraction: 0.75,
        label: "75%",
        fieldAngleDeg: 15,
        sampleCount: 51,
        validSampleCount: 3,
        clippedSampleCount: 0,
        unaimedSampleCount: 0,
        blockedSampleCount: 0,
        chiefIntercept: 0,
        minRelativeIntercept: -0.04,
        maxRelativeIntercept: 0.04,
        usable: true,
        samples: [
          {
            index: 0,
            pupilFraction: -1,
            launchHeight: -10,
            imageHeight: -0.04,
            relativeImageHeight: -0.04,
            clipped: false,
            unaimedReason: null,
          },
          {
            index: 25,
            pupilFraction: 0,
            launchHeight: 0,
            imageHeight: 0,
            relativeImageHeight: 0,
            clipped: false,
            unaimedReason: null,
          },
          {
            index: 50,
            pupilFraction: 1,
            launchHeight: 10,
            imageHeight: 0.04,
            relativeImageHeight: 0.04,
            clipped: false,
            unaimedReason: null,
          },
        ],
      },
    ],
  };
}

function pointCloudResult(): ComaPointCloudPreviewResult {
  return {
    fieldFractions: [0, 0.25, 0.5, 0.75],
    usableFieldCount: 3,
    sharedTangentialHalfRangeMm: 0.2,
    sharedSagittalHalfRangeMm: 0.1,
    sharedSpotHalfRangeMm: 0.2,
    fields: [
      {
        fieldFraction: 0,
        label: "Center",
        fieldAngleDeg: 0,
        sampleCount: 61,
        validSampleCount: 3,
        clippedSampleCount: 0,
        unaimedSampleCount: 0,
        blockedSampleCount: 0,
        chiefIntercept: 0,
        minRelativeTangentialImageHeight: -0.1,
        maxRelativeTangentialImageHeight: 0.1,
        minRelativeSagittalImageHeight: -0.04,
        maxRelativeSagittalImageHeight: 0.04,
        centroidTangentialImageHeight: 0,
        centroidSagittalImageHeight: 0,
        rmsRadiusMm: 0.03,
        rmsRadiusUm: 30,
        ee50RadiusUm: null,
        ee80RadiusUm: null,
        tangentialSpanMm: 0.2,
        tangentialSpanUm: 200,
        sagittalSpanMm: 0.08,
        sagittalSpanUm: 80,
        centroidOffsetMm: 0,
        centroidOffsetUm: 0,
        tailDirection: "balanced",
        tailSkewRatio: 1,
        sagittalToTangentialRatio: 0.4,
        usable: true,
        points: [{ index: 0, sourceSampleIndex: 0, tangentialImageHeight: 0.1, sagittalImageHeight: 0, weight: 0.2 }],
      },
      {
        fieldFraction: 0.25,
        label: "25%",
        fieldAngleDeg: 5,
        sampleCount: 61,
        validSampleCount: 3,
        clippedSampleCount: 0,
        unaimedSampleCount: 0,
        blockedSampleCount: 0,
        chiefIntercept: 0,
        minRelativeTangentialImageHeight: -0.2,
        maxRelativeTangentialImageHeight: 0.2,
        minRelativeSagittalImageHeight: -0.05,
        maxRelativeSagittalImageHeight: 0.05,
        centroidTangentialImageHeight: 0.06,
        centroidSagittalImageHeight: 0.01,
        rmsRadiusMm: 0.05,
        rmsRadiusUm: 50,
        ee50RadiusUm: null,
        ee80RadiusUm: null,
        tangentialSpanMm: 0.4,
        tangentialSpanUm: 400,
        sagittalSpanMm: 0.1,
        sagittalSpanUm: 100,
        centroidOffsetMm: 0.0608276253029822,
        centroidOffsetUm: 60.8276253029822,
        tailDirection: "toward-center",
        tailSkewRatio: 1.6,
        sagittalToTangentialRatio: 0.25,
        usable: true,
        points: [{ index: 0, sourceSampleIndex: 0, tangentialImageHeight: 0.2, sagittalImageHeight: 0, weight: 0.2 }],
      },
      {
        fieldFraction: 0.5,
        label: "50%",
        fieldAngleDeg: 10,
        sampleCount: 61,
        validSampleCount: 0,
        clippedSampleCount: 61,
        unaimedSampleCount: 0,
        blockedSampleCount: 0,
        chiefIntercept: 0,
        minRelativeTangentialImageHeight: 0,
        maxRelativeTangentialImageHeight: 0,
        minRelativeSagittalImageHeight: 0,
        maxRelativeSagittalImageHeight: 0,
        centroidTangentialImageHeight: 0,
        centroidSagittalImageHeight: 0,
        rmsRadiusMm: 0,
        rmsRadiusUm: 0,
        ee50RadiusUm: null,
        ee80RadiusUm: null,
        tangentialSpanMm: 0,
        tangentialSpanUm: 0,
        sagittalSpanMm: 0,
        sagittalSpanUm: 0,
        centroidOffsetMm: 0,
        centroidOffsetUm: 0,
        tailDirection: "balanced",
        tailSkewRatio: 1,
        sagittalToTangentialRatio: 0,
        usable: false,
        points: [],
      },
      {
        fieldFraction: 0.75,
        label: "75%",
        fieldAngleDeg: 15,
        sampleCount: 61,
        validSampleCount: 3,
        clippedSampleCount: 0,
        unaimedSampleCount: 0,
        blockedSampleCount: 0,
        chiefIntercept: 0,
        minRelativeTangentialImageHeight: -0.05,
        maxRelativeTangentialImageHeight: 0.05,
        minRelativeSagittalImageHeight: -0.1,
        maxRelativeSagittalImageHeight: 0.1,
        centroidTangentialImageHeight: -0.02,
        centroidSagittalImageHeight: 0.01,
        rmsRadiusMm: 0.04,
        rmsRadiusUm: 40,
        ee50RadiusUm: null,
        ee80RadiusUm: null,
        tangentialSpanMm: 0.1,
        tangentialSpanUm: 100,
        sagittalSpanMm: 0.2,
        sagittalSpanUm: 200,
        centroidOffsetMm: 0.022360679774997897,
        centroidOffsetUm: 22.360679774997898,
        tailDirection: "toward-edge",
        tailSkewRatio: 1.4,
        sagittalToTangentialRatio: 2,
        usable: true,
        points: [
          { index: 0, sourceSampleIndex: 12, tangentialImageHeight: -0.05, sagittalImageHeight: 0.05, weight: 0.1 },
        ],
      },
    ],
  };
}

function verticalAxisX(tile: Element): number {
  const axis = Array.from(tile.querySelectorAll("line")).find(
    (line) => line.getAttribute("x1") === line.getAttribute("x2"),
  );
  expect(axis).toBeTruthy();
  return Number(axis!.getAttribute("x1"));
}

describe("ComaPreviewGrid", () => {
  it("renders the shared tile layout for meridional previews", () => {
    render(<ComaPreviewGrid result={meridionalResult()} t={theme} />);

    expect(screen.getAllByText("Center").length).toBeGreaterThan(0);
    expect(screen.getAllByText("25%").length).toBeGreaterThan(0);
    expect(screen.getAllByText("50%").length).toBeGreaterThan(0);
    expect(screen.getAllByText("75%").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Chief-ray-centered").length).toBeGreaterThan(0);
    expect(screen.getAllByText("image height (mm)").length).toBeGreaterThan(0);
  });

  it("renders point-cloud tiles with shared axis copy", () => {
    render(<ComaPreviewGrid result={pointCloudResult()} t={theme} mode="pointCloud" />);

    expect(screen.getAllByText("Traced real-ray").length).toBeGreaterThan(0);
    expect(screen.getAllByText("spot footprint").length).toBeGreaterThan(0);
    expect(screen.getByText("Sagittal (horiz.) / tangential (vert.)")).toBeTruthy();
    expect(screen.getByText("scale relative to chief ray (mm)")).toBeTruthy();
    expect(screen.getByText("Crosshair")).toBeTruthy();
    expect(screen.getByText("chief-ray ref.")).toBeTruthy();
    expect(screen.getByText("Diamond")).toBeTruthy();
    expect(screen.getByText("centroid")).toBeTruthy();
    expect(screen.getByText("Circle")).toBeTruthy();
    expect(screen.getByText("RMS radius")).toBeTruthy();
    expect(screen.getByText("Dot size / opacity")).toBeTruthy();
    expect(screen.getByText("sample weight")).toBeTruthy();
  });

  it("renders an idealized comparison view for point-cloud previews", () => {
    render(<ComaPreviewGrid result={pointCloudResult()} t={theme} mode="pointCloud" pointCloudStyle="idealized" />);

    expect(screen.getAllByText("Schematic").length).toBeGreaterThan(0);
    expect(screen.getAllByText("coma sketch").length).toBeGreaterThan(0);
    expect(screen.getByText("Outline")).toBeTruthy();
    expect(screen.getByText("schematic footprint")).toBeTruthy();
    expect(screen.getByText("Diamond")).toBeTruthy();
    expect(screen.getByText("centroid")).toBeTruthy();
  });

  it("applies the shared tangential normalization across point-cloud tiles", () => {
    const { container } = render(<ComaPreviewGrid result={pointCloudResult()} t={theme} mode="pointCloud" />);

    const centerTile = container.querySelector('[data-coma-tile="Center"]');
    const quarterTile = container.querySelector('[data-coma-tile="25%"]');
    expect(centerTile).toBeTruthy();
    expect(quarterTile).toBeTruthy();

    const centerAxisX = verticalAxisX(centerTile!);
    const quarterAxisX = verticalAxisX(quarterTile!);
    const centerPointX = Number(centerTile!.querySelector("circle")!.getAttribute("cx"));
    const quarterPointX = Number(quarterTile!.querySelector("circle")!.getAttribute("cx"));

    const centerOffset = Math.abs(centerPointX - centerAxisX);
    const quarterOffset = Math.abs(quarterPointX - quarterAxisX);
    expect(quarterOffset).toBeGreaterThan(centerOffset * 1.8);
  });

  it("shows insufficient data inside unusable point-cloud tiles", () => {
    render(<ComaPreviewGrid result={pointCloudResult()} t={theme} mode="pointCloud" />);

    expect(screen.getByText("Insufficient data")).toBeTruthy();
  });
});

describe("ComaPreviewSection", () => {
  it("prints the outer spot's enclosed-energy radii as geometric values, and not where the lens withholds them", () => {
    const result = pointCloudResult();
    const outer = result.fields[result.fields.length - 1];
    expect(outer.usable).toBe(true);
    Object.assign(outer, { ee50RadiusUm: 5.2, ee80RadiusUm: 8.6 });
    const section = (encircledEnergy?: boolean) => (
      <ComaPreviewSection
        result={result}
        encircledEnergy={encircledEnergy}
        expanded
        onToggle={() => {}}
        theme={theme}
      />
    );
    const { rerender } = render(section());
    expect(screen.getByText("OUTER EE50").nextSibling?.textContent).toBe("5.20 µm");
    expect(screen.getByText("OUTER EE80").nextSibling?.textContent).toBe("8.60 µm");
    expect(screen.getByText(/^RMS and encircled-energy radii are geometric/)).toBeTruthy();

    rerender(section(false));
    expect(screen.getByText("OUTER RMS")).toBeTruthy();
    expect(screen.queryByText("OUTER EE50")).toBeNull();
    expect(screen.queryByText(/encircled-energy radii are geometric/)).toBeNull();
  });
});

function renderFoldedComa(key: string, focusT = 0) {
  return renderComa(build(CATALOG_CONSTRUCTION_FIXTURES[key]), focusT);
}

function renderComa(L: ReturnType<typeof build>, focusT = 0) {
  const preparedState = prepareRuntimeState(L, focusT, 0);
  return render(
    <ComaTab
      L={L}
      t={theme}
      zPos={[...preparedState.z]}
      focusT={focusT}
      zoomT={0}
      currentEPSD={L.EP.epSD}
      currentPhysStopSD={L.stopPhysSD}
      preparedState={preparedState}
    />,
  );
}

it("uses the sequential annulus spot reference across changes to the detailed fan field", async () => {
  const data = structuredClone(CanonRf50);
  const L = build({
    ...data,
    surfaces: data.surfaces.map((surface) => (surface.label === "STO" ? { ...surface, innerSd: 2 } : surface)),
  });
  const { container } = renderComa(L);
  const spotTiles = () => Array.from(container.querySelectorAll("[data-coma-tile]"), (tile) => tile.outerHTML);

  fireEvent.click(await screen.findByRole("button", { name: "25%" }));
  expect(screen.getByText("Annulus-Referenced Spot Footprints")).toBeTruthy();
  expect(screen.getByText(/annulus reference zone/)).toBeTruthy();
  expect(screen.queryByText(/real secondary/)).toBeNull();
  const quarterFieldTiles = spotTiles();
  expect(quarterFieldTiles.length).toBeGreaterThan(0);

  fireEvent.click(screen.getByRole("button", { name: "75%" }));
  expect(screen.getByText("Annulus-Referenced Spot Footprints")).toBeTruthy();
  expect(screen.queryByText(/real secondary/)).toBeNull();
  expect(spotTiles()).toEqual(quarterFieldTiles);
});

it("fits both lines of Nikon spot counts inside each tile and breaks both fans at rejected intervals", async () => {
  const { container } = renderFoldedComa("nikon-reflex-nikkor-500mm-f8-new");

  expect(await screen.findByText(/annulus reference zone/)).toBeTruthy();
  expect(screen.getByText(/Rays that leave the design path are excluded/)).toBeTruthy();
  expect(screen.getByText(/where the real secondary would have blocked it/)).toBeTruthy();
  expect(screen.queryByText(/object is still at infinity/)).toBeNull();
  expect(screen.getAllByText("Annulus reference")).toHaveLength(2);
  expect(screen.getAllByText("EVEN OUTER DELTA")).toHaveLength(2);

  const footer = screen.getByText("25 obstructed / 121").parentElement!;
  expect(Array.from(footer.children, (line) => line.textContent)).toEqual([
    "25 obstructed / 121",
    "24 off-path · 0 clipped",
  ]);
  const tracedGrid = footer.closest("svg")!;
  const tiles = tracedGrid.querySelectorAll("[data-coma-tile]");
  expect(tiles).toHaveLength(4);
  for (const tile of tiles) {
    const rect = tile.querySelector("rect")!;
    const left = Number(rect.getAttribute("x"));
    const width = Number(rect.getAttribute("width"));
    const lines = tile.querySelectorAll("tspan");
    expect(lines).toHaveLength(2);
    for (const line of lines) {
      const text = line.parentElement!;
      expect(text.getAttribute("text-anchor")).toBe("middle");
      const center = Number(line.getAttribute("x"));
      expect(center).toBe(left + width / 2);
      // Menlo's monospace advance from hmtx, scaled by the rendered SVG font size.
      const advance = (1233 / 2048) * Number(text.getAttribute("font-size"));
      const halfExtent = (Array.from(line.textContent ?? "").length * advance) / 2;
      expect(center - halfExtent).toBeGreaterThanOrEqual(left);
      expect(center + halfExtent).toBeLessThanOrEqual(left + width);
    }
  }

  const fans = [...container.querySelectorAll("svg")].filter((svg) => svg.querySelector("polyline"));
  expect(
    fans.map((fan) =>
      [...fan.querySelectorAll("polyline")].map((line) => {
        const points = line.getAttribute("points")!.split(" ");
        return [points.length, points[0], points.at(-1)];
      }),
    ),
  ).toEqual([
    [
      [12, "44.0,27.1", "96.8,94.9"],
      [8, "250.4,119.4", "284.0,116.4"],
    ],
    [
      [11, "44.0,27.1", "92.0,76.1"],
      [11, "236.0,119.9", "284.0,168.9"],
    ],
  ]);
});

it("points the Minolta AF 50% schematic toward centre and labels the outer spot field", async () => {
  const { container } = renderFoldedComa("minolta-af-reflex-500mm-f8");
  expect(await screen.findByText("toward center 5.14×")).toBeTruthy();
  expect(screen.getByText("Outer spot summaries at 50% field")).toBeTruthy();
  const tiles = container.querySelectorAll('[data-coma-tile="50%"]');
  const sketch = tiles[1].querySelector('path[stroke-width="1.4"]')!.getAttribute("d")!;
  const [, rearY, tipY] = sketch.match(/^M [\d.]+ ([\d.]+)\s+C (?:[\d.]+ ){5}([\d.]+)/)!;
  // Positive tangential displacement is toward centre here and maps to smaller SVG y.
  expect(Number(tipY)).toBeLessThan(Number(rearY));
});

it("discloses the collimated object and defocus at the folded close-focus setting", async () => {
  renderFoldedComa("nikon-reflex-nikkor-500mm-f8-new", 1);
  expect(await screen.findByText(/object is still at infinity.*footprints include defocus/)).toBeTruthy();
});

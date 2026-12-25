// @vitest-environment jsdom
import { runtimeFixtureView } from "../../optics/constructionFixtures.js";
import { constructionFixtureData } from "../../optics/constructionFixtures.js";
import { registerRuntimeFixture } from "../../optics/testLensFixtures.js";

/**
 * DiagramSVG behavior tests.
 *
 * Covers the extracted SVG render layers directly so the diagram shell has
 * behavioral protection around interactive element paths, overlay widgets, and
 * zoom-pan event wiring.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import DiagramSVG from "../../../../src/components/diagram/DiagramSVG.js";
import nikonPf500Data from "../../../../src/lens-data/nikon/NikonAFSNikkor500mmf56EPFEDVR.data.js";
import { catalogLensData } from "../../optics/testLensFixtures.js";
import { buildFixtureLens as buildLens } from "../../optics/constructionFixtures.js";
import { computeElementShapes } from "../../../../src/optics/diagram/runtimeDiagramAdapter.js";
import { createLensMovementTransform } from "../../../../src/optics/perspective/lensMovement.js";
import { doLayoutForRuntimeLens as doLayout } from "../../../../src/optics/state/runtimeAdapters.js";
import { LENS_CATALOG } from "../../../../src/utils/catalog/lensCatalog.js";
import themes from "../../../../src/utils/theme/themes.js";
import { installMatchMediaMock } from "../../../testUtils.js";
import type { CardinalElements } from "../../../../src/optics/first-order/cardinals.js";
import type { RaySegment } from "../../../../src/components/diagram/diagramSvgTypes.js";
import type { RuntimeLens, ElementShape, LensData } from "../../../../src/types/optics.js";

const { mockApertureStop, mockCardinalElementsOverlay } = vi.hoisted(() => ({
  mockApertureStop: vi.fn(),
  mockCardinalElementsOverlay: vi.fn(),
}));

vi.mock("../../../../src/components/diagram/RayPolylines.js", () => ({
  default: ({ keyPrefix }: { keyPrefix: string }) => <g data-testid={`ray-${keyPrefix}`} />,
}));

vi.mock("../../../../src/components/diagram/ApertureStop.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockApertureStop(props);
    return <g data-testid="aperture-stop" />;
  },
}));

vi.mock("../../../../src/components/diagram/ElementAnnotations.js", () => ({
  default: () => <g data-testid="element-annotations" />,
}));

vi.mock("../../../../src/components/diagram/CardinalElementsOverlay.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockCardinalElementsOverlay(props);
    return <g data-testid="cardinal-overlay" />;
  },
}));

vi.mock("../../../../src/components/diagram/LocaInsetWidget.js", () => ({
  default: ({ onClick }: { onClick?: () => void }) => (
    <g>
      <button type="button" data-testid="loca-inset" onClick={onClick}>
        LoCA
      </button>
    </g>
  ),
}));

vi.mock("../../../../src/components/diagram/PetzvalSumBadge.js", () => ({
  default: ({ onClick }: { onClick?: () => void }) => (
    <g>
      <button type="button" data-testid="petzval-badge" onClick={onClick}>
        Petzval
      </button>
    </g>
  ),
}));

function pointsString(points: number[][]): string {
  return points.map((point) => `${point[0]},${point[1]}`).join(" ");
}

function segment(sp: number[][], gp: number[][] = []): RaySegment {
  return { sp, gp, spPoints: pointsString(sp), gpPoints: pointsString(gp) };
}

function imagePlaneCoordinates(container: HTMLElement, labelText = "IMG") {
  const line = Array.from(container.querySelectorAll('line[stroke-dasharray="4,3"]')).find(
    (candidate) => candidate.getAttribute("stroke") === themes.dark.imgLine,
  );
  const label = Array.from(container.querySelectorAll("text")).find((candidate) => candidate.textContent === labelText);

  expect(line).toBeDefined();
  expect(label).toBeDefined();
  return {
    line: {
      x1: Number(line!.getAttribute("x1")),
      y1: Number(line!.getAttribute("y1")),
      x2: Number(line!.getAttribute("x2")),
      y2: Number(line!.getAttribute("y2")),
    },
    label: {
      x: Number(label!.getAttribute("x")),
      y: Number(label!.getAttribute("y")),
    },
  };
}

const baseLens = {
  ...runtimeFixtureView({ name: "Test Lens 50mm f/2", maker: "Testco" }),
  svgW: 1200,
  svgH: 600,
  maxSD: 20,
  YSC: 4,
  gridCount: 3,
  gridPitch: 60,
  rayHeights: [-1, 1],
  offAxisHeights: [-1, 1],
  stopPhysSD: 10,
  stopHousingSD: 12,
  bladeStubFrac: 0.2,
  lyStoPad: 4,
  lyImgLine: 40,
  lyImgLabel: 55,
  imagePlane: { z: 43, y: 0, normal: { z: 1, y: 0 }, label: "IMG" },
  stopIdx: 0,
  S: [{ label: "STO", R: 1e15, d: 0, nd: 1, elemId: 0, sd: 10 }],
  epZRelStop: 0,
  N: 1,
  xpZRelLastSurf: 0,
  xpSD: 5,
  EP: { epSD: 5, yRatio: 1 },
  isFoldedOptics: false,
  isZoom: false,
  elements: [{ id: 1, name: "E1", apd: false, nd: 1.5 }],
} as unknown as RuntimeLens;

const baseShape = {
  eid: 1,
  d: "M 10 10 L 40 10 L 40 40 Z",
  asphPaths: [],
} as unknown as ElementShape;

function baseDiagramSvgProps(
  overrides: Partial<ComponentProps<typeof DiagramSVG>> = {},
): ComponentProps<typeof DiagramSVG> {
  return {
    L: baseLens,
    t: themes.dark,
    dark: true,
    sx: (z) => z + 100,
    sy: (y) => 300 + y,
    CX: 220,
    IX: 950,
    effectiveSC: 1,
    zPos: [120],
    IMG_MM: 43,
    shapes: [],
    filterId: "diagram-style",
    stopZ: 220,
    currentPhysStopSD: 8,
    rays: [],
    offAxisRays: [],
    chromaticRays: [],
    chromaticRayFanSpread: null,
    showOnAxis: false,
    showOffAxis: "off",
    showChromatic: false,
    showPupils: false,
    zoomT: 0,
    act: null,
    onHover: vi.fn(),
    onSelect: vi.fn(),
    sel: null,
    maxSvgHeight: "500px",
    useSideLayout: false,
    headerHeight: 40,
    compact: false,
    flashVisible: false,
    flashKey: 1,
    flashFading: false,
    ...overrides,
  };
}

describe("DiagramSVG", () => {
  const onHover = vi.fn();
  const onSelect = vi.fn();
  const onLocaInsetClick = vi.fn();
  const onPetzvalBadgeClick = vi.fn();

  beforeEach(() => {
    installMatchMediaMock();
    onHover.mockReset();
    onSelect.mockReset();
    onLocaInsetClick.mockReset();
    onPetzvalBadgeClick.mockReset();
    mockApertureStop.mockReset();
    mockCardinalElementsOverlay.mockReset();
  });

  afterEach(() => {
    cleanup();
  });

  it("names the diagram for assistive technology with role, label, title, and description", () => {
    const { container } = render(
      <DiagramSVG {...baseDiagramSvgProps({ shapes: [baseShape], showOnAxis: true, onHover, onSelect })} />,
    );

    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("role")).toBe("img");
    expect(svg?.getAttribute("aria-label")).toBe("Lens cross-section diagram of Testco Test Lens 50mm f/2");
    expect(svg?.querySelector("title")?.textContent).toBe("Lens cross-section diagram of Testco Test Lens 50mm f/2");
    const desc = svg?.querySelector("desc")?.textContent ?? "";
    expect(desc).toContain("1-element");
    expect(desc).toContain("on-axis rays");
  });

  it("does not repeat the maker when the display name already begins with it", () => {
    const namedLens = {
      ...baseLens,
      ...runtimeFixtureView({
        ...constructionFixtureData(baseLens),
        maker: "Nikon",
        name: "NIKON AF DC-NIKKOR 135mm f/2 D",
      }),
    } as RuntimeLens;
    const { container } = render(
      <DiagramSVG {...baseDiagramSvgProps({ L: namedLens, shapes: [baseShape], onHover, onSelect })} />,
    );

    expect(container.querySelector("svg")?.getAttribute("aria-label")).toBe(
      "Lens cross-section diagram of NIKON AF DC-NIKKOR 135mm f/2 D",
    );
  });

  it("uses the marketed physical element count in the accessible description", () => {
    const physicalCountLens = {
      ...baseLens,
      ...runtimeFixtureView({ ...constructionFixtureData(baseLens), elementCount: 19 }),
    } as RuntimeLens;
    const { container } = render(
      <DiagramSVG {...baseDiagramSvgProps({ L: physicalCountLens, shapes: [baseShape], onHover, onSelect })} />,
    );

    expect(container.querySelector("desc")?.textContent).toContain("19-element");
  });

  it("describes hidden ray layers when no overlays are shown", () => {
    const { container } = render(<DiagramSVG {...baseDiagramSvgProps({ onHover, onSelect })} />);
    expect(container.querySelector("desc")?.textContent).toContain("all ray layers hidden");
  });

  it("distinguishes the fixed camera axis from the moved lens optical axis", () => {
    const movementTransform = createLensMovementTransform(43, {
      shiftMm: 8,
      tiltDeg: 0,
      active: true,
      config: null,
    });
    const { container } = render(
      <DiagramSVG
        {...baseDiagramSvgProps({
          movementTransform,
          lensAxis: movementTransform.axis(0, 100),
          onHover,
          onSelect,
        })}
      />,
    );

    const description = container.querySelector("desc")?.textContent ?? "";
    expect(description).toContain("fixed camera axis");
    expect(description).toContain("moved lens optical axis");
    expect(container.querySelector('[aria-label="Moved lens optical axis"]')).toBeTruthy();
  });

  it("selects and toggles a lens element from the keyboard", () => {
    const { container } = render(<DiagramSVG {...baseDiagramSvgProps({ shapes: [baseShape], onHover, onSelect })} />);

    const elementPath = container.querySelector('path[role="button"]');
    expect(elementPath?.getAttribute("tabindex")).toBe("0");
    expect(elementPath?.getAttribute("aria-label")).toBe("Select lens element E1");
    expect(elementPath?.getAttribute("aria-pressed")).toBe("false");

    fireEvent.keyDown(elementPath!, { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith(1);

    fireEvent.keyDown(elementPath!, { key: " " });
    expect(onSelect).toHaveBeenCalledTimes(2);
  });

  it("fades element highlight paint without animating the outline geometry", () => {
    const { container } = render(<DiagramSVG {...baseDiagramSvgProps({ shapes: [baseShape], onHover, onSelect })} />);

    const transition = container.querySelector<SVGPathElement>('path[role="button"]')!.style.transition;
    const properties = transition.split(",").map((part) => part.trim().split(" ")[0]);
    expect(properties).toEqual(["fill", "stroke", "stroke-width"]);
  });

  it("removes element paths from the tab order in zoom/pan mode", () => {
    const { container } = render(
      <DiagramSVG {...baseDiagramSvgProps({ shapes: [baseShape], zoomPanActive: true, onHover, onSelect })} />,
    );

    const elementPath = container.querySelector('path[role="button"]');
    expect(elementPath?.getAttribute("tabindex")).toBe("-1");
    fireEvent.keyDown(elementPath!, { key: "Enter" });
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("preserves intrinsic-height sizing by default", () => {
    const { container } = render(<DiagramSVG {...baseDiagramSvgProps({ onHover, onSelect })} />);

    const svg = container.querySelector("svg");

    expect(svg?.style.height).toBe("");
    expect(svg?.style.maxHeight).toBe("500px");
    expect(svg?.style.minHeight).toBe("290px");
  });

  it("fills a fixed-height viewport without using the lens aspect ratio for CSS height", () => {
    const { container } = render(
      <DiagramSVG {...baseDiagramSvgProps({ fillAvailableHeight: true, onHover, onSelect })} />,
    );

    const svg = container.querySelector("svg");

    expect(svg?.style.height).toBe("100%");
    expect(svg?.style.maxHeight).toBe("none");
    expect(svg?.style.minHeight).toBe("0px");
  });

  it("renders rays, overlays, and interactive element paths when enabled", () => {
    const { container } = render(
      <DiagramSVG
        L={baseLens}
        t={themes.dark}
        dark={true}
        sx={(z) => z + 100}
        sy={(y) => 300 + y}
        CX={220}
        IX={950}
        effectiveSC={1}
        zPos={[120]}
        IMG_MM={43}
        shapes={[baseShape]}
        filterId="diagram-test"
        stopZ={220}
        currentPhysStopSD={8}
        rays={[
          segment([
            [0, 0],
            [20, 10],
          ]),
        ]}
        offAxisRays={[
          segment([
            [0, 5],
            [20, 15],
          ]),
        ]}
        chromaticRays={[
          {
            ...segment([
              [0, 10],
              [20, 20],
            ]),
            channel: "R",
            axis: "onAxis",
          },
        ]}
        chromaticRayFanSpread={{
          axialInterceptSpreadMm: 0.1,
          imagePlaneHeightSpreadMm: 0.2,
          axialIntercepts: { R: 0.1, G: 0 },
          imagePlaneHeights: { R: 1, G: 0.8 },
        }}
        showOnAxis={true}
        showOffAxis="trueAngle"
        showChromatic={true}
        showPupils={false}
        zoomT={0}
        act={1}
        onHover={onHover}
        onSelect={onSelect}
        sel={null}
        maxSvgHeight="500px"
        useSideLayout={false}
        headerHeight={40}
        compact={false}
        flashVisible={true}
        flashKey={1}
        flashFading={false}
        onLocaInsetClick={onLocaInsetClick}
        onPetzvalBadgeClick={onPetzvalBadgeClick}
      />,
    );

    expect(screen.queryByTestId("ray-on")).toBeNull();
    expect(screen.queryByTestId("ray-off")).toBeNull();
    expect(screen.getByTestId("ray-chrom-on")).toBeTruthy();
    expect(screen.getByTestId("aperture-stop")).toBeTruthy();
    expect(screen.getByTestId("element-annotations")).toBeTruthy();
    expect(screen.getByTestId("loca-inset")).toBeTruthy();
    expect(screen.getByTestId("petzval-badge")).toBeTruthy();

    const elementPath = container.querySelector('path[d="M 10 10 L 40 10 L 40 40 Z"]');
    expect(elementPath).toBeTruthy();

    fireEvent.mouseEnter(elementPath!);
    fireEvent.mouseLeave(elementPath!);
    fireEvent.click(elementPath!);
    fireEvent.click(screen.getByTestId("loca-inset"));
    fireEvent.click(screen.getByTestId("petzval-badge"));

    expect(onHover).toHaveBeenNthCalledWith(1, 1);
    expect(onHover).toHaveBeenNthCalledWith(2, null);
    expect(onSelect).toHaveBeenCalledWith(1);
    expect(onLocaInsetClick).toHaveBeenCalledTimes(1);
    expect(onPetzvalBadgeClick).toHaveBeenCalledTimes(1);
  });

  it("passes no central stop blocker for ordinary lenses", () => {
    render(<DiagramSVG {...baseDiagramSvgProps({ onHover, onSelect })} />);

    expect(mockApertureStop).toHaveBeenCalledWith(expect.objectContaining({ innerBlockedSD: 0 }));
  });

  it("passes the inferred central stop blocker for the Nikon Reflex 500mm New", () => {
    const L = buildLens(LENS_CATALOG["nikon-reflex-nikkor-500mm-f8-new"]);
    const layout = doLayout(0, 0, L);

    render(
      <DiagramSVG
        {...baseDiagramSvgProps({
          L,
          zPos: layout.z,
          IMG_MM: layout.imgZ,
          stopZ: layout.z[L.stopIdx],
          currentPhysStopSD: L.stopPhysSD,
          onHover,
          onSelect,
        })}
      />,
    );

    expect(mockApertureStop).toHaveBeenCalledWith(expect.objectContaining({ innerBlockedSD: 20.35 }));
  });

  it("renders a side image plane using its resolved normal", () => {
    const sideLens = {
      ...baseLens,
      lyImgLine: 10,
      lyImgLabel: 12,
      imagePlane: { z: 35, y: 25, normal: { z: 0, y: 1 }, label: "SIDE" },
    } as RuntimeLens;
    const { container } = render(
      <DiagramSVG
        L={sideLens}
        t={themes.dark}
        dark={true}
        sx={(z) => z + 100}
        sy={(y) => 300 + y}
        CX={220}
        IX={950}
        effectiveSC={1}
        zPos={[120]}
        IMG_MM={43}
        shapes={[]}
        filterId="diagram-side-image-plane"
        stopZ={220}
        currentPhysStopSD={8}
        rays={[]}
        offAxisRays={[]}
        chromaticRays={[]}
        chromaticRayFanSpread={null}
        showOnAxis={false}
        showOffAxis="off"
        showChromatic={false}
        showPupils={false}
        zoomT={0}
        act={null}
        onHover={onHover}
        onSelect={onSelect}
        sel={null}
        maxSvgHeight="500px"
        useSideLayout={false}
        headerHeight={40}
        compact={false}
        flashVisible={false}
        flashKey={1}
        flashFading={false}
      />,
    );

    const imageLine = Array.from(container.querySelectorAll('line[stroke-dasharray="4,3"]')).find(
      (line) => line.getAttribute("stroke") === themes.dark.imgLine,
    );
    const label = Array.from(container.querySelectorAll("text")).find((text) => text.textContent === "SIDE");

    expect(imageLine?.getAttribute("x1")).toBe("125");
    expect(imageLine?.getAttribute("y1")).toBe("325");
    expect(imageLine?.getAttribute("x2")).toBe("145");
    expect(imageLine?.getAttribute("y2")).toBe("325");
    expect(label?.getAttribute("x")).toBe("147");
    expect(label?.getAttribute("y")).toBe("325");
  });

  it("renders an axial image plane at the fixed diagram IMG_MM", () => {
    const zoomLens = {
      ...baseLens,
      imagePlane: { ...baseLens.imagePlane, z: 120 },
    } as RuntimeLens;
    const { container } = render(<DiagramSVG {...baseDiagramSvgProps({ L: zoomLens, IMG_MM: 43 })} />);

    const imageLine = Array.from(container.querySelectorAll('line[stroke-dasharray="4,3"]')).find(
      (line) => line.getAttribute("stroke") === themes.dark.imgLine,
    );
    const label = Array.from(container.querySelectorAll("text")).find((text) => text.textContent === "IMG");

    expect(imageLine).toBeDefined();
    expect(label).toBeDefined();
    expect(Number(imageLine!.getAttribute("x1"))).toBeCloseTo(143, 10);
    expect(Number(imageLine!.getAttribute("x2"))).toBeCloseTo(143, 10);
    expect(Number(label!.getAttribute("x"))).toBeCloseTo(143, 10);
  });

  it.each([
    { movement: "zero", shiftMm: 0, tiltDeg: 0 },
    { movement: "shift", shiftMm: 8, tiltDeg: 0 },
    { movement: "tilt", shiftMm: 0, tiltDeg: 5 },
    { movement: "combined shift and tilt", shiftMm: 8, tiltDeg: 5 },
  ])("keeps the image plane, label, and camera axis fixed during $movement movement", ({ shiftMm, tiltDeg }) => {
    const movementTransform = createLensMovementTransform(43, {
      shiftMm,
      tiltDeg,
      active: shiftMm !== 0 || tiltDeg !== 0,
      config: null,
    });
    const { container } = render(
      <DiagramSVG
        {...baseDiagramSvgProps({
          movementTransform,
          showPupils: true,
        })}
      />,
    );

    expect(imagePlaneCoordinates(container)).toEqual({
      line: { x1: 143, y1: 340, x2: 143, y2: 260 },
      label: { x: 143, y: 245 },
    });

    const cameraAxis = container.querySelector('line[stroke-dasharray="6,4"]');
    expect(cameraAxis).toBeTruthy();
    expect({
      x1: Number(cameraAxis!.getAttribute("x1")),
      y1: Number(cameraAxis!.getAttribute("y1")),
      x2: Number(cameraAxis!.getAttribute("x2")),
      y2: Number(cameraAxis!.getAttribute("y2")),
    }).toEqual({ x1: 8, y1: 300, x2: 1192, y2: 300 });

    expect(mockApertureStop).toHaveBeenCalledWith(expect.objectContaining({ pointTransform: movementTransform.point }));
    const epLabel = Array.from(container.querySelectorAll("text")).find((candidate) => candidate.textContent === "EP");
    const [epCenterZ] = movementTransform.point(120, 0);
    const [, epTopY] = movementTransform.point(120, -5);
    expect(Number(epLabel?.getAttribute("x"))).toBeCloseTo(epCenterZ + 100, 10);
    expect(Number(epLabel?.getAttribute("y"))).toBeCloseTo(300 + epTopY - baseLens.lyStoPad, 10);
  });

  it("renders the hidden Newtonian fixture image plane from its side-focus metadata", () => {
    const L = buildLens(LENS_CATALOG["reference-newtonian-side-focus"]);
    const layout = doLayout(0, 0, L);
    const { container } = render(
      <DiagramSVG
        L={L}
        t={themes.dark}
        dark={true}
        sx={(z) => z + 100}
        sy={(y) => 300 + y}
        CX={220}
        IX={950}
        effectiveSC={1}
        zPos={layout.z}
        IMG_MM={layout.imgZ}
        shapes={[]}
        filterId="diagram-newtonian-side-image-plane"
        stopZ={220}
        currentPhysStopSD={L.stopPhysSD}
        rays={[]}
        offAxisRays={[]}
        chromaticRays={[]}
        chromaticRayFanSpread={null}
        showOnAxis={false}
        showOffAxis="off"
        showChromatic={false}
        showPupils={false}
        zoomT={0}
        act={null}
        onHover={onHover}
        onSelect={onSelect}
        sel={null}
        maxSvgHeight="500px"
        useSideLayout={false}
        headerHeight={40}
        compact={false}
        flashVisible={false}
        flashKey={1}
        flashFading={false}
      />,
    );

    const imageLine = Array.from(container.querySelectorAll('line[stroke-dasharray="4,3"]')).find(
      (line) => line.getAttribute("stroke") === themes.dark.imgLine,
    );
    const label = Array.from(container.querySelectorAll("text")).find((text) => text.textContent === "IMG");

    expect(imageLine).toBeDefined();
    expect(label).toBeDefined();
    expect(Number(imageLine!.getAttribute("y1"))).toBeCloseTo(325, 10);
    expect(Number(imageLine!.getAttribute("y2"))).toBeCloseTo(325, 10);
    expect(Number(imageLine!.getAttribute("x1"))).toBeCloseTo(100 + L.imagePlane.z - L.lyImgLine, 10);
    expect(Number(imageLine!.getAttribute("x2"))).toBeCloseTo(100 + L.imagePlane.z + L.lyImgLine, 10);
    expect(Number(label!.getAttribute("x"))).toBeCloseTo(100 + L.imagePlane.z + L.lyImgLabel, 10);
    expect(Number(label!.getAttribute("y"))).toBeCloseTo(325, 10);
  });

  it("renders standalone mirrors and packs repeated folded hit-order labels", () => {
    const L = registerRuntimeFixture({ ...buildLens(LENS_CATALOG["reference-newtonian-side-focus"]), ES: [] });
    const layout = doLayout(0, 0, L);

    const { container } = render(
      <DiagramSVG
        L={L}
        t={themes.dark}
        dark={true}
        sx={(z) => z + 100}
        sy={(y) => 300 + y}
        CX={220}
        IX={950}
        effectiveSC={1}
        zPos={layout.z}
        IMG_MM={layout.imgZ}
        shapes={[]}
        filterId="diagram-folded-hit-order"
        stopZ={220}
        currentPhysStopSD={L.stopPhysSD}
        rays={[]}
        offAxisRays={[]}
        chromaticRays={[]}
        chromaticRayFanSpread={null}
        showOnAxis={false}
        showOffAxis="off"
        showChromatic={false}
        showPupils={false}
        foldedHitOrderLabels={["M1", "SEC", "M1"]}
        zoomT={0}
        act={null}
        onHover={onHover}
        onSelect={onSelect}
        sel={null}
        maxSvgHeight="500px"
        useSideLayout={false}
        headerHeight={40}
        compact={false}
        flashVisible={false}
        flashKey={1}
        flashFading={false}
      />,
    );

    expect(screen.getByText("1 M1")).toBeTruthy();
    expect(screen.getByText("2 SEC")).toBeTruthy();
    expect(screen.getByText("3 M1")).toBeTruthy();
    expect(
      Math.abs(Number(screen.getByText("1 M1").getAttribute("y")) - Number(screen.getByText("3 M1").getAttribute("y"))),
    ).toBeGreaterThanOrEqual(12);
    const mirrors = container.querySelectorAll('[data-testid^="surface-accent-first-surface-mirror-"]');
    expect(mirrors).toHaveLength(2);
    expect(mirrors[0].getAttribute("d")).toContain("M");
  });

  it("renders second-surface mirror coating accents from element shapes", () => {
    const L = buildLens(LENS_CATALOG["reference-mangin-second-surface-mirror"]);
    const layout = doLayout(0, 0, L);
    const shapes = computeElementShapes(
      L,
      layout.z,
      (z) => z + 100,
      (y) => 300 + y,
    );
    const { container } = render(
      <DiagramSVG
        L={L}
        t={themes.dark}
        dark={true}
        sx={(z) => z + 100}
        sy={(y) => 300 + y}
        CX={220}
        IX={950}
        effectiveSC={1}
        zPos={layout.z}
        IMG_MM={layout.imgZ}
        shapes={shapes}
        filterId="diagram-mangin-second-surface"
        stopZ={220}
        currentPhysStopSD={L.stopPhysSD}
        rays={[]}
        offAxisRays={[]}
        chromaticRays={[]}
        chromaticRayFanSpread={null}
        showOnAxis={false}
        showOffAxis="off"
        showChromatic={false}
        showPupils={false}
        zoomT={0}
        act={null}
        onHover={onHover}
        onSelect={onSelect}
        sel={null}
        maxSvgHeight="500px"
        useSideLayout={false}
        headerHeight={40}
        compact={false}
        flashVisible={false}
        flashKey={1}
        flashFading={false}
      />,
    );

    const coating = container.querySelector(`[data-testid="surface-accent-second-surface-coating-${L.labelIdx.MG2}"]`);
    const halo = container.querySelector(
      `[data-testid="surface-accent-halo-second-surface-coating-${L.labelIdx.MG2}"]`,
    );
    const label = container.querySelector(
      `[data-testid="surface-accent-label-second-surface-coating-${L.labelIdx.MG2}"]`,
    );
    expect(coating).toBeTruthy();
    expect(halo).toBeTruthy();
    expect(label).toBeTruthy();
    expect(coating?.getAttribute("stroke")).toBe(themes.dark.silveredSurfaceStroke);
    expect(halo?.getAttribute("stroke")).toBe(themes.dark.silveredSurfaceHalo);
    expect(Number(coating?.getAttribute("stroke-width"))).toBeGreaterThan(themes.dark.asphStrokeWidth);
    expect(coating?.getAttribute("stroke-dasharray")).toBe("3,2");
    expect(label?.textContent).toBe("S");
  });

  it("renders a distinct semantic accent for a diffractive phase surface", () => {
    const L = buildLens(catalogLensData(nikonPf500Data));
    const layout = doLayout(0, 0, L);
    const sx = (z: number) => z + 100;
    const sy = (y: number) => 300 + y;
    const shapes = computeElementShapes(L, layout.z, sx, sy);
    const { container } = render(
      <DiagramSVG
        {...baseDiagramSvgProps({
          L,
          sx,
          sy,
          zPos: layout.z,
          IMG_MM: layout.imgZ,
          shapes,
          currentPhysStopSD: L.stopPhysSD,
          onHover,
          onSelect,
        })}
      />,
    );

    const phaseSurfaceIndex = L.labelIdx["8"];
    const accent = container.querySelector(`[data-testid="surface-accent-diffractive-phase-${phaseSurfaceIndex}"]`);
    const label = container.querySelector(
      `[data-testid="surface-accent-label-diffractive-phase-${phaseSurfaceIndex}"]`,
    );
    expect(accent?.getAttribute("stroke")).toBe(themes.dark.asphStroke);
    expect(accent?.getAttribute("stroke-dasharray")).toBe("1,3");
    expect(label?.textContent).toBe("P");
  });

  it("marks a surface shared by two cemented elements once", () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const surface = { surfIdx: 2, pathD: "M 40 10 L 40 40", labelX: 40, labelY: 6 };
    const shared = {
      asphPaths: [{ ...surface, halfPathD: surface.pathD }],
      surfaceAccentPaths: [{ ...surface, kind: "diffractive-phase" as const }],
    };
    const { container } = render(
      <DiagramSVG
        {...baseDiagramSvgProps({
          L: { ...baseLens, elements: [baseLens.elements[0], { ...baseLens.elements[0], id: 2, name: "E2" }] },
          shapes: [
            { ...baseShape, ...shared },
            { ...baseShape, ...shared, eid: 2 },
          ],
        })}
      />,
    );

    expect(errors).not.toHaveBeenCalled();
    errors.mockRestore();
    expect(container.querySelectorAll(`path[d="${surface.pathD}"][stroke-dasharray]`)).toHaveLength(2);
    expect(container.querySelectorAll(`path[d="${surface.pathD}"]:not([stroke-dasharray])`)).toHaveLength(1);
    const marks = [...container.querySelectorAll("text")].map((label) => label.textContent);
    expect(marks.filter((mark) => mark === "A" || mark === "P").sort()).toEqual(["A", "P"]);
  });

  it("switches into grab-mode event wiring when zoom-pan is active", () => {
    const onSvgWheel = vi.fn();
    const onSvgPointerDown = vi.fn();
    const onSvgPointerMove = vi.fn();
    const onSvgPointerUp = vi.fn();
    const onSvgTouchStart = vi.fn();
    const onSvgTouchMove = vi.fn();
    const onSvgTouchEnd = vi.fn();

    const { container } = render(
      <DiagramSVG
        L={baseLens}
        t={themes.dark}
        dark={true}
        sx={(z) => z + 100}
        sy={(y) => 300 + y}
        CX={220}
        IX={950}
        effectiveSC={1}
        zPos={[120]}
        IMG_MM={43}
        shapes={[baseShape]}
        filterId="diagram-test-zoom"
        stopZ={220}
        currentPhysStopSD={8}
        rays={[]}
        offAxisRays={[]}
        chromaticRays={[]}
        chromaticRayFanSpread={null}
        showOnAxis={false}
        showOffAxis="off"
        showChromatic={false}
        showPupils={false}
        zoomT={0}
        act={null}
        onHover={onHover}
        onSelect={onSelect}
        sel={null}
        maxSvgHeight="500px"
        useSideLayout={false}
        headerHeight={40}
        compact={false}
        flashVisible={false}
        flashKey={1}
        flashFading={false}
        zoomPanActive={true}
        isPanning={false}
        onSvgWheel={onSvgWheel}
        onSvgPointerDown={onSvgPointerDown}
        onSvgPointerMove={onSvgPointerMove}
        onSvgPointerUp={onSvgPointerUp}
        onSvgTouchStart={onSvgTouchStart}
        onSvgTouchMove={onSvgTouchMove}
        onSvgTouchEnd={onSvgTouchEnd}
      />,
    );

    const svg = container.querySelector("svg");
    const elementPath = container.querySelector('path[d="M 10 10 L 40 10 L 40 40 Z"]');

    expect(svg?.style.cursor).toBe("grab");
    expect(svg?.style.touchAction).toBe("none");

    fireEvent.click(elementPath!);
    fireEvent.wheel(svg!, { deltaY: -100, clientX: 100, clientY: 100 });
    fireEvent.pointerDown(svg!, { pointerId: 1, clientX: 100, clientY: 100 });
    fireEvent.pointerMove(svg!, { pointerId: 1, clientX: 120, clientY: 120 });
    fireEvent.pointerUp(svg!, { pointerId: 1, clientX: 120, clientY: 120 });
    fireEvent.touchStart(svg!, { touches: [{ clientX: 20, clientY: 20 }] });
    fireEvent.touchMove(svg!, { touches: [{ clientX: 30, clientY: 30 }] });
    fireEvent.touchEnd(svg!);

    expect(onSelect).not.toHaveBeenCalled();
    expect(onSvgWheel).toHaveBeenCalledTimes(1);
    expect(onSvgPointerDown).toHaveBeenCalledTimes(1);
    expect(onSvgPointerMove).toHaveBeenCalledTimes(1);
    expect(onSvgPointerUp).toHaveBeenCalledTimes(1);
    expect(onSvgTouchStart).toHaveBeenCalledTimes(1);
    expect(onSvgTouchMove).toHaveBeenCalledTimes(1);
    expect(onSvgTouchEnd).toHaveBeenCalledTimes(1);
  });

  it("renders EP and XP pupil markers when showPupils is true", () => {
    const { container } = render(
      <DiagramSVG
        L={baseLens}
        t={themes.dark}
        dark={true}
        sx={(z) => z + 100}
        sy={(y) => 300 + y}
        CX={220}
        IX={950}
        effectiveSC={1}
        zPos={[120]}
        IMG_MM={43}
        shapes={[]}
        filterId="diagram-pupils"
        stopZ={220}
        currentPhysStopSD={8}
        rays={[]}
        offAxisRays={[]}
        chromaticRays={[]}
        chromaticRayFanSpread={null}
        showOnAxis={false}
        showOffAxis="off"
        showChromatic={false}
        showPupils={true}
        zoomT={0}
        act={null}
        onHover={onHover}
        onSelect={onSelect}
        sel={null}
        maxSvgHeight="500px"
        useSideLayout={false}
        headerHeight={40}
        compact={false}
        flashVisible={false}
        flashKey={1}
        flashFading={false}
      />,
    );

    const texts = Array.from(container.querySelectorAll("text")).map((el) => el.textContent);
    expect(texts).toContain("EP");
    expect(texts).toContain("XP");
    const epText = Array.from(container.querySelectorAll("text")).find((el) => el.textContent === "EP");
    const xpText = Array.from(container.querySelectorAll("text")).find((el) => el.textContent === "XP");
    expect(epText?.getAttribute("font-size")).toBe("9.5");
    expect(xpText?.getAttribute("font-size")).toBe("9.5");
    expect(epText?.getAttribute("fill")).toBe(themes.dark.pupilEntrance);
    expect(xpText?.getAttribute("fill")).toBe(themes.dark.pupilExit);
    expect(epText?.getAttribute("fill")).not.toBe(themes.dark.stopLabel);
    expect(xpText?.getAttribute("fill")).not.toBe(themes.dark.stopLabel);
    expect(epText?.getAttribute("fill")).not.toBe(xpText?.getAttribute("fill"));
    const circles = container.querySelectorAll("circle");
    expect(circles.length).toBeGreaterThanOrEqual(2);
  });

  it("passes cardinal props into the CardinalElementsOverlay when supplied and enabled", () => {
    const cardinalElements: CardinalElements = {
      frontVertexZ: 0,
      rearVertexZ: 20,
      rearLensVertexZ: 20,
      imagePlaneZ: 43,
      objectIndex: 1,
      imageIndex: 1,
      nodalPrincipalCoincident: true,
      points: {
        frontFocal: { id: "F", z: -30 },
        rearFocal: { id: "F'", z: 50 },
        frontPrincipal: { id: "H", z: 0 },
        rearPrincipal: { id: "H'", z: 20 },
        frontNodal: { id: "N", z: 0 },
        rearNodal: { id: "N'", z: 20 },
      },
      distances: {
        efl: { id: "EFL", fromZ: 20, toZ: 50, valueMm: 30 },
        bfd: { id: "BFD", fromZ: 20, toZ: 50, valueMm: 30 },
        ffd: { id: "FFD", fromZ: 0, toZ: -30, valueMm: 30 },
        hiatus: { id: "Hiatus", fromZ: 20, toZ: 0, valueMm: -20 },
        totalTrack: { id: "Total track", fromZ: 0, toZ: 43, valueMm: 43 },
      },
    };

    const { container } = render(
      <DiagramSVG
        {...baseDiagramSvgProps({
          filterId: "diagram-cardinals",
          showCardinals: true,
          showCardinalDimensions: true,
          showCardinalFfd: false,
          cardinalElements,
          onHover,
          onSelect,
        })}
      />,
    );

    // Four visible spans extend the viewBox below the 600-unit drawing by the dimension band.
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 1200 672");
    expect(screen.getByTestId("cardinal-overlay")).toBeTruthy();
    expect(mockCardinalElementsOverlay).toHaveBeenCalledTimes(1);
    expect(mockCardinalElementsOverlay).toHaveBeenCalledWith(
      expect.objectContaining({
        lens: baseLens,
        theme: themes.dark,
        cardinals: cardinalElements,
        showCardinals: true,
        showCardinalDimensions: true,
      }),
    );
  });
});

// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import DiagramViewport from "../../../../../src/components/layout/lensDiagram/DiagramViewport.js";
import type { CardinalElements } from "../../../../../src/optics/first-order/cardinals.js";
import type { RuntimeLens } from "../../../../../src/types/optics.js";
import type { Theme } from "../../../../../src/types/theme.js";

import MovingCassegrain from "../../../../../src/lens-data/reference/ReferenceCassegrainMovingFocus.data.js";
import Newtonian from "../../../../../src/lens-data/reference/ReferenceNewtonianSideFocus.data.js";
import { parseLensViewQuery } from "../../../../../src/utils/state/lensViewUrlState.js";
import { build } from "../../../optics/testLensFixtures.js";

const { mockAnalysisDrawer, mockChromaticOverlayContent, mockDiagramSVG, mockPanelOverlay } = vi.hoisted(() => ({
  mockAnalysisDrawer: vi.fn(),
  mockChromaticOverlayContent: vi.fn(),
  mockDiagramSVG: vi.fn(),
  mockPanelOverlay: vi.fn(),
}));

vi.mock("../../../../../src/components/diagram/DiagramSVG.js", () => ({
  default: (props: Record<string, any>) => {
    mockDiagramSVG(props);
    return (
      <div data-testid="diagram-svg" data-fill-height={String(props.fillAvailableHeight ?? false)}>
        Diagram SVG
      </div>
    );
  },
}));

vi.mock("../../../../../src/components/layout/AnalysisDrawer.js", () => ({
  default: (props: Record<string, any>) => {
    mockAnalysisDrawer(props);
    return props.open ? <div data-testid="analysis-drawer">{props.children}</div> : null;
  },
}));

vi.mock("../../../../../src/components/layout/PanelOverlay.js", () => ({
  default: (props: Record<string, any>) => {
    mockPanelOverlay(props);
    return <div data-testid="panel-overlay">{props.children}</div>;
  },
}));

vi.mock("../../../../../src/components/diagram/ChromaticOverlayContent.js", () => ({
  default: (props: Record<string, any>) => {
    mockChromaticOverlayContent(props);
    return <div>Chromatic Overlay</div>;
  },
}));

vi.mock("../../../../../src/components/diagram/PetzvalOverlayContent.js", async (importOriginal) => {
  const { default: Overlay } =
    await importOriginal<typeof import("../../../../../src/components/diagram/PetzvalOverlayContent.js")>();
  return {
    default: (props: { L: RuntimeLens; t: Theme }) =>
      props.L.isFoldedOptics ? <Overlay {...props} /> : <div>Petzval Overlay</div>,
  };
});

const baseProps = {
  L: { N: 2, elements: [] } as unknown as RuntimeLens,
  t: {
    toggleBg: "#000",
    toggleBorder: "#333",
    muted: "#999",
    asphStroke: "#5af",
    asphLabel: "#8af",
  } as Theme,
  dark: false,
  sx: (value: number) => value,
  sy: (value: number) => value,
  CX: 0,
  IX: 0,
  effectiveSC: 1,
  zPos: [0, 5],
  IMG_MM: 36,
  shapes: [],
  filterId: "filter",
  stopZ: 0,
  currentPhysStopSD: 5,
  rays: [],
  offAxisRays: [],
  chromaticRays: [],
  chromaticRayFanSpread: {
    axialInterceptSpreadMm: 0.1,
    imagePlaneHeightSpreadMm: 0.2,
    axialIntercepts: {},
    imagePlaneHeights: {},
  },
  showOnAxis: true,
  showOffAxis: "trueAngle" as const,
  showChromatic: true,
  showPupils: true,
  zoomT: 0,
  act: null,
  onHover: vi.fn(),
  onSelect: vi.fn(),
  sel: null,
  maxSvgHeight: "400px",
  useSideLayout: false,
  headerHeight: 0,
  compact: false,
  flashVisible: false,
  flashKey: 0,
  flashFading: false,
  showChromaticOverlay: false,
  showPetzvalOverlay: false,
  onCloseChromaticOverlay: vi.fn(),
  onClosePetzvalOverlay: vi.fn(),
  onOpenChromaticOverlay: vi.fn(),
  onOpenPetzvalOverlay: vi.fn(),
  analysisDrawerOpen: false,
  onAnalysisDrawerToggle: vi.fn(),
  analysisDrawerTab: "aberrations" as const,
  onAnalysisTabChange: vi.fn(),
  isWide: true,
  analysisControls: "pill" as const,
  analysisContent: <div>Drawer Body</div>,
  zoomPanActive: false,
  onZoomPanToggle: vi.fn(),
  zoomLevel: 1,
  onZoomReset: vi.fn(),
  onZoomIn: vi.fn(),
  onZoomOut: vi.fn(),
  onPanBy: vi.fn(),
  showGroupMovement: false,
  onGroupMovementClose: vi.fn(),
  groupMovementContent: <div>Movement Overlay</div>,
};

describe("DiagramViewport", () => {
  beforeEach(() => {
    mockAnalysisDrawer.mockReset();
    mockChromaticOverlayContent.mockReset();
    mockDiagramSVG.mockReset();
    mockPanelOverlay.mockReset();
    Object.values(baseProps).forEach((v) => {
      if (typeof v === "function" && "mockReset" in v) (v as ReturnType<typeof vi.fn>).mockReset();
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("shows the launch button when the analysis drawer is closed", () => {
    render(<DiagramViewport {...baseProps} />);

    fireEvent.click(screen.getByRole("button", { name: /ABERRATIONS & DISTORTIONS/i }));

    expect(baseProps.onAnalysisDrawerToggle).toHaveBeenCalledWith(true);
    expect(screen.queryByTestId("analysis-drawer")).toBeNull();
    expect(screen.queryByRole("button", { name: /open bokeh preview/i })).toBeNull();
  });

  it("forwards cardinal overlay props into the SVG", () => {
    const cardinalElements: CardinalElements = {
      points: {
        frontFocal: { id: "F", z: -10 },
        rearFocal: { id: "F'", z: 50 },
        frontPrincipal: { id: "H", z: 2 },
        rearPrincipal: { id: "H'", z: 12 },
        frontNodal: { id: "N", z: 2 },
        rearNodal: { id: "N'", z: 12 },
      },
      distances: {
        efl: { id: "EFL", fromZ: 12, toZ: 50, valueMm: 38 },
        bfd: { id: "BFD", fromZ: 20, toZ: 50, valueMm: 30 },
        ffd: { id: "FFD", fromZ: 0, toZ: -10, valueMm: 10 },
        hiatus: { id: "Hiatus", fromZ: 12, toZ: 2, valueMm: -10 },
        totalTrack: { id: "Total track", fromZ: 0, toZ: 36, valueMm: 36 },
      },
      frontVertexZ: 0,
      rearVertexZ: 20,
      rearLensVertexZ: 20,
      imagePlaneZ: 36,
      objectIndex: 1,
      imageIndex: 1,
      nodalPrincipalCoincident: true,
    };

    render(
      <DiagramViewport
        {...baseProps}
        showCardinals={true}
        showCardinalDimensions={true}
        cardinalElements={cardinalElements}
      />,
    );

    expect(mockDiagramSVG).toHaveBeenCalledWith(
      expect.objectContaining({
        showCardinals: true,
        showCardinalDimensions: true,
        cardinalElements,
      }),
    );
  });

  it("reserves comparison height without creating a focus-scrollable inner viewport", () => {
    render(<DiagramViewport {...baseProps} fillAvailableHeight minDiagramHeight={280} analysisControls="shared" />);
    const viewport = screen.getByTestId("diagram-svg").parentElement?.parentElement;
    expect(viewport?.style.minHeight).toBe("280px");
    expect(viewport?.style.overflow).toBe("clip");
  });

  it("fills available height and forwards the fill-height flag to the SVG", () => {
    render(<DiagramViewport {...baseProps} fillAvailableHeight />);

    const svg = screen.getByTestId("diagram-svg");
    const viewport = svg.parentElement;

    expect(svg.getAttribute("data-fill-height")).toBe("true");
    expect(viewport?.style.flex).toBe("1 1 auto");
    expect(viewport?.style.minHeight).toBe("0px");
    expect(viewport?.style.overflow).toBe("hidden");
    expect(mockDiagramSVG).toHaveBeenLastCalledWith(expect.objectContaining({ fillAvailableHeight: true }));
  });

  it("renders the analysis drawer content and hides the launch button when open", () => {
    render(<DiagramViewport {...baseProps} analysisDrawerOpen />);

    expect(screen.getByTestId("analysis-drawer")).toBeTruthy();
    expect(screen.getByText("Drawer Body")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /ABERRATIONS & DISTORTIONS/i })).toBeNull();
    expect(mockAnalysisDrawer.mock.calls[0][0].activeTab).toBe("aberrations");
    expect(mockAnalysisDrawer.mock.calls[0][0].showTabs).toBe(true);
  });

  it("reserves space for the target controls and chart together only in the open mobile MTF drawer", () => {
    const L: RuntimeLens = {
      ...baseProps.L,
      perspectiveControl: { shiftRangeMm: [-10, 10], tiltRangeDeg: [-5, 5] },
    };
    const phone = { ...baseProps, L, isWide: false, analysisDrawerOpen: true, analysisDrawerTab: "mtf" as const };
    const { rerender } = render(<DiagramViewport {...phone} />);
    const height = () => screen.getByTestId("diagram-svg").parentElement!.style.minHeight;
    // Tab strip, borders, top padding, controls, chart, readout and three legend rows.
    expect(parseFloat(height())).toBeGreaterThanOrEqual(36 + 2 + 12 + 28 + 245 + 22 + 52);
    rerender(<DiagramViewport {...phone} analysisDrawerOpen={false} />);
    expect(height()).toBe("");
    rerender(<DiagramViewport {...phone} analysisDrawerTab="aberrations" />);
    expect(height()).toBe("");
    rerender(<DiagramViewport {...phone} L={baseProps.L} />);
    expect(height()).toBe("");
  });

  it("opens the drawer on the field map from the pill beside ZOOM", () => {
    const { rerender } = render(<DiagramViewport {...baseProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Open the field map" }));
    expect(baseProps.onAnalysisTabChange).toHaveBeenCalledWith("fieldMap");
    expect(baseProps.onAnalysisDrawerToggle).toHaveBeenCalledWith(true);

    rerender(<DiagramViewport {...baseProps} analysisDrawerOpen />);
    expect(screen.queryByRole("button", { name: "Open the field map" })).toBeNull();
    expect(screen.getByRole("button", { name: "Enter zoom and pan mode" })).toBeTruthy();
  });

  /* ── Desktop analysis dock ── */

  it("lays the pill and the buttons beside ZOOM out in one row that can wrap", () => {
    render(<DiagramViewport {...baseProps} />);
    const row = screen.getByRole("button", { name: /ABERRATIONS & DISTORTIONS/i }).parentElement!;
    expect(row.contains(screen.getByRole("button", { name: "Open the field map" }))).toBe(true);
    expect(row.contains(screen.getByRole("button", { name: "Enter zoom and pan mode" }))).toBe(true);
    expect(row.style.flexWrap).toBe("wrap");
    // The row covers the diagram's full width, so touches between its buttons must reach the diagram.
    expect(row.style.pointerEvents).toBe("none");
  });

  it("replaces the pill and zoom button with a dock under the diagram stage in dock mode", () => {
    render(<DiagramViewport {...baseProps} analysisControls="dock" fillAvailableHeight />);

    expect(screen.queryByRole("button", { name: /ABERRATIONS & DISTORTIONS/i })).toBeNull();
    const dock = screen.getByRole("group", { name: "Aberrations & distortions" });
    expect(dock.querySelectorAll("button")).toHaveLength(12);

    const stage = screen.getByTestId("diagram-svg").parentElement;
    const viewport = stage?.parentElement;
    expect(stage?.style.flex).toBe("1 1 auto");
    expect(stage?.style.position).toBe("relative");
    expect(viewport?.style.flexDirection).toBe("column");
    expect(viewport?.lastElementChild).toBe(dock);

    const drawerProps = mockAnalysisDrawer.mock.calls[0][0];
    expect(drawerProps.showTabs).toBe(false);
    expect(screen.getByRole("button", { name: "MTF" }).getAttribute("aria-controls")).toBe(drawerProps.id);

    fireEvent.click(screen.getByRole("button", { name: "MTF" }));
    expect(baseProps.onAnalysisTabChange).toHaveBeenCalledWith("mtf");
    expect(baseProps.onAnalysisDrawerToggle).toHaveBeenCalledWith(true);

    fireEvent.click(screen.getByRole("button", { name: /enter zoom and pan mode/i }));
    expect(baseProps.onZoomPanToggle).toHaveBeenCalledWith(true);
  });

  it("keeps the dock visible while the drawer is open and hides it in zoom mode", () => {
    const { rerender } = render(<DiagramViewport {...baseProps} analysisControls="dock" analysisDrawerOpen />);

    expect(screen.getByTestId("analysis-drawer")).toBeTruthy();
    expect(screen.getByRole("button", { name: "ABERRATIONS" }).getAttribute("aria-pressed")).toBe("true");

    rerender(<DiagramViewport {...baseProps} analysisControls="dock" zoomPanActive />);
    expect(screen.queryByRole("group", { name: "Aberrations & distortions" })).toBeNull();
    expect(screen.getByRole("button", { name: /exit zoom and pan mode/i })).toBeTruthy();
  });

  it("leaves launch controls and the drawer to the shared comparison dock and workspace in shared mode", () => {
    render(<DiagramViewport {...baseProps} analysisControls="shared" analysisDrawerOpen />);

    expect(screen.queryByRole("button", { name: /ABERRATIONS & DISTORTIONS/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /enter zoom and pan mode/i })).toBeNull();
    expect(screen.queryByRole("group", { name: "Aberrations & distortions" })).toBeNull();
    expect(mockAnalysisDrawer).not.toHaveBeenCalled();
  });

  it("keeps only the zoom button on a pane whose analysis opens in the shared mobile sheet", () => {
    render(<DiagramViewport {...baseProps} analysisControls="sheet" analysisDrawerOpen />);

    expect(screen.getByRole("button", { name: /enter zoom and pan mode/i })).toBeTruthy();
    expect(screen.queryByRole("button", { name: /ABERRATIONS & DISTORTIONS/i })).toBeNull();
    expect(mockAnalysisDrawer).not.toHaveBeenCalled();
  });

  it("shows a mobile aspheric compare button for a selected aspheric element", () => {
    const onOpenAsphericCompare = vi.fn();
    const L = {
      ...baseProps.L,
      ES: [[4, 0, 1]],
      asphByIdx: { 0: { K: 0, A4: 1e-7, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 } },
    } as unknown as RuntimeLens;

    render(
      <DiagramViewport {...baseProps} L={L} isWide={false} sel={4} onOpenAsphericCompare={onOpenAsphericCompare} />,
    );

    fireEvent.click(screen.getByRole("button", { name: /compare selected aspheric element/i }));

    expect(onOpenAsphericCompare).toHaveBeenCalledWith(4);
  });

  it("does not show the mobile aspheric compare button for spherical selections", () => {
    const L = {
      ...baseProps.L,
      ES: [[4, 0, 1]],
      asphByIdx: {},
    } as unknown as RuntimeLens;

    render(<DiagramViewport {...baseProps} L={L} isWide={false} sel={4} onOpenAsphericCompare={vi.fn()} />);

    expect(screen.queryByRole("button", { name: /compare selected aspheric element/i })).toBeNull();
  });

  it("gates the chromatic overlay on chromatic mode and available data", () => {
    const { rerender } = render(<DiagramViewport {...baseProps} showChromaticOverlay />);

    expect(screen.getByText("Chromatic Overlay")).toBeTruthy();

    rerender(<DiagramViewport {...baseProps} showChromaticOverlay showChromatic={false} />);
    expect(screen.queryByText("Chromatic Overlay")).toBeNull();

    rerender(<DiagramViewport {...baseProps} showChromaticOverlay chromaticRayFanSpread={null} />);
    expect(screen.queryByText("Chromatic Overlay")).toBeNull();
  });

  it("uses axial spread data for the LoCA inset and overlay when per-axis spreads are available", () => {
    const offAxisSpread = {
      axialInterceptSpreadMm: 0.4,
      imagePlaneHeightSpreadMm: 0.8,
      axialIntercepts: {},
      imagePlaneHeights: {},
    };
    const onAxisSpread = {
      axialInterceptSpreadMm: 0.1,
      imagePlaneHeightSpreadMm: 0.2,
      axialIntercepts: {},
      imagePlaneHeights: {},
    };
    const { rerender } = render(
      <DiagramViewport
        {...baseProps}
        showChromaticOverlay
        chromaticRayFanSpread={offAxisSpread}
        chromaticRayFanSpreads={{ onAxis: null, offAxis: offAxisSpread }}
      />,
    );

    expect(screen.queryByText("Chromatic Overlay")).toBeNull();
    expect(mockDiagramSVG).toHaveBeenLastCalledWith(expect.objectContaining({ chromaticRayFanSpread: null }));

    rerender(
      <DiagramViewport
        {...baseProps}
        showChromaticOverlay
        chromaticSpreadStale
        chromaticRayFanSpread={offAxisSpread}
        chromaticRayFanSpreads={{ onAxis: null, offAxis: offAxisSpread }}
      />,
    );
    expect(mockChromaticOverlayContent).toHaveBeenLastCalledWith(
      expect.objectContaining({
        chromaticSpreadStale: true,
        chromaticRayFanSpread: null,
        chromaticRayFanSpreads: { onAxis: null, offAxis: offAxisSpread },
      }),
    );

    rerender(
      <DiagramViewport
        {...baseProps}
        showChromaticOverlay
        chromaticRayFanSpread={offAxisSpread}
        chromaticRayFanSpreads={{ onAxis: onAxisSpread, offAxis: offAxisSpread }}
      />,
    );

    expect(screen.getByText("Chromatic Overlay")).toBeTruthy();
    expect(mockDiagramSVG).toHaveBeenLastCalledWith(expect.objectContaining({ chromaticRayFanSpread: onAxisSpread }));
  });

  it("passes on-axis and off-axis ray-fan spreads into the chromatic overlay", () => {
    const offAxisSpread = {
      axialInterceptSpreadMm: 0.4,
      imagePlaneHeightSpreadMm: 0.8,
      axialIntercepts: {},
      imagePlaneHeights: {},
    };
    const onAxisSpread = {
      axialInterceptSpreadMm: 0.1,
      imagePlaneHeightSpreadMm: 0.2,
      axialIntercepts: {},
      imagePlaneHeights: {},
    };

    render(
      <DiagramViewport
        {...baseProps}
        showChromaticOverlay
        chromaticRayFanSpread={onAxisSpread}
        chromaticRayFanSpreads={{ onAxis: onAxisSpread, offAxis: offAxisSpread }}
      />,
    );

    expect(mockChromaticOverlayContent).toHaveBeenCalledWith(
      expect.objectContaining({
        chromaticRayFanSpread: onAxisSpread,
        chromaticRayFanSpreads: { onAxis: onAxisSpread, offAxis: offAxisSpread },
      }),
    );
  });

  it("shows the Petzval overlay independently of chromatic gating", () => {
    render(<DiagramViewport {...baseProps} showPetzvalOverlay showChromatic={false} chromaticRayFanSpread={null} />);

    expect(screen.getByText("Petzval Overlay")).toBeTruthy();
  });

  it.each([
    [MovingCassegrain, /See the Petzval reference in Field Curves/],
    [Newtonian, /Field Curves is unavailable.*require an axial image plane/],
  ])("opens the saved Petzval overlay on $0.key", (raw, message) => {
    const saved = parseLensViewQuery("?v=1&ptz=1");
    render(<DiagramViewport {...baseProps} L={build(raw)} showPetzvalOverlay={saved.petzvalOverlayOpen ?? false} />);
    expect(screen.getByText(message)).toBeTruthy();
    expect(screen.queryByText(/P = /)).toBeNull();
  });

  /* ── Zoom/pan mode ── */

  it("shows the zoom toggle when zoom mode is off, forwards its click, and ignores zoom keyboard shortcuts", () => {
    render(<DiagramViewport {...baseProps} />);

    fireEvent.keyDown(window, { key: "+" });
    expect(baseProps.onZoomIn).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /enter zoom and pan mode/i }));
    expect(baseProps.onZoomPanToggle).toHaveBeenCalledWith(true);
  });

  it("swaps controls, hides overlays, and forwards Reset and Cancel clicks when zoom mode is active", () => {
    render(
      <DiagramViewport
        {...baseProps}
        zoomPanActive
        zoomLevel={3.5}
        showChromaticOverlay
        showPetzvalOverlay
        showGroupMovement
      />,
    );

    expect(screen.queryByRole("button", { name: /ABERRATIONS & DISTORTIONS/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /enter zoom and pan mode/i })).toBeNull();
    expect(screen.getByText("3.5x")).toBeTruthy();
    expect(screen.queryByText("Chromatic Overlay")).toBeNull();
    expect(screen.queryByText("Petzval Overlay")).toBeNull();
    expect(screen.queryByText("Movement Overlay")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /exit zoom and pan mode/i }));
    expect(baseProps.onZoomPanToggle).toHaveBeenCalledWith(false);

    fireEvent.click(screen.getByRole("button", { name: /reset zoom/i }));
    expect(baseProps.onZoomReset).toHaveBeenCalled();
  });

  it("forwards each zoom-mode keyboard shortcut to its zoom or pan callback", () => {
    render(<DiagramViewport {...baseProps} zoomPanActive />);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(baseProps.onZoomPanToggle).toHaveBeenCalledWith(false);

    fireEvent.keyDown(window, { key: "0" });
    expect(baseProps.onZoomReset).toHaveBeenCalled();

    fireEvent.keyDown(window, { key: "+" });
    expect(baseProps.onZoomIn).toHaveBeenCalled();

    fireEvent.keyDown(window, { key: "-" });
    expect(baseProps.onZoomOut).toHaveBeenCalled();

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(baseProps.onPanBy).toHaveBeenCalledWith(30, 0);

    fireEvent.keyDown(window, { key: "ArrowDown" });
    expect(baseProps.onPanBy).toHaveBeenCalledWith(0, 30);
  });

  it("hides the zoom indicator at 1x and shows the group movement overlay outside zoom mode", () => {
    const { rerender } = render(<DiagramViewport {...baseProps} zoomPanActive zoomLevel={1} />);
    expect(screen.queryByText("1.0x")).toBeNull();

    rerender(<DiagramViewport {...baseProps} showGroupMovement />);
    expect(screen.getByText("Movement Overlay")).toBeTruthy();
  });

  /* ── Stage 1 gating: analysis content must not mount when drawer is closed ── */

  it("does not mount analysisContent when drawer is closed", () => {
    const computeSpy = vi.fn();
    function AnalysisContentSpy() {
      computeSpy();
      return <div>spy-content</div>;
    }

    render(<DiagramViewport {...baseProps} analysisDrawerOpen={false} analysisContent={<AnalysisContentSpy />} />);

    expect(computeSpy).not.toHaveBeenCalled();
    expect(screen.queryByText("spy-content")).toBeNull();
  });

  it("mounts analysisContent when drawer is open", () => {
    const computeSpy = vi.fn();
    function AnalysisContentSpy() {
      computeSpy();
      return <div>spy-content</div>;
    }

    render(<DiagramViewport {...baseProps} analysisDrawerOpen analysisContent={<AnalysisContentSpy />} />);

    expect(computeSpy).toHaveBeenCalled();
    expect(screen.getByText("spy-content")).toBeTruthy();
  });
});

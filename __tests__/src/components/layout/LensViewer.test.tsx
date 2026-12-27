// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useLensCtx } from "../../../../src/utils/state/LensContext.js";
import type { LensState } from "../../../../src/types/state.js";

const mocks = vi.hoisted(() => ({
  navigate: vi.fn(),
  dispatch: vi.fn(),
  updateURLWithSliders: vi.fn(),
  toggleCompare: vi.fn(),
  openAboutSite: vi.fn(),
  openAboutAuthor: vi.fn(),
  openOpticsPrimer: vi.fn(),
  openAberrationsPrimer: vi.fn(),
  closeAboutSite: vi.fn(),
  closeAboutAuthor: vi.fn(),
  closeOpticsPrimer: vi.fn(),
  closeAberrationsPrimer: vi.fn(),
  togglePrimerLevel: vi.fn(),
  toggleAberrationsLevel: vi.fn(),
  handleHeaderHeight: vi.fn(),
  handleSharedFocusChange: vi.fn(),
  handleSharedStopdownChange: vi.fn(),
  handleSharedShiftChange: vi.fn(),
  handleSharedTiltChange: vi.fn(),
  handleFocusPointerDown: vi.fn(),
  handleAperturePointerDown: vi.fn(),
  capturedCatalogKeys: [] as string[],
  isWide: true,
  state: null as LensState | null,
}));

vi.mock("../../../../src/utils/featureFlags.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../../../src/utils/featureFlags.js")>();
  return { ...actual, ENABLE_ANALYSIS_VIEW: true };
});

vi.mock("../../../../src/utils/catalog/lensCatalog.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../../../src/utils/catalog/lensCatalog.js")>();
  return {
    ...actual,
    opticalConfigurationOptionsForKey: (key: string) =>
      key === "apo-lanthar-50f2"
        ? [
            { key, label: "OPTIC A", order: 0 },
            { key: "apo-lanthar-50f2-optic-b", label: "OPTIC B", order: 1 },
          ]
        : [],
  };
});

vi.mock("react-router", () => ({
  useNavigate: () => mocks.navigate,
  // useActiveHoliday reads the location; pin ?holiday=none for a deterministic theme.
  useLocation: () => ({ search: "?holiday=none", pathname: "/", hash: "", state: null, key: "test" }),
}));

vi.mock("../../../../src/utils/state/useLensState.js", () => ({
  loadedFocusRange: () => undefined,
  default: (_catalogKeys: string[], _initialLensKey?: string, _initialLensKeyB?: string) => {
    mocks.capturedCatalogKeys = _catalogKeys;
    return [mocks.state, mocks.dispatch, mocks.isWide];
  },
}));

vi.mock("../../../../src/utils/state/usePreferences.js", () => ({
  default: vi.fn(),
}));

vi.mock("../../../../src/utils/state/useURLSync.js", () => ({
  default: vi.fn(() => ({ updateURLWithSliders: mocks.updateURLWithSliders })),
}));

vi.mock("../../../../src/utils/useMediaQuery.js", () => ({
  default: vi.fn(() => false),
}));

vi.mock("../../../../src/comparison/useComparisonOrchestration.js", () => ({
  default: vi.fn(() => ({
    comparisonLenses: { A: "lens-a", B: "lens-b" },
    scaleRatios: { A: 1, B: 1 },
    focusPair: [0, 0],
    aperturePair: [0, 0],
    zoomPair: [0, 0],
    movementPair: [
      { shiftMm: 0, tiltDeg: 0 },
      { shiftMm: 0, tiltDeg: 0 },
    ],
    handleHeaderHeight: mocks.handleHeaderHeight,
    maxHeaderHeight: 42,
    flashPanel: null,
    handleSharedFocusChange: mocks.handleSharedFocusChange,
    handleSharedStopdownChange: mocks.handleSharedStopdownChange,
    handleSharedShiftChange: mocks.handleSharedShiftChange,
    handleSharedTiltChange: mocks.handleSharedTiltChange,
    handleFocusPointerDown: mocks.handleFocusPointerDown,
    handleAperturePointerDown: mocks.handleAperturePointerDown,
    toggleCompare: mocks.toggleCompare,
  })),
}));

vi.mock("../../../../src/components/hooks/useOverlays.js", () => ({
  default: vi.fn(() => ({
    primerLevel: "simple",
    togglePrimerLevel: mocks.togglePrimerLevel,
    aberrationsLevel: "intermediate",
    toggleAberrationsLevel: mocks.toggleAberrationsLevel,
    openAboutSite: mocks.openAboutSite,
    openAboutAuthor: mocks.openAboutAuthor,
    openOpticsPrimer: mocks.openOpticsPrimer,
    openAberrationsPrimer: mocks.openAberrationsPrimer,
    closeAboutSite: mocks.closeAboutSite,
    closeAboutAuthor: mocks.closeAboutAuthor,
    closeOpticsPrimer: mocks.closeOpticsPrimer,
    closeAberrationsPrimer: mocks.closeAberrationsPrimer,
  })),
}));

vi.mock("../../../../src/components/layout/lensViewer/ViewerChrome.js", () => ({
  default: ({
    comparing,
    lensKeyA,
    lensKeyB,
    catalogKeys,
    effectiveDesktopView,
    showDesktopToggle,
    onSwitchLensA,
    onSwitchLensB,
    onSwapLenses,
    onToggleCompare,
    onMobileViewChange,
    onDesktopViewChange,
    configurationOptions,
    activeConfigurationKey,
    onConfigurationChange,
    teleconverterOptions,
    activeTeleconverterKey,
    onTeleconverterChange,
  }: {
    comparing: boolean;
    lensKeyA: string;
    lensKeyB: string;
    catalogKeys: string[];
    effectiveDesktopView: string;
    showDesktopToggle: boolean;
    onSwitchLensA: (key: string) => void;
    onSwitchLensB: (key: string) => void;
    onSwapLenses: () => void;
    onToggleCompare: () => void;
    onMobileViewChange: (value: "diagram" | "description") => void;
    onDesktopViewChange: (value: "diagram" | "both" | "analysis") => void;
    configurationOptions: ReadonlyArray<{ key: string; label: string }>;
    activeConfigurationKey: string;
    onConfigurationChange: (key: string) => void;
    teleconverterOptions: ReadonlyArray<{ key: string; label: string }>;
    activeTeleconverterKey: string | null;
    onTeleconverterChange: (panel: "a" | "b", key: string | null) => void;
  }) => (
    <div data-testid="viewer-chrome">
      <span data-testid="chrome-mode">{comparing ? "compare" : "single"}</span>
      <span data-testid="chrome-lenses">
        {lensKeyA}/{lensKeyB}
      </span>
      <span data-testid="catalog-count">{catalogKeys.length}</span>
      <span data-testid="desktop-view">{effectiveDesktopView}</span>
      <span data-testid="desktop-toggle">{showDesktopToggle ? "shown" : "hidden"}</span>
      <span data-testid="active-configuration">{activeConfigurationKey}</span>
      <span data-testid="active-teleconverter">{activeTeleconverterKey ?? "none"}</span>
      {teleconverterOptions.map((option) => (
        <button key={option.key} onClick={() => onTeleconverterChange("a", option.key)}>
          mount {option.key}
        </button>
      ))}
      <button onClick={() => onTeleconverterChange("a", "not-a-real-converter")}>mount unknown</button>
      {configurationOptions.map((option) => (
        <button key={option.key} onClick={() => onConfigurationChange(option.key)}>
          {option.label}
        </button>
      ))}
      <button onClick={() => onSwitchLensA("sonnar-50f15")}>switch A</button>
      <button
        onClick={() => {
          const configuredKey = catalogKeys.find((key) => key.endsWith("-tc-in"));
          if (configuredKey) onSwitchLensA(configuredKey);
        }}
      >
        switch configured A
      </button>
      <button onClick={() => onSwitchLensB("apo-lanthar-50f2")}>switch B</button>
      <button onClick={onSwapLenses}>swap</button>
      <button onClick={onToggleCompare}>compare</button>
      <button onClick={() => onMobileViewChange("description")}>mobile description</button>
      <button onClick={() => onDesktopViewChange("analysis")}>desktop analysis</button>
    </div>
  ),
}));

vi.mock("../../../../src/components/layout/lensViewer/ViewerContent.js", () => ({
  default: ({
    comparing,
    effectiveDesktopView,
    mobileView,
    markdown,
    diagramLensKey,
    teleconverterKey,
  }: {
    comparing: boolean;
    effectiveDesktopView: string;
    mobileView: string;
    markdown: string | null;
    diagramLensKey: string;
    teleconverterKey: string | null;
  }) => {
    const { updateURLWithSliders } = useLensCtx();
    return (
      <div data-testid="viewer-content">
        <span data-testid="content-mode">{comparing ? "compare-content" : "single-content"}</span>
        <span data-testid="content-desktop">{effectiveDesktopView}</span>
        <span data-testid="content-mobile">{mobileView}</span>
        <span data-testid="markdown-state">{markdown ? "markdown" : "none"}</span>
        <span data-testid="diagram-lens-key">{diagramLensKey}</span>
        <span data-testid="diagram-teleconverter">{teleconverterKey ?? "none"}</span>
        <button onClick={updateURLWithSliders}>slider up</button>
      </div>
    );
  },
}));

vi.mock("../../../../src/components/layout/lensViewer/ViewerOverlays.js", () => ({
  default: ({
    primerLevel,
    aberrationsLevel,
    aboutSiteMarkdown,
    aboutAuthorMarkdown,
  }: {
    primerLevel: string;
    aberrationsLevel: string;
    aboutSiteMarkdown: string;
    aboutAuthorMarkdown: string;
  }) => (
    <div data-testid="viewer-overlays">
      <span>{primerLevel}</span>
      <span>{aberrationsLevel}</span>
      <span data-testid="about-site-loaded">{aboutSiteMarkdown.length > 0 ? "site" : "missing"}</span>
      <span data-testid="about-author-loaded">{aboutAuthorMarkdown.length > 0 ? "author" : "missing"}</span>
    </div>
  ),
}));

import LensViewer from "../../../../src/components/layout/LensViewer.js";
import { ALL_CATALOG_KEYS, CATALOG_KEYS, COMPARISON_CATALOG_KEYS } from "../../../../src/utils/catalog/lensCatalog.js";
import {
  ALL_TELECONVERTER_KEYS,
  TELECONVERTER_CATALOG,
  resolveTeleconverterKey,
} from "../../../../src/utils/catalog/teleconverterCatalog.js";
import { createInitialState } from "../../../../src/utils/state/lensReducer.js";
import { useSharedMtfPreferences } from "../../../../src/utils/state/useSharedMtfPreferences.js";
import { MTF_PREFERENCES_KEY, resetMtfPreferencesCache } from "../../../../src/utils/state/mtfPreferences.js";
import { FULL_VIEW_HEIGHT } from "../../../../src/utils/style/styles.js";

const sharedMtfValue = `1.${btoa('{ "d": false, "m": "geometric" }').replace(/=+$/, "")}`;
const navigationQueries = [
  { label: "absent", search: "?focus=0.5", suffix: "" },
  { label: "shared", search: `?v=1&mtf=${sharedMtfValue}`, suffix: `?v=1&mtf=${sharedMtfValue}` },
  { label: "shared defaults", search: "?v=1&mtf=1", suffix: "?v=1&mtf=1" },
  { label: "invalid", search: "?v=1&mtf=invalid", suffix: "" },
];

function makeState(overrides: Partial<LensState> = {}): LensState {
  const base = createInitialState({}, {}, true, ["apo-lanthar-50f2", "sonnar-50f15"]);
  return {
    ...base,
    ...overrides,
    lens: { ...base.lens, ...overrides.lens },
    display: { ...base.display, ...overrides.display },
    overlays: { ...base.overlays, ...overrides.overlays },
  };
}

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  localStorage.clear();
  resetMtfPreferencesCache();
  mocks.navigate.mockReset();
  mocks.dispatch.mockClear();
  mocks.updateURLWithSliders.mockClear();
  mocks.toggleCompare.mockClear();
  mocks.capturedCatalogKeys = [];
  mocks.isWide = true;
  mocks.state = makeState();
});

afterEach(() => cleanup());

describe("LensViewer", () => {
  it("renders the single-lens shell and wires slider URL synchronization", () => {
    render(<LensViewer initialLensKey="apo-lanthar-50f2" />);

    expect(screen.getByTestId("chrome-mode").textContent).toBe("single");
    expect(screen.getByTestId("content-mode").textContent).toBe("single-content");
    expect(screen.getByTestId("desktop-view").textContent).toBe("both");
    expect(screen.getByTestId("desktop-toggle").textContent).toBe("shown");

    fireEvent.click(screen.getByText("slider up"));
    expect(mocks.updateURLWithSliders).toHaveBeenCalledTimes(1);
  });

  it("switches a configured diagram through reducer-owned identity", () => {
    const baseKey = "apo-lanthar-50f2";
    const alternateKey = `${baseKey}-optic-b`;
    mocks.state = makeState({ lens: { ...makeState().lens, lensKeyA: baseKey } });

    const { rerender } = render(<LensViewer initialLensKey={baseKey} />);

    expect(screen.getByTestId("active-configuration").textContent).toBe(baseKey);
    expect(screen.getByTestId("diagram-lens-key").textContent).toBe(baseKey);
    fireEvent.click(screen.getByRole("button", { name: "OPTIC B" }));

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "SET_OPTICAL_CONFIGURATION",
      key: alternateKey,
      teleconverterKey: null,
    });
    expect(mocks.navigate).not.toHaveBeenCalled();

    mocks.state = makeState({
      lens: { ...makeState().lens, lensKeyA: baseKey, selectedConfigurationKey: alternateKey },
    });
    rerender(<LensViewer initialLensKey={baseKey} />);
    expect(screen.getByTestId("active-configuration").textContent).toBe(alternateKey);
    expect(screen.getByTestId("diagram-lens-key").textContent).toBe(alternateKey);
  });

  it("offers and mounts teleconverters for an eligible lens and ignores one the lens cannot take", () => {
    /* The viewer reads the real catalogs, so resolve a real converter–host pair instead of naming a lens. */
    const teleconverterKey = ALL_TELECONVERTER_KEYS[0];
    const hostKey = CATALOG_KEYS.find((key) => resolveTeleconverterKey(key, teleconverterKey) !== null)!;
    const hostLens = { ...makeState().lens, lensKeyA: hostKey, selectedConfigurationKey: hostKey };
    mocks.state = makeState({ lens: hostLens });

    const { rerender } = render(<LensViewer initialLensKey={hostKey} />);
    expect(screen.getByTestId("active-teleconverter").textContent).toBe("none");
    if (TELECONVERTER_CATALOG[teleconverterKey].visible === false) {
      /* A hidden test model is never offered on the bare lens; only a URL mounts it. */
      expect(screen.queryByRole("button", { name: `mount ${teleconverterKey}` })).toBeNull();
    } else {
      fireEvent.click(screen.getByRole("button", { name: `mount ${teleconverterKey}` }));
      expect(mocks.dispatch).toHaveBeenCalledWith({ type: "SET_TELECONVERTER", panel: "a", key: teleconverterKey });
      mocks.dispatch.mockClear();
    }
    fireEvent.click(screen.getByRole("button", { name: "mount unknown" }));
    expect(mocks.dispatch).not.toHaveBeenCalled();

    /* Once mounted, even a hidden converter is listed so the control can switch it off again. */
    mocks.state = makeState({ lens: { ...hostLens, teleconverterKeyA: teleconverterKey } });
    rerender(<LensViewer initialLensKey={hostKey} />);
    expect(screen.getByTestId("active-teleconverter").textContent).toBe(teleconverterKey);
    expect(screen.getByTestId("diagram-teleconverter").textContent).toBe(teleconverterKey);
    expect(screen.getByRole("button", { name: `mount ${teleconverterKey}` })).toBeTruthy();

    /* A converter key left in state for a lens that cannot take it is not passed to the diagram. */
    mocks.state = makeState({
      lens: { ...makeState().lens, lensKeyA: "apo-lanthar-50f2", teleconverterKeyA: teleconverterKey },
    });
    rerender(<LensViewer initialLensKey="apo-lanthar-50f2" />);
    expect(screen.getByTestId("diagram-teleconverter").textContent).toBe("none");
    expect(screen.queryByRole("button", { name: `mount ${teleconverterKey}` })).toBeNull();
  });

  it("uses a fixed-height desktop app shell with a scroll-contained content slot", () => {
    render(<LensViewer initialLensKey="apo-lanthar-50f2" />);

    const chromeSlot = screen.getByTestId("viewer-chrome").parentElement;
    const contentSlot = screen.getByTestId("viewer-content").parentElement;
    const root = chromeSlot?.parentElement;

    expect(root?.style.height).toBe(FULL_VIEW_HEIGHT);
    expect(root?.style.display).toBe("flex");
    expect(root?.style.overflow).toBe("hidden");
    expect(chromeSlot?.style.flex).toBe("0 0 auto");
    expect(contentSlot?.style.flex).toBe("1 1 auto");
    expect(contentSlot?.style.minHeight).toBe("0px");
    expect(contentSlot?.style.overflow).toBe("hidden");
  });

  it.each(navigationQueries)("navigates lens switches with $label MTF settings", ({ search, suffix }) => {
    window.history.replaceState(null, "", `/lens/apo-lanthar-50f2/${search}`);
    render(<LensViewer initialLensKey="apo-lanthar-50f2" />);

    fireEvent.click(screen.getByText("switch A"));

    expect(mocks.dispatch).toHaveBeenCalledWith({ type: "SET_LENS_A", key: "sonnar-50f15" });
    expect(mocks.navigate).toHaveBeenCalledWith(`/lens/sonnar-50f15/${suffix}`, { replace: true });
  });

  it.each(navigationQueries)("navigates compare switches and swaps with $label MTF settings", ({ search, suffix }) => {
    window.history.replaceState(null, "", `/compare/apo-lanthar-50f2/sonnar-50f15/${search}`);
    mocks.state = makeState({
      lens: {
        ...makeState().lens,
        lensKeyA: "apo-lanthar-50f2",
        lensKeyB: "sonnar-50f15",
        comparing: true,
      },
    });

    render(<LensViewer initialLensKey="apo-lanthar-50f2" initialLensKeyB="sonnar-50f15" />);

    fireEvent.click(screen.getByText("switch A"));
    fireEvent.click(screen.getByText("switch B"));
    fireEvent.click(screen.getByText("swap"));

    expect(mocks.navigate).toHaveBeenCalledWith(`/compare/sonnar-50f15/sonnar-50f15/${suffix}`, { replace: true });
    expect(mocks.navigate).toHaveBeenCalledWith(`/compare/apo-lanthar-50f2/apo-lanthar-50f2/${suffix}`, {
      replace: true,
    });
    expect(mocks.navigate).toHaveBeenCalledWith(`/compare/sonnar-50f15/apo-lanthar-50f2/${suffix}`, { replace: true });
    /* Each switch reschedules the writer so per-pane state survives the path replacement. */
    expect(mocks.updateURLWithSliders).toHaveBeenCalledTimes(3);
  });

  it("keeps the shared method after a swap and does not revive it after Use my settings", () => {
    const stored = JSON.stringify({ method: "diffraction" });
    localStorage.setItem(MTF_PREFERENCES_KEY, stored);
    window.history.replaceState(null, "", `/compare/apo-lanthar-50f2/sonnar-50f15/?v=1&mtf=${sharedMtfValue}`);
    mocks.state = makeState({
      lens: { ...makeState().lens, lensKeyB: "sonnar-50f15", comparing: true },
    });
    mocks.navigate.mockImplementation((url: string) => {
      window.history.pushState(null, "", url);
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    const { result } = renderHook(() => useSharedMtfPreferences());
    const otherPane = renderHook(() => useSharedMtfPreferences());
    render(<LensViewer initialLensKey="apo-lanthar-50f2" initialLensKeyB="sonnar-50f15" />);

    expect(result.current[0].method).toBe("geometric");
    fireEvent.click(screen.getByText("swap"));
    expect(result.current[0].method).toBe("geometric");
    expect(otherPane.result.current[0].method).toBe("geometric");
    expect(result.current[2]).toBe(true);

    act(() => result.current[3]());
    expect(result.current[0].method).toBe("diffraction");
    expect(otherPane.result.current[0].method).toBe("diffraction");
    fireEvent.click(screen.getByText("switch A"));
    expect(mocks.navigate).toHaveBeenLastCalledWith("/compare/sonnar-50f15/sonnar-50f15/", { replace: true });
    expect(new URLSearchParams(window.location.search).has("mtf")).toBe(false);
    expect(result.current[2]).toBe(false);
    expect(localStorage.getItem(MTF_PREFERENCES_KEY)).toBe(stored);
  });

  it("offers configuration variants in compare without exposing debug fixtures", () => {
    const configuredKey = COMPARISON_CATALOG_KEYS.find((key) => key.endsWith("-tc-in"));
    expect(configuredKey).toBeDefined();
    mocks.state = makeState({
      lens: {
        ...makeState().lens,
        lensKeyA: "apo-lanthar-50f2",
        lensKeyB: "sonnar-50f15",
        comparing: true,
      },
    });

    render(<LensViewer initialLensKey="apo-lanthar-50f2" initialLensKeyB="sonnar-50f15" />);

    expect(mocks.capturedCatalogKeys).toEqual(COMPARISON_CATALOG_KEYS);
    expect(mocks.capturedCatalogKeys).not.toContain("reference-newtonian-side-focus");
    fireEvent.click(screen.getByText("switch configured A"));
    expect(mocks.navigate).toHaveBeenCalledWith(`/compare/${configuredKey}/sonnar-50f15/`, { replace: true });
  });

  it("falls back from invalid desktop views before passing props to chrome and content", () => {
    mocks.state = makeState({
      display: { ...makeState().display, desktopView: "invalid-view" as LensState["display"]["desktopView"] },
    });

    render(<LensViewer initialLensKey="apo-lanthar-50f2" />);

    expect(screen.getByTestId("desktop-view").textContent).toBe("both");
    expect(screen.getByTestId("content-desktop").textContent).toBe("both");
  });

  it("appends only the current hidden fixture instead of the full hidden catalog", () => {
    const fixtureKey = ALL_CATALOG_KEYS.find(
      (key) => !CATALOG_KEYS.includes(key) && !COMPARISON_CATALOG_KEYS.includes(key),
    );
    expect(fixtureKey).toBeDefined();

    render(<LensViewer initialLensKey={fixtureKey} />);

    expect(mocks.capturedCatalogKeys).toEqual([...COMPARISON_CATALOG_KEYS, fixtureKey]);
  });

  it("uses the comparison catalog for a hidden configuration-variant route", () => {
    const variantKey = COMPARISON_CATALOG_KEYS.find((key) => !CATALOG_KEYS.includes(key));
    expect(variantKey).toBeDefined();

    render(<LensViewer initialLensKey={variantKey} />);

    expect(mocks.capturedCatalogKeys).toEqual(COMPARISON_CATALOG_KEYS);
  });

  it("hides desktop-only view controls on mobile", () => {
    mocks.isWide = false;
    mocks.state = makeState({ display: { ...makeState().display, mobileView: "diagram" } });

    render(<LensViewer initialLensKey="apo-lanthar-50f2" />);

    const root = screen.getByTestId("viewer-chrome").parentElement?.parentElement;
    expect(root?.style.height).toBe("");
    expect(root?.style.display).toBe("");
    expect(screen.getByTestId("desktop-toggle").textContent).toBe("hidden");
    fireEvent.click(screen.getByText("mobile description"));
    expect(mocks.dispatch).toHaveBeenCalledWith({ type: "SET_MOBILE_VIEW", mobileView: "description" });
  });
});

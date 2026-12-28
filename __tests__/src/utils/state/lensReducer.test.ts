import { describe, it, expect, beforeEach, vi } from "vitest";
import type {
  LensState,
  LensAction,
  RayField,
  PanelField,
  OverlayField,
  Preferences,
} from "../../../../src/types/state.js";
import comparisonReducer from "../../../../src/comparison/comparisonReducer.js";
import lensReducer, {
  createInitialState,
  normalizeFixedFocus,
  SET_LENS_A,
  SET_LENS_B,
  SET_OPTICAL_CONFIGURATION,
  SET_SENSOR_STACK,
  SET_TELECONVERTER,
  SWAP_LENSES,
  SET_SCALE_MODE,
  SET_DARK,
  SET_HIGH_CONTRAST,
  SET_MOBILE_VIEW,
  SET_DESKTOP_VIEW,
  SET_RAY_TOGGLE,
  SET_FOCUS_T,
  SET_ABERRATION_T,
  SET_ZOOM_T,
  SET_STOPDOWN_T,
  SET_SHIFT_MM,
  SET_TILT_DEG,
  SET_SHARED_FOCUS_T,
  SET_SHARED_STOPDOWN_T,
  SET_SHARED_ZOOM_T,
  SET_SHARED_SHIFT_MM,
  SET_SHARED_TILT_DEG,
  RESET_SLIDERS,
  SET_PATENT_POSITIONS,
  SET_PATENT_STATION,
  SET_PANEL_EXPANDED,
  SET_ANALYSIS_TAB,
  SET_ANALYSIS_PRESENTATION,
  SET_GROUP_MOVEMENT,
  SET_SELECTED_ELEMENT,
  APPLY_URL_VIEW_STATE,
  SET_OVERLAY,
  CLOSE_ALL_OVERLAYS,
  ENTER_COMPARE,
  EXIT_COMPARE,
} from "../../../../src/utils/state/lensReducer.js";

vi.mock("../../../../src/utils/featureFlags.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../../../src/utils/featureFlags.js")>();
  return { ...actual, ENABLE_EDGE_PROJECTION: false };
});

const CATALOG_KEYS = ["nikon_58", "canon_50", "zeiss_35"];

/** Helper: build a default state for testing */
function makeState() {
  return createInitialState({}, {}, true, CATALOG_KEYS);
}

it("normalizes URL and reducer focus requests only for resolved single fixed-focus lenses", () => {
  const fixed = { kind: "fixed" } as const;
  const requested = createInitialState({}, { focus: 1 }, true, CATALOG_KEYS);
  const resolved = normalizeFixedFocus(requested, fixed);
  expect(resolved.sliders.focusT).toBe(0);
  const restored = lensReducer(resolved, { type: APPLY_URL_VIEW_STATE, state: { focus: 0.5 } });
  expect(normalizeFixedFocus(restored, fixed).sliders.focusT).toBe(0);
  expect(normalizeFixedFocus(restored, { kind: "finite", farFocusM: 0.6 })).toBe(restored);
  expect(normalizeFixedFocus(restored, undefined)).toBe(restored);
  const comparison = createInitialState({}, { focus: 1, comparing: true }, true, CATALOG_KEYS);
  expect(normalizeFixedFocus(comparison, fixed)).toBe(comparison);
});

const SLICES: Array<keyof LensState> = ["lens", "display", "rays", "sliders", "sharedSliders", "panels", "overlays"];

/**
 * Single-field setter actions that all share the identical `{...state, slice: {...slice, field: value}}`
 * reducer shape (including the comparison sub-reducer's scaleMode and shared-slider cases).
 * Every value differs from its default so the assertion proves the write happened.
 */
const SETTER_CASES: Array<{ action: LensAction; slice: keyof LensState; field: string; value: unknown }> = [
  { action: { type: SET_SCALE_MODE, scaleMode: "normalized" }, slice: "lens", field: "scaleMode", value: "normalized" },
  { action: { type: SET_DARK, dark: false }, slice: "display", field: "dark", value: false },
  { action: { type: SET_HIGH_CONTRAST, highContrast: true }, slice: "display", field: "highContrast", value: true },
  {
    action: { type: SET_MOBILE_VIEW, mobileView: "description" },
    slice: "display",
    field: "mobileView",
    value: "description",
  },
  {
    action: { type: SET_DESKTOP_VIEW, desktopView: "analysis" },
    slice: "display",
    field: "desktopView",
    value: "analysis",
  },
  { action: { type: SET_FOCUS_T, value: 0.75 }, slice: "sliders", field: "focusT", value: 0.75 },
  { action: { type: SET_ZOOM_T, value: 0.5 }, slice: "sliders", field: "zoomT", value: 0.5 },
  { action: { type: SET_ABERRATION_T, value: 0.65 }, slice: "sliders", field: "aberrationT", value: 0.65 },
  { action: { type: SET_STOPDOWN_T, value: 0.3 }, slice: "sliders", field: "stopdownT", value: 0.3 },
  { action: { type: SET_SHIFT_MM, value: -6.5 }, slice: "sliders", field: "shiftMm", value: -6.5 },
  { action: { type: SET_TILT_DEG, value: 4.5 }, slice: "sliders", field: "tiltDeg", value: 4.5 },
  { action: { type: SET_SHARED_FOCUS_T, value: 0.6 }, slice: "sharedSliders", field: "sharedFocusT", value: 0.6 },
  { action: { type: SET_SHARED_STOPDOWN_T, value: 0.4 }, slice: "sharedSliders", field: "sharedStopdownT", value: 0.4 },
  { action: { type: SET_SHARED_ZOOM_T, value: 0.8 }, slice: "sharedSliders", field: "sharedZoomT", value: 0.8 },
  { action: { type: SET_SHARED_SHIFT_MM, value: 7 }, slice: "sharedSliders", field: "sharedShiftMm", value: 7 },
  { action: { type: SET_SHARED_TILT_DEG, value: -5 }, slice: "sharedSliders", field: "sharedTiltDeg", value: -5 },
];

describe("createInitialState", () => {
  it("uses defaults when prefs and URL are empty", () => {
    const state = createInitialState({}, {}, true, CATALOG_KEYS);
    expect(state.lens.lensKeyA).toBe("nikon_58");
    expect(state.lens.lensKeyB).toBe("canon_50");
    expect(state.lens.selectedConfigurationKey).toBe("nikon_58");
    expect(state.lens.comparing).toBe(false);
    expect(state.lens.scaleMode).toBe("independent");
    expect(state.sliders.focusT).toBe(0);
    expect(state.sliders.zoomT).toBe(0);
    expect(state.sliders.aberrationT).toBe(0);
    expect(state.sliders.stopdownT).toBe(0);
    expect(state.sliders.shiftMm).toBe(0);
    expect(state.sliders.tiltDeg).toBe(0);
    expect(state.rays.showOnAxis).toBe(true);
    expect(state.rays.showOffAxis).toBe("off");
    expect(state.rays.rayDensity).toBe("normal");
    expect(state.rays.rayTracksF).toBe(true);
    expect(state.panels.focusExpanded).toBe(true); // isWide = true
    expect(state.panels.showEffectiveFocalLength).toBe(false);
    expect(state.panels.analysisDrawerOpen).toBe(false);
    expect(state.panels.analysisDrawerTab).toBe("aberrations");
    expect(state.panels.zoomPanActive).toBe(false);
    expect(state.panels.glassMapOpen).toBe(false);
    expect(state.panels.selectedElementId).toBeNull();
    expect(state.overlays.showAbout).toBe(false);
  });

  it("URL params override prefs", () => {
    const prefs = {};
    const urlState = { singleLens: "zeiss_35", focus: 0.5, aberration: 0.6, aperture: 0.3, shift: -4, tilt: 2 };
    const state = createInitialState(prefs, urlState, true, CATALOG_KEYS);
    expect(state.lens.lensKeyA).toBe("zeiss_35");
    expect(state.sliders.focusT).toBe(0.5);
    expect(state.sliders.aberrationT).toBe(0.6);
    expect(state.sliders.stopdownT).toBe(0.3);
    expect(state.sliders.shiftMm).toBe(-4);
    expect(state.sliders.tiltDeg).toBe(2);
  });

  it("hydrates an already-validated optical configuration key", () => {
    const state = createInitialState(
      {},
      { singleLens: "nikon_58", configurationKey: "nikon_58_tc_in" },
      true,
      CATALOG_KEYS,
    );
    expect(state.lens.selectedConfigurationKey).toBe("nikon_58_tc_in");
  });

  it("hydrates already-validated teleconverter keys for the mode the URL describes", () => {
    const single = createInitialState(
      {},
      { singleLens: "nikon_58", teleconverterKey: "tc_14", teleconverterKeyB: "tc_20" },
      true,
      CATALOG_KEYS,
    );
    expect(single.lens.teleconverterKeyA).toBe("tc_14");
    expect(single.lens.teleconverterKeyB).toBeNull();

    const compare = createInitialState(
      {},
      {
        comparing: true,
        lensKeyA: "nikon_58",
        lensKeyB: "canon_50",
        teleconverterKey: "ignored",
        teleconverterKeyA: "tc_14",
        teleconverterKeyB: "tc_20",
      },
      true,
      CATALOG_KEYS,
    );
    expect(compare.lens.teleconverterKeyA).toBe("tc_14");
    expect(compare.lens.teleconverterKeyB).toBe("tc_20");
    expect(createInitialState({}, {}, true, CATALOG_KEYS).lens.teleconverterKeyA).toBeNull();
  });

  it("hydrates shareable panel state from URL params", () => {
    const urlState = {
      selectedElementId: 2,
      glassMapOpen: true,
      analysisDrawerOpen: true,
      analysisDrawerTab: "distortion" as const,
      groupMovementOpen: true,
      groupMovementMode: "zoom" as const,
    };
    const state = createInitialState({}, urlState, true, CATALOG_KEYS);
    expect(state.panels.selectedElementId).toBe(2);
    expect(state.panels.glassMapOpen).toBe(true);
    expect(state.panels.analysisDrawerOpen).toBe(true);
    expect(state.panels.analysisDrawerTab).toBe("distortion");
    expect(state.panels.groupMovementOpen).toBe(true);
    expect(state.panels.groupMovementMode).toBe("zoom");
  });

  it("prefs override defaults", () => {
    const prefs = {
      dark: false,
      showOnAxis: false,
      rayDensity: "dense",
      desktopView: "diagram",
    } satisfies Partial<Preferences>;
    const state = createInitialState(prefs, {}, false, CATALOG_KEYS);
    expect(state.display.dark).toBe(false);
    expect(state.rays.showOnAxis).toBe(false);
    expect(state.rays.rayDensity).toBe("dense");
    expect(state.display.desktopView).toBe("diagram");
  });

  it("restores the effective focal-length display preference", () => {
    const state = createInitialState({ showEffectiveFocalLength: true }, {}, false, CATALOG_KEYS);
    expect(state.panels.showEffectiveFocalLength).toBe(true);
  });

  it("downgrades a persisted edge projection when the feature is disabled", () => {
    const state = createInitialState({ showOffAxis: "edge" }, {}, false, CATALOG_KEYS);
    expect(state.rays.showOffAxis).toBe("trueAngle");
  });

  it("comparison URL sets shared sliders from URL params", () => {
    const urlState = {
      comparing: true,
      lensKeyA: "nikon_58",
      lensKeyB: "canon_50",
      focus: 0.7,
      aperture: 0.4,
      shift: 3,
      tilt: -2,
    };
    const state = createInitialState({}, urlState, true, CATALOG_KEYS);
    expect(state.lens.comparing).toBe(true);
    expect(state.sharedSliders.sharedFocusT).toBe(0.7);
    expect(state.sharedSliders.sharedStopdownT).toBe(0.4);
    expect(state.sharedSliders.sharedShiftMm).toBe(3);
    expect(state.sharedSliders.sharedTiltDeg).toBe(-2);
  });

  it("non-comparison URL does not set shared sliders", () => {
    const urlState = { comparing: false, focus: 0.5 };
    const state = createInitialState({}, urlState, true, CATALOG_KEYS);
    expect(state.sharedSliders.sharedFocusT).toBe(0);
    expect(state.sharedSliders.sharedStopdownT).toBe(0);
    expect(state.sharedSliders.sharedShiftMm).toBe(0);
    expect(state.sharedSliders.sharedTiltDeg).toBe(0);
  });

  it("panel expanded defaults to isWide", () => {
    const narrow = createInitialState({}, {}, false, CATALOG_KEYS);
    expect(narrow.panels.focusExpanded).toBe(false);
    expect(narrow.panels.apertureExpanded).toBe(false);

    const wide = createInitialState({}, {}, true, CATALOG_KEYS);
    expect(wide.panels.focusExpanded).toBe(true);
    expect(wide.panels.apertureExpanded).toBe(true);
  });

  it("lensKeyB defaults to second catalog entry", () => {
    const state = createInitialState({}, {}, true, ["only_one"]);
    expect(state.lens.lensKeyB).toBe("only_one"); // Math.min(1, 0) = 0
  });
});

describe("lensReducer", () => {
  let state: LensState;
  beforeEach(() => {
    state = makeState();
  });

  /* ── Lens selection ── */
  describe("SET_LENS_A", () => {
    it("updates lensKeyA", () => {
      const next = lensReducer(state, { type: SET_LENS_A, key: "canon_50" });
      expect(next.lens.lensKeyA).toBe("canon_50");
      expect(next.lens.selectedConfigurationKey).toBe("canon_50");
    });

    it("resets sliders in single mode", () => {
      state.sliders = { focusT: 0.5, zoomT: 0.3, aberrationT: 0.4, stopdownT: 0.2, shiftMm: 5, tiltDeg: -2 };
      const next = lensReducer(state, { type: SET_LENS_A, key: "canon_50" });
      expect(next.sliders).toEqual({ focusT: 0, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 });
    });

    it("does NOT reset sliders in comparison mode", () => {
      state.lens.comparing = true;
      state.sliders = { focusT: 0.5, zoomT: 0.3, aberrationT: 0.4, stopdownT: 0.2, shiftMm: 5, tiltDeg: -2 };
      const next = lensReducer(state, { type: SET_LENS_A, key: "canon_50" });
      expect(next.sliders.focusT).toBe(0.5);
      expect(next.sliders.shiftMm).toBe(5);
    });

    it("closes analysis drawer when switching lens in single mode", () => {
      state.panels = { ...state.panels, analysisDrawerOpen: true };
      const next = lensReducer(state, { type: SET_LENS_A, key: "canon_50" });
      expect(next.panels.analysisDrawerOpen).toBe(false);
    });

    it("clears single-lens shareable panel state when switching lens in single mode", () => {
      state.panels = {
        ...state.panels,
        glassMapOpen: true,
        chromaticOverlayOpen: true,
        petzvalOverlayOpen: true,
        groupMovementOpen: true,
        selectedElementId: 2,
      };
      const next = lensReducer(state, { type: SET_LENS_A, key: "canon_50" });
      expect(next.panels.glassMapOpen).toBe(false);
      expect(next.panels.chromaticOverlayOpen).toBe(false);
      expect(next.panels.petzvalOverlayOpen).toBe(false);
      expect(next.panels.groupMovementOpen).toBe(false);
      expect(next.panels.selectedElementId).toBeNull();
    });

    it("clears pane A selection when switching lens A in comparison mode", () => {
      state.lens.comparing = true;
      state.panels = { ...state.panels, selectedElementIdA: 2, selectedElementIdB: 3 };
      const next = lensReducer(state, { type: SET_LENS_A, key: "canon_50" });
      expect(next.panels.selectedElementIdA).toBeNull();
      expect(next.panels.selectedElementIdB).toBe(3);
    });

    it("exits zoom/pan mode when switching lens in single mode", () => {
      state.panels = { ...state.panels, zoomPanActive: true };
      const next = lensReducer(state, { type: SET_LENS_A, key: "canon_50" });
      expect(next.panels.zoomPanActive).toBe(false);
    });
  });

  describe("SET_LENS_B", () => {
    it("updates lensKeyB", () => {
      const next = lensReducer(state, { type: SET_LENS_B, key: "zeiss_35" });
      expect(next.lens.lensKeyB).toBe("zeiss_35");
    });

    it("clears pane B selection", () => {
      state.panels = { ...state.panels, selectedElementIdB: 3 };
      const next = lensReducer(state, { type: SET_LENS_B, key: "zeiss_35" });
      expect(next.panels.selectedElementIdB).toBeNull();
    });
  });

  describe("SET_OPTICAL_CONFIGURATION", () => {
    it("updates the configuration identity and clears the selected element", () => {
      state.panels = { ...state.panels, selectedElementId: 3 };
      const next = lensReducer(state, { type: SET_OPTICAL_CONFIGURATION, key: "nikon_58_tc_in" });
      expect(next.lens.selectedConfigurationKey).toBe("nikon_58_tc_in");
      expect(next.panels.selectedElementId).toBeNull();
    });

    it("keeps only the teleconverter the dispatcher resolved for the new prescription", () => {
      state.lens = { ...state.lens, teleconverterKeyA: "tc_14" };
      const kept = lensReducer(state, {
        type: SET_OPTICAL_CONFIGURATION,
        key: "nikon_58_tc_in",
        teleconverterKey: "tc_14",
      });
      const dropped = lensReducer(state, { type: SET_OPTICAL_CONFIGURATION, key: "nikon_58_tc_in" });

      expect(kept.lens.teleconverterKeyA).toBe("tc_14");
      expect(dropped.lens.teleconverterKeyA).toBeNull();
    });
  });

  describe("SET_TELECONVERTER", () => {
    it("mounts and removes a converter without resetting sliders, clearing the stale element selection", () => {
      state.sliders = { ...state.sliders, focusT: 0.4, zoomT: 0.6, stopdownT: 0.2 };
      state.panels = { ...state.panels, selectedElementId: 3, analysisDrawerOpen: true };
      const mounted = lensReducer(state, { type: SET_TELECONVERTER, panel: "a", key: "tc_14" });

      expect(mounted.lens.teleconverterKeyA).toBe("tc_14");
      expect(mounted.lens.teleconverterKeyB).toBeNull();
      expect(mounted.sliders).toBe(state.sliders);
      expect(mounted.panels.selectedElementId).toBeNull();
      expect(mounted.panels.analysisDrawerOpen).toBe(true);
      expect(
        lensReducer(mounted, { type: SET_TELECONVERTER, panel: "a", key: null }).lens.teleconverterKeyA,
      ).toBeNull();
    });

    it("targets comparison pane B independently", () => {
      state.panels = { ...state.panels, selectedElementIdA: 2, selectedElementIdB: 5 };
      const next = lensReducer(state, { type: SET_TELECONVERTER, panel: "b", key: "tc_20" });

      expect(next.lens.teleconverterKeyB).toBe("tc_20");
      expect(next.lens.teleconverterKeyA).toBeNull();
      expect(next.panels.selectedElementIdB).toBeNull();
      expect(next.panels.selectedElementIdA).toBe(2);
    });

    it("is dropped when that pane's lens changes and travels with the lens on swap", () => {
      state.lens = { ...state.lens, comparing: true, teleconverterKeyA: "tc_14", teleconverterKeyB: "tc_20" };

      expect(lensReducer(state, { type: SET_LENS_A, key: "zeiss_35" }).lens.teleconverterKeyA).toBeNull();
      expect(lensReducer(state, { type: SET_LENS_A, key: "zeiss_35" }).lens.teleconverterKeyB).toBe("tc_20");
      expect(lensReducer(state, { type: SET_LENS_B, key: "zeiss_35" }).lens.teleconverterKeyB).toBeNull();
      const swapped = lensReducer(state, { type: SWAP_LENSES });
      expect(swapped.lens.teleconverterKeyA).toBe("tc_20");
      expect(swapped.lens.teleconverterKeyB).toBe("tc_14");
    });
  });

  describe("SET_SENSOR_STACK", () => {
    it("sets one pane's camera and leaves sliders and the selected element alone", () => {
      state.sliders = { ...state.sliders, focusT: 0.4 };
      state.panels = { ...state.panels, selectedElementId: 3 };
      const chosen = lensReducer(state, { type: SET_SENSOR_STACK, panel: "a", token: "sony-fe.auto" });

      expect(chosen.lens).toMatchObject({ sensorStackA: "sony-fe.auto", sensorStackB: null });
      expect(chosen.sliders).toBe(state.sliders);
      expect(chosen.panels).toBe(state.panels);
      expect(lensReducer(chosen, { type: SET_SENSOR_STACK, panel: "a", token: "sony-fe.auto" })).toBe(chosen);
      expect(lensReducer(chosen, { type: SET_SENSOR_STACK, panel: "b", token: "auto.auto" }).lens).toMatchObject({
        sensorStackA: "sony-fe.auto",
        sensorStackB: "auto.auto",
      });
      expect(lensReducer(chosen, { type: SET_SENSOR_STACK, panel: "a", token: null }).lens.sensorStackA).toBeNull();
    });

    it("is dropped when that pane's lens changes, survives a converter and travels with the lens on swap", () => {
      state.lens = { ...state.lens, comparing: true, sensorStackA: "sony-fe.auto", sensorStackB: "canon-rf.auto" };

      expect(lensReducer(state, { type: SET_LENS_A, key: "zeiss_35" }).lens).toMatchObject({
        sensorStackA: null,
        sensorStackB: "canon-rf.auto",
      });
      expect(lensReducer(state, { type: SET_LENS_B, key: "zeiss_35" }).lens).toMatchObject({
        sensorStackA: "sony-fe.auto",
        sensorStackB: null,
      });
      expect(lensReducer(state, { type: SET_TELECONVERTER, panel: "a", key: "tc_14" }).lens.sensorStackA).toBe(
        "sony-fe.auto",
      );
      expect(lensReducer(state, { type: SWAP_LENSES }).lens).toMatchObject({
        sensorStackA: "canon-rf.auto",
        sensorStackB: "sony-fe.auto",
      });
    });

    it("hydrates from the URL for the mode it describes, and an explicit null returns to the source", () => {
      const single = createInitialState(
        {},
        { singleLens: "nikon_58", sensorStack: "sony-fe.auto", sensorStackB: "ignored.auto" },
        true,
        CATALOG_KEYS,
      );
      expect(single.lens).toMatchObject({ sensorStackA: "sony-fe.auto", sensorStackB: null });
      const compare = createInitialState(
        {},
        { comparing: true, sensorStack: "ignored.auto", sensorStackA: "sony-fe.auto", sensorStackB: "canon-rf.auto" },
        true,
        CATALOG_KEYS,
      );
      expect(compare.lens).toMatchObject({ sensorStackA: "sony-fe.auto", sensorStackB: "canon-rf.auto" });

      const untouched = lensReducer(single, { type: APPLY_URL_VIEW_STATE, state: { focus: 0.1 } });
      expect(untouched.lens.sensorStackA).toBe("sony-fe.auto");
      const cleared = lensReducer(single, { type: APPLY_URL_VIEW_STATE, state: { sensorStack: null } });
      expect(cleared.lens.sensorStackA).toBeNull();
      const panes = lensReducer(compare, {
        type: APPLY_URL_VIEW_STATE,
        state: { sensorStackA: null, sensorStackB: "sony-fe.auto" },
      });
      expect(panes.lens).toMatchObject({ sensorStackA: null, sensorStackB: "sony-fe.auto" });
    });
  });

  /* ── Single-field setters (scale mode, display, sliders, shared sliders) ── */
  describe("single-field setters", () => {
    it.each(SETTER_CASES)("$action.type sets $slice.$field", ({ action, slice, field, value }) => {
      const next = lensReducer(state, action);
      const nextSlice = next[slice] as unknown as Record<string, unknown>;
      const prevSlice = state[slice] as unknown as Record<string, unknown>;
      expect(nextSlice[field]).toBe(value);
      if (slice === "sliders") expect(lensReducer(next, action)).toBe(next);
      if (slice === "sharedSliders") expect(comparisonReducer(next, action)).toBe(next);
      /* Every other slice keeps reference identity (structural sharing) */
      for (const s of SLICES) {
        if (s !== slice) expect(next[s]).toBe(state[s]);
      }
      /* The rest of the changed slice is untouched */
      expect({ ...nextSlice, [field]: prevSlice[field] }).toEqual(prevSlice);
    });
  });

  /* ── Ray toggles ── */
  describe("SET_RAY_TOGGLE", () => {
    it("sets valid ray field", () => {
      const next = lensReducer(state, { type: SET_RAY_TOGGLE, field: "showOnAxis", value: false });
      expect(next.rays.showOnAxis).toBe(false);
    });

    it("sets cardinal overlay ray fields", () => {
      const withCardinals = lensReducer(state, { type: SET_RAY_TOGGLE, field: "showCardinals", value: true });
      const withoutFocal = lensReducer(withCardinals, {
        type: SET_RAY_TOGGLE,
        field: "showCardinalFocal",
        value: false,
      });
      const withDimensions = lensReducer(withCardinals, {
        type: SET_RAY_TOGGLE,
        field: "showCardinalDimensions",
        value: true,
      });
      const withoutEfl = lensReducer(withDimensions, {
        type: SET_RAY_TOGGLE,
        field: "showCardinalEfl",
        value: false,
      });

      expect(withCardinals.rays.showCardinals).toBe(true);
      expect(withoutFocal.rays.showCardinalFocal).toBe(false);
      expect(withDimensions.rays.showCardinalDimensions).toBe(true);
      expect(withoutEfl.rays.showCardinalEfl).toBe(false);
    });

    it("sets showOffAxis string value", () => {
      const next = lensReducer(state, { type: SET_RAY_TOGGLE, field: "showOffAxis", value: "trueAngle" });
      expect(next.rays.showOffAxis).toBe("trueAngle");
    });

    it("sets rayDensity string value", () => {
      const next = lensReducer(state, { type: SET_RAY_TOGGLE, field: "rayDensity", value: "diagnostic" });
      expect(next.rays.rayDensity).toBe("diagnostic");
    });

    it("ignores invalid field", () => {
      const action = { type: SET_RAY_TOGGLE, field: "invalidField" as RayField, value: true } as unknown as LensAction;
      const next = lensReducer(state, action);
      expect(next).toBe(state); // same reference = no change
    });
  });

  describe("RESET_SLIDERS", () => {
    it("resets all sliders to 0", () => {
      state.sliders = { focusT: 0.5, zoomT: 0.3, aberrationT: 0.4, stopdownT: 0.2, shiftMm: 5, tiltDeg: -3 };
      const next = lensReducer(state, { type: RESET_SLIDERS });
      expect(next.sliders).toEqual({ focusT: 0, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 });
      expect(lensReducer(next, { type: RESET_SLIDERS })).toBe(next);
    });
  });

  describe("patent-positions mode", () => {
    it("takes the initial flag from the URL before the stored preference", () => {
      const init = (prefs: Partial<Preferences>, patentPositions?: boolean) =>
        createInitialState(prefs, { patentPositions }, true, CATALOG_KEYS).panels.patentPositions;
      expect(init({})).toBe(false);
      expect(init({ patentPositions: true })).toBe(true);
      expect(init({ patentPositions: true }, false)).toBe(false);
      expect(init({}, true)).toBe(true);
    });

    it("toggles the flag without moving the sliders", () => {
      state.sliders = { focusT: 0.5, zoomT: 0.3, aberrationT: 0.4, stopdownT: 0.2, shiftMm: 5, tiltDeg: -3 };
      const next = lensReducer(state, { type: SET_PATENT_POSITIONS, enabled: true });
      expect(next.panels.patentPositions).toBe(true);
      expect(next.sliders).toBe(state.sliders);
      expect(lensReducer(next, { type: SET_PATENT_POSITIONS, enabled: true })).toBe(next);
    });

    it("steps to a station wide open at the neutral aberration setting without touching panels or movement", () => {
      state.sliders = { focusT: 0.5, zoomT: 0.3, aberrationT: 0.4, stopdownT: 0.2, shiftMm: 5, tiltDeg: -3 };
      const next = lensReducer(state, { type: SET_PATENT_STATION, zoomT: 1, focusT: 0.25 });
      expect(next.sliders).toEqual({ focusT: 0.25, zoomT: 1, aberrationT: 0, stopdownT: 0, shiftMm: 5, tiltDeg: -3 });
      expect(next.panels).toBe(state.panels);
      expect(lensReducer(next, { type: SET_PATENT_STATION, zoomT: 1, focusT: 0.25 })).toBe(next);
    });

    it("keeps the flag when the lens changes", () => {
      const on = lensReducer(state, { type: SET_PATENT_POSITIONS, enabled: true });
      expect(lensReducer(on, { type: SET_LENS_A, key: "canon_50" }).panels.patentPositions).toBe(true);
    });

    it("hydrates only an explicit URL value, and never while comparing", () => {
      const on = lensReducer(state, { type: APPLY_URL_VIEW_STATE, state: { patentPositions: true } });
      expect(on.panels.patentPositions).toBe(true);
      expect(lensReducer(on, { type: APPLY_URL_VIEW_STATE, state: { focus: 0.2 } }).panels.patentPositions).toBe(true);
      expect(
        lensReducer(on, { type: APPLY_URL_VIEW_STATE, state: { patentPositions: false } }).panels.patentPositions,
      ).toBe(false);

      const comparing = lensReducer(state, { type: ENTER_COMPARE, catalogKeys: CATALOG_KEYS });
      expect(
        lensReducer(comparing, { type: APPLY_URL_VIEW_STATE, state: { patentPositions: true } }).panels.patentPositions,
      ).toBe(false);
    });
  });

  /* ── Panels ── */
  describe("SET_PANEL_EXPANDED", () => {
    /* All valid panels flow through the same PANEL_FIELDS-guarded generic case */
    it.each(["focusExpanded", "aberrationsExpanded", "analysisDrawerOpen", "zoomPanActive", "glassMapOpen"] as const)(
      "sets %s",
      (panel) => {
        const expanded = !state.panels[panel];
        const next = lensReducer(state, { type: SET_PANEL_EXPANDED, panel, expanded });
        expect(next.panels[panel]).toBe(expanded);
      },
    );

    it("ignores invalid panel", () => {
      const next = lensReducer(state, { type: SET_PANEL_EXPANDED, panel: "bogus" as PanelField, expanded: true });
      expect(next).toBe(state);
    });
  });

  /* ── Analysis drawer tab ── */
  describe("SET_ANALYSIS_TAB", () => {
    it.each(["distortion", "breathing", "summary", "chromatic"] as const)("sets the %s analysis tab", (tab) => {
      const next = lensReducer(state, { type: SET_ANALYSIS_TAB, tab });
      expect(next.panels.analysisDrawerTab).toBe(tab);
    });
  });

  describe("SET_ANALYSIS_PRESENTATION", () => {
    it("starts side by side, switches to overlay and ignores an unknown presentation", () => {
      expect(state.panels.analysisPresentation).toBe("side");
      const overlay = lensReducer(state, { type: SET_ANALYSIS_PRESENTATION, presentation: "overlay" });
      expect(overlay.panels.analysisPresentation).toBe("overlay");
      expect(lensReducer(overlay, { type: SET_ANALYSIS_PRESENTATION, presentation: "stacked" as "side" })).toBe(
        overlay,
      );
      const restored = lensReducer(overlay, { type: APPLY_URL_VIEW_STATE, state: { analysisPresentation: "side" } });
      expect(restored.panels.analysisPresentation).toBe("side");
    });
  });

  describe("SET_GROUP_MOVEMENT", () => {
    it("opens directly to a movement mode", () => {
      const next = lensReducer(state, { type: SET_GROUP_MOVEMENT, open: true, mode: "zoom" });
      expect(next.panels.groupMovementOpen).toBe(true);
      expect(next.panels.groupMovementMode).toBe("zoom");
    });

    it("closes while preserving the selected movement mode", () => {
      state.panels = { ...state.panels, groupMovementOpen: true, groupMovementMode: "combined" };
      const next = lensReducer(state, { type: SET_GROUP_MOVEMENT, open: false });
      expect(next.panels.groupMovementOpen).toBe(false);
      expect(next.panels.groupMovementMode).toBe("combined");
    });

    it("ignores invalid movement modes", () => {
      const action = { type: SET_GROUP_MOVEMENT, open: true, mode: "bogus" } as unknown as LensAction;
      const next = lensReducer(state, action);
      expect(next).toBe(state);
    });
  });

  describe("URL view state actions", () => {
    it("sets single and comparison selected element state", () => {
      let next = lensReducer(state, { type: SET_SELECTED_ELEMENT, panelId: "main", elementId: 2 });
      expect(next.panels.selectedElementId).toBe(2);

      next = lensReducer(next, { type: SET_SELECTED_ELEMENT, panelId: "a", elementId: 4 });
      next = lensReducer(next, { type: SET_SELECTED_ELEMENT, panelId: "b", elementId: 6 });
      expect(next.panels.selectedElementIdA).toBe(4);
      expect(next.panels.selectedElementIdB).toBe(6);
    });

    it("applies URL view state in single-lens mode", () => {
      const next = lensReducer(state, {
        type: APPLY_URL_VIEW_STATE,
        state: {
          configurationKey: "nikon_58_tc_in",
          focus: 0.4,
          aberration: 0.7,
          aperture: 0.2,
          shift: -5,
          tilt: 6,
          selectedElementId: 5,
          glassMapOpen: true,
          analysisDrawerOpen: true,
          analysisDrawerTab: "pupils",
          groupMovementOpen: true,
          groupMovementMode: "combined",
        },
      });
      expect(next.lens.selectedConfigurationKey).toBe("nikon_58_tc_in");
      /* Comparison URLs hydrate each pane separately. */
      const panes = lensReducer(next, {
        type: APPLY_URL_VIEW_STATE,
        state: { teleconverterKeyA: "tc_14", teleconverterKeyB: null },
      });
      expect(panes.lens.teleconverterKeyA).toBe("tc_14");
      expect(panes.lens.teleconverterKeyB).toBeNull();
      /* A URL state without the key leaves the mounted converter alone; an explicit null unmounts it. */
      const mounted = lensReducer(next, { type: APPLY_URL_VIEW_STATE, state: { teleconverterKey: "tc_14" } });
      expect(mounted.lens.teleconverterKeyA).toBe("tc_14");
      expect(lensReducer(mounted, { type: APPLY_URL_VIEW_STATE, state: { focus: 0.1 } }).lens.teleconverterKeyA).toBe(
        "tc_14",
      );
      expect(
        lensReducer(mounted, { type: APPLY_URL_VIEW_STATE, state: { teleconverterKey: null } }).lens.teleconverterKeyA,
      ).toBeNull();
      expect(next.sliders.focusT).toBe(0.4);
      expect(next.sliders.aberrationT).toBe(0.7);
      expect(next.sliders.stopdownT).toBe(0.2);
      expect(next.sliders.shiftMm).toBe(-5);
      expect(next.sliders.tiltDeg).toBe(6);
      expect(next.panels.selectedElementId).toBe(5);
      expect(next.panels.glassMapOpen).toBe(true);
      expect(next.panels.analysisDrawerOpen).toBe(true);
      expect(next.panels.analysisDrawerTab).toBe("pupils");
      expect(next.panels.groupMovementOpen).toBe(true);
      expect(next.panels.groupMovementMode).toBe("combined");
    });

    it("applies shared slider and per-pane selection state in comparison mode", () => {
      state.lens.comparing = true;
      const next = lensReducer(state, {
        type: APPLY_URL_VIEW_STATE,
        state: { focus: 0.4, aperture: 0.2, shift: 4, tilt: -3, selectedElementIdA: 1, selectedElementIdB: 3 },
      });
      expect(next.sharedSliders.sharedFocusT).toBe(0.4);
      expect(next.sharedSliders.sharedStopdownT).toBe(0.2);
      expect(next.sharedSliders.sharedShiftMm).toBe(4);
      expect(next.sharedSliders.sharedTiltDeg).toBe(-3);
      expect(next.panels.selectedElementIdA).toBe(1);
      expect(next.panels.selectedElementIdB).toBe(3);
    });
  });

  /* ── Overlays ── */
  describe("SET_OVERLAY", () => {
    it("opens overlay", () => {
      const next = lensReducer(state, { type: SET_OVERLAY, overlay: "showAbout", visible: true });
      expect(next.overlays.showAbout).toBe(true);
    });

    it("opens optics primer overlay", () => {
      const next = lensReducer(state, { type: SET_OVERLAY, overlay: "showOpticsPrimer", visible: true });
      expect(next.overlays.showOpticsPrimer).toBe(true);
    });

    it("ignores invalid overlay", () => {
      const next = lensReducer(state, { type: SET_OVERLAY, overlay: "showFoo" as OverlayField, visible: true });
      expect(next).toBe(state);
    });
  });

  describe("CLOSE_ALL_OVERLAYS", () => {
    it("closes all overlays", () => {
      state.overlays = { showAbout: true, showAboutSite: true, showOpticsPrimer: true, showAberrationsPrimer: true };
      const next = lensReducer(state, { type: CLOSE_ALL_OVERLAYS });
      expect(next.overlays.showAbout).toBe(false);
      expect(next.overlays.showAboutSite).toBe(false);
      expect(next.overlays.showOpticsPrimer).toBe(false);
      expect(next.overlays.showAberrationsPrimer).toBe(false);
    });
  });

  /* ── Comparison mode transitions ── */
  describe("ENTER_COMPARE", () => {
    it("sets comparing to true and resets shared sliders", () => {
      state.sharedSliders = {
        sharedFocusT: 0.5,
        sharedStopdownT: 0.3,
        sharedZoomT: 0.2,
        sharedShiftMm: 7,
        sharedTiltDeg: -4,
      };
      const next = lensReducer(state, { type: ENTER_COMPARE, catalogKeys: CATALOG_KEYS });
      expect(next.lens.comparing).toBe(true);
      expect(next.sharedSliders).toEqual({
        sharedFocusT: 0,
        sharedStopdownT: 0,
        sharedZoomT: 0,
        sharedShiftMm: 0,
        sharedTiltDeg: 0,
      });
    });

    it("promotes the active optical configuration to compare lens A", () => {
      state.lens.selectedConfigurationKey = "nikon_58_tc_in";
      const next = lensReducer(state, { type: ENTER_COMPARE, catalogKeys: [...CATALOG_KEYS, "nikon_58_tc_in"] });
      expect(next.lens.lensKeyA).toBe("nikon_58_tc_in");
      expect(next.lens.selectedConfigurationKey).toBe("nikon_58_tc_in");
    });

    it("picks next lens if A===B", () => {
      state.lens.lensKeyA = "nikon_58";
      state.lens.lensKeyB = "nikon_58";
      const next = lensReducer(state, { type: ENTER_COMPARE, catalogKeys: CATALOG_KEYS });
      expect(next.lens.lensKeyB).toBe("canon_50"); // index 1
    });

    it("wraps around catalog if A is last entry", () => {
      state.lens.lensKeyA = "zeiss_35";
      state.lens.lensKeyB = "zeiss_35";
      state.lens.selectedConfigurationKey = "zeiss_35";
      const next = lensReducer(state, { type: ENTER_COMPARE, catalogKeys: CATALOG_KEYS });
      expect(next.lens.lensKeyB).toBe("nikon_58"); // wraps to 0
    });

    it("does not change lensKeyB when A !== B", () => {
      state.lens.lensKeyA = "nikon_58";
      state.lens.lensKeyB = "canon_50";
      const next = lensReducer(state, { type: ENTER_COMPARE, catalogKeys: CATALOG_KEYS });
      expect(next.lens.lensKeyB).toBe("canon_50");
    });

    it("takes the suggested partner only while pane B is a placeholder", () => {
      state.lens = { ...state.lens, lensKeyA: "nikon_58", lensKeyB: "canon_50" };
      const enter = { type: ENTER_COMPARE, catalogKeys: CATALOG_KEYS, partnerKey: "zeiss_35" } as const;
      expect(state.lens.lensBChosen).toBe(false);
      expect(lensReducer(state, enter).lens.lensKeyB).toBe("zeiss_35");

      const chosen = lensReducer(state, { type: SET_LENS_B, key: "canon_50" });
      expect(chosen.lens.lensBChosen).toBe(true);
      expect(lensReducer(chosen, enter).lens.lensKeyB).toBe("canon_50");
      expect(createInitialState({}, { lensKeyB: "canon_50" }, true, CATALOG_KEYS).lens.lensBChosen).toBe(true);
    });

    it("compares a mounted teleconverter against its own bare host", () => {
      state.lens = { ...state.lens, lensKeyA: "nikon_58", lensKeyB: "canon_50", teleconverterKeyA: "tc_14" };
      const next = lensReducer(state, { type: ENTER_COMPARE, catalogKeys: CATALOG_KEYS });

      expect(next.lens.lensKeyA).toBe("nikon_58");
      expect(next.lens.lensKeyB).toBe("nikon_58");
      expect(next.lens.teleconverterKeyA).toBe("tc_14");
      expect(next.lens.teleconverterKeyB).toBeNull();
    });

    it("compares a simulated camera against the lens's source prescription, but keeps it on a converter's host", () => {
      state.lens = {
        ...state.lens,
        lensKeyA: "nikon_58",
        selectedConfigurationKey: "nikon_58",
        lensKeyB: "canon_50",
        sensorStackA: "sony-fe.auto",
      };
      const source = lensReducer(state, { type: ENTER_COMPARE, catalogKeys: CATALOG_KEYS });
      expect(source.lens).toMatchObject({ lensKeyB: "nikon_58", sensorStackA: "sony-fe.auto", sensorStackB: null });

      state.lens = { ...state.lens, teleconverterKeyA: "tc_14" };
      const bareHost = lensReducer(state, { type: ENTER_COMPARE, catalogKeys: CATALOG_KEYS });
      expect(bareHost.lens).toMatchObject({ teleconverterKeyB: null, sensorStackB: "sony-fe.auto" });
    });
  });

  describe("EXIT_COMPARE", () => {
    it("sets comparing to false and maps shared values back", () => {
      state.lens.comparing = true;
      const next = lensReducer(state, { type: EXIT_COMPARE, focusA: 0.3, stopdownA: 0.5, shiftA: 6, tiltA: -2 });
      expect(next.lens.comparing).toBe(false);
      expect(next.sliders.focusT).toBe(0.3);
      expect(next.sliders.stopdownT).toBe(0.5);
      expect(next.sliders.shiftMm).toBe(6);
      expect(next.sliders.tiltDeg).toBe(-2);
    });

    it("keeps existing slider values when payload is undefined", () => {
      state.lens.comparing = true;
      state.sliders = { focusT: 0.2, zoomT: 0.1, aberrationT: 0.3, stopdownT: 0.4, shiftMm: 3, tiltDeg: 4 };
      const next = lensReducer(state, { type: EXIT_COMPARE });
      expect(next.sliders.focusT).toBe(0.2);
      expect(next.sliders.stopdownT).toBe(0.4);
      expect(next.sliders.shiftMm).toBe(3);
      expect(next.sliders.tiltDeg).toBe(4);
    });

    it("keeps pane A's teleconverter for the single-lens view and drops pane B's", () => {
      state.lens = { ...state.lens, comparing: true, teleconverterKeyA: "tc_14", teleconverterKeyB: "tc_20" };
      const next = lensReducer(state, { type: EXIT_COMPARE });

      expect(next.lens.teleconverterKeyA).toBe("tc_14");
      expect(next.lens.teleconverterKeyB).toBeNull();
    });

    it("keeps pane A's camera for the single-lens view and drops pane B's", () => {
      state.lens = { ...state.lens, comparing: true, sensorStackA: "sony-fe.auto", sensorStackB: "canon-rf.auto" };
      expect(lensReducer(state, { type: EXIT_COMPARE }).lens).toMatchObject({
        sensorStackA: "sony-fe.auto",
        sensorStackB: null,
      });
    });

    it("preserves zoomT on exit", () => {
      state.lens.comparing = true;
      state.sliders.zoomT = 0.7;
      const next = lensReducer(state, { type: EXIT_COMPARE, focusA: 0, stopdownA: 0 });
      expect(next.sliders.zoomT).toBe(0.7);
    });
  });

  /* ── Immutability ── */
  describe("immutability", () => {
    it("returns same reference for unknown action", () => {
      const next = lensReducer(state, { type: "UNKNOWN_ACTION" } as unknown as LensAction);
      expect(next).toBe(state);
    });

    it("produces new top-level object on change", () => {
      const next = lensReducer(state, { type: SET_DARK, dark: !state.display.dark });
      expect(next).not.toBe(state);
      expect(next.display).not.toBe(state.display);
    });

    it("does not mutate unchanged slices", () => {
      const next = lensReducer(state, { type: SET_DARK, dark: !state.display.dark });
      expect(next.lens).toBe(state.lens);
      expect(next.rays).toBe(state.rays);
      expect(next.sliders).toBe(state.sliders);
    });
  });
});

/* ── Action constant exhaustiveness ── */
describe("lensReducer — action constant exports", () => {
  it("every action constant's string value matches its export name", () => {
    const constants = {
      SET_LENS_A,
      SET_LENS_B,
      SET_SCALE_MODE,
      SET_DARK,
      SET_HIGH_CONTRAST,
      SET_MOBILE_VIEW,
      SET_DESKTOP_VIEW,
      SET_RAY_TOGGLE,
      SET_FOCUS_T,
      SET_ZOOM_T,
      SET_STOPDOWN_T,
      SET_SHIFT_MM,
      SET_TILT_DEG,
      SET_SHARED_FOCUS_T,
      SET_SHARED_STOPDOWN_T,
      SET_SHARED_ZOOM_T,
      SET_SHARED_SHIFT_MM,
      SET_SHARED_TILT_DEG,
      RESET_SLIDERS,
      SET_PATENT_POSITIONS,
      SET_PATENT_STATION,
      SET_PANEL_EXPANDED,
      SET_ANALYSIS_TAB,
      SET_ANALYSIS_PRESENTATION,
      SET_SELECTED_ELEMENT,
      APPLY_URL_VIEW_STATE,
      SET_OVERLAY,
      CLOSE_ALL_OVERLAYS,
      ENTER_COMPARE,
      EXIT_COMPARE,
    };
    for (const [name, value] of Object.entries(constants)) {
      expect(value).toBe(name);
    }
  });
});

describe("zoom and focus updates", () => {
  it("applies interactive zoom and adjusted focus together, but leaves URL focus intact", () => {
    let state = makeState();
    state = lensReducer(state, { type: SET_ZOOM_T, value: 1 });
    state = lensReducer(state, { type: SET_ZOOM_T, value: 1, focusT: 0.75 });
    expect(lensReducer(state, { type: SET_ZOOM_T, value: 1, focusT: 0.75 })).toBe(state);
    expect(state.sliders).toMatchObject({ zoomT: 1, focusT: 0.75 });
    state = lensReducer(state, { type: SET_ZOOM_T, value: 0.25 });
    expect(state.sliders.focusT).toBe(0.75);
    state = lensReducer(state, { type: SET_SHARED_ZOOM_T, value: 1 });
    state = lensReducer(state, { type: SET_SHARED_ZOOM_T, value: 1, focusT: 0.6 });
    expect(lensReducer(state, { type: SET_SHARED_ZOOM_T, value: 1, focusT: 0.6 })).toBe(state);
    expect(state.sharedSliders).toMatchObject({ sharedZoomT: 1, sharedFocusT: 0.6 });
    state = lensReducer(state, { type: SET_SHARED_ZOOM_T, value: 0.25 });
    expect(state.sharedSliders.sharedFocusT).toBe(0.6);
  });
});

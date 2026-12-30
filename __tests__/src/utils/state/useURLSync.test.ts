// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import useURLSync from "../../../../src/utils/state/useURLSync.js";
import { createInitialState } from "../../../../src/utils/state/lensReducer.js";
import { CATALOG_KEYS, LENS_CATALOG } from "../../../../src/utils/catalog/lensCatalog.js";
import { ALL_TELECONVERTER_KEYS, resolveTeleconverterKey } from "../../../../src/utils/catalog/teleconverterCatalog.js";
import { clearBrowserState, installMatchMediaMock, mockReplaceState } from "../../../testUtils.js";
import { focalLengthToZoomT } from "../../../../src/utils/state/zoomConversion.js";
import type { Dispatch } from "react";
import type { LensState, LensAction } from "../../../../src/types/state.js";
import { parseSharedMtfSettings } from "../../../../src/utils/state/mtfUrlState.js";
import { DEFAULT_MTF_PREFERENCES } from "../../../../src/utils/state/mtfPreferences.js";
import useLensState from "../../../../src/utils/state/useLensState.js";
import { ingestLens } from "../../../../src/optics/buildLens.js";
import { createTemplate, setDraftFocusKind } from "../../../../src/lensBuilder/draft.js";

function makeState(overrides: Partial<LensState> = {}): LensState {
  return { ...createInitialState({}, {}, true, CATALOG_KEYS), ...overrides };
}

const zoomLensKey = CATALOG_KEYS.find((key) => (LENS_CATALOG[key].zoom?.stations.length ?? 0) >= 2)!;
const zoomLensPositions = LENS_CATALOG[zoomLensKey].zoom!.stations.map((station) => station.focalLengthMm);
const canonicalConfigurationKey = "nikon-af-s-nikkor-180-400mm-f4e-tc14-fl-ed-vr";
const alternateConfigurationKey = `${canonicalConfigurationKey}-tc-in`;
/* Catalog-aware converter validation needs a real pair; resolve it from the catalogs rather than naming a lens.
   Hidden test models count: a URL mounts them like any other converter. */
const teleconverterKey = ALL_TELECONVERTER_KEYS[0];
const teleconverterHostKey = CATALOG_KEYS.find((key) => resolveTeleconverterKey(key, teleconverterKey) !== null)!;

/* ── Setup / teardown ── */

let replaceStateSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  clearBrowserState();
  replaceStateSpy = mockReplaceState();
  vi.useFakeTimers();
  installMatchMediaMock(false);
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it("normalizes a fixed lens's initial and history focus URLs to its sole coordinate", () => {
  const lens = ingestLens(setDraftFocusKind(createTemplate(), "fixed", 1)).prescription;
  Object.defineProperty(LENS_CATALOG, lens.key, { configurable: true, value: lens });
  const url = `/lens/${lens.key}/?focus=1`;
  window.history.replaceState({}, "", url);
  const { result, unmount } = renderHook(() => {
    const [state, dispatch] = useLensState([lens.key], lens.key);
    useURLSync(state, dispatch, null, true, false);
    return state.sliders.focusT;
  });
  try {
    expect(result.current).toBe(0);
    act(() => vi.advanceTimersByTime(100));
    expect(window.location.search).toBe("");
    window.history.replaceState({}, "", url);
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(result.current).toBe(0);
    act(() => vi.advanceTimersByTime(100));
    expect(window.location.search).toBe("");
  } finally {
    unmount();
    Reflect.deleteProperty(LENS_CATALOG, lens.key);
  }
});

/* ── Immediate URL update on lens selection change ── */

describe("useURLSync — immediate URL update on lens change", () => {
  it("skips immediate replaceState on lens pages in single-lens mode", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state = makeState();

    renderHook(() => useURLSync(state, dispatch, null, true, false));

    expect(replaceStateSpy).not.toHaveBeenCalled();
  });

  it("skips immediate replaceState on compare pages", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state = { ...makeState(), lens: { ...makeState().lens, comparing: true } };

    renderHook(() => useURLSync(state, dispatch, null, false, true));

    expect(replaceStateSpy).not.toHaveBeenCalled();
  });

  it("calls history.replaceState on mount for single-lens mode", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state = makeState();
    renderHook(() => useURLSync(state, dispatch, null));
    // Effect fires on mount — replaceState should have been called
    expect(replaceStateSpy).toHaveBeenCalled();
  });

  it("updates URL when lensKeyA changes", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state1 = makeState();
    const { rerender } = renderHook(({ s }: { s: LensState }) => useURLSync(s, dispatch, null), {
      initialProps: { s: state1 },
    });

    const callsBefore = replaceStateSpy.mock.calls.length;

    const state2: LensState = {
      ...state1,
      lens: { ...state1.lens, lensKeyA: CATALOG_KEYS[1], selectedConfigurationKey: CATALOG_KEYS[1] },
    };
    act(() => {
      rerender({ s: state2 });
    });

    expect(replaceStateSpy.mock.calls.length).toBeGreaterThan(callsBefore);
  });

  it("updates URL when entering comparison mode", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state1 = makeState();
    const { rerender } = renderHook(({ s }: { s: LensState }) => useURLSync(s, dispatch, null), {
      initialProps: { s: state1 },
    });

    const callsBefore = replaceStateSpy.mock.calls.length;

    const state2: LensState = {
      ...state1,
      lens: { ...state1.lens, comparing: true },
    };
    act(() => {
      rerender({ s: state2 });
    });

    expect(replaceStateSpy.mock.calls.length).toBeGreaterThan(callsBefore);
  });
});

describe("useURLSync — zoom initialization", () => {
  it("initializes shared zoom from the URL in comparison mode", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      lens: { ...makeState().lens, comparing: true },
    };
    const zoomLens = { isZoom: true, zoomPositions: zoomLensPositions } as any;
    const urlZoom = zoomLensPositions[1];
    window.history.replaceState({}, "", `?zoom=${urlZoom}`);

    renderHook(() => useURLSync(state, dispatch, { LA: zoomLens, LB: { isZoom: false, zoomPositions: null } as any }));

    expect(dispatch).toHaveBeenCalledWith({
      type: "SET_SHARED_ZOOM_T",
      value: focalLengthToZoomT(urlZoom, zoomLens),
    });
  });

  it("initializes single-lens zoom from catalog zoom positions without building a runtime lens", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      lens: { ...makeState().lens, lensKeyA: zoomLensKey, selectedConfigurationKey: zoomLensKey, comparing: false },
    };
    const urlZoom = zoomLensPositions[1];
    window.history.replaceState({}, "", `?zoom=${urlZoom}`);

    renderHook(() => useURLSync(state, dispatch, null));

    expect(dispatch).toHaveBeenCalledWith({
      type: "SET_ZOOM_T",
      value: focalLengthToZoomT(urlZoom, { isZoom: true, zoomPositions: zoomLensPositions }),
    });
  });
});

/* ── Debounced slider URL update ── */

describe("useURLSync — updateURLWithSliders (debounced)", () => {
  it.each([false, true])("preserves an explicit MTF override through URL writes (route: %s)", (isLensPage) => {
    window.history.replaceState({}, "", "/lens/test/?v=1&ad=1&tab=mtf&mtf=1");
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state = makeState();
    const { result } = renderHook(() => useURLSync(state, dispatch, null, isLensPage, false));
    // The legacy surface also writes lens identity immediately on mount.
    if (!isLensPage) {
      const immediate = new URL(String(replaceStateSpy.mock.calls.at(-1)![2]), window.location.origin);
      expect(parseSharedMtfSettings(immediate.search)).toEqual(DEFAULT_MTF_PREFERENCES);
    }
    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(100);
    });
    const updated = new URL(String(replaceStateSpy.mock.calls.at(-1)![2]), window.location.origin);
    expect(parseSharedMtfSettings(updated.search)).toEqual(DEFAULT_MTF_PREFERENCES);
  });

  it("preserves the current lens-page pathname when only query params should change", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      sliders: { focusT: 0.5, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 },
    };
    window.history.replaceState({}, "", `/lens/${CATALOG_KEYS[0]}`);
    replaceStateSpy.mockClear();

    const { result } = renderHook(() => useURLSync(state, dispatch, null, true, false));

    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(300);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    expect(lastCall[2]).toBe(`/lens/${CATALOG_KEYS[0]}/?focus=0.5`);
  });

  it("preserves route path and appends shareable view state on lens pages", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      panels: {
        ...makeState().panels,
        selectedElementId: 3,
        glassMapOpen: true,
        analysisDrawerOpen: true,
        analysisDrawerTab: "coma",
      },
    };
    window.history.replaceState({}, "", `/lens/${CATALOG_KEYS[0]}`);
    replaceStateSpy.mockClear();

    renderHook(() => useURLSync(state, dispatch, null, true, false));
    act(() => {
      vi.advanceTimersByTime(100);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    expect(lastCall[2]).toBe(`/lens/${CATALOG_KEYS[0]}/?v=1&el=3&gm=1&ad=1&tab=coma`);
  });

  it("writes patent-positions mode on lens pages and never on compare pages", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const base = makeState();
    const single: LensState = { ...base, panels: { ...base.panels, patentPositions: true } };
    window.history.replaceState({}, "", `/lens/${CATALOG_KEYS[0]}`);
    replaceStateSpy.mockClear();

    const { unmount } = renderHook(() => useURLSync(single, dispatch, null, true, false));
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(replaceStateSpy.mock.calls.at(-1)![2]).toBe(`/lens/${CATALOG_KEYS[0]}/?v=1&pp=1`);
    unmount();

    const comparing: LensState = { ...single, lens: { ...single.lens, comparing: true } };
    window.history.replaceState({}, "", `/compare/${CATALOG_KEYS[0]}/${CATALOG_KEYS[1]}`);
    replaceStateSpy.mockClear();
    renderHook(() => useURLSync(comparing, dispatch, null, false, true));
    act(() => {
      vi.advanceTimersByTime(100);
    });
    for (const call of replaceStateSpy.mock.calls) expect(String(call[2])).not.toContain("pp=");
  });

  it("writes configuration identity and removes stale configuration params", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const configuredState: LensState = {
      ...makeState(),
      lens: {
        ...makeState().lens,
        lensKeyA: canonicalConfigurationKey,
        selectedConfigurationKey: alternateConfigurationKey,
      },
    };
    window.history.replaceState({}, "", `/lens/${canonicalConfigurationKey}/`);
    replaceStateSpy.mockClear();

    const { rerender } = renderHook(({ state }) => useURLSync(state, dispatch, null, true, false), {
      initialProps: { state: configuredState },
    });
    act(() => vi.advanceTimersByTime(100));
    expect(replaceStateSpy.mock.calls.at(-1)?.[2]).toBe(
      `/lens/${canonicalConfigurationKey}/?v=1&cfg=${alternateConfigurationKey}`,
    );

    const canonicalState: LensState = {
      ...configuredState,
      lens: { ...configuredState.lens, selectedConfigurationKey: canonicalConfigurationKey },
    };
    window.history.replaceState({}, "", `/lens/${canonicalConfigurationKey}/?v=1&cfg=stale-configuration-key`);
    replaceStateSpy.mockClear();
    rerender({ state: canonicalState });
    act(() => vi.advanceTimersByTime(100));
    expect(replaceStateSpy.mock.calls.at(-1)?.[2]).toBe(`/lens/${canonicalConfigurationKey}/`);
  });

  it("writes the mounted teleconverter and removes the param when it is unmounted", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const base = makeState();
    const mountedState: LensState = {
      ...base,
      lens: {
        ...base.lens,
        lensKeyA: teleconverterHostKey,
        selectedConfigurationKey: teleconverterHostKey,
        teleconverterKeyA: teleconverterKey,
      },
    };
    window.history.replaceState({}, "", `/lens/${teleconverterHostKey}/`);
    replaceStateSpy.mockClear();

    const { rerender } = renderHook(({ state }) => useURLSync(state, dispatch, null, true, false), {
      initialProps: { state: mountedState },
    });
    act(() => vi.advanceTimersByTime(100));
    expect(replaceStateSpy.mock.calls.at(-1)?.[2]).toBe(`/lens/${teleconverterHostKey}/?v=1&tc=${teleconverterKey}`);

    window.history.replaceState({}, "", `/lens/${teleconverterHostKey}/?v=1&tc=${teleconverterKey}`);
    replaceStateSpy.mockClear();
    rerender({ state: { ...mountedState, lens: { ...mountedState.lens, teleconverterKeyA: null } } });
    act(() => vi.advanceTimersByTime(100));
    expect(replaceStateSpy.mock.calls.at(-1)?.[2]).toBe(`/lens/${teleconverterHostKey}/`);
  });

  it("uses shared overlay params and per-pane element params on compare pages", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const [lensKeyA, lensKeyB] = CATALOG_KEYS;
    const state: LensState = {
      ...makeState(),
      lens: { ...makeState().lens, comparing: true, lensKeyA, lensKeyB },
      panels: {
        ...makeState().panels,
        selectedElementId: 99,
        selectedElementIdA: 2,
        selectedElementIdB: 4,
        glassMapOpen: true,
        analysisDrawerOpen: true,
        analysisDrawerTab: "distortion",
      },
    };
    window.history.replaceState({}, "", `/compare/${lensKeyA}/${lensKeyB}`);
    replaceStateSpy.mockClear();

    renderHook(() => useURLSync(state, dispatch, null, false, true));
    act(() => {
      vi.advanceTimersByTime(100);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    expect(lastCall[2]).toBe(`/compare/${lensKeyA}/${lensKeyB}/?v=1&a_el=2&b_el=4&gm=1&ad=1&tab=distortion`);
  });

  it("hydrates URL view state on browser navigation", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state = makeState();
    renderHook(() => useURLSync(state, dispatch, null, true, false));

    window.history.replaceState({}, "", `/lens/${CATALOG_KEYS[0]}?v=1&el=5&gm=1&bo=1&ad=1&tab=pupils`);
    act(() => {
      window.dispatchEvent(new PopStateEvent("popstate"));
    });

    expect(dispatch).toHaveBeenCalledWith({
      type: "APPLY_URL_VIEW_STATE",
      state: expect.objectContaining({
        selectedElementId: 5,
        glassMapOpen: true,
        analysisDrawerOpen: true,
        analysisDrawerTab: "pupils",
      }),
    });
  });

  it("leaves patent-positions mode alone on history entries that do not mention it", () => {
    const dispatchMock = vi.fn();
    const dispatch = dispatchMock as unknown as Dispatch<LensAction>;
    renderHook(() => useURLSync(makeState(), dispatch, null, true, false));
    const applied = () => dispatchMock.mock.calls.filter(([action]) => action.type === "APPLY_URL_VIEW_STATE");

    window.history.replaceState({}, "", `/lens/${CATALOG_KEYS[0]}?v=1&gm=1`);
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(applied().at(-1)![0].state).not.toHaveProperty("patentPositions");

    window.history.replaceState({}, "", `/lens/${CATALOG_KEYS[0]}?v=1&pp=1`);
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(applied().at(-1)![0].state.patentPositions).toBe(true);
  });

  it("hydrates valid configuration history and rejects cross-group history", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      lens: {
        ...makeState().lens,
        lensKeyA: canonicalConfigurationKey,
        selectedConfigurationKey: canonicalConfigurationKey,
      },
    };
    renderHook(() => useURLSync(state, dispatch, null, true, false));

    window.history.replaceState({}, "", `?v=1&cfg=${alternateConfigurationKey}`);
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(dispatch).toHaveBeenCalledWith({
      type: "APPLY_URL_VIEW_STATE",
      state: expect.objectContaining({ configurationKey: alternateConfigurationKey }),
    });

    window.history.replaceState({}, "", "?v=1&cfg=reference-newtonian-side-focus");
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(dispatch).toHaveBeenCalledWith({
      type: "APPLY_URL_VIEW_STATE",
      state: expect.objectContaining({ configurationKey: canonicalConfigurationKey }),
    });
  });

  it("hydrates teleconverter history, unmounting on a URL without tc and rejecting an unfit converter", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const base = makeState();
    const state: LensState = {
      ...base,
      lens: { ...base.lens, lensKeyA: teleconverterHostKey, selectedConfigurationKey: teleconverterHostKey },
    };
    renderHook(() => useURLSync(state, dispatch, null, true, false));

    window.history.replaceState({}, "", `?v=1&tc=${teleconverterKey}`);
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(dispatch).toHaveBeenCalledWith({
      type: "APPLY_URL_VIEW_STATE",
      state: expect.objectContaining({ teleconverterKey }),
    });

    for (const search of ["", "?v=1&tc=not-a-real-converter"]) {
      vi.mocked(dispatch).mockClear();
      window.history.replaceState({}, "", search || window.location.pathname);
      act(() => window.dispatchEvent(new PopStateEvent("popstate")));
      expect(dispatch).toHaveBeenCalledWith({
        type: "APPLY_URL_VIEW_STATE",
        state: expect.objectContaining({ teleconverterKey: null }),
      });
    }
  });

  it("writes and hydrates per-pane teleconverters on compare pages", () => {
    const dispatchMock = vi.fn();
    const dispatch = dispatchMock as unknown as Dispatch<LensAction>;
    const base = makeState();
    const state: LensState = {
      ...base,
      lens: {
        ...base.lens,
        comparing: true,
        lensKeyA: teleconverterHostKey,
        lensKeyB: teleconverterHostKey,
        teleconverterKeyA: teleconverterKey,
      },
    };
    window.history.replaceState({}, "", `/compare/${teleconverterHostKey}/${teleconverterHostKey}/`);
    replaceStateSpy.mockClear();
    renderHook(() => useURLSync(state, dispatch, null, false, true));
    act(() => vi.advanceTimersByTime(100));
    expect(replaceStateSpy.mock.calls.at(-1)?.[2]).toBe(
      `/compare/${teleconverterHostKey}/${teleconverterHostKey}/?v=1&a_tc=${teleconverterKey}`,
    );

    window.history.replaceState({}, "", `?v=1&b_tc=${teleconverterKey}&tc=${teleconverterKey}`);
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    const applied = dispatchMock.mock.calls.find(([action]) => action.type === "APPLY_URL_VIEW_STATE")![0].state;
    expect(applied).toMatchObject({ teleconverterKeyA: null, teleconverterKeyB: teleconverterKey });
    expect(applied).not.toHaveProperty("teleconverterKey");
  });

  it("writes and hydrates the chosen camera, also one that the lens cannot take", () => {
    const dispatchMock = vi.fn();
    const dispatch = dispatchMock as unknown as Dispatch<LensAction>;
    const applied = () =>
      dispatchMock.mock.calls.filter(([action]) => action.type === "APPLY_URL_VIEW_STATE").at(-1)![0].state;
    const [key] = CATALOG_KEYS;
    const base = makeState();
    const state: LensState = {
      ...base,
      lens: { ...base.lens, lensKeyA: key, selectedConfigurationKey: key, sensorStackA: "sony-fe.auto.r" },
    };
    window.history.replaceState({}, "", `/lens/${key}/`);
    replaceStateSpy.mockClear();
    const single = renderHook(({ s }) => useURLSync(s, dispatch, null, true, false), { initialProps: { s: state } });
    act(() => vi.advanceTimersByTime(100));
    expect(replaceStateSpy.mock.calls.at(-1)?.[2]).toBe(`/lens/${key}/?v=1&ss=sony-fe.auto.r`);

    window.history.replaceState({}, "", "?v=1&ss=no-such-mount.auto");
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(applied()).toMatchObject({ sensorStack: "no-such-mount.auto" });
    window.history.replaceState({}, "", window.location.pathname);
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(applied()).toMatchObject({ sensorStack: null });
    single.unmount();

    const comparing: LensState = {
      ...state,
      lens: { ...state.lens, comparing: true, lensKeyB: key, sensorStackA: null, sensorStackB: "canon-rf.auto" },
    };
    window.history.replaceState({}, "", `/compare/${key}/${key}/`);
    renderHook(() => useURLSync(comparing, dispatch, null, false, true));
    act(() => vi.advanceTimersByTime(100));
    expect(replaceStateSpy.mock.calls.at(-1)?.[2]).toBe(`/compare/${key}/${key}/?v=1&b_ss=canon-rf.auto`);
    window.history.replaceState({}, "", "?v=1&a_ss=sony-fe.auto&ss=sony-fe.auto");
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(applied()).toMatchObject({ sensorStackA: "sony-fe.auto", sensorStackB: null });
    expect(applied()).not.toHaveProperty("sensorStack");
  });

  it("leaves a lens page's history entry as it was once comparison is entered, so Back restores the view", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const base = makeState();
    const state: LensState = {
      ...base,
      lens: {
        ...base.lens,
        lensKeyA: teleconverterHostKey,
        selectedConfigurationKey: teleconverterHostKey,
        teleconverterKeyA: teleconverterKey,
      },
    };
    window.history.replaceState({}, "", `/lens/${teleconverterHostKey}/?v=1&tc=${teleconverterKey}`);
    const { rerender } = renderHook(({ s }) => useURLSync(s, dispatch, null, true, false), {
      initialProps: { s: state },
    });
    act(() => vi.advanceTimersByTime(100));
    replaceStateSpy.mockClear();

    rerender({ s: { ...state, lens: { ...state.lens, comparing: true, lensKeyB: teleconverterHostKey } } });
    act(() => vi.advanceTimersByTime(100));
    expect(replaceStateSpy).not.toHaveBeenCalled();
  });

  it("strips configuration params from compare-mode history navigation", () => {
    const dispatchMock = vi.fn();
    const dispatch = dispatchMock as unknown as Dispatch<LensAction>;
    const base = makeState();
    const state: LensState = { ...base, lens: { ...base.lens, comparing: true } };
    renderHook(() => useURLSync(state, dispatch, null, false, true));

    window.history.replaceState({}, "", `?v=1&cfg=${alternateConfigurationKey}`);
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));

    const applied = dispatchMock.mock.calls.find(([action]) => action.type === "APPLY_URL_VIEW_STATE");
    expect(applied).toBeDefined();
    expect(applied![0].state).not.toHaveProperty("configurationKey");

    window.history.replaceState({}, "", "?v=1&pp=1");
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    const last = dispatchMock.mock.calls.filter(([action]) => action.type === "APPLY_URL_VIEW_STATE").at(-1)!;
    expect(last[0].state).not.toHaveProperty("patentPositions");
  });

  it("does not call replaceState immediately when invoked", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state = makeState();
    const { result } = renderHook(() => useURLSync(state, dispatch, null));

    const callsBefore = replaceStateSpy.mock.calls.length;
    act(() => {
      result.current.updateURLWithSliders();
    });

    // No immediate call — debounce pending
    expect(replaceStateSpy.mock.calls.length).toBe(callsBefore);
  });

  it("calls replaceState after the debounce window", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    // Non-zero focusT so the debounced URL (with focus param) differs from the lens-only URL
    const state: LensState = {
      ...makeState(),
      sliders: { focusT: 0.5, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 },
    };
    const { result } = renderHook(() => useURLSync(state, dispatch, null));

    act(() => {
      result.current.updateURLWithSliders();
    });

    const callsBefore = replaceStateSpy.mock.calls.length;

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(replaceStateSpy.mock.calls.length).toBeGreaterThan(callsBefore);
  });

  it("coalesces multiple rapid calls into a single replaceState", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    // Non-zero focusT so the debounced URL (with focus param) differs from the lens-only URL
    const state: LensState = {
      ...makeState(),
      sliders: { focusT: 0.5, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 },
    };
    const { result } = renderHook(() => useURLSync(state, dispatch, null));

    act(() => {
      result.current.updateURLWithSliders();
      result.current.updateURLWithSliders();
      result.current.updateURLWithSliders();
    });

    const callsBefore = replaceStateSpy.mock.calls.length;

    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Only one replaceState despite three rapid calls
    expect(replaceStateSpy.mock.calls.length).toBe(callsBefore + 1);
  });

  it("clears the pending debounced write on unmount", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    // Non-zero focusT so a fired timer would produce a URL change (and a replaceState call)
    const state: LensState = {
      ...makeState(),
      sliders: { focusT: 0.5, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 },
    };
    const { result, unmount } = renderHook(() => useURLSync(state, dispatch, null, true, false));

    act(() => {
      result.current.updateURLWithSliders();
    });
    const callsBefore = replaceStateSpy.mock.calls.length;

    // Simulate fast navigation away while the 100ms debounce is still pending
    unmount();
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // The stale timer must not fire and clobber the next route's URL
    expect(replaceStateSpy.mock.calls.length).toBe(callsBefore);
  });

  it("encodes non-zero focusT in the URL after debounce", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      sliders: { focusT: 0.6, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 },
    };
    const { result } = renderHook(() => useURLSync(state, dispatch, null));

    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(300);
    });

    // Check that the URL passed to replaceState contains focus param
    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    const urlArg = lastCall[2] as string;
    expect(urlArg).toContain("focus=");
  });

  it("encodes non-zero aberrationT in the URL after debounce", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      sliders: { focusT: 0, zoomT: 0, aberrationT: 0.4, stopdownT: 0, shiftMm: 0, tiltDeg: 0 },
    };
    const { result } = renderHook(() => useURLSync(state, dispatch, null));

    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(300);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    const urlArg = lastCall[2] as string;
    expect(urlArg).toContain("aberration=0.4");
  });

  it("encodes non-zero stopdownT as aperture in the URL after debounce", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      sliders: { focusT: 0, zoomT: 0, aberrationT: 0, stopdownT: 0.5, shiftMm: 0, tiltDeg: 0 },
    };
    const { result } = renderHook(() => useURLSync(state, dispatch, null));

    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(300);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    const urlArg = lastCall[2] as string;
    expect(urlArg).toContain("aperture=");
  });

  it("encodes non-zero shift and tilt in the URL after debounce", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      sliders: { focusT: 0, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: -5.5, tiltDeg: 3.25 },
    };
    const { result } = renderHook(() => useURLSync(state, dispatch, null));

    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(300);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    const urlArg = lastCall[2] as string;
    expect(urlArg).toContain("shift=-5.5");
    expect(urlArg).toContain("tilt=3.25");
  });

  it("omits focus from URL when focusT is 0 (infinity focus)", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      sliders: { focusT: 0, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 },
    };
    const { result } = renderHook(() => useURLSync(state, dispatch, null));

    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(300);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    const urlArg = lastCall[2] as string;
    // At zero sliders the URL should be the plain lens param, no focus/aperture
    expect(urlArg).not.toContain("focus=");
    expect(urlArg).not.toContain("aperture=");
  });

  it("encodes zoom for single-lens zoom pages after debounce", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      lens: { ...makeState().lens, lensKeyA: zoomLensKey, selectedConfigurationKey: zoomLensKey },
      sliders: { focusT: 0, zoomT: 0.5, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 },
    };
    const { result } = renderHook(() => useURLSync(state, dispatch, null));

    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(300);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    const urlArg = lastCall[2] as string;
    expect(urlArg).toContain("zoom=");
  });
});

/* ── Comparison mode slider URL update ── */

describe("useURLSync — comparison mode slider URL", () => {
  it("encodes sharedFocusT when comparing and sharedFocusT > 0", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      lens: { ...makeState().lens, comparing: true },
      sharedSliders: { sharedFocusT: 0.4, sharedStopdownT: 0, sharedZoomT: 0, sharedShiftMm: 0, sharedTiltDeg: 0 },
    };
    const { result } = renderHook(() => useURLSync(state, dispatch, null));

    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(300);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    const urlArg = lastCall[2] as string;
    expect(urlArg).toContain("focus=");
  });

  it("preserves the compare-page pathname when syncing shared slider params", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const [lensKeyA, lensKeyB] = CATALOG_KEYS;
    const state: LensState = {
      ...makeState(),
      lens: { ...makeState().lens, comparing: true, lensKeyA, lensKeyB },
      sharedSliders: { sharedFocusT: 0.4, sharedStopdownT: 0.2, sharedZoomT: 0, sharedShiftMm: 0, sharedTiltDeg: 0 },
    };
    window.history.replaceState({}, "", `/compare/${lensKeyA}/${lensKeyB}`);
    replaceStateSpy.mockClear();

    const { result } = renderHook(() => useURLSync(state, dispatch, null, false, true));

    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(300);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    expect(lastCall[2]).toBe(`/compare/${lensKeyA}/${lensKeyB}/?focus=0.4&aperture=0.2`);
  });

  it("encodes shared zoom for comparison mode after debounce", () => {
    const dispatch = vi.fn() as unknown as Dispatch<LensAction>;
    const state: LensState = {
      ...makeState(),
      lens: { ...makeState().lens, comparing: true },
      sharedSliders: { sharedFocusT: 0, sharedStopdownT: 0, sharedZoomT: 0.5, sharedShiftMm: 0, sharedTiltDeg: 0 },
    };
    const zoomLens = { isZoom: true, zoomPositions: zoomLensPositions } as any;
    const { result } = renderHook(() =>
      useURLSync(state, dispatch, { LA: zoomLens, LB: { isZoom: false, zoomPositions: null } as any }),
    );

    act(() => {
      result.current.updateURLWithSliders();
      vi.advanceTimersByTime(300);
    });

    const lastCall = replaceStateSpy.mock.calls[replaceStateSpy.mock.calls.length - 1];
    const urlArg = lastCall[2] as string;
    expect(urlArg).toContain("zoom=");
  });
});

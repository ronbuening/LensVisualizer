// @vitest-environment jsdom

/**
 * useComparisonOrchestration tests.
 *
 * Covers compare-mode entry and exit behavior plus the shared-aperture
 * initialization effect so the LensViewer shell keeps real behavior
 * protection at the orchestration layer.
 */

import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import useComparisonOrchestration from "../../../src/comparison/useComparisonOrchestration.js";
import { ENTER_COMPARE, EXIT_COMPARE, SET_SHARED_STOPDOWN_T } from "../../../src/comparison/comparisonReducer.js";
import { makeTestLensState } from "../../testUtils.js";
import type { LensState } from "../../../src/types/state.js";

const useComparisonModeMock = vi.fn();
const useStickySlidersMock = vi.fn();
/* Returns nothing unless a test asks for a suggestion, so pane B falls back to the positional rule. */
const suggestComparisonPartnerMock = vi.fn();
const sharedMtfValue = `1.${btoa('{ "d": false, "m": "geometric" }').replace(/=+$/, "")}`;
const navigationQueries = [
  { label: "absent", search: "?focus=0.5", suffix: "" },
  { label: "shared", search: `?v=1&mtf=${sharedMtfValue}`, suffix: `?v=1&mtf=${sharedMtfValue}` },
  { label: "shared defaults", search: "?v=1&mtf=1", suffix: "?v=1&mtf=1" },
  { label: "invalid", search: "?v=1&mtf=invalid", suffix: "" },
];

vi.mock("../../../src/comparison/useComparisonMode.js", () => ({
  default: (params: unknown) => useComparisonModeMock(params),
  isComparisonOk: (result: { error?: unknown } | null) => result !== null && !result.error,
}));

vi.mock("../../../src/comparison/useStickySliders.js", () => ({
  default: (...args: unknown[]) => useStickySlidersMock(...args),
}));

vi.mock("../../../src/utils/catalog/comparisonPartner.js", () => ({
  suggestComparisonPartner: (...args: unknown[]) => suggestComparisonPartnerMock(...args),
}));

function buildState(overrides?: Partial<LensState["lens"]>): LensState {
  return makeTestLensState({
    lens: {
      ...overrides,
      selectedConfigurationKey: overrides?.selectedConfigurationKey ?? overrides?.lensKeyA ?? "lens-a",
    },
  });
}

describe("useComparisonOrchestration", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
    useComparisonModeMock.mockReset();
    useStickySlidersMock.mockReset();
    suggestComparisonPartnerMock.mockReset();
  });

  it.each(navigationQueries)(
    "enters comparison and initializes the aperture with $label MTF settings",
    async ({ search, suffix }) => {
      window.history.replaceState(null, "", `/lens/lens-a/${search}`);
      const dispatch = vi.fn();
      const navigate = vi.fn();
      const resetSticky = vi.fn();
      const prevStopdownT = { current: 0 };

      const comparisonLenses = {
        LA: { FOPEN: 1.4, maxFstop: 16 },
        LB: { FOPEN: 2.8, maxFstop: 22 },
      };

      useComparisonModeMock.mockImplementation(({ comparing }: { comparing: boolean }) => ({
        comparisonLenses: comparing ? comparisonLenses : null,
        scaleRatios: null,
        focusPair: null,
        aperturePair: comparing ? { commonPoint: Math.log(2.8 / 1.4) / Math.log(22 / 1.4) } : null,
        zoomPair: null,
        movementPair: null,
        handleHeaderHeight: vi.fn(),
        maxHeaderHeight: 0,
      }));

      useStickySlidersMock.mockReturnValue({
        handleSharedFocusChange: vi.fn(),
        handleSharedStopdownChange: vi.fn(),
        handleFocusPointerDown: vi.fn(),
        handleAperturePointerDown: vi.fn(),
        flashPanel: null,
        resetSticky,
        prevStopdownT,
      });

      const { result, rerender } = renderHook(
        ({ state }) =>
          useComparisonOrchestration({
            state,
            dispatch,
            navigate,
            catalogKeys: ["lens-a", "lens-b", "lens-c"],
          }),
        {
          initialProps: {
            state: buildState({ comparing: false, lensKeyA: "lens-a", lensKeyB: "lens-a" }),
          },
        },
      );

      act(() => {
        result.current.toggleCompare();
      });

      expect(dispatch).toHaveBeenCalledWith({ type: ENTER_COMPARE, catalogKeys: ["lens-a", "lens-b", "lens-c"] });
      expect(resetSticky).toHaveBeenCalledTimes(1);
      expect(navigate).toHaveBeenCalledWith(`/compare/lens-a/lens-b/${suffix}`, { replace: false });

      rerender({
        state: buildState({ comparing: true, lensKeyA: "lens-a", lensKeyB: "lens-b" }),
      });

      const expectedCommonPoint = Math.log(2.8 / 1.4) / Math.log(22 / 1.4);

      await waitFor(() => {
        expect(dispatch).toHaveBeenCalledWith({ type: SET_SHARED_STOPDOWN_T, value: expectedCommonPoint });
      });

      expect(prevStopdownT.current).toBe(expectedCommonPoint);
    },
  );

  it("enters comparison with the active optical configuration in the route", () => {
    const dispatch = vi.fn();
    const navigate = vi.fn();

    useComparisonModeMock.mockReturnValue({
      comparisonLenses: null,
      scaleRatios: null,
      focusPair: null,
      aperturePair: null,
      zoomPair: null,
      movementPair: null,
      handleHeaderHeight: vi.fn(),
      maxHeaderHeight: 0,
    });
    useStickySlidersMock.mockReturnValue({
      handleSharedFocusChange: vi.fn(),
      handleSharedStopdownChange: vi.fn(),
      handleFocusPointerDown: vi.fn(),
      handleAperturePointerDown: vi.fn(),
      flashPanel: null,
      resetSticky: vi.fn(),
      prevStopdownT: { current: 0 },
    });

    const state = buildState({
      lensKeyA: "lens-a",
      lensKeyB: "lens-b",
      selectedConfigurationKey: "lens-a-variant",
    });
    const { result } = renderHook(() =>
      useComparisonOrchestration({
        state,
        dispatch,
        navigate,
        catalogKeys: ["lens-a", "lens-a-variant", "lens-b"],
      }),
    );

    act(() => result.current.toggleCompare());
    expect(navigate).toHaveBeenCalledWith("/compare/lens-a-variant/lens-b/", { replace: false });
  });

  it("opens pane B on the suggested partner until the reader has chosen a lens for it", () => {
    useComparisonModeMock.mockReturnValue({
      comparisonLenses: null,
      scaleRatios: null,
      focusPair: null,
      aperturePair: null,
      zoomPair: null,
      movementPair: null,
      handleHeaderHeight: vi.fn(),
      maxHeaderHeight: 0,
    });
    useStickySlidersMock.mockReturnValue({
      handleSharedFocusChange: vi.fn(),
      handleSharedStopdownChange: vi.fn(),
      handleFocusPointerDown: vi.fn(),
      handleAperturePointerDown: vi.fn(),
      flashPanel: null,
      resetSticky: vi.fn(),
      prevStopdownT: { current: 0 },
    });
    suggestComparisonPartnerMock.mockReturnValue("lens-c");
    const catalogKeys = ["lens-a", "lens-b", "lens-c"];
    const enter = (lensBChosen: boolean) => {
      const dispatch = vi.fn();
      const navigate = vi.fn();
      const state = buildState({ lensKeyA: "lens-a", lensKeyB: "lens-b", lensBChosen });
      const { result } = renderHook(() => useComparisonOrchestration({ state, dispatch, navigate, catalogKeys }));
      act(() => result.current.toggleCompare());
      return { dispatch, target: navigate.mock.calls[0][0] as string };
    };

    const suggested = enter(false);
    expect(suggestComparisonPartnerMock).toHaveBeenCalledWith("lens-a", catalogKeys);
    expect(suggested.target).toBe("/compare/lens-a/lens-c/");
    expect(suggested.dispatch).toHaveBeenCalledWith({ type: ENTER_COMPARE, catalogKeys, partnerKey: "lens-c" });

    expect(enter(true).target).toBe("/compare/lens-a/lens-b/");
  });

  it("passes each pane's teleconverter to the lens builder and compares a mounted one against its bare host", () => {
    const navigate = vi.fn();

    useComparisonModeMock.mockReturnValue({
      comparisonLenses: null,
      scaleRatios: null,
      focusPair: null,
      aperturePair: null,
      zoomPair: null,
      movementPair: null,
      handleHeaderHeight: vi.fn(),
      maxHeaderHeight: 0,
    });
    useStickySlidersMock.mockReturnValue({
      handleSharedFocusChange: vi.fn(),
      handleSharedStopdownChange: vi.fn(),
      handleFocusPointerDown: vi.fn(),
      handleAperturePointerDown: vi.fn(),
      flashPanel: null,
      resetSticky: vi.fn(),
      prevStopdownT: { current: 0 },
    });

    const state = buildState({ lensKeyA: "lens-a", lensKeyB: "lens-b", teleconverterKeyA: "tc-14" });
    const { result } = renderHook(() =>
      useComparisonOrchestration({ state, dispatch: vi.fn(), navigate, catalogKeys: ["lens-a", "lens-b"] }),
    );

    expect(useComparisonModeMock).toHaveBeenCalledWith(
      expect.objectContaining({ teleconverterKeyA: "tc-14", teleconverterKeyB: null }),
    );
    act(() => result.current.toggleCompare());
    /* The compare route remounts the viewer from the URL, so the converter must be in the navigation itself. */
    expect(navigate).toHaveBeenCalledWith("/compare/lens-a/lens-a/?v=1&a_tc=tc-14", { replace: false });

    const comparing = buildState({
      comparing: true,
      lensKeyA: "lens-a",
      lensKeyB: "lens-a",
      teleconverterKeyA: "tc-14",
    });
    const exit = renderHook(() =>
      useComparisonOrchestration({ state: comparing, dispatch: vi.fn(), navigate, catalogKeys: ["lens-a", "lens-b"] }),
    );
    act(() => exit.result.current.toggleCompare());
    expect(navigate).toHaveBeenLastCalledWith("/lens/lens-a/?v=1&tc=tc-14", { replace: false });
  });

  it("carries each pane's camera into and out of comparison, against the lens's own source prescription", () => {
    const navigate = vi.fn();
    useComparisonModeMock.mockReturnValue({
      comparisonLenses: null,
      scaleRatios: null,
      focusPair: null,
      aperturePair: null,
      zoomPair: null,
      movementPair: null,
      handleHeaderHeight: vi.fn(),
      maxHeaderHeight: 0,
    });
    useStickySlidersMock.mockReturnValue({
      handleSharedFocusChange: vi.fn(),
      handleSharedStopdownChange: vi.fn(),
      handleFocusPointerDown: vi.fn(),
      handleAperturePointerDown: vi.fn(),
      flashPanel: null,
      resetSticky: vi.fn(),
      prevStopdownT: { current: 0 },
    });
    const toggleFrom = (lens: Partial<LensState["lens"]>) => {
      const state = buildState({ lensKeyA: "lens-a", lensKeyB: "lens-b", ...lens });
      const { result } = renderHook(() =>
        useComparisonOrchestration({ state, dispatch: vi.fn(), navigate, catalogKeys: ["lens-a", "lens-b"] }),
      );
      act(() => result.current.toggleCompare());
      return navigate.mock.calls.at(-1)?.[0];
    };

    expect(toggleFrom({ sensorStackA: "sony-fe.auto" })).toBe("/compare/lens-a/lens-a/?v=1&a_ss=sony-fe.auto");
    expect(useComparisonModeMock).toHaveBeenCalledWith(
      expect.objectContaining({ sensorStackA: "sony-fe.auto", sensorStackB: null }),
    );
    expect(toggleFrom({ sensorStackA: "sony-fe.auto", teleconverterKeyA: "tc-14" })).toBe(
      "/compare/lens-a/lens-a/?v=1&a_tc=tc-14&a_ss=sony-fe.auto&b_ss=sony-fe.auto",
    );
    expect(toggleFrom({ comparing: true, sensorStackA: "sony-fe.auto", sensorStackB: "canon-rf.auto" })).toBe(
      "/lens/lens-a/?v=1&ss=sony-fe.auto",
    );
  });

  it.each(navigationQueries)("exits comparison and restores sliders with $label MTF settings", ({ search, suffix }) => {
    window.history.replaceState(null, "", `/compare/lens-a/lens-b/${search}`);
    const dispatch = vi.fn();
    const navigate = vi.fn();

    useComparisonModeMock.mockReturnValue({
      comparisonLenses: { LA: { FOPEN: 1.4, maxFstop: 16 }, LB: { FOPEN: 2, maxFstop: 16 } },
      scaleRatios: null,
      focusPair: { focusA: 0.3, focusB: 0.6, commonPoint: 0.5, minCloseFocus: 0.4, maxCloseFocus: 0.8 },
      aperturePair: {
        stopdownA: 0.2,
        stopdownB: 0.4,
        commonPoint: 0.5,
        widerFOPEN: 1.4,
        narrowerFOPEN: 2,
        sharedMaxFstop: 16,
      },
      zoomPair: null,
      movementPair: { showMovement: true, shiftA: 4, shiftB: 0, tiltA: -3, tiltB: 0 },
      handleHeaderHeight: vi.fn(),
      maxHeaderHeight: 0,
    });

    useStickySlidersMock.mockReturnValue({
      handleSharedFocusChange: vi.fn(),
      handleSharedStopdownChange: vi.fn(),
      handleFocusPointerDown: vi.fn(),
      handleAperturePointerDown: vi.fn(),
      flashPanel: null,
      resetSticky: vi.fn(),
      prevStopdownT: { current: 0 },
    });

    const { result } = renderHook(() =>
      useComparisonOrchestration({
        state: buildState({ comparing: true }),
        dispatch,
        navigate,
        catalogKeys: ["lens-a", "lens-b"],
      }),
    );

    act(() => {
      result.current.toggleCompare();
    });

    expect(dispatch).toHaveBeenCalledWith({
      type: EXIT_COMPARE,
      focusA: 0.3,
      stopdownA: 0.2,
      shiftA: 4,
      tiltA: -3,
    });
    expect(navigate).toHaveBeenCalledWith(`/lens/lens-a/${suffix}`, { replace: false });
  });
});

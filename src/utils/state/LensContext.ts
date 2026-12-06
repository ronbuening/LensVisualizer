/**
 * Slider and panel updates have separate subscribers so diagram changes can
 * bypass the viewer chrome. The lens builder also hosts panels with full state.
 */

import { createContext, useContext, type Dispatch } from "react";
import type { LensState, LensAction, PanelsSlice, SlidersSlice } from "../../types/state.js";
import type { Theme } from "../../types/theme.js";

export interface LensCtxValue {
  state: Pick<LensState, "lens" | "display" | "rays" | "panels"> | LensState;
  theme: Theme;
  isWide: boolean;
  updateURLWithSliders: () => void;
}

export const LensStateContext = createContext<LensCtxValue | null>(null);

export const SliderStateContext = createContext<SlidersSlice | null>(null);

/** Embedded panels in the lens builder receive their sliders with the host's full state. */
export function useSliderCtx(state: LensCtxValue["state"]): SlidersSlice {
  const sliders = useContext(SliderStateContext);
  if (sliders) return sliders;
  if ("sliders" in state) return state.sliders;
  throw new Error("useSliderCtx must be used within a SliderStateContext.Provider");
}

/**
 * Carries: dispatch (stable ref from useReducer)
 */
export const LensDispatchContext = createContext<Dispatch<LensAction> | null>(null);

/** Read shared viewer settings and derived layout values. */
export function useLensCtx(): LensCtxValue {
  const ctx = useContext(LensStateContext);
  if (!ctx) throw new Error("useLensCtx must be used within a LensStateContext.Provider");
  return ctx;
}

/** Read only the dispatch function. */
export function useLensDispatch(): Dispatch<LensAction> {
  const ctx = useContext(LensDispatchContext);
  if (!ctx) throw new Error("useLensDispatch must be used within a LensDispatchContext.Provider");
  return ctx;
}

/**
 * Carries: state.panels slice only.
 *
 * Provided with the panels object reference directly from the reducer state.
 * Because the reducer only creates a new panels object on panel-related actions,
 * this context value is stable across slider dispatches — consumers won't
 * re-render when sliders change.
 */
export const PanelStateContext = createContext<PanelsSlice | null>(null);

/** Read the panels slice. Stable across slider dispatches. */
export function usePanelCtx(): PanelsSlice {
  const ctx = useContext(PanelStateContext);
  if (!ctx) throw new Error("usePanelCtx must be used within a PanelStateContext.Provider");
  return ctx;
}

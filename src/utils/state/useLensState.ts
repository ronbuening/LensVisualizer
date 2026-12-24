/**
 * Custom hook wrapping useReducer for LensViewer state.
 *
 * Handles initialization from localStorage prefs + URL params,
 * merging with precedence: URL > prefs > defaults.
 */

import { useReducer, type Dispatch } from "react";
import lensReducer, { createInitialState, normalizeFixedFocus, SET_FOCUS_T } from "./lensReducer.js";
import { loadPrefs } from "./preferences.js";
import { parseLensKeysFromSearch } from "./parseComparisonParams.js";
import { lensViewQueryToUrlState, parseLensViewQuery } from "./lensViewUrlState.js";
import useMediaQuery from "../useMediaQuery.js";
import type { LensState, LensAction, URLState } from "../../types/state.js";
import { LENS_CATALOG, resolveOpticalConfigurationKey } from "../catalog/lensCatalog.js";
import { resolveTeleconverterKey } from "../catalog/teleconverterCatalog.js";
import type { RuntimeLens } from "../../types/optics.js";

/**
 * @param key - key of the selected catalog prescription
 * @returns the declared range, when the prescription has been loaded and ingested
 */
export function loadedFocusRange(key: string): RuntimeLens["focusRange"] {
  try {
    return LENS_CATALOG[key]?.focus?.range;
  } catch {
    // The diagram's build path reports prescription errors.
    return undefined;
  }
}

export default function useLensState(
  catalogKeys: string[],
  initialLensKey?: string,
  initialLensKeyB?: string,
  runtimeLens?: RuntimeLens,
): [LensState, Dispatch<LensAction>, boolean] {
  /* The viewer tree mounts inside ClientOnly, so the live match is safe and required:
     this value feeds the one-shot reducer initializer (panel expansion defaults). */
  const isWide = useMediaQuery("(min-width: 900px)", { ssrDefault: false, clientOnly: true });

  const resolveFocus = (state: LensState) =>
    state.lens.comparing || state.sliders.focusT === 0
      ? state
      : normalizeFixedFocus(
          state,
          runtimeLens ? runtimeLens.focusRange : loadedFocusRange(state.lens.selectedConfigurationKey),
        );

  const [state, dispatch] = useReducer(
    (state: LensState, action: LensAction) => resolveFocus(lensReducer(state, action)),
    { catalogKeys, isWide, initialLensKey, initialLensKeyB },
    ({
      catalogKeys: keys,
      isWide: wide,
      initialLensKey: initKeyA,
      initialLensKeyB: initKeyB,
    }: {
      catalogKeys: string[];
      isWide: boolean;
      initialLensKey?: string;
      initialLensKeyB?: string;
    }) => {
      const prefs = loadPrefs();
      const search = typeof window !== "undefined" ? window.location.search : "";
      const parsedViewState = parseLensViewQuery(search);
      const viewState = lensViewQueryToUrlState(parsedViewState);
      let urlState: Partial<URLState>;
      if (initKeyA && initKeyB && keys.includes(initKeyA) && keys.includes(initKeyB)) {
        urlState = { ...viewState, comparing: true, lensKeyA: initKeyA, lensKeyB: initKeyB };
      } else if (initKeyA && keys.includes(initKeyA)) {
        urlState = { ...viewState, singleLens: initKeyA };
      } else if (initKeyA) {
        urlState = viewState;
      } else {
        urlState = { ...viewState, ...parseLensKeysFromSearch(search, keys) };
      }
      const canonicalLensKey = urlState.singleLens ?? urlState.lensKeyA ?? keys[0];
      if (urlState.comparing) {
        delete urlState.configurationKey;
        delete urlState.teleconverterKey;
        delete urlState.sensorStack;
        delete urlState.patentPositions;
        /* Each pane's converter is checked against that pane's own lens. */
        urlState.teleconverterKeyA = resolveTeleconverterKey(
          urlState.lensKeyA ?? "",
          parsedViewState.teleconverterKeyA,
        );
        urlState.teleconverterKeyB = resolveTeleconverterKey(
          urlState.lensKeyB ?? "",
          parsedViewState.teleconverterKeyB,
        );
      } else if (canonicalLensKey) {
        delete urlState.teleconverterKeyA;
        delete urlState.teleconverterKeyB;
        delete urlState.sensorStackA;
        delete urlState.sensorStackB;
        urlState.configurationKey = resolveOpticalConfigurationKey(canonicalLensKey, parsedViewState.configurationKey);
        /* A converter mounts on the prescription actually shown, so it is checked against the resolved variant. */
        urlState.teleconverterKey = resolveTeleconverterKey(
          urlState.configurationKey,
          parsedViewState.teleconverterKey,
        );
      }
      return resolveFocus(createInitialState(prefs, urlState, wide, keys));
    },
  );

  // The builder can replace the preview prescription independently of viewer actions.
  const resolved = resolveFocus(state);
  if (resolved !== state) dispatch({ type: SET_FOCUS_T, value: 0 });
  return [resolved, dispatch, isWide];
}

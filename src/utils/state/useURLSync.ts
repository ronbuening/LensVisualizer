/**
 * Centralizes all URL synchronization for LensViewer:
 *
 * 1. Immediate URL update on lens-identity change (legacy ?a=/?b=/?lens= surface).
 * 2. Single 100 ms-debounced URL writer for all v1 view state — sliders,
 *    selected element(s), glass map, analysis drawer, tab.
 * 3. One-time zoom initialization from the URL after the lens(es) build.
 * 4. `popstate` hydration: parses the search string and dispatches
 *    APPLY_URL_VIEW_STATE so back/forward navigation restores view state.
 */

import { useEffect, useRef, useMemo, useCallback, type Dispatch } from "react";
import { lensViewQueryToUrlState, parseLensViewQuery } from "./lensViewUrlState.js";
import { APPLY_URL_VIEW_STATE } from "./lensReducer.js";
import {
  buildLegacyLensIdentityUrl,
  buildLegacyLensViewUrl,
  buildRouteLensViewUrl,
  zoomActionFromFocalLength,
  type ComparisonLensesParam,
} from "./lensViewUrlSync.js";
import type { LensState, LensAction } from "../../types/state.js";
import { resolveOpticalConfigurationKey } from "../catalog/lensCatalog.js";
import { resolveTeleconverterKey } from "../catalog/teleconverterCatalog.js";
import { loadedFocusRange } from "./useLensState.js";
import { isFixedFocus } from "../../optics/optics.js";
import { keepUncountedCampaign } from "../pageViews.js";

const URL_UPDATE_DEBOUNCE_MS = 100;

interface UseURLSyncResult {
  updateURLWithSliders: () => void;
}

export default function useURLSync(
  state: LensState,
  dispatch: Dispatch<LensAction>,
  comparisonLenses: ComparisonLensesParam,
  isLensPage?: boolean,
  isComparePage?: boolean,
): UseURLSyncResult {
  const { lens, panels } = state;
  const { comparing, lensKeyA, lensKeyB } = lens;

  /* ── Refs ── */
  const urlUpdateTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const urlZoomInitialized = useRef<boolean>(false);
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  /* ── Parse zoom from URL once ── */
  const urlZoom = useMemo((): number | null => {
    if (typeof window === "undefined") return null;
    return parseLensViewQuery(window.location.search).zoom ?? null;
  }, []);

  /* ── 1. Debounced URL writer covering all v1 view state ──
   * Single source of writes. Reads fresh state via stateRef so the
   * callback identity stays stable across slider/panel changes. */
  const updateURLWithSliders = useCallback((): void => {
    if (urlUpdateTimer.current != null) clearTimeout(urlUpdateTimer.current);
    urlUpdateTimer.current = setTimeout(() => {
      const fresh = stateRef.current;
      /* A lens page that has just entered comparison is about to be left; its entry stays as it was. */
      if (isLensPage && fresh.lens.comparing) return;
      if (isLensPage || isComparePage) {
        const url = keepUncountedCampaign(
          buildRouteLensViewUrl(
            fresh,
            comparisonLenses,
            window.location.pathname,
            window.location.search,
            isComparePage,
          ),
          window.location.search,
        );
        if (url !== window.location.pathname + window.location.search) history.replaceState(null, "", url);
      } else {
        const current = window.location.search;
        const url = keepUncountedCampaign(buildLegacyLensViewUrl(fresh, comparisonLenses, current), current);
        if (url !== current) {
          history.replaceState(null, "", url || window.location.pathname);
        }
      }
    }, URL_UPDATE_DEBOUNCE_MS);
  }, [comparisonLenses, isLensPage, isComparePage]);

  /* Clear any pending debounced write on unmount so a stale timer can't
   * fire after navigation and clobber the next route's URL. */
  useEffect(() => {
    return () => {
      if (urlUpdateTimer.current != null) clearTimeout(urlUpdateTimer.current);
    };
  }, []);

  /* ── 2. popstate hydration ── */
  const applyUrlViewState = useCallback(
    (search: string): void => {
      const parsed = parseLensViewQuery(search);
      const urlState = lensViewQueryToUrlState(parsed, true);
      if (!stateRef.current.lens.comparing) {
        urlState.configurationKey = resolveOpticalConfigurationKey(
          stateRef.current.lens.lensKeyA,
          parsed.configurationKey,
        );
        /* Always set, null included, so navigating back to a URL without `tc` unmounts the converter. */
        urlState.teleconverterKey = resolveTeleconverterKey(urlState.configurationKey, parsed.teleconverterKey);
        delete urlState.teleconverterKeyA;
        delete urlState.teleconverterKeyB;
        /* Always set as well. A camera the lens cannot take stays, so the control can say why. */
        urlState.sensorStack = parsed.sensorStack ?? null;
        delete urlState.sensorStackA;
        delete urlState.sensorStackB;
      } else {
        /* Compare identity lives in /compare/:slugA/:slugB — a cfg param must not
           reach the lens slice (mirrors the init path in useLensState). */
        delete urlState.configurationKey;
        delete urlState.teleconverterKey;
        delete urlState.sensorStack;
        delete urlState.patentPositions;
        urlState.sensorStackA = parsed.sensorStackA ?? null;
        urlState.sensorStackB = parsed.sensorStackB ?? null;
        const { lensKeyA: paneLensA, lensKeyB: paneLensB } = stateRef.current.lens;
        urlState.teleconverterKeyA = resolveTeleconverterKey(paneLensA, parsed.teleconverterKeyA);
        urlState.teleconverterKeyB = resolveTeleconverterKey(paneLensB, parsed.teleconverterKeyB);
      }
      dispatch({ type: APPLY_URL_VIEW_STATE, state: urlState });
      const zoomAction = zoomActionFromFocalLength(parsed.zoom ?? null, stateRef.current, comparisonLenses);
      if (zoomAction) dispatch(zoomAction);
      if (
        urlState.configurationKey &&
        parsed.focus &&
        isFixedFocus({ focusRange: loadedFocusRange(urlState.configurationKey) })
      ) {
        updateURLWithSliders();
      }
    },
    [comparisonLenses, dispatch, updateURLWithSliders],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onPopState = () => applyUrlViewState(window.location.search);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [applyUrlViewState]);

  /* ── 3. Immediate URL update on lens-identity change (legacy surface) ── */
  useEffect(() => {
    /* On lens pages navigation is handled by LensViewer via React Router. That includes the moment comparison is
       entered: the lens page's own history entry must keep its query, so Back returns to the same converter, camera
       and view. */
    if (isLensPage) return;
    // On compare pages, navigation is handled by LensViewer via React Router
    if (isComparePage) return;
    const current = window.location.search;
    const url = keepUncountedCampaign(buildLegacyLensIdentityUrl(stateRef.current, current), current);
    if (url !== current) {
      history.replaceState(null, "", url || window.location.pathname);
    }
  }, [comparing, lensKeyA, lensKeyB, isLensPage, isComparePage]);

  /* ── 4. View-state URL update — schedules through the same debounced writer ── */
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!isLensPage && !isComparePage) return;
    updateURLWithSliders();
  }, [
    comparing,
    lens.selectedConfigurationKey,
    lens.teleconverterKeyA,
    lens.teleconverterKeyB,
    lens.sensorStackA,
    lens.sensorStackB,
    panels.selectedElementId,
    panels.selectedElementIdA,
    panels.selectedElementIdB,
    panels.glassMapOpen,
    panels.analysisDrawerOpen,
    panels.analysisDrawerTab,
    panels.analysisPresentation,
    panels.groupMovementOpen,
    panels.groupMovementMode,
    panels.patentPositions,
    panels.imageSection,
    isLensPage,
    isComparePage,
    updateURLWithSliders,
  ]);

  /* ── 5. One-time zoom initialization from URL ──
   * Runs once the lens (or zoom-aware lens in comparison) has loaded;
   * `zoomActionFromFocalLength` returns null until a zoom-convertible
   * lens is available, which acts as the readiness gate. */
  useEffect(() => {
    if (urlZoomInitialized.current || urlZoom == null) return;
    const action = zoomActionFromFocalLength(urlZoom, stateRef.current, comparisonLenses);
    if (!action) return;
    dispatch(action);
    urlZoomInitialized.current = true;
  }, [urlZoom, comparing, lensKeyA, comparisonLenses, dispatch]);

  return { updateURLWithSliders };
}

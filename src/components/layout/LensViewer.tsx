/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           INTERACTIVE LENS CROSS-SECTION VISUALIZATION             ║
 * ║                      — Orchestration Layer —                       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  State management, context provision, and layout composition.      ║
 * ║  All UI rendering is delegated to child components:                ║
 * ║    • TopBar — lens selectors, compare button, about buttons       ║
 * ║    • ControlsBar — theme/ray/chromatic/scale toggles              ║
 * ║    • ViewToggleBar — desktop/mobile view mode switching           ║
 * ║    • ComparisonContent — comparison-mode panels and sliders       ║
 * ║    • SingleLensContent — desktop/mobile single-lens layout        ║
 * ║    • AboutFooter — mobile-only page-bottom about buttons          ║
 * ║    • OverlayModal — about site/author/optics primer modals        ║
 * ║  Diagram rendering lives in LensDiagramPanel.                     ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

import { useMemo, useCallback, useLayoutEffect, useRef } from "react";
import { useNavigate } from "react-router";

import {
  CATALOG_KEYS,
  COMPARISON_CATALOG_KEYS,
  lensNameForKey,
  opticalConfigurationOptionsForKey,
} from "../../utils/catalog/lensCatalog.js";
import { resolveTeleconverterKey, teleconverterOptionsForLens } from "../../utils/catalog/teleconverterCatalog.js";
import useAfterLensLoad from "../hooks/useAfterLensLoad.js";
import useLensAnalysisMarkdown from "../hooks/useLensAnalysisMarkdown.js";
import useSensorStackState from "../hooks/useSensorStackState.js";
import usePreferences from "../../utils/state/usePreferences.js";
import useURLSync from "../../utils/state/useURLSync.js";
import {
  LensStateContext,
  LensDispatchContext,
  PanelStateContext,
  SliderStateContext,
} from "../../utils/state/LensContext.js";
import {
  resolveActiveTheme,
  resolveDarkPreference,
  themeModeFromDarkPreference,
} from "../../utils/theme/themePreferences.js";
import { useActiveHoliday } from "../../utils/theme/useActiveHoliday.js";
import _ABOUT_ME_MD from "../../content/AboutMe.md?raw";
import _ABOUT_SITE_MD from "../../content/AboutSite.md?raw";
import _OPTICS_PRIMER_SIMPLE_MD from "../../content/OpticsPrimerSimple.md?raw";
import _OPTICS_PRIMER_INTERMEDIATE_MD from "../../content/OpticsPrimerIntermediate.md?raw";
import _ABERRATIONS_PRIMER_SIMPLE_MD from "../../content/AberrationsPrimerSimple.md?raw";
import _ABERRATIONS_PRIMER_INTERMEDIATE_MD from "../../content/AberrationsPrimerIntermediate.md?raw";
import { stripFrontmatter } from "../../utils/content/stripFrontmatter.js";
import useLensState, { loadedFocusRange } from "../../utils/state/useLensState.js";
import { isFiniteOnlyFocus } from "../../optics/optics.js";
import useMediaQuery from "../../utils/useMediaQuery.js";
import { ENABLE_ANALYSIS_VIEW } from "../../utils/featureFlags.js";
import {
  SET_LENS_A,
  SET_LENS_B,
  SWAP_LENSES,
  SET_MOBILE_VIEW,
  SET_DESKTOP_VIEW,
  SET_OPTICAL_CONFIGURATION,
  SET_SENSOR_STACK,
  SET_TELECONVERTER,
} from "../../utils/state/lensReducer.js";
import useComparisonOrchestration from "../../comparison/useComparisonOrchestration.js";
import { ComparisonSliderContext } from "../../comparison/ComparisonContent.js";
import { PaneASliderContext, PaneBSliderContext, useComparisonPaneSliders } from "../../comparison/ComparisonLayout.js";
import type { DesktopView, MobileView } from "../../types/state.js";
import useOverlays from "../hooks/useOverlays.js";
import useRecentLenses from "../hooks/useRecentLenses.js";
import ViewerChrome from "./lensViewer/ViewerChrome.js";
import ViewerContent from "./lensViewer/ViewerContent.js";
import ViewerOverlays from "./lensViewer/ViewerOverlays.js";
import { buildLensViewQuery } from "../../utils/state/lensViewUrlState.js";
import { buildLensNavigationUrl } from "../../utils/state/mtfUrlState.js";
import { FULL_VIEW_HEIGHT } from "../../utils/style/styles.js";
import { msg } from "../../i18n/viewerMsg.js";

const ABOUT_ME_MD = stripFrontmatter(_ABOUT_ME_MD);
const ABOUT_SITE_MD = stripFrontmatter(_ABOUT_SITE_MD);
const OPTICS_PRIMER_SIMPLE_MD = stripFrontmatter(_OPTICS_PRIMER_SIMPLE_MD);
const OPTICS_PRIMER_INTERMEDIATE_MD = stripFrontmatter(_OPTICS_PRIMER_INTERMEDIATE_MD);
const ABERRATIONS_PRIMER_SIMPLE_MD = stripFrontmatter(_ABERRATIONS_PRIMER_SIMPLE_MD);
const ABERRATIONS_PRIMER_INTERMEDIATE_MD = stripFrontmatter(_ABERRATIONS_PRIMER_INTERMEDIATE_MD);

/* =====================================================================
 * §2  COMPONENT — State, effects, and orchestration logic
 * =====================================================================
 *
 *  Diagram rendering delegated to LensDiagramPanel.  This component
 *  handles orchestration, comparison mode, shared controls, and chrome.
 * ------------------------------------------------------------------- */

interface LensVisualizationProps {
  initialLensKey?: string;
  initialLensKeyB?: string;
}

export default function LensVisualization({ initialLensKey, initialLensKeyB }: LensVisualizationProps) {
  const navigate = useNavigate();
  const isComparePage = !!initialLensKey && !!initialLensKeyB;
  const isLensPage = !!initialLensKey && !initialLensKeyB;
  const viewerCatalogKeys = useMemo(() => {
    if (isComparePage) return COMPARISON_CATALOG_KEYS;
    /* A hand-typed hidden lens URL (e.g. a reference fixture, or exiting compare
       on a configuration variant) must still render, but the selector should not
       list unrelated hidden debug fixtures — append only the current key.
       Configuration-group variants are already comparison keys. */
    if (initialLensKey !== undefined && !CATALOG_KEYS.includes(initialLensKey)) {
      return COMPARISON_CATALOG_KEYS.includes(initialLensKey)
        ? COMPARISON_CATALOG_KEYS
        : [...COMPARISON_CATALOG_KEYS, initialLensKey];
    }
    return CATALOG_KEYS;
  }, [isComparePage, initialLensKey]);
  const [state, dispatch, isWide] = useLensState(viewerCatalogKeys, initialLensKey, initialLensKeyB);

  /* ── Destructure state slices for convenient access ── */
  const { lens, display, rays, sharedSliders, panels, overlays } = state;
  const {
    lensKeyA,
    lensKeyB,
    selectedConfigurationKey,
    teleconverterKeyA,
    teleconverterKeyB,
    sensorStackA,
    sensorStackB,
    comparing,
    scaleMode,
  } = lens;
  const { dark, highContrast, mobileView, desktopView } = display;
  const { showAbout, showAboutSite, showOpticsPrimer, showAberrationsPrimer } = overlays;

  /* Single-lens alternate prescriptions retain their canonical route and use cfg for identity. */
  const configurationOptions = useMemo(
    () => (comparing ? [] : opticalConfigurationOptionsForKey(lensKeyA)),
    [comparing, lensKeyA],
  );
  const diagramLensKey = configurationOptions.some((option) => option.key === selectedConfigurationKey)
    ? selectedConfigurationKey
    : lensKeyA;
  const switchOpticalConfiguration = useCallback(
    (key: string) => {
      if (!configurationOptions.some((option) => option.key === key)) return;
      /* Keep the mounted converter only if it also fits the prescription being switched to. */
      dispatch({
        type: SET_OPTICAL_CONFIGURATION,
        key,
        teleconverterKey: resolveTeleconverterKey(key, teleconverterKeyA),
      });
    },
    [configurationOptions, dispatch, teleconverterKeyA],
  );

  /* Detachable teleconverters mount on the prescription actually shown: the configured diagram lens in the
     single view (in comparison mode pane A's key already is the variant), and each pane's own lens when comparing.
     The mounted key is passed so a hidden test model opened from a URL stays listed and can be switched off. */
  const teleconverterOptions = useMemo(
    () => teleconverterOptionsForLens(diagramLensKey, teleconverterKeyA),
    [diagramLensKey, teleconverterKeyA],
  );
  const teleconverterOptionsB = useMemo(
    () => (comparing ? teleconverterOptionsForLens(lensKeyB, teleconverterKeyB) : []),
    [comparing, lensKeyB, teleconverterKeyB],
  );
  const activeTeleconverterKey = teleconverterOptions.some((option) => option.key === teleconverterKeyA)
    ? teleconverterKeyA
    : null;
  const activeTeleconverterKeyB = teleconverterOptionsB.some((option) => option.key === teleconverterKeyB)
    ? teleconverterKeyB
    : null;
  const switchTeleconverter = useCallback(
    (panel: "a" | "b", key: string | null) => {
      const options = panel === "b" ? teleconverterOptionsB : teleconverterOptions;
      if (key !== null && !options.some((option) => option.key === key)) return;
      dispatch({ type: SET_TELECONVERTER, panel, key });
    },
    [dispatch, teleconverterOptions, teleconverterOptionsB],
  );

  /* The camera behind each pane's system. A choice the system cannot take stays selected, shows the source
     prescription and says why. */
  const sensorStackStateA = useSensorStackState(diagramLensKey, activeTeleconverterKey, sensorStackA);
  const sensorStackStateB = useSensorStackState(comparing ? lensKeyB : null, activeTeleconverterKeyB, sensorStackB);
  const switchSensorStack = useCallback(
    (panel: "a" | "b", token: string | null) => dispatch({ type: SET_SENSOR_STACK, panel, token }),
    [dispatch],
  );

  /* ── Comparison mode orchestration ── */
  const {
    comparisonLenses,
    scaleRatios,
    focusPair,
    aperturePair,
    zoomPair,
    movementPair,
    handleHeaderHeight,
    maxHeaderHeight,
    flashPanel,
    handleSharedFocusChange,
    handleSharedStopdownChange,
    handleSharedShiftChange,
    handleSharedTiltChange,
    handleFocusPointerDown,
    handleAperturePointerDown,
    toggleCompare,
  } = useComparisonOrchestration({ state, dispatch, navigate, catalogKeys: COMPARISON_CATALOG_KEYS });

  const paneSliders = useComparisonPaneSliders(focusPair, aperturePair, zoomPair, movementPair, flashPanel);

  /* Exiting comparison carries the current pane A settings, even after the controls have stopped rendering. */
  const toggleCompareRef = useRef(toggleCompare);
  useLayoutEffect(() => {
    toggleCompareRef.current = toggleCompare;
  }, [toggleCompare]);
  const onToggleCompare = useCallback(() => toggleCompareRef.current(), []);

  /* ── Overlay management: primer level, escape key, open/close callbacks ── */
  const {
    primerLevel,
    togglePrimerLevel,
    aberrationsLevel,
    toggleAberrationsLevel,
    openAboutSite,
    openAboutAuthor,
    openOpticsPrimer,
    openAberrationsPrimer,
    closeAboutSite,
    closeAboutAuthor,
    closeOpticsPrimer,
    closeAberrationsPrimer,
  } = useOverlays({ showAbout, showAboutSite, showOpticsPrimer, showAberrationsPrimer, dispatch });

  /* ── Persist preferences to localStorage ── */
  usePreferences(state);

  /* ── Recently opened lenses, for the pickers and the homepage ── */
  const recentLensKeys = useRecentLenses(comparing ? [lensKeyA, lensKeyB] : [lensKeyA]);

  /* ── URL synchronization (lens selection, slider deep links, zoom init) ── */
  const { updateURLWithSliders } = useURLSync(
    state,
    dispatch,
    comparisonLenses as Parameters<typeof useURLSync>[2],
    isLensPage,
    isComparePage,
  );

  const markdown = useLensAnalysisMarkdown(lensKeyA);

  const desktopViewOptions = useMemo(() => {
    if (!ENABLE_ANALYSIS_VIEW) return [{ label: msg("viewer.view.diagram"), val: "diagram" }] as const;
    return [
      { label: msg("viewer.view.diagram"), val: "diagram" },
      { label: msg("viewer.view.both"), val: "both" },
      { label: msg("viewer.view.analysis"), val: "analysis" },
    ] as const;
  }, []);
  const defaultDesktopView = ENABLE_ANALYSIS_VIEW ? "both" : "diagram";
  const effectiveDesktopView = desktopViewOptions.some((o) => o.val === desktopView) ? desktopView : defaultDesktopView;
  const showDesktopToggle = isWide && !comparing && desktopViewOptions.length > 1;

  /* Theme selection: 2×2 matrix of dark/light × normal/high-contrast.
     dark===null means "auto" — resolved reactively via system media query. */
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)", { ssrDefault: true, clientOnly: true });
  const resolvedDark = resolveDarkPreference(dark, systemDark);
  const holiday = useActiveHoliday();
  const t = resolveActiveTheme(themeModeFromDarkPreference(dark), resolvedDark, highContrast, holiday);

  /* ── Catalog names map for TopBar, read from the files as authored so it ingests no lens ── */
  const catalogNames = useMemo(
    () => Object.fromEntries(viewerCatalogKeys.map((k) => [k, lensNameForKey(k)])),
    [viewerCatalogKeys],
  );

  /* ── Lens switching (single-lens mode resets sliders, comparison mode does not) ──
   * A compare-route switch carries shared MTF settings but rebuilds other query state.
   * What each pane still shows (its converter and camera) travels in the navigation itself: the debounced writer can
   * run before the router applies a navigation, which would then wipe the query it had written.
   * The writer only reruns when the view state it watches changes, which a switch on the other pane (or a swap of
   * identical converters) does not do, so it is scheduled explicitly for the rest of the view state.
   * A switch waits for the lens's prescription, since state must never name an unloaded lens. */
  const afterLensLoad = useAfterLensLoad();
  const switchLensA = useCallback(
    (key: string) =>
      afterLensLoad([key], () => {
        dispatch({ type: SET_LENS_A, key });
        if (isComparePage) {
          const params = buildLensViewQuery({ comparing: true, teleconverterKeyB, sensorStackB });
          void navigate(buildLensNavigationUrl(`/compare/${key}/${lensKeyB}`, window.location.search, params), {
            replace: true,
          });
          updateURLWithSliders();
        } else if (isLensPage && !state.lens.comparing) {
          void navigate(buildLensNavigationUrl(`/lens/${key}`, window.location.search), { replace: true });
        }
      }),
    [
      afterLensLoad,
      dispatch,
      isLensPage,
      isComparePage,
      lensKeyB,
      teleconverterKeyB,
      sensorStackB,
      state.lens.comparing,
      navigate,
      updateURLWithSliders,
    ],
  );

  const switchLensB = useCallback(
    (key: string) =>
      afterLensLoad([key], () => {
        dispatch({ type: SET_LENS_B, key });
        if (isComparePage) {
          const params = buildLensViewQuery({ comparing: true, teleconverterKeyA, sensorStackA });
          void navigate(buildLensNavigationUrl(`/compare/${lensKeyA}/${key}`, window.location.search, params), {
            replace: true,
          });
          updateURLWithSliders();
        }
      }),
    [afterLensLoad, dispatch, isComparePage, lensKeyA, teleconverterKeyA, sensorStackA, navigate, updateURLWithSliders],
  );

  const swapLenses = useCallback(() => {
    dispatch({ type: SWAP_LENSES });
    if (isComparePage) {
      const params = buildLensViewQuery({
        comparing: true,
        teleconverterKeyA: teleconverterKeyB,
        teleconverterKeyB: teleconverterKeyA,
        sensorStackA: sensorStackB,
        sensorStackB: sensorStackA,
      });
      void navigate(buildLensNavigationUrl(`/compare/${lensKeyB}/${lensKeyA}`, window.location.search, params), {
        replace: true,
      });
      updateURLWithSliders();
    }
  }, [
    dispatch,
    isComparePage,
    lensKeyA,
    lensKeyB,
    teleconverterKeyA,
    teleconverterKeyB,
    sensorStackA,
    sensorStackB,
    navigate,
    updateURLWithSliders,
  ]);

  /* ── Context value (replaces sharedProps prop drilling) ── */
  const ctxValue = useMemo(
    () => ({ state: { lens, display, rays, panels }, theme: t, isWide, updateURLWithSliders }),
    [lens, display, rays, panels, t, isWide, updateURLWithSliders],
  );

  /* =====================================================================
   * §3  RENDER HELPERS — pre-built JSX fragments
   * ===================================================================== */

  const showCompareBtn = true;

  /* ── Controls bar props (shared between comparison and mobile instances) ── */
  const finiteA = comparing
    ? !!comparisonLenses?.LA && isFiniteOnlyFocus(comparisonLenses.LA)
    : isFiniteOnlyFocus({ focusRange: loadedFocusRange(diagramLensKey) });
  const finiteB = comparing && !!comparisonLenses?.LB && isFiniteOnlyFocus(comparisonLenses.LB);
  const objectRaySource: "all" | "some" | undefined =
    finiteA && (!comparing || finiteB) ? "all" : finiteA || finiteB ? "some" : undefined;
  const controlsBarProps = useMemo(
    () => ({ ...rays, objectRaySource, theme: t, scaleMode, dispatch }),
    [rays, objectRaySource, t, scaleMode, dispatch],
  );
  const onMobileViewChange = useCallback(
    (mobileView: MobileView) => dispatch({ type: SET_MOBILE_VIEW, mobileView }),
    [dispatch],
  );
  const onDesktopViewChange = useCallback(
    (desktopView: DesktopView) => dispatch({ type: SET_DESKTOP_VIEW, desktopView }),
    [dispatch],
  );

  const comparisonSliderControls = useMemo(
    () =>
      focusPair && aperturePair
        ? {
            ...sharedSliders,
            focusPair,
            aperturePair,
            zoomPair,
            movementPair,
            onSharedFocusChange: handleSharedFocusChange,
            onSharedStopdownChange: handleSharedStopdownChange,
            onSharedShiftChange: handleSharedShiftChange,
            onSharedTiltChange: handleSharedTiltChange,
            onFocusPointerDown: handleFocusPointerDown,
            onAperturePointerDown: handleAperturePointerDown,
            onSliderPointerUp: updateURLWithSliders,
          }
        : null,
    [
      sharedSliders,
      focusPair,
      aperturePair,
      zoomPair,
      movementPair,
      handleSharedFocusChange,
      handleSharedStopdownChange,
      handleSharedShiftChange,
      handleSharedTiltChange,
      handleFocusPointerDown,
      handleAperturePointerDown,
      updateURLWithSliders,
    ],
  );

  /* =====================================================================
   * §4  JSX — Top bar, comparison chrome, diagram panels, overlays
   * ===================================================================== */
  return (
    <LensStateContext.Provider value={ctxValue}>
      <PanelStateContext.Provider value={state.panels}>
        <LensDispatchContext.Provider value={dispatch}>
          <div
            style={{
              background: t.bg,
              color: t.body,
              fontFamily: "'JetBrains Mono','SF Mono','Fira Code',monospace",
              minHeight: FULL_VIEW_HEIGHT,
              ...(isWide
                ? {
                    height: FULL_VIEW_HEIGHT,
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                  }
                : {}),
              transition: "background 0.3s,color 0.3s",
            }}
          >
            <div style={isWide ? { flex: "0 0 auto" } : undefined}>
              <ViewerChrome
                theme={t}
                isWide={isWide}
                comparing={comparing}
                lensKeyA={lensKeyA}
                lensKeyB={lensKeyB}
                showCompareBtn={showCompareBtn}
                onSwitchLensA={switchLensA}
                onSwitchLensB={switchLensB}
                onSwapLenses={swapLenses}
                onToggleCompare={onToggleCompare}
                onOpenAboutSite={openAboutSite}
                onOpenAboutAuthor={openAboutAuthor}
                onOpenOpticsPrimer={openOpticsPrimer}
                onOpenAberrationsPrimer={openAberrationsPrimer}
                catalogKeys={viewerCatalogKeys}
                catalogNames={catalogNames}
                recentLensKeys={recentLensKeys}
                configurationOptions={configurationOptions}
                activeConfigurationKey={diagramLensKey}
                onConfigurationChange={switchOpticalConfiguration}
                teleconverterOptions={teleconverterOptions}
                activeTeleconverterKey={activeTeleconverterKey}
                teleconverterOptionsB={teleconverterOptionsB}
                activeTeleconverterKeyB={activeTeleconverterKeyB}
                onTeleconverterChange={switchTeleconverter}
                sensorStackA={sensorStackStateA}
                sensorStackB={sensorStackStateB}
                onSensorStackChange={switchSensorStack}
                controlsBarProps={controlsBarProps}
                mobileView={mobileView}
                onMobileViewChange={onMobileViewChange}
                showDesktopToggle={showDesktopToggle}
                desktopViewOptions={desktopViewOptions}
                effectiveDesktopView={effectiveDesktopView}
                onDesktopViewChange={onDesktopViewChange}
              />
            </div>

            <div style={isWide ? { flex: "1 1 auto", minHeight: 0, overflow: "hidden" } : undefined}>
              <SliderStateContext.Provider value={state.sliders}>
                <PaneASliderContext.Provider value={paneSliders.a}>
                  <PaneBSliderContext.Provider value={paneSliders.b}>
                    <ComparisonSliderContext.Provider value={comparisonSliderControls}>
                      <ViewerContent
                        theme={t}
                        isWide={isWide}
                        comparing={comparing}
                        lensKeyA={lensKeyA}
                        lensKeyB={lensKeyB}
                        diagramLensKey={diagramLensKey}
                        teleconverterKey={activeTeleconverterKey}
                        sensorStack={sensorStackA}
                        comparisonLenses={comparisonLenses}
                        scaleRatios={scaleRatios}
                        maxHeaderHeight={maxHeaderHeight}
                        onHeaderHeight={handleHeaderHeight}
                        dispatch={dispatch}
                        showEffectiveFocalLength={panels.showEffectiveFocalLength}
                        showEffectiveAperture={panels.showEffectiveAperture}
                        effectiveDesktopView={effectiveDesktopView}
                        showDesktopToggle={showDesktopToggle}
                        mobileView={mobileView}
                        markdown={markdown}
                      />
                    </ComparisonSliderContext.Provider>
                  </PaneBSliderContext.Provider>
                </PaneASliderContext.Provider>
              </SliderStateContext.Provider>
            </div>

            <ViewerOverlays
              theme={t}
              isWide={isWide}
              showAbout={showAbout}
              showAboutSite={showAboutSite}
              showOpticsPrimer={showOpticsPrimer}
              showAberrationsPrimer={showAberrationsPrimer}
              primerLevel={primerLevel}
              aberrationsLevel={aberrationsLevel}
              onTogglePrimerLevel={togglePrimerLevel}
              onToggleAberrationsLevel={toggleAberrationsLevel}
              onOpenOpticsPrimer={openOpticsPrimer}
              onOpenAberrationsPrimer={openAberrationsPrimer}
              onOpenAboutSite={openAboutSite}
              onOpenAboutAuthor={openAboutAuthor}
              onCloseAboutSite={closeAboutSite}
              onCloseAboutAuthor={closeAboutAuthor}
              onCloseOpticsPrimer={closeOpticsPrimer}
              onCloseAberrationsPrimer={closeAberrationsPrimer}
              aboutSiteMarkdown={ABOUT_SITE_MD}
              aboutAuthorMarkdown={ABOUT_ME_MD}
              opticsPrimerSimpleMarkdown={OPTICS_PRIMER_SIMPLE_MD}
              opticsPrimerIntermediateMarkdown={OPTICS_PRIMER_INTERMEDIATE_MD}
              aberrationsPrimerSimpleMarkdown={ABERRATIONS_PRIMER_SIMPLE_MD}
              aberrationsPrimerIntermediateMarkdown={ABERRATIONS_PRIMER_INTERMEDIATE_MD}
            />
          </div>
        </LensDispatchContext.Provider>
      </PanelStateContext.Provider>
    </LensStateContext.Provider>
  );
}

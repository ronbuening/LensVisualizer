/**
 * useAnalysisSession — one lens's analysis inputs for the active tab.
 *
 * Holds the slider-drag snapshot, prepares the lens state, builds the analysis request and worker job source, and
 * decides which notices and guard apply. The single-lens drawer runs one session; the comparison workspace runs
 * one per lens so both columns hold and release together.
 */

import { useDeferredValue, useMemo, useState, useSyncExternalStore } from "react";
import usePreparedAnalysisState from "../../display/analysis/usePreparedAnalysisState.js";
import {
  analysisSectionAvailability,
  createAnalysisComputationContext,
  createAnalysisRequest,
  type AnalysisComputationContext,
  type AnalysisSectionId,
} from "../../../optics/analysis.js";
import { computeAnalysisFieldGeometryAtState } from "../../../optics/fieldGeometry.js";
import { traceRay } from "../../../optics/optics.js";
import { isFisheyeProjection, projectionValueAtZoom } from "../../../optics/projection.js";
import type { PerspectiveTraceContext } from "../../../optics/perspective.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { AnalysisTabId } from "../../../types/state.js";
import { analysisJobKey, analysisJobState, type AnalysisClient } from "../../hooks/analysisWorkerClient.js";
import type { AnalysisJobSource } from "../../hooks/useAnalysisJob.js";
import type { AnalysisTabRendererContext } from "./analysisTabRenderers.js";

/** What a panel knows about its lens at the current slider state; everything a session derives from. */
export interface AnalysisSessionInput {
  workerClient?: AnalysisClient | null;
  L: RuntimeLens;
  zPos: number[];
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  dynamicEFL: number;
  currentEPSD: number;
  currentPhysStopSD: number;
  /** Marked f-number of the aperture control, for analysis headers. */
  fNumber?: number;
  perspectiveTraceContext?: PerspectiveTraceContext | null;
}

/** A comparison pane's session input, published to the shared workspace while the pane itself is not drawn. */
export interface PaneAnalysisFeed extends AnalysisSessionInput {
  /** Lens-plus-converter identity of the pane that published the feed. */
  systemKey: string;
}

export type AnalysisGuardKind = "finite-focus" | "folded" | "movement";

export interface AnalysisSession {
  /** Renderer inputs for the snapshot in use; the theme and aberration disclosure are added by the caller. */
  renderer: Pick<AnalysisTabRendererContext, "L" | "zPos" | "preparedState" | "analysisContext" | "inputs">;
  jobSource: AnalysisJobSource | null;
  /** The tab shows an older slider state until the drag ends or the deferred pass lands. */
  held: boolean;
  busy: boolean;
  /** Projection and folded-path notes shown above the tab, in display order. */
  notices: string[];
  /** Why the tab cannot run for this lens at this state; the tab body is not rendered when set. */
  guard: { kind: AnalysisGuardKind; text: string } | null;
}

// MTF prepares its aperture and zoom sweeps locally before using its own worker.
const MAIN_THREAD_TABS = new Set<AnalysisTabId>(["mtf"]);
const unavailable = () => "unavailable" as const;
const noSubscription = () => () => {};

const FOLDED_OPTICS_UNSUPPORTED_TABS = new Set<AnalysisTabId>([
  "chromatic",
  "coma",
  "distortion",
  "vignetting",
  "fieldMap",
]);

const ANALYSIS_TAB_SECTIONS: Record<AnalysisTabId, readonly AnalysisSectionId[]> = {
  summary: ["summary"],
  aberrations: ["spherical-aberration", "field-curvature"],
  chromatic: ["chromatic"],
  coma: ["coma"],
  mtf: ["mtf"],
  bokeh: ["bokeh"],
  distortion: ["distortion"],
  breathing: ["breathing"],
  vignetting: ["vignetting"],
  pupils: ["pupils"],
  // The map draws these sections' own results; each measure applies its section's availability inside the tab.
  fieldMap: ["mtf", "field-curvature", "vignetting", "distortion", "chromatic"],
};

const FOLDED_PATH_NOTICE =
  "Folded mirror optical path detected. Ray drawing uses the generalized folded tracer; sequential paraxial diagnostics are guarded until mirror-safe analysis is enabled for each tab.";
const FOLDED_GUARD_TEXT =
  "This analysis tab is not available for folded mirror systems yet. Its current math assumes a front-to-rear refractive sequence, so the tab is hidden here instead of showing misleading pupil, field, or off-axis results.";
const MOVEMENT_GUARD_TEXT =
  "This analysis tab is not available while tilt or shift is active. Its centered-lens computation is suppressed until each section uses the fixed-sensor perspective trace context.";

/**
 * Derive one lens's analysis session for the active tab.
 * @param input - the panel's lens and slider-state values
 * @param activeTab - tab whose guards and worker routing apply
 * @param sliderInteracting - a slider is being dragged; main-thread tabs hold their last snapshot meanwhile
 * @returns renderer inputs, the worker job source, hold state, notices and the guard
 */
export default function useAnalysisSession(
  {
    workerClient,
    L: currentL,
    zPos: currentZPos,
    focusT,
    zoomT,
    aberrationT = 0,
    dynamicEFL,
    currentEPSD,
    currentPhysStopSD,
    fNumber,
    perspectiveTraceContext = null,
  }: AnalysisSessionInput,
  activeTab: AnalysisTabId,
  sliderInteracting: boolean,
): AnalysisSession {
  const workerStatus = useSyncExternalStore(
    workerClient?.subscribe ?? noSubscription,
    workerClient?.getStatus ?? unavailable,
    unavailable,
  );
  const client = workerStatus !== "unavailable" && !MAIN_THREAD_TABS.has(activeTab) ? workerClient : null;
  // Returning to the same lens before a deferred render finishes is a new selection too.
  const lensSelection = useMemo(() => ({ L: currentL }), [currentL]);
  const currentAnalysisSnapshot = useMemo(
    () => ({
      lensSelection,
      zPos: currentZPos,
      perspectiveTraceContext,
      inputs: { focusT, zoomT, aberrationT, currentEPSD, currentPhysStopSD, dynamicEFL, fNumber },
    }),
    [
      lensSelection,
      currentZPos,
      focusT,
      zoomT,
      aberrationT,
      currentEPSD,
      currentPhysStopSD,
      dynamicEFL,
      fNumber,
      perspectiveTraceContext,
    ],
  );
  // A deferred analysis pass can still block the next slider tick once it starts.
  const [heldSnapshot, setHeldSnapshot] = useState(currentAnalysisSnapshot);
  const releasedSnapshot =
    sliderInteracting && heldSnapshot.lensSelection === lensSelection ? heldSnapshot : currentAnalysisSnapshot;
  if (releasedSnapshot !== heldSnapshot) setHeldSnapshot(releasedSnapshot);

  const deferredSnapshot = useDeferredValue(client ? null : releasedSnapshot);
  // An in-place converter or configuration switch needs its own controls and pose immediately.
  const analysisSnapshot = client
    ? currentAnalysisSnapshot
    : deferredSnapshot?.lensSelection === lensSelection
      ? deferredSnapshot
      : releasedSnapshot;
  const held = !client && (sliderInteracting || analysisSnapshot !== currentAnalysisSnapshot);
  const busy = held || Boolean(client && workerStatus === "pending");
  const {
    lensSelection: { L },
    zPos,
    perspectiveTraceContext: snapshotPerspectiveContext,
    inputs: analysisInputs,
  } = analysisSnapshot;
  const preparedState = usePreparedAnalysisState({
    L,
    focusT: analysisInputs.focusT,
    zoomT: analysisInputs.zoomT,
    aberrationT: analysisInputs.aberrationT,
  });
  const fieldGeometry = useMemo(
    () =>
      client
        ? null
        : computeAnalysisFieldGeometryAtState(
            analysisInputs.focusT,
            analysisInputs.zoomT,
            L,
            analysisInputs.aberrationT,
          ),
    [L, client, analysisInputs.focusT, analysisInputs.zoomT, analysisInputs.aberrationT],
  );
  const analysisRequest = useMemo(
    () =>
      createAnalysisRequest({
        preparedState,
        dynamicEFL: analysisInputs.dynamicEFL,
        currentEPSD: analysisInputs.currentEPSD,
        currentPhysStopSD: analysisInputs.currentPhysStopSD,
        fieldGeometry,
        analysisQuality: "settled",
        perspectiveTraceContext: snapshotPerspectiveContext,
      }),
    [preparedState, analysisInputs, fieldGeometry, snapshotPerspectiveContext],
  );
  const jobSource = useMemo(() => {
    if (!client) return null;
    const state = analysisJobState(analysisInputs, snapshotPerspectiveContext);
    return { client, lensSelection, state, request: analysisRequest, key: analysisJobKey(state) };
  }, [client, lensSelection, analysisInputs, snapshotPerspectiveContext, analysisRequest]);
  const analysisContext = useMemo<AnalysisComputationContext | undefined>(
    () => (client ? undefined : createAnalysisComputationContext(analysisRequest)),
    [client, analysisRequest],
  );
  const renderer = useMemo(
    () => ({ L, zPos, preparedState, analysisContext, inputs: { ...analysisInputs, fieldGeometry } }),
    [L, zPos, preparedState, analysisContext, analysisInputs, fieldGeometry],
  );

  const projection = L.projection ?? { kind: "rectilinear" };
  const fisheyeProjectionText = (() => {
    if (!isFisheyeProjection(projection)) return null;
    const fullFieldDeg = projectionValueAtZoom(projection.fullFieldDeg, analysisInputs.zoomT);
    const imageCircleMm = projectionValueAtZoom(projection.imageCircleMm, analysisInputs.zoomT);
    return `Circular fisheye projection (${projection.kind === "fisheye-equisolid" ? "equisolid" : "equidistant"}): ${fullFieldDeg?.toFixed(0) ?? "unknown"}° field${
      imageCircleMm ? ` over a ${imageCircleMm.toFixed(1)} mm image circle` : ""
    }. Projection-aware tabs use vector field launch beyond the slope-safe cone; scalar-only sections stay within their validated tracing range.`;
  })();
  const foldedTraceDiagnostics = useMemo(() => {
    const env = (import.meta as { env?: { DEV?: boolean } }).env;
    if (!env?.DEV || !L.isFoldedOptics || !Array.isArray(L.S) || zPos.length < L.N) return null;

    try {
      return traceRay(
        0,
        0,
        zPos,
        analysisInputs.focusT,
        analysisInputs.zoomT,
        analysisInputs.currentPhysStopSD,
        true,
        L,
      ).diagnostics;
    } catch {
      return null;
    }
  }, [L, zPos, analysisInputs.focusT, analysisInputs.zoomT, analysisInputs.currentPhysStopSD]);
  const foldedTraceDiagnosticsText = foldedTraceDiagnostics
    ? `Trace diagnostics: ${foldedTraceDiagnostics.expectedPathMode} path, hits ${
        foldedTraceDiagnostics.hitSurfaceLabels.length > 0
          ? foldedTraceDiagnostics.hitSurfaceLabels.join(" -> ")
          : "none"
      }, image plane ${foldedTraceDiagnostics.reachedImagePlane ? "reached" : "not reached"}, final n=${foldedTraceDiagnostics.finalMedium.toFixed(3)}${
        foldedTraceDiagnostics.clipEvents.length > 0
          ? `, clips ${foldedTraceDiagnostics.clipEvents.map((event) => event.reason).join(", ")}`
          : ""
      }.`
    : null;
  const notices = [
    fisheyeProjectionText,
    L.isFoldedOptics ? FOLDED_PATH_NOTICE : null,
    foldedTraceDiagnosticsText,
  ].filter((text): text is string => text !== null);

  // A tab that reads several sections stays open while any of them can run.
  const finiteFocusSections = ANALYSIS_TAB_SECTIONS[activeTab].map((section) =>
    analysisSectionAvailability(section, null, L),
  );
  const finiteFocusReason = finiteFocusSections.every((section) => !section.available)
    ? finiteFocusSections[0]?.reason
    : null;
  const movementUnavailableSections = ANALYSIS_TAB_SECTIONS[activeTab].filter(
    (section) => !analysisSectionAvailability(section, snapshotPerspectiveContext).available,
  );
  const movementUnsupported =
    analysisRequest.pose?.active && movementUnavailableSections.length === ANALYSIS_TAB_SECTIONS[activeTab].length;
  const guard: AnalysisSession["guard"] = finiteFocusReason
    ? { kind: "finite-focus", text: finiteFocusReason }
    : L.isFoldedOptics && FOLDED_OPTICS_UNSUPPORTED_TABS.has(activeTab)
      ? { kind: "folded", text: FOLDED_GUARD_TEXT }
      : movementUnsupported
        ? { kind: "movement", text: MOVEMENT_GUARD_TEXT }
        : null;

  return { renderer, jobSource, held, busy, notices, guard };
}

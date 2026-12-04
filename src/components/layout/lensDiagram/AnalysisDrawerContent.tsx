import { useDeferredValue, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { ANALYSIS_TAB_RENDERERS } from "./analysisTabRenderers.js";
import usePreparedAnalysisState from "../../display/analysis/usePreparedAnalysisState.js";
import {
  analysisSectionAvailability,
  createAnalysisComputationContext,
  createAnalysisRequest,
} from "../../../optics/analysis.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import { computeAnalysisFieldGeometryAtState } from "../../../optics/fieldGeometry.js";
import { traceRay } from "../../../optics/optics.js";
import { isFisheyeProjection, projectionValueAtZoom } from "../../../optics/projection.js";
import type { AnalysisTabId } from "../../../types/state.js";
import type { PerspectiveTraceContext } from "../../../optics/perspective.js";
import type { AnalysisSectionId } from "../../../optics/analysis.js";
import { analysisJobKey, analysisJobState, type AnalysisClient } from "../../hooks/analysisWorkerClient.js";
import { AnalysisJobContext } from "../../hooks/useAnalysisJob.js";

interface AnalysisDrawerContentProps {
  workerClient?: AnalysisClient | null;
  activeTab: AnalysisTabId;
  L: RuntimeLens;
  t: Theme;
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
  sliderInteracting?: boolean;
  aberrationsExpanded: boolean;
  onAberrationsExpandedChange: (expanded: boolean) => void;
}

// MTF prepares its aperture and zoom sweeps locally before using its own worker.
const MAIN_THREAD_TABS = new Set<AnalysisTabId>(["mtf"]);
const unavailable = () => "unavailable" as const;
const noSubscription = () => () => {};

const FOLDED_OPTICS_UNSUPPORTED_TABS = new Set<AnalysisTabId>(["chromatic", "coma", "distortion", "vignetting"]);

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
};

export default function AnalysisDrawerContent({
  activeTab,
  workerClient,
  L: currentL,
  t,
  zPos: currentZPos,
  focusT,
  zoomT,
  aberrationT = 0,
  dynamicEFL,
  currentEPSD,
  currentPhysStopSD,
  fNumber,
  perspectiveTraceContext = null,
  sliderInteracting = false,
  aberrationsExpanded,
  onAberrationsExpandedChange,
}: AnalysisDrawerContentProps) {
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
  const analysisBusy = held || Boolean(client && workerStatus === "pending");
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
  const analysisContext = useMemo(
    () => (client ? undefined : createAnalysisComputationContext(analysisRequest)),
    [client, analysisRequest],
  );
  const projection = L.projection ?? { kind: "rectilinear" };
  const noticeStyle = {
    margin: "0 0 12px",
    padding: "8px 10px",
    border: `1px solid ${t.panelDivider}`,
    borderRadius: 6,
    color: t.desc,
    background: t.panelBg,
    fontSize: 10,
    lineHeight: 1.5,
  };
  const fisheyeProjectionText = (() => {
    if (!isFisheyeProjection(projection)) return null;
    const fullFieldDeg = projectionValueAtZoom(projection.fullFieldDeg, analysisInputs.zoomT);
    const imageCircleMm = projectionValueAtZoom(projection.imageCircleMm, analysisInputs.zoomT);
    return `Circular fisheye projection (${projection.kind === "fisheye-equisolid" ? "equisolid" : "equidistant"}): ${fullFieldDeg?.toFixed(0) ?? "unknown"}° field${
      imageCircleMm ? ` over a ${imageCircleMm.toFixed(1)} mm image circle` : ""
    }. Projection-aware tabs use vector field launch beyond the slope-safe cone; scalar-only sections stay within their validated tracing range.`;
  })();
  const foldedOpticsText = L.isFoldedOptics
    ? "Folded mirror optical path detected. Ray drawing uses the generalized folded tracer; sequential paraxial diagnostics are guarded until mirror-safe analysis is enabled for each tab."
    : null;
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
  const foldedUnsupported = L.isFoldedOptics && FOLDED_OPTICS_UNSUPPORTED_TABS.has(activeTab);
  const foldedUnsupportedContent = (
    <div style={noticeStyle}>
      This analysis tab is not available for folded mirror systems yet. Its current math assumes a front-to-rear
      refractive sequence, so the tab is hidden here instead of showing misleading pupil, field, or off-axis results.
    </div>
  );
  const finiteFocusReason = ANALYSIS_TAB_SECTIONS[activeTab]
    .map((section) => analysisSectionAvailability(section, null, L))
    .find((section) => !section.available)?.reason;
  const movementUnavailableSections = ANALYSIS_TAB_SECTIONS[activeTab].filter(
    (section) => !analysisSectionAvailability(section, snapshotPerspectiveContext).available,
  );
  const movementUnsupported =
    analysisRequest.pose?.active && movementUnavailableSections.length === ANALYSIS_TAB_SECTIONS[activeTab].length;
  const movementUnsupportedContent = (
    <div style={noticeStyle}>
      This analysis tab is not available while tilt or shift is active. Its centered-lens computation is suppressed
      until each section uses the fixed-sensor perspective trace context.
    </div>
  );
  const withAnalysisNotices = (content: ReactNode) => (
    <>
      {fisheyeProjectionText && <div style={noticeStyle}>{fisheyeProjectionText}</div>}
      {foldedOpticsText && <div style={noticeStyle}>{foldedOpticsText}</div>}
      {foldedTraceDiagnosticsText && <div style={noticeStyle}>{foldedTraceDiagnosticsText}</div>}
      <div aria-busy={analysisBusy} style={{ position: "relative" }}>
        {/* Laid over the tab, not above it: a notice in the flow would shift every chart at drag start and end. */}
        {held && (
          <div
            style={{
              ...noticeStyle,
              position: "absolute",
              top: 0,
              right: 0,
              zIndex: 1,
              margin: 0,
              padding: "3px 8px",
              pointerEvents: "none",
            }}
          >
            Updates when the slider stops.
          </div>
        )}
        <div style={{ opacity: held ? 0.65 : 1 }}>
          <AnalysisJobContext value={jobSource}>{content}</AnalysisJobContext>
        </div>
      </div>
    </>
  );

  return withAnalysisNotices(
    finiteFocusReason ? (
      <div style={noticeStyle}>{finiteFocusReason}</div>
    ) : foldedUnsupported ? (
      foldedUnsupportedContent
    ) : movementUnsupported ? (
      movementUnsupportedContent
    ) : (
      ANALYSIS_TAB_RENDERERS[activeTab]({
        L,
        t,
        zPos,
        preparedState,
        analysisContext,
        inputs: { ...analysisInputs, fieldGeometry },
        aberrationsExpanded,
        onAberrationsExpandedChange,
      })
    ),
  );
}

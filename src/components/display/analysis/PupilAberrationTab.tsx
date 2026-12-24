/**
 * PupilAberrationTab — Analysis drawer tab content showing how the entrance
 * pupil (EP) and exit pupil (XP) z-positions shift with field angle.
 *
 * Clear stops share the per-angle chief-ray solve between the two profiles.
 * Obstructed exit pupils use their own annulus reference pair.
 * The memoized result reacts to changes in focusT, zoomT, or aberrationT.
 */

import { useMemo } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { createAnalysisRequest } from "../../../optics/analysis.js";
import { isFiniteOnlyFocus, stopInnerBlockedSemiDiameter } from "../../../optics/optics.js";
import PupilAberrationChart from "./PupilAberrationChart.js";
import { AnalysisPending, AnalysisMetricRow } from "./analysisUi.js";
import usePreparedAnalysisState from "./usePreparedAnalysisState.js";
import type { PreparedOpticalState } from "../../../optics/types.js";
import type { AnalysisComputationContext, AnalysisRequest } from "../../../optics/analysis.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import type { FieldGeometryState } from "../../../optics/fieldGeometry.js";
import PerspectivePupilView from "./perspective/PerspectivePupilView.js";
import { exitPupilCoverageNote } from "./pupilCoverageNote.js";
import { msg } from "../../../i18n/viewerMsg.js";

interface PupilAberrationTabProps {
  L: RuntimeLens;
  t: Theme;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  fieldGeometry?: FieldGeometryState | null;
  preparedState?: PreparedOpticalState | null;
  analysisContext?: AnalysisComputationContext;
}

export default function PupilAberrationTab({
  L,
  t,
  focusT,
  zoomT,
  aberrationT = 0,
  fieldGeometry,
  preparedState: preparedStateProp,
  analysisContext,
}: PupilAberrationTabProps) {
  const preparedState = usePreparedAnalysisState({ L, focusT, zoomT, aberrationT, preparedState: preparedStateProp });
  const perspectiveRequest = useTabAnalysisRequest(analysisContext);
  if (perspectiveRequest?.pose?.active) {
    return <MovedPupilContent request={perspectiveRequest} t={t} />;
  }
  return (
    <CenteredPupilContent
      L={L}
      t={t}
      preparedState={preparedState}
      fieldGeometry={fieldGeometry}
      analysisContext={analysisContext}
    />
  );
}

function MovedPupilContent({ request, t }: { request: AnalysisRequest; t: Theme }) {
  const { data: analysis } = useAnalysisJob("computePerspectivePupilAnalysis", request);
  if (analysis === undefined) return <AnalysisPending t={t} />;
  return <PerspectivePupilView analysis={analysis} t={t} />;
}

interface CenteredPupilContentProps {
  L: RuntimeLens;
  t: Theme;
  fieldGeometry?: FieldGeometryState | null;
  preparedState: PreparedOpticalState;
  analysisContext?: AnalysisComputationContext;
}

function CenteredPupilContent({ L, t, fieldGeometry, preparedState, analysisContext }: CenteredPupilContentProps) {
  const sharedRequest = useTabAnalysisRequest(analysisContext);
  const request = useMemo(
    () =>
      sharedRequest ??
      createAnalysisRequest({
        preparedState,
        dynamicEFL: 0,
        currentEPSD: 0,
        currentPhysStopSD: 0,
        fieldGeometry,
      }),
    [sharedRequest, preparedState, fieldGeometry],
  );
  const { data: profiles } = useAnalysisJob("computeBothPupilAberrationProfiles", request);
  if (!profiles) return <AnalysisPending t={t} />;

  const { maxAbsXpShiftMm } = profiles;
  const telecentricXP = maxAbsXpShiftMm !== null && !isFinite(profiles.xp.paraxialXpZRelLastSurf);
  if (isFiniteOnlyFocus(request.preparedGeometry.lens)) {
    return (
      <div style={{ display: "grid", gap: 6, padding: "8px 0" }}>
        <AnalysisMetricRow
          label={msg("vignetting.pupils.paraxialEp")}
          value={`${profiles.ep.paraxialEpZRelStop.toFixed(1)} mm`}
          note={msg("vignetting.pupils.fromStop")}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("vignetting.pupils.paraxialXp")}
          value={
            telecentricXP ? msg("vignetting.pupils.telecentric") : `${profiles.xp.paraxialXpZRelLastSurf.toFixed(1)} mm`
          }
          note={msg("vignetting.pupils.fromLastSurface")}
          t={t}
        />
        <span style={{ color: t.muted, fontSize: 10 }}>{msg("vignetting.pupils.needCollimated")}</span>
      </div>
    );
  }

  if (profiles.ep.samples.length < 2) {
    return (
      <div style={{ color: t.muted, fontSize: 10, padding: "8px 0", transition: "color 0.3s" }}>
        {msg("vignetting.pupils.unusable")}
      </div>
    );
  }

  const obstructedStop = stopInnerBlockedSemiDiameter(L) > 0;
  const coverageNote = obstructedStop ? exitPupilCoverageNote(profiles.xp.samples) : null;
  return (
    <div>
      <div style={{ marginBottom: 8 }}>
        <span style={{ fontSize: 10.5, color: t.muted, transition: "color 0.3s" }}>
          {msg("vignetting.pupils.title")}
        </span>
      </div>
      <PupilAberrationChart profiles={profiles} obstructedStop={obstructedStop} t={t} />
      {coverageNote && <div style={{ marginTop: 6, color: t.muted, fontSize: 10 }}>{coverageNote}</div>}
      <div
        style={{
          display: "flex",
          gap: 14,
          flexWrap: "wrap",
          fontSize: 9.5,
          marginTop: 10,
        }}
      >
        <AnalysisMetricRow
          label={msg("vignetting.pupils.maxEp")}
          value={`${profiles.maxAbsEpShiftMm.toFixed(3)} mm`}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("vignetting.pupils.maxXp")}
          value={
            telecentricXP
              ? msg("vignetting.pupils.telecentric")
              : maxAbsXpShiftMm === null
                ? "—"
                : `${maxAbsXpShiftMm.toFixed(3)} mm`
          }
          t={t}
        />
        <AnalysisMetricRow label={msg("vignetting.field")} value={`${profiles.halfFieldDeg.toFixed(1)}°`} t={t} />
        <AnalysisMetricRow
          label={msg("vignetting.pupils.epZ")}
          value={`${profiles.ep.paraxialEpZRelStop.toFixed(1)} mm`}
          note={msg("vignetting.pupils.fromStopShort")}
          t={t}
        />
      </div>
    </div>
  );
}

/**
 * AberrationsPanel — Analysis drawer tab content displaying computed aberration
 * metrics for the current lens state.
 *
 * Shows best-focus spherical-aberration spread plus separate field-curvature
 * and astigmatism sections, each on its own scale.
 */

import { useEffect, useState } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { AnalysisPending } from "./analysisUi.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import type { PreparedOpticalState } from "../../../optics/types.js";
import { analysisSectionAvailability, type AnalysisComputationContext } from "../../../optics/analysis.js";
import { annularStopZone, wideOpenStopAtZoom } from "../../../optics/optics.js";
import type { FieldGeometryState } from "../../../optics/fieldGeometry.js";
import AstigmatismSection from "./aberrations/AstigmatismSection.js";
import FieldCurvatureSection from "./aberrations/FieldCurvatureSection.js";
import SphericalAberrationSection from "./aberrations/SphericalAberrationSection.js";
import useSphericalAberrationData from "./aberrations/useSphericalAberrationData.js";
import useFieldCurvatureData from "./aberrations/useFieldCurvatureData.js";
import PerspectiveFieldCurves from "./perspective/PerspectiveFieldCurves.js";

interface AberrationsPanelProps {
  L: RuntimeLens;
  t: Theme;
  zPos: number[];
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  currentEPSD: number;
  currentPhysStopSD: number;
  fieldGeometry?: FieldGeometryState | null;
  preparedState?: PreparedOpticalState | null;
  analysisContext?: AnalysisComputationContext;
  expanded: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}

export default function AberrationsPanel({
  L,
  t,
  zPos,
  focusT,
  zoomT,
  aberrationT = 0,
  currentEPSD,
  currentPhysStopSD,
  fieldGeometry,
  preparedState,
  analysisContext,
  expanded,
  onExpandedChange,
}: AberrationsPanelProps) {
  const { saResult, saProfile, saBlurCharacter } = useSphericalAberrationData({
    L,
    zPos,
    focusT,
    zoomT,
    aberrationT,
    currentEPSD,
    currentPhysStopSD,
    preparedState,
    analysisContext,
  });
  const perspectiveRequest = useTabAnalysisRequest(analysisContext);
  const fieldAvailability = analysisSectionAvailability(
    "field-curvature",
    perspectiveRequest?.perspectiveTraceContext,
    L,
  );
  const movedRequest = perspectiveRequest?.pose?.active ? perspectiveRequest : undefined;
  const perspectiveFieldRequest = fieldAvailability.available ? movedRequest : undefined;
  const { data: perspectiveFieldResult } = useAnalysisJob(
    "computePerspectiveFieldAberrations",
    perspectiveFieldRequest,
  );

  const [saChartExpanded, setSaChartExpanded] = useState(expanded);
  const [fieldCurvatureExpanded, setFieldCurvatureExpanded] = useState(true);
  const [astigmatismExpanded, setAstigmatismExpanded] = useState(true);

  useEffect(() => {
    setSaChartExpanded(expanded);
  }, [expanded]);

  return (
    <div style={{ padding: "8px 0" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: 9.5 }}>
        {movedRequest ? (
          <div
            style={{
              padding: "7px 9px",
              border: `1px solid ${t.panelDivider}`,
              borderRadius: 5,
              background: t.panelBg,
              display: "grid",
              gap: 4,
            }}
          >
            <span style={{ color: t.label, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em" }}>
              Intrinsic Lens-Axis Spherical Aberration (Classical)
            </span>
            <span style={{ color: t.muted, fontSize: 8.5, lineHeight: 1.4 }}>
              {"This established SA result stays in the lens frame and describes the lens itself." +
                (perspectiveFieldRequest
                  ? " The fixed-sensor field result below is recomputed for the active tilt/shift pose."
                  : "")}
            </span>
          </div>
        ) : null}
        {saResult === undefined || saProfile === undefined || saBlurCharacter === undefined ? (
          <AnalysisPending t={t} />
        ) : (
          <SphericalAberrationSection
            result={saResult}
            profile={saProfile}
            blurCharacter={saBlurCharacter}
            expanded={saChartExpanded}
            onToggle={() => {
              const next = !saChartExpanded;
              setSaChartExpanded(next);
              onExpandedChange?.(next);
            }}
            theme={t}
          />
        )}

        {perspectiveFieldRequest ? (
          perspectiveFieldResult === undefined ? (
            <AnalysisPending t={t} />
          ) : perspectiveFieldResult ? (
            <PerspectiveFieldCurves result={perspectiveFieldResult} t={t} />
          ) : (
            <div style={{ color: t.muted, fontSize: 10 }}>Movement-aware field analysis is unavailable.</div>
          )
        ) : !fieldAvailability.available ? (
          <div
            style={{
              padding: "8px 10px",
              border: `1px solid ${t.panelDivider}`,
              borderRadius: 6,
              color: t.desc,
              background: t.panelBg,
              lineHeight: 1.5,
            }}
          >
            {fieldAvailability.reason}
          </div>
        ) : (
          <CenteredFieldSections
            L={L}
            t={t}
            zPos={zPos}
            focusT={focusT}
            zoomT={zoomT}
            aberrationT={aberrationT}
            currentEPSD={currentEPSD}
            currentPhysStopSD={currentPhysStopSD}
            fieldGeometry={fieldGeometry}
            preparedState={preparedState}
            analysisContext={analysisContext}
            fieldCurvatureExpanded={fieldCurvatureExpanded}
            onFieldCurvatureToggle={() => setFieldCurvatureExpanded((value) => !value)}
            astigmatismExpanded={astigmatismExpanded}
            onAstigmatismToggle={() => setAstigmatismExpanded((value) => !value)}
          />
        )}
      </div>
    </div>
  );
}

interface CenteredFieldSectionsProps extends Pick<
  AberrationsPanelProps,
  | "L"
  | "t"
  | "zPos"
  | "focusT"
  | "zoomT"
  | "aberrationT"
  | "currentEPSD"
  | "currentPhysStopSD"
  | "fieldGeometry"
  | "preparedState"
  | "analysisContext"
> {
  fieldCurvatureExpanded: boolean;
  onFieldCurvatureToggle: () => void;
  astigmatismExpanded: boolean;
  onAstigmatismToggle: () => void;
}

function CenteredFieldSections({
  L,
  t,
  zPos,
  focusT,
  zoomT,
  aberrationT,
  currentEPSD,
  currentPhysStopSD,
  fieldGeometry,
  preparedState,
  analysisContext,
  fieldCurvatureExpanded,
  onFieldCurvatureToggle,
  astigmatismExpanded,
  onAstigmatismToggle,
}: CenteredFieldSectionsProps) {
  const bundle = useFieldCurvatureData({
    L,
    zPos,
    focusT,
    zoomT,
    aberrationT,
    currentEPSD,
    currentPhysStopSD,
    fieldGeometry,
    preparedState,
    analysisContext,
  });
  if (!bundle) return <AnalysisPending t={t} />;
  const result = bundle.chromaticFieldCurvature ?? bundle.fieldCurvature;
  const annulusZoneUnavailable =
    !result && L.isFoldedOptics && annularStopZone(L, wideOpenStopAtZoom(zoomT, L)) !== null;
  return (
    <>
      <FieldCurvatureSection
        result={result}
        annulusZoneUnavailable={annulusZoneUnavailable}
        expanded={fieldCurvatureExpanded}
        onToggle={onFieldCurvatureToggle}
        theme={t}
      />
      <AstigmatismSection
        result={result}
        annulusZoneUnavailable={annulusZoneUnavailable}
        expanded={astigmatismExpanded}
        onToggle={onAstigmatismToggle}
        theme={t}
      />
    </>
  );
}

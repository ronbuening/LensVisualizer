/**
 * ComaTab — Analysis drawer tab content for coma aberration analysis.
 *
 * Shows a 2×2 coma point-cloud preview across the field, plus detailed
 * meridional and sagittal coma fan plots with numeric readouts.
 */

import { createContext, useContext, useState } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { AnalysisPending } from "./analysisUi.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import { isInfinityFocus } from "../../../optics/optics.js";
import type { PreparedOpticalState } from "../../../optics/types.js";
import type { AnalysisComputationContext } from "../../../optics/analysis.js";
import type { FieldGeometryState } from "../../../optics/fieldGeometry.js";
import ComaPreviewSection from "./aberrations/ComaPreviewSection.js";
import MeridionalComaSection from "./aberrations/MeridionalComaSection.js";
import SagittalComaSection from "./aberrations/SagittalComaSection.js";
import useComaData from "./aberrations/useComaData.js";
import PerspectiveComaAnalysis from "./perspective/PerspectiveComaAnalysis.js";
import { msg } from "../../../i18n/viewerMsg.js";
import { sentences } from "../../../i18n/lists.js";

export type ComaDetailFieldSelection = "default" | 0.25 | 0.5 | 0.75 | 1;
export type ComaSectionId = "preview" | "meridional" | "sagittal";

/** The tab's settings when something above it owns them: comparison applies one choice to both lenses. */
export interface ComaSharedState {
  detailField: ComaDetailFieldSelection;
  sections: Record<ComaSectionId, boolean>;
  setSection: (id: ComaSectionId, expanded: boolean) => void;
}

export const ComaSharedStateContext = createContext<ComaSharedState | null>(null);

const COMA_DETAIL_FIELD_OPTIONS: Array<{ value: ComaDetailFieldSelection; label: string }> = [
  { value: "default", label: msg("coma.detailDefault") },
  { value: 0.25, label: "25%" },
  { value: 0.5, label: "50%" },
  { value: 0.75, label: "75%" },
  { value: 1, label: "100%" },
];

interface ComaTabProps {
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
}

export default function ComaTab(props: ComaTabProps) {
  const { analysisContext, t } = props;
  const perspectiveRequest = useTabAnalysisRequest(analysisContext);
  const { data: perspectiveResult } = useAnalysisJob(
    "computePerspectiveFieldAberrations",
    perspectiveRequest?.pose?.active ? perspectiveRequest : undefined,
  );

  if (perspectiveRequest?.pose?.active) {
    if (perspectiveResult === undefined) return <AnalysisPending t={t} />;
    return (
      <div style={{ padding: "8px 0" }}>
        {perspectiveResult ? (
          <PerspectiveComaAnalysis result={perspectiveResult} t={t} />
        ) : (
          <div style={{ color: t.muted, fontSize: 10 }}>{msg("coma.unavailable")}</div>
        )}
      </div>
    );
  }

  return <CenteredComaTab {...props} />;
}

function CenteredComaTab({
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
}: ComaTabProps) {
  const shared = useContext(ComaSharedStateContext);
  const [ownDetailField, setOwnDetailField] = useState<ComaDetailFieldSelection>("default");
  const [ownSections, setOwnSections] = useState<Record<ComaSectionId, boolean>>({
    preview: true,
    meridional: true,
    sagittal: true,
  });
  const detailFieldSelection = shared ? shared.detailField : ownDetailField;
  const sections = shared ? shared.sections : ownSections;
  const toggleSection = (id: ComaSectionId) =>
    shared ? shared.setSection(id, !sections[id]) : setOwnSections((open) => ({ ...open, [id]: !open[id] }));
  const detailFieldFraction = detailFieldSelection === "default" ? undefined : detailFieldSelection;
  const analysis = useComaData({
    L,
    zPos,
    focusT,
    zoomT,
    aberrationT,
    currentEPSD,
    currentPhysStopSD,
    detailFieldFraction,
    fieldGeometry,
    preparedState,
    analysisContext,
  });

  if (!analysis) return <AnalysisPending t={t} />;
  const {
    meridionalComa: comaResult,
    sagittalComa: sagittalComaResult,
    pointCloudPreview: comaPreviewResult,
  } = analysis;
  const annularPreview = comaPreviewResult?.fields.some(({ reference }) => reference === "annulus-pair") ?? false;
  const annularMeridional = comaResult ? comaResult.reference === "annulus-pair" : annularPreview;
  const annularSagittal = sagittalComaResult ? sagittalComaResult.reference === "annulus-pair" : annularPreview;
  const annular = annularPreview || annularMeridional || annularSagittal;
  const defaultFieldLabel = `${Math.round(L.offAxisFieldFrac * 100)}%`;

  return (
    <div style={{ padding: "8px 0" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: 9.5 }}>
        {shared ? null : (
          <ComaDetailFieldControl
            value={detailFieldSelection}
            onChange={setOwnDetailField}
            defaultLabel={defaultFieldLabel}
            t={t}
          />
        )}

        {L.isFoldedOptics || annular ? (
          <div style={{ color: t.muted, lineHeight: 1.5 }}>
            {sentences([
              annular && msg("coma.noteAnnulus"),
              L.isFoldedOptics && msg("coma.noteOffPath"),
              L.isFoldedOptics && annular && msg("coma.noteBlocker"),
              L.isFoldedOptics && !isInfinityFocus(L, focusT) && msg("coma.noteInfinity"),
            ])}
          </div>
        ) : null}

        <ComaPreviewSection
          annular={annularPreview}
          encircledEnergy={!L.isFoldedOptics && !annularPreview}
          result={comaPreviewResult}
          expanded={sections.preview}
          onToggle={() => toggleSection("preview")}
          theme={t}
        />

        <MeridionalComaSection
          annular={annularMeridional}
          folded={L.isFoldedOptics}
          result={comaResult}
          expanded={sections.meridional}
          onToggle={() => toggleSection("meridional")}
          theme={t}
        />

        <SagittalComaSection
          annular={annularSagittal}
          folded={L.isFoldedOptics}
          result={sagittalComaResult}
          expanded={sections.sagittal}
          onToggle={() => toggleSection("sagittal")}
          theme={t}
        />
      </div>
    </div>
  );
}

interface ComaDetailFieldControlProps {
  value: ComaDetailFieldSelection;
  onChange: (value: ComaDetailFieldSelection) => void;
  /** What Default means here: one lens's authored field, or each lens's own when the choice covers two. */
  defaultLabel: string;
  t: Theme;
}

/** Chooses the field the detailed coma fans are traced at. */
export function ComaDetailFieldControl({ value, onChange, defaultLabel, t }: ComaDetailFieldControlProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      <span style={{ color: t.muted, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase" }}>
        {msg("coma.detailField")}
      </span>
      <div
        role="group"
        aria-label={msg("coma.detailFieldLabel")}
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          gap: 4,
          padding: 3,
          border: `1px solid ${t.panelBorder}`,
          borderRadius: 6,
          background: t.panelBg,
        }}
      >
        {COMA_DETAIL_FIELD_OPTIONS.map((option) => {
          const active = value === option.value;
          return (
            <button
              key={String(option.value)}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              style={{
                minWidth: option.value === "default" ? 68 : 44,
                border: `1px solid ${active ? t.value : "transparent"}`,
                borderRadius: 4,
                padding: "4px 7px",
                background: active ? t.value : "transparent",
                color: active ? t.panelBg : t.label,
                fontSize: 9,
                fontWeight: active ? 700 : 500,
                cursor: "pointer",
                fontVariantNumeric: "tabular-nums",
              }}
              title={
                option.value === "default"
                  ? msg("coma.detailDefaultTitle", { field: defaultLabel })
                  : msg("coma.detailFieldTitle", { field: option.label })
              }
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <span style={{ color: t.muted, fontSize: 9, fontVariantNumeric: "tabular-nums" }}>
        {msg("coma.detailDefaultIs", { field: defaultLabel })}
      </span>
    </div>
  );
}

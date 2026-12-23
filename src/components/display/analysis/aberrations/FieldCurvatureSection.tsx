import { AberrationValueDisplay } from "../analysisUi.js";
import ChromaticFieldCurvaturePlot from "../ChromaticFieldCurvaturePlot.js";
import FieldCurvaturePlot, {
  annulusZoneCurveNote,
  fieldCurvaturePlotFields,
  FIELD_CURVATURE_UNAVAILABLE,
} from "../FieldCurvaturePlot.js";
import StandardFieldCurvaturePlot from "../StandardFieldCurvaturePlot.js";
import type { FieldCurvatureBundleResult } from "../../../../optics/analysis.js";
import type { Theme } from "../../../../types/theme.js";
import { formatSignedMm } from "./format.js";
import SectionHeader from "./SectionHeader.js";
import { msg } from "../../../../i18n/viewerMsg.js";

interface FieldCurvatureSectionProps {
  result: FieldCurvatureBundleResult["fieldCurvature"];
  annulusZoneUnavailable?: boolean;
  expanded: boolean;
  onToggle: () => void;
  theme: Theme;
}

export default function FieldCurvatureSection({
  result,
  annulusZoneUnavailable,
  expanded,
  onToggle,
  theme,
}: FieldCurvatureSectionProps) {
  const annular = result?.reference === "annulus-zone";
  const outer = annular ? fieldCurvaturePlotFields(result, "annulus-zone").plotFields.at(-1) : undefined;
  const tangential = outer?.tangentialShiftMm ?? result?.edgeTangentialShiftMm;
  const sagittal = outer?.sagittalShiftMm ?? result?.edgeSagittalShiftMm;
  const fromSurface = result?.fields.some((field) => (field.imageSurfaceSagMm ?? 0) !== 0) ?? false;
  return (
    <div
      style={{
        borderTop: `1px solid ${theme.panelBorder}`,
        paddingTop: 14,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <SectionHeader
        title={annular ? msg("aberrations.curves.titleZone") : msg("aberrations.curves.title")}
        helpLabel={msg("aberrations.curves.helpLabel")}
        helpText={
          annular
            ? msg("aberrations.curves.helpZone")
            : annulusZoneUnavailable
              ? msg("aberrations.curves.zoneUnavailable")
              : msg("aberrations.curves.help")
        }
        expanded={expanded}
        onToggle={onToggle}
        theme={theme}
      />

      {expanded ? (
        <>
          {!annulusZoneUnavailable && (
            <span style={{ fontSize: 9, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
              {annular ? msg("aberrations.curves.introZone") : msg("aberrations.curves.intro")}
            </span>
          )}

          {result ? (
            <>
              {annular ? (
                <>
                  <FieldCurvaturePlot result={result} t={theme} variant="annulus-zone" />
                  {outer && (
                    <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4 }}>
                      {annulusZoneCurveNote(outer.fieldFraction, result.annulusZoneEndReason)}
                    </span>
                  )}
                </>
              ) : (
                <>
                  <StandardFieldCurvaturePlot result={result} t={theme} />
                  <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
                    {msg("aberrations.curves.captionParabasal")}
                  </span>
                  <FieldCurvaturePlot result={result} t={theme} />
                  <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
                    {msg("aberrations.curves.captionReal")}
                  </span>
                </>
              )}
              {result.chromaticFocusSpreadMm !== null ? (
                <>
                  <ChromaticFieldCurvaturePlot result={result} t={theme} />
                  <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
                    {result.reference
                      ? msg("aberrations.curves.captionChromaticZone")
                      : msg("aberrations.curves.captionChromatic")}
                  </span>
                </>
              ) : null}
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  flexWrap: "wrap",
                  fontSize: 9.5,
                }}
              >
                <AberrationValueDisplay
                  label={msg("charts.fields")}
                  value={`${result.usableFieldCount}/${result.fields.length}`}
                  t={theme}
                />
                <div
                  title={
                    annular
                      ? msg("aberrations.curves.outerTitle")
                      : fromSurface
                        ? msg("aberrations.curves.edgeTitleSurface")
                        : msg("aberrations.curves.edgeTitlePlane")
                  }
                >
                  <AberrationValueDisplay
                    label={annular ? msg("aberrations.curves.outerTS") : msg("aberrations.curves.edgeTS")}
                    value={
                      tangential == null || sagittal == null
                        ? msg("charts.notAvailable")
                        : `T ${formatSignedMm(tangential)} / S ${formatSignedMm(sagittal)}`
                    }
                    t={theme}
                  />
                </div>
                {result.chromaticFocusSpreadMm !== null ? (
                  <div
                    title={
                      result.reference ? msg("aberrations.curves.chromTitleZone") : msg("aberrations.curves.chromTitle")
                    }
                  >
                    <AberrationValueDisplay
                      label={msg("aberrations.curves.chromSpread")}
                      value={formatSignedMm(result.chromaticFocusSpreadMm)}
                      t={theme}
                    />
                  </div>
                ) : null}
              </div>
            </>
          ) : (
            <div style={{ color: theme.muted, fontSize: 10, lineHeight: 1.5, transition: "color 0.3s" }}>
              {FIELD_CURVATURE_UNAVAILABLE}
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

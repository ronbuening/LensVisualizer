import { AberrationValueDisplay } from "../analysisUi.js";
import AstigmatismPlot, { astigmatismPlotFields } from "../AstigmatismPlot.js";
import { annulusZoneCurveNote } from "../FieldCurvaturePlot.js";
import type { FieldCurvatureBundleResult, FieldCurvatureResult } from "../../../../optics/analysis.js";
import type { Theme } from "../../../../types/theme.js";
import { formatSignedUm } from "./format.js";
import SectionHeader from "./SectionHeader.js";
import { msg } from "../../../../i18n/viewerMsg.js";

interface AstigmatismSectionProps {
  result: FieldCurvatureBundleResult["fieldCurvature"];
  annulusZoneUnavailable?: boolean;
  expanded: boolean;
  onToggle: () => void;
  theme: Theme;
}

function realRaySplitMagnitudeUm(field: FieldCurvatureResult["fields"][number]): number {
  return Math.abs(field.diagnosticAstigmaticDifferenceUm ?? field.astigmaticDifferenceUm);
}

function parabasalSplitMagnitudeUm(field: FieldCurvatureResult["fields"][number]): number {
  return Math.abs(field.astigmaticDifferenceUm);
}

function fieldWithinImageCircle(field: FieldCurvatureResult["fields"][number], imageCircleRadiusMm: number): boolean {
  return Math.abs(field.chiefImageHeight) <= imageCircleRadiusMm + 1e-9;
}

export default function AstigmatismSection({
  result,
  annulusZoneUnavailable,
  expanded,
  onToggle,
  theme,
}: AstigmatismSectionProps) {
  const annular = result?.reference === "annulus-zone";
  const annularOuter = annular ? astigmatismPlotFields(result, "annulus-zone").plotFields.at(-1) : undefined;
  const usableFields = result?.fields.filter((field) => field.usable) ?? [];
  const imageCircleRadiusMm = Math.max(...usableFields.map((field) => Math.abs(field.chiefImageHeight)), 0);
  const inCircleFields = usableFields.filter((field) => fieldWithinImageCircle(field, imageCircleRadiusMm));
  const parabasalMaxSplitUm =
    inCircleFields.length > 0 ? Math.max(...inCircleFields.map(parabasalSplitMagnitudeUm)) : 0;
  const realRayMaxSplitUm = inCircleFields.length > 0 ? Math.max(...inCircleFields.map(realRaySplitMagnitudeUm)) : 0;
  const showRealRayMetric = inCircleFields.length > 0 && Math.abs(realRayMaxSplitUm - parabasalMaxSplitUm) > 0.5;
  const outerField = inCircleFields[inCircleFields.length - 1] ?? null;
  const outerParabasalSplitUm = outerField ? parabasalSplitMagnitudeUm(outerField) : null;
  const outerRealRaySplitUm =
    outerField && fieldWithinImageCircle(outerField, imageCircleRadiusMm) ? realRaySplitMagnitudeUm(outerField) : null;
  const edgeSplitLabel =
    outerParabasalSplitUm !== null &&
    outerRealRaySplitUm !== null &&
    Math.abs(outerRealRaySplitUm - outerParabasalSplitUm) > 0.5
      ? msg("aberrations.astig.outerBoth", {
          parabasal: formatSignedUm(outerParabasalSplitUm),
          real: formatSignedUm(outerRealRaySplitUm),
        })
      : outerParabasalSplitUm !== null
        ? formatSignedUm(outerParabasalSplitUm)
        : "0 µm";
  const hasAstigmatismPlots = inCircleFields.length >= 2;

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
        title={annular ? msg("aberrations.astig.titleZone") : msg("aberrations.astig.title")}
        helpLabel={msg("aberrations.astig.helpLabel")}
        helpText={
          annular
            ? msg("aberrations.astig.helpZone")
            : annulusZoneUnavailable
              ? msg("aberrations.astig.zoneUnavailable")
              : msg("aberrations.astig.help")
        }
        expanded={expanded}
        onToggle={onToggle}
        theme={theme}
      />

      {expanded ? (
        <>
          {!annulusZoneUnavailable && (
            <span style={{ fontSize: 9, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
              {annular ? msg("aberrations.astig.introZone") : msg("aberrations.astig.intro")}
            </span>
          )}

          {result && hasAstigmatismPlots ? (
            <>
              {annular ? (
                <>
                  <AstigmatismPlot result={result} t={theme} mode="annulus-zone" />
                  {annularOuter && (
                    <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4 }}>
                      {annulusZoneCurveNote(annularOuter.fieldFraction, result.annulusZoneEndReason)}
                    </span>
                  )}
                </>
              ) : (
                <>
                  <AstigmatismPlot result={result} t={theme} mode="parabasal" />
                  <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
                    {msg("aberrations.astig.captionParabasal")}
                  </span>
                  <AstigmatismPlot result={result} t={theme} mode="realRay" />
                  <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
                    {msg("aberrations.astig.captionReal")}
                  </span>
                </>
              )}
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
                  value={`${inCircleFields.length}/${result.fields.length}`}
                  t={theme}
                />
                <div
                  title={annular ? msg("aberrations.astig.maxTitleZone") : msg("aberrations.astig.maxTitleParabasal")}
                >
                  <AberrationValueDisplay
                    label={annular ? msg("aberrations.astig.zoneMax") : msg("aberrations.astig.parabasalMax")}
                    value={formatSignedUm(annular ? result.maxAstigmaticDifferenceUm : parabasalMaxSplitUm)}
                    t={theme}
                  />
                </div>
                {!annular && showRealRayMetric ? (
                  <div title={msg("aberrations.astig.maxTitleReal")}>
                    <AberrationValueDisplay
                      label={msg("aberrations.astig.realMax")}
                      value={formatSignedUm(realRayMaxSplitUm)}
                      t={theme}
                    />
                  </div>
                ) : null}
                <div title={annular ? msg("aberrations.astig.outerTitleZone") : msg("aberrations.astig.outerTitle")}>
                  <AberrationValueDisplay
                    label={msg("aberrations.astig.outer")}
                    value={
                      annularOuter ? formatSignedUm(Math.abs(annularOuter.astigmaticDifferenceUm)) : edgeSplitLabel
                    }
                    t={theme}
                  />
                </div>
              </div>
            </>
          ) : (
            <div style={{ color: theme.muted, fontSize: 10, lineHeight: 1.5, transition: "color 0.3s" }}>
              {msg("aberrations.astig.unusable")}
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

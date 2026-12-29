import { AberrationValueDisplay } from "../analysisUi.js";
import ComaPreviewGrid from "../ComaPreviewGrid.js";
import type { ComaPointCloudPreviewResult } from "../../../hooks/analysisTransport.js";
import type { Theme } from "../../../../types/theme.js";
import { formatComaSpanUm } from "./format.js";
import SectionHeader from "./SectionHeader.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { fieldFractionLabel } from "../fieldLabel.js";
import { comaTailLabel } from "../comaTailLabel.js";

interface ComaPreviewSectionProps {
  result: ComaPointCloudPreviewResult | null;
  annular?: boolean;
  /**
   * Whether to print the enclosed-energy radii. Off on folded paths and obstructed stops, where they have no fixture
   * behind them yet (`FEATURE_ADDITION_PLAN.md`, How To Use This Plan).
   */
  encircledEnergy?: boolean;
  expanded: boolean;
  onToggle: () => void;
  theme: Theme;
}

export default function ComaPreviewSection({
  result,
  annular,
  encircledEnergy = true,
  expanded,
  onToggle,
  theme,
}: ComaPreviewSectionProps) {
  const outerField =
    result?.fields
      .filter((field) => field.usable && field.fieldFraction > 0)
      .sort((left, right) => right.fieldFraction - left.fieldFraction)[0] ?? null;
  const radii = encircledEnergy && outerField && outerField.ee50RadiusUm !== null ? outerField : null;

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
        title={annular ? msg("coma.spots.titleAnnulus") : msg("coma.spots.title")}
        helpLabel={msg("coma.spots.helpLabel")}
        helpText={annular ? msg("coma.spots.helpAnnulus") : msg("coma.spots.help")}
        expanded={expanded}
        onToggle={onToggle}
        theme={theme}
      />

      {expanded ? (
        <>
          <span style={{ fontSize: 9, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
            {annular ? msg("coma.spots.introAnnulus") : msg("coma.spots.intro")}
          </span>

          {result ? (
            <>
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
                    {msg("coma.spots.traced")}
                  </span>
                  <ComaPreviewGrid
                    result={result}
                    annular={annular}
                    t={theme}
                    mode="pointCloud"
                    pointCloudStyle="traced"
                  />
                </div>
                <div style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
                    {msg("coma.spots.schematic")}
                  </span>
                  <ComaPreviewGrid
                    result={result}
                    annular={annular}
                    t={theme}
                    mode="pointCloud"
                    pointCloudStyle="idealized"
                  />
                </div>
              </div>
              {outerField?.obstructedSampleCount !== undefined && outerField.fieldFraction !== 0.75 ? (
                <span style={{ color: theme.muted }}>
                  {msg("coma.spots.outerSummary", { field: fieldFractionLabel(outerField.fieldFraction) })}
                </span>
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
                <div title={msg("coma.spots.rangeTitle")}>
                  <AberrationValueDisplay
                    label={msg("coma.spots.range")}
                    value={`±${formatComaSpanUm(result.sharedSpotHalfRangeMm * 1000)}`}
                    t={theme}
                  />
                </div>
                {outerField ? (
                  <div title={msg("coma.spots.rmsTitle")}>
                    <AberrationValueDisplay
                      label={msg("coma.spots.rms")}
                      value={formatComaSpanUm(outerField.rmsRadiusUm)}
                      t={theme}
                    />
                  </div>
                ) : null}
                {radii?.ee50RadiusUm != null ? (
                  <div title={msg("coma.spots.ee50Title")}>
                    <AberrationValueDisplay
                      label={msg("coma.spots.ee50")}
                      value={formatComaSpanUm(radii.ee50RadiusUm)}
                      t={theme}
                    />
                  </div>
                ) : null}
                {radii?.ee80RadiusUm != null ? (
                  <div title={msg("coma.spots.ee80Title")}>
                    <AberrationValueDisplay
                      label={msg("coma.spots.ee80")}
                      value={formatComaSpanUm(radii.ee80RadiusUm)}
                      t={theme}
                    />
                  </div>
                ) : null}
                {outerField ? (
                  <div title={annular ? msg("coma.spots.tTitleAnnulus") : msg("coma.spots.tTitle")}>
                    <AberrationValueDisplay
                      label={msg("coma.spots.tSpan")}
                      value={formatComaSpanUm(outerField.tangentialSpanUm)}
                      t={theme}
                    />
                  </div>
                ) : null}
                {outerField ? (
                  <div title={annular ? msg("coma.spots.sTitleAnnulus") : msg("coma.spots.sTitle")}>
                    <AberrationValueDisplay
                      label={msg("coma.spots.sSpan")}
                      value={formatComaSpanUm(outerField.sagittalSpanUm)}
                      t={theme}
                    />
                  </div>
                ) : null}
                {outerField ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }} title={msg("coma.spots.tailTitle")}>
                    <span
                      style={{ fontSize: 10, color: theme.label, letterSpacing: "0.1em", transition: "color 0.3s" }}
                    >
                      {msg("coma.spots.tail")}
                    </span>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: theme.value,
                        transition: "color 0.3s",
                      }}
                    >
                      {`${comaTailLabel(outerField.tailDirection)} ${outerField.tailSkewRatio.toFixed(2)}×`}
                    </span>
                  </div>
                ) : null}
                {outerField ? (
                  <div title={msg("coma.spots.ratioTitle")}>
                    <AberrationValueDisplay
                      label={msg("coma.spots.ratio")}
                      value={outerField.sagittalToTangentialRatio.toFixed(2)}
                      t={theme}
                    />
                  </div>
                ) : null}
              </div>
              {radii ? (
                <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
                  {msg("coma.spots.geometric")}
                </span>
              ) : null}
            </>
          ) : (
            <div style={{ color: theme.muted, fontSize: 10, lineHeight: 1.5, transition: "color 0.3s" }}>
              {msg("coma.spots.unusable")}
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

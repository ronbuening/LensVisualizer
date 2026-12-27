import { AberrationValueDisplay } from "../analysisUi.js";
import MeridionalComaPlot from "../MeridionalComaPlot.js";
import type { MeridionalComaResult } from "../../../hooks/analysisTransport.js";
import { comaExclusionLabels } from "../ComaPreviewGrid.js";
import type { Theme } from "../../../../types/theme.js";
import { formatComaSpanUm } from "./format.js";
import SectionHeader from "./SectionHeader.js";
import { msg } from "../../../../i18n/viewerMsg.js";

interface MeridionalComaSectionProps {
  result: MeridionalComaResult | null;
  annular?: boolean;
  folded?: boolean;
  expanded: boolean;
  onToggle: () => void;
  theme: Theme;
}

function formatField(result: MeridionalComaResult): string {
  return `${Math.round(result.fieldFraction * 100)}% / ${result.fieldAngleDeg.toFixed(1)}°`;
}

export default function MeridionalComaSection({
  result,
  annular,
  folded,
  expanded,
  onToggle,
  theme,
}: MeridionalComaSectionProps) {
  const exclusions = result ? comaExclusionLabels(result) : null;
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
        title={msg("coma.fanT.title")}
        helpLabel={msg("coma.fanT.helpLabel")}
        helpText={annular ? msg("coma.fanT.helpAnnulus") : folded ? msg("coma.fanT.helpFolded") : msg("coma.fanT.help")}
        expanded={expanded}
        onToggle={onToggle}
        theme={theme}
      />

      {expanded ? (
        <>
          <span style={{ fontSize: 9, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
            {annular ? msg("coma.fanT.introAnnulus") : msg("coma.fanT.intro")}
          </span>

          {result ? (
            <>
              <MeridionalComaPlot result={result} t={theme} annular={annular} folded={folded} />
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  flexWrap: "wrap",
                  fontSize: 9.5,
                }}
              >
                <div title={annular ? msg("coma.fanT.spanAnnulus") : msg("coma.fanT.span")}>
                  <AberrationValueDisplay
                    label={msg("coma.fan.span")}
                    value={formatComaSpanUm(result.spanUm)}
                    t={theme}
                  />
                </div>
                <div title={annular ? msg("coma.fanT.deltaAnnulus") : msg("coma.fanT.delta")}>
                  <AberrationValueDisplay
                    label={msg("coma.fan.delta")}
                    value={result.signedOuterDeltaUm === null ? "—" : formatComaSpanUm(result.signedOuterDeltaUm)}
                    t={theme}
                  />
                </div>
                {result.evenOuterDeltaMm !== undefined ? (
                  <div title={msg("coma.fan.evenTitle")}>
                    <AberrationValueDisplay
                      label={msg("coma.fan.even")}
                      value={result.evenOuterDeltaMm === null ? "—" : formatComaSpanUm(result.evenOuterDeltaMm * 1000)}
                      t={theme}
                    />
                  </div>
                ) : null}
                {result.outerPairPupilFraction !== undefined ? (
                  <div title={msg("coma.fan.pairTitle")}>
                    <AberrationValueDisplay
                      label={msg("coma.fan.pair")}
                      value={
                        result.outerPairPupilFraction === null ? "—" : `±${result.outerPairPupilFraction.toFixed(2)}`
                      }
                      t={theme}
                    />
                  </div>
                ) : null}
                <AberrationValueDisplay label={msg("charts.field")} value={formatField(result)} t={theme} />
                <AberrationValueDisplay
                  label={msg("charts.valid")}
                  value={`${result.validSampleCount}/${result.sampleCount}`}
                  t={theme}
                />
              </div>
              {exclusions ? <span style={{ color: theme.muted }}>{exclusions.join(" · ")}</span> : null}
            </>
          ) : (
            <div style={{ color: theme.muted, fontSize: 10, lineHeight: 1.5, transition: "color 0.3s" }}>
              {msg("coma.fanT.unusable")}
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

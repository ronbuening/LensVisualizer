import { AberrationValueDisplay } from "../analysisUi.js";
import MeridionalComaPlot from "../MeridionalComaPlot.js";
import type { MeridionalComaResult } from "../../../hooks/analysisTransport.js";
import { comaExclusionLabels } from "../ComaPreviewGrid.js";
import type { Theme } from "../../../../types/theme.js";
import { formatComaSpanUm } from "./format.js";
import SectionHeader from "./SectionHeader.js";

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
        title="Tangential Ray Fan"
        helpLabel="Tangential ray fan help"
        helpText={
          annular
            ? "Tangential image y relative to the annulus reference, plotted against real aperture-stop position."
            : folded
              ? "Tangential image y relative to the traced chief ray, plotted against real aperture-stop position."
              : "Tangential ray fan at the selected off-axis field. This is a 1D transverse ray-aberration view: chief-ray-relative image y versus tangential pupil coordinate. It helps reveal coma-like asymmetry, but it is not a full 2D spot diagram or a pure Seidel coma coefficient. Pupil coordinates are positions on the real aperture stop, sampled evenly, as in OpticStudio with ray aiming and in CODE V. Ticks along the bottom mark rays another aperture vignettes."
        }
        expanded={expanded}
        onToggle={onToggle}
        theme={theme}
      />

      {expanded ? (
        <>
          <span style={{ fontSize: 9, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
            {annular
              ? "Tangential intercepts relative to the mean image point of the annulus reference rays."
              : "Tangential ray fan using a dense off-axis meridional pupil sweep at the selected field. Values are plotted relative to the traced chief ray, so the zero line is the chief-ray intercept rather than absolute frame height."}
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
                <div
                  title={
                    annular
                      ? "Tangential fan span across valid samples."
                      : "Tangential fan span: maximum minus minimum chief-ray-relative y-intercept across valid samples."
                  }
                >
                  <AberrationValueDisplay label="FAN SPAN" value={formatComaSpanUm(result.spanUm)} t={theme} />
                </div>
                <div
                  title={
                    annular
                      ? "Signed upper-minus-lower difference of the outermost surviving equal-radius pair."
                      : "Signed upper-minus-lower outer ray delta, still measured relative to the chief ray."
                  }
                >
                  <AberrationValueDisplay
                    label="OUTER DELTA"
                    value={result.signedOuterDeltaUm === null ? "—" : formatComaSpanUm(result.signedOuterDeltaUm)}
                    t={theme}
                  />
                </div>
                {result.evenOuterDeltaMm !== undefined ? (
                  <div title="Mean intercept of the outermost surviving equal-radius pair relative to the annulus reference.">
                    <AberrationValueDisplay
                      label="EVEN OUTER DELTA"
                      value={result.evenOuterDeltaMm === null ? "—" : formatComaSpanUm(result.evenOuterDeltaMm * 1000)}
                      t={theme}
                    />
                  </div>
                ) : null}
                {result.outerPairPupilFraction !== undefined ? (
                  <div title="Signed pupil coordinates of the pair, in fractions of the real stop radius.">
                    <AberrationValueDisplay
                      label="PUPIL PAIR"
                      value={
                        result.outerPairPupilFraction === null ? "—" : `±${result.outerPairPupilFraction.toFixed(2)}`
                      }
                      t={theme}
                    />
                  </div>
                ) : null}
                <AberrationValueDisplay label="FIELD" value={formatField(result)} t={theme} />
                <AberrationValueDisplay
                  label="VALID"
                  value={`${result.validSampleCount}/${result.sampleCount}`}
                  t={theme}
                />
              </div>
              {exclusions ? <span style={{ color: theme.muted }}>{exclusions.join(" · ")}</span> : null}
            </>
          ) : (
            <div style={{ color: theme.muted, fontSize: 10, lineHeight: 1.5, transition: "color 0.3s" }}>
              Unable to compute a usable tangential ray-fan view for this lens state.
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

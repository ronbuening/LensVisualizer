import { AberrationValueDisplay } from "../analysisUi.js";
import SagittalComaPlot from "../SagittalComaPlot.js";
import type { SagittalComaResult } from "../../../hooks/analysisTransport.js";
import { comaExclusionLabels } from "../ComaPreviewGrid.js";
import type { Theme } from "../../../../types/theme.js";
import { formatComaSpanUm } from "./format.js";
import SectionHeader from "./SectionHeader.js";

interface SagittalComaSectionProps {
  result: SagittalComaResult | null;
  annular?: boolean;
  folded?: boolean;
  expanded: boolean;
  onToggle: () => void;
  theme: Theme;
}

function formatField(result: SagittalComaResult): string {
  return `${Math.round(result.fieldFraction * 100)}% / ${result.fieldAngleDeg.toFixed(1)}°`;
}

export default function SagittalComaSection({
  result,
  annular,
  folded,
  expanded,
  onToggle,
  theme,
}: SagittalComaSectionProps) {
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
        title="Sagittal Ray Fan"
        helpLabel="Sagittal ray fan help"
        helpText={
          annular
            ? "Sagittal image x relative to the annulus reference, plotted against real aperture-stop position."
            : "Sagittal ray fan at the selected off-axis field. This is a 1D transverse ray-aberration view: chief-ray-relative image x versus sagittal pupil coordinate. Compare it with the tangential fan to see directional asymmetry. Pupil coordinates are positions on the real aperture stop, sampled evenly, as in OpticStudio with ray aiming and in CODE V."
        }
        expanded={expanded}
        onToggle={onToggle}
        theme={theme}
      />

      {expanded ? (
        <>
          <span style={{ fontSize: 9, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
            {annular
              ? "Sagittal intercepts relative to the mean image point of the annulus reference rays."
              : "Sagittal ray fan using a dense off-axis sagittal pupil sweep at the selected field. Values are plotted relative to the traced chief ray, orthogonal to the tangential plane."}
          </span>

          {result ? (
            <>
              <SagittalComaPlot result={result} t={theme} annular={annular} folded={folded} />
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
                      ? "Sagittal fan span across valid samples."
                      : "Sagittal fan span: maximum minus minimum chief-ray-relative x-intercept across valid samples."
                  }
                >
                  <AberrationValueDisplay label="FAN SPAN" value={formatComaSpanUm(result.spanUm)} t={theme} />
                </div>
                <div
                  title={
                    annular
                      ? "Signed right-minus-left difference of the outermost surviving equal-radius pair."
                      : "Signed right-minus-left outer ray delta, still measured relative to the chief ray."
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
              Unable to compute a usable sagittal ray-fan view for this lens state.
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

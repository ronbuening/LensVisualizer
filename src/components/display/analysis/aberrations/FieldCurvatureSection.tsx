import { AberrationValueDisplay } from "../analysisUi.js";
import ChromaticFieldCurvaturePlot from "../ChromaticFieldCurvaturePlot.js";
import FieldCurvaturePlot, { annulusZoneCurveNote, fieldCurvaturePlotFields } from "../FieldCurvaturePlot.js";
import StandardFieldCurvaturePlot from "../StandardFieldCurvaturePlot.js";
import type { FieldCurvatureBundleResult } from "../../../../optics/analysis.js";
import type { Theme } from "../../../../types/theme.js";
import { formatSignedMm } from "./format.js";
import SectionHeader from "./SectionHeader.js";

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
  const focusReference = result?.fields.some((field) => (field.imageSurfaceSagMm ?? 0) !== 0)
    ? "image surface"
    : "image plane";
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
        title={annular ? "Field Curves · Annulus-zone focus" : "Field Curves"}
        helpLabel="Field curves help"
        helpText={
          annular
            ? "The tangential focus is the crossing of the meridional reference pair. The sagittal focus is the symmetric pair’s crossing of the meridional plane. Shifts are relative to the axial focus of the same zone and account for image-surface sag."
            : annulusZoneUnavailable
              ? "Annulus-zone field focus is unavailable for this lens state."
              : "Parabasal and real-ray tangential/sagittal field curves with Petzval reference. The real-ray curves trace fans aimed at positions on the real aperture stop, as in OpticStudio with ray aiming and in CODE V; the parabasal curves keep a 0.01 mm ray pair about the chief ray. A field whose surviving fan does not reach a quarter of the stop radius on both sides of the chief ray has no real-ray point, since a one-sided fan reads coma as defocus. Astigmatic split is in the section below."
        }
        expanded={expanded}
        onToggle={onToggle}
        theme={theme}
      />

      {expanded ? (
        <>
          {!annulusZoneUnavailable && (
            <span style={{ fontSize: 9, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
              {annular
                ? "The central obstruction blocks the chief ray, so parabasal curves are unavailable. The chart shows tangential and sagittal annulus-zone focus with the Petzval reference."
                : "The first chart shows parabasal tangential and sagittal field curves with the Petzval reference. The second chart shows the real-ray field curves from dense bundle solves."}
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
                    Parabasal tangential and sagittal field curves with Petzval reference. Negative values are fore
                    (toward lens); positive values are aft (toward sensor).
                  </span>
                  <FieldCurvaturePlot result={result} t={theme} />
                  <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
                    Real-ray tangential and sagittal field curves from dense bundle solves.
                  </span>
                </>
              )}
              {result.chromaticFocusSpreadMm !== null ? (
                <>
                  <ChromaticFieldCurvaturePlot result={result} t={theme} />
                  <span style={{ fontSize: 8.5, color: theme.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
                    {result.reference
                      ? "Per-wavelength best-focus curves. Each color shows tangential (solid) and sagittal (dashed) focus shift. The spread uses the widest separation between any two channels."
                      : "Per-wavelength best-focus curves. Each color shows tangential (solid) and sagittal (dashed) focus shift. Wider R/B separation indicates stronger chromatic focus variation across the field."}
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
                  label="FIELDS"
                  value={`${result.usableFieldCount}/${result.fields.length}`}
                  t={theme}
                />
                <div
                  title={
                    annular
                      ? "Tangential and sagittal shifts at the last plotted annulus-zone field."
                      : `Edge-field parabasal tangential and sagittal shifts relative to the ${focusReference}.`
                  }
                >
                  <AberrationValueDisplay
                    label={annular ? "OUTER T / S" : "EDGE T / S"}
                    value={
                      tangential == null || sagittal == null
                        ? "n/a"
                        : `T ${formatSignedMm(tangential)} / S ${formatSignedMm(sagittal)}`
                    }
                    t={theme}
                  />
                </div>
                {result.chromaticFocusSpreadMm !== null ? (
                  <div
                    title={
                      result.reference
                        ? "Widest separation between any two channels in tangential or sagittal best focus across the sampled fields."
                        : "Maximum chromatic focus spread: largest R-to-B tangential or sagittal best-focus separation across all sampled fields."
                    }
                  >
                    <AberrationValueDisplay
                      label="CHROM SPREAD"
                      value={formatSignedMm(result.chromaticFocusSpreadMm)}
                      t={theme}
                    />
                  </div>
                ) : null}
              </div>
            </>
          ) : (
            <div style={{ color: theme.muted, fontSize: 10, lineHeight: 1.5, transition: "color 0.3s" }}>
              Unable to compute usable field-curve diagnostics for this lens state.
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

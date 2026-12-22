/** Axial SA headline, profile and independently available physical blur measurements. */
import type {
  BokehBrightnessCharacter,
  SAProfilePoint,
  SphericalAberrationBlurCharacterResult,
  SphericalAberrationResult,
} from "../../../../optics/analysis.js";
import type { Theme } from "../../../../types/theme.js";
import { ENABLE_REAL_RAY_LSA_DIAGNOSTIC } from "../../../../utils/featureFlags.js";
import SADiagram from "./SADiagram.js";
import { formatSaUm, formatSignedSaUm } from "./format.js";
import SectionHeader from "./SectionHeader.js";
import { textRun } from "../../../../utils/text.js";

interface SphericalAberrationSectionProps {
  result: SphericalAberrationResult | null;
  profile: SAProfilePoint[];
  blurCharacter: SphericalAberrationBlurCharacterResult | null;
  expanded: boolean;
  onToggle: () => void;
  theme: Theme;
}

function formatCharacterLabel(character: BokehBrightnessCharacter): string {
  switch (character) {
    case "edge-bright":
      return "edge-bright";
    case "center-bright":
      return "center-bright";
    default:
      return "neutral";
  }
}

function characterColor(character: BokehBrightnessCharacter, theme: Theme): string {
  return character === "neutral" ? theme.muted : theme.value;
}

export default function SphericalAberrationSection({
  result,
  profile,
  blurCharacter,
  expanded,
  onToggle,
  theme,
}: SphericalAberrationSectionProps) {
  const annular = result?.reference === "annulus-zone" ? result : null;
  const zonal = profile[0]?.reference === "annulus-zone" || annular !== null;
  const spread = result?.bestFocusZ != null ? result : null;
  const correctionLabel =
    result?.longitudinalSaMm == null || zonal
      ? null
      : result.longitudinalSaMm < -1e-6
        ? "(undercorrected)"
        : result.longitudinalSaMm > 1e-6
          ? "(overcorrected)"
          : "(neutral)";

  return (
    <>
      <SectionHeader
        title="Spherical Aberration"
        helpLabel="Spherical aberration help"
        helpText={
          zonal
            ? "Zonal SA is the marginal focus minus the innermost transmitted focus, signed along the final ray direction. The chart shows longitudinal focus by fraction of the active stop radius, relative to the datum zone. Front blur is upstream of the annulus best focus and rear blur is downstream. The analysis follows the designed ray path and excludes stray light."
            : "Each zone is the axial ray aimed at that fraction of the real aperture stop's radius, as in OpticStudio with ray aiming and in CODE V; when an element rim vignettes the outermost zone, the next one stands in. The chart shows the one-sided real-ray transverse fan at the common best-focus plane, referenced to the near-axis real ray; the scalar SA metric still uses symmetric +/- ray pairing so clipped zones are rejected cleanly. The front/rear blur row is a separate on-axis diagnostic traced from circular pupil bundles at a standardized defocus around best focus, so visible edge-bright vs center-bright behavior is derived from the blur itself rather than inferred from LSA sign alone."
        }
        expanded={expanded}
        onToggle={onToggle}
        theme={theme}
      />

      {correctionLabel ? (
        <div style={{ fontSize: 9, color: theme.muted, marginTop: -10, transition: "color 0.3s" }}>
          {correctionLabel}
        </div>
      ) : null}

      {zonal && (
        <div style={{ display: "grid", gap: 3, color: theme.label, fontSize: 10 }}>
          <span>
            <span>Zonal SA across the annulus </span>
            <strong style={{ color: theme.value }}>
              {annular?.longitudinalSaUm != null ? formatSignedSaUm(annular.longitudinalSaUm) : "—"}
            </strong>
          </span>
          {annular && (
            <span style={{ color: theme.muted }}>
              {textRun(
                "Stop radii ",
                annular.innerStopHeightMm.toFixed(2),
                "–",
                annular.outerStopHeightMm.toFixed(2),
                " mm · datum at ",
                annular.datumStopHeightMm.toFixed(2),
                " mm",
              )}
            </span>
          )}
        </div>
      )}
      {(result?.unavailableReason || (zonal && !result)) && (
        <span style={{ fontSize: 10, color: theme.muted }}>
          {result?.unavailableReason ?? "No marginal candidate transmits through the open annulus."}
        </span>
      )}

      {expanded && profile.length >= 2 && <SADiagram profile={profile} theme={theme} />}

      {blurCharacter && "unavailableReason" in blurCharacter ? (
        <span style={{ fontSize: 10, color: theme.muted }}>
          {`Front / rear blur unavailable. ${blurCharacter.unavailableReason}`}
        </span>
      ) : blurCharacter ? (
        <div
          style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}
          title={
            zonal
              ? `Front/rear blur character from transmitted rays at ±${blurCharacter.defocusOffsetMm.toFixed(3)} mm around the annulus best focus.`
              : `Front/rear blur character: on-axis circular bundles traced at ±${blurCharacter.defocusOffsetMm.toFixed(3)} mm ` +
                "around best focus, circularized radially, and classified from center-to-rim brightness. " +
                "This reflects visible blur structure directly and is separate from the over/under-corrected lens-state label."
          }
        >
          <span style={{ fontSize: 10, color: theme.label, letterSpacing: "0.1em", transition: "color 0.3s" }}>
            FRONT / REAR BLUR
          </span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: characterColor(blurCharacter.frontDefocus.brightnessCharacter, theme),
              transition: "color 0.3s",
            }}
          >
            {`Front ${formatCharacterLabel(blurCharacter.frontDefocus.brightnessCharacter)}`}
          </span>
          <span style={{ fontSize: 11, color: theme.muted, transition: "color 0.3s" }}>/</span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: characterColor(blurCharacter.rearDefocus.brightnessCharacter, theme),
              transition: "color 0.3s",
            }}
          >
            {`Rear ${formatCharacterLabel(blurCharacter.rearDefocus.brightnessCharacter)}`}
          </span>
          <span style={{ fontSize: 9, color: theme.muted, transition: "color 0.3s" }}>
            {`(±${blurCharacter.defocusOffsetMm.toFixed(3)} mm, C/R ${blurCharacter.frontDefocus.centerToRimRatio.toFixed(2)} / ${blurCharacter.rearDefocus.centerToRimRatio.toFixed(2)})`}
          </span>
        </div>
      ) : null}

      <div
        style={{ display: "flex", alignItems: "center", gap: 10 }}
        title={
          "Best-focus spread: RMS spread of the sampled on-axis real rays at the best-fit image plane for the " +
          "current state. This remains focus-responsive because the best-focus plane is solved from the current bundle."
        }
      >
        <span style={{ fontSize: 10, color: theme.label, letterSpacing: "0.1em", transition: "color 0.3s" }}>
          BEST-FOCUS SPREAD
        </span>
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: theme.value,
            fontVariantNumeric: "tabular-nums",
            transition: "color 0.3s",
          }}
        >
          {spread ? formatSaUm(spread.bestFocusRmsUm) : "\u2014"}
        </span>
        {spread ? (
          <span style={{ fontSize: 9, color: theme.muted, transition: "color 0.3s" }}>
            {textRun(
              "(peak ",
              formatSaUm(spread.bestFocusPeakUm),
              ", shift ",
              spread.bestFocusShiftMm.toFixed(2),
              " mm)",
            )}
          </span>
        ) : null}
      </div>

      {result?.bestFocusUnavailableReason && (
        <span style={{ color: theme.muted, fontSize: 10 }}>{result.bestFocusUnavailableReason}</span>
      )}

      {ENABLE_REAL_RAY_LSA_DIAGNOSTIC && !zonal ? (
        <div
          style={{ display: "flex", alignItems: "center", gap: 10 }}
          title={
            "Longitudinal spherical aberration (LSA): axial focus shift of the marginal real ray " +
            "vs. a near-axis real-ray reference. Negative = undercorrected (marginal focus closer to lens)."
          }
        >
          <span style={{ fontSize: 10, color: theme.label, letterSpacing: "0.1em", transition: "color 0.3s" }}>
            LSA
          </span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: theme.value,
              fontVariantNumeric: "tabular-nums",
              transition: "color 0.3s",
            }}
          >
            {result?.longitudinalSaUm != null ? formatSaUm(result.longitudinalSaUm) : "\u2014"}
          </span>
        </div>
      ) : null}
    </>
  );
}

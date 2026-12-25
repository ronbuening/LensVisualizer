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
import { msg } from "../../../../i18n/viewerMsg.js";
import { analysisReasonText } from "../analysisReasonText.js";
import { BRIGHTNESS_LABEL } from "../brightnessLabel.js";

interface SphericalAberrationSectionProps {
  result: SphericalAberrationResult | null;
  profile: SAProfilePoint[];
  blurCharacter: SphericalAberrationBlurCharacterResult | null;
  expanded: boolean;
  onToggle: () => void;
  theme: Theme;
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
        ? msg("aberrations.sa.undercorrected")
        : result.longitudinalSaMm > 1e-6
          ? msg("aberrations.sa.overcorrected")
          : msg("aberrations.sa.neutral");

  return (
    <>
      <SectionHeader
        title={msg("aberrations.sa.title")}
        helpLabel={msg("aberrations.sa.helpLabel")}
        helpText={zonal ? msg("aberrations.sa.helpZonal") : msg("aberrations.sa.help")}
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
            <span>{msg("aberrations.sa.zonalAcross")} </span>
            <strong style={{ color: theme.value }}>
              {annular?.longitudinalSaUm != null ? formatSignedSaUm(annular.longitudinalSaUm) : "—"}
            </strong>
          </span>
          {annular && (
            <span style={{ color: theme.muted }}>
              {msg("aberrations.sa.stopRadii", {
                inner: annular.innerStopHeightMm.toFixed(2),
                outer: annular.outerStopHeightMm.toFixed(2),
                datum: annular.datumStopHeightMm.toFixed(2),
              })}
            </span>
          )}
        </div>
      )}
      {(result?.unavailableReason || (zonal && !result)) && (
        <span style={{ fontSize: 10, color: theme.muted }}>
          {analysisReasonText(result?.unavailableReason ?? "no-open-marginal-zone")}
        </span>
      )}

      {expanded && profile.length >= 2 && <SADiagram profile={profile} theme={theme} />}

      {blurCharacter && "unavailableReason" in blurCharacter ? (
        <span style={{ fontSize: 10, color: theme.muted }}>
          {msg("aberrations.sa.blurUnavailable", { reason: analysisReasonText(blurCharacter.unavailableReason) })}
        </span>
      ) : blurCharacter ? (
        <div
          style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}
          title={
            zonal
              ? msg("aberrations.sa.blurTitleZonal", { offset: blurCharacter.defocusOffsetMm.toFixed(3) })
              : msg("aberrations.sa.blurTitle", { offset: blurCharacter.defocusOffsetMm.toFixed(3) })
          }
        >
          <span style={{ fontSize: 10, color: theme.label, letterSpacing: "0.1em", transition: "color 0.3s" }}>
            {msg("aberrations.sa.blur")}
          </span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: characterColor(blurCharacter.frontDefocus.brightnessCharacter, theme),
              transition: "color 0.3s",
            }}
          >
            {msg("aberrations.sa.blurFront", {
              character: BRIGHTNESS_LABEL[blurCharacter.frontDefocus.brightnessCharacter],
            })}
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
            {msg("aberrations.sa.blurRear", {
              character: BRIGHTNESS_LABEL[blurCharacter.rearDefocus.brightnessCharacter],
            })}
          </span>
          <span style={{ fontSize: 9, color: theme.muted, transition: "color 0.3s" }}>
            {msg("aberrations.sa.blurDetail", {
              offset: blurCharacter.defocusOffsetMm.toFixed(3),
              front: blurCharacter.frontDefocus.centerToRimRatio.toFixed(2),
              rear: blurCharacter.rearDefocus.centerToRimRatio.toFixed(2),
            })}
          </span>
        </div>
      ) : null}

      <div style={{ display: "flex", alignItems: "center", gap: 10 }} title={msg("aberrations.sa.spreadTitle")}>
        <span style={{ fontSize: 10, color: theme.label, letterSpacing: "0.1em", transition: "color 0.3s" }}>
          {msg("aberrations.sa.spread")}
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
            {msg("aberrations.sa.spreadDetail", {
              peak: formatSaUm(spread.bestFocusPeakUm),
              shift: spread.bestFocusShiftMm.toFixed(2),
            })}
          </span>
        ) : null}
      </div>

      {result?.bestFocusUnavailableReason && (
        <span style={{ color: theme.muted, fontSize: 10 }}>
          {analysisReasonText(result.bestFocusUnavailableReason)}
        </span>
      )}

      {ENABLE_REAL_RAY_LSA_DIAGNOSTIC && !zonal ? (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }} title={msg("aberrations.sa.lsaTitle")}>
          <span style={{ fontSize: 10, color: theme.label, letterSpacing: "0.1em", transition: "color 0.3s" }}>
            {msg("aberrations.sa.lsa")}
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

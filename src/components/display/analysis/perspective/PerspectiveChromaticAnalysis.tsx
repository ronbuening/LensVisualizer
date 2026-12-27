import type { PerspectiveChromaticAnalysis as PerspectiveChromaticResult } from "../../../hooks/analysisTransport.js";
import type { Theme } from "../../../../types/theme.js";
import { AnalysisMetricRow } from "../analysisUi.js";
import PerspectiveChromaticCurves from "./PerspectiveChromaticCurves.js";
import PerspectiveChromaticRayFans from "./PerspectiveChromaticRayFans.js";
import {
  formatSignedUm,
  formatUnsignedUm,
  perspectiveFieldLabel,
  perspectiveStatusLabel,
  PerspectiveSection,
} from "./perspectiveAnalysisUi.js";
import { msg } from "../../../../i18n/viewerMsg.js";

interface PerspectiveChromaticAnalysisProps {
  result: PerspectiveChromaticResult;
  t: Theme;
}

/** Movement-aware chromatic focus, TCA, and fan presentation. */
export default function PerspectiveChromaticAnalysis({ result, t }: PerspectiveChromaticAnalysisProps) {
  const center = result.samples.find((sample) => Math.abs(sample.requestedSensorUv.v) <= 1e-9) ?? null;
  const maxFocusField = argmaxFinite(result.samples, (sample) => sample.focusSpreadMm);
  const maxTransverseField = argmaxFinite(result.samples, (sample) => sample.maxTransverseSeparationMm);

  return (
    <PerspectiveSection
      title={msg("perspective.chromatic.title")}
      copy={msg("perspective.chromatic.intro", { channel: result.referenceChannel })}
      t={t}
    >
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <AnalysisMetricRow
          label={msg("charts.fields")}
          value={`${result.usableSampleCount}/${result.samples.length}`}
          note={msg("perspective.chromatic.twoChannels")}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.chromatic.centerSpan")}
          value={formatUnsignedUm(center?.focusSpreadMm)}
          note={center ? missingChannelsNote(center, (sample) => sample.sensorRelativeFocus !== null) : undefined}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.chromatic.maxSpan")}
          value={formatUnsignedUm(maxFocusField?.focusSpreadMm)}
          note={
            maxFocusField
              ? missingChannelsNote(maxFocusField, (sample) => sample.sensorRelativeFocus !== null)
              : undefined
          }
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.chromatic.maxTransverse")}
          value={formatUnsignedUm(maxTransverseField?.maxTransverseSeparationMm)}
          note={
            maxTransverseField
              ? missingChannelsNote(
                  maxTransverseField,
                  (sample) => sample.status === "usable" && sample.actualSensorPoint !== null,
                )
              : undefined
          }
          t={t}
        />
      </div>

      <PerspectiveChromaticCurves result={result} t={t} />

      <div style={{ display: "grid", gap: 5 }} aria-label={msg("perspective.chromatic.samples")}>
        {result.samples.map((field) => (
          <div
            key={`${field.requestedSensorUv.u}:${field.requestedSensorUv.v}`}
            data-perspective-chromatic-v={field.requestedSensorUv.v}
            data-perspective-status={field.status}
            style={{
              padding: "6px 7px",
              border: `1px solid ${t.panelDivider}`,
              borderRadius: 4,
              background: t.panelBg,
              display: "grid",
              gap: 4,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
              <span style={{ color: t.label, fontSize: 9.5 }}>{perspectiveFieldLabel(field.requestedSensorUv)}</span>
              <span style={{ color: t.muted, fontSize: 8.5 }}>{perspectiveStatusLabel(field.status)}</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px" }}>
              {field.channels.map((sample) => (
                <span
                  key={sample.channel}
                  data-chromatic-channel={sample.channel}
                  data-perspective-status={sample.status}
                  style={{ color: sample.status === "usable" ? t.value : t.muted, fontSize: 8.3 }}
                >
                  {msg("perspective.chromatic.sample", {
                    channel: sample.channel,
                    focus: formatSignedUm(sample.focusRelativeToReferenceMm),
                    u: formatSignedUm(sample.transverseToReference?.uMm),
                    v: formatSignedUm(sample.transverseToReference?.vMm),
                    status: perspectiveStatusLabel(sample.status),
                  })}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <span style={{ color: t.label, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em" }}>
        {msg("perspective.chromatic.fansTitle")}
      </span>
      <span style={{ color: t.muted, fontSize: 8.5, lineHeight: 1.4 }}>{msg("perspective.chromatic.fansIntro")}</span>
      <PerspectiveChromaticRayFans result={result} t={t} />
    </PerspectiveSection>
  );
}

function argmaxFinite<T>(items: readonly T[], value: (item: T) => number | null): T | null {
  let best: T | null = null;
  let bestValue = -Infinity;
  for (const item of items) {
    const candidate = value(item);
    if (candidate !== null && Number.isFinite(candidate) && candidate > bestValue) {
      best = item;
      bestValue = candidate;
    }
  }
  return best;
}

/** Name the channels a field's figure leaves out, with their status: "B: missed fixed sensor"; undefined when none. */
function missingChannelsNote(
  field: PerspectiveChromaticResult["samples"][number],
  compared: (sample: PerspectiveChromaticResult["samples"][number]["channels"][number]) => boolean,
): string | undefined {
  const missing = field.channels.filter((sample) => !compared(sample));
  if (missing.length === 0) return undefined;
  return missing
    .map((sample) => {
      const status =
        sample.status === "usable" ? msg("perspective.chromatic.noFocus") : perspectiveStatusLabel(sample.status);
      return msg("perspective.chromatic.missing", { channel: sample.channel, status });
    })
    .join("; ");
}

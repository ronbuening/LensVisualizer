import type { ReactNode } from "react";
import type { PerspectiveFieldStatus, SensorUv } from "../../../../optics/perspective.js";
import type { Theme } from "../../../../types/theme.js";
import { msg } from "../../../../i18n/viewerMsg.js";

interface PerspectiveSectionProps {
  title: string;
  copy: string;
  t: Theme;
  children: ReactNode;
  first?: boolean;
}

/** Shared shell for fixed-sensor perspective analysis sections. */
export function PerspectiveSection({ title, copy, t, children, first = false }: PerspectiveSectionProps) {
  return (
    <section
      style={{
        borderTop: first ? "none" : `1px solid ${t.panelBorder}`,
        paddingTop: first ? 0 : 14,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <span
        style={{
          color: t.value,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          transition: "color 0.3s",
        }}
      >
        {title}
      </span>
      <span style={{ color: t.muted, fontSize: 9, lineHeight: 1.45, transition: "color 0.3s" }}>{copy}</span>
      {children}
    </section>
  );
}

/** Human-readable fixed-sensor position that preserves signed top/bottom semantics. */
export function perspectiveFieldLabel(sensorUv: SensorUv): string {
  if (Math.abs(sensorUv.u) <= 1e-9 && Math.abs(sensorUv.v) <= 1e-9) return msg("perspective.center");
  const components: string[] = [];
  if (Math.abs(sensorUv.v) > 1e-9) {
    const percent = formatFieldPercent(Math.abs(sensorUv.v));
    components.push(sensorUv.v < 0 ? msg("perspective.top", { percent }) : msg("perspective.bottom", { percent }));
  }
  if (Math.abs(sensorUv.u) > 1e-9) {
    const percent = formatFieldPercent(Math.abs(sensorUv.u));
    components.push(sensorUv.u < 0 ? msg("perspective.left", { percent }) : msg("perspective.right", { percent }));
  }
  return components.join(" / ");
}

/** Name a position along the sensor's vertical in a line of small text: "center", "top 50%". */
export function perspectiveRowLabel(v: number): string {
  if (Math.abs(v) <= 1e-9) return msg("perspective.row.center");
  const percent = Math.abs(v * 100).toFixed(0);
  return v < 0 ? msg("perspective.row.top", { percent }) : msg("perspective.row.bottom", { percent });
}

export function perspectiveStatusLabel(status: PerspectiveFieldStatus): string {
  switch (status) {
    case "usable":
      return msg("perspective.status.usable");
    case "clipped":
      return msg("perspective.status.clipped");
    case "missed-sensor":
      return msg("perspective.status.missed");
    case "chief-unreachable":
      return msg("perspective.status.noChief");
    case "outside-projection-domain":
      return msg("perspective.status.outside");
  }
}

export function formatSignedMm(value: number | null | undefined, digits = 3): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return msg("charts.notAvailable");
  const normalized = Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value;
  return `${normalized > 0 ? "+" : ""}${normalized.toFixed(digits)} mm`;
}

export function formatUnsignedMm(value: number | null | undefined, digits = 3): string {
  return value === null || value === undefined || !Number.isFinite(value)
    ? msg("charts.notAvailable")
    : `${value.toFixed(digits)} mm`;
}

export function formatSignedUm(valueMm: number | null | undefined, digits = 1): string {
  if (valueMm === null || valueMm === undefined || !Number.isFinite(valueMm)) return msg("charts.notAvailable");
  const valueUm = valueMm * 1000;
  const normalized = Math.abs(valueUm) < 0.5 * 10 ** -digits ? 0 : valueUm;
  return `${normalized > 0 ? "+" : ""}${normalized.toFixed(digits)} um`;
}

export function formatUnsignedUm(valueMm: number | null | undefined, digits = 1): string {
  return valueMm === null || valueMm === undefined || !Number.isFinite(valueMm)
    ? msg("charts.notAvailable")
    : `${(valueMm * 1000).toFixed(digits)} um`;
}

export function formatTransmission(value: number): string {
  return Number.isFinite(value) ? `${(Math.max(0, Math.min(1, value)) * 100).toFixed(0)}%` : msg("charts.notAvailable");
}

export function PerspectiveUnavailable({ status, t }: { status: PerspectiveFieldStatus; t: Theme }) {
  return (
    <span style={{ color: t.muted, fontSize: 9, fontStyle: "italic" }} data-perspective-status={status}>
      {msg("perspective.unavailableBecause", { status: perspectiveStatusLabel(status) })}
    </span>
  );
}

function formatFieldPercent(value: number): string {
  const percent = value * 100;
  return `${Number(percent.toFixed(Number.isInteger(percent) ? 0 : 1))}%`;
}

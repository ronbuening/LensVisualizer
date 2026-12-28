/**
 * FieldMapSvg — one image frame with a measure drawn as a colour fill (smooth or banded), another as contour rings,
 * or both.
 *
 * The lens is rotationally symmetric, so each measure is its radial profile revolved about the optical axis and
 * clipped by the frame. Areas no sample covers are hatched rather than extrapolated.
 *
 * The reader probes a point by hovering, tapping, dragging or the arrow keys: a ring marks its radius and a label
 * beside the point gives this map's values there. A tap or click pins the reading so it stays after the pointer leaves.
 */

import { useId, type KeyboardEvent, type PointerEvent } from "react";
import {
  contourRadii,
  fieldMapFrameReachMm,
  radialProfileExtentMm,
  readRadialProfile,
  type FieldMapFrame,
  type RadialProfile,
} from "../../../../optics/analysis.js";
import type { Theme } from "../../../../types/theme.js";
import { fieldMapRamp, rampColor, rampPosition } from "./fieldMapColor.js";
import type {
  FieldMapDetail,
  FieldMapPalette,
  FieldMapScale,
  FieldMapShading,
} from "../../../../utils/state/fieldMapUrlState.js";
import {
  fieldMapBandAt,
  fieldMapBands,
  fieldMapContourFormatter,
  fieldMapContours,
  fieldMapDomain,
  formatFieldMapValue,
} from "./fieldMapMetrics.js";
import type { FieldMapLayer } from "./useFieldMapLayers.js";
import { msg } from "../../../../i18n/viewerMsg.js";

/** The point being read: where it is about the optical axis, and whether it stays when the pointer leaves. */
export interface FieldMapProbe {
  radiusMm: number;
  /** Direction from the axis in the frame, clockwise from +x as the frame is drawn. */
  angleRad: number;
  pinned: boolean;
}

interface FieldMapSvgProps {
  frame: FieldMapFrame;
  /** Measure drawn as the colour fill; null for a lines-only map. */
  fill: FieldMapLayer | null;
  /** Measure drawn as contour rings; null for a colour-only map. */
  lines: FieldMapLayer | null;
  /**
   * Contour line spacing and colour band width; the finer settings add unlabelled lines between the labelled index
   * lines.
   */
  detail?: FieldMapDetail;
  /** Colour fill as a continuous ramp, or as flat bands between round values. */
  shading?: FieldMapShading;
  /** Colours of the fill. */
  palette?: FieldMapPalette;
  /** Whether a bounded measure's colours span its full scale or this lens's own range. */
  scale?: FieldMapScale;
  t: Theme;
  /** The point the reader is probing, shared by maps shown side by side. */
  probe: FieldMapProbe | null;
  onProbe: (probe: FieldMapProbe | null) => void;
  ariaLabel: string;
}

const VB_W = 320;
const PAD = 8;
const LABEL_ANGLES_DEG = [-32, -148, 32, 148, -90, 90, 0, 180];
/** A label may sit this far off its ring to stay inside the frame, in view units. */
const LABEL_MAX_NUDGE = 9;
/** A ring that only crosses a corner has nowhere else to go, so its label may sit further inside it. */
const CORNER_LABEL_MAX_NUDGE = 18;
const PROBE_STEPS = 40;
/** Gap between the probed point and its label, in CSS pixels. */
const TIP_GAP = 12;

/** Runs of neighbouring samples that all have a value, as [inner, outer] radii in mm. */
function valueSpans(profile: RadialProfile): [number, number][] {
  const spans: [number, number][] = [];
  let start: number | null = null;
  let end = 0;
  for (const node of profile.nodes) {
    if (node.value === null) {
      if (start !== null && end > start) spans.push([start, end]);
      start = null;
    } else {
      start ??= node.radiusMm;
      end = node.radiusMm;
    }
  }
  if (start !== null && end > start) spans.push([start, end]);
  return spans;
}

export default function FieldMapSvg({
  frame,
  fill,
  lines,
  detail = "standard",
  shading = "smooth",
  palette = "theme",
  scale: colorScale = "full",
  t,
  probe,
  onProbe,
  ariaLabel,
}: FieldMapSvgProps) {
  const id = useId();
  const profiles = [fill?.profile, lines?.profile].filter((profile): profile is RadialProfile => !!profile);
  const extentMm = Math.max(0, ...profiles.map((profile) => radialProfileExtentMm(profile) ?? 0));
  // Without a declared format the map is the image circle out to the last sampled field.
  const widthMm = frame.rect?.widthMm ?? extentMm * 2;
  const heightMm = frame.rect?.heightMm ?? extentMm * 2;
  if (!(widthMm > 0) || !(heightMm > 0)) return null;

  const scale = (VB_W - PAD * 2) / widthMm;
  const vbH = heightMm * scale + PAD * 2;
  const x = (mm: number) => PAD + (mm + widthMm / 2) * scale;
  const y = (mm: number) => PAD + (mm + heightMm / 2) * scale;
  const axisX = x(frame.axis.xMm);
  const axisY = y(frame.axis.yMm);
  const reachMm = fieldMapFrameReachMm(frame) ?? extentMm;
  const inFrame = (px: number, py: number, margin: number) =>
    frame.rect
      ? px >= PAD + margin && px <= VB_W - PAD - margin && py >= PAD + margin && py <= vbH - PAD - margin
      : Math.hypot(px - axisX, py - axisY) <= extentMm * scale - margin;

  const ring = (radiusMm: number) => {
    const r = radiusMm * scale;
    return r > 0 ? `M${axisX - r},${axisY}a${r},${r} 0 1,0 ${r * 2},0a${r},${r} 0 1,0 ${-r * 2},0Z` : "";
  };
  const annuli = (profile: RadialProfile) =>
    valueSpans(profile)
      .map(([inner, outer]) => ring(outer) + ring(inner))
      .join("");

  const fillDomain = fill?.profile ? fieldMapDomain(fill.metric, fill.profile, colorScale) : null;
  const fillRamp = fieldMapRamp(t, palette, fill?.metric.signed ?? false);
  const gradientRadiusMm = Math.max(reachMm, extentMm, 1e-6);
  const gradientStops = (() => {
    if (!fill?.profile || !fillDomain) return [];
    const profile = fill.profile;
    const banding = shading === "bands" ? fieldMapBands(fill.metric, profile, detail, colorScale) : null;
    if (banding) {
      // Between two neighbouring breaks (a sample or a band edge) the profile stays in one band, so each interval is
      // one flat colour: a stop at both ends, and a hard step where two intervals meet.
      const breaks = new Set(profile.nodes.flatMap((node) => (node.value === null ? [] : [node.radiusMm])));
      for (const band of banding.bands.slice(1)) {
        for (const radiusMm of contourRadii(profile, band.min)) breaks.add(radiusMm);
      }
      const radii = [...breaks].sort((a, b) => a - b);
      return radii.slice(1).flatMap((outer, i) => {
        const reading = readRadialProfile(profile, (radii[i] + outer) / 2);
        if (!reading) return [];
        const { position } = fieldMapBandAt(banding.bands, reading.value);
        return [
          { radiusMm: radii[i], position },
          { radiusMm: outer, position },
        ];
      });
    }
    const stops = profile.nodes.flatMap((node) =>
      node.value === null ? [] : [{ radiusMm: node.radiusMm, position: rampPosition(node.value, fillDomain) }],
    );
    // The ramp bends at each of its stops, so a segment that crosses one needs a gradient stop there too.
    fillRamp.slice(1, -1).forEach((_, i) => {
      const position = (i + 1) / (fillRamp.length - 1);
      const level = fillDomain.min + (fillDomain.max - fillDomain.min) * position;
      for (const radiusMm of contourRadii(profile, level)) stops.push({ radiusMm, position });
    });
    return stops.sort((a, b) => a.radiusMm - b.radiusMm);
  })();

  const levels = lines?.profile ? fieldMapContours(lines.metric, lines.profile, detail) : null;
  const contours =
    levels?.levels.flatMap(({ level, index }) =>
      contourRadii(lines!.profile!, level).map((radiusMm) => ({ level, index, radiusMm })),
    ) ?? [];
  const contourLabel = lines && levels ? fieldMapContourFormatter(lines.metric, levels) : null;
  const indexContours = contours.filter((contour) => contour.index);
  // Rings that only cross the frame's corners are labelled toward a corner, after the fixed directions.
  const cornerAngles = frame.rect
    ? [-1, 1].flatMap((sx) =>
        [-1, 1].map((sy) => Math.atan2(sy * (heightMm / 2) - frame.axis.yMm, sx * (widthMm / 2) - frame.axis.xMm)),
      )
    : [];
  const labelAngles = [...LABEL_ANGLES_DEG.map((degrees) => (degrees * Math.PI) / 180), ...cornerAngles];
  const labels = indexContours.flatMap(({ level, radiusMm }, i) => {
    const text = contourLabel!(level);
    const width = text.length * 5.2 + 6;
    const fixed = LABEL_ANGLES_DEG.length;
    for (let k = 0; k < labelAngles.length; k++) {
      const angle = labelAngles[k < fixed ? (i + k) % fixed : k];
      const ringX = axisX + radiusMm * scale * Math.cos(angle);
      const ringY = axisY + radiusMm * scale * Math.sin(angle);
      // Without a rectangle the label must sit on its ring; with one it may be nudged inside the border.
      const px = frame.rect ? Math.min(VB_W - PAD - width / 2 - 1, Math.max(PAD + width / 2 + 1, ringX)) : ringX;
      const py = frame.rect ? Math.min(vbH - PAD - 8, Math.max(PAD + 8, ringY)) : ringY;
      const nudge = Math.hypot(px - ringX, py - ringY);
      const allowed = k < fixed ? LABEL_MAX_NUDGE : CORNER_LABEL_MAX_NUDGE;
      if (frame.rect ? nudge <= allowed : inFrame(px, py, width / 2 + 1)) {
        return [{ key: `${level}/${radiusMm}`, text, width, px, py }];
      }
    }
    return [];
  });

  const clip = frame.rect ? (
    <rect x={PAD} y={PAD} width={widthMm * scale} height={heightMm * scale} rx={2} />
  ) : (
    <circle cx={axisX} cy={axisY} r={extentMm * scale} />
  );
  const probeRadius = probe ? probe.radiusMm * scale : null;
  const probeX = probe ? axisX + probe.radiusMm * scale * Math.cos(probe.angleRad) : 0;
  const probeY = probe ? axisY + probe.radiusMm * scale * Math.sin(probe.angleRad) : 0;
  // This map's own values at the probed radius; one measure drawn as both layers is read once.
  const readings = probe
    ? [lines, fill].flatMap((layer, i, all) => {
        if (!layer?.profile || all.findIndex((other) => other?.metric.id === layer.metric.id) !== i) return [];
        const reading = readRadialProfile(layer.profile, probe.radiusMm);
        return [{ layer, reading }];
      })
    : [];
  const probeAngleDeg = readings.find(({ reading }) => typeof reading?.fieldAngleDeg === "number")?.reading
    ?.fieldAngleDeg;
  // The keyboard walks toward the corner farthest from the axis, the one direction that stays in the frame.
  const keyboardAngle = frame.rect
    ? Math.atan2(
        (frame.axis.yMm > 0 ? -1 : 1) * (heightMm / 2) - frame.axis.yMm,
        (frame.axis.xMm > 0 ? -1 : 1) * (widthMm / 2) - frame.axis.xMm,
      )
    : 0;

  // The optical axis can lie beyond the sensor. Start at the point where the keyboard ray enters the frame.
  const startMm = frame.rect
    ? reachMm *
      Math.max(
        0,
        (Math.abs(frame.axis.xMm) - widthMm / 2) / (Math.abs(frame.axis.xMm) + widthMm / 2),
        (Math.abs(frame.axis.yMm) - heightMm / 2) / (Math.abs(frame.axis.yMm) + heightMm / 2),
      )
    : 0;

  const probeAt = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.querySelector("svg")?.getBoundingClientRect();
    if (!rect || !(rect.width > 0)) return null;
    const px = ((event.clientX - rect.left) * VB_W) / rect.width;
    const py = ((event.clientY - rect.top) * vbH) / rect.height;
    if (!inFrame(px, py, 0)) return null;
    return { radiusMm: Math.hypot(px - axisX, py - axisY) / scale, angleRad: Math.atan2(py - axisY, px - axisX) };
  };
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const at = probeAt(event);
    if (!at) return;
    // A touch pins where it lands; a click pins the reading, and a second click lets it follow the pointer again.
    onProbe({ ...at, pinned: event.pointerType === "mouse" ? !probe?.pinned : true });
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const touch = event.pointerType !== "mouse";
    if (probe?.pinned && !touch && event.buttons === 0) return;
    const at = probeAt(event);
    if (at) onProbe({ ...at, pinned: touch || (probe?.pinned ?? false) });
    else if (!probe?.pinned) onProbe(null);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") return onProbe(null);
    const step = ({ ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 } as Record<string, number>)[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (probe?.radiusMm ?? startMm) + (step * (reachMm - startMm)) / PROBE_STEPS;
    onProbe({ radiusMm: Math.min(reachMm, Math.max(startMm, next)), angleRad: keyboardAngle, pinned: true });
  };

  return (
    <div
      tabIndex={0}
      role="group"
      aria-label={msg("fieldMap.labelKeys", { label: ariaLabel })}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerLeave={() => (probe?.pinned ? undefined : onProbe(null))}
      onKeyDown={onKeyDown}
      // Vertical swipes still scroll the drawer; a tap or a sideways drag reads the map.
      style={{ position: "relative", outlineOffset: 2, touchAction: "pan-y", cursor: "crosshair" }}
    >
      <svg viewBox={`0 0 ${VB_W} ${vbH}`} width="100%" role="img" aria-label={ariaLabel} style={{ display: "block" }}>
        <defs>
          <clipPath id={`${id}clip`}>{clip}</clipPath>
          <pattern id={`${id}hatch`} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={6} height={6} fill={t.panelBg} />
            <line x1={0} y1={0} x2={0} y2={6} stroke={t.axis} strokeWidth={2} />
          </pattern>
          {gradientStops.length ? (
            <radialGradient
              id={`${id}fill`}
              gradientUnits="userSpaceOnUse"
              cx={axisX}
              cy={axisY}
              r={gradientRadiusMm * scale}
            >
              {gradientStops.map((stop, i) => (
                <stop
                  key={i}
                  offset={Math.min(1, stop.radiusMm / gradientRadiusMm)}
                  stopColor={rampColor(fillRamp, stop.position)}
                />
              ))}
            </radialGradient>
          ) : null}
        </defs>
        <g clipPath={`url(#${id}clip)`}>
          {/* Hatch shows wherever no sample covers the frame. */}
          <rect x={0} y={0} width={VB_W} height={vbH} fill={`url(#${id}hatch)`} />
          {fill?.profile && gradientStops.length ? (
            <path
              d={annuli(fill.profile)}
              fill={`url(#${id}fill)`}
              fillRule="evenodd"
              opacity={fill.stale ? 0.5 : 1}
              data-layer="fill"
              data-shading={shading}
            />
          ) : lines?.profile ? (
            <path d={annuli(lines.profile)} fill={t.bg} fillRule="evenodd" />
          ) : null}
          <g opacity={lines?.stale ? 0.5 : 1} data-layer="lines">
            {/* Finer lines sit under the index lines and carry no label. */}
            {contours
              .filter((contour) => !contour.index)
              .map(({ level, radiusMm }) => (
                <g key={`${level}/${radiusMm}`} data-contour="line">
                  <circle
                    cx={axisX}
                    cy={axisY}
                    r={radiusMm * scale}
                    fill="none"
                    stroke={t.panelBg}
                    strokeWidth={1.8}
                    opacity={0.4}
                  />
                  <circle
                    cx={axisX}
                    cy={axisY}
                    r={radiusMm * scale}
                    fill="none"
                    stroke={t.value}
                    strokeWidth={0.55}
                    opacity={0.85}
                  />
                </g>
              ))}
            {indexContours.map(({ level, radiusMm }) => (
              <g key={`${level}/${radiusMm}`} data-contour="index">
                <circle
                  cx={axisX}
                  cy={axisY}
                  r={radiusMm * scale}
                  fill="none"
                  stroke={t.panelBg}
                  strokeWidth={3}
                  opacity={0.7}
                />
                <circle cx={axisX} cy={axisY} r={radiusMm * scale} fill="none" stroke={t.value} strokeWidth={1.1} />
              </g>
            ))}
            {labels.map((label) => (
              <g key={label.key}>
                <rect
                  x={label.px - label.width / 2}
                  y={label.py - 6.5}
                  width={label.width}
                  height={13}
                  rx={3}
                  fill={t.panelBg}
                  opacity={0.88}
                />
                <text x={label.px} y={label.py + 3.2} textAnchor="middle" fontSize={9} fill={t.value}>
                  {label.text}
                </text>
              </g>
            ))}
          </g>
          {probeRadius !== null && probeRadius > 0 ? (
            <g fill="none" data-layer="probe">
              <circle cx={axisX} cy={axisY} r={probeRadius} stroke={t.panelBg} strokeWidth={3} opacity={0.6} />
              <circle
                cx={axisX}
                cy={axisY}
                r={probeRadius}
                stroke={t.sliderAccent}
                strokeWidth={1.4}
                strokeDasharray={probe?.pinned ? undefined : "4 3"}
              />
              <circle cx={probeX} cy={probeY} r={4.2} fill={t.panelBg} stroke="none" />
              <circle cx={probeX} cy={probeY} r={2.8} fill={t.sliderAccent} stroke="none" />
            </g>
          ) : null}
          <path
            d={`M${axisX - 5},${axisY}h10M${axisX},${axisY - 5}v10`}
            stroke={t.value}
            strokeWidth={1}
            opacity={0.8}
          />
        </g>
        <g fill="none" stroke={t.muted} strokeWidth={1} opacity={0.8}>
          {clip}
        </g>
      </svg>
      {probe && readings.length ? (
        // The label slides across its own width with the point, so it stays inside the map at either edge. The
        // readout under the map announces the same values, so this copy is hidden from assistive technology.
        <div
          aria-hidden="true"
          data-layer="probe-label"
          style={{
            position: "absolute",
            left: `${(Math.min(VB_W - PAD, Math.max(PAD, probeX)) / VB_W) * 100}%`,
            top: `${(Math.min(vbH - PAD, Math.max(PAD, probeY)) / vbH) * 100}%`,
            transform: `translate(${-Math.min(100, Math.max(0, (probeX / VB_W) * 100))}%, ${probeY > vbH / 2 ? `calc(-100% - ${TIP_GAP}px)` : `${TIP_GAP}px`})`,
            pointerEvents: "none",
            whiteSpace: "nowrap",
            background: t.panelBg,
            color: t.value,
            border: `1px solid ${probe.pinned ? t.sliderAccent : t.toggleBorder}`,
            borderRadius: 6,
            padding: "4px 7px",
            fontSize: 11,
            lineHeight: 1.45,
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.28)",
          }}
        >
          <div style={{ color: t.muted, fontSize: 10 }}>
            {typeof probeAngleDeg === "number"
              ? msg("fieldMap.read.distanceAngle", {
                  distance: probe.radiusMm.toFixed(1),
                  angle: probeAngleDeg.toFixed(1),
                })
              : msg("fieldMap.read.distance", { distance: probe.radiusMm.toFixed(1) })}
          </div>
          {readings.map(({ layer, reading }) => (
            <div key={layer.metric.id}>
              <span style={{ color: t.muted }}>{`${layer.label}: `}</span>
              <strong>
                {reading ? formatFieldMapValue(layer.metric, reading.value, true) : msg("fieldMap.read.noSample")}
              </strong>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

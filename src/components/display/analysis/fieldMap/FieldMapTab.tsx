/**
 * FieldMapTab — analysis drawer tab that draws field measures across the image frame.
 *
 * Two measures can be read at once: one as contour rings and one as a colour fill, overlaid on one frame or on two
 * frames side by side. The values are the other tabs' own results (see `fieldMapMetrics.ts`).
 */

import { useState, type CSSProperties } from "react";
import {
  fieldMapFrame,
  readRadialProfile,
  type AnalysisComputationContext,
  type FieldMapFrame,
} from "../../../../optics/analysis.js";
import { stopInnerBlockedSemiDiameter } from "../../../../optics/optics.js";
import type { PreparedOpticalState } from "../../../../optics/types.js";
import type { RuntimeLens } from "../../../../types/optics.js";
import type { Theme } from "../../../../types/theme.js";
import { MTF_CHART_FREQUENCIES, type MtfChartFrequency } from "../../../../utils/state/mtfPreferences.js";
import {
  FIELD_MAP_DETAILS,
  FIELD_MAP_PALETTES,
  FIELD_MAP_SCALES,
  FIELD_MAP_SHADINGS,
  isFieldMapMetricId,
  type FieldMapDetail,
  type FieldMapLayout,
  type FieldMapPalette,
  type FieldMapScale,
  type FieldMapShading,
  type FieldMapView,
} from "../../../../utils/state/fieldMapUrlState.js";
import { useFieldMapView } from "../../../../utils/state/useFieldMapView.js";
import type { AnalysisDrawerInputs } from "../../../layout/lensDiagram/analysisTabRenderers.js";
import { AnalysisEmptyState } from "../analysisUi.js";
import { formatCompactTick, formatTickAtSpacing } from "../charts/chartMath.js";
import MtfDataWarning from "../mtf/MtfDataWarning.js";
import FieldMapOrientation, { mapAxis } from "./FieldMapOrientation.js";
import FieldMapSvg, { type FieldMapProbe } from "./FieldMapSvg.js";
import { fieldMapRamp, rampColor, rampPosition } from "./fieldMapColor.js";
import {
  FIELD_MAP_METRICS,
  fieldMapBands,
  fieldMapContours,
  fieldMapDomain,
  fieldMapMetric,
  formatFieldMapValue,
  type FieldMapMetricId,
} from "./fieldMapMetrics.js";
import useFieldMapLayers, { type FieldMapLayer } from "./useFieldMapLayers.js";
import { msg } from "../../../../i18n/viewerMsg.js";

export interface FieldMapTabProps {
  L: RuntimeLens;
  t: Theme;
  preparedState: PreparedOpticalState;
  analysisContext?: AnalysisComputationContext;
  inputs: AnalysisDrawerInputs;
}

const CYLINDER_NOTE = msg("fieldMap.cylinder");
const HELP = msg("fieldMap.help");

const DETAIL_LABELS: Record<FieldMapDetail, string> = {
  coarse: msg("fieldMap.detail.coarse"),
  standard: msg("fieldMap.detail.standard"),
  fine: msg("fieldMap.detail.fine"),
  finest: msg("fieldMap.detail.finest"),
};
const SHADING_LABELS: Record<FieldMapShading, string> = {
  smooth: msg("fieldMap.shading.smooth"),
  bands: msg("fieldMap.shading.bands"),
};
const PALETTE_LABELS: Record<FieldMapPalette, string> = {
  theme: msg("fieldMap.palette.theme"),
  viridis: msg("fieldMap.palette.viridis"),
  heat: msg("fieldMap.palette.heat"),
  gray: msg("fieldMap.palette.gray"),
};
const SCALE_LABELS: Record<FieldMapScale, string> = {
  full: msg("fieldMap.scale.full"),
  fit: msg("fieldMap.scale.fit"),
};

function frameCaption(frame: FieldMapFrame): string {
  return frame.rect
    ? msg("fieldMap.frame", { width: frame.rect.widthMm, height: frame.rect.heightMm })
    : msg("fieldMap.noFrame");
}

export default function FieldMapTab({ L, t, preparedState, analysisContext, inputs }: FieldMapTabProps) {
  const [view, updateView] = useFieldMapView();
  const { lines: linesId, fill: fillId, layout, mtfFrequency, detail, shading, palette, scale } = view;
  const [photo, setPhoto] = useState(true);
  const [probe, setProbe] = useState<FieldMapProbe | null>(null);

  const cylindrical = L.imageSurface?.kind === "cylindrical";
  const {
    layers: [lines, fill],
    mtfWarning,
    shiftAxis,
  } = useFieldMapLayers(
    { L, preparedState, analysisContext, inputs },
    cylindrical ? [null, null] : [linesId, fillId],
    mtfFrequency,
  );
  const frame = fieldMapFrame(L.source.catalog.imageFormat, shiftAxis ? mapAxis(shiftAxis, photo) : undefined);
  // One measure chosen for both lines and colour is one layer for the notes and the readout.
  const layers = [lines, fill].filter(
    (layer, i, all): layer is FieldMapLayer =>
      layer !== null && all.findIndex((other) => other?.metric.id === layer.metric.id) === i,
  );
  const drawable = layers.some((layer) => layer.profile);
  const usesMtf = [linesId, fillId].some((id) => id === "mtfSagittal" || id === "mtfTangential");
  const obstructedStop = stopInnerBlockedSemiDiameter(L) > 0;

  const selectStyle: CSSProperties = {
    background: t.toggleBg,
    color: t.value,
    border: `1px solid ${t.toggleBorder}`,
    borderRadius: 6,
    fontFamily: "inherit",
    fontSize: 11,
    padding: "3px 6px",
    maxWidth: "100%",
  };
  const labelStyle: CSSProperties = { display: "flex", alignItems: "center", gap: 6, color: t.muted, fontSize: 11 };
  const metricSelect = (
    label: string,
    value: FieldMapMetricId | null,
    onChange: (id: FieldMapMetricId | null) => void,
  ) => (
    <label style={labelStyle}>
      <span>{label}</span>
      <select
        value={value ?? ""}
        onChange={(event) => onChange(isFieldMapMetricId(event.target.value) ? event.target.value : null)}
        style={selectStyle}
      >
        <option value="">{msg("fieldMap.none")}</option>
        {FIELD_MAP_METRICS.map((metric) => (
          <option key={metric.id} value={metric.id}>
            {fieldMapMetric(metric.id, obstructedStop).label}
          </option>
        ))}
      </select>
    </label>
  );
  const layoutButton = (value: FieldMapLayout, label: string) => {
    const active = layout === value;
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={() => updateView({ layout: value })}
        style={{
          cursor: "pointer",
          fontFamily: "inherit",
          fontSize: 10,
          letterSpacing: "0.06em",
          padding: "4px 9px",
          borderRadius: 6,
          border: `1px solid ${active ? t.toggleActiveBorder : t.toggleBorder}`,
          background: active ? t.toggleActiveBg : t.toggleBg,
          color: active ? t.toggleActiveText : t.muted,
        }}
      >
        {label}
      </button>
    );
  };
  const mapLabel = (shown: readonly (FieldMapLayer | null)[]) => {
    const [a = "", b] = shown.flatMap((layer) => (layer?.profile ? [layer.label] : []));
    return b ? msg("fieldMap.labelBoth", { a, b }) : msg("fieldMap.label", { measure: a });
  };
  const map = (mapLines: FieldMapLayer | null, mapFill: FieldMapLayer | null, caption?: string) => (
    <figure style={{ margin: 0, flex: "1 1 240px", minWidth: 0, maxWidth: layout === "side" ? 320 : 400 }}>
      <FieldMapSvg
        frame={frame}
        lines={mapLines?.profile ? mapLines : null}
        fill={mapFill?.profile ? mapFill : null}
        detail={detail}
        shading={shading}
        palette={palette}
        scale={scale}
        t={t}
        probe={probe}
        onProbe={setProbe}
        ariaLabel={mapLabel([mapLines, mapFill])}
      />
      {caption ? <figcaption style={{ color: t.muted, fontSize: 10, marginTop: 3 }}>{caption}</figcaption> : null}
    </figure>
  );

  return (
    <section style={{ color: t.value, fontSize: 12 }} aria-label={msg("fieldMap.title")}>
      <h3 style={{ margin: "0 0 4px", fontSize: 14 }}>{msg("fieldMap.title")}</h3>
      <p style={{ color: t.muted, fontSize: 10.5, margin: "0 0 8px", lineHeight: 1.5 }}>{HELP}</p>
      {cylindrical ? (
        <AnalysisEmptyState t={t}>{CYLINDER_NOTE}</AnalysisEmptyState>
      ) : (
        <>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px", alignItems: "center", marginBottom: 8 }}>
            {metricSelect(msg("fieldMap.lines"), linesId, (lines) => updateView({ lines }))}
            {metricSelect(msg("fieldMap.color"), fillId, (fill) => updateView({ fill }))}
            {fillId ? (
              <label style={labelStyle}>
                <span>{msg("fieldMap.shading")}</span>
                <select
                  value={shading}
                  onChange={(event) =>
                    updateView({ shading: FIELD_MAP_SHADINGS.find((value) => value === event.target.value) ?? shading })
                  }
                  style={selectStyle}
                >
                  {FIELD_MAP_SHADINGS.map((value) => (
                    <option key={value} value={value}>
                      {SHADING_LABELS[value]}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            {fillId ? (
              <label style={labelStyle}>
                <span>{msg("fieldMap.palette")}</span>
                <select
                  value={palette}
                  onChange={(event) =>
                    updateView({ palette: FIELD_MAP_PALETTES.find((value) => value === event.target.value) ?? palette })
                  }
                  style={selectStyle}
                >
                  {FIELD_MAP_PALETTES.map((value) => (
                    <option key={value} value={value}>
                      {PALETTE_LABELS[value]}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            {/* Only a bounded measure has a full scale to fit inside; the others already span their own range. */}
            {fill?.metric.domain ? (
              <label style={labelStyle}>
                <span>{msg("fieldMap.scale")}</span>
                <select
                  value={scale}
                  onChange={(event) =>
                    updateView({ scale: FIELD_MAP_SCALES.find((value) => value === event.target.value) ?? scale })
                  }
                  style={selectStyle}
                >
                  {FIELD_MAP_SCALES.map((value) => (
                    <option key={value} value={value}>
                      {SCALE_LABELS[value]}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            {linesId || (fillId && shading === "bands") ? (
              <label style={labelStyle}>
                <span>{msg("fieldMap.detail")}</span>
                <select
                  value={detail}
                  onChange={(event) =>
                    updateView({ detail: FIELD_MAP_DETAILS.find((value) => value === event.target.value) ?? detail })
                  }
                  style={selectStyle}
                >
                  {FIELD_MAP_DETAILS.map((value) => (
                    <option key={value} value={value}>
                      {DETAIL_LABELS[value]}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            {shiftAxis && (
              <FieldMapOrientation
                t={t}
                photo={photo}
                onChange={(value) => {
                  setPhoto(value);
                  setProbe(null);
                }}
              />
            )}
            {usesMtf ? (
              <label style={labelStyle}>
                <span>{msg("fieldMap.mtfAt")}</span>
                <select
                  value={mtfFrequency}
                  onChange={(event) => updateView({ mtfFrequency: Number(event.target.value) as MtfChartFrequency })}
                  style={selectStyle}
                >
                  {MTF_CHART_FREQUENCIES.map((frequency) => (
                    <option key={frequency} value={frequency}>{`${frequency} lp/mm`}</option>
                  ))}
                </select>
              </label>
            ) : null}
            <div
              role="group"
              aria-label={msg("fieldMap.layout")}
              style={{ display: "flex", gap: 4, marginLeft: "auto" }}
            >
              {layoutButton("overlay", msg("fieldMap.layout.overlay"))}
              {layoutButton("side", msg("fieldMap.layout.side"))}
            </div>
          </div>

          {/* An MTF profile arrives from the axis outward. Its temporary hatching can look like a coverage limit. */}
          {layers.map((layer) =>
            layer.note || (layer.pending && (!layer.profile || layer.metric.family === "mtf")) ? (
              <p key={layer.metric.id} style={{ color: t.muted, fontSize: 10.5, margin: "0 0 6px" }}>
                {msg("fieldMap.note", { measure: layer.label, note: layer.note ?? msg("charts.calculating") })}
              </p>
            ) : null,
          )}

          {drawable ? (
            <>
              {/* An MTF layer is disclosed as on the MTF tab: covered until its data warning is dismissed. */}
              <MtfDataWarning
                limitations={mtfWarning?.limitations ?? []}
                acknowledged={mtfWarning?.acknowledged ?? true}
                onAcknowledge={mtfWarning?.acknowledge ?? (() => undefined)}
                t={t}
              >
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
                  {layout === "overlay" || !(lines?.profile && fill?.profile) ? (
                    map(lines, fill)
                  ) : (
                    <>
                      {map(lines, null, msg("fieldMap.captionLines", { measure: lines.label }))}
                      {map(null, fill, msg("fieldMap.captionColor", { measure: fill.label }))}
                    </>
                  )}
                </div>
                <FieldMapLegend lines={lines} fill={fill} view={view} t={t} />
                <FieldMapReadout layers={layers} probe={probe} onClear={() => setProbe(null)} t={t} />
              </MtfDataWarning>
              <p style={{ color: t.muted, fontSize: 10, margin: "6px 0 0" }}>
                {shiftAxis
                  ? msg("fieldMap.frameShift", {
                      frame: frameCaption(frame),
                      shift: msg(photo ? "fieldMap.photoNote" : "fieldMap.shift"),
                    })
                  : frameCaption(frame)}
              </p>
            </>
          ) : null}
        </>
      )}
    </section>
  );
}

function bandsLabel(measure: string, step: string | null, fitted: boolean): string {
  if (step) return msg(fitted ? "fieldMap.key.bandsFitted" : "fieldMap.key.bands", { measure, step });
  return fitted ? msg("fieldMap.key.fitted", { measure }) : measure;
}

function contoursLabel(measure: string, step: string | null, fine: string | null): string {
  if (!step) return msg("fieldMap.key.contours", { measure });
  return fine
    ? msg("fieldMap.key.contoursFiner", { measure, step, fine })
    : msg("fieldMap.key.contoursEvery", { measure, step });
}

/** Colour scale and contour key for the layers on screen. */
export function FieldMapLegend({
  lines,
  fill,
  view: { detail, shading, palette, scale },
  t,
}: {
  lines: FieldMapLayer | null;
  fill: FieldMapLayer | null;
  view: FieldMapView;
  t: Theme;
}) {
  const spacing = lines?.profile ? fieldMapContours(lines.metric, lines.profile, detail) : null;
  const step = (layer: FieldMapLayer, value: number, contour = false) => {
    const text = contour && value < 0.01 ? formatTickAtSpacing(value, value) : formatCompactTick(value);
    return `${text}${layer.metric.unit === "%" ? "%" : layer.metric.unit ? ` ${layer.metric.unit}` : ""}`;
  };
  const domain = fill?.profile ? fieldMapDomain(fill.metric, fill.profile, scale) : null;
  const ramp = fieldMapRamp(t, palette, fill?.metric.signed ?? false);
  const banding = fill?.profile && shading === "bands" ? fieldMapBands(fill.metric, fill.profile, detail, scale) : null;
  // A fitted scale no longer compares between lenses, so the key says so.
  const fitted = !!fill?.metric.domain && scale === "fit";
  // The scale bar repeats the map's shading: the ramp, or one flat block per band.
  const percent = (value: number) => (domain ? `${(rampPosition(value, domain) * 100).toFixed(2)}%` : "0%");
  const scaleStops = banding
    ? banding.bands.map((band) => `${rampColor(ramp, band.position)} ${percent(band.min)} ${percent(band.max)}`)
    : ramp.map((_, i) => rampColor(ramp, i / (ramp.length - 1)));
  const itemStyle: CSSProperties = { display: "flex", alignItems: "center", gap: 6 };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", color: t.muted, fontSize: 10.5, marginTop: 8 }}>
      {fill && domain ? (
        <span style={itemStyle}>
          <span>{formatFieldMapValue(fill.metric, domain.min, true)}</span>
          <span
            aria-hidden="true"
            style={{
              width: 96,
              height: 9,
              borderRadius: 2,
              border: `1px solid ${t.toggleBorder}`,
              background: `linear-gradient(to right, ${scaleStops.join(", ")})`,
            }}
          />
          <span>{formatFieldMapValue(fill.metric, domain.max, true)}</span>
          <span>{bandsLabel(fill.label, banding?.step ? step(fill, banding.step) : null, fitted)}</span>
        </span>
      ) : null}
      {lines?.profile ? (
        <span style={itemStyle}>
          <span aria-hidden="true" style={{ width: 18, borderTop: `2px solid ${t.value}` }} />
          <span>
            {contoursLabel(
              lines.label,
              spacing?.indexStep ? step(lines, spacing.indexStep, true) : null,
              spacing && spacing.lineStep < spacing.indexStep ? step(lines, spacing.lineStep, true) : null,
            )}
          </span>
        </span>
      ) : null}
    </div>
  );
}

/** Values of every layer at the probed radius, with the way to release a pinned reading. */
export function FieldMapReadout({
  layers,
  probe,
  onClear,
  t,
}: {
  layers: FieldMapLayer[];
  probe: FieldMapProbe | null;
  onClear: () => void;
  t: Theme;
}) {
  const probeMm = probe?.radiusMm ?? null;
  const readings = layers.map((layer) => ({
    layer,
    reading: probeMm !== null && layer.profile ? readRadialProfile(layer.profile, probeMm) : null,
  }));
  const angle = readings.find(({ reading }) => typeof reading?.fieldAngleDeg === "number")?.reading?.fieldAngleDeg;
  return (
    <div
      aria-live="polite"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "2px 14px",
        fontSize: 12,
        marginTop: 8,
        minHeight: 22,
      }}
    >
      {probeMm === null ? (
        <span style={{ color: t.muted }}>{msg("fieldMap.read.help")}</span>
      ) : (
        <>
          <span>{msg("fieldMap.read.distance", { distance: probeMm.toFixed(1) })}</span>
          {typeof angle === "number" ? <span>{msg("fieldMap.read.angle", { angle: angle.toFixed(1) })}</span> : null}
          {readings.map(({ layer, reading }) => (
            <span key={layer.metric.id}>
              <span style={{ color: t.muted }}>{`${layer.label}: `}</span>
              <strong>
                {reading ? formatFieldMapValue(layer.metric, reading.value, true) : msg("fieldMap.read.noSample")}
              </strong>
            </span>
          ))}
          {probe?.pinned ? (
            <button
              type="button"
              onClick={onClear}
              style={{
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 10,
                letterSpacing: "0.06em",
                padding: "3px 8px",
                borderRadius: 6,
                border: `1px solid ${t.toggleBorder}`,
                background: t.toggleBg,
                color: t.muted,
              }}
            >
              {msg("fieldMap.read.clear")}
            </button>
          ) : null}
        </>
      )}
    </div>
  );
}

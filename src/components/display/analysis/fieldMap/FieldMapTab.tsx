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
import type { PreparedOpticalState } from "../../../../optics/types.js";
import type { RuntimeLens } from "../../../../types/optics.js";
import type { Theme } from "../../../../types/theme.js";
import { MTF_CHART_FREQUENCIES, type MtfChartFrequency } from "../../../../utils/state/mtfPreferences.js";
import {
  FIELD_MAP_DETAILS,
  isFieldMapMetricId,
  type FieldMapDetail,
  type FieldMapLayout,
} from "../../../../utils/state/fieldMapUrlState.js";
import { useFieldMapView } from "../../../../utils/state/useFieldMapView.js";
import { textRun } from "../../../../utils/text.js";
import type { AnalysisDrawerInputs } from "../../../layout/lensDiagram/analysisTabRenderers.js";
import { AnalysisEmptyState } from "../analysisUi.js";
import { formatCompactTick } from "../charts/chartMath.js";
import MtfDataWarning from "../mtf/MtfDataWarning.js";
import FieldMapSvg from "./FieldMapSvg.js";
import { rampColor } from "./fieldMapColor.js";
import {
  FIELD_MAP_METRICS,
  fieldMapContours,
  fieldMapDomain,
  formatFieldMapValue,
  type FieldMapMetricId,
} from "./fieldMapMetrics.js";
import useFieldMapLayers, { type FieldMapLayer } from "./useFieldMapLayers.js";

export interface FieldMapTabProps {
  L: RuntimeLens;
  t: Theme;
  preparedState: PreparedOpticalState;
  analysisContext?: AnalysisComputationContext;
  inputs: AnalysisDrawerInputs;
}

const CYLINDER_NOTE =
  "The field map is not available for a cylindrical image surface: its field is not the same in every direction around the axis.";
const HELP =
  "Each measure is its own tab's curve, revolved about the optical axis and cropped by the frame. Rings mark round values of the first measure, with Detail setting how closely they are spaced; color shows the second. Hatched areas have no sample.";

const DETAIL_LABELS: Record<FieldMapDetail, string> = {
  coarse: "Coarse",
  standard: "Standard",
  fine: "Fine",
  finest: "Finest",
};
const SHIFT_CAPTION =
  "Shift applied: values are the moved tabs' fixed-sensor results, drawn about the shifted optical axis.";

function frameCaption(frame: FieldMapFrame): string {
  return frame.rect
    ? `${frame.rect.widthMm} × ${frame.rect.heightMm} mm frame`
    : "No declared format: image circle to the last sampled field";
}

export default function FieldMapTab({ L, t, preparedState, analysisContext, inputs }: FieldMapTabProps) {
  const [{ lines: linesId, fill: fillId, layout, mtfFrequency, detail }, updateView] = useFieldMapView();
  const [probeMm, setProbeMm] = useState<number | null>(null);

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
  const frame = fieldMapFrame(L.source.catalog.imageFormat, shiftAxis ?? undefined);
  const layers = [lines, fill].filter((layer): layer is FieldMapLayer => layer !== null);
  const drawable = layers.some((layer) => layer.profile);
  const usesMtf = [linesId, fillId].some((id) => id === "mtfSagittal" || id === "mtfTangential");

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
        <option value="">None</option>
        {FIELD_MAP_METRICS.map((metric) => (
          <option key={metric.id} value={metric.id}>
            {metric.label}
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
  const mapLabel = (shown: readonly (FieldMapLayer | null)[]) =>
    `Field map of ${shown
      .flatMap((layer) => (layer?.profile ? [layer.label] : []))
      .join(" and ")} across the image frame`;
  const map = (mapLines: FieldMapLayer | null, mapFill: FieldMapLayer | null, caption?: string) => (
    <figure style={{ margin: 0, flex: "1 1 240px", minWidth: 0, maxWidth: layout === "side" ? 320 : 400 }}>
      <FieldMapSvg
        frame={frame}
        lines={mapLines?.profile ? mapLines : null}
        fill={mapFill?.profile ? mapFill : null}
        detail={detail}
        t={t}
        probeMm={probeMm}
        onProbe={setProbeMm}
        ariaLabel={mapLabel([mapLines, mapFill])}
      />
      {caption ? <figcaption style={{ color: t.muted, fontSize: 10, marginTop: 3 }}>{caption}</figcaption> : null}
    </figure>
  );

  return (
    <section style={{ color: t.value, fontSize: 12 }} aria-label="Field map">
      <h3 style={{ margin: "0 0 4px", fontSize: 14 }}>Field map</h3>
      <p style={{ color: t.muted, fontSize: 10.5, margin: "0 0 8px", lineHeight: 1.5 }}>{HELP}</p>
      {cylindrical ? (
        <AnalysisEmptyState t={t}>{CYLINDER_NOTE}</AnalysisEmptyState>
      ) : (
        <>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px", alignItems: "center", marginBottom: 8 }}>
            {metricSelect("Lines", linesId, (lines) => updateView({ lines }))}
            {linesId ? (
              <label style={labelStyle}>
                <span>Detail</span>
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
            {metricSelect("Color", fillId, (fill) => updateView({ fill }))}
            {usesMtf ? (
              <label style={labelStyle}>
                <span>MTF at</span>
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
            <div role="group" aria-label="Map layout" style={{ display: "flex", gap: 4, marginLeft: "auto" }}>
              {layoutButton("overlay", "OVERLAY")}
              {layoutButton("side", "SIDE BY SIDE")}
            </div>
          </div>

          {layers.map((layer) =>
            layer.note || (layer.pending && !layer.profile) ? (
              <p key={layer.metric.id} style={{ color: t.muted, fontSize: 10.5, margin: "0 0 6px" }}>
                {textRun(layer.label, ": ", layer.note ?? "Calculating…")}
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
                      {map(lines, null, `Lines: ${lines.label}`)}
                      {map(null, fill, `Color: ${fill.label}`)}
                    </>
                  )}
                </div>
                <FieldMapLegend lines={lines} fill={fill} detail={detail} t={t} />
                <FieldMapReadout layers={layers} probeMm={probeMm} t={t} />
              </MtfDataWarning>
              <p style={{ color: t.muted, fontSize: 10, margin: "6px 0 0" }}>
                {shiftAxis ? `${frameCaption(frame)}. ${SHIFT_CAPTION}` : frameCaption(frame)}
              </p>
            </>
          ) : null}
        </>
      )}
    </section>
  );
}

/** Colour scale and contour key for the layers on screen. */
function FieldMapLegend({
  lines,
  fill,
  detail,
  t,
}: {
  lines: FieldMapLayer | null;
  fill: FieldMapLayer | null;
  detail: FieldMapDetail;
  t: Theme;
}) {
  const spacing = lines?.profile ? fieldMapContours(lines.metric, lines.profile, detail) : null;
  const step = (value: number) =>
    `${formatCompactTick(value)}${lines?.metric.unit === "%" ? "%" : lines?.metric.unit ? ` ${lines.metric.unit}` : ""}`;
  const domain = fill?.profile ? fieldMapDomain(fill.metric, fill.profile) : null;
  const ramp = fill?.metric.signed ? t.fieldMapDivergingRamp : t.fieldMapRamp;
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
              background: `linear-gradient(to right, ${ramp.map((_, i) => rampColor(ramp, i / (ramp.length - 1))).join(", ")})`,
            }}
          />
          <span>{formatFieldMapValue(fill.metric, domain.max, true)}</span>
          <span>{fill.label}</span>
        </span>
      ) : null}
      {lines?.profile ? (
        <span style={itemStyle}>
          <span aria-hidden="true" style={{ width: 18, borderTop: `2px solid ${t.value}` }} />
          <span>
            {textRun(
              lines.label,
              spacing?.indexStep ? ` contours every ${step(spacing.indexStep)}` : " contours",
              spacing && spacing.lineStep < spacing.indexStep ? `, finer lines every ${step(spacing.lineStep)}` : "",
            )}
          </span>
        </span>
      ) : null}
    </div>
  );
}

/** Values of every layer at the radius under the pointer or keyboard cursor. */
function FieldMapReadout({ layers, probeMm, t }: { layers: FieldMapLayer[]; probeMm: number | null; t: Theme }) {
  const readings = layers.map((layer) => ({
    layer,
    reading: probeMm !== null && layer.profile ? readRadialProfile(layer.profile, probeMm) : null,
  }));
  const angle = readings.find(({ reading }) => typeof reading?.fieldAngleDeg === "number")?.reading?.fieldAngleDeg;
  return (
    <div
      aria-live="polite"
      style={{ display: "flex", flexWrap: "wrap", gap: "2px 14px", fontSize: 11, marginTop: 6, minHeight: 16 }}
    >
      {probeMm === null ? (
        <span style={{ color: t.muted }}>Hover the map, or focus it and use the arrow keys, to read values.</span>
      ) : (
        <>
          <span>{`${probeMm.toFixed(1)} mm from axis`}</span>
          {typeof angle === "number" ? <span>{`${angle.toFixed(1)}° field`}</span> : null}
          {readings.map(({ layer, reading }) => (
            <span key={layer.metric.id}>
              {textRun(
                layer.label,
                ": ",
                reading ? formatFieldMapValue(layer.metric, reading.value, true) : "no sample",
              )}
            </span>
          ))}
        </>
      )}
    </div>
  );
}

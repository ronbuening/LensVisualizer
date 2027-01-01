/** Paired MTF layers on the same frame, frequency, probe and absolute scale, including the comparison aperture. */
import { useState } from "react";
import { msg } from "../../../../i18n/viewerMsg.js";
import type { Theme } from "../../../../types/theme.js";
import type { MtfMapShiftSide, MtfResult } from "../../../../types/mtf.js";
import { mtfMapAxis } from "../../../../optics/mtf.js";
import { toggleBtn, toggleGroup } from "../../../../utils/style/styles.js";
import type { MtfChartFrequency } from "../../../../utils/state/mtfPreferences.js";
import { DEFAULT_FIELD_MAP_VIEW } from "../../../../utils/state/fieldMapUrlState.js";
import FieldMapSvg, { type FieldMapProbe } from "../fieldMap/FieldMapSvg.js";
import { FieldMapLegend, FieldMapReadout } from "../fieldMap/FieldMapTab.js";
import FieldMapOrientation, { mapAxis } from "../fieldMap/FieldMapOrientation.js";
import { fieldMapMetric, mtfFieldMapProfile } from "../fieldMap/fieldMapMetrics.js";
import type { FieldMapLayer } from "../fieldMap/useFieldMapLayers.js";
import type { MtfTabModel } from "./useMtfTabModel.js";

const view = { ...DEFAULT_FIELD_MAP_VIEW, palette: "viridis" as const };

export default function MtfFieldMap({
  model,
  frequency,
  shiftSide,
  onShiftSide,
  t,
}: {
  model: MtfTabModel;
  frequency: MtfChartFrequency;
  /** Frame side the shift acts along, as last requested; the drawn map follows its own result. */
  shiftSide: MtfMapShiftSide;
  onShiftSide: (side: MtfMapShiftSide) => void;
  t: Theme;
}) {
  const [photo, setPhoto] = useState(true);
  const [probe, setProbe] = useState<FieldMapProbe | null>(null);
  const { chartResult, comparisonShown, comparisonLabel, diagnostic } = model;
  const rect = chartResult?.support.fieldMap;
  if (!rect || !chartResult) return null;
  const frame = { rect, axis: mapAxis(mtfMapAxis(rect), photo) };
  const layer = (result: MtfResult, axis: "sagittal" | "tangential"): FieldMapLayer => {
    const metric = fieldMapMetric(axis === "sagittal" ? "mtfSagittal" : "mtfTangential");
    return {
      metric,
      label: metric.label,
      profile: mtfFieldMapProfile(result, frequency, axis, diagnostic),
      stale: false,
      pending: false,
      note: null,
    };
  };
  const row = (result: MtfResult, label: string) => {
    const layers = [layer(result, "sagittal"), layer(result, "tangential")];
    return (
      <div style={{ marginBottom: 10 }}>
        {comparisonShown && <strong>{label}</strong>}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 12 }}>
          {layers.map((fill) => (
            <div key={fill.metric.id}>
              <div style={{ margin: "4px 0" }}>{fill.label}</div>
              <FieldMapSvg
                frame={frame}
                lines={null}
                fill={fill}
                detail={view.detail}
                palette={view.palette}
                shading={view.shading}
                scale={view.scale}
                t={t}
                probe={probe}
                onProbe={setProbe}
                ariaLabel={`${label} · ${fill.label} · ${frequency} lp/mm`}
              />
            </div>
          ))}
        </div>
        <FieldMapReadout layers={layers} probe={probe} onClear={() => setProbe(null)} t={t} />
      </div>
    );
  };
  return (
    <figure aria-label={msg("fieldMap.title")} style={{ margin: "12px 0", maxWidth: 780, fontSize: 11 }}>
      <figcaption
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 6,
          flexWrap: "wrap",
          marginBottom: 8,
        }}
      >
        <strong>{`${rect.widthMm} × ${rect.heightMm} mm · ${frequency} lp/mm`}</strong>
        {rect.shiftMm !== 0 && rect.widthMm !== rect.heightMm && (
          <div role="group" aria-label={msg("mtf.mapShift.label")} style={toggleGroup(t)}>
            {(["short", "long"] as const).map((side) => (
              <button
                type="button"
                key={side}
                aria-pressed={shiftSide === side}
                style={toggleBtn(t, shiftSide === side, { hasRightBorder: side === "short", padding: "5px 9px" })}
                onClick={() => {
                  onShiftSide(side);
                  setProbe(null);
                }}
              >
                {msg(side === "short" ? "mtf.mapShift.short" : "mtf.mapShift.long")}
              </button>
            ))}
          </div>
        )}
        {rect.shiftMm !== 0 && (
          <FieldMapOrientation
            t={t}
            photo={photo}
            onChange={(value) => {
              setPhoto(value);
              setProbe(null);
            }}
          />
        )}
      </figcaption>
      {row(chartResult, msg("mtf.mainAperture"))}
      {comparisonShown && row(comparisonShown, comparisonLabel)}
      <FieldMapLegend lines={null} fill={{ ...layer(chartResult, "sagittal"), label: "MTF" }} view={view} t={t} />
      <p style={{ color: t.muted }}>{msg("fieldMap.mapHelp")}</p>
      {rect.shiftMm !== 0 && photo && <p style={{ color: t.muted }}>{msg("fieldMap.photoNote")}</p>}
    </figure>
  );
}

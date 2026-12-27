/** Both lenses' MTF values at each field or frequency, with lens B minus lens A beside them. */
import type { CSSProperties } from "react";
import type { Theme } from "../../../../types/theme.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { MTF_OVERLAY_DELTA_FLOOR, mtfOverlayRows, type MtfOverlayModel, type MtfOverlayValue } from "./mtfOverlay.js";

interface MtfComparisonTableProps {
  model: MtfOverlayModel;
  t: Theme;
}

/** Tables up to this many rows open with the chart; longer ones wait behind their summary. */
const OPEN_ROW_LIMIT = 21;

export default function MtfComparisonTable({ model, t }: MtfComparisonTableProps) {
  const sides = model.curves.map((curve) => curve.lens.side.toUpperCase());
  const sameMethod = new Set(model.curves.map(({ lens }) => lens.result.method)).size === 1;
  const cell: CSSProperties = { padding: "2px 8px", textAlign: "right", fontWeight: "normal", whiteSpace: "nowrap" };
  const head: CSSProperties = { ...cell, color: t.muted };
  const number = (value: number | null | undefined) => (typeof value === "number" ? value.toFixed(3) : "—");
  const signed = (value: number | null | undefined) =>
    typeof value === "number" ? `${value >= 0 ? "+" : "−"}${Math.abs(value).toFixed(3)}` : "—";
  const deltaStyle = (value: number | null | undefined): CSSProperties => ({
    ...cell,
    color: typeof value === "number" && Math.abs(value) >= MTF_OVERLAY_DELTA_FLOOR ? t.value : t.muted,
  });
  const axes: Array<[keyof MtfOverlayValue, string]> = [
    ["sagittal", "S"],
    ["tangential", "T"],
  ];

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 32px", color: t.value, fontSize: 11 }}>
      {model.keys.map(({ key, label }) => {
        const rows = mtfOverlayRows(model, key);
        const paired =
          sides.length > 1 && sameMethod && model.curves.every(({ series }) => series.some((item) => item.key === key));
        return (
          <details key={key} open={rows.length <= OPEN_ROW_LIMIT} style={{ minWidth: 0 }}>
            <summary style={{ cursor: "pointer", color: t.muted }}>
              {msg(paired ? "mtf.both.valuesDifference" : "mtf.both.values", { label })}
            </summary>
            <div style={{ overflowX: "auto" }}>
              <table style={{ borderCollapse: "collapse" }} aria-label={msg("mtf.both.table", { label })}>
                <thead>
                  <tr>
                    <th scope="col" style={{ ...head, textAlign: "left" }}>
                      {msg(model.view === "frequency" ? "mtf.both.frequency" : "mtf.both.field")}
                    </th>
                    {axes.flatMap(([axis, name]) => [
                      ...sides.map((side) => (
                        <th key={`${axis}/${side}`} scope="col" style={head}>{`${side} ${name}`}</th>
                      )),
                      ...(paired ? [<th key={`${axis}/delta`} scope="col" style={head}>{`Δ ${name}`}</th>] : []),
                    ])}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" style={{ ...cell, textAlign: "left" }}>
                        {row.label}
                      </th>
                      {axes.flatMap(([axis]) => [
                        ...row.values.map((value, index) => (
                          <td key={`${axis}/${sides[index]}`} style={cell}>
                            {number(value?.[axis])}
                          </td>
                        )),
                        ...(paired
                          ? [
                              <td key={`${axis}/delta`} style={deltaStyle(row.delta?.[axis])}>
                                {signed(row.delta?.[axis])}
                              </td>,
                            ]
                          : []),
                      ])}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        );
      })}
    </div>
  );
}

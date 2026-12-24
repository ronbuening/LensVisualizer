/** A metric | lens A | lens B | difference table for the comparison workspace. */
import { useContext, type CSSProperties } from "react";
import type { Theme } from "../../types/theme.js";
import { msg } from "../../i18n/viewerMsg.js";
import { ComparisonFrameLayoutContext } from "./ComparisonTabFrame.js";
import {
  formatScorecardDelta,
  formatScorecardValue,
  scorecardDeltaSignificant,
  type ScorecardRow,
} from "./scorecard.js";

interface ComparisonMetricsTableProps {
  rows: readonly ScorecardRow[];
  /** Names for the two value columns. */
  lensA: string;
  lensB: string;
  caption: string;
  t: Theme;
}

export default function ComparisonMetricsTable({ rows, lensA, lensB, caption, t }: ComparisonMetricsTableProps) {
  /* A narrow sheet has no room for the lens names in the column heads; they move to a line above the table. */
  const narrow = useContext(ComparisonFrameLayoutContext) !== "columns";
  const cell: CSSProperties = {
    padding: narrow ? "5px 6px" : "5px 12px",
    textAlign: "right",
    fontWeight: "normal",
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
    borderBottom: `1px solid ${t.panelDivider}`,
  };
  const label: CSSProperties = { ...cell, textAlign: "left", color: t.muted, whiteSpace: "normal" };
  const head: CSSProperties = { ...cell, color: t.muted, fontSize: 10, letterSpacing: "0.06em" };
  const marker = (side: "a" | "b") => (
    <span
      aria-hidden="true"
      style={{
        display: "inline-block",
        width: 8,
        height: 8,
        marginRight: 6,
        borderRadius: side === "a" ? "50%" : 1,
        background: t.compareSeries[side === "a" ? 0 : 1],
      }}
    />
  );
  const value = (row: ScorecardRow, side: "a" | "b") => {
    const reason = row.reasons?.[side];
    const text =
      row[side] === null && row.pending && !reason
        ? "…"
        : formatScorecardValue(row[side], row.format, row.digitsBySide?.[side] ?? row.digits);
    return (
      <td style={{ ...cell, color: row[side] === null ? t.muted : t.value }} title={reason}>
        {text}
      </td>
    );
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", fontSize: 12, minWidth: narrow ? "100%" : "min(100%, 520px)" }}>
        <caption
          style={{
            captionSide: "top",
            textAlign: "left",
            color: t.desc,
            fontSize: 11,
            fontWeight: 650,
            padding: "0 0 6px",
          }}
        >
          <span>{caption}</span>
          {narrow ? (
            <span style={{ display: "block", color: t.muted, fontWeight: "normal", marginTop: 2 }}>
              {`A · ${lensA} — B · ${lensB}`}
            </span>
          ) : null}
        </caption>
        <thead>
          <tr>
            <th scope="col" style={{ ...head, textAlign: "left" }}>
              {msg("compare.table.metric")}
            </th>
            <th scope="col" style={head}>
              {marker("a")}
              <span>{narrow ? "A" : `A · ${lensA}`}</span>
            </th>
            <th scope="col" style={head}>
              {marker("b")}
              <span>{narrow ? "B" : `B · ${lensB}`}</span>
            </th>
            <th scope="col" style={head}>
              Δ (B − A)
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row" style={label}>
                {row.label}
              </th>
              {value(row, "a")}
              {value(row, "b")}
              <td style={{ ...cell, color: scorecardDeltaSignificant(row) ? t.value : t.muted }}>
                {formatScorecardDelta(row)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

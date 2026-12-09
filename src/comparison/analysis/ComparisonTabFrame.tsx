/**
 * ComparisonTabFrame — the workspace's single scroller: sticky lens A / lens B column headers over aligned rows.
 *
 * Each row holds the same section of both lenses, so the two sides are read at one scroll position.
 */

import type { CSSProperties, ReactNode } from "react";
import { CompactReadouts } from "../../components/controls/DiagramHeader.js";
import { headerStrip } from "../../utils/style/styles.js";
import type { Theme } from "../../types/theme.js";
import type { ComparisonLensColumn } from "./comparisonTabs.js";

export interface ComparisonRow {
  id: string;
  a: ReactNode;
  b: ReactNode;
}

interface ComparisonTabFrameProps {
  t: Theme;
  a: ComparisonLensColumn;
  b: ComparisonLensColumn;
  rows: readonly ComparisonRow[];
}

const COLUMNS = "minmax(0, 1fr) minmax(0, 1fr)";

export default function ComparisonTabFrame({ t, a, b, rows }: ComparisonTabFrameProps) {
  const held = a.session.held || b.session.held;
  const divider = `1px solid ${t.panelDivider}`;
  const cellStyle: CSSProperties = { minWidth: 0, padding: "16px 20px", boxSizing: "border-box" };

  return (
    <div style={{ flex: "1 1 0", minHeight: 0, overflowY: "auto" }}>
      <div
        style={{
          ...headerStrip(t),
          position: "sticky",
          top: 0,
          zIndex: 3,
          display: "grid",
          gridTemplateColumns: COLUMNS,
        }}
      >
        <ColumnHeader column={a} t={t} />
        <ColumnHeader column={b} t={t} style={{ borderLeft: divider }} />
        {/* One badge for both lenses: they hold and release on the same shared slider. */}
        {held && (
          <div
            style={{
              position: "absolute",
              top: 6,
              right: 12,
              padding: "3px 8px",
              border: divider,
              borderRadius: 6,
              color: t.desc,
              background: t.panelBg,
              fontSize: 10,
              pointerEvents: "none",
            }}
          >
            Updates when the slider stops.
          </div>
        )}
      </div>
      {rows.map((row) => (
        <div key={row.id} style={{ display: "grid", gridTemplateColumns: COLUMNS }}>
          <div style={cellStyle}>{row.a}</div>
          <div style={{ ...cellStyle, borderLeft: divider }}>{row.b}</div>
        </div>
      ))}
    </div>
  );
}

/** Lens identity plus the live readouts the hidden diagram header would have shown. */
function ColumnHeader({ column, t, style }: { column: ComparisonLensColumn; t: Theme; style?: CSSProperties }) {
  const { side, feed } = column;
  return (
    <div
      role="group"
      aria-label={`Lens ${side.toUpperCase()}`}
      style={{ minWidth: 0, padding: "8px 20px", boxSizing: "border-box", ...style }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
        {/* Shape tells the lenses apart without relying on colour: A round, B square. */}
        <span
          aria-hidden="true"
          style={{
            flex: "0 0 auto",
            width: 9,
            height: 9,
            borderRadius: side === "a" ? "50%" : 1,
            background: t.sliderAccent,
          }}
        />
        <span style={{ flex: "0 0 auto", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: t.muted }}>
          {side.toUpperCase()}
        </span>
        <span
          style={{
            minWidth: 0,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.04em",
            color: t.title,
            fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
          }}
        >
          {feed.L.source.name}
        </span>
      </div>
      <CompactReadouts
        L={feed.L}
        t={t}
        focusT={feed.focusT}
        zoomT={feed.zoomT}
        aberrationT={feed.aberrationT}
        fNumber={feed.fNumber ?? feed.L.FOPEN}
      />
    </div>
  );
}

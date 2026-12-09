/**
 * ComparisonTabFrame — the workspace's single scroller: sticky lens A / lens B column headers over aligned rows.
 *
 * Each row holds the same section of both lenses, so the two sides are read at one scroll position. Settings that
 * apply to both lenses sit in a band above the scroller and stay in view.
 */

import type { CSSProperties, ReactNode } from "react";
import { CompactReadouts } from "../../components/controls/DiagramHeader.js";
import { headerStrip } from "../../utils/style/styles.js";
import type { Theme } from "../../types/theme.js";
import type { ComparisonLensColumn } from "./comparisonTabs.js";

export type ComparisonRow =
  | {
      id: string;
      /** Null leaves a lens's side of the row empty; a row empty on both sides is not drawn. */
      a: ReactNode;
      b: ReactNode;
    }
  | {
      id: string;
      /** One cell across both columns, for content that carries both lenses. */
      full: ReactNode;
    };

interface ComparisonTabFrameProps {
  t: Theme;
  a: ComparisonLensColumn;
  b: ComparisonLensColumn;
  rows: readonly ComparisonRow[];
  /** The tab's settings, rendered once for both lenses above the scroller. */
  controls?: ReactNode;
  /** A full-width note after the last row. */
  footer?: ReactNode;
  /** Text style every cell starts from. */
  cellStyle?: CSSProperties;
  /** Fade the rows while a slider drag holds both lenses' results; tabs that fade their own content leave it off. */
  dimWhenHeld?: boolean;
}

const COLUMNS = "minmax(0, 1fr) minmax(0, 1fr)";

export default function ComparisonTabFrame({
  t,
  a,
  b,
  rows,
  controls,
  footer,
  cellStyle: tabCellStyle,
  dimWhenHeld = false,
}: ComparisonTabFrameProps) {
  const held = a.session.held || b.session.held;
  const divider = `1px solid ${t.panelDivider}`;
  const cellStyle: CSSProperties = { minWidth: 0, padding: "10px 20px", boxSizing: "border-box", ...tabCellStyle };

  return (
    <>
      {controls ? (
        <div
          role="group"
          aria-label="Settings for both lenses"
          style={{ flex: "0 0 auto", padding: "8px 20px", borderBottom: divider, background: t.panelBg }}
        >
          {controls}
        </div>
      ) : null}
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
        <div style={{ opacity: held && dimWhenHeld ? 0.65 : 1 }}>
          {rows
            .filter((row) => ("full" in row ? row.full != null : row.a != null || row.b != null))
            .map((row) =>
              "full" in row ? (
                <div key={row.id} style={cellStyle}>
                  {row.full}
                </div>
              ) : (
                <div key={row.id} style={{ display: "grid", gridTemplateColumns: COLUMNS }}>
                  <div style={cellStyle}>{row.a}</div>
                  <div style={{ ...cellStyle, borderLeft: divider }}>{row.b}</div>
                </div>
              ),
            )}
          {footer ? <div style={{ padding: "10px 20px", borderTop: divider }}>{footer}</div> : null}
        </div>
      </div>
    </>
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
        {/* Shape tells the lenses apart without relying on colour: A round, B square, as in overlay charts. */}
        <span
          aria-hidden="true"
          style={{
            flex: "0 0 auto",
            width: 9,
            height: 9,
            borderRadius: side === "a" ? "50%" : 1,
            background: t.compareSeries[side === "a" ? 0 : 1],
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

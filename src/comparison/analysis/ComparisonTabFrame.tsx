/**
 * ComparisonTabFrame — the comparison analysis scroller: lens A / lens B column headers over aligned rows.
 *
 * Each row holds the same section of both lenses, so the two sides are read at one scroll position. Settings that
 * apply to both lenses sit in a band above the scroller and stay in view. On a narrow screen there is no room for
 * two columns: the frame shows one lens's cells, or lens A's above lens B's, as `ComparisonFrameLayoutContext` says.
 */

import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import { CompactReadouts } from "../../components/controls/DiagramHeader.js";
import { headerStrip } from "../../utils/style/styles.js";
import type { Theme } from "../../types/theme.js";
import { msg } from "../../i18n/viewerMsg.js";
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

/** `columns` is the desktop workspace; `a` and `b` show one lens; `stacked` puts lens A's cell above lens B's. */
export type ComparisonFrameLayout = "columns" | "a" | "b" | "stacked";

export const ComparisonFrameLayoutContext = createContext<ComparisonFrameLayout>("columns");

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
  /**
   * What stays per lens (copying or exporting one lens's result), at the end of that lens's column header. The
   * stacked layout has no column headers: a tab that passes these keeps a row for them there.
   */
  headerActions?: Partial<Record<ComparisonLensColumn["side"], ReactNode>>;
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
  headerActions,
}: ComparisonTabFrameProps) {
  const layout = useContext(ComparisonFrameLayoutContext);
  const wide = layout === "columns";
  const held = a.session.held || b.session.held;
  const divider = `1px solid ${t.panelDivider}`;
  const inset = wide ? "20px" : "12px";
  const cellStyle: CSSProperties = { minWidth: 0, padding: `10px ${inset}`, boxSizing: "border-box", ...tabCellStyle };
  const shown = wide || layout === "stacked" ? [a, b] : [layout === "a" ? a : b];
  /* One badge for both lenses: they hold and release on the same shared slider. */
  const heldBadge = held ? (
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
      {msg("analysis.held")}
    </div>
  ) : null;
  const settings = controls ? (
    <div
      role="group"
      aria-label={msg("compare.settingsBoth")}
      style={{ flex: "0 0 auto", padding: `8px ${inset}`, borderBottom: divider, background: t.panelBg }}
    >
      {wide ? (
        controls
      ) : (
        /* Folded away on a narrow screen, inside the scroller, so the tab keeps the sheet's height. */
        <details>
          <summary style={{ cursor: "pointer", color: t.muted, fontSize: 11 }}>{msg("compare.settings")}</summary>
          {controls}
        </details>
      )}
    </div>
  ) : null;

  return (
    <>
      {wide ? settings : null}
      <div style={{ flex: "1 1 0", minHeight: 0, overflowY: "auto" }}>
        {wide ? null : settings}
        {layout === "stacked" ? (
          heldBadge ? (
            <div style={{ position: "sticky", top: 0, zIndex: 3, height: 0 }}>{heldBadge}</div>
          ) : null
        ) : (
          <div
            style={{
              ...headerStrip(t),
              position: "sticky",
              top: 0,
              zIndex: 3,
              display: "grid",
              gridTemplateColumns: wide ? COLUMNS : "minmax(0, 1fr)",
            }}
          >
            {shown.map((column, index) => (
              <ColumnHeader
                key={column.side}
                column={column}
                t={t}
                inset={inset}
                actions={headerActions?.[column.side]}
                style={index > 0 ? { borderLeft: divider } : undefined}
              />
            ))}
            {heldBadge}
          </div>
        )}
        <div style={{ opacity: held && dimWhenHeld ? 0.65 : 1 }}>
          {rows
            .filter((row) => ("full" in row ? row.full != null : row.a != null || row.b != null))
            .map((row) =>
              "full" in row ? (
                <div key={row.id} style={cellStyle}>
                  {row.full}
                </div>
              ) : wide ? (
                <div key={row.id} style={{ display: "grid", gridTemplateColumns: COLUMNS }}>
                  <div style={cellStyle}>{row.a}</div>
                  <div style={{ ...cellStyle, borderLeft: divider }}>{row.b}</div>
                </div>
              ) : (
                shown.map((column) =>
                  row[column.side] == null ? null : (
                    <div key={`${row.id}/${column.side}`} style={cellStyle}>
                      {layout === "stacked" ? <LensLabel column={column} t={t} /> : null}
                      {row[column.side]}
                    </div>
                  ),
                )
              ),
            )}
          {footer ? <div style={{ padding: `10px ${inset}`, borderTop: divider }}>{footer}</div> : null}
        </div>
      </div>
    </>
  );
}

/** Shape tells the lenses apart without relying on colour: A round, B square, as in overlay charts. */
function LensMarker({ side, t }: { side: ComparisonLensColumn["side"]; t: Theme }) {
  return (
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
  );
}

/** Names the lens a stacked cell belongs to. */
function LensLabel({ column, t }: { column: ComparisonLensColumn; t: Theme }) {
  return (
    <div
      role="heading"
      aria-level={4}
      style={{ display: "flex", alignItems: "center", gap: 6, margin: "0 0 6px", fontSize: 11, color: t.muted }}
    >
      <LensMarker side={column.side} t={t} />
      <span style={{ fontWeight: 700, letterSpacing: "0.08em" }}>{column.side.toUpperCase()}</span>
      <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: t.title }}>
        {column.feed.L.source.name}
      </span>
    </div>
  );
}

/** Lens identity plus the live readouts the hidden diagram header would have shown. */
function ColumnHeader({
  column,
  t,
  inset,
  actions,
  style,
}: {
  column: ComparisonLensColumn;
  t: Theme;
  inset: string;
  actions?: ReactNode;
  style?: CSSProperties;
}) {
  const { side, feed } = column;
  return (
    <div
      role="group"
      aria-label={msg("compare.lens", { side: side.toUpperCase() })}
      style={{ minWidth: 0, padding: `8px ${inset}`, boxSizing: "border-box", ...style }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
        <LensMarker side={side} t={t} />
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
        {actions ? <div style={{ flex: "0 0 auto", marginLeft: "auto" }}>{actions}</div> : null}
      </div>
      <CompactReadouts
        L={feed.L}
        t={t}
        focusT={feed.focusT}
        zoomT={feed.zoomT}
        aberrationT={feed.aberrationT}
        dynamicEFL={feed.dynamicEFL}
        fNumber={feed.fNumber ?? feed.L.FOPEN}
      />
    </div>
  );
}

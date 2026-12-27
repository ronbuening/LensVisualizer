/**
 * Lists the data limitations and acknowledges their blocking kinds for a lens system.
 * Ordinary charts stay blurred until acknowledgement; sweeps withhold affected samples independently.
 */
import type { CSSProperties, ReactNode } from "react";
import type { MtfDataLimitation } from "../../../../types/mtf.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import type { Theme } from "../../../../types/theme.js";
import { textRun } from "../../../../utils/text.js";
import { mtfLimitationText } from "./mtfNoteText.js";

interface MtfDataWarningProps {
  /** Gaps and notes that qualify the chart on screen; none renders the chart untouched. */
  limitations: readonly MtfDataLimitation[];
  /** True once the reader has dismissed every blocking kind listed. */
  acknowledged: boolean;
  onAcknowledge: () => void;
  /** Sweeps withhold individual samples and keep unaffected samples readable. */
  withholdChart?: boolean;
  t: Theme;
  /** Action row outside the warning boundary; the caller applies the data disclosure policy. */
  actions?: ReactNode;
  /** Result details retain the same warning boundary after the action row. */
  details?: ReactNode;
  /** Chart the warning covers. */
  children: ReactNode;
  /** Hold the notes line's height when a chart beside this one shows notes and this one has none. */
  reserveNotes?: boolean;
}

type MtfWarningState = Pick<MtfDataWarningProps, "limitations" | "acknowledged" | "withholdChart">;

const TITLE = msg("mtfData.warning");

const BLURRED: CSSProperties = { filter: "blur(4px)", pointerEvents: "none", userSelect: "none" };
const NOTES_STYLE: CSSProperties = { fontSize: 11, lineHeight: "16px", margin: "4px 0" };

function warningBlocked({ limitations, acknowledged }: MtfWarningState): boolean {
  return limitations.some((limitation) => limitation.blocking) && !acknowledged;
}

/**
 * @param state - a chart's limitations and whether the reader has acknowledged them
 * @returns true when the collapsed notes line is drawn above the chart
 */
export function mtfWarningShowsNotes(state: MtfWarningState): boolean {
  return state.limitations.length > 0 && !warningBlocked(state);
}

/** Result details placed apart from their chart stay behind the same unacknowledged warning. */
export function MtfWarningCover({ children, ...state }: MtfWarningState & { children: ReactNode }) {
  const covered = warningBlocked(state) && (state.withholdChart ?? true);
  return (
    <div inert={covered} style={{ minWidth: 0, ...(covered ? BLURRED : null) }}>
      {children}
    </div>
  );
}

export default function MtfDataWarning({
  limitations,
  acknowledged,
  onAcknowledge,
  t,
  children,
  actions,
  details,
  withholdChart = true,
  reserveNotes = false,
}: MtfDataWarningProps) {
  const blocking = limitations.some((limitation) => limitation.blocking);
  const blocked = blocking && !acknowledged;
  const covered = blocked && withholdChart;
  const list = (
    <ul style={{ margin: "8px 0 0", paddingLeft: 18 }}>
      {limitations.map((limitation, index) => (
        <li key={`${limitation.kind}/${index}`} style={{ marginBottom: 4 }}>
          {mtfLimitationText(limitation)}
        </li>
      ))}
    </ul>
  );
  return (
    <>
      {limitations.length > 0 && !blocked ? (
        <details style={{ color: t.muted, ...NOTES_STYLE }}>
          <summary style={{ cursor: "pointer" }}>
            <WarningIcon color={t.stopLabel} size={12} />
            <span>
              {textRun(
                " ",
                /* Without a blocking item, every item is a note that leaves the chart readable. */
                msg(blocking ? "mtfData.warningCount" : "mtfData.notesCount", { count: limitations.length }),
              )}
            </span>
          </summary>
          {list}
        </details>
      ) : reserveNotes ? (
        <div aria-hidden="true" style={{ ...NOTES_STYLE, height: 16 }} />
      ) : null}
      {/* Chart-wide warnings share the chart's cell so long limitation lists cannot overflow it. */}
      <div style={{ display: "grid" }}>
        <div
          inert={covered}
          style={{ gridArea: withholdChart ? "1 / 1" : "2 / 1", minWidth: 0, ...(covered ? BLURRED : null) }}
        >
          {children}
        </div>
        {blocked ? (
          <div
            role="note"
            aria-label={TITLE}
            style={{
              gridArea: "1 / 1",
              alignSelf: "center",
              justifySelf: "center",
              // The blurred layer forms a stacking context; a grid item's z-index lifts the card above it.
              zIndex: 1,
              boxSizing: "border-box",
              maxWidth: 460,
              margin: 12,
              padding: "14px 16px",
              background: t.panelBg,
              border: `1px solid ${t.panelBorder}`,
              borderRadius: 8,
              boxShadow: "0 6px 18px rgba(0, 0, 0, 0.18)",
              color: t.value,
              lineHeight: 1.45,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600 }}>
              <WarningIcon color={t.stopLabel} size={18} />
              <span>{TITLE}</span>
            </div>
            {list}
            <button
              type="button"
              onClick={onAcknowledge}
              style={{
                marginTop: 8,
                background: "none",
                border: `1px solid ${t.panelBorder}`,
                borderRadius: 4,
                color: t.value,
                cursor: "pointer",
                font: "inherit",
                padding: "4px 10px",
              }}
            >
              {msg("mtfData.showAnyway")}
            </button>
          </div>
        ) : null}
      </div>
      {actions}
      {details ? (
        <div inert={covered} style={{ minWidth: 0, ...(covered ? BLURRED : null) }}>
          {details}
        </div>
      ) : null}
    </>
  );
}

function WarningIcon({ color, size }: { color: string; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, verticalAlign: "-2px" }}
    >
      <path d="M10 2.5 18.5 17.5h-17Z" fill="none" stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
      <path d="M10 8v4.5" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
      <circle cx={10} cy={15} r={0.95} fill={color} />
    </svg>
  );
}

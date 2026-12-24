/**
 * OverlayComparison — the shared layout of a tab that can draw both lenses on one chart.
 *
 * Side by side, the tab is its single-lens body per lens. Overlay replaces those with one chart per quantity, both
 * lenses on it, and a table of the tab's headline numbers with lens B minus lens A. Shift and tilt give each lens
 * its own moved-field analysis, which has no common axis, so the lenses go back side by side while either is applied.
 */
import ComparisonLineChart, {
  type ComparisonLineLens,
} from "../../components/display/analysis/charts/ComparisonLineChart.js";
import { AnalysisPending } from "../../components/display/analysis/analysisUi.js";
import type { AnalysisMethod } from "../../components/hooks/analysisWorkerClient.js";
import { AnalysisNotice } from "../../components/layout/lensDiagram/AnalysisDrawerContent.js";
import type { ComparisonLensColumn, ComparisonTabProps } from "./comparisonTabs.js";
import ComparisonMetricsTable from "./ComparisonMetricsTable.js";
import ComparisonTabFrame from "./ComparisonTabFrame.js";
import FallbackComparison from "./FallbackComparison.js";
import { buildScorecardRow, type ScorecardMetric } from "./scorecard.js";
import type { TabOverlayReading, TabOverlaySpec } from "./tabOverlays.js";
import useLensAnalysisJob, { sessionAnalysisRequest } from "./useLensAnalysisJob.js";
import { msg } from "../../i18n/viewerMsg.js";

interface OverlayComparisonProps extends ComparisonTabProps {
  spec: TabOverlaySpec;
  /** Lens A's and lens B's readings; undefined while a lens's analysis is on its way. */
  readings: readonly [TabOverlayReading | undefined, TabOverlayReading | undefined];
}

const MOVEMENT_NOTE = msg("compare.movementNote");

/**
 * @param props - the tab body's props
 * @returns true while either lens has shift or tilt applied
 */
export function comparisonMovementActive({ a, b }: Pick<ComparisonTabProps, "a" | "b">): boolean {
  return [a, b].some((column) => sessionAnalysisRequest(column.session)?.pose?.active);
}

/**
 * One lens's analysis for the overlay. Nothing is requested side by side, where the lens's own tab body reads the
 * same analysis, or for a guarded lens.
 *
 * @param props - the tab body's props
 * @param side - which lens
 * @param method - analysis to read
 * @param enabled - false leaves it unrequested for a reason of the tab's own
 * @returns the result, undefined until computed or while not requested
 */
export function useOverlayJob<M extends AnalysisMethod>(
  props: ComparisonTabProps,
  side: "a" | "b",
  method: M,
  enabled = true,
) {
  const column = props[side];
  const wanted =
    enabled && props.presentation === "overlay" && !column.session.guard && !comparisonMovementActive(props);
  return useLensAnalysisJob(column.session, method, wanted).data;
}

export default function OverlayComparison({ spec, readings, ...props }: OverlayComparisonProps) {
  const { a, b, t, presentation } = props;
  if (presentation !== "overlay") return <FallbackComparison {...props} />;
  if (comparisonMovementActive(props)) {
    return (
      <FallbackComparison
        {...props}
        controls={
          <span role="note" style={{ color: t.muted, fontSize: 11 }}>
            {MOVEMENT_NOTE}
          </span>
        }
      />
    );
  }

  const columns: ReadonlyArray<[ComparisonLensColumn, TabOverlayReading | undefined]> = [
    [a, readings[0]],
    [b, readings[1]],
  ];
  /** A lens's notices, guard or progress; null when it has nothing to say, so the row can drop out. */
  const state = ([column, reading]: (typeof columns)[number]) => {
    const reason = column.session.guard?.text ?? (reading && "unavailable" in reading ? reading.unavailable : null);
    const notice = reading && "series" in reading && !column.session.guard ? reading.notice : null;
    const pending = !reason && reading === undefined;
    if (!column.session.notices.length && !notice && !reason && !pending) return null;
    return (
      <>
        {column.session.notices.map((notice) => (
          <AnalysisNotice key={notice} t={t}>
            {notice}
          </AnalysisNotice>
        ))}
        {notice ? <AnalysisNotice t={t}>{notice}</AnalysisNotice> : null}
        {reason ? <AnalysisNotice t={t}>{reason}</AnalysisNotice> : null}
        {pending ? <AnalysisPending t={t} /> : null}
      </>
    );
  };
  const drawn = columns.flatMap(([column, reading]) =>
    reading && "series" in reading && !column.session.guard ? [{ column, reading }] : [],
  );
  const metric = ([column, reading]: (typeof columns)[number], id: string): ScorecardMetric =>
    column.session.guard
      ? { value: null, reason: column.session.guard.text }
      : reading === undefined
        ? undefined
        : "unavailable" in reading
          ? { value: null, reason: reading.unavailable }
          : reading.metrics[id];

  return (
    <ComparisonTabFrame
      t={t}
      a={a}
      b={b}
      dimWhenHeld
      cellStyle={{ color: t.value, fontSize: 12 }}
      rows={[
        { id: "state", a: state(columns[0]), b: state(columns[1]) },
        {
          id: "charts",
          full: drawn.length ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
              {spec.charts.map(({ id, ...axes }) => {
                const lenses: ComparisonLineLens[] = drawn.flatMap(({ column, reading }) => {
                  const series = reading.series[id];
                  if (!series?.length) return [];
                  // Single-series charts show only the lens name in the legend.
                  const name = column.feed.L.source.name;
                  const range = reading.metrics.longitudinal?.annularRange;
                  return [
                    {
                      side: column.side,
                      name:
                        id !== "zonal"
                          ? name
                          : range
                            ? msg("compare.legend.zonalRange", { lens: name, range })
                            : msg("compare.legend.zonal", { lens: name }),
                      series,
                    },
                  ];
                });
                return lenses.length ? (
                  <div key={id} style={{ flex: "1 1 420px", minWidth: 0 }}>
                    <ComparisonLineChart {...axes} lenses={lenses} t={t} />
                  </div>
                ) : null;
              })}
            </div>
          ) : null,
        },
        {
          id: "metrics",
          full: (
            <ComparisonMetricsTable
              rows={spec.metrics.map(({ id, label, format, digits }) =>
                buildScorecardRow(id, label, [metric(columns[0], id), metric(columns[1], id)], format, digits),
              )}
              caption={msg("compare.table.shared")}
              lensA={a.feed.L.source.name}
              lensB={b.feed.L.source.name}
              t={t}
            />
          ),
        },
      ]}
    />
  );
}

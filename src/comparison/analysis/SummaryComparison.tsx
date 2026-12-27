/**
 * SummaryComparison — the Summary tab in comparison mode: a scorecard of both lenses at the shared slider state.
 *
 * The first rows come from the summary each lens already computes. The heavier rows read other tabs' analyses, so
 * they are requested only once More metrics is opened.
 */
import { useState } from "react";
import { vignettingObjectNote } from "../../components/display/analysis/vignettingCoverage.js";
import { AnalysisNotice } from "../../components/layout/lensDiagram/AnalysisDrawerContent.js";
import { analysisSectionAvailability, type AnalysisSectionId } from "../../optics/analysis.js";
import { annularStopZone, wideOpenStopAtZoom } from "../../optics/optics.js";
import type { ComparisonLensColumn, ComparisonTabProps } from "./comparisonTabs.js";
import ComparisonMetricsTable from "./ComparisonMetricsTable.js";
import ComparisonTabFrame from "./ComparisonTabFrame.js";
import {
  buildHeavyScorecardRows,
  buildScorecardRows,
  type ScorecardHeavyId,
  type ScorecardHeavyInputs,
} from "./scorecard.js";
import useLensAnalysisJob, { sessionAnalysisRequest } from "./useLensAnalysisJob.js";
import { analysisReasonText } from "../../components/display/analysis/analysisReasonText.js";
import { msg } from "../../i18n/viewerMsg.js";

const HEAVY_SECTIONS: Record<ScorecardHeavyId, AnalysisSectionId> = {
  edgeDistortion: "distortion",
  edgeIllumination: "vignetting",
  sphericalAberration: "spherical-aberration",
  comaSpan: "coma",
  pupilShift: "pupils",
};
const HEAVY_IDS = Object.keys(HEAVY_SECTIONS) as ScorecardHeavyId[];
const MOVEMENT_REASON = msg("compare.reason.movement");

export default function SummaryComparison({ a, b, t }: ComparisonTabProps) {
  const [more, setMore] = useState(false);
  const summaryA = useLensAnalysisJob(a.session, "computeOpticalSummary", !a.session.guard).data ?? null;
  const summaryB = useLensAnalysisJob(b.session, "computeOpticalSummary", !b.session.guard).data ?? null;
  const heavyA = useHeavyInputs(a, more);
  const heavyB = useHeavyInputs(b, more);
  const names = { lensA: a.feed.L.source.name, lensB: b.feed.L.source.name };
  const notices = [a, b].flatMap((column) => [
    ...column.session.notices,
    ...(column.session.guard ? [column.session.guard.text] : []),
  ]);

  const heavyNotices = [
    { side: "A", name: names.lensA, vignetting: heavyA.vignetting },
    { side: "B", name: names.lensB, vignetting: heavyB.vignetting },
  ].flatMap(({ side, name, vignetting }) => {
    const note = vignetting && vignettingObjectNote(vignetting);
    return note ? [`${side} · ${name}: ${note}`] : [];
  });

  return (
    <ComparisonTabFrame
      t={t}
      a={a}
      b={b}
      dimWhenHeld
      cellStyle={{ color: t.value }}
      rows={[
        {
          id: "scorecard",
          full: (
            <>
              {[...new Set(notices)].map((notice) => (
                <AnalysisNotice key={notice} t={t}>
                  {notice}
                </AnalysisNotice>
              ))}
              <ComparisonMetricsTable
                rows={buildScorecardRows(summaryA, summaryB)}
                caption={msg("compare.table.shared")}
                t={t}
                {...names}
              />
              <button
                type="button"
                aria-expanded={more}
                onClick={() => setMore((open) => !open)}
                style={{
                  margin: "12px 0",
                  padding: "5px 10px",
                  border: `1px solid ${t.toggleBorder}`,
                  borderRadius: 6,
                  background: t.toggleBg,
                  color: t.value,
                  cursor: "pointer",
                  font: "inherit",
                  fontSize: 11,
                }}
              >
                {msg(more ? "compare.table.less" : "compare.table.more")}
              </button>
              {more ? (
                <>
                  {heavyNotices.map((notice) => (
                    <AnalysisNotice key={notice} t={t}>
                      {notice}
                    </AnalysisNotice>
                  ))}
                  <ComparisonMetricsTable
                    rows={buildHeavyScorecardRows(heavyA, heavyB)}
                    caption={msg("compare.table.heavy")}
                    t={t}
                    {...names}
                  />
                </>
              ) : null}
            </>
          ),
        },
      ]}
    />
  );
}

/** One lens's heavier analyses; nothing is requested until `enabled`, or for a row the lens cannot have. */
function useHeavyInputs({ session, feed }: ComparisonLensColumn, enabled: boolean): ScorecardHeavyInputs {
  const request = sessionAnalysisRequest(session);
  const unavailable: Partial<Record<ScorecardHeavyId, string>> = {};
  for (const id of HEAVY_IDS) {
    const availability = analysisSectionAvailability(HEAVY_SECTIONS[id], null, feed.L);
    const reason = availability.reason
      ? analysisReasonText(availability.reason)
      : request?.pose?.active
        ? MOVEMENT_REASON
        : session.guard?.text;
    if (reason) unavailable[id] = reason;
  }
  const wanted = (id: ScorecardHeavyId) => enabled && !unavailable[id];
  const sphericalAberration = useLensAnalysisJob(
    session,
    "computeSphericalAberration",
    wanted("sphericalAberration"),
  ).data;
  // A folded path with no spherical-aberration figure says why through the blur analysis, as the Aberrations tab does.
  const blur = useLensAnalysisJob(
    session,
    "computeSphericalAberrationBlurCharacter",
    wanted("sphericalAberration") && feed.L.isFoldedOptics && sphericalAberration === null,
  ).data;
  return {
    annularStop: feed.L.isFoldedOptics && annularStopZone(feed.L, wideOpenStopAtZoom(feed.zoomT, feed.L)) !== null,
    distortion: useLensAnalysisJob(session, "computeDistortionCurve", wanted("edgeDistortion")).data,
    vignetting: useLensAnalysisJob(session, "computeVignettingCurve", wanted("edgeIllumination")).data,
    sphericalAberration,
    sphericalAberrationReason:
      blur && "unavailableReason" in blur ? analysisReasonText(blur.unavailableReason) : undefined,
    coma: useLensAnalysisJob(session, "computeComaAnalysis", wanted("comaSpan")).data,
    pupils: useLensAnalysisJob(session, "computeBothPupilAberrationProfiles", wanted("pupilShift")).data,
    unavailable,
  };
}

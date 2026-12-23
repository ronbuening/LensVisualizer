import type { CSSProperties, ReactNode } from "react";
import { ANALYSIS_TAB_RENDERERS } from "./analysisTabRenderers.js";
import useAnalysisSession, { type AnalysisSession, type AnalysisSessionInput } from "./useAnalysisSession.js";
import type { Theme } from "../../../types/theme.js";
import type { AnalysisTabId } from "../../../types/state.js";
import { AnalysisJobContext } from "../../hooks/useAnalysisJob.js";
import { msg } from "../../../i18n/viewerMsg.js";

interface AnalysisTabDisclosureProps {
  activeTab: AnalysisTabId;
  t: Theme;
  aberrationsExpanded: boolean;
  onAberrationsExpandedChange: (expanded: boolean) => void;
}

interface AnalysisDrawerContentProps extends AnalysisSessionInput, AnalysisTabDisclosureProps {
  sliderInteracting?: boolean;
}

interface AnalysisSessionContentProps extends AnalysisTabDisclosureProps {
  session: AnalysisSession;
  /** False when the caller shows one hold badge for several sessions. */
  showHeldBadge?: boolean;
}

/** One lens's analysis tab for the single-lens drawer. */
export default function AnalysisDrawerContent({
  activeTab,
  t,
  sliderInteracting = false,
  aberrationsExpanded,
  onAberrationsExpandedChange,
  ...input
}: AnalysisDrawerContentProps) {
  const session = useAnalysisSession(input, activeTab, sliderInteracting);
  return (
    <AnalysisSessionContent
      session={session}
      activeTab={activeTab}
      t={t}
      aberrationsExpanded={aberrationsExpanded}
      onAberrationsExpandedChange={onAberrationsExpandedChange}
    />
  );
}

function analysisNoticeStyle(t: Theme): CSSProperties {
  return {
    margin: "0 0 12px",
    padding: "8px 10px",
    border: `1px solid ${t.panelDivider}`,
    borderRadius: 6,
    color: t.desc,
    background: t.panelBg,
    fontSize: 10,
    lineHeight: 1.5,
  };
}

/** The boxed note used for a session's notices and guards. */
export function AnalysisNotice({ t, children }: { t: Theme; children: ReactNode }) {
  return <div style={analysisNoticeStyle(t)}>{children}</div>;
}

/** A session's notices, then its guard or the active tab's body. */
export function AnalysisSessionContent({
  session,
  activeTab,
  t,
  aberrationsExpanded,
  onAberrationsExpandedChange,
  showHeldBadge = true,
}: AnalysisSessionContentProps) {
  const { renderer, jobSource, held, busy, notices, guard } = session;
  const noticeStyle = analysisNoticeStyle(t);

  return (
    <>
      {notices.map((notice) => (
        <div key={notice} style={noticeStyle}>
          {notice}
        </div>
      ))}
      <div aria-busy={busy} style={{ position: "relative" }}>
        {/* Laid over the tab, not above it: a notice in the flow would shift every chart at drag start and end. */}
        {held && showHeldBadge && (
          <div
            style={{
              ...noticeStyle,
              position: "absolute",
              top: 0,
              right: 0,
              zIndex: 1,
              margin: 0,
              padding: "3px 8px",
              pointerEvents: "none",
            }}
          >
            {msg("analysis.held")}
          </div>
        )}
        <div style={{ opacity: held ? 0.65 : 1 }}>
          <AnalysisJobContext value={jobSource}>
            {guard ? (
              <div style={noticeStyle}>{guard.text}</div>
            ) : (
              ANALYSIS_TAB_RENDERERS[activeTab]({ ...renderer, t, aberrationsExpanded, onAberrationsExpandedChange })
            )}
          </AnalysisJobContext>
        </div>
      </div>
    </>
  );
}

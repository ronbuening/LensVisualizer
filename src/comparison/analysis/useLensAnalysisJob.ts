/**
 * useLensAnalysisJob — one lens's analysis result inside a comparison tab body.
 *
 * A body that draws both lenses cannot sit under one `AnalysisJobContext`, so each call names the lens's own
 * session: its worker job when the session has one, otherwise its synchronous context.
 */
import { useAnalysisJob } from "../../components/hooks/useAnalysisJob.js";
import type { AnalysisMethod } from "../../components/hooks/analysisWorkerClient.js";
import type { AnalysisSession } from "../../components/layout/lensDiagram/useAnalysisSession.js";
import type { AnalysisRequest } from "../../optics/analysis.js";

/**
 * @param session - the lens's analysis session
 * @returns the request the session's results belong to
 */
export function sessionAnalysisRequest(session: AnalysisSession): AnalysisRequest | undefined {
  return session.jobSource?.request ?? session.renderer.analysisContext?.request;
}

/**
 * @param session - the lens's analysis session
 * @param method - analysis to read
 * @param enabled - false leaves the analysis uncomputed, for a guarded lens or a collapsed section
 * @returns the lens's result (undefined until computed) and whether a newer one is on its way
 */
export default function useLensAnalysisJob<M extends AnalysisMethod>(
  session: AnalysisSession,
  method: M,
  enabled = true,
) {
  const context = session.renderer.analysisContext ?? sessionAnalysisRequest(session);
  return useAnalysisJob(method, enabled ? context : undefined, undefined, session.jobSource);
}

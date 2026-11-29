/** Selects the live panel worker or the synchronous context used by standalone and prerendered tabs. */
import { createContext, useContext, useEffect, useEffectEvent, useMemo, useState } from "react";
import {
  createAnalysisComputationContext,
  type AnalysisComputationContext,
  type AnalysisRequest,
} from "../../optics/analysis.js";
import { probe } from "../../utils/perfProbe.js";
import type { AnalysisClient, AnalysisJobState, AnalysisMethod, AnalysisResult } from "./analysisWorkerClient.js";

interface AnalysisJobSource {
  client: AnalysisClient;
  lensSelection: object;
  state: AnalysisJobState;
  request: AnalysisRequest;
  key: string;
}

export const AnalysisJobContext = createContext<AnalysisJobSource | null>(null);

/**
 * Share pose and controls for rendering without constructing a main-thread analysis context.
 * @param context - synchronous drawer or standalone caller's supplied context
 * @returns the request whose results this tab is displaying
 */
export function useTabAnalysisRequest(context?: AnalysisComputationContext) {
  const source = useContext(AnalysisJobContext);
  return source?.request ?? context?.request;
}

/**
 * Keep a section's last complete result visible while new controls are in flight.
 * @param method - zero-argument analysis accessor
 * @param context - synchronous fallback; omit to disable a movement-only section
 * @param comaDetailFieldFraction - optional user-selected detailed fan field
 * @returns data for this lens (undefined before its first reply), and whether this state is pending
 */
export function useAnalysisJob<M extends AnalysisMethod>(
  method: M,
  context: AnalysisComputationContext | AnalysisRequest | undefined,
  comaDetailFieldFraction?: number,
): { data: AnalysisResult<M> | undefined; pending: boolean } {
  const source = useContext(AnalysisJobContext);
  const client = context ? source?.client : undefined;
  const key = source?.key;
  const lensSelection = source?.lensSelection;
  const [last, setLast] = useState<{
    method: M;
    lensSelection: object;
    key: string;
    comaDetailFieldFraction?: number;
    outcome: { data: AnalysisResult<M> } | { error: Error };
  }>();
  // Equivalent camera layouts can have fresh array identities. Only the exact optical key starts a job.
  const subscribe = useEffectEvent(() => {
    if (!source) return;
    const state = comaDetailFieldFraction === undefined ? source.state : { ...source.state, comaDetailFieldFraction };
    let live = true;
    const cancel = source.client.compute(method, state, (outcome) => {
      if (live)
        setLast({ method, lensSelection: source.lensSelection, key: source.key, comaDetailFieldFraction, outcome });
    });
    return () => {
      live = false;
      cancel();
    };
  });
  useEffect(() => {
    if (client) return subscribe();
  }, [client, lensSelection, key, method, comaDetailFieldFraction]);

  const local = useMemo(() => {
    if (source || !context) return undefined;
    const fallback = "preparedGeometry" in context ? createAnalysisComputationContext(context) : context;
    return probe(method, () => fallback[method]()) as AnalysisResult<M>;
  }, [source, context, method]);
  if (!client) return { data: local, pending: false };
  const previous = last?.lensSelection === lensSelection && last?.method === method ? last : undefined;
  const current = previous && previous.key === key && previous.comaDetailFieldFraction === comaDetailFieldFraction;
  if (current && "error" in previous.outcome) throw previous.outcome.error;
  return { data: previous && "data" in previous.outcome ? previous.outcome.data : undefined, pending: !current };
}

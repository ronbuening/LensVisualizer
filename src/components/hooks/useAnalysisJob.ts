/** Selects the live panel worker or the synchronous context used by standalone and prerendered tabs. */
import { createContext, useCallback, useContext, useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import {
  createAnalysisComputationContext,
  type AnalysisComputationContext,
  type AnalysisRequest,
} from "../../optics/analysis.js";
import { probe } from "../../utils/perfProbe.js";
import { computeAnalysisResult } from "./analysisTransport.js";
import {
  analysisJobKey,
  type AnalysisClient,
  type AnalysisJobDelivery,
  type AnalysisJobState,
  type AnalysisMethod,
  type AnalysisResult,
} from "./analysisWorkerClient.js";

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
  const lensSelection = source?.lensSelection;
  const section = useMemo(() => ({ client, lensSelection, method }), [client, lensSelection, method]);
  const job = useMemo(() => {
    if (!source || comaDetailFieldFraction === undefined) return source;
    const state = { ...source.state, comaDetailFieldFraction };
    return { state, key: analysisJobKey(state) };
  }, [source, comaDetailFieldFraction]);
  const key = job?.key;
  const [last, setLast] = useState<AnalysisJobDelivery<M> & { section: typeof section; data?: AnalysisResult<M> }>();
  const receive = useCallback(
    (delivery: AnalysisJobDelivery<M>) => {
      setLast((previous) => {
        // An error from a passing slider state should leave the last usable chart visible.
        const priorData = previous?.section === section ? previous.data : undefined;
        return { ...delivery, section, data: "data" in delivery.outcome ? delivery.outcome.data : priorData };
      });
    },
    [section],
  );
  const cancel = useRef<() => void>(undefined);
  // A key change keeps the running batch subscribed. Only leaving this section releases it.
  useEffect(
    () => () => {
      cancel.current?.();
      cancel.current = undefined;
    },
    [receive],
  );
  // Equivalent camera layouts can have fresh array identities. Only the exact optical key starts a job.
  const request = useEffectEvent(() => {
    if (client && job) cancel.current = client.compute(method, job.state, receive, job.key);
  });
  useEffect(() => {
    request();
  }, [receive, key]);

  const local = useMemo(() => {
    if (source || !context) return undefined;
    const fallback = "preparedGeometry" in context ? createAnalysisComputationContext(context) : context;
    return probe(method, () => computeAnalysisResult(fallback, method));
  }, [source, context, method]);
  if (!client) return { data: local, pending: false };
  const previous = last?.section === section ? last : undefined;
  const current = previous && previous.key === key;
  if (current && "error" in previous.outcome) throw previous.outcome.error;
  return { data: previous?.data, pending: !current };
}

/**
 * Comparison analysis store — where each comparison pane publishes its analysis inputs for the shared workspace.
 *
 * A pane keeps computing its lens while the workspace hides its diagram, so the workspace reads what the pane
 * published instead of deriving a second copy of the lens state.
 */

import { useSyncExternalStore } from "react";
import type { PaneAnalysisFeed } from "../../components/layout/lensDiagram/useAnalysisSession.js";

export type ComparisonSide = "a" | "b";

export interface ComparisonAnalysisStore {
  publish: (side: ComparisonSide, feed: PaneAnalysisFeed | null) => void;
  subscribe: (listener: () => void) => () => void;
  get: (side: ComparisonSide) => PaneAnalysisFeed | null;
}

/**
 * Create the per-comparison feed store.
 * @returns a store holding the latest feed of each pane
 */
export function createComparisonAnalysisStore(): ComparisonAnalysisStore {
  const feeds: Record<ComparisonSide, PaneAnalysisFeed | null> = { a: null, b: null };
  const listeners = new Set<() => void>();
  return {
    publish(side, feed) {
      if (feeds[side] === feed) return;
      feeds[side] = feed;
      for (const listener of listeners) listener();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    get: (side) => feeds[side],
  };
}

/**
 * Read one pane's latest feed.
 * @param store - the comparison's feed store
 * @param side - pane to read
 * @returns the feed, or null while that pane is not publishing
 */
export function usePaneAnalysisFeed(store: ComparisonAnalysisStore, side: ComparisonSide): PaneAnalysisFeed | null {
  return useSyncExternalStore(
    store.subscribe,
    () => store.get(side),
    () => null,
  );
}

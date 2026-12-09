import { describe, expect, it, vi } from "vitest";
import { createComparisonAnalysisStore } from "../../../../src/comparison/analysis/comparisonAnalysisStore.js";
import type { PaneAnalysisFeed } from "../../../../src/components/layout/lensDiagram/useAnalysisSession.js";

const feed = (systemKey: string) => ({ systemKey }) as PaneAnalysisFeed;

describe("comparison analysis store", () => {
  it("keeps each pane's latest feed and notifies only when a feed changes", () => {
    const store = createComparisonAnalysisStore();
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);
    const a = feed("lens-a");

    store.publish("a", a);
    store.publish("a", a);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.get("a")).toBe(a);
    expect(store.get("b")).toBeNull();

    store.publish("a", null);
    expect(store.get("a")).toBeNull();
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    store.publish("b", feed("lens-b"));
    expect(listener).toHaveBeenCalledTimes(2);
  });
});

// @vitest-environment jsdom

import { beforeEach, describe, expect, it } from "vitest";
import {
  RECENT_LENSES_KEY,
  RECENT_LENS_LIMIT,
  loadRecentLenses,
  recordRecentLenses,
} from "../../../../src/utils/state/recentLenses.js";

describe("recentLenses", () => {
  beforeEach(() => localStorage.clear());

  it("moves opened lenses to the front, drops the oldest past the limit, and saves", () => {
    let recent: readonly string[] = [];
    for (let i = 0; i < RECENT_LENS_LIMIT + 2; i++) recent = recordRecentLenses(recent, [`lens-${i}`]);
    expect(recent).toHaveLength(RECENT_LENS_LIMIT);
    expect(recent[0]).toBe(`lens-${RECENT_LENS_LIMIT + 1}`);
    expect(recent).not.toContain("lens-0");

    recent = recordRecentLenses(recent, ["lens-5", "lens-4"]);
    expect(recent.slice(0, 2)).toEqual(["lens-5", "lens-4"]);
    expect(new Set(recent).size).toBe(recent.length);
    expect(loadRecentLenses()).toEqual(recent);
    /* Reopening the same lenses changes nothing, so state that holds the list need not re-render. */
    expect(recordRecentLenses(recent, ["lens-5", "lens-4"])).toBe(recent);
  });

  it("reads a damaged or foreign value as no history", () => {
    localStorage.setItem(RECENT_LENSES_KEY, "{not json");
    expect(loadRecentLenses()).toEqual([]);
    localStorage.setItem(RECENT_LENSES_KEY, JSON.stringify({ a: 1 }));
    expect(loadRecentLenses()).toEqual([]);
    localStorage.setItem(RECENT_LENSES_KEY, JSON.stringify(["a", 3, "", "a", "b"]));
    expect(loadRecentLenses()).toEqual(["a", "b"]);
  });
});

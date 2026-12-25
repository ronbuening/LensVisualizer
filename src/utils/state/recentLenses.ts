/** Remembers, on this device, which lenses a reader opened most recently. Nothing leaves the browser. */

export const RECENT_LENSES_KEY = "lensvis:recent-lenses";

/** Enough to get back to the last few lenses without becoming a second catalog. */
export const RECENT_LENS_LIMIT = 8;

/** Lens keys, most recently opened first. Empty without storage (private mode, prerender) or on a damaged value. */
export function loadRecentLenses(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(RECENT_LENSES_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((key): key is string => typeof key === "string" && key !== ""))].slice(
      0,
      RECENT_LENS_LIMIT,
    );
  } catch {
    return [];
  }
}

/**
 * Move the given keys to the front, the first of them foremost, and save.
 * Returns `previous` itself when nothing moved, so a caller can keep the list in state without extra renders.
 */
export function recordRecentLenses(previous: readonly string[], keys: readonly string[]): readonly string[] {
  const opened = [...new Set(keys.filter(Boolean))];
  const next = [...opened, ...previous.filter((key) => !opened.includes(key))].slice(0, RECENT_LENS_LIMIT);
  if (next.length === previous.length && next.every((key, index) => key === previous[index])) return previous;
  try {
    localStorage.setItem(RECENT_LENSES_KEY, JSON.stringify(next));
  } catch {
    /* private browsing or quota — the list still holds for this page load */
  }
  return next;
}

/** Forget the history on this device. */
export function clearRecentLenses(): void {
  try {
    localStorage.removeItem(RECENT_LENSES_KEY);
  } catch {
    /* nothing was stored */
  }
}

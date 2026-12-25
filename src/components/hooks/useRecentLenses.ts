import { useEffect, useState } from "react";
import { loadRecentLenses, recordRecentLenses } from "../../utils/state/recentLenses.js";

/**
 * The lenses opened lately on this device, newest first, with `openKeys` recorded as they change.
 * Pass an empty list where a view should read the history without adding to it.
 */
export default function useRecentLenses(openKeys: readonly string[]): readonly string[] {
  const [recent, setRecent] = useState<readonly string[]>(loadRecentLenses);
  /* Callers build the array per render; its content is the dependency. */
  const opened = openKeys.join("\n");
  useEffect(() => {
    if (opened) setRecent((previous) => recordRecentLenses(previous, opened.split("\n")));
  }, [opened]);
  return recent;
}

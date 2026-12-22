/**
 * useAfterLensLoad — run a lens switch once the prescriptions it names are in memory.
 *
 * Viewer state is read against the catalog synchronously (teleconverter fit, zoom conversion, `buildLens`), so a
 * lens has to be loaded before any action or navigation names it. The switch runs at once when nothing has to be
 * fetched, and after the fetch otherwise.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { loadViewerLenses } from "../../utils/catalog/lensCatalog.js";

export type AfterLensLoad = (keys: readonly string[], run: () => void) => void;

/**
 * @returns a function taking the lens keys a switch names and the switch itself. A later call supersedes one still
 *   waiting, so the last selection wins whatever order the fetches finish in; a failed fetch is thrown during render
 *   for the nearest error boundary.
 */
export default function useAfterLensLoad(): AfterLensLoad {
  const latest = useRef(0);
  const [, throwInRender] = useState<null>(null);

  /* Unmounting supersedes a waiting switch: its navigation must not fire on the next page. */
  useEffect(
    () => () => {
      latest.current++;
    },
    [],
  );

  return useCallback((keys, run) => {
    const request = ++latest.current;
    const loading = loadViewerLenses(keys);
    if (!loading) {
      run();
      return;
    }
    loading.then(
      () => {
        if (request === latest.current) run();
      },
      (error: unknown) => {
        if (request === latest.current) {
          throwInRender(() => {
            throw error;
          });
        }
      },
    );
  }, []);
}

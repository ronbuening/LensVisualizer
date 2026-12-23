/**
 * Client-side browser router.
 *
 * Route definitions live in `src/routes/routeManifest.tsx` — the shared
 * source of truth used by both the client router and SSR renderer.
 *
 * Pages load through React Router's `lazy` route option, and a route's
 * `preload` runs as its loader: the router awaits the code-split page chunk
 * and the data the page reads before committing a navigation (the current
 * page stays visible meanwhile), so no Suspense fallback ever flashes. Chunk
 * fetches go through the reload-once guard to recover from stale prerendered
 * HTML referencing old hashed assets after a deploy.
 */

import { createBrowserRouter } from "react-router";
import RouteErrorBoundary from "./components/errors/RouteErrorBoundary.js";
import routeManifest from "./routes/routeManifest.js";
import { BASENAME } from "./i18n/pageLocale.js";
import { loadViewerText } from "./i18n/viewerText.js";
import RouteLayout from "./routes/RouteLayout.js";
import { loadChunkWithReload } from "./utils/chunkLoadRetry.js";

let pageChunkFailure: unknown;

/* React Router keeps a route whose `lazy` rejected on its hydration fallback, which is an empty page with nothing
 * logged. `lazy` therefore resolves with a component that throws, and the route's own boundary reports the failure. */
function failedPage(error: unknown) {
  return function FailedPage(): never {
    throw error;
  };
}

const router = createBrowserRouter(
  [
    {
      Component: RouteLayout,
      children: routeManifest.map(({ path, load, viewer, preload }) => ({
        path,
        ErrorBoundary: RouteErrorBoundary,
        lazy: async () => {
          try {
            if (viewer) await loadViewerText();
            return { Component: (await loadChunkWithReload(load)).default };
          } catch (error) {
            pageChunkFailure ??= error;
            return { Component: failedPage(error) };
          }
        },
        loader:
          preload &&
          (async ({ params, request }: { params: Readonly<Record<string, string | undefined>>; request: Request }) => {
            await loadChunkWithReload(() => preload(params, new URL(request.url)));
            return null;
          }),
      })),
    },
  ],
  { basename: BASENAME },
);

/**
 * What kept the current page from loading: its chunk, or the data its route preloads.
 *
 * @returns the error, or undefined when the page loaded
 */
export function routeLoadFailure(): unknown {
  const errors = router.state.errors;
  return errors ? Object.values(errors)[0] : pageChunkFailure;
}

export default router;

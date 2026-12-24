import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import ErrorBoundary from "./components/errors/ErrorBoundary.js";
import HolidayFavicon from "./components/HolidayFavicon.js";
import PrerenderedHeadCleanup from "./components/PrerenderedHeadCleanup.js";
import router, { routeLoadFailure } from "./router.js";
import { installGlobalErrorBeacons, reportErrorBeacon } from "./utils/errorBeacon.js";
import { hasPrerenderedPageFor, showPageLoadNotice } from "./utils/seo/prerenderedPage.js";

// Beacon uncaught errors and unhandled rejections to GoatCounter (production only).
installGlobalErrorBeacons();

/* Pages are route-level code-split chunks, and a route can preload the data its page reads, so the router
 * initializes asynchronously while it fetches both for the current URL. Delay the first React commit until then:
 * the prerendered HTML in #root stays visible instead of being replaced by an empty router shell. */
function mountApp() {
  createRoot(document.getElementById("root")!).render(
    <ErrorBoundary>
      <HelmetProvider>
        <HolidayFavicon />
        <PrerenderedHeadCleanup />
        <RouterProvider router={router} />
      </HelmetProvider>
    </ErrorBoundary>,
  );
}

/* If the fetch failed, mounting would replace the page's own prerendered content with an error screen. Keep the
 * static page, which is complete without scripts, and say what is missing. A route served another route's shell
 * has no content of its own to keep, so it mounts and its error boundary reports the failure. */
function startApp() {
  const failure = routeLoadFailure();
  const path = window.location.pathname;
  if (failure === undefined || !hasPrerenderedPageFor(path)) {
    mountApp();
    return;
  }
  console.error(`[LensVisualizer] Page scripts failed to load at "${path}":`, failure);
  reportErrorBeacon("page-load-failure", failure, path);
  showPageLoadNotice(() => window.location.reload());
}

if (router.state.initialized) {
  startApp();
} else {
  const unsubscribe = router.subscribe((state) => {
    if (state.initialized) {
      unsubscribe();
      startApp();
    }
  });
}

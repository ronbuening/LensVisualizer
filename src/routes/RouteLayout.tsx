/**
 * Shared by every page: scrolling and counting the view after the destination route has committed, including its
 * lazy-loaded content, and the notice above an unreviewed translation.
 */

import { useEffect } from "react";
import { Outlet, useHref, useLocation } from "react-router";
import DraftTranslationNotice from "../components/layout/DraftTranslationNotice.js";
import { countPageView } from "../utils/pageViews.js";
import { hashFragmentId } from "../utils/seo/siteUrls.js";

export default function RouteLayout() {
  const { pathname, hash } = useLocation();
  const path = useHref({ pathname });

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0 });
      return;
    }

    const id = hashFragmentId(hash);
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  /* The page has set its title by now: its effects and the head tags it renders come before this effect. */
  useEffect(() => countPageView(path), [path]);

  return (
    <>
      <DraftTranslationNotice />
      <Outlet />
    </>
  );
}

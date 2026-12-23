/**
 * DraftTranslationNotice — tells readers of an unreviewed translation that it is a draft.
 *
 * Shown above every page of a language that is not yet in INDEXED_TRANSLATIONS, so listing a language there after its
 * review also removes the notice. It scrolls away with the page. A reader can close it, and it comes back after 24 hours.
 * Its link opens a GitHub issue that names the page, for readers who find a mistake.
 */

import { useEffect, useLayoutEffect, useRef, useState, type SyntheticEvent } from "react";
import { DEFAULT_LOCALE, INDEXED_TRANSLATIONS } from "../../i18n/locales.js";
import { msg } from "../../i18n/msg.js";
import { LOCALE } from "../../i18n/pageLocale.js";
import { DRAFT_NOTICE_PAUSE_MS, draftNoticePause, pauseDraftNotice } from "../../utils/state/draftNoticePreference.js";
import { translationIssueURL } from "../../utils/errorReporting.js";
import { NOTICE_HEIGHT_PROPERTY } from "../../utils/style/styles.js";

/* The page is read when the link is used: the notice stays while the reader moves through the site. */
const namePage = (event: SyntheticEvent<HTMLAnchorElement>) => {
  event.currentTarget.href = translationIssueURL(LOCALE, window.location);
};

const IS_DRAFT = LOCALE !== DEFAULT_LOCALE && !INDEXED_TRANSLATIONS.includes(LOCALE);

export default function DraftTranslationNotice() {
  /* The client mounts with createRoot, not hydration, so its first render may differ from the prerendered notice. */
  const [dismissed, setDismissed] = useState(() => draftNoticePause(LOCALE) > 0);
  const notice = useRef<HTMLElement>(null);

  /* A page can stay open for longer than the pause. */
  useEffect(() => {
    if (!dismissed) return;
    const timer = setTimeout(() => setDismissed(false), draftNoticePause(LOCALE) || DRAFT_NOTICE_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [dismissed]);

  /* The viewer fills the window without scrolling, so it has to know how much of the window the notice takes. */
  useLayoutEffect(() => {
    const element = notice.current;
    if (!element) return;
    const root = document.documentElement;
    const report = () => root.style.setProperty(NOTICE_HEIGHT_PROPERTY, `${element.offsetHeight}px`);
    report();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(report);
    observer?.observe(element);
    return () => {
      observer?.disconnect();
      root.style.removeProperty(NOTICE_HEIGHT_PROPERTY);
    };
  }, [dismissed]);

  if (!IS_DRAFT || dismissed) return null;

  return (
    /* Fixed colors, readable on every theme: this sits outside the pages, and each page owns its theme state. */
    <aside
      ref={notice}
      aria-label={msg("common.draft.label")}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem 1rem",
        padding: "0.45rem 1rem",
        background: "#f4c95d",
        color: "#1f1600",
        fontSize: "0.78rem",
        lineHeight: 1.5,
      }}
    >
      <div>
        <span>{msg("common.draft.text")}</span>{" "}
        <a
          href={translationIssueURL(LOCALE)}
          target="_blank"
          rel="noopener noreferrer"
          onPointerDown={namePage}
          onClick={namePage}
          style={{ color: "inherit", fontWeight: 600 }}
        >
          {msg("common.draft.report")}
        </a>
      </div>
      <button
        type="button"
        onClick={() => {
          pauseDraftNotice(LOCALE);
          setDismissed(true);
        }}
        style={{
          flexShrink: 0,
          padding: "0.2rem 0.7rem",
          font: "inherit",
          color: "inherit",
          background: "transparent",
          border: "1px solid currentColor",
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        {msg("common.draft.dismiss")}
      </button>
    </aside>
  );
}

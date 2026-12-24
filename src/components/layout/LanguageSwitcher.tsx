/**
 * LanguageSwitcher — a menu of links to the current page in the site's other languages.
 *
 * Plain links, not router links: the page's language is fixed when it loads, so changing it loads another document.
 * OFFERED_TRANSLATIONS decides which translations are listed. English always is, so a reader can leave any of them.
 * The menu is a `<details>`, which opens before the app has loaded and keeps the links in the prerendered page.
 */

import { useRef, useState, type FocusEvent, type SyntheticEvent } from "react";
import { useLocation } from "react-router";
import {
  DEFAULT_LOCALE,
  OFFERED_TRANSLATIONS,
  LOCALES,
  localePrefix,
  routeOfPath,
  type LocaleId,
} from "../../i18n/locales.js";
import { msg } from "../../i18n/msg.js";
import { LOCALE } from "../../i18n/pageLocale.js";
import type { Theme } from "../../types/theme.js";
import { languageMenu, languageMenuButton, languageMenuItem } from "../../utils/style/styles.js";
import { canonicalPagePath } from "../../utils/seo/siteUrls.js";
import useDismissableDropdown from "../hooks/useDismissableDropdown.js";
import LanguageFlag from "./LanguageFlag.js";

/** Each language's own name. */
const LANGUAGE_NAMES: Record<LocaleId, string> = { en: "English", de: "Deutsch", ja: "日本語", ko: "한국어" };

const LISTED = LOCALES.filter((id) => id === LOCALE || id === DEFAULT_LOCALE || OFFERED_TRANSLATIONS.includes(id));

interface LanguageSwitcherProps {
  theme: Theme;
  isWide: boolean;
}

export default function LanguageSwitcher({ theme: t, isWide }: LanguageSwitcherProps) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLElement>(null);
  const menuRef = useDismissableDropdown<HTMLDivElement>(open, buttonRef, () => {
    if (menuRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
    setOpen(false);
  });
  if (LISTED.length < 2) return null;

  const urlIn = (id: LocaleId, path: string) => `${localePrefix(id)}${canonicalPagePath(path)}`;
  /* Sliders and filters write to the URL without a render, so the state to carry over is read when the link is used. */
  const carryState = (id: LocaleId) => (event: SyntheticEvent<HTMLAnchorElement>) => {
    const { pathname: current, search, hash } = window.location;
    event.currentTarget.href = `${urlIn(id, routeOfPath(current))}${search}${hash}`;
  };
  const closeOnLeave = (event: FocusEvent<HTMLDetailsElement>) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  };

  return (
    <details
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      onBlur={closeOnLeave}
      style={{ position: "relative" }}
    >
      <summary
        ref={buttonRef}
        aria-label={msg("nav.language", { language: LANGUAGE_NAMES[LOCALE] })}
        style={languageMenuButton(t)}
      >
        <svg width={12} height={12} viewBox="0 0 12 12" fill="none" stroke="currentColor" aria-hidden="true">
          <circle cx={6} cy={6} r={5.4} />
          <ellipse cx={6} cy={6} rx={2.4} ry={5.4} />
          <path d="M0.6 6h10.8" />
        </svg>
        <span>{isWide ? LANGUAGE_NAMES[LOCALE] : LOCALE.toUpperCase()}</span>
      </summary>
      <div ref={menuRef} style={languageMenu(t)}>
        {LISTED.map((id) =>
          id === LOCALE ? (
            <span key={id} lang={id} aria-current="true" style={languageMenuItem(t, true)}>
              <LanguageFlag locale={id} />
              <span>{LANGUAGE_NAMES[id]}</span>
              <span aria-hidden="true" style={{ marginLeft: "auto" }}>
                ✓
              </span>
            </span>
          ) : (
            <a
              key={id}
              href={urlIn(id, pathname)}
              hrefLang={id}
              lang={id}
              onPointerDown={carryState(id)}
              onClick={carryState(id)}
              style={languageMenuItem(t, false)}
            >
              <LanguageFlag locale={id} />
              <span>{LANGUAGE_NAMES[id]}</span>
            </a>
          ),
        )}
      </div>
    </details>
  );
}

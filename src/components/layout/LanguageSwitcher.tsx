/**
 * LanguageSwitcher — links to the current page in the site's other languages.
 *
 * Plain links, not router links: the page's language is fixed when it loads, so changing it loads another document.
 * A language is offered once it is reviewed (INDEXED_TRANSLATIONS). English is always offered, so a reader on an
 * unreviewed page can leave it.
 */

import type { SyntheticEvent } from "react";
import { useLocation } from "react-router";
import {
  DEFAULT_LOCALE,
  INDEXED_TRANSLATIONS,
  LOCALES,
  localePrefix,
  routeOfPath,
  type LocaleId,
} from "../../i18n/locales.js";
import { msg } from "../../i18n/msg.js";
import { LOCALE } from "../../i18n/pageLocale.js";
import type { Theme } from "../../types/theme.js";
import { toggleBtn, toggleGroup } from "../../utils/style/styles.js";
import { canonicalPagePath } from "../../utils/seo/siteUrls.js";

/** Each language's own name, in full and for narrow headers. */
const LANGUAGE_NAMES: Record<LocaleId, { full: string; short: string }> = {
  en: { full: "English", short: "EN" },
  ja: { full: "日本語", short: "日本語" },
};

const OFFERED = LOCALES.filter((id) => id !== LOCALE && (id === DEFAULT_LOCALE || INDEXED_TRANSLATIONS.includes(id)));

interface LanguageSwitcherProps {
  theme: Theme;
  isWide: boolean;
}

export default function LanguageSwitcher({ theme: t, isWide }: LanguageSwitcherProps) {
  const { pathname } = useLocation();
  if (OFFERED.length === 0) return null;

  const urlIn = (id: LocaleId, path: string) => `${localePrefix(id)}${canonicalPagePath(path)}`;
  /* Sliders and filters write to the URL without a render, so the state to carry over is read when the link is used. */
  const carryState = (id: LocaleId) => (event: SyntheticEvent<HTMLAnchorElement>) => {
    const { pathname: current, search, hash } = window.location;
    event.currentTarget.href = `${urlIn(id, routeOfPath(current))}${search}${hash}`;
  };

  return (
    <div role="group" aria-label={msg("nav.language")} style={toggleGroup(t)}>
      {OFFERED.map((id, index) => (
        <a
          key={id}
          href={urlIn(id, pathname)}
          hrefLang={id}
          lang={id}
          onPointerDown={carryState(id)}
          onClick={carryState(id)}
          style={{ ...toggleBtn(t, false, { hasRightBorder: index < OFFERED.length - 1 }), textDecoration: "none" }}
        >
          {isWide ? LANGUAGE_NAMES[id].full : LANGUAGE_NAMES[id].short}
        </a>
      ))}
    </div>
  );
}

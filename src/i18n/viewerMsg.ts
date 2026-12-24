/** `msg` and `splitMsg` for the lens viewer: its own messages, which load only with it, and those of every page. */

import { createLists } from "./lists.js";
import { DEFAULT_LOCALE, type LocaleId } from "./locales.js";
import { siteAreas } from "./messages/en/siteAreas.js";
import { viewerAreas } from "./messages/en/viewerAreas.js";
import { createMsg } from "./msg.js";
import { LOCALE } from "./pageLocale.js";
import { createSplitMsg } from "./splitMsg.js";
import type { Translation } from "./types.js";

const ENGLISH = { ...siteAreas, ...viewerAreas };

const createWords = (locale: LocaleId, translation?: Translation) => ({
  msg: createMsg(locale, ENGLISH, translation),
  ...createLists(locale),
});

/** Message lookup and joins of one language, for code that words the same facts in two. */
export type Words = ReturnType<typeof createWords>;

export const PAGE_WORDS = createWords(LOCALE, { ...globalThis.__SITE_MESSAGES__, ...globalThis.__VIEWER_MESSAGES__ });
/** Exported data files are in English on every page, so a script reads the same columns and values from all of them. */
export const ENGLISH_WORDS = LOCALE === DEFAULT_LOCALE ? PAGE_WORDS : createWords(DEFAULT_LOCALE);

export const { msg } = PAGE_WORDS;
export const splitMsg = createSplitMsg<keyof typeof ENGLISH>(msg);

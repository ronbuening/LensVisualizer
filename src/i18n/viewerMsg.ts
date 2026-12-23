/** `msg` and `splitMsg` for the lens viewer: every message, with English text that loads only with the viewer. */

import { createLists } from "./lists.js";
import { DEFAULT_LOCALE, type LocaleId } from "./locales.js";
import { en } from "./messages/en/index.js";
import { createMsg } from "./msg.js";
import { LOCALE } from "./pageLocale.js";
import { createSplitMsg } from "./splitMsg.js";
import type { MessageKey, Translation } from "./types.js";

const createWords = (locale: LocaleId, translation?: Translation) => ({
  msg: createMsg(locale, en, translation),
  ...createLists(locale),
});

/** Message lookup and joins of one language, for code that words the same facts in two. */
export type Words = ReturnType<typeof createWords>;

export const PAGE_WORDS = createWords(LOCALE, { ...globalThis.__SITE_MESSAGES__, ...globalThis.__VIEWER_MESSAGES__ });
/** Exported data files are in English on every page, so a script reads the same columns and values from all of them. */
export const ENGLISH_WORDS = LOCALE === DEFAULT_LOCALE ? PAGE_WORDS : createWords(DEFAULT_LOCALE);

export const { msg } = PAGE_WORDS;
export const splitMsg = createSplitMsg<MessageKey>(msg);

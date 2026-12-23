/** `msg` and `splitMsg` for the lens viewer: every message, with English text that loads only with the viewer. */

import { en } from "./messages/en/index.js";
import { createMsg } from "./msg.js";
import { LOCALE } from "./pageLocale.js";
import { createSplitMsg } from "./splitMsg.js";
import type { MessageKey } from "./types.js";

export const msg = createMsg(LOCALE, en, globalThis.__SITE_MESSAGES__);
export const splitMsg = createSplitMsg<MessageKey>(msg);

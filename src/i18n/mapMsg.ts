/** `msg` for the relationship maps: their own messages, which load only with them, and those of every page. */

import { mapAreas } from "./messages/en/mapAreas.js";
import { siteAreas } from "./messages/en/siteAreas.js";
import { createMsg } from "./msg.js";
import { LOCALE } from "./pageLocale.js";

export const msg = createMsg(
  LOCALE,
  { ...siteAreas, ...mapAreas },
  { ...globalThis.__SITE_MESSAGES__, ...globalThis.__MAP_MESSAGES__ },
);

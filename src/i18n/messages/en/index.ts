/** All English source messages, for types, scripts and tests. Every other language translates these keys. */

import { mapAreas } from "./mapAreas.js";
import { siteAreas } from "./siteAreas.js";
import { viewerAreas } from "./viewerAreas.js";

export const en = { ...siteAreas, ...viewerAreas, ...mapAreas };

import type { Message } from "../../types.js";

/** Section names, in breadcrumbs, menus and sidebar headings. */
export const nav = {
  "nav.home": "Home",
  "nav.makers": "Makers",
  "nav.mounts": "Mounts",
} as const satisfies Record<`nav.${string}`, Message>;

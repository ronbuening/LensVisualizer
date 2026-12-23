import type { Message } from "../../types.js";

/** Section names, in breadcrumbs, menus and sidebar headings. */
export const nav = {
  "nav.home": "Home",
  "nav.search": "Search",
  "nav.lenses": "Lenses",
  "nav.lensLibrary": "Lens Library",
  "nav.makers": "Makers",
  "nav.mounts": "Mounts",
  "nav.formats": "Formats",
  "nav.teleconverters": "Teleconverters",
  "nav.patents": "Patents",
  /* The people named as inventors on a patent. */
  "nav.authors": "Authors",
  "nav.relationships": "Relationships",
  "nav.articles": "Articles",
  "nav.updates": "Updates",
  /* Accessible name of the menu of languages. {language} is the page's own, by its own name. */
  "nav.language": "Language: {language}",
} as const satisfies Record<`nav.${string}`, Message>;

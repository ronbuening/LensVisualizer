import type { Message } from "../../types.js";

/** Headings, page text and search-result text of the static pages. */
export const pages = {
  /* /mounts/:mountId. {mount} is a mount name, such as "Nikon Z". */
  "pages.mount.title": "{mount} Lens Diagrams",
  "pages.mount.heading": "{mount} Lenses",
  "pages.mount.diagramCount": {
    one: "{count} interactive lens diagram",
    other: "{count} interactive lens diagrams",
  },
  "pages.mount.description":
    "Explore {count} patent-derived {mount} lens diagrams with ray tracing and optical analysis.",
  /* {summary} is one full sentence about the mount. */
  "pages.mount.descriptionWithSummary":
    "{summary} Explore {count} patent-derived {mount} lens diagrams with optical analysis.",
  "pages.mount.makersLabel": "Makers with lenses for this mount",

  /* /mounts. {mounts} is a comma-separated list of mount names. */
  "pages.mounts.heading": "Lens Mounts",
  "pages.mounts.description": "Browse patent-derived camera lens diagrams by mount, including {mounts}.",
  "pages.mounts.jumpLabel": "Jump to mounts",
  "pages.mounts.lensCount": { one: "({count} lens)", other: "({count} lenses)" },
} as const satisfies Record<`pages.${string}`, Message>;

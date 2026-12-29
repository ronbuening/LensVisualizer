import type { Message } from "../../types.js";

/** Homepage. */
export const home = {
  /* Page title, after the site's name. */
  "home.title": "Interactive Lens Cross-Section Visualizer",
  "home.description":
    "Explore real camera lens designs with interactive cross-section diagrams, ray tracing, focus and aperture adjustment, element inspection, and chromatic aberration analysis. Built from optical patent data.",
  "home.logoAlt": "Surface & Stop lens mark",
  "home.tagline": "Interactive Camera Lens Cross-Section Visualizer",
  "home.intro":
    "Explore real camera lens designs built from optical patent data. Trace rays through multi-element systems, adjust focus and aperture in real time, inspect individual elements, and analyze chromatic aberrations.",
  "home.search.heading": "Find a lens or inventor",
  "home.search.description": "Search by lens name, patent number, or author. Exact matches open directly.",
  "home.cards.libraryCount": { one: "{count} interactive diagram", other: "{count} interactive diagrams" },
  "home.cards.makers": "Browse by Maker",
  "home.cards.makerCount": { one: "{count} manufacturer", other: "{count} manufacturers" },
  "home.cards.viewer": "Open Viewer",
  "home.cards.viewerFallback": "Explore a lens",
  "home.cards.builder": "Lens Builder",
  "home.cards.builderDescription": "Design your own lens and trace it live",
  /* Badge on a newly released feature. */
  "home.cards.new": "New",
  "home.cards.startHere": "Start Here",
  "home.cards.startHereDescription": "New to lens design? Begin with the basics →",
  "home.indexes.label": "Catalog indexes",
  "home.indexes.heading": "Browse indexes",
  /* Shown only to a reader whose browser remembers lenses opened earlier. */
  "home.viewed.label": "Lenses you opened recently",
  "home.viewed.heading": "Recently viewed",
  "home.viewed.clear": "Clear",
  "home.recent.heading": "Recently Added",
  "home.recent.all": "View all updates →",
  "home.articles.heading": "Articles & Guides",
  "home.articles.all": "View all articles →",
  "home.stats.models": "Patent-derived optical models",
  "home.stats.articles": {
    one: "{count} article & guide on numerous topics",
    other: "{count} articles & guides on numerous topics",
  },
  "home.aboutSite": "About Surface & Stop",
  "home.aboutAuthor": "About the Author",
  "home.feeds.lenses": "New Lenses RSS",
  "home.feeds.articles": "New Articles RSS",
  "home.feeds.changelog": "Changelog RSS",
  "home.sitemap": "Sitemap",
} as const satisfies Record<`home.${string}`, Message>;

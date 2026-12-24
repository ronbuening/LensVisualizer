/// <reference types="vite/client" />

declare module "*.md?raw" {
  const content: string;
  export default content;
}

/** The language of this prerender process. The browser reads its language from the URL instead. */
declare var __SITE_LOCALE__: import("./i18n/locales.js").LocaleId | undefined;
/** The page language's messages for text any page may show, set before the app's modules run. Unset for English. */
declare var __SITE_MESSAGES__: import("./i18n/types.js").Translation | undefined;
/** The page language's wordings for spec lines and patent examples, set with them. Unset for English. */
declare var __SITE_TERMS__: import("./i18n/lensTerms.js").LensTerms | undefined;
/** The page language's messages for the lens viewer, set before a viewer page loads. Unset for English. */
declare var __VIEWER_MESSAGES__: import("./i18n/types.js").Translation | undefined;
/** The page language's messages for the relationship maps, set before a map page loads. Unset for English. */
declare var __MAP_MESSAGES__: import("./i18n/types.js").Translation | undefined;
/** The page language's wordings for element types, set with the viewer's messages. Unset for English. */
declare var __VIEWER_TERMS__: import("./i18n/lensTerms.js").LensTerms | undefined;
/** The page language's one-line descriptions of the catalog, set before a page that shows them. Unset for English. */
declare var __CATALOG_SUMMARIES__: import("./i18n/catalogText.js").CatalogSummaries | undefined;
/** Where the page language's longer descriptions are, by "maker.canon", set with the one-line ones. Unset for English. */
declare var __CATALOG_PROSE__: Readonly<Record<string, string>> | undefined;

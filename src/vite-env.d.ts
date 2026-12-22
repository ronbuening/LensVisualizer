/// <reference types="vite/client" />

declare module "*.md?raw" {
  const content: string;
  export default content;
}

/** The language of this prerender process. The browser reads its language from the URL instead. */
declare var __SITE_LOCALE__: import("./i18n/locales.js").LocaleId | undefined;
/** The page language's messages, set before the app's modules run. Unset for English. */
declare var __SITE_MESSAGES__: import("./i18n/types.js").Translation | undefined;

/** Dev-server counterpart of the language handling in prerender.mjs: gives `/ja/…` pages their language and messages. */

import { localeOfPath, DEFAULT_LOCALE } from "../src/i18n/locales.ts";
import { htmlTag } from "./localized-pages.mjs";
import { globalsScript, proseFiles } from "./translation-messages.mjs";

export function devLocalePlugin() {
  return {
    name: "dev-locale",
    apply: "serve",
    transformIndexHtml: {
      order: "pre",
      async handler(html, { originalUrl = "/", server }) {
        const locale = localeOfPath(originalUrl.split(/[?#]/, 1)[0]);
        if (locale === DEFAULT_LOCALE || !server) return html;
        /* Through Vite, so an edited translation shows on the next reload. */
        const messages = (await server.ssrLoadModule(`/src/i18n/messages/${locale}/index.ts`))[locale];
        const { siteTerms, viewerTerms } = await server.ssrLoadModule(`/src/i18n/messages/${locale}/lensTerms.ts`);
        const { summaries } = await server.ssrLoadModule(`/src/i18n/messages/${locale}/summaries.ts`);
        const globals = {
          __SITE_MESSAGES__: messages,
          __SITE_TERMS__: siteTerms,
          __VIEWER_TERMS__: viewerTerms,
          __CATALOG_SUMMARIES__: summaries,
          __CATALOG_PROSE__: Object.fromEntries(
            Object.entries(proseFiles(locale)).map(([key, path]) => [key, `/${path}`]),
          ),
        };
        return {
          html: html.replace('<html lang="en">', htmlTag(locale)),
          tags: [{ tag: "script", children: globalsScript(globals), injectTo: "head-prepend" }],
        };
      },
    },
  };
}

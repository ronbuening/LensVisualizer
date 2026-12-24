# Localization Architecture

Read this before adding or changing interface text, or adding a language.

## Status

German, Japanese and Korean pages are built, work at `/de/`, `/ja/` and `/ko/` and are linked from every page's header,
but all of them are `noindex`: `INDEXED_TRANSLATIONS` is empty until a fluent reader has reviewed them. Text that is not
in `src/i18n/messages/` is still written in the components and shows in English. Remaining stages are row F29 in
`FEATURE_ADDITION_PLAN.md`.

## How A Message Is Found

| Module in `src/i18n/` | Purpose |
| --- | --- |
| `locales.ts` | Language ids, path prefixes, which routes have translated pages and which languages are indexed. Import-free, so build scripts can load it under plain Node. |
| `pageLocale.ts` | `LOCALE` and the router `BASENAME` of the current page. |
| `messages/en/*.ts` | English source messages, one file per area. The file name is the key prefix (`nav.ts` holds `nav.*`). |
| `messages/<id>/*.ts` | The same files in another language, each `satisfies TranslationOf<typeof source>`. |
| `types.ts` | Keys, placeholder values and translation shapes, derived from the English messages. |
| `splitMsg.ts` | The text before and after a link, bold term or other element inside a sentence. |
| `taxonomyLabels.ts` | `mountLabel` and `imageFormatLabel`; pages use these, never `.label` from `lensTaxonomy.ts`. |
| `dates.ts` | `displayDate` for a calendar day, `displayMonth` for a month. |
| `lists.ts` | `displayList` for short lists, `sentenceList` for names listed inside a sentence, `sentences` to run whole sentences together. |
| `msg.ts` | `msg(key, values)` for the page's language, with the text any page may show; `createMsg` for tests and tools. |
| `viewerMsg.ts` | `msg` and `splitMsg` for the lens viewer, with its messages and those of every page; `PAGE_WORDS` and `ENGLISH_WORDS`. |
| `mapMsg.ts` | `msg` for the relationship maps, with their messages and those of every page. |
| `catalogText.ts` | The one-line descriptions of makers, mounts and formats, and the places of the makers. |
| `catalogProse.ts` | The longer description of one maker, mount or format. |
| `pageText.ts` | Loads the translated text that only some pages need when a reader goes there from another page. |

The language is fixed for the life of the document, or of the process while prerendering. Changing language loads
another page. `msg()` is therefore a plain function with no React context, safe in module-scope constants such as
`ANALYSIS_TABS`.

English text comes in three parts. `messages/en/siteAreas.ts` loads with the app; `viewerAreas.ts`, the largest, loads
with the lens viewer, and `mapAreas.ts` with the relationship maps. A module that uses a viewer or map area imports `msg`
from `viewerMsg.ts` or `mapMsg.ts`; TypeScript rejects such a key in the `msg` of `msg.ts`. The route manifest names the
part a page needs (`text: "viewer"` or `text: "maps"`), and `messageImports.test.ts` compares that with what the page
imports, directly or through a shared component.

The one-line descriptions stay in the catalog modules in English, where scripts read them too. A translation lists them
by slug or id in `messages/<id>/summaries.ts`, and pages that show them name `text: "catalog"`.

The longer descriptions stay there too. A translation has one Markdown file for each,
`messages/<id>/prose/<kind>/<slug>.md`: short facts such as `era` between two `---` lines, then one paragraph for each
English one. The build puts every file into `dist/assets/`; the route's `preload` fetches the one its page needs.
A new maker, mount or format shows its English until it has a translation; `npm run i18n:status` lists it.

English is bundled because it is also the fallback: a key missing from a translation shows its English
text, counted by English plural rules. Another language's messages are never imported by app code. They come in one
script for every page, `/assets/messages-ja-<hash>.js`, and one for each `text` of the route manifest, such as
`viewer-messages-ja-<hash>.js`. They set globals that the modules above read; `src/vite-env.d.ts` lists them. The first
and the viewer's also set the word lists their pages need (see Lens Data Wording).

Messages are read as modules load, so each script has to run before the modules that use it. The first is deferred ahead
of the app's script. So is the script of a page's own text when it is opened directly; a reader who comes from another
page gets it through `loadPageText()`, which the router awaits before it loads the page. If a script fails to load, its
texts are in English at the same address.

## Addresses

English URLs have no prefix; a translation's start with its id. `BASENAME` ends in a slash, so a link to `/` becomes
`/ja/` and not `/ja`, which Cloudflare would redirect.

- `Link`, `navigate`, `useLocation` and route params never see the prefix: write router paths as if the site were
  English. `window.location` does contain it.
- Absolute URLs (canonical, Open Graph, JSON-LD) come from `canonicalPageUrl` and `normalizeSitePageUrl` in
  `src/utils/seo/siteUrls.ts`, which add the prefix. A plain same-site `<a>` takes its path from `localizedPagePath`.

`LanguageSwitcher` in the page header is a menu that links to the same page in the other languages: those in
`OFFERED_TRANSLATIONS`, and always English. It links with a plain `<a>`, because another language is another document,
and carries over the current query and fragment. The menu is a `<details>`, so the links are in the prerendered page.

Two lists in `locales.ts` release a language in steps. `OFFERED_TRANSLATIONS` shows it to readers;
`INDEXED_TRANSLATIONS` lets search engines index it. The second must be a subset of the first. Until a language is in the
second, `DraftTranslationNotice` says above each of its pages that the translation is a draft; a reader can close it,
and it comes back on that device after 24 hours. Its link opens a GitHub issue that names the language and the page.

## Which Pages Each Language Has

`LOCALIZED_ROUTES` in `locales.ts` decides per route pattern:

| Route | Built as | Search engines |
| --- | --- | --- |
| In `LOCALIZED_ROUTES` | Its own prerendered page | `noindex` until the language is in `INDEXED_TRANSLATIONS`; then indexed, in the sitemap, with `hreflang` links on every version |
| Any other | An empty shell that the app fills in at the requested URL: `/ja/app-shell/`, or `/ja/<text>-shell/` for a page with text of its own, such as `/ja/viewer-shell/` | Always `noindex` |

A pattern joins `LOCALIZED_ROUTES` when its main content is translated: article and update pages stay out while the
articles and the changelog are in English. This also keeps the lens pages, which grow with the catalog, from being
multiplied by the number of languages against the host's file limit.

`scripts/prerender.mjs` renders each language in a child process, because the app reads its language once, as its
modules load. It also appends the shell rules to `dist/_redirects`. Cloudflare Pages applies a rule even where a file
exists, so there is one rule per unlocalized pattern and never a `/ja/*` rule. The rules do nothing on the GitHub Pages
mirror, where those URLs get the English 404 page and show English text. To try the rules locally, serve `dist/` with
`npx wrangler pages dev dist`; `npm run preview` ignores them. The dev server handles `/ja/` through
`scripts/dev-locale-plugin.mjs`.

## Rules For Messages

- Write a whole sentence or label per key, with `{placeholders}` for the values. Never join translated fragments with
  `textRun` or a template string: word order differs between languages.
- A text that depends on a number is a plural message (`{ one: …, other: … }`) with a `{count}` value, not
  `pluralize()`, which knows only English. Each language lists exactly its own plural categories: English and German
  use `one` and `other`; Japanese and Korean only `other`.
- Notes put together from several whole sentences are joined with `sentences`; Japanese sets no space between them.
  Names listed inside a sentence are joined with `sentenceList`, and dates come from `displayDate` and `displayMonth`.
- A sentence with a link or a bold term inside it is one message with a placeholder for that element: render the two
  sides from `splitMsg`. `TermSentence` does so for a bold term.
- Never build an id, anchor, URL value or comparison from translated text. ESLint reports a translated `<option>` value.
  A group with a public `#group-…` anchor carries a separate `id` that is the same in every language.
- Pass the key as a literal so a search finds its uses. `msg("key")` without values also counts as fixed text for the
  `translation/owned-text` lint rule.
- Text that exists only in English gets `lang={ENGLISH_CONTENT_LANG}`, so a screen reader pronounces it as English:
  lens analyses, and lens data such as element roles, glass notes and focus descriptions.
- Text prefilled into a GitHub issue stays English, because the maintainer reads it.
- Workers and `src/optics/` must not call `msg()`, directly or through anything they import; lint and
  `messageImports.test.ts` refuse it. A worker cannot see the page's language,
  so engine code returns a code or a kind with its values, and the component words them. Why an analysis has no result is a
  code in `src/optics/analysis/reasons.ts`; `analysisReasonText.ts` holds the sentence for each. TypeScript cannot tell a
  code from text, so check that a new use of a reason goes through it. MTF notes and data limitations carry values with
  their code (`src/types/mtf.ts`); `mtf/mtfNoteText.ts` words them.
- A file a program may read is in English on every page: the MTF CSV files and the `#` metadata in them and in the SVG.
  Code that words the same facts for the page and for such a file takes a `Words` argument, `PAGE_WORDS` or
  `ENGLISH_WORDS` (`viewerMsg.ts`). The caption drawn into an exported picture follows the page's language.
- Lens, maker, mount and glass names, units and f-numbers stay as they are in every language. So do the short symbols
  drawn in the diagram and its buttons: EFL, BFD, FFD, EP, XP, F, H, N and the channel letters.
- A button label in capitals has little room, above all on a phone. The message comment says so; keep it short.
- Long prose does not belong in the message files. Maker, mount and format descriptions have files of their own; articles
  and lens analyses are in English only.
- Moving existing English text into a message must not change any prerendered page.

TypeScript rejects unknown keys and missing or misspelled values. `__tests__/src/i18n/translations.test.ts` checks what
types cannot: that every translation keeps its placeholders and has its language's plural forms.

## Lens Data Wording

Lens files are written in English and never refer to a translation. Three kinds of text in them repeat enough to be
translated on display: spec lines, patent example labels (`lensTerms.ts`) and element types (`elementTerms.ts`, viewer
only). Each language lists wordings in `messages/<id>/lensTerms.ts`:

- A key is the English wording in any letter case, with `{1}`, `{2}` … for its numbers in order. The translation may
  reorder them: `"{1} elements / {2} groups": "{2}群{1}枚"`.
- A key in parentheses is a note about a value or a shape. `"(design)"` covers "DESIGN F/2.9", "F/2.9 design" and
  "F/2.9 (DESIGN)".
- A text made of numbers, units and symbols needs no entry.
- A text is translated only when all of it is understood. Otherwise the English is shown, marked as English; a half
  translated line would hide what the source says.

Show these texts through `SpecLine`, `PatentExampleSuffix`, `specTerm`, `exampleTerm`, `elementTypeTerm` or
`elementLabelTerm`. A new lens needs no entry. `npm run i18n:status` reports how much of the catalog each list covers
and the most used wordings without a translation. Element roles, glass notes and focus descriptions are sentences
written for one lens and stay English, as do group names in the diagram.

## Keeping Translations Current

English text may change without touching a translation; the old translation stays in use. Each language folder has a
`translated-from.json` with the English text every entry was translated from, never shipped to the browser.

- `npm run i18n:status` lists missing entries, and outdated ones with the English before and after.
- `npm run i18n:record -- ja` records new entries. After updating an outdated translation, name its keys:
  `npm run i18n:record -- ja nav.home`. A test fails when an entry has no record.
- A description file names the English it translates by a fingerprint, `translatedFrom`, which the same command writes.
  Name an updated file `prose.maker.canon`.

## Adding A Language

1. Add its BCP 47 id to `LOCALES` in `src/i18n/locales.ts`.
2. Copy `src/i18n/messages/ja/` to a folder named after the id, without `translated-from.json`, and translate it. Take
   the lines `translatedFrom` out of the files in `prose/`. Leave out what is not ready. Then run
   `npm run i18n:record -- <id>`, and give the language its name in `LanguageSwitcher.tsx`.
3. Add it to `TRANSLATIONS` and `RECORDS` in `__tests__/src/i18n/translations.test.ts`, and to `LISTS` in
   `lensTerms.test.ts`.
4. Run `npm run build && npm run seo:audit`, which checks the new pages, shell and redirect rules. Then look at the lens
   viewer and its analysis tabs, also at phone width: chart labels and buttons have room for little more than the
   English.
5. Add the id to `OFFERED_TRANSLATIONS` when readers should see the language in the header.
6. Have a fluent reader who knows optics review the pages, then add the id to `INDEXED_TRANSLATIONS`.

# Localization Architecture

Read this before adding or changing interface text, or adding a language.

## Status

`msg()` and the Japanese messages exist; no page is served in another language yet, because nothing sets
`globalThis.__SITE_MESSAGES__` and no route has a language prefix. The remaining stages and the conversion order are
row F29 in `FEATURE_ADDITION_PLAN.md`. Text that is not in `src/i18n/messages/` is still written in the components.

## How A Message Is Found

| Module in `src/i18n/` | Purpose |
| --- | --- |
| `locales.ts` | The language ids and `localeOfPath`. Import-free, so build scripts can load it under plain Node. |
| `messages/en/*.ts` | English source messages, one file per area. The file name is the key prefix (`nav.ts` holds `nav.*`). |
| `messages/<id>/*.ts` | The same files in another language, each `satisfies TranslationOf<typeof source>`. |
| `types.ts` | Keys, placeholder values and translation shapes, derived from the English messages. |
| `msg.ts` | `msg(key, values)` for the page's language, and `createMsg(locale, translation)` for tests and tools. |

The language is fixed for the life of the document, or of the process while prerendering. Changing language loads
another page. `msg()` is therefore a plain function with no React context, safe in module-scope constants such as
`ANALYSIS_TABS`.

English is bundled with the app because it is also the fallback: a key missing from a translation shows its English
text, counted by English plural rules. Another language's messages are never imported by app code; they reach `msg.ts`
through `globalThis.__SITE_MESSAGES__`, which has to be set before the app's modules run.

## Rules For Messages

- Write a whole sentence or label per key, with `{placeholders}` for the values. Never join translated fragments with
  `textRun` or a template string: word order differs between languages.
- A text that depends on a number is a plural message (`{ one: …, other: … }`) with a `{count}` value, not
  `pluralize()`, which knows only English. Each language lists exactly its own plural categories: English and German
  use `one` and `other`; Japanese and Korean only `other`.
- Pass the key as a literal so a search finds its uses.
- Workers and `src/optics/` must not call `msg()`; lint refuses the import. A worker cannot see the page's language,
  so engine code returns a message key with its values and the component calls `msg()`.
- Lens, maker, mount and glass names, units and f-numbers stay as they are in every language.
- Long prose (maker and mount histories, articles, lens analyses) does not belong in the message files.
- Moving existing English text into a message must not change any prerendered page.

TypeScript rejects unknown keys and missing or misspelled values. `__tests__/src/i18n/translations.test.ts` checks what
types cannot: that every translation keeps its placeholders and has its language's plural forms.

## Adding A Language

1. Add its BCP 47 id to `LOCALES` in `src/i18n/locales.ts`.
2. Copy `src/i18n/messages/ja/` to a folder named after the id, and translate it. Leave out what is not ready.
3. Add it to `TRANSLATIONS` in `__tests__/src/i18n/translations.test.ts`; the test names a language that is missing.
4. Have a fluent reader who knows optics review it before the pages are offered to search engines.

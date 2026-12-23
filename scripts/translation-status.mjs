/**
 * Lists what each translation is missing and which entries translate English that has since changed.
 *
 * Every translation folder keeps `translated-from.json`: the English text each entry was translated from. An entry is
 * outdated when the English source no longer matches its record. The report ends with how much of the wording in the
 * lens files a language translates (`src/i18n/lensTerms.ts`).
 *
 *   npm run i18n:status                    # report every language
 *   npm run i18n:record -- ja              # record the English of new entries
 *   npm run i18n:record -- ja nav.home …   # record entries whose translation was updated to the current English
 *
 * Recording a language never clears an outdated entry that is not named, so a changed text cannot be waved through
 * by accident.
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { TRANSLATION_IDS } from "../src/i18n/locales.ts";
import { lensTermReport } from "./lens-term-coverage.mjs";
import { loadMessages, loadSummaries } from "./translation-messages.mjs";

const recordPath = (locale) =>
  fileURLToPath(new URL(`../src/i18n/messages/${locale}/translated-from.json`, import.meta.url));

function readRecord(locale) {
  return existsSync(recordPath(locale)) ? JSON.parse(readFileSync(recordPath(locale), "utf-8")) : {};
}

/** Everything a language translates one by one: its messages and the one-line descriptions of the catalog. */
const loadTexts = async (locale) => ({ ...(await loadMessages(locale)), ...(await loadSummaries(locale)) });

const isSame = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** Compare one translation with the English source: untranslated, unrecorded and outdated keys, in source order. */
export function translationStatus(source, translation, record) {
  const keys = Object.keys(source);
  const translated = keys.filter((key) => key in translation);
  return {
    total: keys.length,
    missing: keys.filter((key) => !(key in translation)),
    unrecorded: translated.filter((key) => !(key in record)),
    outdated: translated.filter((key) => key in record && !isSame(record[key], source[key])),
  };
}

/** The record after a translation update: current English for new and named keys, nothing for removed ones. */
export function updatedRecord(source, translation, record, named = []) {
  const unknown = named.filter((key) => !(key in source) || !(key in translation));
  if (unknown.length > 0) throw new Error(`Not translated messages: ${unknown.join(", ")}`);
  return Object.fromEntries(
    Object.keys(source)
      .filter((key) => key in translation)
      .map((key) => [key, key in record && !named.includes(key) ? record[key] : source[key]]),
  );
}

async function report() {
  const source = await loadTexts("en");
  for (const locale of TRANSLATION_IDS) {
    const translation = await loadTexts(locale);
    const record = readRecord(locale);
    const { total, missing, unrecorded, outdated } = translationStatus(source, translation, record);
    console.log(`${locale}: ${total - missing.length} of ${total} messages translated, ${outdated.length} outdated`);
    for (const key of missing) console.log(`  missing   ${key}: ${JSON.stringify(source[key])}`);
    for (const key of outdated) {
      console.log(
        `  outdated  ${key}\n    was  ${JSON.stringify(record[key])}\n    now  ${JSON.stringify(source[key])}`,
      );
      console.log(`    ${locale}   ${JSON.stringify(translation[key])}`);
    }
    if (unrecorded.length > 0) {
      console.log(`  ${unrecorded.length} new entries have no record; run: npm run i18n:record -- ${locale}`);
    }
    for (const line of await lensTermReport(locale)) console.log(line);
  }
}

async function record(locale, named) {
  if (!TRANSLATION_IDS.includes(locale)) {
    throw new Error(`Usage: npm run i18n:record -- <${TRANSLATION_IDS.join("|")}> [message keys]`);
  }
  const next = updatedRecord(await loadTexts("en"), await loadTexts(locale), readRecord(locale), named);
  writeFileSync(recordPath(locale), `${JSON.stringify(next, null, 2)}\n`, "utf-8");
  console.log(`Recorded the English source of ${Object.keys(next).length} "${locale}" messages.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [mode, locale, ...named] = process.argv.slice(2);
  (mode === "--record" ? record(locale, named) : report()).catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}

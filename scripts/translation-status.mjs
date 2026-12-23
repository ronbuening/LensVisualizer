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
 * The longer descriptions are files of their own (`prose/`), which name the English they translate by a fingerprint.
 * Their keys start with `prose.`, such as `prose.maker.canon`.
 *
 * Recording a language never clears an outdated entry that is not named, so a changed text cannot be waved through
 * by accident.
 */

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { TRANSLATION_IDS } from "../src/i18n/locales.ts";
import { lensTermReport } from "./lens-term-coverage.mjs";
import { importEnglishProse, loadMessages, loadProse, loadSummaries, proseFiles } from "./translation-messages.mjs";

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

/** A short fingerprint of an English description, kept in the file of its translation as `translatedFrom`. */
export function proseFingerprint(english) {
  return createHash("sha256").update(english).digest("hex").slice(0, 8);
}

const recordedFingerprint = (file) => file.match(/^translatedFrom: (\w+)$/m)?.[1];

/** Compare the description files of one translation with the English ones, both keyed "maker.canon". */
export function proseStatus(source, translation) {
  const translated = Object.keys(source).filter((key) => key in translation);
  const recorded = (key) => recordedFingerprint(translation[key]);
  return {
    total: Object.keys(source).length,
    missing: Object.keys(source).filter((key) => !(key in translation)),
    unrecorded: translated.filter((key) => !recorded(key)),
    outdated: translated.filter((key) => recorded(key) && recorded(key) !== proseFingerprint(source[key])),
  };
}

/** A description file that says which English it translates. */
export function recordProse(file, english) {
  const line = `translatedFrom: ${proseFingerprint(english)}\n`;
  return recordedFingerprint(file)
    ? file.replace(/^translatedFrom: \w+\n/m, line)
    : file.replace(/^---\n/, `---\n${line}`);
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
    const prose = proseStatus(await importEnglishProse(), loadProse(locale));
    const files = proseFiles(locale);
    console.log(
      `  descriptions: ${prose.total - prose.missing.length} of ${prose.total} translated, ${prose.outdated.length} outdated`,
    );
    for (const key of prose.missing) console.log(`  missing   prose.${key}`);
    for (const key of prose.outdated) console.log(`  outdated  prose.${key}: ${files[key]}`);
    if (prose.unrecorded.length > 0) {
      console.log(
        `  ${prose.unrecorded.length} new descriptions have no record; run: npm run i18n:record -- ${locale}`,
      );
    }
  }
}

async function record(locale, named) {
  if (!TRANSLATION_IDS.includes(locale)) {
    throw new Error(`Usage: npm run i18n:record -- <${TRANSLATION_IDS.join("|")}> [message keys]`);
  }
  const namedProse = named.filter((key) => key.startsWith("prose.")).map((key) => key.slice("prose.".length));
  const namedTexts = named.filter((key) => !key.startsWith("prose."));
  const next = updatedRecord(await loadTexts("en"), await loadTexts(locale), readRecord(locale), namedTexts);
  writeFileSync(recordPath(locale), `${JSON.stringify(next, null, 2)}\n`, "utf-8");
  console.log(`Recorded the English source of ${Object.keys(next).length} "${locale}" messages.`);

  const english = await importEnglishProse();
  const translation = loadProse(locale);
  const files = proseFiles(locale);
  const unknown = namedProse.filter((key) => !(key in english) || !(key in translation));
  if (unknown.length > 0) throw new Error(`Not translated descriptions: ${unknown.join(", ")}`);
  const changed = [...proseStatus(english, translation).unrecorded, ...namedProse];
  for (const key of changed) {
    writeFileSync(new URL(`../${files[key]}`, import.meta.url), recordProse(translation[key], english[key]), "utf-8");
  }
  console.log(`Recorded the English source of ${changed.length} descriptions.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [mode, locale, ...named] = process.argv.slice(2);
  (mode === "--record" ? record(locale, named) : report()).catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}

/** How much of the lens files' own wording a translation covers; part of `npm run i18n:status`. */

import { readdirSync } from "node:fs";
import { loadLensTerms, registerSourceHook } from "./translation-messages.mjs";

/** Uses of every element type, spec line and patent example label in the catalog. */
async function lensTexts() {
  const texts = { types: new Map(), specs: new Map(), examples: new Map() };
  const count = (uses, text) => uses.set(text, (uses.get(text) ?? 0) + 1);
  const files = readdirSync(new URL("../src/lens-data", import.meta.url), { recursive: true });
  for (const file of files.filter((name) => name.endsWith(".data.ts"))) {
    const { default: lens } = await import(new URL(`../src/lens-data/${file}`, import.meta.url).href);
    if (lens.visible === false) continue;
    for (const element of lens.elements) count(texts.types, element.type);
    for (const spec of lens.catalog.specs ?? []) count(texts.specs, spec);
    if (lens.source?.example) count(texts.examples, lens.source.example.label);
  }
  return texts;
}

let texts;

/** One line of the report per kind of text, with the most used wordings that a language does not translate. */
export async function lensTermReport(locale, listed = 8) {
  registerSourceHook();
  texts ??= await lensTexts();
  const { createSpecTranslation, createExampleTranslation } = await import("../src/i18n/lensTerms.ts");
  const { createTypeTranslation } = await import("../src/i18n/elementTerms.ts");
  const { siteTerms, viewerTerms } = await loadLensTerms(locale);
  const kinds = [
    ["element types", texts.types, createTypeTranslation(viewerTerms)],
    ["spec lines", texts.specs, createSpecTranslation(siteTerms)],
    ["patent examples", texts.examples, createExampleTranslation(siteTerms)],
  ];
  return kinds.map(([name, uses, translate]) => {
    const missing = new Map();
    let total = 0;
    let left = 0;
    for (const [text, count] of uses) {
      total += count;
      if (translate(text) !== null) continue;
      left += count;
      const wording = text.toLowerCase().replace(/\d+(?:[.,]\d+)*/g, "#");
      missing.set(wording, (missing.get(wording) ?? 0) + count);
    }
    const most = [...missing].filter(([, count]) => count > 1).sort((a, b) => b[1] - a[1]);
    const examples = most.slice(0, listed).map(([wording, count]) => `${wording} (${count})`);
    const share = ((100 * (total - left)) / total).toFixed(1);
    return `  ${name}: ${share}% of ${total} translated${examples.length > 0 ? `; most used without: ${examples.join(" | ")}` : ""}`;
  });
}

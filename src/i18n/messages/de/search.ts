import type { TranslationOf } from "../../types.js";
import type { search as source } from "../en/search.js";

export const search = {
  "search.title": "Objektivpatente und Erfinder suchen",
  "search.description": "Surface & Stop nach Objektivname, Patentnummer oder genanntem Erfinder durchsuchen.",
  "search.structuredName": "Suche nach Objektivpatenten",
  "search.heading": "Katalog durchsuchen",
  "search.intro":
    "Interaktive Objektivschnitte nach Name oder Patentnummer finden oder die Patentliste eines Erfinders öffnen.",
  "search.box.label": "Katalogsuche",
  "search.box.inputLabel": "Objektive, Patente und Erfinder suchen",
  "search.box.placeholder": "Objektiv, Patentnummer oder Erfinder",
  "search.box.submit": "Suchen",
  "search.suggestions.label": "Vorschläge aus dem Katalog",
  "search.suggestions.none": "Keine Treffer im Katalog.",
  "search.suggestions.all": "Alle Ergebnisse ansehen →",
  "search.suggestions.author": { one: "Erfinder · {count} Patent", other: "Erfinder · {count} Patente" },
  "search.suggestions.teleconverter": "Telekonverter · {factor}×",
  "search.suggestions.patent": "Patent · {lens}",
  "search.suggestions.unnamedPatent": "Patent",
  "search.suggestions.lens": "Objektiv",
  "search.results.prompt":
    "Zum Durchsuchen des Katalogs den Namen eines Objektivs oder Telekonverters, eine veröffentlichte Patentnummer oder den Namen eines Erfinders eingeben.",
  "search.results.none":
    "Keine Ergebnisse für „{query}“. Einen kürzeren Namen oder die Patentnummer ohne Satzzeichen versuchen.",
  "search.results.count": { one: "{count} Treffer für „{query}“", other: "{count} Treffer für „{query}“" },
  "search.results.limit": "Angezeigt werden die ersten {limit}; Suche eingrenzen.",
  "search.results.lenses": "Objektivnamen",
  "search.results.patents": "Patentnummern",
  "search.results.teleconverterMeta": {
    one: "– {factor}× · {count} passendes Objektiv",
    other: "– {factor}× · {count} passende Objektive",
  },
  "search.results.authorMeta": { one: "– {count} Patent", other: "– {count} Patente" },
} satisfies TranslationOf<typeof source>;

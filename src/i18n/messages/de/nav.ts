import type { TranslationOf } from "../../types.js";
import type { nav as source } from "../en/nav.js";

export const nav = {
  "nav.home": "Start",
  "nav.search": "Suche",
  "nav.lenses": "Objektive",
  "nav.lensLibrary": "Objektivbibliothek",
  "nav.makers": "Hersteller",
  "nav.mounts": "Anschlüsse",
  "nav.formats": "Formate",
  "nav.teleconverters": "Telekonverter",
  "nav.patents": "Patente",
  "nav.authors": "Erfinder",
  "nav.relationships": "Beziehungen",
  "nav.articles": "Artikel",
  "nav.updates": "Aktualisierungen",
  "nav.language": "Sprache: {language}",
} satisfies TranslationOf<typeof source>;

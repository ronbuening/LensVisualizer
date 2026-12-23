import type { TranslationOf } from "../../types.js";
import type { articles as source } from "../en/articles.js";

export const articles = {
  "articles.description":
    "{count} Artikel und Leitfäden zu optischer Konstruktion, Abbildungsfehlern und der Funktionsweise von Kameraobjektiven.",
  "articles.heading": "Alle Artikel",
  "articles.intro": "{count} Artikel und Leitfäden zu optischer Konstruktion und Objektivtechnik.",
  "articles.feed": "Neue Artikel abonnieren",
  "articles.gettingStarted": "Einstieg",
  "articles.series": "{count}-teilige Serie",
  "articles.toc.title": "Auf dieser Seite",
  "articles.toc.open": "Inhaltsverzeichnis öffnen",
  "articles.toc.close": "Inhaltsverzeichnis schließen",
  "articles.toc.show": "Inhalt",
  "articles.toc.hide": "Schließen",
  "articles.updates.description":
    "Aktualisierungen von Surface & Stop – neu aufgenommene Objektive sowie neue Funktionen, Korrekturen und Verbesserungen, mit einem Monatsarchiv für alles Frühere.",
  "articles.updates.intro":
    "Änderungen und neu aufgenommene Objektive aus {months}. Jeder Monat hat außerdem eine eigene Archivseite.",
  "articles.updates.changelog": "Änderungen",
  "articles.updates.changelogFeed": "Änderungen abonnieren",
  "articles.updates.noChangelog": "Keine Änderungen in diesem Monat.",
  "articles.updates.lenses": "Neue Objektive",
  "articles.updates.noLenses": "Keine neuen Objektive in diesem Monat.",
  "articles.updates.archive": "Monatsarchiv",
  "articles.updates.monthTitle": "Aktualisierungen im {month}",
  "articles.updates.monthDescription": "Neues auf Surface & Stop im {month}: {entries} und {diagrams}.",
  "articles.updates.monthIntro": "{entries} und {lenses} im {month}.",
  "articles.updates.entries": { one: "{count} Änderung", other: "{count} Änderungen" },
  "articles.updates.newLenses": { one: "{count} neues Objektiv", other: "{count} neue Objektive" },
  "articles.updates.newDiagrams": { one: "{count} neuer Objektivschnitt", other: "{count} neue Objektivschnitte" },
  "articles.updates.count": { one: "{count} Änderung", other: "{count} Änderungen" },
  "articles.updates.lensCount": { one: "{count} Objektiv", other: "{count} Objektive" },
  "articles.changeType.feature": "neu",
  "articles.changeType.fix": "behoben",
  "articles.changeType.lens": "Objektiv",
  "articles.changeType.improvement": "verbessert",
  "articles.changeType.article": "Artikel",
} satisfies TranslationOf<typeof source>;

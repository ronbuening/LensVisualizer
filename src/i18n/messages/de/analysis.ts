import type { TranslationOf } from "../../types.js";
import type { analysis as source } from "../en/analysis.js";

export const analysis = {
  "analysis.summary.label": "ÜBERSICHT",
  "analysis.summary.description":
    "Wichtigste paraxiale Kenngrößen und Abbildungsfehler bei aktuellem Fokus, Zoom und aktueller Blende.",
  "analysis.aberrations.label": "BILDFEHLER",
  "analysis.aberrations.description": "Sphärische Aberration, Bildfeldwölbung und Astigmatismus.",
  "analysis.chromatic.label": "FARBFEHLER",
  "analysis.chromatic.description":
    "Farblängsfehler (LoCA) und Farbquerfehler (TCA), mit Fokuslage und Strahlenfächern je Wellenlänge.",
  "analysis.coma.label": "KOMA",
  "analysis.coma.description": "Punktdiagramme und Strahlenfächer außeraxialer Strahlen zeigen die Koma im Bildfeld.",
  "analysis.mtf.label": "MTF",
  "analysis.mtf.description":
    "Berechnete Kontrastübertragung über Bildhöhe und Ortsfrequenz bei der aktuellen Einstellung.",
  "analysis.bokeh.label": "BOKEH",
  "analysis.bokeh.description": "Form und Struktur unscharfer Punktbilder im Bildfeld.",
  "analysis.distortion.label": "VERZEICHNUNG",
  "analysis.distortion.description":
    "Tonnen- oder kissenförmige Verzeichnung: wie sich gerade Linien zum Bildrand hin krümmen.",
  "analysis.breathing.label": "BREATHING",
  "analysis.breathing.description":
    "Änderung von Bildwinkel und Brennweite beim Fokussieren von unendlich bis in den Nahbereich (Focus Breathing).",
  "analysis.breathing.descriptionFixedFocus": "Fixfokus: kein Focus Breathing darstellbar",
  "analysis.breathing.descriptionFinite":
    "Änderung von Bildwinkel und Brennweite von der Fern- bis zur Naheinstellung.",
  "analysis.breathing.descriptionFinitePair":
    "Änderung von Bildwinkel und Brennweite über den Fokusbereich jedes Objektivs.",
  "analysis.vignetting.label": "VIGNETTIERUNG",
  "analysis.vignetting.description": "Relative Beleuchtungsstärke und Randabfall von der Bildmitte bis in die Ecken.",
  "analysis.pupils.label": "PUPILLEN",
  "analysis.pupils.description": "Lage von Eintritts- und Austrittspupille und ihre Verschiebung über das Bildfeld.",
  "analysis.fieldMap.label": "FELDKARTE",
  "analysis.fieldMap.description": "Zwei Größen über das ganze Bildformat, als Höhenlinien und als Farbe.",
  "analysis.drawerLabel": "Analyse: {tab}",
  "analysis.held": "Aktualisierung, sobald der Regler stillsteht.",
  "analysis.foldedNotice":
    "Durch Spiegel gefalteter Strahlengang. Die Analysen zählen nur Strahlen auf dem vorgesehenen Strahlengang; Streulicht, Streulichtblenden und der Reflexionsgrad der Spiegel sind nicht modelliert.",
  "analysis.movementNotice":
    "Dieser Reiter ist bei Tilt oder Shift nicht verfügbar. Seine Berechnung gilt nur für das zentrierte Objektiv und bleibt ausgeblendet, solange nicht jeder Abschnitt für den feststehenden Sensor durchgerechnet wird.",
  "analysis.fisheyeNotice":
    "Zirkulare Fischaugenprojektion ({projection}): Bildwinkel {field}°. Reiter, die die Projektion berücksichtigen, rechnen bei großen Feldwinkeln mit Richtungsvektoren statt mit Strahlsteigungen; Abschnitte, die nur mit Steigungen rechnen, bleiben in ihrem geprüften Bereich.",
  "analysis.fisheyeCircleNotice":
    "Zirkulare Fischaugenprojektion ({projection}): Bildwinkel {field}°, Bildkreis {circle}\u00a0mm. Reiter, die die Projektion berücksichtigen, rechnen bei großen Feldwinkeln mit Richtungsvektoren statt mit Strahlsteigungen; Abschnitte, die nur mit Steigungen rechnen, bleiben in ihrem geprüften Bereich.",
  "analysis.equidistant": "äquidistant",
  "analysis.equisolid": "flächentreu",
} satisfies TranslationOf<typeof source>;

import type { TranslationOf } from "../../types.js";
import type { mtfData as source } from "../en/mtfData.js";

export const mtfData = {
  "mtfData.warning": "Eingeschränkte Daten für dieses Diagramm",
  "mtfData.warningCount": "Eingeschränkte Daten für dieses Diagramm ({count})",
  "mtfData.notesCount": "Hinweise zu den Daten dieses Objektivs ({count})",
  "mtfData.showAnyway": "Diagramm trotzdem anzeigen",
  "mtfData.atStation": "{station}: {text}",
  "mtfData.namesMore": "{names} sowie {count} weitere",
  "mtfData.namesInLens": "{names} im Objektiv",
  "mtfData.namesInConverter": "{names} im Telekonverter",
  "mtfData.referenceOnly":
    "{spectrum} ist für diese Konstruktionsdaten nicht verfügbar, weil {gap}. Das Diagramm zeigt nur die Referenzwellenlänge {wavelength}\u00a0nm; Farbfehler sind daher nicht enthalten.",
  "mtfData.partialLine": {
    one: "{count} von {total} Gläsern hat gemessene Brechzahlen für Rot und Blau, aber keine gemessene g-Brechzahl; diese ist geschätzt.",
    other:
      "{count} von {total} Gläsern haben gemessene Brechzahlen für Rot und Blau, aber keine gemessene g-Brechzahl; diese ist geschätzt.",
  },
  "mtfData.partialLineOthers": {
    one: "{count} weiteres Glas ist nur durch {references} bekannt, seine Dispersion ist daher geschätzt.",
    other: "{count} weitere Gläser sind nur durch {references} bekannt, ihre Dispersion ist daher geschätzt.",
  },
  "mtfData.partialLineNames": "Geschätzt: {names}.",
  "mtfData.everyGlass":
    "Alle Gläser sind nur durch {references} bekannt, sämtliche Dispersionswerte sind daher geschätzt.",
  "mtfData.someGlasses": {
    one: "{count} von {total} Gläsern ({names}) ist nur durch {references} bekannt, seine Dispersion ist daher geschätzt.",
    other:
      "{count} von {total} Gläsern ({names}) sind nur durch {references} bekannt, ihre Dispersion ist daher geschätzt.",
  },
  "mtfData.estimatedLine": "Die Brechzahlen bei der gewählten Wellenlänge sind geschätzt.",
  "mtfData.estimatedPhotopic":
    "Der primäre Farbfehler bleibt exakt; das sekundäre Spektrum ist in diesen photopischen Kurven eine Näherung.",
  "mtfData.estimatedCdf":
    "Der primäre Farbfehler bleibt exakt; das sekundäre Spektrum ist in diesen C/d/F-Kurven eine Näherung.",
  "mtfData.planeInFront":
    "Die hinterlegte Bildebene liegt {offset}\u00a0mm vor dem paraxialen Fokus dieser Konstruktionsdaten; die bildseitige Schnittweite in den Objektivdaten passt also nicht zu deren Flächen.",
  "mtfData.planeBehind":
    "Die hinterlegte Bildebene liegt {offset}\u00a0mm hinter dem paraxialen Fokus dieser Konstruktionsdaten; die bildseitige Schnittweite in den Objektivdaten passt also nicht zu deren Flächen.",
  "mtfData.planeRefocused":
    "Diese Kurven sind auf die beste Schärfe auf der Achse neu fokussiert und gelten nicht für die Soll-Bildebene.",
  "mtfData.planeOutOfFocus": "Diese Kurven gelten für die hinterlegte Ebene und sind defokussiert.",
  "mtfData.fieldEndsAperture":
    "Die modellierten freien Durchmesser begrenzen das Bildfeld auf {edge}\u00a0mm, die Formatecke bei {corner}\u00a0mm wird nicht erreicht.",
  "mtfData.fieldEndsAnnulus":
    "Das modellierte Bildfeld endet bei {edge}\u00a0mm, wo das Referenzstrahlenpaar der Ringzone nicht mehr vollständig ist; die Formatecke bei {corner}\u00a0mm wird nicht erreicht.",
  "mtfData.uncharted": {
    one: "{count} von {total} Feldpunkten liegt jenseits dieser Grenze und ist nicht aufgetragen.",
    other: "{count} von {total} Feldpunkten liegen jenseits dieser Grenze und sind nicht aufgetragen.",
  },
  "mtfData.scale":
    "Die Brennweite der Konstruktionsdaten ({design}\u00a0mm) weicht um {percent}\u00a0% von den {marketed}\u00a0mm laut Hersteller ab; Frequenzen in lp/mm gelten daher im Maßstab der Konstruktionsdaten, nicht des Serienobjektivs.",
  "mtfData.omittedCoefficients": {
    one: "In der Quelle fehlen Asphärenkoeffizienten für Fläche {surfaces}: {note}",
    other: "In der Quelle fehlen Asphärenkoeffizienten für die Flächen {surfaces}: {note}",
  },
  "mtfData.omittedTerms": {
    one: "In der Quelle sind einzelne Asphärenterme für Fläche {surfaces} leer gelassen: {note}",
    other: "In der Quelle sind einzelne Asphärenterme für die Flächen {surfaces} leer gelassen: {note}",
  },
  "mtfData.omittedTermsZero": "Diese Kurven beruhen darauf, dass diese Terme gleich null gesetzt sind.",
  "mtfData.omittedEquation": {
    one: "Die Asphärengleichung der Quelle fehlt für Fläche {surfaces} oder ist mehrdeutig: {note}",
    other: "Die Asphärengleichung der Quelle fehlt für die Flächen {surfaces} oder ist mehrdeutig: {note}",
  },
  "mtfData.omittedEquationRead": "Diese Kurven beruhen auf dieser dokumentierten Auslegung.",
  "mtfData.standIn": "Diese Kurven beschreiben den modellierten Ersatz, nicht das Objektiv selbst.",
  "mtfData.aperturesEstimated":
    "Außeraxiale Kurven hängen von freien Durchmessern ab, die geschätzt oder rekonstruiert und nicht in der Quelle angegeben sind.",
  "mtfData.aperturesMeasured":
    "Aus Abbildungen der Quelle gemessene freie Durchmesser sind mit einer Messunsicherheit behaftet; außeraxiale Kurven hängen von diesen Messungen ab.",
  "mtfData.erratumOne":
    "Ein abgedruckter Wert (Fläche {surface}, {field}) widerspricht den eigenen Daten der Quelle und ist hier berichtigt: Die Quelle nennt {printed}, diese Konstruktionsdaten verwenden {applied}.",
  "mtfData.erratumMany":
    "{count} abgedruckte Werte ({values}) widersprechen den eigenen Daten der Quelle und sind hier berichtigt.",
  "mtfData.erratumValue": "Fläche {surface}, {field}",
  "mtfData.erratumPlane": "eine Planfläche (Radius unendlich)",
  "mtfData.inconsistent":
    "Die Konstruktionsdaten der Quelle widersprechen sich selbst, und die Ursache ist nicht eingegrenzt; diese Kurven beschreiben daher die abgedruckte Tabelle: {notes}",
  "mtfData.foldedModel":
    "Die halben freien Durchmesser sind geschätzt. Streulichtblenden, Streulicht und der Reflexionsgrad der Spiegel sind im Modell nicht enthalten.",
  "mtfData.foldedDisc":
    "Die hinterlegte Scheibe {label} legt die zentrale Abschattung mit einem Radius von {radius}\u00a0mm fest.",
  "mtfData.foldedAnnulus":
    "Die Durchrechnung verwendet die hinterlegte Geometrie der Abschattung. Der Bezug der Ringzone verwendet {radius}\u00a0mm als Innenradius.",
  "mtfData.tracedScale":
    "Der mit dem Strahlenpaar der Ringzone durchgerechnete Bildmaßstab ({traced}\u00a0mm) weicht um {percent}\u00a0% von der angegebenen Konstruktionsbrennweite ({declared}\u00a0mm) ab. Frequenzen gelten im durchgerechneten Bildmaßstab.",
} satisfies TranslationOf<typeof source>;

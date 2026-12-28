import type { TranslationOf } from "../../types.js";
import type { reasons as source } from "../en/reasons.js";

export const reasons = {
  "reasons.finiteFocus":
    "Für Objektive ohne Unendlichstellung noch nicht verfügbar: Diese Analyse rechnet mit einem Objekt im Unendlichen.",
  "reasons.finiteFocusMovedPupils":
    "Für Objektive ohne Unendlichstellung noch nicht verfügbar: Die Pupillenabtastung bei Tilt und Shift rechnet mit einem Objekt im Unendlichen.",
  "reasons.axialFieldCurvature":
    "Bildfeldwölbung und Astigmatismus erfordern bei gefaltetem Strahlengang eine Bildebene senkrecht zur Achse.",
  "reasons.axialComa": "Die Komaanalyse erfordert bei gefaltetem Strahlengang eine Bildebene senkrecht zur Achse.",
  "reasons.axialChromatic":
    "Die Farbfehleranalyse erfordert bei gefaltetem Strahlengang eine Bildebene senkrecht zur Achse.",
  "reasons.axialDistortion":
    "Die Verzeichnung erfordert bei gefaltetem Strahlengang eine Bildebene senkrecht zur Achse.",
  "reasons.axialVignetting":
    "Die Vignettierung erfordert bei gefaltetem Strahlengang eine Bildebene senkrecht zur Achse.",
  "reasons.axialMtf": "Die MTF erfordert bei gefaltetem Strahlengang eine Bildebene senkrecht zur Achse.",
  "reasons.axialWorkingFNumber":
    "Die effektive Blendenzahl erfordert bei gefaltetem Strahlengang eine Bildebene senkrecht zur Achse.",
  "reasons.obstructedStop": "Dieser Analyseabschnitt ist für Blenden mit zentraler Abschattung noch nicht verfügbar.",
  "reasons.vignettingMovedPath": "Die Vignettierung ist auf diesem Strahlengang nur im zentrierten Zustand verfügbar.",
  "reasons.fieldMovedPath":
    "Die Bildfeldanalyse bei feststehendem Sensor ist auf diesem Strahlengang bei aktivem Tilt oder Shift nicht verfügbar.",
  "reasons.notMovementAware":
    "Dieser Analyseabschnitt berücksichtigt Tilt und Shift noch nicht. Ist eines davon aktiv, werden die Ergebnisse des zentrierten Objektivs nicht angezeigt.",
  "reasons.breathingFolded":
    "Focus Breathing erfordert eine Rechnung erster Ordnung, die es für diesen gefalteten Strahlengang noch nicht gibt.",
  "reasons.finiteLaunch": "Der Strahlstart aus endlichem Abstand ist auf diesem Strahlengang noch nicht modelliert.",
  "reasons.sphericalSidePlane":
    "Die sphärische Aberration wird bei seitlich ausgerichteter Bildebene nicht unterstützt.",
  "reasons.annulusPairBlocked": "Das Referenzstrahlenpaar der Ringzone auf M1 ist bei dieser Blende blockiert.",
  "reasons.focusVirtual":
    "Der axiale Fokus ist virtuell und liegt in Strahlrichtung vor der letzten physisch getroffenen Fläche.",
  "reasons.raysParallel":
    "Die durchgelassenen Strahlen sind parallel, daher gibt es keinen endlichen Schnittpunkt mit der Achse.",
  "reasons.tooFewPairs":
    "Zu wenige Strahlenpaare folgen dem vorgesehenen Strahlengang, um die sphärische Aberration zu bestimmen.",
  "reasons.noOpenMarginal": "Kein möglicher Randstrahl gelangt durch die offene Ringzone.",
  "reasons.noMarginalPair": "Kein Randstrahlenpaar folgt dem vorgesehenen Strahlengang.",
  "reasons.bestFocusUnreachable":
    "Nicht alle abgetasteten Strahlen können nach ihrer letzten Fläche die Ebene bester Schärfe erreichen.",
  "reasons.apertureClosed": "Die Blende ist geschlossen.",
  "reasons.defocusTooSmall": "Die Defokussierung ist zu klein, um die Unschärfe einzuordnen (mindestens 0,5\u00a0µm).",
  "reasons.noAxialField": "Für die Achse ist keine Feldgeometrie verfügbar.",
  "reasons.noTransmittedAnnulus": "Bei dieser Blende gibt es keine lichtdurchlässige Ringzone.",
  "reasons.tooFewBlurRays":
    "Zu wenige Strahlen des vorgesehenen Strahlengangs erreichen das Bild, um die Unschärfe einzuordnen.",
  "reasons.noAxialDirection": "Das austretende Bündel hat keine axiale Richtung.",
  "reasons.defocusPlanesUnreachable":
    "Zu wenige Strahlen erreichen nach ihrer letzten Fläche beide Defokussierungsebenen.",
} satisfies TranslationOf<typeof source>;

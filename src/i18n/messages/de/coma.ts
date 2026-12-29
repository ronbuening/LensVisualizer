import type { TranslationOf } from "../../types.js";
import type { coma as source } from "../en/coma.js";

export const coma = {
  "coma.detailField": "Feldpunkt der Fächer",
  "coma.detailFieldLabel": "Feldpunkt der ausführlichen Koma-Strahlenfächer",
  "coma.detailDefault": "Standard",
  "coma.detailDefaultTitle": "Für dieses Objektiv hinterlegten außeraxialen Feldpunkt verwenden ({field})",
  "coma.detailFieldTitle": "{field} des aktuellen halben Bildfelds verwenden",
  "coma.detailDefaultIs": "Standard: {field}",
  "coma.unavailable": "Die Koma-Analyse für Tilt/Shift ist nicht verfügbar.",
  "coma.noteAnnulus":
    "Bezugspunkt der Koma ist der mittlere Bildpunkt zweier gegenüberliegender Strahlen in der Referenzzone des Rings. Feldpunkte, an denen einer der beiden Referenzstrahlen verloren geht, entfallen.",
  "coma.noteOffPath":
    "Strahlen, die den vorgesehenen Strahlengang verlassen, gelten als „abseits“ und werden ausgeschlossen.",
  "coma.noteBlocker":
    "Als zentrale Abschattung dient die in den Konstruktionsdaten hinterlegte. Ein Strahl kann deshalb als „abseits“ ausgeschlossen werden, obwohl ihn in Wirklichkeit der Fangspiegel abgeschattet hätte.",
  "coma.noteInfinity":
    "Das Objekt liegt bei dieser Fokuseinstellung weiterhin im Unendlichen. Strahlenfächer und Punktdiagramme enthalten daher eine Defokussierung.",
  "coma.spots.title": "Punktdiagramme, bezogen auf den Hauptstrahl",
  "coma.spots.titleAnnulus": "Punktdiagramme, bezogen auf die Ringzone",
  "coma.spots.helpLabel": "Hilfe zu den Punktdiagrammen",
  "coma.spots.helpAnnulus":
    "Jedes berechnete Punktdiagramm ist relativ zum mittleren Bildpunkt der Referenzstrahlen der Ringzone aufgetragen. Die schematische Darstellung übernimmt die berechnete Ausdehnung.",
  "coma.spots.help":
    "Die berechnete Darstellung tastet an ausgewählten Feldpunkten ein festes, gleichmäßiges Kreismuster auf der realen Aperturblende ab, wie in OpticStudio mit Ray Aiming und in CODE V, und trägt jeden Durchstoßpunkt in der Bildebene relativ zum Hauptstrahl auf. Diese Punktdiagramme realer Strahlen enthalten neben der Koma auch Defokussierung, Astigmatismus, Vignettierung und Abbildungsfehler höherer Ordnung. Die schematische Darstellung ist keine weitere Durchrechnung: Sie überträgt die berechnete Ausdehnung zum Vergleich in eine Koma-Skizze, wie sie in Lehrbüchern steht.",
  "coma.spots.introAnnulus":
    "Die berechneten Punktdiagramme zeigen die abgetastete Ringzone im selben Maßstab wie die schematische Darstellung.",
  "coma.spots.intro":
    "Links: Punktdiagramme realer Strahlen, bezogen auf den Hauptstrahl, tangential und sagittal im gleichen Maßstab, mit Schwerpunkt und RMS-Radius. Rechts: schematische Koma zum Vergleich, auf denselben berechneten Maßstab normiert.",
  "coma.spots.traced": "Punktdiagramme realer Strahlen",
  "coma.spots.schematic": "Schematische Koma zum Vergleich",
  "coma.spots.outerSummary": "Kennwerte des Punktdiagramms bei {field} des halben Bildfelds",
  "coma.spots.rangeTitle":
    "Halbe Kantenlänge des gemeinsamen quadratischen Ausschnitts, auf den alle berechneten und schematischen Teilbilder normiert sind.",
  "coma.spots.range": "BEREICH",
  "coma.spots.rmsTitle":
    "Gewichteter RMS-Radius um den Schwerpunkt des berechneten Punktdiagramms am äußersten auswertbaren Feldpunkt.",
  "coma.spots.rms": "RMS AUSSEN",
  "coma.spots.ee50Title":
    "Radius um den Schwerpunkt des Flecks, der am äußersten nutzbaren Feldpunkt die Hälfte der durchgerechneten Energie enthält.",
  "coma.spots.ee50": "EE50 AUSSEN",
  "coma.spots.ee80Title":
    "Radius um den Schwerpunkt des Flecks, der am äußersten nutzbaren Feldpunkt 80 % der durchgerechneten Energie enthält.",
  "coma.spots.ee80": "EE80 AUSSEN",
  "coma.spots.geometric":
    "RMS-Radius und Radien der eingeschlossenen Energie sind geometrisch: Sie zählen durchgerechnete Strahlen und lassen die Beugung außer Acht.",
  "coma.spots.tTitleAnnulus":
    "Tangentiale Ausdehnung der auf die Ringzone bezogenen Punktwolke am äußersten auswertbaren Feldpunkt.",
  "coma.spots.tTitle":
    "Tangentiale Ausdehnung der auf den Hauptstrahl bezogenen Punktwolke am äußersten auswertbaren Feldpunkt.",
  "coma.spots.tSpan": "AUSDEHNUNG T",
  "coma.spots.sTitleAnnulus":
    "Sagittale Ausdehnung der auf die Ringzone bezogenen Punktwolke am äußersten auswertbaren Feldpunkt.",
  "coma.spots.sTitle":
    "Sagittale Ausdehnung der auf den Hauptstrahl bezogenen Punktwolke am äußersten auswertbaren Feldpunkt.",
  "coma.spots.sSpan": "AUSDEHNUNG S",
  "coma.spots.tailTitle":
    "Richtung des Komaschweifs am äußersten auswertbaren Feldpunkt, ermittelt aus der berechneten Punktwolke durch Vergleich der tangentialen Ausdehnung beiderseits des Schwerpunkts.",
  "coma.spots.tail": "SCHWEIF AUSSEN",
  "coma.spots.ratioTitle":
    "Verhältnis der sagittalen zur tangentialen Ausdehnung der berechneten Punktwolke am äußersten auswertbaren Feldpunkt. Kleinere Werte bedeuten eine stärker gestreckte Komafigur.",
  "coma.spots.ratio": "S/T AUSSEN",
  "coma.spots.unusable": "Für diese Einstellung lässt sich kein Punktdiagramm realer Strahlen berechnen.",
  "coma.tail.edge": "zum Rand",
  "coma.tail.center": "zur Mitte",
  "coma.tail.balanced": "ausgeglichen",
  "coma.tile.obstructed": "{count} von {total} abgeschattet",
  "coma.tile.offPath": "{stray} abseits · {clipped} vignettiert",
  "coma.tile.offPathUnaimed": "{stray} abseits · {clipped} vignettiert · {unaimed} verfehlt",
  "coma.tile.annulus": "Bezug: Ringzone",
  "coma.tile.chief": "Bezug: Hauptstrahl",
  "coma.tile.height": "Bildhöhe (mm)",
  "coma.tile.traced1": "Punktdiagramm",
  "coma.tile.traced2": "realer Strahlen",
  "coma.tile.schematic1": "Schematische",
  "coma.tile.schematic2": "Koma-Skizze",
  "coma.key.crosshair": "Fadenkreuz",
  "coma.key.annulus": "Ringzonenreferenz",
  "coma.key.chief": "Referenz: Hauptstrahl",
  "coma.key.diamond": "Raute",
  "coma.key.centroid": "Schwerpunkt",
  "coma.key.circle": "Kreis",
  "coma.key.rms": "RMS-Radius",
  "coma.key.dot": "Punktgröße / Deckkraft",
  "coma.key.weight": "Gewicht des Strahls",
  "coma.key.outline": "Umriss",
  "coma.key.footprint": "schematische Komafigur",
  "coma.key.axes": "Sagittal (waagerecht) / tangential (senkrecht)",
  "coma.key.scaleAnnulus": "Skala relativ zur Ringzonenreferenz (mm)",
  "coma.key.scaleChief": "Skala relativ zum Hauptstrahl (mm)",
  "coma.grid.tracedAnnulus":
    "Punktdiagramme realer Strahlen, bezogen auf die Ringzone. Jedes Teilbild zeigt die durchgelassenen Strahlen auf einer gemeinsamen quadratischen Skala.",
  "coma.grid.traced":
    "Punktdiagramme realer Strahlen, bezogen auf den Hauptstrahl. Für jedes Teilbild wird ein festes Kreismuster auf der realen Blende durchgerechnet; aufgetragen sind die tangentialen und sagittalen Bildhöhen relativ zum Hauptstrahl auf einer gemeinsamen quadratischen Skala.",
  "coma.grid.schematic":
    "Schematische Koma zum Vergleich. Jedes Teilbild überträgt die berechnete Ausdehnung des Punktdiagramms in eine normierte Koma-Skizze nach Lehrbuchart, auf derselben gemeinsamen quadratischen Skala.",
  "coma.grid.meridionalAnnulus": "Vorschau der meridionalen Strahlenfächer, zentriert auf die Ringzonenreferenz.",
  "coma.grid.meridional":
    "Vorschau meridionaler Strahlenfächer an ausgewählten Feldpunkten. Jedes Teilbild zeigt den auf den Hauptstrahl zentrierten außeraxialen Fächer, kein vollständiges zweidimensionales Punktdiagramm.",
  "coma.grid.pupilAxis": "Pupillenkoordinate auf der realen Blende (−1 bis +1)",
  "coma.fanT.title": "Tangentialer Strahlenfächer",
  "coma.fanT.helpLabel": "Hilfe zum tangentialen Strahlenfächer",
  "coma.fanT.helpAnnulus":
    "Tangentiale Bildkoordinate y relativ zur Ringzonenreferenz, aufgetragen über der Position auf der realen Aperturblende.",
  "coma.fanT.helpFolded":
    "Tangentiale Bildkoordinate y relativ zum durchgerechneten Hauptstrahl, aufgetragen über der Position auf der realen Aperturblende.",
  "coma.fanT.help":
    "Tangentialer Strahlenfächer am gewählten außeraxialen Feldpunkt, eine eindimensionale Darstellung der Queraberration: Bildkoordinate y relativ zum Hauptstrahl über der tangentialen Pupillenkoordinate. Sie macht komaartige Asymmetrie sichtbar, ist aber weder ein vollständiges zweidimensionales Punktdiagramm noch ein reiner Seidel-Koeffizient der Koma. Die Pupillenkoordinaten sind gleichmäßig verteilte Positionen auf der realen Aperturblende, wie in OpticStudio mit Ray Aiming und in CODE V. Striche am unteren Rand markieren Strahlen, die an einer anderen Öffnung vignettiert werden.",
  "coma.fanT.introAnnulus":
    "Tangentiale Durchstoßpunkte relativ zum mittleren Bildpunkt der Referenzstrahlen der Ringzone.",
  "coma.fanT.intro":
    "Tangentialer Strahlenfächer mit dichter meridionaler Abtastung der Pupille am gewählten außeraxialen Feldpunkt. Die Werte sind relativ zum durchgerechneten Hauptstrahl aufgetragen; die Nulllinie ist also dessen Durchstoßpunkt und keine absolute Höhe im Bildformat.",
  "coma.fanT.spanAnnulus": "Spannweite des tangentialen Fächers über alle gültigen Strahlen.",
  "coma.fanT.span":
    "Spannweite des tangentialen Fächers: größter minus kleinster y-Durchstoßpunkt relativ zum Hauptstrahl über alle gültigen Strahlen.",
  "coma.fanT.deltaAnnulus":
    "Differenz oben minus unten, mit Vorzeichen, für das äußerste verbliebene Strahlenpaar mit gleichem Radius.",
  "coma.fanT.delta":
    "Differenz oben minus unten der äußeren Strahlen, mit Vorzeichen, weiterhin relativ zum Hauptstrahl.",
  "coma.fanT.unusable": "Für diese Einstellung lässt sich kein tangentialer Strahlenfächer berechnen.",
  "coma.fanS.title": "Sagittaler Strahlenfächer",
  "coma.fanS.helpLabel": "Hilfe zum sagittalen Strahlenfächer",
  "coma.fanS.helpAnnulus":
    "Sagittale Bildkoordinate x relativ zur Ringzonenreferenz, aufgetragen über der Position auf der realen Aperturblende.",
  "coma.fanS.help":
    "Sagittaler Strahlenfächer am gewählten außeraxialen Feldpunkt, eine eindimensionale Darstellung der Queraberration: Bildkoordinate x relativ zum Hauptstrahl über der sagittalen Pupillenkoordinate. Der Vergleich mit dem tangentialen Fächer zeigt richtungsabhängige Asymmetrie. Die Pupillenkoordinaten sind gleichmäßig verteilte Positionen auf der realen Aperturblende, wie in OpticStudio mit Ray Aiming und in CODE V.",
  "coma.fanS.introAnnulus":
    "Sagittale Durchstoßpunkte relativ zum mittleren Bildpunkt der Referenzstrahlen der Ringzone.",
  "coma.fanS.intro":
    "Sagittaler Strahlenfächer mit dichter sagittaler Abtastung der Pupille am gewählten außeraxialen Feldpunkt. Die Werte sind relativ zum durchgerechneten Hauptstrahl senkrecht zur Tangentialebene aufgetragen.",
  "coma.fanS.spanAnnulus": "Spannweite des sagittalen Fächers über alle gültigen Strahlen.",
  "coma.fanS.span":
    "Spannweite des sagittalen Fächers: größter minus kleinster x-Durchstoßpunkt relativ zum Hauptstrahl über alle gültigen Strahlen.",
  "coma.fanS.deltaAnnulus":
    "Differenz rechts minus links, mit Vorzeichen, für das äußerste verbliebene Strahlenpaar mit gleichem Radius.",
  "coma.fanS.delta":
    "Differenz rechts minus links der äußeren Strahlen, mit Vorzeichen, weiterhin relativ zum Hauptstrahl.",
  "coma.fanS.unusable": "Für diese Einstellung lässt sich kein sagittaler Strahlenfächer berechnen.",
  "coma.fan.span": "SPANNWEITE",
  "coma.fan.delta": "DIFFERENZ AUSSEN",
  "coma.fan.evenTitle":
    "Mittlerer Durchstoßpunkt des äußersten verbliebenen Strahlenpaars mit gleichem Radius, relativ zur Ringzonenreferenz.",
  "coma.fan.even": "MITTELWERT AUSSEN",
  "coma.fan.pairTitle": "Pupillenkoordinaten des Strahlenpaars mit Vorzeichen, als Bruchteil des realen Blendenradius.",
  "coma.fan.pair": "PUPILLENPAAR",
  "coma.plot.annulus": "Strahlenfächer relativ zum mittleren Bildpunkt der Referenzstrahlen der Ringzone.",
  "coma.plot.tangential":
    "Tangentialer Strahlenfächer. Eine dichte Abtastung der Pupille für den außeraxialen Feldpunkt wird auf die Bildebene projiziert und relativ zum Hauptstrahl aufgetragen. Das zeigt die asymmetrische Streuung, ist aber kein vollständiges zweidimensionales Punktdiagramm.",
  "coma.plot.sagittal":
    "Sagittaler Strahlenfächer. Eine dichte sagittale Abtastung der Pupille für den außeraxialen Feldpunkt zeigt die Streuung der x-Durchstoßpunkte in der Bildebene relativ zum Hauptstrahl.",
  "coma.plot.yAnnulus": "Bild-y relativ zur Ringzone (mm)",
  "coma.plot.y": "Bild-y relativ zum Hauptstrahl (mm)",
  "coma.plot.xAnnulus": "Bild-x relativ zur Ringzone (mm)",
  "coma.plot.x": "Bild-x relativ zum Hauptstrahl (mm)",
  "coma.plot.pupilT": "Tangentiale Pupillenkoordinate (−1 bis +1)",
  "coma.plot.pupilS": "Sagittale Pupillenkoordinate (−1 bis +1)",
} satisfies TranslationOf<typeof source>;

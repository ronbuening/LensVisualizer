import type { TranslationOf } from "../../types.js";
import type { vignetting as source } from "../en/vignetting.js";

export const vignetting = {
  "vignetting.title": "Vignettierung / relative Beleuchtungsstärke",
  "vignetting.helpLabel": "Hilfe zur Vignettierung",
  "vignetting.help":
    "Unvignettiert: Anteil eines regelmäßigen Strahlenrasters über der realen Aperturblende, der nach Prüfung an jeder Öffnung das Bild erreicht; so zählt auch das Vignetting Diagram von OpticStudio. Der Wert ist rein geometrisch (ohne Absorption und Verluste an den Vergütungen) und absolut: Schneidet ein Linsenrand das axiale Bündel an, liegt er schon auf der Achse unter 100\u00a0%. Im Nahbereich gehen die Strahlen jedes Feldpunkts von einem Punkt der scharf gestellten Objektebene aus; wo ein Hinweis darauf steht, kommen sie aus dem Unendlichen. Als Feldwinkel gilt weiterhin der Winkel des Hauptstrahls. Relative Beleuchtungsstärke: berechnet nach Rimmer, wie in OpticStudio. Jeder durchgelassene Strahl wird über eine Referenzsphäre auf den Bildpunkt bezogen. Der projizierte Raumwinkel des Bündels in bildseitigen Richtungskosinus, gewichtet mit Reintransmission und n′², wird durch den Wert auf der Achse geteilt.",
  "vignetting.helpDesign":
    "Der unvignettierte Anteil ist die Zahl der Strahlen, die das Bild auf dem vorgesehenen Strahlengang erreichen, geteilt durch die entsprechende Zahl auf der Achse. Für die relative Beleuchtungsstärke wird der projizierte Raumwinkel nach Rimmer, gewichtet mit Reintransmission und n′², durch seinen Wert auf der Achse geteilt. Bei Blenden mit Abschattung müssen beide Referenzstrahlen der Ringzone das Bild erreichen, damit die Bezugsgröße der relativen Beleuchtungsstärke definiert ist.",
  "vignetting.edgeUnvignetted": "Unvignettiert am Rand",
  "vignetting.edgeIllumination": "Rel. Beleuchtung am Rand",
  "vignetting.field": "Feldwinkel",
  "vignetting.obstruction": "Nominelle Abschattung",
  "vignetting.obstructionOver": "Abschattungsfläche relativ zur Öffnungsfläche",
  "vignetting.axialOpen": "Freier Anteil auf der Achse",
  "vignetting.infinityObject.moved":
    "Bei Tilt oder Shift rechnet die Vignettierung weiterhin mit einem Objekt im Unendlichen; die Beleuchtungsstärke in den Ecken ist bei dieser Fokusentfernung daher nur eine Näherung.",
  "vignetting.infinityObject.designPath":
    "Spiegelobjektive und Objektive mit zentraler Abschattung werden weiterhin mit einem Objekt im Unendlichen durchgerechnet; die Beleuchtungsstärke in den Ecken ist bei dieser Fokusentfernung daher nur eine Näherung.",
  "vignetting.infinityObject.noRealObject":
    "Mit den modellierten Luftabständen wird in dieser Einstellung kein reales Objekt scharf abgebildet. Die Vignettierung ist deshalb mit einem Objekt im Unendlichen durchgerechnet, und die Beleuchtungsstärke in den Ecken ist nur eine Näherung.",
  "vignetting.noteCovered": "Auf der Achse verdeckt die hinterlegte Abschattung die gesamte aktuelle Öffnung.",
  "vignetting.noteNominal": "Die nominelle Abschattung folgt der hinterlegten abschattenden Fläche.",
  "vignetting.noteShare":
    "Der unvignettierte Anteil bezieht sich auf das freie axiale Bündel. Strahlen abseits des vorgesehenen Strahlengangs gehen in keine der beiden Kurven ein.",
  "vignetting.noteEdge": "Am Rand: {obstructed} abgeschattet · {offPath} abseits · {vignetted} vignettiert",
  "vignetting.noteUnaimed":
    "Blendenpunkte, auf die sich kein Strahl richten ließ: {count}. Sie fehlen in beiden Werten.",
  "vignetting.noteUnresolved":
    "Strahlen, deren Durchrechnung auf dem vorgesehenen Strahlengang ohne Ergebnis endete: {count}.",
  "vignetting.noteFailed":
    "Strahlen, deren Durchrechnung aus numerischen Gründen fehlschlug: {count}. Sie fehlen in beiden Werten.",
  "vignetting.noteEffect":
    "Liegen sie neben dem Bündel, können sie die relative Beleuchtungsstärke etwa um ihren Anteil verändern, höchstens um rund 0,35\u00a0%; darüber entfällt der Wert für den Feldpunkt.",
  "vignetting.chart.noData": "Zu wenige Daten für eine Vignettierungskurve.",
  "vignetting.chart.yAxis": "Beleuchtungsstärke",
  "vignetting.chart.unvignetted": "Unvignettiert",
  "vignetting.chart.relative": "Relativ",
  "vignetting.reason.invalidState":
    "Die Vignettierung setzt für diese Einstellung einen positiven Blendenradius und Feldwinkel voraus.",
  "vignetting.reason.unsupportedPath":
    "Das Strahlenraster über der Blende eignet sich nicht für Fischaugenprojektionen, diffraktive oder geneigte optische Flächen und gefaltete Systeme ohne eindeutig bestimmten Abbildungsstrahlengang.",
  "vignetting.reason.tiltedPlane":
    "Die Vignettierung setzt eine zentrierte Bildebene voraus, die senkrecht zur optischen Achse steht und in Achsrichtung weist.",
  "vignetting.reason.boundingSphere":
    "Die größten Feldwinkel dieses Objektivs starten auf der Hüllkugel, die das Strahlenraster über der Blende nicht abdeckt.",
  "vignetting.reason.noLaunch": "kein Hauptstrahl, von dem aus das Bündel gestartet werden kann",
  "vignetting.reason.tooManyLost":
    "für mehr als 1\u00a0% der Blendenpunkte ließ sich kein Strahl ausrichten oder durchrechnen",
  "vignetting.reason.noImagePoint": "die relative Beleuchtungsstärke setzt den Bildpunkt des Hauptstrahls voraus",
  "vignetting.reason.noAnnulus":
    "für die relative Beleuchtungsstärke müssen beide Referenzstrahlen der Ringzone das Bild erreichen",
  "vignetting.reason.sphereMissed":
    "ein Strahl verfehlt die Referenzsphäre, daher entfällt die relative Beleuchtungsstärke",
  "vignetting.reason.notLocalized":
    "die Strahlen streuen zu weit um den Bildpunkt, um die Methode nach Rimmer anzuwenden",
  "vignetting.reason.unresolved":
    "die verfehlten oder fehlgeschlagenen Punkte neben dem Bündel übersteigen 0,35\u00a0% der durchgelassenen",
  "vignetting.reason.cosineFolds":
    "das Bündel überfaltet sich im Raum der Richtungskosinus, wo die Methode nach Rimmer nicht gilt",
  "vignetting.reason.tooThin": "das Bündel ist zu schmal für das Zellenraster",
  "vignetting.reason.noAxis": "die relative Beleuchtungsstärke setzt den Wert auf der Achse voraus",
  "vignetting.reason.noImagePointDesign":
    "die relative Beleuchtungsstärke setzt einen Bildpunkt und die Austrittspupille voraus",
  "vignetting.reason.noAxisDesign": "die Normierung setzt ein berechnetes axiales Bündel voraus",
  "vignetting.fieldGap": "{angle}°: {reason}",
  "vignetting.fieldGaps": "Kein Wert bei {fields}.",
  "vignetting.noSample": "Es liegt kein berechneter Punkt vor.",
  "vignetting.lastSample": "Der letzte berechnete Punkt liegt bei {angle}°.",
  "vignetting.pairLimit": "Das Strahlenpaar der Ringzone ist bis {angle}° vollständig.",
  "vignetting.pupils.title": "Pupillenaberration (Verschiebung von EP und XP im Bildfeld)",
  "vignetting.pupils.paraxialEp": "Paraxiale EP-Lage Z",
  "vignetting.pupils.paraxialXp": "Paraxiale XP-Lage Z",
  "vignetting.pupils.fromStop": "relativ zur Blende",
  "vignetting.pupils.fromLastSurface": "relativ zur letzten Fläche",
  "vignetting.pupils.fromStopShort": "rel. zur Blende",
  "vignetting.pupils.telecentric": "∞ (telezentrisch)",
  "vignetting.pupils.needCollimated":
    "Winkelabhängige Pupillenverschiebungen setzen ein paralleles Objektbündel voraus.",
  "vignetting.pupils.unusable": "Für diese Einstellung lässt sich die Pupillenaberration nicht berechnen.",
  "vignetting.pupils.maxEp": "Max. EP-Verschiebung",
  "vignetting.pupils.maxXp": "Max. XP-Verschiebung",
  "vignetting.pupils.epZ": "EP-Lage Z",
  "vignetting.pupils.noData": "Zu wenige Daten für Kurven der Pupillenaberration.",
  "vignetting.pupils.yAxis": "Verschiebung (mm)",
  "vignetting.pupils.xpTelecentric": "XP bei ∞ (telezentrisch)",
  "vignetting.pupils.epShift": "EP-Verschiebung",
  "vignetting.pupils.xpShift": "XP-Verschiebung",
  "vignetting.pupils.gapPair":
    "Der erste fehlende Punkt liegt bei {field}; dort ist das Strahlenpaar der Ringzone unvollständig.",
  "vignetting.pupils.gapUndefined":
    "Der erste fehlende Punkt liegt bei {field}; dort ergeben die Strahlen der Ringzone keine endliche Pupillenverschiebung.",
  "vignetting.pupils.gapField": "{angle}° ({share}\u00a0%)",
  "vignetting.pupils.noExit": "Die Verschiebung der Austrittspupille ist nicht verfügbar.",
  "vignetting.pupils.exitEnds":
    "Die Kurve der Austrittspupille endet bei {angle}° ({share}\u00a0% des halben Bildfelds).",
} satisfies TranslationOf<typeof source>;

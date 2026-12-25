import type { TranslationOf } from "../../types.js";
import type { aberrations as source } from "../en/aberrations.js";

export const aberrations = {
  "aberrations.sa.intrinsicTitle": "Sphärische Aberration auf der Objektivachse, objektiveigen (klassisch)",
  "aberrations.sa.intrinsic":
    "Dieser klassische SA-Wert gilt im Koordinatensystem des Objektivs und beschreibt das Objektiv selbst.",
  "aberrations.sa.intrinsicWithField":
    "Dieser klassische SA-Wert gilt im Koordinatensystem des Objektivs und beschreibt das Objektiv selbst. Das Bildfeldergebnis für den feststehenden Sensor weiter unten wird für die aktuelle Tilt/Shift-Stellung neu berechnet.",
  "aberrations.sa.title": "Sphärische Aberration",
  "aberrations.sa.helpLabel": "Hilfe zur sphärischen Aberration",
  "aberrations.sa.helpZonal":
    "Die zonale SA ist die Fokuslage des Randstrahls minus die der innersten durchgelassenen Zone, mit Vorzeichen in Austrittsrichtung der Strahlen. Das Diagramm zeigt die Fokuslage längs der Achse über dem Bruchteil des aktuellen Blendenradius, relativ zur Bezugszone. Die vordere Unschärfe liegt in Strahlrichtung vor der besten Schärfe der Ringzone, die hintere dahinter. Ausgewertet wird nur der vorgesehene Strahlengang; Streulicht bleibt unberücksichtigt.",
  "aberrations.sa.help":
    "Jede Zone steht für den Strahl des axialen Bündels, der die reale Aperturblende beim betreffenden Bruchteil ihres Radius trifft, wie in OpticStudio mit Ray Aiming und in CODE V. Vignettiert ein Linsenrand die äußerste Zone, tritt die nächste an ihre Stelle. Das Diagramm zeigt den einseitigen Fächer der Queraberration realer Strahlen in der gemeinsamen Ebene bester Schärfe, bezogen auf den achsnahen realen Strahl. Der SA-Zahlenwert beruht dagegen auf symmetrischen Strahlenpaaren (±), sodass abgeschnittene Zonen sauber ausscheiden. Die Zeile zur vorderen und hinteren Unschärfe ist eine eigene Auswertung auf der Achse: Kreisförmige Pupillenbündel werden mit einer festgelegten Defokussierung um die beste Schärfe durchgerechnet. Ob Rand oder Mitte heller erscheint, ergibt sich daher aus der Unschärfe selbst und nicht nur aus dem Vorzeichen der LSA.",
  "aberrations.sa.undercorrected": "(unterkorrigiert)",
  "aberrations.sa.overcorrected": "(überkorrigiert)",
  "aberrations.sa.neutral": "(neutral)",
  "aberrations.sa.zonalAcross": "Zonale SA über die Ringöffnung ",
  "aberrations.sa.stopRadii": "Blendenradien {inner}–{outer}\u00a0mm · Bezugszone bei {datum}\u00a0mm",
  "aberrations.sa.blurUnavailable": "Vordere / hintere Unschärfe nicht verfügbar. {reason}",
  "aberrations.sa.blurTitleZonal":
    "Charakter der vorderen und hinteren Unschärfe, aus den durchgelassenen Strahlen bei ±{offset}\u00a0mm um die beste Schärfe der Ringzone bestimmt.",
  "aberrations.sa.blurTitle":
    "Charakter der vorderen und hinteren Unschärfe: axiale Kreisbündel, bei ±{offset}\u00a0mm um die beste Schärfe durchgerechnet, radial gemittelt und nach dem Helligkeitsverhältnis von Mitte zu Rand eingeordnet. Das beschreibt unmittelbar die sichtbare Struktur der Unschärfe, unabhängig von der Angabe, ob das Objektiv unter- oder überkorrigiert ist.",
  "aberrations.sa.blur": "UNSCHÄRFE VORN / HINTEN",
  "aberrations.sa.blurFront": "Vorn: {character}",
  "aberrations.sa.blurRear": "Hinten: {character}",
  "aberrations.sa.blurDetail": "(±{offset}\u00a0mm, C/R {front} / {rear})",
  "aberrations.sa.spreadTitle":
    "Streuung bei bester Schärfe: RMS-Streuung der berechneten realen Strahlen des axialen Bündels in der bestangepassten Bildebene der aktuellen Einstellung. Der Wert reagiert auf die Fokussierung, weil die Ebene bester Schärfe aus dem jeweils aktuellen Bündel bestimmt wird.",
  "aberrations.sa.spread": "STREUUNG BEI BESTER SCHÄRFE",
  "aberrations.sa.spreadDetail": "(max. {peak}, Verschiebung {shift}\u00a0mm)",
  "aberrations.sa.lsaTitle":
    "Sphärische Längsaberration (LSA): axiale Fokusverschiebung des realen Randstrahls gegenüber einem achsnahen realen Referenzstrahl. Negativ = unterkorrigiert (Fokus des Randstrahls näher am Objektiv).",
  "aberrations.sa.lsa": "LSA",
  "aberrations.sa.diagramZonal":
    "Fokuslage längs der Achse je Pupillenzone, relativ zur Bezugszone des Rings und mit Vorzeichen in Austrittsrichtung der Strahlen.",
  "aberrations.sa.diagram":
    "Einseitiges Profil der sphärischen Queraberration realer Strahlen in der gemeinsamen Ebene bester Schärfe über der Pupillenzone, bezogen auf den achsnahen realen Strahl.",
  "aberrations.sa.pupilZone": "Pupillenzone",
  "aberrations.sa.axisZonal": "Längsaberration relativ zur Bezugszone (µm)",
  "aberrations.sa.axis": "Queraberration bei bester Schärfe (µm)",
  "aberrations.fieldUnavailable": "Die Bildfeldanalyse für Tilt/Shift ist nicht verfügbar.",
  "aberrations.curves.title": "Bildfeldwölbung",
  "aberrations.curves.titleZone": "Bildfeldwölbung · Ringzonenfokus",
  "aberrations.curves.helpLabel": "Hilfe zur Bildfeldwölbung",
  "aberrations.curves.helpZone":
    "Der tangentiale Fokus ist der Schnittpunkt des meridionalen Referenzstrahlenpaars, der sagittale Fokus der Punkt, in dem das symmetrische Strahlenpaar die Meridionalebene schneidet. Die Verschiebungen beziehen sich auf den axialen Fokus derselben Zone und berücksichtigen die Pfeilhöhe der Bildfläche.",
  "aberrations.curves.zoneUnavailable": "Der Ringzonenfokus im Bildfeld ist in dieser Einstellung nicht verfügbar.",
  "aberrations.curves.help":
    "Tangentiale und sagittale Bildschalen aus parabasalen und aus realen Strahlen, mit der Petzval-Schale als Referenz. Die Kurven für reale Strahlen beruhen auf Fächern, die auf Punkte der realen Aperturblende zielen, wie in OpticStudio mit Ray Aiming und in CODE V; die parabasalen Kurven nutzen ein 0,01-mm-Strahlenpaar um den Hauptstrahl. Reicht der verbleibende Fächer eines Feldpunkts nicht beiderseits des Hauptstrahls bis zu einem Viertel des Blendenradius, entfällt der Punkt für reale Strahlen, denn bei einem einseitigen Fächer erschiene Koma als Defokussierung. Die astigmatische Differenz folgt im nächsten Abschnitt.",
  "aberrations.curves.introZone":
    "Die zentrale Abschattung blockiert den Hauptstrahl, daher sind keine parabasalen Kurven verfügbar. Das Diagramm zeigt den tangentialen und sagittalen Fokus der Ringzone mit der Petzval-Schale als Referenz.",
  "aberrations.curves.intro":
    "Das erste Diagramm zeigt die parabasale tangentiale und sagittale Bildschale mit der Petzval-Schale als Referenz, das zweite die Bildschalen realer Strahlen, berechnet aus dicht abgetasteten Strahlenbündeln.",
  "aberrations.curves.captionParabasal":
    "Parabasale tangentiale und sagittale Bildschale mit der Petzval-Schale als Referenz. Negative Werte liegen vorn (zum Objektiv), positive hinten (zum Sensor).",
  "aberrations.curves.captionReal":
    "Tangentiale und sagittale Bildschale realer Strahlen, berechnet aus dicht abgetasteten Strahlenbündeln.",
  "aberrations.curves.captionChromaticZone":
    "Lage der besten Schärfe je Wellenlänge. Jede Farbe zeigt die tangentiale (durchgezogen) und sagittale (gestrichelt) Fokusverschiebung. Als Differenz gilt der größte Abstand zwischen zwei beliebigen Kanälen.",
  "aberrations.curves.captionChromatic":
    "Lage der besten Schärfe je Wellenlänge. Jede Farbe zeigt die tangentiale (durchgezogen) und sagittale (gestrichelt) Fokusverschiebung. Je weiter R und B auseinanderliegen, desto stärker hängt der Fokus im Bildfeld von der Wellenlänge ab.",
  "aberrations.curves.outerTitle":
    "Tangentiale und sagittale Fokusverschiebung am letzten gezeichneten Feldpunkt der Ringzone.",
  "aberrations.curves.edgeTitlePlane":
    "Parabasale tangentiale und sagittale Fokusverschiebung am Bildfeldrand, relativ zur Bildebene.",
  "aberrations.curves.edgeTitleSurface":
    "Parabasale tangentiale und sagittale Fokusverschiebung am Bildfeldrand, relativ zur Bildfläche.",
  "aberrations.curves.outerTS": "T / S AUSSEN",
  "aberrations.curves.edgeTS": "T / S AM RAND",
  "aberrations.curves.chromTitleZone":
    "Größter Abstand zwischen zwei beliebigen Kanälen in der tangentialen oder sagittalen Lage der besten Schärfe über alle berechneten Feldpunkte.",
  "aberrations.curves.chromTitle":
    "Größte chromatische Fokusdifferenz: größter Abstand zwischen R und B in der tangentialen oder sagittalen Lage der besten Schärfe über alle berechneten Feldpunkte.",
  "aberrations.curves.chromSpread": "CHROM. DIFFERENZ",
  "aberrations.plot.unusable": "Für diese Einstellung lässt sich die Bildfeldwölbung nicht berechnen.",
  "aberrations.plot.reachesEdge":
    "Die Kurven reichen mit vollständigem Referenzstrahlenpaar bis 100\u00a0% des aktuellen halben Bildfelds.",
  "aberrations.plot.endsAt": "Letzter gezeichneter Punkt bei {percent}\u00a0% des aktuellen halben Bildfelds.",
  "aberrations.plot.pairIncomplete":
    "Letzter gezeichneter Punkt bei {percent}\u00a0% des aktuellen halben Bildfelds. Am nächsten Punkt ist das Referenzstrahlenpaar unvollständig.",
  "aberrations.plot.zoneUnsolved":
    "Letzter gezeichneter Punkt bei {percent}\u00a0% des aktuellen halben Bildfelds. Am nächsten Punkt lässt sich der Ringzonenfokus nicht bestimmen.",
  "aberrations.plot.labelZone":
    "Bildfeldwölbung der Ringzone. Tangentiale und sagittale Fokusverschiebung gegenüber dem axialen Bezug der Zone, mit der Petzval-Schale als Referenz.",
  "aberrations.plot.labelRealPlane":
    "Bildfeldwölbung realer Strahlen. Die durchgezogene tangentiale und die gestrichelte sagittale Kurve zeigen, wo jedes außeraxiale Strahlenbündel relativ zur Bildebene seine beste Schärfe erreicht.",
  "aberrations.plot.labelRealSurface":
    "Bildfeldwölbung realer Strahlen. Die durchgezogene tangentiale und die gestrichelte sagittale Kurve zeigen, wo jedes außeraxiale Strahlenbündel relativ zur Bildfläche seine beste Schärfe erreicht.",
  "aberrations.plot.labelParabasalPlane":
    "Diagramm der parabasalen Bildfeldwölbung. Tangentiale und sagittale Bildschale relativ zur Bildebene, überlagert mit der Petzval-Schale als Referenz.",
  "aberrations.plot.labelParabasalSurface":
    "Diagramm der parabasalen Bildfeldwölbung. Tangentiale und sagittale Bildschale relativ zur Bildfläche, überlagert mit der Petzval-Schale als Referenz.",
  "aberrations.plot.tangentialPlane": "Tangentialschnitt",
  "aberrations.plot.tangentialCurve": "Tangentiale Schale",
  "aberrations.plot.sagittalPlane": "Sagittalschnitt",
  "aberrations.plot.sagittalCurve": "Sagittale Schale",
  "aberrations.plot.noteZone": "Ringzonenfokus. Positiv in Austrittsrichtung der Strahlen.",
  "aberrations.plot.noteReal": "Reale Strahlen, eigene Skala; Stützpunkte markiert.",
  "aberrations.plot.noteParabasal": "Parabasale Strahlen, eigene Skala.",
  "aberrations.plot.flatPlane": "Gepunktet: Ebene durch den Scheitel",
  "aberrations.plot.petzval": "Petzval-Schale",
  "aberrations.petzval.label":
    "Petzval-Schale. Das Diagramm zeigt, wie sie sich von der Bildmitte zum Rand hin vor oder hinter die aktuelle Bildebene verlagert.",
  "aberrations.petzval.axis": "Längsabweichung (mm)",
  "aberrations.petzval.aft": "Hinten: zum Sensor",
  "aberrations.petzval.fore": "Vorn: zum Objektiv",
  "aberrations.petzval.noteSurface": "Petzval-Schale relativ zur Bildfläche.",
  "aberrations.petzval.notePlane": "Petzval-Schale relativ zur Bildebene.",
  "aberrations.petzval.capped": "Skala bis Bildkreis",
  "aberrations.astig.title": "Astigmatismus",
  "aberrations.astig.titleZone": "Astigmatismus · Ringzonenfokus",
  "aberrations.astig.helpLabel": "Hilfe zum Astigmatismus",
  "aberrations.astig.helpZone":
    "Betrag des Abstands zwischen tangentialem und sagittalem Fokus, aus denselben Ringzonenfoki wie unter „Bildfeldwölbung“.",
  "aberrations.astig.zoneUnavailable": "Der Astigmatismus der Ringzone ist in dieser Einstellung nicht verfügbar.",
  "aberrations.astig.help":
    "Abstand zwischen tangentialem und sagittalem Fokus auf eigener Skala. Das obere Diagramm nutzt parabasale Strahlen, das untere dicht abgetastete Bündel realer Strahlen.",
  "aberrations.astig.introZone":
    "Das Diagramm zeigt die astigmatische Differenz der Ringzone. Parabasale Strahlen werden von der zentralen Abschattung blockiert.",
  "aberrations.astig.intro":
    "Diese Diagramme zeigen den Abstand zwischen tangentialer und sagittaler bester Schärfe auf eigener Skala. So bleibt die astigmatische Differenz auch dann ablesbar, wenn die Bildschalen weit von der Bildebene abweichen.",
  "aberrations.astig.captionParabasal":
    "Parabasale astigmatische Differenz (tangential–sagittal). Größere Werte bedeuten stärkeren Astigmatismus.",
  "aberrations.astig.captionReal":
    "Astigmatische Differenz (tangential–sagittal) realer Strahlen, aus durchgerechneten Bündeln.",
  "aberrations.astig.maxTitleZone": "Größte astigmatische Differenz der Ringzone im gezeichneten Bildfeld.",
  "aberrations.astig.maxTitleParabasal": "Größte parabasale astigmatische Differenz über alle berechneten Feldpunkte.",
  "aberrations.astig.maxTitleReal": "Größte astigmatische Differenz realer Strahlen über alle berechneten Feldpunkte.",
  "aberrations.astig.outerTitleZone": "Astigmatische Differenz der Ringzone am letzten gezeichneten Feldpunkt.",
  "aberrations.astig.outerTitle":
    "Astigmatische Differenz am äußersten Feldpunkt. Weicht das Ergebnis für reale Strahlen wesentlich ab, sind beide Werte angegeben.",
  "aberrations.astig.zoneMax": "MAX. DIFF. RINGZONE",
  "aberrations.astig.parabasalMax": "MAX. DIFF. PARABASAL",
  "aberrations.astig.realMax": "MAX. DIFF. REAL",
  "aberrations.astig.outer": "DIFF. AUSSEN",
  "aberrations.astig.outerBoth": "Parab. {parabasal} / real {real}",
  "aberrations.astig.unusable":
    "Für diese Einstellung lässt sich der Astigmatismus innerhalb des Bildkreises nicht berechnen.",
  "aberrations.astig.plotZone": "Astigmatische Differenz, Ringzone",
  "aberrations.astig.plotParabasal": "Astigmatische Differenz, parabasal",
  "aberrations.astig.plotReal": "Astigmatische Differenz, reale Strahlen",
  "aberrations.astig.plotLabelZone":
    "Astigmatismus-Diagramm der Ringzone mit dem Abstand zwischen tangentialem und sagittalem Fokus.",
  "aberrations.astig.plotLabelParabasal":
    "Parabasales Astigmatismus-Diagramm mit dem Abstand zwischen tangentialem und sagittalem Fokus über das Bildfeld.",
  "aberrations.astig.plotLabelReal":
    "Astigmatismus-Diagramm realer Strahlen mit dem Abstand zwischen tangentialer und sagittaler bester Schärfe, aus durchgerechneten Strahlenbündeln.",
  "aberrations.astig.zeroSplit": "Keine Differenz",
  "aberrations.astig.axis": "Astigmatische Differenz (mm)",
  "aberrations.astig.noteZone": "Betrag des Abstands T–S in der Ringzone.",
  "aberrations.astig.noteParabasal": "Parabasaler Abstand T–S innerhalb des Bildkreises.",
  "aberrations.astig.noteReal": "Abstand T–S realer Strahlen innerhalb des Bildkreises.",
  "aberrations.chroma.labelZone":
    "Chromatische Bildfeldwölbung der Ringzone. Tangentialer (durchgezogen) und sagittaler (gestrichelt) Fokus für {channels}, relativ zum gemeinsamen axialen Bezug der Zone.",
  "aberrations.chroma.label":
    "Chromatische Bildfeldwölbung. Die tangentialen (durchgezogen) und sagittalen (gestrichelt) parabasalen Bildschalen für {channels} zeigen, wie die Dispersion die Fläche bester Schärfe je Wellenlänge über das Bildfeld verschiebt.",
  "aberrations.chroma.solid": "durchgezogen = T",
  "aberrations.chroma.dashed": "gestrichelt = S",
} satisfies TranslationOf<typeof source>;

import type { TranslationOf } from "../../types.js";
import type { distortion as source } from "../en/distortion.js";

export const distortion = {
  "distortion.noPerspective": "Strahldurchrechnung für Tilt/Shift nicht verfügbar.",
  "distortion.title": "Verzeichnung gegenüber rektilinearer Abbildung (F-Tan(theta))",
  "distortion.titleZone": "Verzeichnung im Zonenmittel (F-Tan(theta))",
  "distortion.titleEquidistant": "Abweichung von der äquidistanten Projektion",
  "distortion.titleEquisolid": "Abweichung von der flächentreuen Projektion",
  "distortion.introZone":
    "Der mittlere Auftreffpunkt zweier Strahlen durch die freie Ringöffnung enthält den Komaanteil der Zone. Die ideale Bildhöhe ergibt sich aus dem achsnahen Abbildungsmaßstab und dem Tangens des Feldwinkels des parallel einfallenden Bündels.",
  "distortion.introFolded":
    "Der reale Hauptstrahl folgt dem vorgesehenen gefalteten Strahlengang bis zum Bild. Die ideale Bildhöhe ergibt sich aus dem achsnahen Abbildungsmaßstab und dem Tangens des Feldwinkels des parallel einfallenden Bündels.",
  "distortion.introEquidistant":
    "Berechnet bei fester Bildhöhe gegenüber der für das Objektiv angegebenen äquidistanten Fischaugenprojektion. Die Kurve zeigt die verbleibende Abweichung von dieser Projektion und wertet die beabsichtigte Fischaugenabbildung nicht als tonnenförmige Verzeichnung einer rektilinearen Abbildung.",
  "distortion.introEquisolid":
    "Berechnet bei fester Bildhöhe gegenüber der für das Objektiv angegebenen flächentreuen Fischaugenprojektion. Die Kurve zeigt die verbleibende Abweichung von dieser Projektion und wertet die beabsichtigte Fischaugenabbildung nicht als tonnenförmige Verzeichnung einer rektilinearen Abbildung.",
  "distortion.intro":
    "Berechnet bei fester Bildhöhe gegenüber einer achsnahen rektilinearen Referenz; bei endlicher Fokussierung ist das die paraxiale Abbildung des Objektpunkts zum jeweiligen Hauptstrahl. Die Kurve ist eindimensional. Das Gitter darunter zeigt dagegen über den gesamten aktuellen Bildkreis, wo reale Hauptstrahlen gegenüber derselben rektilinearen Referenz auftreffen. Focus Breathing ist getrennt von der Verzeichnung angegeben.",
  "distortion.gridHeading": "Durchgerechnetes Bildfeldgitter",
  "distortion.gridNoteFolded":
    "Gestrichelte Linien zeigen das ideale rektilineare Gitter. Durchgezogene Linien übertragen die berechnete radiale Abbildung durch Drehung auf den Azimut jeder Gitterzelle und enden, wo die Referenz nicht verfügbar ist.",
  "distortion.gridNoteEquidistant":
    "Gestrichelte Linien zeigen das ideale Gitter der äquidistanten Projektion, begrenzt auf das aktuell durchgerechnete Bildfeld. Durchgezogene Linien zeigen die berechneten Bildpositionen der Hauptstrahlen für dieselben zweidimensional verteilten Feldpunkte.",
  "distortion.gridNoteEquisolid":
    "Gestrichelte Linien zeigen das ideale Gitter der flächentreuen Projektion, begrenzt auf das aktuell durchgerechnete Bildfeld. Durchgezogene Linien zeigen die berechneten Bildpositionen der Hauptstrahlen für dieselben zweidimensional verteilten Feldpunkte.",
  "distortion.gridNote":
    "Gestrichelte Linien zeigen das ideale rektilineare Bildfeldgitter, begrenzt auf den aktuellen Bildkreis. Durchgezogene Linien zeigen die berechneten Bildpositionen der Hauptstrahlen für dieselben zweidimensional verteilten Feldpunkte. Die Darstellung ist also eine echte Durchrechnung des Bildfelds und keine radiale Näherung.",
  "distortion.unusable": "Für diese Einstellung lässt sich keine Verzeichnungskurve berechnen.",
  "distortion.cornerTraceFailed":
    "Verzeichnung in der Ecke nicht verfügbar – die Durchrechnung des Hauptstrahls ist dort fehlgeschlagen.",
  "distortion.cornerHeightMissed":
    "Verzeichnung in der Ecke nicht verfügbar – der Hauptstrahl verfehlt dort seine Zielhöhe.",
  "distortion.cornerNoChief": "Kein Hauptstrahl erreicht die Ecke.",
  "distortion.cornerNoDesignChief": "Der Hauptstrahl erreicht die Ecke auf dem vorgesehenen Strahlengang nicht.",
  "distortion.cornerNoAnnulus": "Das Strahlenpaar der Ringzone erreicht die Ecke nicht vollständig.",
  "distortion.edgeTraceFailed": "Kein vollständiger Hauptstrahl erreicht die Ecke",
  "distortion.edgeHeightMissed": "Hauptstrahl verfehlt die Zielhöhe in der Ecke",
  "distortion.pincushion": "kissenförmig",
  "distortion.barrel": "tonnenförmig",
  "distortion.outward": "Abweichung nach außen",
  "distortion.inward": "Abweichung nach innen",
  "distortion.edge": "Rand",
  "distortion.corner": "Ecke",
  "distortion.height": "Bildhöhe",
  "distortion.lastHeight": "Letzte berechnete Bildhöhe",
  "distortion.angle": "Winkel",
  "distortion.chart.noData": "Zu wenige Daten für eine Verzeichnungskurve.",
  "distortion.chart.lastTraced": "Zuletzt berechnet: {value}",
  "distortion.chart.xAxis": "Bildhöhe (% des Rands)",
  "distortion.chart.yAxis": "Verzeichnung (%)",
  "distortion.chart.yAxisResidual": "Abweichung (%)",
  "distortion.chart.zero": "Keine Verzeichnung",
  "distortion.chart.zeroResidual": "Keine Abweichung",
  "distortion.grid.equidistant": "ideales äquidistantes Gitter",
  "distortion.grid.equisolid": "ideales flächentreues Gitter",
  "distortion.grid.rectilinear": "ideales rektilineares Gitter",
  "distortion.grid.labelZone":
    "Radiales Bildfeldgitter aus Zonenmittelwerten. Durchgezogene Linien enden an der Grenze der vollständigen Referenz.",
  "distortion.grid.labelChief":
    "Radiales Bildfeldgitter aus Hauptstrahlen. Durchgezogene Linien enden an der Grenze der vollständigen Referenz.",
  "distortion.grid.label":
    "Bildfeldgitter aus durchgerechneten Hauptstrahlen. Gestrichelt: {grid}, begrenzt auf den aktuellen Bildkreis. Durchgezogen: berechnete Bildpositionen der Hauptstrahlen für dieselben zweidimensional verteilten Feldpunkte.",
  "distortion.grid.dashed": "Gestrichelt: {grid}",
  "distortion.grid.solidZone": "Durchgezogen: radiales Zonenmittel",
  "distortion.grid.solidChief": "Durchgezogen: radiale Hauptstrahlwerte",
  "distortion.grid.solid": "Durchgezogen: berechnete Hauptstrahlen",
  "distortion.grid.footerRadial": "Gedrehte radiale Abbildung bis zur Grenze der Referenz",
  "distortion.grid.footer": "Echte 2D-Durchrechnung innerhalb des Bildkreises",
  "distortion.breathing.fixed": "Fixfokus: kein Focus Breathing darstellbar",
  "distortion.breathing.currentWith": "Aktuelles Focus Breathing: {percent}\u00a0%. {reason}",
  "distortion.breathing.title": "Focus Breathing – objektiveigen",
  "distortion.breathing.intro":
    "Änderung der effektiven Brennweite über den Fokusbereich in der aktuellen Zoomstellung. Tilt und Shift bewegen das Objektiv als starren Körper und ändern diese Kurve nicht.",
  "distortion.breathing.xAxis": "Fokusstellung",
  "distortion.breathing.yAxis": "EFL-Änderung (%)",
  "distortion.breathing.middle": "Mitte",
  "distortion.breathing.current": "AKTUELL",
  "distortion.breathing.focus": "FOKUS",
  "distortion.breathing.close": "NAHGRENZE",
} satisfies TranslationOf<typeof source>;

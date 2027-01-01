import type { TranslationOf } from "../../types.js";
import type { sensorStack as source } from "../en/sensorStack.js";

export const sensorStack = {
  "sensorStack.label": "Sensorglas",
  "sensorStack.labelA": "Sensorglas für Objektiv A",
  "sensorStack.labelB": "Sensorglas für Objektiv B",
  "sensorStack.button.source": "SENSOR: QUELLE",
  "sensorStack.button.none": "SENSOR: OHNE GLAS",
  "sensorStack.button.simulated": "SENSOR: {thickness}\u00a0mm",
  "sensorStack.button.choose": "SENSOR: WÄHLEN",
  "sensorStack.button.problem": "SENSOR: QUELLE (!)",
  "sensorStack.intro":
    "Wählen Sie ein Kameraprofil, um zu sehen, wie das Glas vor dem Sensor die Fokuslage und die Abbildungsfehler beeinflusst.",
  "sensorStack.view": "Gezeigte Konstruktionsdaten",
  "sensorStack.view.source": "Daten der Quelle",
  "sensorStack.view.none": "Kein Sensorglas",
  "sensorStack.view.compare": "Glas vergleichen",
  "sensorStack.compareNote":
    "Vergleichen Sie die optische Wirkung eines Glasstapels vor der Bildebene. Ob Kamera oder Adapter passen, wird dabei nicht geprüft.",
  "sensorStack.profile.choose": "Sensorglas wählen",
  "sensorStack.problem.choose-glass": "Wählen Sie ein Glasprofil zum Vergleich mit der Quelle.",
  "sensorStack.view.camera": "Kamerasimulation",
  "sensorStack.reset": "Zurück zur Quelle",
  "sensorStack.mount": "Objektivanschluss",
  "sensorStack.profile.filter": "Sensorglas filtern",
  "sensorStack.profile.noMatches": "Kein passendes Sensorglas gefunden.",
  "sensorStack.profile.adapted": "Mit Adapter an {mount}",
  "sensorStack.mount.choose": "Bajonett wählen",
  "sensorStack.profile": "Sensorglas",
  "sensorStack.profile.auto": "Vorgabe für diese Kamera",
  "sensorStack.profile.autoNamed": "Vorgabe: {name}",
  "sensorStack.profile.sourceStack": "Vorgabe: Glas aus der Quelle",
  "sensorStack.profile.none": "Keine gesicherte Vorgabe",
  "sensorStack.plane": "Bildebene",
  "sensorStack.plane.fixed": "Lage beibehalten",
  "sensorStack.plane.refocused": "Neu fokussieren",
  "sensorStack.plane.fixedNote":
    "Die Bildebene bleibt dort, wo die Quelle sie angibt; anderes Glas verschiebt deshalb auch den Fokus.",
  "sensorStack.plane.refocusedNote":
    "Die Bildebene folgt dem paraxialen Fokus, sodass nur die Abbildungsfehler des Glases übrig bleiben.",
  "sensorStack.plane.airNote":
    "Die Quelle gibt die Schnittweite in Luft an; die Bildebene liegt deshalb dort, wo die Quelle fokussiert.",
  "sensorStack.shown.source": "Gezeigt werden die Daten der Quelle.",
  "sensorStack.shown.sourceStack":
    "Die Quelle enthält bereits ihr eigenes Sensorglas; die Vorgabe lässt es unverändert.",
  "sensorStack.shown.identical": "Dieses Glas ist das der Quelle, es ändert sich also nichts.",
  "sensorStack.shown.sourceNoGlass": "Die Quelle nennt kein Sensorglas.",
  "sensorStack.shown.designUnknown":
    "Ob die Rechnung welches vorsieht, sagt sie nicht; das Ergebnis kann daher besser oder schlechter ausfallen als beim echten Objektiv.",
  "sensorStack.shown.sourceAsAir": "Die Schnittweite ist als äquivalente Luftstrecke angegeben.",
  "sensorStack.glass": {
    one: "{thickness}\u00a0mm Glas in {count} Schicht",
    other: "{thickness}\u00a0mm Glas in {count} Schichten",
  },
  "sensorStack.replaces": "Ersetzt {thickness}\u00a0mm Glas aus der Quelle.",
  "sensorStack.frontGap": "Luft vor dem Glas: {gap}\u00a0mm bei der ersten Zoom- und Fokusstellung.",
  "sensorStack.layer": "{role}: {thickness}\u00a0mm, nd\u00a0{nd}, νd\u00a0{vd}, danach {gap}\u00a0mm Luft",
  "sensorStack.role.coverGlass": "Deckglas",
  "sensorStack.role.lowPassFilter": "Tiefpassfilter",
  "sensorStack.role.infraredCutFilter": "Infrarot-Sperrfilter",
  "sensorStack.role.sensorStack": "Deckglas und Filter",
  "sensorStack.role.opticalFilter": "Filter",
  "sensorStack.role.protectiveWindow": "Schutzfenster",
  "sensorStack.role.prism": "Prisma",
  "sensorStack.role.unresolved": "Platte mit unbekanntem Zweck",
  "sensorStack.role.unreviewed": "Platte, nicht geprüft",
  "sensorStack.focus.behind":
    "Relativ zur Bildebene verschiebt sich der paraxiale Fokus um {shift}\u00a0mm nach hinten.",
  "sensorStack.focus.ahead": "Relativ zur Bildebene verschiebt sich der paraxiale Fokus um {shift}\u00a0mm nach vorn.",
  "sensorStack.focus.held": "Die Lage des paraxialen Fokus relativ zur Bildebene bleibt gleich.",
  "sensorStack.planeMoved.back": "Die Bildebene ist um {shift}\u00a0mm vom Objektiv weggerückt.",
  "sensorStack.planeMoved.forward": "Die Bildebene ist um {shift}\u00a0mm zum Objektiv hin gerückt.",
  "sensorStack.conjugates":
    "Die Nahabstände der Quelle gelten nicht mehr; Auswertungen, die sie brauchen, sind im Nahbereich nicht verfügbar.",
  "sensorStack.kind.measured": "An einer Kamera gemessen",
  "sensorStack.kind.patentEquivalent": "Rechenwert aus Patenten",
  "sensorStack.kind.estimated": "Schätzwert",
  "sensorStack.assumptions": "Annahmen",
  "sensorStack.sources": "Quellen",
  "sensorStack.evidence": "Wie die Quelle es bezeichnet",
  "sensorStack.problem.unreviewed":
    "Die Schnittweite dieses Objektivs wurde noch nicht mit der Quelle abgeglichen, daher lässt sich keine Kamera simulieren.",
  "sensorStack.problem.unresolved":
    "Aus der Quelle geht nicht hervor, was das Glas hinter diesem Objektiv ist; es bleibt wie abgedruckt.",
  "sensorStack.problem.no-sensor": "Die Quelle beschreibt ein System ohne digitalen Sensor.",
  "sensorStack.problem.folded":
    "Die Kamerasimulation unterstützt keine Spiegelsysteme und keine gefalteten Strahlengänge.",
  "sensorStack.problem.perspective-control": "Die Kamerasimulation unterstützt keine Objektive mit Shift oder Tilt.",
  "sensorStack.problem.curved-image": "Die Kamerasimulation unterstützt keine gekrümmte Bildfläche.",
  "sensorStack.problem.scheduled-plate-gap":
    "In der Quelle bewegt sich das Sensorglas beim Fokussieren; das lässt sich nicht auf anderes Glas übertragen.",
  "sensorStack.problem.plate-ahead-of-converter":
    "Vor dem Konverter sitzt eine Platte des Objektivs, daher lässt sich das Glas dahinter nicht ersetzen.",
  "sensorStack.problem.finite-focus":
    "Dieses Objektiv ist für feste Abstände hinterlegt, was eine defokussierte Bildebene ausschließt. Wählen Sie „Neu fokussieren“.",
  "sensorStack.problem.already-simulated": "Hinter diesem Objektiv wird bereits eine Kamera simuliert.",
  "sensorStack.problem.clearance": "Dieses Glas passt nicht zwischen Objektiv und Bildebene.",
  "sensorStack.problem.unknown-mount": "Dieses Objektiv gibt es nicht für das gewählte Bajonett.",
  "sensorStack.problem.choose-mount":
    "Dieses Objektiv gibt es für mehrere Bajonette. Wählen Sie eines, um dessen Kamera zu simulieren.",
  "sensorStack.problem.unknown-profile": "Das gewählte Sensorglas ist nicht mehr verfügbar.",
  "sensorStack.problem.profile-mount": "Das gewählte Sensorglas gehört zu einem anderen Bajonett.",
  "sensorStack.problem.default-off":
    "Für dieses Objektiv ist die automatische Wahl des Sensorglases abgeschaltet. Wählen Sie unten ein Glas.",
  "sensorStack.problem.no-default":
    "Die Belege für Kameras mit diesem Bajonett widersprechen sich, daher gibt es keine gesicherte Vorgabe. Wählen Sie unten ein Glas.",
} satisfies TranslationOf<typeof source>;

import type { TranslationOf } from "../../types.js";
import type { pages as source } from "../en/pages.js";

export const pages = {
  "pages.mount.title": "Objektive für {mount} im Schnittbild",
  "pages.mount.heading": "Objektive für {mount}",
  "pages.diagramCount": { one: "{count} interaktives Schnittbild", other: "{count} interaktive Schnittbilder" },
  "pages.mount.description":
    "Objektive für {mount} im interaktiven Schnittbild, aufgebaut aus Patentdaten, mit Strahlengang und optischer Analyse. Objektive im Katalog: {count}.",
  "pages.mount.descriptionWithSummary":
    "{summary} Schnittbilder von Objektiven für {mount}, aufgebaut aus Patentdaten, mit optischer Analyse. Objektive im Katalog: {count}.",
  "pages.mount.makersLabel": "Hersteller mit Objektiven für diesen Anschluss",
  "pages.mounts.heading": "Objektivanschlüsse",
  "pages.mounts.description": "Schnittbilder von Kameraobjektiven aus Patentdaten, geordnet nach Anschluss: {mounts}.",
  "pages.mounts.jumpLabel": "Zu den Anschlüssen",
  "pages.lensCount": { one: "({count} Objektiv)", other: "({count} Objektive)" },
  "pages.formats.heading": "Bildformate",
  "pages.formats.description":
    "Schnittbilder von Kameraobjektiven aus Patentdaten, geordnet nach Bildformat: {formats}.",
  "pages.formats.jumpLabel": "Zu den Formaten",
  "pages.format.title": "Objektive für {format} im Schnittbild",
  "pages.format.heading": "Objektive für {format}",
  "pages.format.description":
    "Objektive für {format} im interaktiven Schnittbild, aufgebaut aus Patentdaten, mit Strahlengang und optischer Analyse. Objektive im Katalog: {count}.",
  "pages.format.descriptionWithSummary":
    "{summary} Schnittbilder von Objektiven für {format}, aufgebaut aus Patentdaten, mit optischer Analyse. Objektive im Katalog: {count}.",
  "pages.format.size": {
    one: "Bildfläche {width} × {height}\u00a0mm · {count} interaktives Schnittbild",
    other: "Bildfläche {width} × {height}\u00a0mm · {count} interaktive Schnittbilder",
  },
  "pages.makers.heading": "Objektivhersteller",
  "pages.makers.description":
    "Objektivschnitte aus Patentdaten, geordnet nach Hersteller: {makers}. Mit Strahlengang und optischer Analyse.",
  "pages.makers.jumpLabel": "Zu den Herstellern",
  "pages.maker.facts": { one: "{place} · {count} Objektiv", other: "{place} · {count} Objektive" },
  "pages.maker.founded": "Gegr. {year} · ",
  "pages.maker.title": "Objektivschnitte von {maker}",
  "pages.maker.heading": "Objektive von {maker}",
  "pages.maker.description":
    "Objektive von {maker} im Schnittbild, aufgebaut aus veröffentlichten Quellen, mit Strahlengang und optischer Analyse. Objektive im Katalog: {count}.",
  "pages.maker.notableDesigns": "Bekannte Konstruktionen: {designs}",
  "pages.maker.mountsLabel": "Von diesem Hersteller verwendete Anschlüsse",
  "pages.maker.empty": "Von {maker} ist noch kein Objektivschnitt veröffentlicht.",
  "pages.authors.heading": "Erfinder der Objektivpatente",
  "pages.authors.description": {
    one: "{count} in optischen Patenten genannter Erfinder, mit den zugehörigen Patenten und interaktiven Schnittbildern.",
    other:
      "{count} in optischen Patenten genannte Erfinder, mit den zugehörigen Patenten und interaktiven Schnittbildern.",
  },
  "pages.authors.intro": {
    one: "{count} namentlich genannter Erfinder im Katalog von Surface & Stop. Wer über gemeinsame Patente verbunden ist, zeigt die {map}. Profile mit redaktionell betreuter Biografie sind unten gekennzeichnet.",
    other:
      "{count} namentlich genannte Erfinder im Katalog von Surface & Stop. Wer über gemeinsame Patente verbunden ist, zeigt die {map}. Profile mit redaktionell betreuter Biografie sind unten gekennzeichnet.",
  },
  "pages.authors.mapLink": "Beziehungskarte der Patente",
  "pages.authors.controls": "Einstellungen des Erfinderverzeichnisses",
  "pages.authors.sortBy": "Sortieren nach",
  "pages.authors.sortLabel": "Erfinder sortieren",
  "pages.authors.sortName": "Name",
  "pages.authors.sortPatents": "Patentanzahl",
  "pages.authors.assigneeFilter": "Unternehmen / Anmelder",
  "pages.authors.filterAll": {
    one: "Alle Unternehmen und Anmelder ({count} Erfinder)",
    other: "Alle Unternehmen und Anmelder ({count} Erfinder)",
  },
  "pages.authors.filterAssignee": {
    one: "{assignee} ({count} Erfinder · {patents})",
    other: "{assignee} ({count} Erfinder · {patents})",
  },
  "pages.authors.filterUnassigned": {
    one: "Kein Anmelder genannt ({count} Erfinder)",
    other: "Kein Anmelder genannt ({count} Erfinder)",
  },
  "pages.authors.statusAll": "{shown} Erfinder, {assignees} genannte Anmelder.",
  "pages.authors.statusUnassigned": "{shown} von {total} Erfindern ohne genannten Anmelder.",
  "pages.authors.statusAssignee": "{assignee}: {shown} von {total} Erfindern.",
  "pages.authors.selectedAssignee": "Ausgewählter Anmelder",
  "pages.authors.biography": "Biografie",
  "pages.authors.cardMeta": { one: "{patents} · {count} Schnittbild", other: "{patents} · {count} Schnittbilder" },
  "pages.authors.noAssignee": "Kein Anmelder im Patent genannt",
  "pages.authors.assignees": { one: "Anmelder: ", other: "Anmelder: " },
  "pages.author.title": "{author} – Objektivpatente",
  "pages.author.description": {
    one: "{count} optisches Patent von {author}, mit Links zu den zugehörigen interaktiven Schnittbildern.",
    other: "{count} optische Patente von {author}, mit Links zu den zugehörigen interaktiven Schnittbildern.",
  },
  "pages.author.patentsName": "Patente von {author}",
  "pages.author.lensPatentsName": "Objektivpatente von {author}",
  "pages.author.summary": {
    one: "{count} zugehöriges Patent, {diagrams}.",
    other: "{count} zugehörige Patente, {diagrams}.",
  },
  "pages.author.sources": "Quellen: ",
  "pages.author.mapLink": "In der Beziehungskarte ansehen →",
  "pages.author.groupBy": "Gruppieren nach",
  "pages.author.byAssignee": "Anmelder",
  "pages.author.byCoauthor": "Miterfinder",
  "pages.author.assigneeSections": "Abschnitte nach Anmelder",
  "pages.author.coauthorSections": "Abschnitte nach Miterfinder",
  "pages.author.soleInventor": "Alleiniger Erfinder",
  "pages.patent.assignees": "Anmelder: {names}",
  "pages.patent.alsoAssigned": "Weitere Anmelder: {names}",
  "pages.patent.inventors": "Erfinder: ",
  "pages.patents.heading": "Objektivpatente nach Land und Anmelder",
  "pages.patents.description": {
    one: "{count} optisches Patent, geordnet nach Veröffentlichungsland und Anmelder, mit Links zu den interaktiven Schnittbildern.",
    other:
      "{count} optische Patente, geordnet nach Veröffentlichungsland und Anmelder, mit Links zu den interaktiven Schnittbildern.",
  },
  "pages.patents.listName": "Objektivpatente",
  "pages.patents.intro": {
    one: "{count} Quellpatent im Katalog von Surface & Stop. Maßgeblich für das Land ist die Veröffentlichungsbehörde, erkennbar am Anfang der Patentnummer; WO-Veröffentlichungen stehen unter „International (WIPO)“.",
    other:
      "{count} verschiedene Quellpatente im Katalog von Surface & Stop. Maßgeblich für das Land ist die Veröffentlichungsbehörde, erkennbar am Anfang der Patentnummer; WO-Veröffentlichungen stehen unter „International (WIPO)“.",
  },
  "pages.patents.note":
    "Patente mit mehreren Anmeldern erscheinen in jedem der betreffenden Abschnitte. Patente ohne veröffentlichten Anmelder stehen unter „{fallback}“. Ein Klick auf eine Patentnummer öffnet die weltweite Espacenet-Suche in einem neuen Tab.",
  "pages.patents.countries": "Länder",
  "pages.patents.countriesLabel": "Patente nach Ländern",
  "pages.patents.countryMeta": "{code} · {patents}",
  "pages.teleconverters.description":
    "Telekonverter aus Patentdaten: an ein passendes Objektiv ansetzen und den Strahlengang des kombinierten optischen Systems verfolgen.",
  "pages.teleconverters.intro":
    "Ein Telekonverter sitzt zwischen Objektiv und Kamera und verlängert die Brennweite. Er hat keine eigene Aperturblende und wird deshalb an einem Grundobjektiv gezeigt: Konverter öffnen und das Objektiv auswählen.",
  "pages.teleconverters.empty": "Noch kein Telekonverter veröffentlicht.",
  "pages.teleconverters.count": {
    one: "{count} veröffentlichter Telekonverter.",
    other: "{count} veröffentlichte Telekonverter.",
  },
  "pages.teleconverters.groupLabel": "Telekonverter gruppieren",
  "pages.teleconverters.hostCount": { one: "({count} passendes Objektiv)", other: "({count} passende Objektive)" },
  "pages.teleconverters.universal": " · universell",
  "pages.teleconverter.title": "{name} – optische Konstruktion des Telekonverters",
  "pages.teleconverter.description": {
    one: "{name}: {factor}×-Telekonverter für {mounts}. Passt an {count} Objektiv im Katalog, mit Strahlengang des kombinierten optischen Systems.",
    other:
      "{name}: {factor}×-Telekonverter für {mounts}. Passt an {count} Objektive im Katalog, mit Strahlengang des kombinierten optischen Systems.",
  },
  "pages.teleconverter.heading": "{factor}×-Telekonverter für {mounts}",
  "pages.teleconverter.hidden": "Verborgenes Testmodell: nicht Teil des veröffentlichten Katalogs.",
  "pages.teleconverter.universal":
    "Universeller Konverter: passt an jedes Objektiv im Katalog mit demselben Anschluss, das hinter der letzten Linse genug Platz lässt. Ein Telekonverter hat keine eigene Aperturblende und wird deshalb an einem Grundobjektiv gezeigt. Dessen Blende bleibt die Aperturblende des Systems; Brennweite und Blendenzahl wachsen beide um den Faktor des Konverters.",
  "pages.teleconverter.dedicated":
    "Spezieller Konverter: passt nur an Objektive, die dafür ausgelegt sind. Ein Telekonverter hat keine eigene Aperturblende und wird deshalb an einem Grundobjektiv gezeigt. Dessen Blende bleibt die Aperturblende des Systems; Brennweite und Blendenzahl wachsen beide um den Faktor des Konverters.",
  "pages.teleconverter.hosts": {
    one: "An ein Objektiv ansetzen ({count} Objektiv)",
    other: "An ein Objektiv ansetzen ({count} Objektive)",
  },
  "pages.teleconverter.noHosts": "Noch passt kein Objektiv im Katalog zu diesem Telekonverter.",
  "pages.notFound.title": "Seite nicht gefunden",
  "pages.notFound.text": "Seite nicht gefunden.",
  "pages.notFound.home": "Zu Surface & Stop",
  "pages.notFound.lenses": "Alle Objektive ansehen",
  "pages.lens.title": "{lens} – Objektivschnitt und Strahlengang",
  "pages.lens.descriptionPatent":
    "{lens}: optische Analyse nach {source}, interaktiver Strahlengang und Auswertung der Abbildungsfehler.",
  "pages.lens.descriptionLiterature":
    "{lens}: optische Analyse der Konstruktionsdaten aus {source}, interaktiver Strahlengang und Auswertung der Abbildungsfehler.",
  "pages.lens.description":
    "{lens}: optische Analyse nach Patentdaten, interaktiver Strahlengang und Auswertung der Abbildungsfehler.",
  "pages.lens.analysis": "Analyse",
  "pages.lens.analysisNote": "Die ausführliche Analyse steht oben im interaktiven Viewer.",
  "pages.lens.focusMechanism": "Fokussierung",
  "pages.lens.elements": "Optische Elemente (physisch: {count})",
  "pages.lens.elementsModeled": "Optische Elemente (physisch: {count}; modellierte Medien: {media})",
  "pages.lens.element": "Element",
  "pages.lens.type": "Typ",
  "pages.lens.glass": "Glas",
  "pages.compare.breadcrumb": "Vergleich",
  "pages.compare.title": "{a} und {b} – Objektivvergleich",
  "pages.compare.description":
    "{a} und {b} nebeneinander vergleichen: Strahlengang, Blende, Fokus und Farbfehler, interaktiv im Schnittbild.",
  "pages.compare.note": "Der interaktive Vergleich nebeneinander steht oben im Viewer.",
  "pages.mountDiagram.label": "{mount}: Aufbau des Anschlusses",
  "pages.mountDiagram.heading": "Aufbau des Anschlusses",
  "pages.mountDiagram.profile": "Variante",
  "pages.mountDiagram.intro":
    "Auflagemaß {distance}, Anschlussart: {mechanism}. 0° liegt bei Blick von vorn auf die Kamera in der 12-Uhr-Stellung; die Ansicht der Objektivseite ist dazu seitenverkehrt. Gepunktete Linien kennzeichnen aus Fotos abgeleitete oder schematische (nicht maßstäbliche) Maße.",
  "pages.mountDiagram.unknown": "unbekannt",
  "pages.mountDiagram.mechanism.bayonet": "Bajonett",
  "pages.mountDiagram.mechanism.breech_lock": "Überwurfbajonett",
  "pages.mountDiagram.mechanism.threaded": "Schraubanschluss",
  "pages.mountDiagram.mechanism.hybrid": "Mischform",
  "pages.mountDiagram.mechanism.positive_lock": "Positive Lock",
  "pages.mountDiagram.mechanism.fixed_lens": "fest eingebautes Objektiv",
  "pages.mountDiagram.mechanism.unknown": "unbekannt",
  "pages.mountDiagram.view.camera_side_front": "Kameraseite von vorn",
  "pages.mountDiagram.view.lens_side_rear": "Objektivseite von hinten",
  "pages.mountDiagram.title.camera_side_front": "{mount} – Anschluss, Kameraseite von vorn ({profile})",
  "pages.mountDiagram.title.lens_side_rear": "{mount} – Anschluss, Objektivseite von hinten ({profile})",
  "pages.mountDiagram.text.camera_side_front":
    "Anschluss {mount} ({mechanism}), Kameraseite von vorn. Auflagemaß {distance}, nomineller Innendurchmesser {throat}. Variante {profile}.",
  "pages.mountDiagram.text.lens_side_rear":
    "Anschluss {mount} ({mechanism}), Objektivseite von hinten. Auflagemaß {distance}, nomineller Innendurchmesser {throat}. Variante {profile}.",
  "pages.mountDiagram.legend.opening": "Öffnung",
  "pages.mountDiagram.legend.ring": "Anschlussring",
  "pages.mountDiagram.legend.bayonet": "Bajonettklaue / Aussparung",
  "pages.mountDiagram.legend.lock": "Verriegelungsstift / Raste",
  "pages.mountDiagram.legend.index": "Ansetzmarkierung",
  "pages.mountDiagram.legend.contact": "Elektrischer Kontakt",
  "pages.mountDiagram.legend.coupling": "Mechanische Kupplung",
  "pages.mountDiagram.legend.screw": "Schrauben / Dichtungen",
  "pages.mountDiagram.legend.datum": "Bezugslinien und Achse",
  "pages.mountDiagram.legend.axial": "Auflagefläche",
} satisfies TranslationOf<typeof source>;

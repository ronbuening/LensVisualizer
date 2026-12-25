import type { Message } from "../../types.js";

/** Headings, page text and search-result text of the lens, maker, mount, format, inventor, patent and teleconverter pages. */
export const pages = {
  /* /mounts/:mountId. {mount} is a mount name, such as "Nikon Z". */
  "pages.mount.title": "{mount} Lens Diagrams",
  "pages.mount.heading": "{mount} Lenses",
  "pages.diagramCount": { one: "{count} interactive lens diagram", other: "{count} interactive lens diagrams" },
  "pages.mount.description":
    "Explore {count} patent-derived {mount} lens diagrams with ray tracing and optical analysis.",
  /* {summary} is one full sentence about the mount. */
  "pages.mount.descriptionWithSummary":
    "{summary} Explore {count} patent-derived {mount} lens diagrams with optical analysis.",
  "pages.mount.makersLabel": "Makers with lenses for this mount",
  /* /mounts. {mounts} is a comma-separated list of mount names. */
  "pages.mounts.heading": "Lens Mounts",
  "pages.mounts.description": "Browse patent-derived camera lens diagrams by mount, including {mounts}.",
  "pages.mounts.jumpLabel": "Jump to mounts",
  /* How many lenses an entry of an index page has, after its name. */
  "pages.lensCount": { one: "({count} lens)", other: "({count} lenses)" },
  /* /formats and /formats/:formatId. {format} is an image format, such as "APS-C". */
  "pages.formats.heading": "Lens Image Formats",
  "pages.formats.description": "Browse patent-derived camera lens diagrams by image format, including {formats}.",
  "pages.formats.jumpLabel": "Jump to formats",
  "pages.format.title": "{format} Lens Diagrams",
  "pages.format.heading": "{format} Lenses",
  "pages.format.description":
    "Explore {count} patent-derived {format} lens diagrams with ray tracing and optical analysis.",
  "pages.format.descriptionWithSummary":
    "{summary} Explore {count} patent-derived {format} lens diagrams with optical analysis.",
  "pages.format.size": {
    one: "{width} x {height} mm image area · {count} interactive lens diagram",
    other: "{width} x {height} mm image area · {count} interactive lens diagrams",
  },
  /* /makers and /makers/:maker. {maker} is a company or brand name. */
  "pages.makers.heading": "Lens Makers",
  "pages.makers.description":
    "Browse patent-derived lens cross-sections by maker: {makers}. Includes ray tracing and optical analysis.",
  "pages.makers.jumpLabel": "Jump to makers",
  /* {place} is the headquarters. */
  "pages.maker.facts": { one: "{place} · {count} lens", other: "{place} · {count} lenses" },
  "pages.maker.founded": "Est. {year} · ",
  "pages.maker.title": "{maker} Lens Cross-Sections",
  "pages.maker.heading": "{maker} Lenses",
  "pages.maker.description":
    "Explore {count} source-derived {maker} lens cross-sections with ray tracing and optical analysis.",
  "pages.maker.notableDesigns": "Notable designs: {designs}",
  "pages.maker.mountsLabel": "Mounts used by this maker",
  "pages.maker.empty": "No source-derived lens diagrams have been published for {maker} yet.",
  /* /authors: every inventor named on a patent in the catalog. */
  "pages.authors.heading": "Lens Patent Authors",
  "pages.authors.description": {
    one: "Browse {count} named optical patent author and open their related patents and interactive lens diagrams.",
    other: "Browse {count} named optical patent authors and open their related patents and interactive lens diagrams.",
  },
  /* {map} is a link reading authors.mapLink. */
  "pages.authors.intro": {
    one: "{count} named inventor represented in the Surface & Stop catalog. Explore how they connect through shared patents in the {map}. Profiles with a curated biography are labeled below.",
    other:
      "{count} named inventors represented in the Surface & Stop catalog. Explore how they connect through shared patents in the {map}. Profiles with a curated biography are labeled below.",
  },
  "pages.authors.mapLink": "patent relationship map",
  "pages.authors.controls": "Author directory controls",
  "pages.authors.sortBy": "Sort by",
  "pages.authors.sortLabel": "Sort authors",
  "pages.authors.sortName": "Alphabetical",
  "pages.authors.sortPatents": "Patent count",
  "pages.authors.assigneeFilter": "Company / assignee",
  "pages.authors.filterAll": {
    one: "All companies and assignees ({count} author)",
    other: "All companies and assignees ({count} authors)",
  },
  /* {patents} is patentCount from the common messages, such as "3 patents". */
  "pages.authors.filterAssignee": {
    one: "{assignee} ({count} author · {patents})",
    other: "{assignee} ({count} authors · {patents})",
  },
  "pages.authors.filterUnassigned": {
    one: "No named assignee ({count} author)",
    other: "No named assignee ({count} authors)",
  },
  "pages.authors.statusAll": "{shown} authors across {assignees} named assignees.",
  "pages.authors.statusUnassigned": "{shown} of {total} authors have no named assignee.",
  "pages.authors.statusAssignee": "{shown} of {total} authors shown for {assignee}.",
  "pages.authors.selectedAssignee": "the selected assignee",
  "pages.authors.biography": "Biography",
  /* {patents} is patentCount from the common messages. */
  "pages.authors.cardMeta": { one: "{patents} · {count} lens diagram", other: "{patents} · {count} lens diagrams" },
  "pages.authors.noAssignee": "No named patent assignee",
  /* Followed directly by the names. */
  "pages.authors.assignees": { one: "Assignee: ", other: "Assignees: " },
  /* /authors/:author. {author} is a person's name. */
  "pages.author.title": "{author} — Lens Patent Author",
  "pages.author.description": {
    one: "Explore {count} optical patent credited to {author}, with links to related interactive lens diagrams.",
    other: "Explore {count} optical patents credited to {author}, with links to related interactive lens diagrams.",
  },
  "pages.author.patentsName": "{author} Patents",
  "pages.author.lensPatentsName": "{author} Lens Patents",
  /* {diagrams} is diagramCount above. */
  "pages.author.summary": {
    one: "{count} related patent across {diagrams}.",
    other: "{count} related patents across {diagrams}.",
  },
  /* Followed directly by links to the sources. */
  "pages.author.sources": "Sources: ",
  "pages.author.mapLink": "View in relationship map →",
  "pages.author.groupBy": "Group by",
  "pages.author.byAssignee": "Assignee",
  "pages.author.byCoauthor": "Co-authors",
  "pages.author.assigneeSections": "Assignee sections",
  "pages.author.coauthorSections": "Co-author sections",
  "pages.author.soleInventor": "Sole inventor",
  "pages.patent.assignees": "Assignee: {names}",
  "pages.patent.alsoAssigned": "Also assigned to: {names}",
  /* Followed directly by the names. */
  "pages.patent.inventors": "Inventors: ",
  /* /patents. */
  "pages.patents.heading": "Lens Patents by Country and Assignee",
  "pages.patents.description": {
    one: "Browse {count} optical patent by publication country and assignee, with links to their interactive lens diagrams.",
    other:
      "Browse {count} optical patents by publication country and assignee, with links to their interactive lens diagrams.",
  },
  "pages.patents.listName": "Lens Patents",
  "pages.patents.intro": {
    one: "{count} unique source patent represented in the Surface & Stop catalog. Country identifies the publication authority at the start of each patent number; WO publications appear under International (WIPO).",
    other:
      "{count} unique source patents represented in the Surface & Stop catalog. Country identifies the publication authority at the start of each patent number; WO publications appear under International (WIPO).",
  },
  /* {fallback} is the heading noNamedAssignee from the common messages. */
  "pages.patents.note":
    "Jointly assigned patents appear in each named assignee section. Patents without a published assignee are collected under “{fallback}.” Patent numbers open their worldwide Espacenet record search in a new tab.",
  "pages.patents.countries": "Countries",
  "pages.patents.countriesLabel": "Patent country sections",
  /* Country code and number of patents; {patents} is patentCount from the common messages. */
  "pages.patents.countryMeta": "{code} · {patents}",
  /* /teleconverters. */
  "pages.teleconverters.description":
    "Browse patent-derived rear teleconverters and mount each one on a compatible lens to trace the combined optical system.",
  "pages.teleconverters.intro":
    "A rear teleconverter sits between a lens and the camera and lengthens the focal length. It has no aperture stop of its own, so it is shown mounted on a host lens: open a converter to pick the lens.",
  "pages.teleconverters.empty": "No teleconverter has been published yet.",
  "pages.teleconverters.count": { one: "{count} published teleconverter.", other: "{count} published teleconverters." },
  "pages.teleconverters.groupLabel": "Group teleconverters",
  "pages.teleconverters.hostCount": { one: "({count} compatible lens)", other: "({count} compatible lenses)" },
  /* Added to a converter's facts when it fits any lens of its mount. */
  "pages.teleconverters.universal": " · universal",
  /* /teleconverters/:key. {factor} is its magnification, such as 1.4. */
  "pages.teleconverter.title": "{name} — Teleconverter Optical Design",
  "pages.teleconverter.description": {
    one: "{name}: a {factor}× rear teleconverter for {mounts}. Mount it on {count} compatible lens and trace the combined optical system.",
    other:
      "{name}: a {factor}× rear teleconverter for {mounts}. Mount it on {count} compatible lenses and trace the combined optical system.",
  },
  /* {mounts} is one or more links to mounts. */
  "pages.teleconverter.heading": "{factor}× rear teleconverter for {mounts}",
  "pages.teleconverter.hidden": "Hidden test model: not part of the published catalog.",
  "pages.teleconverter.universal":
    "A universal converter: it mounts on any catalog lens for the same mount that leaves room behind its rear element. A teleconverter has no aperture stop of its own, so it is shown attached to a host lens, where the lens's stop stays the system stop and the focal length and f-number both grow by the converter's factor.",
  "pages.teleconverter.dedicated":
    "A dedicated converter: it mounts only on lenses made to accept it. A teleconverter has no aperture stop of its own, so it is shown attached to a host lens, where the lens's stop stays the system stop and the focal length and f-number both grow by the converter's factor.",
  "pages.teleconverter.hosts": {
    one: "Mount it on a lens ({count} lens)",
    other: "Mount it on a lens ({count} lenses)",
  },
  "pages.teleconverter.noHosts": "No lens in the catalog accepts this teleconverter yet.",
  /* Page not found. */
  "pages.notFound.title": "Page Not Found",
  "pages.notFound.text": "Page not found.",
  "pages.notFound.home": "Go to Surface & Stop",
  "pages.notFound.lenses": "Browse all lenses",
  /* /lens/:slug and /compare. {lens} is a lens name. */
  "pages.lens.title": "{lens} — Optical Cross-Section & Ray Tracing",
  /* The search-result text of a lens page. {facts} lists what is known of the lens, joined by commas: its elements
     and groups, then one of the two facts below. {source} is a patent number or a citation. */
  "pages.lens.descriptionFacts":
    "{lens} lens diagram: {facts}. Interactive cross-section of the optical design with ray tracing.",
  "pages.lens.description": "{lens} lens diagram. Interactive cross-section of the optical design with ray tracing.",
  "pages.lens.factPatent": "patent {source}",
  "pages.lens.factLiterature": "prescription published in {source}",
  "pages.lens.analysis": "Analysis",
  "pages.lens.analysisNote": "Detailed analysis available in the interactive viewer above.",
  "pages.lens.focusMechanism": "Focus Mechanism",
  "pages.lens.elements": "Optical Elements ({count} physical)",
  "pages.lens.elementsModeled": "Optical Elements ({count} physical; {media} modeled media)",
  "pages.lens.element": "Element",
  "pages.lens.type": "Type",
  "pages.lens.glass": "Glass",
  "pages.compare.breadcrumb": "Compare",
  "pages.compare.title": "{a} vs {b} — Lens Comparison",
  "pages.compare.description":
    "Compare {a} and {b} side by side. Interactive ray tracing, aperture, focus, and chromatic aberration comparison.",
  "pages.compare.note": "Interactive side-by-side comparison available in the viewer above.",
  /* The drawings of a mount: its face on the camera and on the lens. */
  "pages.mountDiagram.label": "{mount} mount interface",
  "pages.mountDiagram.heading": "Mount interface",
  "pages.mountDiagram.profile": "Profile",
  /* {distance} is a length or "unknown", {mechanism} one of the kinds below. */
  "pages.mountDiagram.intro":
    "Flange focal distance {distance}, {mechanism} mount. 0° at 12 o'clock from the camera front; the lens-side view is the horizontal mirror. Dotted strokes mark photo-scaled or schematic (not-to-scale) dimensions.",
  "pages.mountDiagram.unknown": "unknown",
  "pages.mountDiagram.mechanism.bayonet": "bayonet",
  "pages.mountDiagram.mechanism.breech_lock": "breech-lock",
  "pages.mountDiagram.mechanism.threaded": "threaded",
  "pages.mountDiagram.mechanism.hybrid": "hybrid",
  "pages.mountDiagram.mechanism.positive_lock": "positive-lock",
  "pages.mountDiagram.mechanism.fixed_lens": "fixed-lens",
  "pages.mountDiagram.mechanism.unknown": "unknown",
  "pages.mountDiagram.view.camera_side_front": "Camera-side front",
  "pages.mountDiagram.view.lens_side_rear": "Lens-side rear",
  /* Accessible name and description of one drawing. */
  "pages.mountDiagram.title.camera_side_front": "{mount} mount — camera-side front view ({profile})",
  "pages.mountDiagram.title.lens_side_rear": "{mount} mount — lens-side rear view ({profile})",
  "pages.mountDiagram.text.camera_side_front":
    "{mount} {mechanism} mount, camera-side front view. Flange focal distance {distance}, nominal throat {throat}. Profile {profile}.",
  "pages.mountDiagram.text.lens_side_rear":
    "{mount} {mechanism} mount, lens-side rear view. Flange focal distance {distance}, nominal throat {throat}. Profile {profile}.",
  /* Legend of the drawings. */
  "pages.mountDiagram.legend.opening": "Throat / opening",
  "pages.mountDiagram.legend.ring": "Mount ring",
  "pages.mountDiagram.legend.bayonet": "Bayonet lug / slot",
  "pages.mountDiagram.legend.lock": "Lock pin / notch",
  "pages.mountDiagram.legend.index": "Index mark",
  "pages.mountDiagram.legend.contact": "Electrical contact",
  "pages.mountDiagram.legend.coupling": "Mechanical coupling",
  "pages.mountDiagram.legend.screw": "Screws / seals",
  "pages.mountDiagram.legend.datum": "Datum & axis",
  "pages.mountDiagram.legend.axial": "Register plane",
} as const satisfies Record<`pages.${string}`, Message>;

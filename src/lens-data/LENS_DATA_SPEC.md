# Lens Data Specification

Reference for writing `*.data.ts` lens files in `src/lens-data/`, in lens-data format V2.4 (`schema: 2`). The sections
follow the order a file is written in. Teleconverters have their own spec,
[TELECONVERTER_DATA_SPEC.md](TELECONVERTER_DATA_SPEC.md); the optional `*.analysis.md` companion follows
[LENS_ANALYSIS_SPEC.md](LENS_ANALYSIS_SPEC.md).

The code behind each rule:

- the types: `src/types/lensDataV2.ts` (`LensDataV2Input`);
- ingest, which reads a file into the canonical prescription and refuses what it cannot hold:
  `src/optics/prescription/ingestV2.ts`, with the rules both versions share in `ingestCommon.ts`;
- the schema defaults: `src/optics/prescription/defaults.ts`;
- the validator: `src/optics/prescription/validate/`.

The app reads only `schema: 2` files. V1 ingest is confined to the permanent converter behind
`src/optics/lensDataConversion.ts`; app ingest refuses V1 with its file path and the
`npm run convert:lens-data -- --input <file> --write` command.
[Reading V1 audits](#reading-v1-audits) maps each V1 field name, as audit logs
and analyses use them, to its V2 path.

## Spec revisions

The revision number identifies this document. Lens files carry only `schema: 2` as their format marker. Moving
between spec revisions requires no file changes.

| Revision | Coverage |
| --- | --- |
| V2.0 (2026-10-16) | Baseline as of 2026-10-16, including [rear plates](#rear-plates), plus optional fields added in place before V2.1: [rear-plate gap schedules](#rear-plates), [image surfaces](#image-surface), [`source.literature`](#literature-reconstructions-sourceliterature), [`source.issuer`](#patent-metadata-source), [`source.example`](#the-transcribed-example-sourceexample), [`source.omissions`](#surface-definition-omissions-sourceomissions), [`source.sdSource`](#clear-aperture-provenance-sourcesdsource), [`sourceMagnification`](#finite-conjugates-focusconjugates), [`rimCutDepthMm` and `rimCutDepthSource`](#rim-cuts-rimcutdepthmm), [`rimExtensionSd`](#rim-extensions-rimextensionsd), [native sodium D](#elements-elements), [`catalog.closeFocusM.marketing`](#catalog-catalog), a [`[wide, tele]` `aperture.maxFNumber`](#zoom-apertures) and [teleconverter image formats](TELECONVERTER_DATA_SPEC.md#optional). |
| V2.1 (2026-12-02) | [Finite-only focus](#focus-focus), including fixed focus and [zoom station far distances](#zoom-zoom). |
| V2.2 (2026-12-22) | [Independent clear apertures](#independent-clear-apertures) on a face or in an air interval. |
| V2.3 (2026-12-24) | [Rear-plate identities](#rear-plate-identity) and the lens's relation to [sensor glass](#sensor-stack). Both are optional and leave every trace unchanged. |
| V2.4 (2026-12-28) | [Glass-only comparison](#sensor-stack) in a verified air gap ahead of film. The catalog checks review coverage independently of the portable schema. |

## Quick Start

1. Copy `TEMPLATE.data.ts.template` to the `src/lens-data/` root as `YourLens.data.ts`.
2. Fill it in following this spec, section by section.
3. Optionally add `YourLens.analysis.md` for the description panel.
4. Run `npm run generate:metadata`. The organizer moves the root-level data/analysis pair into the derived maker
   folder and rewrites the type import.
5. Run `npm run typecheck && npm run test`. Auto-registration picks the file up: no imports or catalog edits.

File naming: `src/lens-data/**/*.data.ts` is the auto-discovery glob. Each file ends with
`satisfies LensDataV2Input` for compile-time checking, importing the type from `../types/lensDataV2.js` at the root
or `../../types/lensDataV2.js` in a maker folder. The root-first workflow is the least error-prone because the
template's import is right there. The organizer moves only a root-level `.data.ts` file and its same-stem
`.analysis.md`; create or move an `.audit.md` separately once the maker folder is known.

An archived V1 file (from an archive or an older branch) is converted before it is added:
`npm run convert:lens-data -- --input <file> --write`. Review the conversion report it prints.

Ordinary photographic lenses are front-to-rear sequential prescriptions. Mirror lenses and telescope-style reference
fixtures opt into the generalized optical-path model with `opticalPath` and per-surface `interaction` fields
([Folded Paths](#folded-paths)).

Per-lens patent audit logs use `*.audit.md` beside the data file. No build script, runtime catalog or test scanner
reads them. See [../../agent_docs/lens-patent-audit.md](../../agent_docs/lens-patent-audit.md) for the audit procedure
and log format.

## Scope: What to Include

**Include:**

- All glass elements (air-separated groups and cemented elements).
- All optical surfaces from the front lens element to the final image plane.
- The aperture stop (diaphragm).
- Variable air gaps for focus and zoom.
- Mirror or blocking surfaces that take part in a folded path.
- Annular clear apertures or central obstructions where they are optically meaningful.
- **Required drop-in / slip-in filters**: a plane plate the source prescription lists at the lens's own filter holder,
  ahead of the last lens surface or behind it, when the lens is computed with a filter in place (super-telephoto
  holders shipped with an NC or clear filter, a mirror lens's plug-in filter). It belongs to the lens: a
  teleconverter mounts behind it. Author it at the source position as two flat surfaces and a drawn
  `Plane-Parallel Plate` element with the source's physical gaps; never fold t/n into a neighbouring air gap. When the
  source gives no clear aperture, or only a ray-envelope "effective diameter" that would limit bundles the rest of the
  model passes, size the semi-diameter by ray trace (the largest height on the plate of any ray that reaches the image
  format or the diagram's off-axis field, at every focus and zoom end, plus 5%, rounded up to 0.5 mm) and log the
  estimate in the `*.audit.md` sidecar. Count it in `catalog.elementCount` only when the maker's published count
  includes it.

**Model through `rearPlates`, not as surfaces or elements:**

- **Camera-side plates** the source prescription lists behind the last lens surface: sensor cover glass and IR-cut /
  low-pass stacks, which sit a few millimetres ahead of the image and stay with the camera when the lens or a
  teleconverter changes. See [Rear Plates](#rear-plates), and state in [`sensorStack`](#sensor-stack) which of them
  make up the camera's sensor glass. A drop-in filter in the lens's own holder is not one of these, even when it is the
  last glass in the prescription.

**Do not include:**

- **Optional front or mid-lens filters**: accessory UV, ND, polarizing or protection plates mounted ahead of or inside
  the lens, and any plate the source does not list (required drop-in filters are included; see above). A listed filter
  that the source itself calls optional, removable or free to sit elsewhere is also left out, as several fisheye
  patents do: keep its air-equivalent spacing (gap before + t/n + gap after) where it stood, so the published
  first-order values hold, and quote the source's wording in the file header and the `*.audit.md` sidecar.
- **Dummy / flare-cutter planes**: source-table bookkeeping surfaces that do not change medium and are not active
  blockers in the modeled path.
- **Mechanical components**: focus motors, aperture blades (mechanical detail), barrel, mounts.
- **Parent/donor designs**: if the lens descends from another design, transcribe only the final production or patent
  design shown, not intermediate parent elements.

For telescope and mirror-lens fixtures, include the optical surfaces that rays can hit, not the full mechanical tube.
A secondary baffle or obstruction that clips rays belongs in `surfaces`; a spider vane, cell, barrel or mount detail
does not.

Older files may fold a listed rear plate into the last air gap as the air-equivalent distance (gap before + t/n + gap
after). New work uses `rearPlates` with source-backed physical gaps and glass values. Where usable plate data is
missing or the path is unsupported, keep the documented omission and any source-backed spacing conversion; do not
invent plate parameters. An air-equivalent replacement preserves paraxial propagation, not higher-order or chromatic
behavior; see [`Omitted Sensor Optics`](../../agent_docs/architecture/optics-engine.md#omitted-sensor-optics). Such a
file states [`sensorStack.source: "airEquivalent"`](#sensor-stack), so a simulation never reads the fold as real air.

## File Shape

A file is one object in a fixed order of groups. Each group serves one consumer: identity, catalog, source,
prescription (elements, media, surfaces), states (zoom, focus, gaps), aperture, the special-path groups, annotations,
then display (layout, rays, checks).

```ts
import type { LensDataV2Input } from "../types/lensDataV2.js";

const LENS_DATA = {
  schema: 2,
  key: "…",
  maker: "…",
  name: "…",
  subtitle: "…",

  catalog: { … },
  source: { … },

  elements: [ … ],
  media: [ … ],
  surfaces: [ … ],

  zoom: { … },
  focus: { … },
  gaps: { … },
  aperture: { … },
  aberrationControl: { … },
  projection: { … },
  opticalPath: { … },
  perspectiveControl: { … },
  rearPlates: [ … ],
  sensorStack: { … },

  groups: [ … ],
  doublets: [ … ],

  layout: { … },
  rays: { … },
  checks: { … },
} satisfies LensDataV2Input;

export default LENS_DATA;
```

- **Required:** `schema: 2`, `key`, `name`, `elements`, `surfaces`, `focus` (with `closeFocusM`), `aperture` (with
  `fStops`, and the design f-number on the aperture or on the zoom stations) and `layout` (with `yScFill`). `zoom`
  is present on a zoom lens alone.
- **Order:** write each record's members in the declaration order of `src/types/lensDataV2.ts`, which this spec and
  the template follow, and open each group with a blank line. `npm run convert:lens-data` writes that order.
- **Defaults** belong to the schema: a field with a default may be left out, and ingest fills it in and records that
  it did. Never spread an object of defaults into a file. The table is in
  [Layout, Rays and Checks](#layout-rays-and-checks).
- **Units:** `R`, `d`, `sd` and `innerSd` are millimetres, in optical notation. Every other dimensional field carries
  its unit in its name (`focalLengthMm`, `closeFocusM`, `thicknessMm`). F-numbers are spelled `fNumber`.
- **One fact, one place.** A value the engine reads is written once. A variable gap's thickness lives in `gaps`, not
  also on its surface; a per-station fact lives on its zoom station.

## Identity and Catalog

### Identity

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `schema` | `2` | required | Required format discriminator; app ingest accepts only 2. |
| `key` | `string` | required | Unique identifier and catalog key, e.g. `"nokton-50f1"`. Lowercase `a-z`/`0-9` words separated by single hyphens, with no periods or other punctuation: the key becomes the `/lens/` URL and the `cfg` query value, so write f-numbers like `f14` or `f35-56`. |
| `maker` | `string \| null` | inferred | Canonical maker-page name (`"Nikon"`, `"Voigtländer"`), used for maker pages and SEO. Left out, it is inferred from `name` by prefix matching. `null` records an unconfirmed maker: the lens goes to the Unattributed category and the SEO manufacturer claim is omitted. |
| `name` | `string` | required | Display name, following the convention below. |
| `subtitle` | `string` | | Compact patent / design-match context, in plain words because it is public (`strong production match, not maker-confirmed`, not `strong production correlation`). The UI header uses it when structured patent or literature metadata is unavailable, and several corpus reports read it for source matching. The transcribed example's home is `source.example`; a subtitle that names an example must name the same one, and a sole example's subtitle may cite its table but not number the example (corpus sweep). |
| `visible` | `boolean` | `true` | `false` hides the lens from the catalog without removing its file. |
| `publishedAt` | `string` | Git-derived | Explicit UTC ISO timestamp (`YYYY-MM-DDTHH:mm:ssZ`) for a newly published replacement model. It overrides inherited file publication history in recent lenses, feeds and SEO; last-modified stays Git-derived but cannot precede publication. Omit for ordinary additions and routine corrections. |

### Display Name Convention

`name` is the user-facing lens title used in the lens picker, page headings, SEO metadata and generated catalog
views. Keep it normalized even when the product's official styling varies by source:

- Start with the public-facing manufacturer in all caps, e.g. `CANON`, `FUJIFILM`, `NIKON`, `CARL ZEISS` or
  `VOIGTLÄNDER`. Keep `maker` as the canonical maker-page value even when it is more specific than the display prefix.
- Put lens branding or optical line names after the manufacturer, also in all caps: `NIKON NIKKOR`,
  `FUJIFILM FUJINON`, `OLYMPUS M.ZUIKO`, `LEICA SUMMICRON`, `CARL ZEISS PLANAR`.
- Separate mount, system and series tokens from the focal length. Use `CANON RF 24-105mm`, `FUJIFILM FUJINON XF 23mm`,
  `NIKON NIKKOR Z DX 16-50mm`, not `RF24-105mm`, `XF23mm` or `ZDX16-50mm`.
- Write focal lengths as `<number>mm` or `<wide>-<tele>mm` with a plain hyphen, never an en dash, followed by a space
  and the aperture as `f/<number>`. Keep characteristics separated after the aperture, single suffix letters included:
  `f/2.8 L`, `f/1.4 G`, `f/2.8 D IF-ED`, `f/5.6 R LM OIS WR`.
- For fixed-lens cameras, put the camera body name, with its maker, in parentheses after the lens name and leave the
  camera name in normal product-title case, e.g. `FUJIFILM SUPER EBC FUJINON 60mm f/4 (Fujifilm GA645 Professional)`.

For a historical numerical reconstruction whose focal/aperture ratings remain unresolved, identify the patent
example in the title instead of a focal length and f-number the example does not reproduce. Keep the literal source
ratings and computed behavior explicitly distinguished in the specs and source notes.

A [literature reconstruction](#literature-reconstructions-sourceliterature) names the design and its printed aperture,
then the work and figure in parentheses. When the work normalizes every lens to one focal length (von Rohr's f = 100),
the name carries no focal length, since that scale describes no product; a work that prints its example at real scale
keeps the printed focal length (`KMZ INDUSTAR 52.39mm f/3.56 (Ivanov 2013, Variant 2)`). The maker prefix follows the rules above when `maker` is set; with `maker: null` the name opens
with the designer or design type. Examples: `VOIGTLÄNDER PETZVAL PORTRAIT f/3.4 (von Rohr 1899, Fig. 100)`,
`FRENCH LANDSCAPE f/12.1 (von Rohr 1899, Fig. 54)`.

### Catalog (`catalog`)

Everything the catalog, header and index read about the product, as opposed to the prescription.

| Field | Type | Description |
| --- | --- | --- |
| `lensMounts` | `LensMountId[]` | Canonical mount ids for the production variants this optical formula represents. See [Mounts and image formats](#mounts-and-image-formats). |
| `imageFormat` | `ImageFormatId` | The one canonical image-circle / format id. Required with `perspectiveControl`. |
| `imageCircleMm` | `number` | Published circular image diameter in mm, independent of projection law. Positive and finite; it overrides the format diagonal for analysis-field bounds and the image-circle audit. It implies no projection law and certifies no reconstructed edge performance. |
| `specs` | `string[]` | Spec strings shown in the header. |
| `elementCount` | `number` | Physical glass elements in the design: the published count, even when `elements` holds an extra modelling entry (a shared-blank plug, a bonded thin medium). |
| `groupCount` | `number` | Air-separated groups. |
| `acceptsTeleconverters` | `boolean` | `true` when the lens takes dedicated rear teleconverters made for one of its `lensMounts`. Universal converters ignore it. See [TELECONVERTER_DATA_SPEC.md](TELECONVERTER_DATA_SPEC.md). |
| `opticalConfiguration` | `object` | Links complete prescriptions that are switchable optical states of one catalog lens. See below. |
| `focalLengthMm` | `{ marketing?, design? }` | Each a number for a prime or `[wide, tele]` for a zoom. `marketing` is the marketed focal length; `design` the prescription focal length at the file's scale, which may differ: normally the source's stated design value; for a historical reconstruction it may be an explicitly identified computed paraxial EFL when the source does not establish one. Identify that computation in specs/source notes; do not populate `marketing` from an ambiguous historical focal-distance statement. A sequential rectilinear lens's traced EFL must lie within 0.8 to 1.25 times `design` (its first value on a zoom), or `buildLens()` refuses it ([Validation Rules](#validation-rules)). A folded system takes its EFL from `design` ([Folded Paths](#folded-paths)). |
| `fNumber` | `{ marketing?, design? }` | `marketing` is the marketed maximum f-number (`1.8` for an "f/1.8" lens), shown beside the wide-open readout when it differs from the design value. `design` is the source's stated design maximum f-number (`1.85`). |
| `closeFocusM` | `{ marketing? }` | `marketing` is the maker's minimum focus distance in metres, a number or `[wide, tele]` on a zoom. The focus readout names it beside the close-focus label when they differ by more than 2 % (a pair at its own zoom end; between the ends, as "25 cm wide / 65 cm tele", only when the label is nearer or farther than both). A nearer distance the maker states between the ends has no field: put it in the analysis. The figure never moves the optics: `focus.closeFocusM` stays where the close row focuses. |

`catalog.fNumber.design` and the f-number the stop opens to must agree: the design f-number on the aperture (or the
first station's) may not be faster than `catalog.fNumber.design` by more than 0.5%. A corpus sweep enforces this
(`__tests__/src/lens-data/patentMetadata.test.ts`), except for the lenses on its shrink-only list
`NOMINAL_FASTER_THAN_DESIGN`, each queued in `agent_docs/sd-audit-queue.md` Section H.

#### Mounts and image formats

Use canonical ids from `src/utils/catalog/lensTaxonomy.ts`; do not free-type labels such as `"Full Frame"` or
`"Nikon Z mount"`. [LENS_MOUNT_FORMAT_OPTIONS.md](LENS_MOUNT_FORMAT_OPTIONS.md) lists the allowed ids. They drive
lens-index filtering, catalog grouping and image-field-aware analysis.

```ts
catalog: {
  lensMounts: ["nikon-z", "sony-fe"],
  imageFormat: "135-full-frame",
},
```

- `lensMounts`, when present, is a non-empty list of unique known ids.
- `imageFormat`, when present, is one known id.
- A lens may have several mounts, but one image format.
- Fixed-lens cameras use `lensMounts: ["fixed-lens-camera"]` plus the appropriate `imageFormat`.

Source these fields from official specs, patent examples or documented production variants. Leave uncertain metadata
unset and record the question in `agent_docs/lens-mount-format-backfill.md`.

#### Alternate optical configurations

Use `catalog.opticalConfiguration` when one catalog lens has several complete prescriptions a viewer switches
between, such as an integrated teleconverter, a removable optical module or another reconfigurable optical path:

```ts
catalog: {
  opticalConfiguration: { groupKey: "stable-family-identifier", label: "TC OUT", order: 0 },
},
```

- Every member uses the same non-empty `groupKey`, a compact non-empty `label` and a unique non-negative integer
  `order`. The viewer derives the toggle from these records; lenses that leave the field out are unchanged.
- Author each member as a complete, independently valid prescription. Do not store only a surface delta or combine
  numerical groups from different patent examples unless the source defines that combination.
- Keep exactly one member catalog-visible. Set `visible: false` on alternate data-only members so they do not appear as
  separate lenses, patents, debug fixtures or index/SEO entries. The visible member stays the canonical single-lens
  page and supplies the shared analysis prose; hidden members may appear as noindex compare-route identities so two
  configurations can be selected independently.
- Record material source differences between configurations in each file's header and `subtitle`. A shared
  `groupKey` states a UI relationship, not that the source publishes a matched before/after pair.
- This is for converters built into one lens. A detachable teleconverter is its own `*.teleconverter.ts` entity that
  the viewer composes onto any compatible host; never author a host + converter copy as a hidden configuration member.
  See [TELECONVERTER_DATA_SPEC.md](TELECONVERTER_DATA_SPEC.md).

## Source and Errata

### Patent metadata (`source`)

| Field | Type | Description |
| --- | --- | --- |
| `patentNumber` | `string` | The publication or grant transcribed, with jurisdiction and kind code when the source prints them, e.g. `"US 10,571,651 B2"`. No example, embodiment, table or figure label. |
| `example` | `{ label: string; id: string \| null }` | The numerical example of `patentNumber` the file transcribes, e.g. `{ label: "Example 6", id: "6" }`. See [The transcribed example](#the-transcribed-example-sourceexample). Absent means not recorded, never "sole". |
| `patentYear` | `number` | Year the publication or grant named by `patentNumber` was published or granted. |
| `authors` | `string[]` | Inventors named by the source, in source order, one complete personal name per entry. `[]` means the source names no individual inventor. |
| `assignees` | `string[]` | Organizational assignees, or organizational applicants where the jurisdiction publishes applicants. One canonical display name per historical legal entity. `[]` means no organizational attribution is supported. |
| `errata` | `SourceErratum[]` | See [Source errata](#source-errata-sourceerrata). |
| `omissions` | `SourceOmission[]` | Missing source definitions, terms or equations and their modeled assumptions; see [Surface-definition omissions](#surface-definition-omissions-sourceomissions). Optional; absent makes no claim. |
| `sdSource` | `"source-table" \| "figure-measured" \| "heuristic"` | Evidence for the lens's clear semi-diameters; see [Clear-aperture provenance](#clear-aperture-provenance-sourcesdsource). Optional; absent means not declared. |
| `issuer` | `string` | Non-patent manufacturer sources only (a factory optical data sheet, a maker's drawing): the organization that issued the document, as the historical legal entity at its date, in the catalog's canonical assignee form (`"VEB Carl Zeiss Jena"` for a 1958 Jena sheet). Never beside `patentNumber`. |
| `literature` | `LiteratureSource` | The published secondary work that prints the prescription; see [Literature reconstructions](#literature-reconstructions-sourceliterature). Never beside patent metadata or `issuer`. |

Patent-backed lens files declare `patentNumber`, `authors` and `assignees` together. Synthetic, reference or
independently measured prescriptions with no patent source leave all three out. A prescription transcribed from a
manufacturer's own document records its issuer in `issuer`; the universal relationship map groups the model under that
organization instead of an undated catalog-maker hub. Take the issuer from the document and its date, not from the
lens maker alone. These structured fields supplement
`subtitle`: keep design-match prose in `subtitle`, and the example in `source.example`, not in `patentNumber`.
The UI displays `patentNumber`, then the example, then the names in `authors` (`US 10,095,009 B2, Example 6 — Hideki
Sakai`); it uses `subtitle` only when the structured fields are unavailable.

```ts
source: {
  patentNumber: "US 10,571,651 B2",
  example: { label: "Numerical Data 1", id: "1" },
  patentYear: 2020,
  authors: ["Hideki Sakai"],
  assignees: ["Canon Inc."],
},
```

- Record the exact publication or grant used to transcribe the prescription, rather than silently substituting a
  related US, EP, WO or national-family publication. Keep its jurisdiction prefix and kind code when the source prints
  one.
- Separate the jurisdiction and kind code from the number with spaces (`"CN 103823292 B"`). Keep native serial
  punctuation and Japanese era notation. The shared link parser also accepts compact identifiers pasted from sources.
- `authors` holds inventors only. Keep the source order and put each person in a separate entry; never collapse
  further inventors into `"et al."`. Normalize Latin-script display names to `Given Middle Family` order with
  conventional capitalization, reliable diacritics, and no honorifics, credentials, locations or source-database
  artifacts. Use one canonical spelling and romanization for the same person across the corpus, even when family
  publications vary in capitalization or name order. Prefer the published Latin-script form when the patent or an
  official family front page provides one; otherwise establish a reliable romanization from source evidence.
  Author names must use Latin script. Use `authors: []` when a historical or corporate application names only the
  applicant and no individual inventor; do not substitute a later secondary attribution.
- Both party lists require unique, non-empty, trimmed entries, explicit names (no `"et al."`), NFKC-normalized
  Unicode and no parenthetical source annotations.
- `assignees` records ownership at the source publication or grant. For WO, JP, CN and other documents that label the
  party as an applicant rather than an assignee, record the applicant here. Normalize capitalization, punctuation,
  reliable diacritics and corporate suffixes to the entity's conventional official form, and use the same display
  name for that entity across the corpus. Omit locations, translated-name duplicates and source-database artifacts.
  Keep distinct historical legal entities, subsidiaries and reorganized companies apart rather than merging them into
  the current product maker or a modern successor.
- If the selected front page omits an organization, `assignees` may use assignment history for the **same
  application**, provided the assignment predates the selected publication. Document the source URL, assignment dates
  and front-page omission in the analysis/audit, and explain the evidence in a data comment. Do not infer ownership
  from the lens maker, a database's current-owner field or an undated family association.
- `assignees` lists organizations only. When the source names a person as applicant or patent holder, including
  inventor-applicant publications, keep the person in `authors`; use `assignees: []` unless documented
  same-application assignment evidence identifies an organization.
- Empty lists are source statements, not placeholders for unfinished research: `authors: []` only when the source names
  no individual inventor, and `assignees: []` when neither the source nor documented assignment evidence identifies an
  organizational assignee or applicant.
- Do not add filing dates, priority numbers, attorneys, agents, examiners, translators or current patent owners.
- Build metadata generation checks curated historical assignee aliases and legal-form start years derived from the
  corporate-history registry's successor dates, plus a short list of curated overrides. These checks flag impossible
  or non-canonical values for source review; they never infer or rewrite an assignee.

### Literature reconstructions (`source.literature`)

A prescription printed in published secondary literature — a book, treatise, journal article or teaching text that is
neither a patent nor the manufacturer's own document — is a **literature reconstruction**. Its file records the work in
`source.literature`, lives in `src/lens-data/literature/`, and carries no patent metadata (`patentNumber`, `example`,
`patentYear`, `authors`, `assignees`) and no `issuer`. The field defines the category; the folder mirrors it, and a
corpus check keeps the two together. The relationship maps leave literature reconstructions out; the lens header shows
the citation where a patent line would go, and the lens library's Source filter lists them as published literature.

| Member | Type | Description |
| --- | --- | --- |
| `authors` | `string[]` | Required. The work's authors in title-page order, one complete personal name each, romanized, without honorifics. |
| `title` | `string` | Required. The title as printed, in its original language. |
| `year` | `number` | Required. Year of the edition used. |
| `publisher`, `place` | `string` | The publisher and place of publication, as printed. |
| `locator` | `string` | Required. Where the prescription is printed, as the work numbers it: `"p. 250, Fig. 100"`. |
| `url` | `string` | An absolute `https` link to the scan used, page-anchored where possible. |
| `after` | `string` | The earlier work the publication says it took the data from, when it names one: `"J. M. Eder (1893)"`. |

```ts
source: {
  sdSource: "figure-measured",
  literature: {
    authors: ["Moritz von Rohr"],
    title: "Theorie und Geschichte des photographischen Objektivs",
    year: 1899,
    publisher: "Julius Springer",
    place: "Berlin",
    locator: "p. 250, Fig. 100",
    url: "https://www.e-rara.ch/download/pdf/4637944.pdf#page=6",
  },
},
```

The citation's authors wrote the book, not the lens: never copy them into `authors`, and name the designer and any
manufacturer in the analysis. A patent the work mentions is related context for the analysis, not the source of the
numbers; when the patent prints the same prescription, transcribe the patent instead.

Authoring rules for the rest of the file:

- **`maker`**: the firm the work, or other cited evidence, credits with making the design; `null` when none is
  established. The work's author is never the maker.
- **`key`**: `<maker-or-designer>-<design>-<design year>-<work author>-<work year>`, e.g.
  `voigtlander-petzval-portrait-1840-von-rohr-1899`. No `-d-line`, `-reference` or `reference-` tokens; a `reference-`
  key would file the lens as a debug fixture.
- **`name`**: design, printed aperture, then the work and figure; see
  [Display Name Convention](#display-name-convention).
- **`subtitle`**: design context only ("Thicknesses and rear air gap assumed by von Rohr"). The header shows the
  citation in its place.
- **`catalog.specs`**: the element/group count, then the work's scale and spectral limit where they apply
  (`"NORMALIZED f = 100 mm"` for a normalized work, `"nD ONLY"`). Leave out words the citation already carries ("HISTORICAL REFERENCE").
- **`catalog.focalLengthMm.design`** and **`catalog.fNumber.design`**: the focal length and aperture the work prints
  (von Rohr's `100`), not a computed EFL; the traced EFL must still lie within the 0.8–1.25 window.
- **`catalog.lensMounts`** and **`catalog.imageFormat`**: never set (the validator refuses them, and `marketing`
  values), and no row in `agent_docs/lens-mount-format-backfill.md`. A normalized book prescription describes no
  product.
- **Indices**: a work that prints only nD — nineteenth-century sources give the Fraunhofer sodium D line — takes
  `indexReference: "D"`, no `vd`, and `glass: "Unmatched (historical nD only, no dispersion published)"`. Add `vd`
  only when the work defines its dispersion figure as (nD − 1)/(nF − nC); never take a modern catalog glass as a proxy.
- **Values the work marks as assumed** (thicknesses, gaps, an index estimated from density, a distance measured from
  its drawing) stay as printed. The analysis's reconstruction-status section names them; the file corrects only a
  proven misprint, through `source.errata`.
- **Rims**: `source.sdSource` is `"figure-measured"` when the clear radii come from the work's drawing by the
  [figure procedure](../../agent_docs/patent-figure-sd-audit-procedure.md), `"heuristic"` otherwise. When the drawing
  cannot pass the printed field angle, cap `projection.maxTraceFieldDeg` below it and state the printed angle in the
  analysis rather than widening rims past the drawing.

### The transcribed example (`source.example`)

`example` names which numerical example (embodiment, table) of the cited publication the file transcribes, so the
catalog can be matched against other prescription archives at the level of publication plus example. The lens header
shows it after the patent number. Teleconverter sources carry the same field.

- `label` is the source's own designation in Title Case with normalized spacing: `"Example 6"`, `"Numerical Example
  2"`, `"Embodiment 1"`, `"Table I"`, `"Example III"`, `"Example A"`. Keep the source's term (a table stays `"Table
  I"`, not `"Example 1"`) and its printed numerals (roman stays roman). Write spelled-out ordinals as the term and a
  number (`"Third Embodiment"` → `"Embodiment 3"`). Use English terms: a native term such as `数値実施例１`,
  `Zahlenbeispiel` or `Tableau` is translated here and stays verbatim in the analysis's `**Example details:**`.
- When the source numbers its examples or embodiments and also numbers their tables, the label is the example or
  embodiment (`"Embodiment 7"` for a Seventh Embodiment printed in TABLE 8). A `"Table N"` label is for a source whose
  tables are its own designation for several examples.
- `id` is the comparable token the label gives: Arabic digits, with roman numerals converted (`"Table IV"` → `"4"`),
  and letters and suffixes uppercase (`"A"`, `"2-1"`, `"1A"`).
- `{ label: "Sole example", id: null }` means the publication contains exactly one numerical example and gives it no
  identifier of its own, including when that example's prescription sits in a numbered table (`TABLE 1` beside a
  table of aberration coefficients), or when the claims restate it in rounded or general form. A component designed on
  its own (one group of the lens) is not a second example. Establish it from the publication itself. A sole example
  the source does number (`"Example 1"`, `실시예 1`) keeps that number.
- Record what the publication prints. A project or job-card name ("Example 1" for an unnumbered example) is not the
  source's designation.
- `example` requires `patentNumber`. Each `catalog.opticalConfiguration` member and each teleconverter records its
  own; members of one family may cite different examples.
- A publication that identifies its examples only by figure or only by claim number gets that term: `"Figure 2"` for
  two prescriptions headed Fig. 1 and Fig. 2, `"Claim 3"` where the description says the claims carry the worked
  examples.
- Where an example number repeats across embodiments (each embodiment has its own 第1実施例), the label is the printed
  table that holds the transcribed data, numbered across the whole publication (`"Table 8"`).
- Data taken from another example with the same prescription (close-focus spacings, say) leaves the label on the
  example whose prescription the file transcribes; name the other in `**Example details:**`.
- A design printed with no identifier beside the publication's other examples (a comparison or reference design)
  has no label yet: leave `example` out and queue the file in `agent_docs/patent-example-queue.md`.

### Source errata (`source.errata`)

A source can contradict itself: a printed coefficient whose sign disagrees with the patent's own field angle,
distortion and aberration plots, or a table whose focal length differs from the stated one. `source.errata` records
both cases in a form the validator checks and the MTF tab discloses. The evidence standard for a correction is in
`agent_docs/lens-patent-audit.md`.

```ts
source: {
  // …
  errata: [
    {
      status: "corrected",
      surface: "27A", // surface label
      field: "A10", // an asphere term, or R, d or nd
      printed: -1.29299e-13, // as the source prints it
      applied: 1.29299e-13, // the value this file carries
      evidence: ["source-summary", "sibling-example", "aberration-figure"],
      note: "Printed sign gives 2ω 23.08° against the stated 24.06°; Example 2 carries the positive sign.",
    },
    { status: "unresolved", note: "Table traces to f = 82.22 mm; the summary states 83.00 mm." },
  ],
},
```

- `corrected`: the file must carry `applied` at `surface` / `field`, and `evidence` must cite at least two of
  `source-summary` (stated f, F-number, field angle, back focus, total length), `sibling-example` (another example of
  the same source), `source-reprint` (the source prints the same table a second time, with the applied value),
  `aberration-figure` (the source's own aberration plots), `claims` and `family-publication` (another publication of
  the same application prints the applied value). A manufacturer chart, a measured lens or "the trace
  looks better" is never evidence.
- `field` names an asphere term (`K`, `A4`, …), `R`, `d` or `nd`. `nd` is the index of the medium the surface opens
  into; `d` on a gap surface is the gap's first thickness.
- `unresolved`: the source disagrees with itself and the cause is not isolated. Keep the printed values and state the
  contradiction in `note`.
- Every entry has a non-empty `note`. Explain each erratum in the file header and the `*.audit.md` sidecar as well.

### Surface-definition omissions (`source.omissions`)

Declare a source-definition gap when the prescription supplies a stand-in or makes a documented assumption.
The optional list contains at most 250 entries; an empty list declares no omissions. Each entry has only `kind`,
`surfaces` (1–250 unique existing authored surface labels, including any `A` suffix), and `note`, explaining both
the omission and how it is modeled. The engine and builder use the same pure contract in
`src/types/sourceProvenanceSchema.ts`:

- `note` is non-empty after trimming, has no leading or trailing whitespace, and contains at most 4,000 UTF-16 code
  units (JavaScript string length). Valid text is preserved verbatim.
- Unicode text, TAB, LF and CR are allowed. Other C0 controls (U+0000–U+001F), DEL/C1 controls (U+007F–U+009F),
  directional controls U+061C, U+200E–U+200F, U+202A–U+202E and U+2066–U+2069, and lone UTF-16 surrogates are rejected.
  The builder separately bounds the complete transported draft to 1 MB.

`kind` is one of:

- `"asphere-coefficients"`: the source calls a surface aspheric but publishes no coefficients, so a stand-in
  surface is traced.
- `"asphere-term"`: individual coefficients are left blank and taken as zero. Name the terms in `note`.
- `"asphere-equation"`: the governing equation is absent or ambiguous and a documented interpretation is used,
  such as an equation supported by a sibling patent.

A term outside the source's defining equation, or a source-published zero, does not establish missing data.
No declaration is inferred from zero coefficients.

```ts
omissions: [
  {
    kind: "asphere-coefficients",
    surfaces: ["9A"],
    note: "The source designates an asphere but supplies no coefficients; the model traces a sphere.",
  },
],
```

The MTF chart lists one `incomplete-prescription` entry containing every omission and its surfaces. It requires
acknowledgement only when at least one omission is `"asphere-coefficients"`: those curves describe the modeled
stand-in, not the lens itself. With only `"asphere-term"` or `"asphere-equation"` entries, the chart stays readable
beside a note that states the zero-term assumption or documented interpretation and that the curves rest on it.
Keep the evidence in the header and audit sidecar.

### Clear-aperture provenance (`source.sdSource`)

This lens-level declaration describes clear semi-diameters across the refracting surfaces, independently of a
derived stop radius, drawn outer blank, or `rimCutDepthSource` (which documents only a particular rim cut).
`"source-table"` means the source lists the clear apertures; `"figure-measured"` means they are measured from the
source drawing by the [figure procedure](../../agent_docs/patent-figure-sd-audit-procedure.md); `"heuristic"` means
they are estimated or reconstructed from ray envelopes or other model constraints. Leave mixed or unclear evidence
undeclared rather than selecting a category from a few surfaces. These three strings are the only accepted values
in both the engine and builder; omission of the field is allowed and no default is supplied.

The MTF chart lists an `estimated-apertures` note for heuristic apertures and a milder measurement-uncertainty note
for figure measurements, because off-axis curves depend on these caps. Table values and undeclared provenance
produce no note. A composed lens and teleconverter retain either part's declared uncertainty; table provenance
applies to the whole system only when both declare it. Omission labels on a converter acquire its composed prefix.

## Elements and Media

### Elements (`elements`)

Each entry describes one physical glass or mirror element. Ordinary lenses list elements front to rear; folded models
document their stable model order.

```ts
{
  id: 1, // REQUIRED: unique positive integer, named by surfaces' medium
  name: "L1", // REQUIRED: short name
  label: "Element 1", // REQUIRED: display label
  type: "Biconvex Positive", // REQUIRED: optical shape/type description
  nd: 1.90525, // REQUIRED: index at indexReference (d-line by default)
  vd: 35.04, // recommended: Abbe number at indexReference
  indexReference: "d", // optional: "d" (default), "D" for sodium nD / νD, "e" for ne / νe
  focalLengthMm: 119.3, // recommended: element focal length, shown in the inspector
  glass: "S-LAH58 (OHARA)", // recommended: catalog glass; see Glass Identification
  apd: false, // optional: false (default) | "patent" | "inferred"
  apdNote: "dPgF = +0.0376", // optional: prose
  role: "Front positive meniscus…", // optional: optical role
  diagramLabel: "L11", // optional: source identifier drawn below the element
  cemented: "D1", // optional: cemented group name
  dPgF: 0.0376, // optional: partial-dispersion deviation from the normal line; drives APO behavior
  nC: 1.89822, // optional: measured index at C (656.3 nm), when published
  nF: 1.92131, // optional: measured index at F (486.1 nm), when published
  ng: 1.93525, // optional: measured index at g (435.8 nm), when published
  span: ["3", "4"], // optional: drawn span; see below
}
```

- `id` is a positive integer, unique across elements; 0 would read as air in a V1 view. Every element is the medium of
  at least one surface.
- `maxSdRatio` optionally overrides the 3:1 front/rear clear-aperture ratio sanity limit for one element. Use it only
  with cited source dimensions in the data comment and analysis; it does not relax the rim-slope or edge-thickness
  checks. Never shrink a source-backed aperture just to satisfy this heuristic.
- `diagramLabel` is for a source that identifies physical elements differently from the runtime sequence, e.g. `L11`
  through `L213`, `L5a` / `L5b`, or a primed `1′`. Left out, the diagram shows the element's `id`. Keep it short
  enough for the cross-section; dense groups are packed into two rows.
- **Drawn span.** Without `span`, an element is drawn from the first surface whose `medium` is that element to the
  surface after it. Write `span: [from, to]` (two surface labels, in order) where that is not the element's outline:
  an element around an embedded stop, and the folded-mirror shapes in [Folded Paths](#folded-paths). Ordinary
  refractive elements never need one.

**Common `type` values:** `"Biconvex Positive"`, `"Biconcave Negative"`, `"Positive Meniscus"`,
`"Negative Meniscus"`, `"Pos. Meniscus (1× Asph)"`, `"Neg. Meniscus (2× Asph)"`, `"Plano-Convex"`,
`"Plano-Concave"`.

**Spectral data (chromatic modeling).** Store `nC`, `nF`, `ng` and `dPgF` directly on the element; there is no
`spectral` wrapper. The chromatic trace uses data in this order of preference: air → complete explicit
`nC`/`nF`/`ng` → catalog Sellmeier resolved from a coordinate-compatible `glass` name → partial explicit `nC`/`nF` →
`dPgF`-corrected Abbe → plain Abbe (`nd` + `vd`), then a constant index when `vd` is unavailable. Each level falls back
to the next. Partial measured tables without `ng` require finite `nF > nC`; the missing g estimate derives its Abbe coordinate from that measured span and the authored reference index, not a conflicting printed Abbe value. Degenerate or reversed partial spans are rejected before tracing. For apochromatic designs where the source publishes partial dispersion or line indices, transcribe them.

**Index reference.** `indexReference` says what `nd` / `vd` hold. Leave it out (or write `"d"`) for ordinary d-line
data. Use `"e"` only when the stored values keep a source's native `ne` / `νe` coordinates. Native e-line elements can
use catalog Sellmeier data only when an explicit glass name or alias reproduces their `ne` / `νe` pair at C′/e/F′.
Six-digit catalog codes are d-line only because they encode `nd` / `νd`. Do not mark an element merely because the
source also publishes an e-line anchor, or when the file already converted the source values to d-line coordinates.
E-line color channels are traced at C′/e/F′/g on every dispersion tier, so naming only some of a lens's e-line glasses
is safe; do not add d-line `nC` / `nF` to an e-line element. Writing `indexReference: "d"` or `apd: false` explicitly
records that the author checked; both may also be left out.

Use `"D"` when the source explicitly retains historical sodium `nD` / `νD`, with νD = (nD − 1)/(nF − nC).
The engine uses **589.2938 nm**, the sodium doublet center in [SCHOTT Optical Glass 2025, Table 10.1](https://media.schott.com/api/public/content/ff189abcb12f498aa221f54fd0b2055c?download=true&v=6f322b4f).
This is distinct from helium d (587.5618 nm), not an alias or a D-to-d conversion. Record a source that specifies a
particular doublet component or another wavelength as unresolved rather than silently applying this center convention.
Native D elements trace C/D/F/g; `nC` / `nF` / `ng` retain their ordinary physical wavelengths.
Published D-reference C/F values take precedence over a catalog proxy even when g is absent. Named catalog curves
must reproduce nD / νD at C/D/F, and remain spectral proxies; a six-digit d-line code alone cannot establish a D glass.
The builder shows D materials as native nD / νD readouts; reconcile glass or spectral edits in Advanced JSON.
The reference index always stays authored. Missing C/F values use the catalog-fitted P_D,C normal-line estimate;
missing g uses the estimated d-coordinate image of the Schott normal line. These runtime estimates are not measured
source data and must never be copied into authored fields. `dPgF` remains a deviation from the **d-coordinate** normal
line, not a newly defined D-line deviation.

If printed νD disagrees with published C/D/F indices, retain the literal indices and printed νD separately from the
derived (nD − 1)/(nF − nC) result in the lens notes/audit. Do not change either to force agreement. Published C/F
indices control their channels; g remains an estimate unless published too. The support does not resolve a source's
focal-distance or aperture ambiguities. The inspector separates measured C/D/F from estimated g, and spectral MTF
qualifies incomplete D-line spectral data with its estimated-dispersion warning.

For a historical source whose spectral line is unspecified and fails the coordinate test below, keep an explicit
`Unmatched (...)` glass disposition and add `indexReferenceNote` explaining the uncertainty and the approximate tracing
reference. The inspector then labels the values `n (source)` / `ν (source)` instead of asserting d/D/e identity. The note
does not change the tracing convention or enable catalog resolution.

A source that names no line can still establish one numerically. Treat a table as d-line when at least 80% of its pairs
reproduce a catalog nd / νd within |Δn| ≤ 6e-5 and |Δν| ≤ 0.15, and none reproduces a catalog ne / νe in the same
window. Plotted d and g aberration curves support that reading but do not replace it. Such a lens omits
`indexReferenceNote` and may use catalog curves, and its audit log records the match counts. Its labels stay qualified
spectral proxies, because the test fixes the reference line, not the supplier, melt or chemistry.

### Bulk absorption (`absorptionCoefficientPerMm`)

Use `absorptionCoefficientPerMm` on an element only when the source publishes a bulk Beer-Lambert intensity
coefficient for an absorbing element. It is α in `I / I0 = exp(-α · distance)`, in inverse millimetres. Exact tracing
measures the three-dimensional path length through the element: the element must be the medium the absorbing segment
is traced in, so it owns the surface immediately before that segment. Cemented compensators stay separate elements and
do not repeat the coefficient unless the source says they also absorb.

Every exact ray result carries its accumulated intensity as `transmission` (1 for transparent prescriptions). The
consumers keep geometric and photometric quantities apart:

- Bokeh point weights multiply the equal-area pupil-sample weight by the traced transmission. The mechanical pupil
  footprint and its centroid keep the unattenuated equal-area weights, so radial absorption cannot pose as pupil shift
  or clipping.
- The bokeh best-focus plane minimizes the transmission-weighted ray error. If all traced energy underflows to zero,
  the result is empty rather than `NaN`.
- Vignetting reports surviving-ray fraction as geometric transmission. Relative illumination uses the summed surviving
  intensity, applies the `cos⁴` factor and normalizes to the on-axis value.

The coefficient is a broadband **intensity** scalar: not an amplitude coefficient, and it models no wavelength-dependent
absorption, Fresnel or coating loss, scatter, diffraction or flare. Do not derive it from a T-number, a coating loss or
an unspecified ND description. The validator requires a finite non-negative number. Folded and generalized optical
paths refuse authored absorption, because repeated or reverse encounters need incident-side medium accounting. A new
absorbing prescription gets a focused public-trace regression (an axial ray against `exp(-α · axialThickness)`, one
oblique ray against its hit-to-hit distance, and unit transmission without the coefficient);
`__tests__/src/optics/bulkAbsorption.test.ts` and the Minolta STF 135mm are the reference.

### Media (`media`)

A medium is an index-bearing layer that belongs to no drawn element: a cement layer listed with its own index, or
water ahead of the lens.

```ts
media: [{ id: "cement", name: "Cement layer", nd: 1.56732 }],
```

- `id` is a non-empty string, so it cannot collide with an element id; `name` is optional; `nd` is the index. A
  medium carries no other field: the engine traces no dispersion or absorption in an undrawn medium.
- Every medium is used by a surface, has an index other than air's, and does not repeat another medium's index.

## Surfaces

Each entry in `surfaces` is one optical surface. Ordinary refractive lenses use physical front-to-rear axial order.
Folded systems may use a stable physical/model order or the source's transmission order: signed `d` values set the
axial stations, and `opticalPath` sets the ray-hit order. Document any departure from front-to-rear order in the file
header and the companion analysis.

The record below lists the available fields. Optional features have combination rules in their sections below;
in particular, choose either a rim cut or a rim extension on one face.

```ts
{
  label: "3A", // REQUIRED: unique label
  R: 50.421, // REQUIRED: radius of curvature in mm, or "flat"
  d: 3.46, // axial step to the next surface in mm; left out on a variable gap
  sd: 14.5, // clear semi-diameter in mm; left out on a stop whose radius is not authored
  innerSd: 4.0, // optional: inner semi-diameter of an annular active aperture
  rimCutDepthMm: 3.24, // optional: flat cut of a deep rim, this far from the vertex (Rim cuts)
  rimCutDepthSource: "…", // optional: where the source states that depth (Rim cuts)
  // Alternative to rimCutDepthMm / rimCutDepthSource:
  // rimExtensionSd: 16.0, // optional: final drawn semi-diameter, larger than sd (Rim extensions)
  medium: 2, // the medium AFTER this surface: an element id, a media id, or left out for air
  asphere: { K: -0.62, A4: 1.2e-5 }, // optional: sparse aspheric terms
  interaction: { type: "reflect" }, // optional: folded-path behavior
  stopPlacement: "inside-element", // optional: only on a stop inside glass
}
```

### Geometry and sign conventions

| Value | Meaning |
| --- | --- |
| `R > 0` | Center of curvature to the right. |
| `R < 0` | Center of curvature to the left. |
| `R: "flat"` | A flat surface. Ingest also reads a number past `1e10` as flat and keeps the number as provenance; new files write `"flat"`. |
| `d` | Axial displacement to the next listed surface. Non-negative for ordinary sequential lenses; folded models may use negative values for a return toward object space and `0` for coincident or passive planes. |
| `sd` | Cap semi-diameter in mm. This is the outer clip unless a rim cut or independent opening limits it further. |
| `clearSd` | Optional smaller clear radius at the exact surface hit. Leaves the drawn cap and its land intact. |
| `airAperture` | Optional circular diaphragm in the following sequential air interval. See [Independent clear apertures](#independent-clear-apertures). |
| `medium` left out | Air after the surface. |
| `medium: <element id>` | That element's glass after the surface. |
| `medium: "<media id>"` | That undrawn medium after the surface. |
| `innerSd` | Inner inactive radius for annular surfaces; non-negative and smaller than `sd`. |
| `rimCutDepthMm` | Depth from the vertex of a flat, opaque land that cuts a rim bending into air ([Rim cuts](#rim-cuts-rimcutdepthmm)). |
| `rimCutDepthSource` | Where the source states the cut's depth; without it the cut is inferred ([Rim cuts](#rim-cuts-rimcutdepthmm)). |
| `rimExtensionSd` | Outer drawn semi-diameter of a vertical land extending the face from its existing `sd` ([Rim extensions](#rim-extensions-rimextensionsd)). |

A surface on a variable gap leaves `d` out: the gap's first thickness supplies it, and writing both is refused even
when they agree. Every other surface writes `d`.

**The last surface:** for an ordinary sequential lens its `d` (or its gap) is the back focal distance to the image
plane, or the physical gap to the first plate when `rearPlates` is present. Folded systems declare
`opticalPath.imagePlane`; their last `d` need not be a conventional back focus.

### Labels

- Sequential numbers: `"1"`, `"2"`, `"3"`, …; append `"A"` for aspherical surfaces: `"1A"`, `"3A"`, `"18A"`.
- The aperture stop is labelled `"STO"`, and there is exactly one.
- Mirror fixtures may use descriptive labels such as `"M1"`, `"SEC"`, `"MG1"` or `"OBS"` where they make an explicit
  `surfaceOrder` easier to read.
- Labels are unique strings. Reserved: `RP<n>a` / `RP<n>b` (generated rear plates), the `TC` prefix (composed
  teleconverters) and `IMG`.

### Media and element runs

`medium` names what light travels in after the surface, so an element is the run of surfaces that open into it:

- **Element entry:** the surface where light enters the glass: `medium: <element id>`.
- **Element exit to air:** `medium` left out.
- **Cemented interface:** the junction opens into the next element, so it carries the next element's id; there is no
  air surface between them. A cemented triplet continues the pattern:

  ```ts
  { label: "3", R: …, d: …, sd: …, medium: 2 }, // L2 front
  { label: "4", R: …, d: …, sd: …, medium: 3 }, // L2 → L3 junction
  { label: "5", R: …, d: …, sd: …, medium: 4 }, // L3 → L4 junction
  { label: "6", R: …, d: …, sd: … }, // L4 rear → air
  ```

- **Hybrid composite (glass + resin):** a glass body with a thin aspherical resin layer bonded to one surface is
  treated as a cemented doublet: the body and the resin layer are separate elements with a junction surface, and both
  carry the same `cemented` name (`"H1"`). The resin layer is very thin (typically 0.1–0.2 mm at the center), so the
  edge-thickness check may pass only where the aspherical departure at the rim compensates for the curvature mismatch
  between the junction and the outer surface.

  ```ts
  { label: "9", R: "flat", d: 6.55, sd: …, medium: 5 }, // glass front
  { label: "10", R: -17.503, d: 0.14, sd: …, medium: 6 }, // glass → resin junction
  { label: "11A", R: -16.276, d: …, sd: …, asphere: { … } }, // resin rear (asph) → air
  ```

- **Embedded stop inside glass:** see [Stop and Aperture](#stop-and-aperture).
- **Mirrors, backing planes, blockers and annular elements:** see [Folded Paths](#folded-paths).

### Aspheres (`asphere`)

An aspherical surface carries its terms on the surface, sparsely: a term left out is zero.

```ts
{ label: "3A", R: 50.421, d: 3.46, sd: 14.5, medium: 2, asphere: { K: -0.62, A4: -1.6435e-6, A6: 7.0442e-10 } },
```

Sag equation, with `h` the radial height (`h ≥ 0`):

```text
Z(h) = (h²/R) / [1 + √(1 − (1+K)·(h/R)²)] + Σ Aₙ·hⁿ,   n = 3…20
```

- Terms are `K` and `A3`–`A20`, odd and even. Write every term the source prints as non-zero. A zero may be written as
  an explicit `0` where an audit relies on it; it changes no sum. Since `h ≥ 0`, odd powers stay rotationally
  symmetric; they imply no decentered or anamorphic surface.
- `asphere: {}` is an aspherical surface whose terms are all zero; an all-spherical surface leaves `asphere` out.
- **Conic constant:** `K = 0` sphere; `−1 < K < 0` prolate ellipsoid; `K = −1` paraboloid; `K < −1` hyperboloid;
  `K > 0` oblate ellipsoid. For `K > 0` the sag has a real limit at `h = |R| / √(1+K)`, and the validator requires
  `sd ≤ 0.98 × |R| / √(1+K)`.
- **Patent conic conversion:** some patents (notably Fujifilm) write the conic denominator as √(1 − KA·(h/R)²),
  without the (1+K) factor. Convert with `K = KA − 1` before entering the file (`KA = 1` → `K = 0`, a spherical base).
- **Scaling:** for a uniformly scaled prescription, rescale each term as `Aₙ(scaled) = Aₙ(patent) / s^(n−1)`; `K` is
  unchanged (see [Data Sourcing Checklist](#data-sourcing-checklist), item 9).

**Replacing an even-order refit with exact patent coefficients.** A file that predates odd-order support (July 2026)
may still hold a least-squares even-order refit of an odd-term patent surface. To replace one:

1. Transcribe the full coefficient table for the exact example: from the `*.analysis.md` if it kept it, else from the
   patent. Never backfill from a "leading coefficients" summary.
2. Convert the conic (`K = KA − 1`) and apply any scale factor as above.
3. Replace the refit terms with the source's, odd ones included.
4. Update the data-file header note and remove any "renderer is even-order only" / refit statements from the analysis,
   keeping the patent tables there as the canonical source.
5. Recompute every rim departure the analysis quotes with `npm run audit:surface -- <file> --scan <label> <sd>`, record
   the values in the analysis prose and the `*.audit.md` log, then run `npm run typecheck && npm run test`. The catalog
   validation and render-diagnostics sweeps cover the new coefficients; do not add a per-lens test.
6. Visually check the lens page: cross-section, wide-open rays and the aspheric-compare overlay.

### Diffractive phase surfaces (`diffractive`)

Use `diffractive` when a patent supplies a rotationally symmetric optical-path/phase polynomial for a Nikon PF, Canon
DO or equivalent kinoform surface. This is surface-interaction data, not geometric sag: it changes ray direction and
first-order power but not the surface outline, normal, edge thickness or rim-slope checks.

```ts
{
  label: "8",
  R: 159.3794,
  d: 0.3,
  sd: 35.5,
  medium: 9,
  diffractive: {
    kind: "radial-polynomial",
    referenceWavelengthNm: 587.6,
    diffractionOrder: 1,
    terms: [
      { radialPower: 2, coefficient: -4.25304e-5 },
      { radialPower: 4, coefficient: 3e-10 },
    ],
  },
}
```

The coefficient convention is `W(h) = Σ Cp h^p` in millimetres, with radial height `h` in millimetres and `Cp` in
`mm^(1-p)`. The engine applies `diffractionOrder × wavelength/referenceWavelengthNm × dW/dh` as a tangential
optical-momentum kick, so the paraxial quadratic power is
`phiD = -2 × C2 × diffractionOrder × wavelength/referenceWavelengthNm`. Keep coefficients, wavelength and order exactly
as published; do not convert them to aspheric terms or fold diffractive power into a glass index.

- `kind` is exactly `"radial-polynomial"`.
- `referenceWavelengthNm` is finite and in `[100, 2000]`.
- `diffractionOrder` is a non-zero integer in `[-16, 16]`.
- `terms` holds 1–16 non-zero finite coefficients with unique, strictly increasing integer `radialPower` values in
  `[2, 32]`. Leave zero-valued terms out.
- Phase data sits on refracting surfaces only; do not combine it with `reflect` or `block`.
- The data models the design order geometrically. It does not model blaze efficiency, phase wrapping, energy split into
  other orders, diffraction-limited MTF/PSF, coatings, scatter or flare.
- Bonded PF/DO stacks may need extra `elements` entries for optically distinct thin media. Keep the published physical
  count in `catalog.elementCount`, and document the modelling entries in the header and the analysis.
- If the prescription is scaled by a linear factor `s`, scale a term of radial power `p` as `Cp/s^(p-1)`; wavelength
  and diffraction order do not scale.

### Interactions and annuli

Surfaces refract by default. `interaction` and `innerSd` are for mirrors, blockers, side-specific behavior, tilted
planes and annular apertures; they are described with the folded-path model in [Folded Paths](#folded-paths). Leave
them off ordinary refractive lenses.

### Independent clear apertures

Use `clearSd` when a source distinguishes the useful opening on a face from the physical cap.
The positive radius in mm must exceed `innerSd` and fit inside both `sd` and any rim cut.
It applies at the exact curved hit. A flat mask at the vertex can intercept a different ray.
Keep the blank, rim cut, extension and sag as measured. The primary `STO` has its own aperture rule.

Use `airAperture` for one thin, centered circular diaphragm between consecutive sequential
surfaces. Put the record on the row that starts the air gap and keep the full vertex-to-vertex
spacing in `d` or `gaps`. For example, Canon RF 15–35 mm S20 carries the following record.

```ts
airAperture: {
  label: "21",
  from: "current",
  offsetMm: 3.52,
  sd: [12.965, 11.245, 10.955],
},
```

- Give the aperture a unique source label. It adds no surface index, optical power or optical path.
- Measure the signed offset from the host vertex (`"current"`) or the following vertex (`"next"`).
  Positive is imageward. The opening moves with its anchor through focus and zoom.
- Supply a positive radius in mm or one radius per zoom station in station order. Divide printed
  diameters by two. Linear interpolation follows the zoom control. Stopping down changes only `STO`.
- A vertex can project through the opening. Verify that the opaque annulus clears both complete
  outlines throughout travel, including at intermediate zooms. The validator samples these outlines.
  A ray encounters the diaphragm only where it crosses its plane in air between the two actual hits.
  This rule preserves the order of refractions and the nonnegative sequential gap requirement.
  Check the opaque material all the way from the aperture radius to the outer edge of each
  adjacent blank. A clear ray at the inner edge can coexist with a collision farther out on a
  concave face or its flat land. A virtual surface with a tabulated spacing alone supplies no
  evidence for a physical opening. Keep such trials out of the prescription.
- Use this form only for an internal air gap in a sequential path. Folded paths, noncircular masks
  and multiple masks in one gap require separate modeling. A same-index reference without a
  demonstrated clipping boundary can remain folded into the adjoining air space.

For a documented circular stop in the final air space, a separate flat air-to-air row works
when the entire plane clears the glass and both spacings are nonnegative. Split the existing
gap at the source position, use the printed opening radius as `sd` and leave the working iris
alone. For example, Canon EF-M 15–45 mm S20 to image is 0.20 mm to FS followed by 10.60 mm.
On a zoom, split the final gap at every station so that the stop keeps its own track, as flare stopper F does on the
Nikon 18–55mm f/3.5–5.6 G ED II. The system matrix includes this air transfer. The back focal distance still starts at the
rear lens vertex. Check that the glass, image position and surviving ray intercepts agree
through travel. Keep any camera-side plates and their physical gaps intact.

### Rim cuts (`rimCutDepthMm`)

A deeply curved surface whose rim bends into the air beside it carries glass past its vertex plane there: a concave
rear face reaches back, a concave front face reaches forward. `rimCutDepthMm` cuts that rim flat, square to the axis,
at the given depth from the vertex. The cap ends where its sag reaches the cut (the cut radius), and a land runs from
there out to `sd`.

```ts
{ label: "8", R: -40.995, sd: 17, rimCutDepthMm: 3.24 }, // Voigtländer Nokton 50mm f/1: on the printed stop plane, cut radius 15.97 mm
```

- **Tracing:** the land is opaque. A ray that meets the surface beyond the cut radius is clipped, as at a rim, and is
  drawn ending on the land; inside the cut radius nothing changes. `sd` stays the drawn rim, and the diagram draws
  the land out to it. A ray that crosses a stop plane the land sits on, above the cut radius, meets the cap behind
  the plane; the trace steps back to it, as OpticStudio does, and clips the ray on the land.
- **When:** the drawing must keep a cap clear of a plane beside it, usually the stop: the cap's rim would reach past
  the printed stop plane. Set the depth to the plane's closest distance from the vertex over every zoom station and
  focus state, rounded down to 0.01 mm. The land then keeps the iris in air
  (`__tests__/src/lens-data/irisInAir.test.ts`).
- **When the figure draws a land:** the source cross-section ends a concave cap short of its element's edge with a
  short stroke square to the axis. Measure the cap end as a share q of the edge radius on the figure, put the cut
  radius at q × `sd`, and set the depth to the cap's sag there, to 0.01 mm. Record with each measured q the figure's
  scale in native px per lens mm (from a vertex span) and the range of q that one native pixel at the cap end and at
  the edge gives, ±(1 + q) / (edge px). The cut is inferred, so it must clear every traced beam by its margin (below):
  where the beams reach past the figure's cap end less that margin, move the cut out until it clears them. Every lens
  leaves out a land shorter than 0.1 mm (`sd` minus the cut radius), and one whose q range reaches 1.
- **Inferred or sourced:** a depth the source does not state is inferred, and such a cut's radius must clear the
  furthest traced ray of the wide-open beams by the larger of 0.05 mm and 0.3 % of the radius, at every field, zoom and
  focus (`validateRimCutBeams` in `src/optics/prescription/validate/rimCutBeams.ts`, run by the catalog sweep and
  `npm run audit:surface`). The beams are traced through the lens with its inferred cuts removed and over that lens's
  field range, with zoom and focus stepped by 0.05 between stations and keyframes. The launch uses the source's finite
  object point where a keyframe has a conjugate, the modeled finite object point for uncertified rows of a finite-only
  lens, and a collimated beam for the other rows. Each beam is followed to the field where it vanishes. A lens
  with a field that launches any other way (a fisheye, a field past 89°) cannot carry an inferred cut. A depth the
  source states names it in `rimCutDepthSource`; that cut may cut into the beam, and `npm run audit:aperture` names such
  a limiter `<label> (rim cut)`.
- **Validation:** the depth is positive and smaller than the cap's sag at `sd`, and the cap stays at or beyond it out to
  `sd`; the vertex side is glass and the side the rim bends toward is air; not on the stop, an annular or diffractive
  surface, one with an `interaction`, or any surface of a folded (`opticalPath`) lens, where a ray beyond the cut would
  pass through the land. Edge thickness and cross-gap clearance are measured to the land, and rim slope at the cut
  radius. At every zoom station and focus keyframe, the land and the cap stay on their side of an adjacent stop plane,
  and the land clears the surface across its gap within `checks.gapSagFrac`.

### Rim extensions (`rimExtensionSd`)

When a patent figure draws a curved face shorter than the element's edge, followed by a vertical stroke, keep the
cap's clear semi-diameter in `sd` and set `rimExtensionSd` to the final **drawn semi-diameter in mm**. It is the total
height from the axis, not an amount to add. The cap ends at `sd`; a flat, opaque land continues vertically at the
cap's edge sag to `rimExtensionSd`, symmetrically above and below the axis. The opposite face and the usual connecting
edges complete the element outline.

```ts
{ label: "1", R: 50, d: 5, sd: 8, rimExtensionSd: 12, medium: 1 },
{ label: "2", R: -50, d: 40, sd: 12 },
// Face 1's curve ends at ±8 mm, with vertical lands out to ±12 mm at sag(8).
```

- **Relation to cuts:** both draw the same kind of land. A cut fixes its axial depth and derives the cap-end radius;
  an extension keeps the cap-end radius (`sd`) and derives its depth from the existing spherical or aspheric profile.
  Use one or the other on a face; different faces of an element may use different kinds of land.
- **Tracing:** `sd` and all optical surface parameters stay unchanged. Rays beyond `sd` remain clipped; the extension
  never opens the aperture, continues the optical curve, refracts rays, or changes field coverage. A clipped hit on
  the continued profile within the drawn rim is displayed on the land, using the same projection as a rim cut.
- **Authoring:** use the figure's curve endpoint for `sd` and its outer edge for `rimExtensionSd`, and record the
  figure and scale in the file's aperture notes. Do not increase `sd` just to fill out the drawing. The inferred-cut
  beam rule does not apply: an extension preserves the existing optical cap and adds material outside its aperture.
- **Validation:** `rimExtensionSd` must be finite and greater than `sd`. It belongs to an ordinary glass/air
  boundary, convex, concave, aspheric or flat; not the stop, a cemented interface, an annular or diffractive face,
  a face with an `interaction`, or a folded (`opticalPath`) lens. It is mutually exclusive with `rimCutDepthMm`.
  Edge thickness, drawn-height ratios and cross-gap clearance include the land; slope and conic-domain checks use
  the original cap. The land clears the neighboring face and stop at every zoom station and focus keyframe through
  the same clearance checks used for cuts. Diagram bounds include the taller rim.

## Stop and Aperture

### The stop

Exactly one surface is labelled `"STO"`. It is normally flat (`R: "flat"`) in an air gap (no `medium`).

**Stop radius.** Each lens has one authority for its stop radius: the first row of this table that applies
(`stopRadiusAuthority` in `canonical.ts`).

| Order | Authority | When | Where it is written |
| --- | --- | --- | --- |
| 1 | Authored | A folded system: one with `opticalPath`, or with a surface that reflects or blocks. | `sd` on the `STO` surface |
| 2 | Published schedule | A zoom whose source prints the stop diameter at each station. | `zoom.stations[i].stopSemiDiameter` on every station |
| 3 | Authored | A stop inside an element (`stopPlacement: "inside-element"`). | `sd` on the `STO` surface |
| 4 | Derived | Every other lens. The paraxial entrance-pupil diameter is F/N (OpticStudio's "Image Space F/#" aperture), so the radius is (F / 2N) times the paraxial marginal ray's height ratio at the stop, using row 0 of the current zoom position. F is the EFL, or a fisheye's projection focal length. | `aperture.nominalFNumber`, or `zoom.stations[i].nominalFNumber` |

- A stop whose radius is not authored leaves `sd` out; ingest refuses an `sd` there, because the engine would never
  read it. An authored stop requires one. A scheduled zoom's stop inside glass is therefore written without `sd`.
- **A prime never takes its radius from a published diameter:** an ordinary prime derives it from its design f-number,
  and a folded or inside-glass prime authors it. For an ordinary prime, a published stop diameter that agrees with the
  f-number is recorded in a comment. One that disagrees beyond rounding is a source-consistency question under the
  source-errata standard (`agent_docs/lens-patent-audit.md`), not settled by letting the diameter override the
  f-number.
- The entrance pupil comes from the design f-number for every lens; the stop radius above is what the paraxial
  geometry needs to give it. An authored or published radius (rows 1–3) and a fixed iris keep their physical size
  wide open, and the f-number it gives is what the Summary's image-space f/# reports.
- **Stopped down,** every lens follows the stop rule at the marked f-number, capped at its wide-open stop. Focus
  never changes the stop. The rule lives in `src/optics/state/apertureStop.ts` (`stopSemiDiameterForFNumber`).

**Stop position:**

- **The source specifies the stop:** use the exact surface or gap from the table.
- **The source does not (common in older patents):** estimate from the patent figure. Split the air gap at the
  inferred iris location: the preceding surface's `d` is the distance to the stop, and the stop's `d` the rest of the
  gap. Document the estimate in a comment ("STO position inferred from Fig. 1 iris placement").
- **A neighbouring cap reaches past the stop plane** inside the iris: the trace steps back to the cap, but no iris
  can close in glass, and `__tests__/src/lens-data/irisInAir.test.ts` refuses it. Move the stop plane into the air
  the source draws, or cut a rim the figure shows ([Rim cuts](#rim-cuts-rimcutdepthmm)); otherwise queue the lens
  under Iris in glass in `agent_docs/sd-audit-queue.md`.
- **The source puts the stop inside a glass element:** set `stopPlacement: "inside-element"` on `STO`, keep the stop
  flat, give it the containing element as its `medium` (the glass continues past the stop), give it its authored
  `sd` unless a published schedule decides the radius (row 2 above), and give the containing element
  `span: [front, rear]` over its real outer surfaces so the outline is drawn around the stop. Do not use the flag for
  an ordinary air stop.
- **Annular or obstructed stop:** use `innerSd` only when the stop itself has a real central hole. For a separate
  secondary obstruction, prefer a distinct `block` surface, so ray clipping and sampling can identify the obstruction
  on its own.

### Aperture (`aperture`)

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `nominalFNumber` | `number` | | The f-number the stop opens to: the source's design value, never the faster marketed number (that is `catalog.fNumber.marketing`). A prime or a constant-aperture zoom writes it here; a variable-aperture zoom writes one per station instead (`zoom.stations[i].nominalFNumber`). Exactly one of the two. |
| `fStops` | `number[]` | required | F-stop values for the quick-select buttons. |
| `maxFNumber` | `number` \| `[wide, tele]` | `16` | Largest f-number on the aperture slider: the smallest aperture. Write the pair on a zoom whose maker states a different one at each end ([Zoom apertures](#zoom-apertures)). Validation rejects any `fStops` entry above it (above the larger of a pair), so set it when the stops pass f/16. |
| `step` | `number` | `0.004` | Aperture slider step. |
| `blades` | `number` | | Number of aperture blades (reserved for polygonal bokeh). |
| `bladeRoundedness` | `number` | | Blade roundedness 0–1 (reserved; 0 straight polygon, 1 circular). |

Semi-diameters are physical clear radii: a ray beyond one is clipped, with no margin. When a station's stated beam
does not fit through a rim, the lens traces slower than its label there; `npm run audit:aperture` lists those stations
(`agent_docs/sd-audit-queue.md`, Section I). Do not enlarge a rim to pass the beam.

### Zoom apertures

A zoom's wide-open iris follows the zoom. Under the default `zoom.apertureModel: "from-nominal-fno"`, the stop rule
sizes the iris at every zoom position from the station's design f-number (the aperture's single value applies to every
station), so each station has a paraxial entrance pupil of F/N. Between stations the wide-open f-number is
interpolated linearly in zoom and the rule is evaluated at the zoom position itself, not interpolated from station
radii; focus keeps the current zoom radius. These radii are calculated, not read from the source.

- **`zoom.apertureModel: "fixed-iris"`** keeps the first station's radius, the rule's, at every station. Declare it only when the
  source states that the stop diameter does not change with zoom, or when the file's own stop model is one iris radius
  whose traced f-numbers are what the stations state. The station f-numbers then label the readout without sizing the
  iris, so they must be the ones that radius gives: a corpus sweep
  (`__tests__/src/lens-data/zoomApertureModel.test.ts`) fails when a station's traced radius differs from the fixed one
  by more than 3%, except for the files on its shrink-only list `FIXED_IRIS_OFF_STATED`.
- **A published schedule** (`zoom.stations[i].stopSemiDiameter` on every station) supplies the physical iris radii
  instead: positive and finite, the first being the baseline iris, intermediate radii interpolated, and focus keeping
  the current zoom iris. Do not combine a schedule with `apertureModel`.
- **A variable-aperture zoom** (e.g. f/4.5–5.6) states `nominalFNumber` on every station and none on `aperture`. The
  aperture slider clamps to the zoom-dependent wide-open f-number, so f/8 stays at f/8 while zooming, and quick-select
  buttons faster than the current wide-open value are hidden. A constant-aperture zoom keeps one value on `aperture`.
- **A smallest aperture that changes with zoom** (e.g. f/22 at wide and f/32 at tele) is `aperture.maxFNumber: [22, 32]`,
  the maker's two figures. List `fStops` up to the larger. Between the ends the limit is calculated, not published: it
  follows the wide-open f-number, because the iris closes to nearly one smallest opening, with the ratio of the two
  running evenly over the zoom slider from its wide to its tele value, and it never leaves the span of the two
  figures. The slider keeps its scale, so an f/32 request reads f/22 at wide and f/32 again at tele. Its end label,
  the quick-select buttons and the MTF comparison stops follow the limit at the current zoom. Two equal figures behave
  as a single value. An attached teleconverter scales each figure by its own zoom end's ratio. V1 export refuses the
  pair with
  `V1 cannot represent a smallest aperture that changes with zoom`, and the corpus conversion sweep skips the file.
- A stop inside drawn glass (`stopPlacement: "inside-element"`) keeps its authored radius at every station, unless the
  zoom publishes a schedule, which comes first ([Stop and Aperture](#stop-and-aperture)).

## States

A lens's states are its zoom stations, its focus settings and, optionally, an aberration-control setting. Variable
gaps hold a thickness for each authored state and interpolate piecewise-linearly between states.

### Zoom (`zoom`)

Present on a zoom lens only; a lens without it is a prime.

```ts
zoom: {
  stations: [
    { focalLengthMm: 24.726, nominalFNumber: 4.08, label: "Wide" },
    { focalLengthMm: 34.711, nominalFNumber: 5.115 },
    { focalLengthMm: 48.503, nominalFNumber: 6.337, label: "Tele" },
  ],
  step: 0.004,
},
```

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `stations` | `ZoomStationV2Input[]` | required | Two or more stations, monotonically increasing in `focalLengthMm`. |
| `apertureModel` | `"from-nominal-fno" \| "fixed-iris"` | `"from-nominal-fno"` | See [Zoom apertures](#zoom-apertures). |
| `step` | `number` | `0.004` | Zoom slider step. |

Each station:

| Field | Type | Description |
| --- | --- | --- |
| `focalLengthMm` | `number` | Required. The station's focal length in mm. |
| `nominalFNumber` | `number` | The design f-number at this station, on a variable-aperture zoom. On every station or on none. |
| `stopSemiDiameter` | `number` | Published physical stop semi-diameter in mm. On every station or on none. |
| `closeFocusM` | `number` | Object-to-image distance in metres at which this station's close or sole row focuses, overriding `focus.closeFocusM`. On every station or on none. |
| `farFocusM` | `number` | Object-to-image distance in metres at which this station's far row focuses, overriding `focus.range.farFocusM`. Requires `focus.range.kind` to be `"finite"`. On every station or on none. |
| `label` | `string` | Station label: on every station, or on the first and last alone. |
| `published` | `boolean` | Whether this station can contribute source-tabulated rows. Default `true`. See [Published Stations](#published-stations) for when row 0 is implied. |
| `publishedFocus` | `number[]` | Focus keyframe indices the source tabulates at this station. Default `[]`. See [Published Stations](#published-stations). |

- Stations are interpolation control points, not discrete stops. The zoom slider is continuous: between two stations
  the spacings are interpolated linearly, so the slider moves smoothly through every intermediate focal length. Station
  i of n sits at `zoomT = i/(n−1)`.
- **Reversing groups:** a group that moves forward and then back (`[2.0, 5.0, 3.0]` across three stations) is handled
  by the piecewise-linear interpolation. Include enough stations to bracket every reversal; standard zoom patents give
  3–5, which is enough.
- **Station `closeFocusM` and `farFocusM`** keep zoom-dependent conjugates where a source publishes different object
  distances at its zoom stations (for example states at about constant magnification). Distances between stations
  interpolate in the same zoom coordinate. Source-derived endpoints are identified as calculated in the analysis.
  Zoom changes and comparison mode keep the labelled distance (next item); these authored values take over only where a
  lens has no modeled distance, and they decide whether the close end of the slider stays put when the zoom changes.
- **Focus labels** (the focus readout and breathing) report where the lens state at the current slider position is
  paraxially in focus, as an object-to-image distance. Each authored row (station × focus state) reads its own distance.
  Between rows the label solves the interpolated gaps, so it follows the model rather than a rule for the distance: extra
  keyframes are needed to shape the travel, not to correct the readout. Between zoom stations it interpolates the inverse
  distances of the two bracketing stations. Row 0 reads infinity unless `focus.range` is present, in which case it reads
  the modeled far or fixed distance. A residual the source's rounding leaves in the infinity row is removed from the
  label there and fades out by the first near row. Patent-station buttons for source-certified conjugates show the
  source's own distance or the one solved from its magnification. Summary solves the current geometry directly on
  finite-only lenses and uses the focus label distance on lenses that reach infinity.
- **Station labels** are compiled into the runtime lens (`L.zoomLabels`). Nothing displays them today; the zoom
  slider shows the station focal lengths.
- **Computed by `buildLens`**, per station: the EFL (`zoomEFLs`), entrance-pupil semi-diameter (`zoomEPs`),
  vignetting-limited and trace-safe half-fields (`zoomHalfFields`, `zoomTracingHalfFields`), the wide-open f-number
  (`zoomFOPENs`) and the pupil geometry (`zoomEpZRelStops`, `zoomXpZRelLastSurfs`, `zoomXpSDs`).

### Focus (`focus`)

```ts
focus: {
  closeFocusM: 0.45,
  keyframes: [0, 0.72, 1],
  description: "Internal focus via G3, which moves toward the image.",
},
```

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `closeFocusM` | `number` | required | Object-to-image distance in metres where the close row (keyframe `1`) or sole fixed row is paraxially in focus. A maker's different minimum focus distance goes in `catalog.closeFocusM.marketing`. |
| `range` | `{ kind: "finite", farFocusM }` \| `{ kind: "fixed" }` | absent | Finite-only focus. Use `kind: "finite"` for travel from `farFocusM` to `closeFocusM` and `kind: "fixed"` for one distance, `closeFocusM`. Leave `range` out when the lens models infinity. |
| `keyframes` | `number[]` | `[0, 1]` for traveling focus | Normalized focus coordinates for the authored gap rows. At least two, beginning at `0`, ending at `1`, strictly increasing. At `0` the lens is at infinity unless `focus.range` is present. A finite range starts at the far end. Omit `keyframes` for fixed focus. |
| `step` | `number` | `0.004` | Focus slider step. |
| `description` | `string` | | The focus mechanism or fixed conjugate, shown in the UI, in plain words. For an infinity-only prescription, explain any missing close-focus data. |
| `conjugates` | `ConjugateV2Input[]` | | Source-certified finite conjugates; see below. |
| `published` | `number[]` | `[]` | On a prime, the focus keyframe indices the source tabulates. A zoom's stations carry theirs. See [Published Stations](#published-stations). |

- Focus distances are measured in metres from object to image in the authored trace direction. In an enlarger
  prescription traced easel-to-negative, the easel is the object plane and the negative is the image plane. Record
  the orientation in `focus.description`.
- Place a source distance `D` at the slider coordinate `t` that satisfies `1/D = (1 - t)/far + t/close`. For a
  60–30 cm range, a 40 cm keyframe goes at mid-travel. With infinity as the far end, this gives
  `t = closeFocusM / distanceM`. This only spaces the keyframes: between them the focus label reads the distance the
  interpolated gaps focus at.
  Gap thicknesses between keyframes are interpolated piecewise-linearly. Intermediate slider positions are modeled
  interpolations of the authored mechanical states.
- For a prime or zoom with three or more published focus states, add the keyframes and keep every published spacing
  row. This supports non-linear and reversing focus travel without changing the zoom or aberration-control axes.
- Fixed focus resolves to `focusT = 0` at every zoom position. See [Gaps](#gaps-gaps) for the singleton rows used by
  a fixed-focus zoom.
- For an infinity-only prescription, omit `range` and keep the gaps stationary with respect to focus.
  `closeFocusM: 1e15` is the conventional placeholder for an unmodeled finite endpoint. The viewer disables the
  focus slider when the gaps have no modeled focus travel. Its value reads “∞” and its right endpoint reads “Not modeled”.
- `focus.range` requires a rectilinear projection. Folded paths declared by `opticalPath` or a non-refracting surface
  interaction are refused, as is `perspectiveControl`.
  Teleconverter attachment refuses finite-only hosts. V1 export refuses these prescriptions with
  `V1 cannot represent a finite focus range`. The corpus conversion sweep skips them.

| Gaps that vary with focus | Focus type |
| --- | --- |
| 1 | Unit focus: the whole lens moves; only the back focus changes. |
| 2 | Inner focus: an internal group moves, so two gaps change. |
| 3+ | Floating focus: several groups move independently. |

### Gaps (`gaps`)

Each air gap that changes with focus or zoom is one entry, keyed by the label of the surface it follows. An authored
surface leaves `d` out, and `values[0][0]` supplies it. That thickness is at the first station and infinity focus
unless `focus.range` is present, when it is at the far or fixed state. See
[Rear Plates](#rear-plates) for the gap after a generated plate.

```ts
gaps: {
  "10": { label: "D10", values: [[5.49, 5.89]] }, // prime: one row, one thickness per focus keyframe
  "19A": { label: "BF", values: [[15.0, 20.53]] }, // "BF" is the conventional label of the last gap
},
```

```ts
gaps: {
  "5": { label: "D5", values: [[2.0, 2.0], [5.0, 5.0], [3.5, 3.5]] }, // zoom only: the same at every keyframe
  "10": { label: "D10", values: [[8.0, 6.5], [5.0, 3.2], [6.5, 5.0]] }, // zoom and focus
},
```

- `values` holds one row per zoom station (one row on a prime). With traveling focus, each row holds one thickness
  per `focus.keyframes` entry (two with the default keyframes).
- With fixed focus, a zoom gap row holds one thickness per station, for example `[[2.0], [5.0], [3.5]]`. A
  focus-varying gap is invalid. Ingest duplicates the singleton thickness internally for the engine's two-keyframe
  interpolation, and `toLensDataV2Input` writes it back as a singleton.
- Every thickness is finite and non-negative.
- `label` is the gap's display label.
- With traveling focus, a gap that changes only with zoom repeats its thickness at every keyframe. Document in the
  header which gaps move with zoom only and which with focus too.

### Finite conjugates (`focus.conjugates`)

A conjugate certifies one authored state for finite-distance MTF:

```ts
focus: {
  closeFocusM: 0.7,
  conjugates: [
    {
      zoomStation: 0,
      keyframe: 1,
      objectDistanceMm: 700,
      distanceReference: "image-plane",
      source: "Patent publication, example and tables identifying this finite configuration",
    },
    {
      zoomStation: 0,
      keyframe: 2,
      objectDistanceMm: 244.92,
      distanceReference: "first-surface",
      sourceMagnification: "0.50",
      source: "Patent publication, example and column printing magnification −0.50; distance solved from the prescription",
    },
  ],
},
```

- `zoomStation` indexes `zoom.stations` (0 on a prime). `keyframe` names the focus row and starts at 1 unless
  `focus.range` is present, in which case `0` can certify the far or fixed state. Each pair names a distinct authored
  state.
- `objectDistanceMm` is positive and axial, from the object plane to the current first vertex
  (`distanceReference: "first-surface"`) or to the fixed image plane (`"image-plane"`). `source` is non-empty and
  identifies the evidence for both the distance and the focus spacings.
- MTF never infers conjugates from `closeFocusM`, a production MFD or interpolated slider labels; undocumented
  intermediate states stay unavailable. Do not certify calculated focus travel as a published configuration.
- `distanceReference` is the one the source defines (a defining sentence, or an object row whose gap precedes surface 1
  in the surface table). Where the source prints a distance without defining its reference, declare it only when the
  audit below reports `consistent`, meaning the other reference fails or is impossible, and say in `source` that the
  conjugate audit identified the reference. On a re-solved near row the audit agrees with whichever reading the re-solve
  used, so make this test on the source's printed focus gaps, with the printed or the re-solved back focus. Other states
  in the same source table then take that reference. Leave the state undeclared when the source's stated reference and the audit disagree, unless the
  maintainer has ruled on that source; then declare the ruled reference and say in `source` what the table states and
  why it is not followed.
  Ruled so far: the Sony `d0` object rows of the FE 12-24mm F2.8 GM, FE 20-70mm F4 G, FE 70-200mm F2.8 GM II and
  FE PZ 16-35mm F4 G patents are object-to-image distances, because every state of each table focuses only that way.
- `sourceMagnification` is for a tabulated state whose source prints a magnification and no object distance. Give the
  printed magnitude as a string: a decimal exactly as printed, trailing zeros kept (`"0.50"`), or an image-to-object
  ratio of whole numbers (`"1/10"`, `"1:2"`; 等倍 is `"1:1"`, and a printed 1:2.5 is `"2:5"`). The distance is then solved from the prescription and is always
  `"first-surface"`: enter a provisional positive `objectDistanceMm`, run the audit below, and write its
  `Solved distance` to 0.01 mm. The solve takes the distance that focuses the state on its authored image plane when
  the magnification there rounds to the print, and otherwise the distance at the nearest magnification that does, so
  a print the prescription misses stays visible as defocus. A ratio or a whole number has no rounding interval.
  `source` quotes the printed magnification and says the distance is solved. The magnification must be the source's
  figure for that column or state; a marketed maximum magnification or `closeFocusM` never qualifies.
- A distance the source measures to a front filter or protective plate that the file does not model is not a
  first-surface distance. Model the plate or leave the state undeclared.
- In a scaled transcription the printed distance scales by the file's own stated factor; give the printed value and
  the factor in `source`. When the source omits the image spacing at its printed object distance, identify the
  calculated spacing in `source`.
- Every conjugate also counts as a published state (below).
- Every certified row is in paraxial focus at its stated distance, except on a lens kept at a deliberate best-focus
  plane ([Image-Plane Consistency](#image-plane-consistency)).
  The source's distance is never changed to fit the spacings.
- Run `npm run audit:finite-conjugates` to check declared distances and focus spacings using paraxial defocus
  wavefront error on the exit-pupil sphere referenced to the authored image plane, at the open physical stop.
  The limit is 25 quarter waves; the millimetre depth uses the cone from the exit-pupil rim to the authored plane
  and the image-medium index, with the marginal slope as the telecentric limit. Infinite or virtual images retain
  a numeric defocus diagnostic but cannot certify consistency. Fisheye axial checks retain the other MTF support prerequisites.
  See `agent_docs/architecture/optics-engine.md` § Simulated MTF for the measure and distance-reference verdicts.
  `--lens=<key>`, `--files=<comma-separated data files>`, `--json` and `--strict` support focused authoring checks.
  A `sourceMagnification` entry is consistent when its distance is inside the limit, is the solved distance as
  written to 0.01 mm, and has a magnification that rounds to the print.
  The audit is a screen, not proof: on a short or slow lens a wrong distance can stay inside the limit, so read the
  printed value, unit, example and close-focus column against the source as well.

### Published Stations

Authored stations are interpolation control points; not all of them come from the source. The published flags record
which ones the cited patent or publication tabulates, so the viewer's patent-positions mode steps through source
configurations only. "Published" means the source tabulates that configuration, not that its values are verbatim: a
station whose rounded source row was re-solved for paraxial consistency is still published.

- **Zoom stations:** `zoom.stations[i].published` (default `true`) allows the station to contribute published rows.
  With infinity focus, it also declares that the source tabulates row 0. Unless `focus.range` is present, at least
  one station must be published.
- **Focus keyframes:** `zoom.stations[i].publishedFocus` on a zoom, or `focus.published` on a prime, lists the keyframe
  indices the source tabulates, in strictly increasing order. The default is `[]`. Row 0 is implied at every
  published station unless `focus.range` is present. For finite-only focus, list `0` or declare a keyframe-0 conjugate
  when the source tabulates the far or fixed state. A fixed lens can only publish row 0 at each station. An eligible
  zoom station can have an empty focus list. Patent-positions mode skips stations with no published focus rows and
  keeps the continuous controls when the published grid is empty.
- A zoom with more than three stations writes `published` on its stations, `false` on each solved or sampled one,
  even when every station is a source row: dense station lists usually mix source rows with solved or sampled cam
  points, so the corpus test (`__tests__/src/lens-data/publishedStations.test.ts`) asks for an explicit answer. A
  zoom whose stations write no `published` flag has not answered, even when they write `publishedFocus`.
- Each listed keyframe above 0 moves at least one gap away from its row-0 value at that station. A station that
  publishes focus keyframes or carries a conjugate must be published.
- Do not publish a reconstructed close-focus endpoint, a production minimum-focus distance or a code-solved keyframe.
- A teleconverter has no stations. A composed host + converter keeps the host's; its focal lengths and f-numbers there
  are computed, not tabulated.

### Image-Plane Consistency

Every authored row (zoom station × focus keyframe) is in paraxial focus on the authored image plane at its own object
distance. That distance is infinity for keyframe 0 (the far end of `focus.range` on a finite-only lens), the source's
printed distance and reference for a published near row, and the target it was solved for on an app-derived row.
`scripts/audit-mtf.mjs --focus` checks the infinity row of every station; it skips folded and finite-only lenses. A
station is out of focus beyond `MTF_IMAGE_PLANE_DEPTHS` (10) depths of focus, 2λN² at the d line and that station's
open f-number. Once any station is out, every row of the lens is worked, so its rows stay consistent.

Look for a wrong value before re-solving. Read every row against the page, trace each element and group focal length,
total length and condition value the source prints, compare its sibling examples, and check where its
spherical-aberration curve starts. A digit that repairs all of them is a transcription error or a misprint, not
rounding.

| Cause | Action |
| --- | --- |
| Transcription error, or a misprint the source-errata standard isolates | Correct it ([Source errata](#source-errata-sourceerrata)) |
| Model artefact: a missing water medium, plate, or air the source omits | Fix the structure |
| Source rounding, or an inconsistency no single value isolates | Re-solve the rows; published rows stay published |
| Our own residual: solved cams, sampled stations, reconstructed close rows | Re-solve the rows |
| Deliberate best-focus plane: the source evaluates at it (its own aberration plots, a stated convention), or the real-ray axial best focus (the audit's `bestFocusShiftMm`) lies within 10 depths of the plane at every station. The second ground does not hold where a published near row then fails the conjugate audit | Keep it, and say so in the header |
| A residual no rounding-sized gap change explains (focus drifting across a zoom against a claimed fixed image plane) | Keep the printed values, add an `unresolved` erratum, and queue the lens in Section G of `agent_docs/sd-audit-queue.md` |

Re-solve air gaps only. Never change radii, glass, aspheres, plates or the image plane, and keep every gap above its
rim clearance at every row.

- **Infinity rows:** the back-focus gap, which is the air between the last lens surface and the image plane or the first
  rear plate. Solve it per row where it is a variable gap, and once on a prime. On a zoom whose back focus is one fixed
  value, move the source's focus mechanism per station instead (the gaps its near rows move, in their own proportions).
  Solve that one value, balanced over the stations, where the zoom models no focus travel, where another configuration's
  file shares its infinity gaps, or where it brings every station within 10 depths and moving the mechanism would take
  the focal lengths further from the printed ones. Where the back-focus solve, or a near row after it, would close a gap
  below rim clearance, move the focus mechanism at the infinity row as well.
- **Near rows:** move the focus mechanism at the row's object distance, after carrying the infinity row's back-focus
  change. A published row whose printed distance contradicts its own spacings keeps the carried change only, and
  gets an `unresolved` erratum.
- **Close focus:** `closeFocusM` follows the re-solved close row, and a maker's different figure stays in
  `catalog.closeFocusM.marketing`. Never certify a re-solved distance the source does not print.
- **Labels:**
  - An inline comment on each re-solved value names the printed value: `// printed 36.467; re-solved for paraxial focus`.
  - The header carries a one-line re-solve note with the before and after values.
  - `focus.description` and a conjugate's `source` say so where they quote the values.
  - The `*.audit.md` entry is dated and records the before and after values, the residual, the travel and the EFL
    change.
  - A re-solve claims no misprint, so it gets no `source.errata` entry. An `unresolved` entry whose only subject was
    the residual is removed.

### Aberration control (`aberrationControl`)

Declare this only for a lens with an independent optical control for spherical aberration or soft focus. Ordinary
floating focus groups stay in `gaps`.

```ts
aberrationControl: {
  label: "SA CONTROL", // slider label
  description: "Varies d_B0 for spherical-aberration control.",
  minLabel: "UNDER", // optional endpoint label
  centerLabel: "SHARP", // optional; enables signed travel
  maxLabel: "OVER", // optional endpoint label
  step: 0.001, // optional normalized slider step
  gaps: {
    "9": { label: "D(B0)", values: [1.8, 2.074, 6.962] }, // [minimum, center, maximum]
    "11": { label: "BF", values: [65.0, 64.427, 53.951] },
  },
},
```

- Without `centerLabel`, each range is a `[normal, maximum]` pair, the slider runs `0..1`, and the gap's thickness
  without the control (its surface's `d`, or its focus gap's first value) matches the first value. With `centerLabel`,
  every range is a `[minimum, center, maximum]` triple, the slider runs `-1..1`, and that thickness matches the center
  value, so the sharp center sits at the default control value `0`.
- For a zoom lens, supply one pair or triple per zoom station, in the same form throughout.
- The runtime thickness combines the current focus/zoom spacing with the control's delta from that base thickness, so
  the control layers on top of focus travel.
- The URL parameter is `aberration` (`0..1`, or `-1..1` for the centered form). It is single-lens state only;
  comparison mode leaves it out because each lens's control scale is mechanism-specific.

## Projection

Most lenses leave `projection` out: they are rectilinear, and `catalog.focalLengthMm.design` is expected to be close
to the computed Gaussian EFL. Add projection metadata for non-rectilinear lenses when the published focal length is the
imaging/projection constant used for f-number and image-circle descriptions. For unusual rectilinear ultrawides, it may
also declare the published coverage when the paraxial chief-ray estimate is known to undercount the design.

```ts
projection: { kind: "rectilinear", fullFieldDeg: 120, maxTraceFieldDeg: 60 },
```

```ts
projection: {
  kind: "fisheye-equidistant",
  focalLengthMm: 6.3,
  fullFieldDeg: 220,
  imageCircleMm: 23,
  maxTraceFieldDeg: 110,
},
```

- `kind: "rectilinear"` is the implicit default; leave it out for ordinary lenses. When declared, `fullFieldDeg` is the
  published full field and `maxTraceFieldDeg` the authoritative half-field. Rectilinear launch slopes stay `tan(θ)`,
  and per-ray tracing still clips rays that miss the physical surfaces. Both are single numbers, not zoom arrays;
  `maxTraceFieldDeg` is below 89° and at most half of `fullFieldDeg`.
- `kind: "fisheye-equidistant"` (r = f·θ) uses `focalLengthMm` for aperture sizing while keeping the separately
  computed Gaussian EFL for optical diagnostics. Distortion residuals are measured against the equidistant reference.
- `kind: "fisheye-equisolid"` (r = 2f·sin(θ/2)) is the common photographic fisheye projection (Sigma 15mm, Nikkor AF
  8mm, Olympus 8mm). It behaves like `fisheye-equidistant` for aperture and EFL handling but evaluates distortion
  residuals against the equal-area reference.
- Zoom fisheyes may give `focalLengthMm`, `fullFieldDeg`, `imageCircleMm` and `maxTraceFieldDeg` as lists, interpolated
  evenly across the zoom range as the stations are.
- `fullFieldDeg` and `imageCircleMm` describe the published circular fisheye projection.
- `maxTraceFieldDeg` sets a fisheye's authoritative half-field. The validator accepts values up to (not including) 180°;
  chief rays past 89° (`MAX_FIELD_LAUNCH_DEG`) launch through the bounding-sphere arm. The diagram's off-axis rays use
  a separate, bisected tracing half-field, so bundle rays land on the image plane whatever the declared coverage.

## Folded Paths

Use `opticalPath` only when the sequential model is insufficient: first-surface mirrors, second-surface mirrors,
repeated surface hits, annular mirrors, central obstructions, automatically resolved folded paths, or an image plane
that is not the ordinary right-hand `IMG` plane. A lens without `opticalPath` is an ordinary sequential refractive
system; ordinary refractive lenses do not add `opticalPath`, `interaction` or `innerSd`.

When `opticalPath` is present, provide either a non-empty `surfaceOrder` or `mode: "auto"`. Do not set only
`imagePlane` on an otherwise ordinary lens: that opts into the generalized tracer without telling it which surfaces to
visit.

```ts
opticalPath: {
  mode: "auto", // optional: "sequential" (default) or "auto"
  surfaceOrder: ["STO", "MG1", "MG2", "MG1"], // optional explicit hit order; labels may repeat
  imagePlane: {
    z: 35, // a point on the plane, in lens-data millimetres
    y: 25, // optional; 0 when left out
    normal: { z: 0, y: 1 }, // optional; { z: 1, y: 0 } when left out
    label: "IMG", // optional; "IMG" when left out
  },
  maxInteractions: 8, // optional safety cap; surfaces.length + 1 when left out
},
```

A folded system's stop keeps its authored radius ([Stop and Aperture](#stop-and-aperture)), so its `STO` carries
`sd`. Its EFL, entrance pupil and default half-field are not traced: they come from `catalog.focalLengthMm.design`,
else `catalog.focalLengthMm.marketing`, else the system's axial extent (`lensConstants.ts`). Write a `design` focal
length the prescription gives, so that the f-number the entrance pupil implies is the one `aperture` states.

Folded lenses support infinity-capable [focus keyframes](#focus-focus) and variable [gaps](#gaps-gaps).
Validation rejects `zoom.stations` on lenses with `opticalPath` or a reflecting or blocking surface. An explicit
`opticalPath.imagePlane` stays in fixed lens-data coordinates as the gaps change.

Declare the source's field with a rectilinear [`projection`](#projection) on a folded lens. Without one the half-field
is traced: on a centrally obstructed stop it ends where the annulus rays clip, which estimated clear radii usually
place past the format corner, so the diagram's off-axis rays would land outside the frame. Where the source prints no
field angle, use the maker's published angle, else the format diagonal at the design focal length, and say which in a
comment.

### Path modes

- `mode: "sequential"` keeps the sequential behavior unless `surfaceOrder` is present. With a `surfaceOrder`, the
  generalized tracer follows that label list exactly and then intersects the image plane. This is the safest choice for
  Mangin mirrors and other designs whose physical surface order is not the optical hit order.
- `mode: "auto"` lets the tracer choose the nearest valid surface at each step. It skips passive same-index refracting
  surfaces, respects side-specific reflection and blocking, avoids immediate self-hits, stops at the image plane when it
  is the next intersection, and stops at `maxInteractions` if a path does not end.
- `surfaceOrder` entries are surface labels, not indices; each must exist, and a label repeats when a ray re-enters or
  leaves through the same physical surface.
- `maxInteractions` should be high enough for the expected path plus the image plane, but not so high that an invalid
  folded system loops for many interactions. With an explicit `surfaceOrder` the validator requires at least the
  number of listed hits, plus one for the image plane when `imagePlane` is declared.

### Image plane

`opticalPath.imagePlane` is a point plus a meridional normal:

- Default: `{ z: <total track>, y: 0, normal: { z: 1, y: 0 }, label: "IMG" }`, the ordinary vertical right-hand plane.
- Front-focus mirror: set `z` in front of the mirror, usually near or before the stop.
- Side-focus Newtonian: a horizontal plane such as `normal: { z: 0, y: 1 }` with `y` above or below the axis.
- `buildLens()` normalizes the normal. `{ z: 1, y: 0 }` is a vertical plane of constant z; `{ z: 0, y: 1 }` a
  horizontal side plane of constant y.
- The validator probes reachability with a conservative folded-path ray only for a declared plane on a path that is
  not `mode: "auto"` and whose `surfaceOrder` names no surface twice. Every Mangin path repeats a label, so no probe
  runs there: check by tracing that the plane you declare is where the rays end.

Diagram layout, ray termination, off-axis folded pupil/chief-ray geometry and mirror-safe spherical aberration use this
plane. Analysis tabs that still assume a sequential right-hand image plane stay guarded in the UI rather than show
misleading results.

### Surface interactions (`interaction`)

Surfaces refract by default. Add `interaction` only when a surface does something other than ordinary refraction, has
side-specific behavior, or is a tilted meridional plane.

```ts
{
  label: "SEC",
  R: "flat",
  d: 0.5,
  sd: 10,
  medium: 2,
  interaction: {
    type: "reflect", // "refract" | "reflect" | "block"
    incidentSide: "rear", // optional: "front" | "rear" | "both" (default)
    inactiveSide: "block", // optional: "ignore" | "block"; reference mirrors block
    mirrorKind: "first-surface", // optional: "first-surface" | "second-surface"
    normal: { z: 1, y: 1 }, // optional tilted meridional plane normal
  },
}
```

- `type: "refract"` applies Snell refraction. It also serves a passive backing plane that needs the same tilted
  geometry as its mirror face.
- `type: "reflect"` reflects about the solved surface normal. Use `mirrorKind: "first-surface"` for front-coated
  mirrors and `"second-surface"` for substrate-backed reflective surfaces. `"second-surface"` also draws a dashed,
  labelled silvered-surface accent so the coating shows apart from the glass; it is display-only. On annular mirrors the
  accent is split into the upper and lower material bands and leaves the clear center unmarked.
- `type: "block"` clips rays within the surface's active aperture: central obstructions, baffles and synthetic
  regression fixtures.
- `incidentSide` limits which side is active, relative to the solved surface normal, not the list position. A ray that
  hits a reflecting surface from its inactive side is blocked by default inside the active disk or annulus; reference
  mirror fixtures declare `inactiveSide: "block"` explicitly so back-side opacity is clear in the data. Refracting and
  blocking surfaces ignore inactive-side hits unless `inactiveSide: "block"` is written.
- `normal` turns the surface into a tilted meridional plane for tracing and drawing: use it for flat fold mirrors.
  Curved mirrors normally leave it out, so sag and local normal come from `R` and `asphere`. A tilted flat mirror's
  backing plane repeats the reflective face's normal.

Choosing `incidentSide`:

- For a beam travelling left to right into a concave primary whose sag-derived normal faces the object side, start
  with `incidentSide: "front"`, the usual first-surface primary.
- For a beam returning right to left toward a diagonal flat after the primary reflection, use `incidentSide: "rear"`
  and `inactiveSide: "block"` on the diagonal, so the incoming beam is obstructed inside the secondary aperture and the
  returning beam reflects from the active side.
- For a Mangin or other second-surface mirror, set `incidentSide` on the coating side reached after the ray enters the
  substrate. Keep the refractive front surface ordinary, and repeat its label in `surfaceOrder` for the exit path.
- When the diagram looks right but every ray is blocked or ignored, flip only `incidentSide` first. If the design then
  works, leave the surface normal alone unless it is a flat fold plane whose drawn tilt is wrong.

### Annular apertures and obstructions

Any surface may declare `innerSd` for an annular active aperture:

```ts
{ label: "M1", R: -200, d: 0, sd: 30, innerSd: 8, medium: 1, interaction: { type: "reflect" } },
```

- The active radial band is `[innerSd, sd]`. Rays below `innerSd` pass through the central hole without interacting
  with the surface, including from an inactive mirror side that would otherwise block. Rays above `sd` clip.
- Validation and render diagnostics use the same radial-material reading: a solid surface occupies `[0, sd]`, an
  annular one `[innerSd, sd]`, and cross-gap sag checks compare only the shared occupied band. A rear corrector inside
  a primary's clear center therefore does not fail or trim against the surrounding mirror shell when their bands do
  not overlap.
- A solid central obstruction leaves `innerSd` out and is a `block` surface:
  `{ label: "OBS", R: "flat", d: 10, sd: 6, interaction: { type: "block" } }`.
- An annular blocker combines `innerSd` with `type: "block"`: only the ring clips, and the hole passes.
- On-axis and off-axis ray sampling is obstruction-aware for folded systems: the sampler scans the usable pupil bands
  and avoids the blocked center, so mirror fixtures do not hand-tune `rays.rayFractions` around a secondary
  obstruction.
- If a tilted or paired backing surface belongs to the same annular mirror element, keep `innerSd` the same on the
  reflective face and its backing plane; the validator refuses mismatched paired annular faces.

### Mirror elements, nesting and shared blanks

- **Mirror element:** a first-surface mirror can use one reflective face with a passive backing surface for its drawn
  thickness. The reflective face opens into the mirror element (`medium: <id>`); the backing surface normally opens
  into air. A tilted flat fold mirror puts the same `interaction.normal` on both faces so the element is drawn tilted.
- **Annular mirror:** add `innerSd` to the active surface; for an element with a central hole, add it to both faces if
  both should draw as annular, and the element path uses even-odd fill.
- **Blocker:** `interaction: { type: "block" }` with no `medium`. Give it a medium only if the blocker is drawn as a
  physical element with a front and back surface.
- **Nested correctors:** an element `span` normally contains no surface but an embedded `STO`. Mirror lenses get two
  narrow exceptions, both only when `opticalPath` is present (`isAllowedFoldedSpanInternalSurface` in
  `validate/aperture.ts`):
  - a span whose endpoints have matching `innerSd` and at least one reflective endpoint may contain non-stop surfaces
    that fit wholly inside that central opening. Use it only where a corrector group physically occupies the empty
    center of an annular mirror;
  - in a lens with a reflective surface, a span may contain an annular surface whose `innerSd`–`sd` band shares no
    radius with either endpoint's material band (from its `innerSd`, or 0, to its `sd`): the radially split blank of
    the next bullet.
- **Shared blanks:** some reflex patents use one physical blank in two radial roles, a silvered annular shell and a
  clear central plug. Model them as complementary drawn elements, not by stretching a small corrector across the full
  primary diameter:
  - the annular mirror element keeps the reflective surface, `innerSd` and the full outer `sd`;
  - the plug gets its own element and unique surface labels at the same axial stations and curvatures, with
    `sd ≤ innerSd` and no reflective interaction; give the plug `sd` equal to the shell's `innerSd` so the zones tile
    each face, since a gap between them is a ring where rays cross no surface;
  - both carry the same `nd`, `vd` and glass identification when they are the same blank;
  - `catalog.elementCount` reports the physical count; document the split in the header and the analysis;
  - do not use `stopPlacement: "inside-element"` to hide these correctors: it is only for a stop inside glass.

  A reverse crossing takes its entered medium from the last earlier surface whose radial band overlaps the crossed
  surface, so the plug's glass does not leak into the annular path.

### Authoring patterns

First-surface concave primary with an image plane in front:

```ts
surfaces: [
  { label: "STO", R: "flat", d: 100, sd: 25 },
  {
    label: "M1",
    R: -200,
    d: 0,
    sd: 25,
    medium: 1,
    interaction: { type: "reflect", incidentSide: "front", inactiveSide: "block", mirrorKind: "first-surface" },
  },
],
opticalPath: { surfaceOrder: ["STO", "M1"], imagePlane: { z: 0, label: "IMG" } },
```

Second-surface Mangin path through a glass front surface, a reflective rear surface, then back out the front: see the
folded example in [Examples](#examples).

Newtonian-style automatic folded path with a diagonal secondary and a side image plane:

```ts
opticalPath: {
  mode: "auto",
  imagePlane: { z: 35, y: 25, normal: { z: 0, y: 1 }, label: "IMG" },
  maxInteractions: 8,
},
surfaces: [
  { label: "STO", R: "flat", d: 35, sd: 30 },
  {
    label: "SEC",
    R: "flat",
    d: 0.5,
    sd: 10,
    medium: 2,
    interaction: {
      type: "reflect",
      incidentSide: "rear",
      inactiveSide: "block",
      mirrorKind: "first-surface",
      normal: { z: 1, y: 1 },
    },
  },
  { label: "SECB", R: "flat", d: 64.5, sd: 10, interaction: { type: "refract", normal: { z: 1, y: 1 } } },
  {
    label: "M1",
    R: -200,
    d: 2,
    sd: 30,
    medium: 1,
    interaction: { type: "reflect", incidentSide: "front", inactiveSide: "block", mirrorKind: "first-surface" },
  },
  { label: "M1B", R: "flat", d: 0, sd: 30 },
],
```

The backing plane (`SECB`) is optically passive but carries the same `normal` as the reflective face, so the element
draws as a tilted flat mirror rather than a vertical plate.

### Reference fixtures

Mirror and telescope regression fixtures live in `src/lens-data/reference/`, normally hidden with `visible: false`:

- `ReferenceSphericalPrimaryMirror.data.ts`: first-surface mirror and front image plane.
- `ReferenceAnnularObscuredMirror.data.ts`: annular primary and obstruction-aware sampling.
- `ReferenceManginSecondSurfaceMirror.data.ts`: repeated front-surface hit around a second-surface mirror.
- `ReferenceNewtonianSideFocus.data.ts`: auto path selection, tilted secondary and side image plane.
- `ReferenceCassegrainBackFocus.data.ts`: obstruction and folded back-focus behavior.
- `ReferenceGregorianSecondary.data.ts`: Gregorian-style secondary and declared back focus.
- `ReferenceMaksutovCassegrainMeniscus.data.ts`: refractive meniscus and folded mirror path.
- `ReferenceAnnularRingBlocker.data.ts`: an annular blocker that clips the ring and passes the center.

Use them as authoring examples and regression anchors, not as public catalog entries. For a compact audit of their
metadata, read `agent_docs/generated/mirror-fixtures.generated.md`, or preview a branch's version with
`npm run generate:mirror-reports` and `npm run reports:diff`.

## Perspective Control

Declare `perspectiveControl` only for a lens with a real perspective-control mechanism. The UI then shows the
supported signed SHIFT and/or TILT sliders and stores them in the URL as `shift` and `tilt`. The camera frame, camera
axis and sensor/`IMG` plane stay fixed; the whole intrinsic lens stack moves relative to that frame, and active diagram
rays are retraced through the moved stop and lens to the fixed sensor.

```ts
perspectiveControl: {
  shiftRangeMm: [-11.5, 11.5], // [min, max] lens shift in mm; includes 0
  tiltRangeDeg: [-8.5, 8.5], // [min, max] lens tilt in degrees; includes 0
  shiftStepMm: 0.1, // optional; 0.1 mm when left out
  tiltStepDeg: 0.1, // optional; 0.1° when left out
  tiltPivot: {
    // required whenever tiltRangeDeg has non-zero travel
    frame: "camera",
    basis: "rear-vertex-fallback",
    zOffsetFromImagePlaneMm: -56.5,
  },
},
```

- Both ranges are finite ordered `[min, max]` tuples that include `0`. Use `[0, 0]` to disable an axis on a shift-only
  or tilt-only lens; at least one axis has non-zero travel. Comment the official movement limits in the file.
- `catalog.imageFormat` is required with `perspectiveControl`: movement-aware sensor sampling needs the sensor size.
- Not with `opticalPath` (folded or generalized paths) or with `rearPlates`.

### Frames and pivot

The **camera frame** owns the sensor and its `u`/`v` axes. For the ordinary axial sensor, `u` is camera-right and `v`
is down in the meridional diagram. The **intrinsic lens frame** owns the prescription surfaces, stop, first-order
pupils, cardinal elements and other lens-axis quantities. Shift and tilt form one rigid transform between the frames;
they tilt neither the sensor nor the whole diagram.

For a tilt-enabled lens, `tiltPivot` defines the rotation reference in the camera frame. Tilt is a meridional rotation
about camera `X`; `zOffsetFromImagePlaneMm` is a finite negative millimetre offset from the fixed sensor/image plane,
negative toward the object. Author it from the canonical reference state (`focusT = 0`, `zoomT = 0`,
`aberrationT = 0`); it stays camera-fixed at other focus and zoom positions and does not follow the current rear
vertex.

- `basis: "mechanical-axis"` only when a reliable source publishes enough to locate the physical axis.
- `basis: "patent-principal-point-guidance"` when a patent directs the rotation center to an optical principal point or
  nearby region but does not dimension or verify the production hinge. Store the canonical reference-state principal
  point explicitly and cite the patent paragraph or figure next to the data. This is stronger than a geometry fallback
  but is not a measured mechanical axis.
- `basis: "rear-vertex-fallback"` when the canonical reference-state rear vertex supplies the offset because the actual
  mechanism axis is unpublished. A fallback is a deterministic visualization and tracing reference, not a claim about
  the hinge; say so in the source comment.
- A tilt-enabled lens declares a pivot; a shift-only lens leaves it out.

### Field and analysis meaning

Movement-aware analysis uses two field domains:

- **Scene-locked** holds a camera-space scene direction fixed while the lens moves. Distortion uses it and separates
  composition displacement (posed ideal minus zero-pose ideal), optical residual (traced intercept minus posed ideal)
  and their total on the fixed sensor.
- **Sensor-locked** holds a requested physical sensor point fixed and solves the scene direction whose exact chief ray
  passes through the moved stop and reaches it. Blur/bokeh, best focus, field curvature/astigmatism/coma, chromatic
  field behavior, vignetting and apparent-pupil measurements use it.

EFL, cardinal elements, Petzval, focus breathing, classical lens-axis spherical aberration and classical longitudinal
chromatic aberration stay intrinsic lens-frame properties and are labelled so. Sensor-relative results use the fixed
sensor basis and normal. Intrinsic pupil positions and sizes stay lens-frame values; field-dependent apparent pupils
are solved from the moved chief and pupil bundles. Unsupported traces, field points or metrics report unavailable,
clipped or missed rather than substitute centered-lens results.

### Movements modelled

The data represents vertical lens translation (`shift-Y`) and meridional tilt about camera `X` (`tilt-X`) only: no
mechanism rotation, swing, horizontal or independent XY movements, separately rotated shift and tilt axes, or complete
mechanical linkage.

Official-source references used by existing lens records:

- Nikon PC-NIKKOR 35mm f/2.8: shift ±11 mm, no production tilt, from Nikon Imaging's official PC-NIKKOR history:
  <https://imaging.nikon.com/imaging/information/story/0017/>
- Nikon PC NIKKOR 19mm f/4E ED: shift ±12 mm, tilt ±7.5°, from Nikon Imaging's official product page:
  <https://imaging.nikon.com/imaging/lineup/lens/f-mount/specialpurpose/pc_pce/pc_19mmf_4e_ed/>
- Nikon PC-E NIKKOR 24mm f/3.5D ED: shift ±11.5 mm, tilt ±8.5°, from Nikon USA's launch release:
  <https://www.nikonusa.com/press-room/nikons-new-wide-angle-pc-e-ni>
- Nikon PC-E Micro-NIKKOR 45mm f/2.8D ED: shift ±11.5 mm, tilt ±8.5°, from Nikon Imaging's official product page:
  <https://imaging.nikon.com/imaging/lineup/lens/f-mount/specialpurpose/pc_pce/pce_45mmf_28ed/index.html>

## Rear Plates

Use `rearPlates` when the source prescription lists camera-side plane-parallel plates between the last lens surface
and the image plane: sensor cover glass and IR-cut or low-pass stacks. Copy the source values as printed:

```ts
surfaces: [
  // …
  { label: "26", R: 107.45414, d: 13.858, sd: 17.5 }, // physical gap to the first plate
],
rearPlates: [
  {
    label: "FL",
    thicknessMm: 1.6,
    nd: 1.5168,
    vd: 64.1,
    glass: "J-BK7A",
    gapAfterMm: 0.1, // last plate: distance to the image plane
    source: "WO 2019/049372 A1, Example 1 Table 1 surfaces 27–28",
  },
],
```

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `thicknessMm` | `number` | ✓ | Physical plate thickness (> 0). |
| `nd` | `number` | ✓ | Plate index (> 1) at the `indexReference` line. |
| `vd` | `number` | ✓ | Abbe number, so the plate never traces as dispersion-free. |
| `gapAfterMm` | `number` | ✓ | Physical air after the plate (≥ 0). The last plate gives the distance to the image plane at the first zoom station and focus row 0. |
| `glass` | `string` | | Catalog glass label, resolved like an element's `glass`. Leave it out when no catalog glass matches; the plate then uses the Abbe-number estimate. |
| `indexReference`, `nC`, `nF`, `ng`, `dPgF` | | | As on an element. `indexReference` defaults to `"d"`. |
| `label` | `string` | | Source designation (`"CG"`, `"FL"`, `"GB"`, `"LPF"`). |
| `sd` | `number` | | Published clear semi-diameter. Left out, the generated rim never clips rays. |
| `source` | `string` | | Source citation (publication, example, surface numbers). |
| `identity` | object | | What the plate physically is; see [below](#rear-plate-identity). Write it on every new plate. |

- The last lens surface's `d` (or its scheduled gap) is the physical gap to the first plate. If the gap from the final
  plate to the image varies with focus or zoom, put its schedule in `gaps` under that plate's rear-face label
  (`RP1b` for a single plate). Set the plate's `gapAfterMm` to the first thickness in the schedule. This preserves
  the physical spacing on both sides of the plate.
- `buildLens()` appends two flat surfaces per plate (reserved labels `RP<n>a` / `RP<n>b`) and one generated element.
  Tracing, pupils, field limits, aberration and chromatic analyses and the image-plane position all include the plate;
  the diagram, element numbering, inspector, Abbe diagram and element counts do not show it.
- Paraxially a plate equals the old fold (gap before + t/n + gap after). Replacing a fold with `rearPlates` moves the
  drawn image plane back by t(1 − 1/n) and leaves EFL and paraxial defocus unchanged; check both when migrating.
- BFD in the Summary tab and the cardinal overlay is measured from the last lens vertex, so it includes the plates.
- Not with `opticalPath`, non-refracting surfaces or `perspectiveControl`: keep the air-equivalent fold for those
  lenses. A plate ahead of the last lens surface cannot use `rearPlates`, and a drop-in filter in the lens's own holder
  is a drawn element wherever it sits ([Scope: What to Include](#scope-what-to-include)).
- Do not invent a camera stack: `rearPlates` holds only plates the source lists. The app can put a camera's glass behind
  a lens without the file listing it; see [Sensor Stack](#sensor-stack).

### Rear-plate identity

`identity` records what a plate does and whose part it is. The two are separate facts: a housing window belongs to the
lens and a prism block to the camera, and neither is sensor glass. No trace reads it.

```ts
identity: {
  role: "coverGlass",
  owner: "camera",
  basis: "stated",
  evidence: "The patent provides a cover glass CG immediately ahead of the image surface.",
},
```

| Field | Values |
| --- | --- |
| `role` | Can be sensor glass: `coverGlass`; `lowPassFilter`; `infraredCutFilter`; `sensorStack` (one plate the source uses for cover glass and filters together); `opticalFilter` (a filter whose kind the source does not say). Never sensor glass: `protectiveWindow` (a housing or dust window); `prism` (the plane-parallel equivalent of a prism or beam splitter); `unresolved` (reviewed, and the source does not settle it). |
| `owner` | `camera`, `lens` or `unknown`. |
| `basis` | `stated` when the source's text or table names both; `inferred` when they are read from a drawing, a reference sign, a sibling patent or the camera the lens was made for. |
| `evidence` | One or two sentences in plain English that paraphrase or quote the source, with its paragraph number where that helps, and any conflict left open. The app shows it, so do not refer to files or to this repository. |

- Read the source's words first. Thickness, a table label and the distance from the image settle nothing by themselves:
  a 1 mm plate can be a lens filter, `FL` can be removable, and a plate 12 mm ahead of the image can still be the
  camera's.
- When the text leaves the function or the owner open and nothing else settles it, write `unresolved` or `unknown`.
  Do not guess.
- Each plate has its own identity. Three plates labelled together (`FL`) share one evidence sentence only when the
  source describes them together.

## Sensor Stack

`sensorStack` records how the source prescription relates to the glass ahead of a camera's sensor. The app then knows
what it may replace when a reader simulates another camera. It never changes the source prescription: without a choice
by the reader, every page and analysis shows the file as written.

```ts
rearPlates: [{ label: "FL", thicknessMm: 1.6, …, identity: { role: "opticalFilter", owner: "camera", … } }],
sensorStack: { source: "assembly", plates: 1 },
```

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `source` | see below | ✓ | What stands between the last lens surface and the image in the source prescription. |
| `plates` | `number` | with `"assembly"` | How many trailing `rearPlates` make up the complete assembly. Each needs `owner: "camera"` and a role that can be sensor glass. Plates ahead of them stay in every simulation. |
| `note` | `string` | without `"assembly"` | What the review rests on, in plain English. |
| `comparisonAir` | `true` | only with `"none"` | The final gap is verified air. The only permitted rear plates are lens-owned protective windows. A comparison adds glass behind them, leaving the windows in place. |
| `defaultMount` | mount id | | The mount a simulation starts from on a multi-mount lens. Left out, the reader is asked. |
| `profile` | profile | | A default for this lens on every mount; see below. |
| `byMount` | `{ [mountId]: profile }` | | A default for one mount, ahead of `profile` and of the shared default. |

| `source` | Use it when | Simulation |
| --- | --- | --- |
| `"assembly"` | The last `plates` rear plates are the source's whole sensor glass. | Replaces them as one unit. |
| `"air"` | The source lists no sensor glass and its last gap is physical air to the image, checked against its paraxial focus. | Puts the camera's glass into that air. |
| `"airEquivalent"` | The last gap counts glass as air (t/n), as an "in air" back focus or a hand-made fold does. | Puts the glass in at its true length and places the image plane where the source focuses. |
| `"unresolved"` | It was reviewed, and the plates or the gap cannot be read with confidence. | Refused, with the reason shown. |
| `"none"` | No digital sensor stands behind the design: a film-only mount, a film camera with a fixed lens, a camera tube. | No native camera simulation. Glass-only comparison requires `comparisonAir`. |

Every catalog lens needs a review, including hidden designs and lenses without a mount. Every rear plate in a lens or
converter needs an identity. The portable schema still accepts unreviewed drafts. The viewer explains a missing review
and keeps the source prescription.

A plain back focus is no evidence for `"air"` or `comparisonAir`. Check the transcribed surfaces, the source notes and
the paraxial focus at the authored zoom stations. Look for cover glass, filters and an air-converted back focus in the
source. A filter in the lens stays in the trace. Where a printed image plane differs from paraxial focus, establish
what it represents or keep the gap unresolved. For a mixed film/digital mount, describe the source gap independently
of the camera a reader might choose. A reviewed film-only source stays `"none"`, even with `comparisonAir`.
Film-era lenses and film-only mounts or formats start without sensor glass. A comparison requires an explicit
profile choice. A published film plane can be clear even when the prescription misses focus. Keep its printed
position and document the residual separately from the evidence for the air gap.

A `profile` or a `byMount` entry is one of three things:

- a string: the id of a shared profile in `src/utils/catalog/sensorStackProfiles.ts`, whose mounts must fit the lens;
- an object: a profile for this lens alone, `{ name, kind, layers, sources, assumptions? }`, with the layers in order
  from lens to image, each `{ role, thicknessMm, nd, vd, dPgF?, glass?, gapAfterMm, sd? }`. Give a fixed-lens camera with known
  sensor glass this form;
- `null`: no automatic default, although shared ones exist.

Most lenses need neither: the default comes from the mount (`SENSOR_STACK_MOUNT_DEFAULTS`). A lens with an
`"assembly"` keeps its own plates as its default, because the source designed for them. Never write a stack into a file to
bring a simulated curve closer to a maker's. How the choices are resolved and traced is in
[Sensor Stack Simulation](../../agent_docs/architecture/optics-engine.md#sensor-stack-simulation); adding a profile is
in [Adding a Sensor-Stack Profile](../../agent_docs/adding_a_sensor_stack_profile.md).

## Image Surface

Use `imageSurface` when the source prescription gives the image surface a radius: a curved sensor, a curved film gate,
or the focal sphere of a Schmidt camera. Left out, the image is flat. It carries the shape only; the vertex stays where
a flat image would be (the last gap or the last rear plate's `gapAfterMm`, or `opticalPath.imagePlane` on a folded
path), and its label stays the image plane's (`IMG`).

```ts
imageSurface: {
  R: -120, // the source's image-surface radius
  sd: 21.7, // covers the image circle
  source: "JP 2019-000000 A, Example 1 Table 1 image surface",
},
```

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `R` | `number` | ✓ | Signed vertex radius in mm, with the surface sign convention along the image-plane normal: the centre of curvature lies at vertex + R·n̂. On an ordinary lens n̂ is +z, so a sensor concave toward the lens (the Petzval-matching case) has `R < 0`. |
| `sd` | `number` | ✓ | Half-height in mm the surface is drawn and validated over. It must cover the image circle (a cylinder: half the frame side it curves along); analyses never clip at it. |
| `asphere` | object | | `K` and polynomial terms, with the same meaning and keys as a surface's `asphere`. |
| `cylindrical` | `true` | | A circular cylinder: a film gate, curved across one side of the frame and straight along the other. Needs `catalog.imageFormat`. Not with `asphere`. |
| `curvedAlong` | `"long"` \| `"short"` | | The frame side a cylinder curves along; `"long"` when left out, as film gates curve along the film. |
| `source` | `string` | | Source citation. |

- Rays land on the surface everywhere: the diagram, every analysis tab and the MTF. Image heights on a sphere or
  asphere are lateral heights, the distance of the landing point from the axis, as design software tabulates them. A
  cylinder unrolls flat, so its heights are distances along the unrolled film, as the print shows them. Field-curvature
  and focus shifts are measured along z from the surface at the chief ray's landing.
- On a cylinder the 1-D field results (field curvature, lateral colour, relative illumination, distortion and MTF
  against field) follow one frame direction, out to the frame's edge in that direction: the long edge by default, and
  the short edge or the corner in the viewer.
- Not with `perspectiveControl`. With `rearPlates`, the surface follows the last plate. On a folded path the trace ends
  on the surface and the diagram draws it. Folded sections use the same per-section path requirements as for a flat
  image surface, including a centred axial vertex and normal where the section requires an axial image plane.
- A source that gives only a flat image with a field-flattener, or only a Petzval radius, has no image surface: do not
  infer one.

## Annotations

Brackets drawn on the cross-section, by surface label.

```ts
groups: [
  { text: "FRONT (101)", fromSurface: "1", toSurface: "10" },
  { text: "REAR (102)", fromSurface: "12", toSurface: "19A" },
],
doublets: [
  { text: "Jb", fromSurface: "12", toSurface: "14" },
  { text: "Ja", fromSurface: "15", toSurface: "17" },
],
```

- `fromSurface` and `toSurface` are existing surface labels.
- `doublets` are drawn only.
- `groups` are drawn, and the group-movement analysis also reads them: authored groups are the moving groups it
  tracks (`inferLensMovementGroups` in `src/optics/analysis/summary/groupMovement.ts`), and only a lens without them falls back to
  contiguous element runs. Author them as the source's mechanical groups.

## Layout, Rays and Checks

`layout` frames the diagram; `rays` sets the ray fans the diagram draws and several analyses read; `checks` relaxes
validation. Every member has a schema default except `layout.yScFill`, which each lens sets.

### Schema defaults

Ingest applies these defaults when a file leaves out a field (`src/optics/prescription/defaults.ts`). Override one
only when the default does not serve the lens.

| Field | Default | Meaning |
| --- | --- | --- |
| `visible` | `true` | Catalog visibility. |
| `zoom.apertureModel` | `"from-nominal-fno"` | Zoom stop radius per station. |
| `zoom.step` | `0.004` | Zoom slider step. |
| `focus.range` | absent | Infinity at row 0. See [Focus](#focus-focus) for finite and fixed ranges. |
| `zoom.stations[i].farFocusM` | absent | With a finite range, use `focus.range.farFocusM`. |
| `focus.keyframes` | `[0, 1]` | Endpoints for traveling focus. Fixed focus authors a single row without `keyframes`. |
| `focus.step` | `0.004` | Focus slider step. |
| `zoom.stations[i].published`, `.publishedFocus`; `focus.published` | `true`, `[]`; `[]` | Every station contributes its infinity row unless `focus.range` is present. See [Published Stations](#published-stations). |
| `aperture.maxFNumber` | `16` | Largest f-number on the aperture slider; every `aperture.fStops` entry must be at or below it (the larger of a `[wide, tele]` pair). |
| `aperture.step` | `0.004` | Aperture slider step. |
| `layout.svgW` | `1080` | Diagram width (px). |
| `layout.svgH` | `490` | Diagram height (px). |
| `layout.scFill` | `0.55` | Horizontal fill fraction (0–1). |
| `layout.maxAspectRatio` | `1.6` | Largest vertical/horizontal scale ratio; keeps long lenses from being squashed. |
| `layout.lensShiftFrac` | `0.08` | Horizontal lens shift, as a fraction of the diagram width. |
| `rays.rayFractions` | `[-0.83, -0.5, -0.17, 0.17, 0.5, 0.83]` | On-axis ray fan heights. |
| `rays.rayLeadFrac` | `0.35` | Ray lead distance, as a fraction of the total track. |
| `rays.offAxisFieldFrac` | `0.6` | Off-axis field angle, as a fraction of the maximum half-field. |
| `rays.offAxisFractions` | `[-0.75, -0.375, 0, 0.375, 0.75]` | Off-axis ray fan heights. |
| `checks.gapSagFrac` | `0.9` | Largest cross-gap sag intrusion, as a fraction of the gap; > 0 and ≤ 1. Validation and rendering share it. |
| `checks.maxRimAngleDeg` | `≈ 64.2` | Largest rim-slope angle, spherical or aspherical; the default equals the old `sd/\|R\| = 0.9` threshold for a sphere. |
| `elements[].indexReference`, `rearPlates[].indexReference` | `"d"` | d-line coordinates. |
| `elements[].apd` | `false` | No anomalous partial dispersion claim. |

`layout.yScFill` (vertical fill fraction, 0–1) has no default.

## Validation Rules

A lens file goes through three gates, and `buildLens()` adds one guard of its own. A gate's message that names a field
names it at its V2 path (`surfaces[5].medium: unknown element 13`).

1. **Ingest** (`ingestLensV2` in `src/optics/prescription/ingestV2.ts`, shared rules in `ingestCommon.ts`) refuses a
   file whose shape it cannot read, or whose content the canonical prescription cannot hold, and reports every reason
   at once in a `PrescriptionIngestError`.
2. **The validator** (`validateCanonicalLens` in `src/optics/prescription/validate/index.ts`) checks the ingested
   prescription and translates its messages to the authored paths (`authoredMessages`, `validate/paths.ts`).
3. **Corpus sweeps** in `__tests__/` hold catalog-wide policies that are not per-file validation.

`buildLens()` throws on any refusal from the first two, listing them all. It also refuses a sequential rectilinear lens
whose traced Gaussian EFL, at the first zoom station and focus row 0, lies outside 0.8 to 1.25 times
`catalog.focalLengthMm.design` (its first value on a zoom; no check without one): `assertRectilinearFocalReference`
in `src/optics/first-order/lensConstants.ts`. A fisheye whose projection constant departs from the EFL declares
`projection` instead. The guard is the exception to V2 paths: it reads the canonical construction columns, so its message names
`focalLengthDesign`, which is `catalog.focalLengthMm.design` ([Reading V1 audits](#reading-v1-audits)).

### Ingest

Code: `src/optics/prescription/ingestV2.ts` unless noted. Each refusal has a synthetic case in
`__tests__/src/optics/prescription/ingestV2.test.ts`.

| Rule | Function |
| --- | --- |
| `schema` is 2; no field outside the V2 types, and none only the engine writes, except inside a record ingest copies whole (below); required fields present; records are objects and lists are lists, with no holes | `ingestLensV2`, `refuseUnknownFields` and `requireFields` (`ingestCommon.ts`) |
| An `asphere` is an object of known terms; `rearPlates` is a list of objects | `ingestCommon.ts` |
| Element ids are positive integers; a span is two surface labels, in order | `ingestElements` |
| A surface `medium` names an element or a media id; media have a non-empty unique `id`, a numeric `nd`, at most a `name` besides, are used, differ from air and from each other | `declareMedia`, `ingestSurfaces`, `finishMedia` |
| Surface labels are unique strings | `labelIndexOf` |
| `gaps` and `aberrationControl.gaps` are keyed by surface labels; entries have `values` (and `aberrationControl` has `gaps`). Variable `gaps` match the zoom station and focus keyframe counts, with one thickness per station for fixed focus | `ingestGaps`, `ingestAberrationControl` |
| A gap surface leaves `d` out, even when it would agree; every other surface writes `d` | `ingestSurfaces` |
| At least two zoom stations, each with `focalLengthMm`; `nominalFNumber`, `stopSemiDiameter`, `closeFocusM` and `farFocusM` each on every station or none; labels on all stations or the first and last | `ingestZoom` |
| `focus.range.kind` must be `"finite"` or `"fixed"`; `zoom.stations[i].farFocusM` requires `focus.range.kind "finite"`. Fixed focus omits `focus.keyframes`; otherwise `focus.keyframes`, if authored, is a list of at least two numbers | `ingestFocusRange`, `ingestLensV2` |
| `focus.published` only on a prime; published keyframes and conjugates name real states, including row 0 only when `focus.range` is present; see [Published Stations](#published-stations) for empty grids | `ingestPublishedStations`, `ingestConjugates` |
| The design f-number is on `aperture` or on the stations, not both and not neither | `ingestLensV2` |
| The stop carries `sd` exactly when its radius is authored | `ingestSurfaces`, with the authority from `stopRadiusAuthority` (`canonical.ts`) |

Ingest copies some records whole and refuses no member inside them: `catalog.opticalConfiguration`, `source.example`,
the `source.errata` and `source.omissions` entries, a surface's `diffractive` (and its `terms`) and `interaction` (and its `normal`), `projection`,
`perspectiveControl` (and its `tiltPivot`), `opticalPath` (and its `imagePlane` and `imagePlane.normal`), and the `groups`
and `doublets` entries. An unknown member in one of them is refused by the file's `satisfies LensDataV2Input` when it is
type-checked, not by ingest.

### Validator

Code: `src/optics/prescription/validate/`.

| Rule | Function |
| --- | --- |
| `key` matches `LENS_KEY_PATTERN`; required strings and numbers present and finite; `checks.gapSagFrac` in (0, 1]; `zoom.apertureModel` valid; station close-focus distances positive; design f-numbers positive, finite and consistent with the stations; `visible` and `catalog.acceptsTeleconverters` booleans; `catalog.imageCircleMm` positive | `validateTopLevel` (`schema.ts`) |
| `catalog.lensMounts` and `catalog.imageFormat` known canonical ids, no duplicate mount | `validateLensMounts`, `validateImageFormat` (`schema.ts`) |
| `catalog.opticalConfiguration` fields | `validateOpticalConfiguration` (`schema.ts`) |
| `projection` kind, fields and field-angle bounds | `validateProjection` (`schema.ts`) |
| `perspectiveControl` ranges, steps and pivot; `catalog.imageFormat` present; not with `opticalPath` | `validatePerspectiveControl` (`schema.ts`), `validateTopLevel` |
| `rearPlates` field bounds; not with folded paths or `perspectiveControl` | `validateRearPlates` (`schema.ts`) |
| `rearPlates[].identity` holds its four members with known values | `validateRearPlateIdentity` (`sensorStack.ts`) |
| `sensorStack` fields; `plates` counts trailing plates that are camera-owned sensor glass and leaves none out ahead of them; `note` present without `"assembly"`; mounts the lens lists; profiles registered for those mounts or complete inline; no profile where no simulation is possible | `validateSensorStackPolicy` (`sensorStack.ts`) |
| `imageSurface` fields; `R` finite and curved; single-valued out to `sd`; `sd` covers the image circle; clears the last lens surface or rear plate at every authored state of the last gap (a cylinder in its straight direction too); not with `perspectiveControl` | `validateImageSurface` (`imageSurface.ts`) |
| Labels unique and not reserved; `R`, `d`, `sd` present; `sd` positive; `innerSd` non-negative and below `sd`; `rimCutDepthMm` positive, and not on the stop, an annular or diffractive surface, one with an `interaction` or a folded lens; `rimCutDepthSource` a non-empty string beside a `rimCutDepthMm`; `interaction` enums and normals; `diffractive` only on refracting surfaces; `stopPlacement` only on `STO`; exactly one `STO` | `validateSurfaces` (`schema.ts`) |
| Element ids unique; `maxSdRatio` ≥ 1; `indexReference`, `apd` and `absorptionCoefficientPerMm` valid; no absorption on folded paths | `validateElements` (`schema.ts`) |
| Every surface medium names an element, and every element is some surface's medium; asphere terms finite and known | `validateReferences` (`references.ts`) |
| Patent metadata completeness, publication-number formatting, party-name rules and no inventor repeated as an assignee; `source.example` is `{ label, id }` with trimmed strings, `id` is what the label gives and `null` exactly for `"Sole example"`, it needs a patent number and does not repeat it; `source.issuer` is a trimmed, conventionally capitalized name and never stands beside a patent number; `source.literature` holds only its members, with `authors`, `title`, `year` and `locator`, person-name rules for `authors`, a whole `year` no later than the current one and an `https` `url`, and never stands beside patent metadata, `issuer`, `lensMounts`, `imageFormat` or a `marketing` focal length or f-number | `validatePatentMetadata`, `validatePatentExample` (`patent.ts`) |
| `source.errata` entries | `validateSourceErrata` (`references.ts`) |
| `source.omissions` kinds, bounded unique existing surface labels and trimmed, bounded notes; `source.sdSource` enum | Shared `sourceProvenanceIssues` (`src/types/sourceProvenanceSchema.ts`), called by `validateSourceProvenance` (`references.ts`) and the builder |
| Element spans: both ends, in order; internal surfaces only an embedded stop or the folded exceptions | `validateSpans` (`references.ts`) |
| `groups` and `doublets` name existing surfaces | `validateAnnotations` (`references.ts`) |
| Stations increasing; keyframes begin at 0, end at 1, strictly increasing; conjugates name distinct authored states | `validateStations` (`controls.ts`) |
| A pair in `aperture.maxFNumber` holds two positive finite f-numbers, stands only on a zoom, and is no faster at either end than the design f-number there | `validateMaxFstopRange` (`schema.ts`) |
| With `focus.range`, `focus.closeFocusM must be finite and positive`. For `kind: "finite"`, `focus.range.farFocusM must be finite and greater than focus.closeFocusM`. At each zoom station the effective far distance must be finite and greater than the effective close distance, including overrides | `validateFocusRange` (`schema.ts`) |
| With `kind: "finite"`, `finite focus endpoints must differ in at least one gap` at each zoom station | `validateControls` (`controls.ts`) |
| With `focus.range`, the solved object lies ahead of the front surface at every authored focus row of every zoom station. Modeled object-to-image distances decrease toward close focus, and the endpoints or sole fixed row agree with the authored distances within 5 % | `validateFiniteFocusRows` (`controls.ts`) |
| `focus.range` requires a rectilinear projection and rejects folded paths and perspective-control movement | `validateFocusRange` (`schema.ts`) |
| A zoom's authored `catalog.focalLengthMm.design` pair matches the first and last stations' `focalLengthMm` within 1% of each station value (absolute difference divided by station focal length) | `validateStations` (`controls.ts`) |
| Gap rows and thicknesses; aberration-control ranges and their base thickness | `validateControls` (`controls.ts`) |
| Published stations and keyframes, and their focus travel | `validatePublishedStations` (`controls.ts`) |
| An embedded stop is flat, opens into its containing element and needs `stopPlacement`; a glass-side stop needs the flag | `validateStop` (`aperture.ts`) |
| Paired annular faces share `innerSd` | `validatePairedInnerSdConsistency` (`aperture.ts`) |
| `opticalPath` mode, `surfaceOrder` labels, `imagePlane` fields and `maxInteractions` | `validateOpticalPath`, `validateImagePlane` (`folded.ts`) |
| A tilted flat mirror's backing plane repeats its normal; a declared image plane is reached by a probe ray, on a path that is not `"auto"` and names no surface twice | `validateTiltedMirrorBackingNormals`, `validateFoldedImagePlaneReachability` (`folded.ts`) |
| Diffractive kind, wavelength, order and terms | `validateDiffractivePhase` (`diffractive.ts`) |
| A rim cut is reached inside `sd`, bounds the glass out to `sd`, and cuts glass whose rim bends into air; edge thickness positive at the smaller clear aperture; front/rear clear-aperture ratio ≤ 3 (or `maxSdRatio`); rim slope ≤ `checks.maxRimAngleDeg`; `sd ≤ 0.98 × \|R\| / √(1+K)` for `K > 0`; cross-gap sag ≤ `checks.gapSagFrac` × gap over the shared radial band, at every zoom station; edge, slope and cross-gap sag read a rim cut's land; a land stays behind an adjacent stop plane and clears the gap across it at every zoom × focus state | `validateGeometry`, `validateRimCuts`, `validateRimCutClearances` (`geometry.ts`) |
| An inferred rim cut clears every traced ray of the wide-open beams by the larger of 0.05 mm and 0.3 % of its radius at every field, zoom and focus, traced without the inferred cuts; a field it cannot launch refuses the cuts (on a built lens, outside `validateLensData`) | `validateRimCutBeams` (`rimCutBeams.ts`) |
| A rim extension has a finite outer semi-diameter greater than `sd`, on an ordinary glass/air boundary without a rim cut; its land preserves positive element thickness and clears the neighboring face and stop at every zoom station and focus keyframe | `validateSurfaces` (`schema.ts`), `validateGeometry` (`geometry.ts`) |

A patent declaration (a number or named parties) requires a non-empty, trimmed publication number and both party
arrays. Empty arrays retain their source meaning above. A year alone or empty party lists without a patent number
can describe a non-patent source and do not require patent metadata. These rules run through canonical validation
for V2 files.

### Corpus sweeps

Separate from validation, these run over every catalog file in `npm run test`:

- cross-lens author spelling/name order and assignee spelling, reference fixtures without patent metadata, converter
  publication-number formatting, and the design f-number against `catalog.fNumber.design`
  (`__tests__/src/lens-data/patentMetadata.test.ts`);
- `source.example` on every patent-backed lens and converter outside the queued list, converter examples through the
  validator's rule, a subtitle that names an example agreeing with it, and no `**Embodiment analyzed:**`-style row in
  the analysis of a lens that has one (`patentMetadata.test.ts`);
- the fixed-iris rule (`__tests__/src/lens-data/zoomApertureModel.test.ts`) and published stations
  (`__tests__/src/lens-data/publishedStations.test.ts`);
- modeled focus distances against the authored endpoints, with documented exemptions for legacy close rows
  (`__tests__/src/lens-data/closeFocusEndpoint.test.ts`);
- catalog integrity, the analysis-file structural floor, and production element-render diagnostics: a production lens
  fails when slope, conic or cross-gap limits would hide more than 0.25 mm of material in render trim.

### Glass-annotation audits (non-blocking)

A `glass` string that resolves to a catalog entry outside the round-trip window (Δn ±0.003, Δν ±2) is not an error: the
dispersion engine falls through to the next dispersion tier without reporting it. The catalog-mismatch report lists
these annotations (`agent_docs/generated/catalog-mismatches.generated.md`, previewed with `npm run generate:glass-reports`),
with the relabel-candidate scans beside it. Keep the annotation honest: relabel to a matching glass, or use the
`Unmatched (...)` form ([Glass Identification](#glass-identification)).

## Glass Identification

The `glass` string on each element is read by the chromatic dispersion engine and shown in the inspector. Its format is
conventional rather than syntactic (no parser requires a shape), but a small set of forms work reliably.

### Canonical forms

| Form | Example | Use when |
| --- | --- | --- |
| Vendor catalog name | `"S-FPL51 (OHARA)"` | The element is a public catalog glass; the name resolves to a published Sellmeier source. |
| Vendor name plus class hint | `"S-FPL51 / FCD1 class (ED fluorophosphate, νd = 82.6)"` | Several vendors publish equivalent glasses and the patent names none; pick the most likely vendor and include the cross-reference. |
| Generic class with code | `"670571 — lanthanum crown (catalog unresolved)"` | The glass is identified only by its six-digit code; vendor unknown. Keep the six digits unbroken for reports and future catalog matching. |
| Schott legacy name | `"SF6 (Schott)"`, `"N-BK7 (Schott)"` | A Schott legacy or N-series entry with stable public Sellmeier data. |
| Sumita / Hoya / CDGM name | `"FCD1 (Hoya)"`, `"K-GFK68 (Sumita)"` | The patent or vendor literature names the glass directly. |
| Unmatched / proprietary | `"Unmatched (vintage Leitz proprietary, no public catalog)"` | A custom melt, vintage proprietary glass, or designer-attributed approximation no public catalog will match. |

### The `Unmatched` convention

When stored `nd`/`νd` cannot be matched to any catalog entry within reasonable tolerance, prefer the explicit form:

```ts
glass: "Unmatched (lanthanum flint, designer attribution to S-LAH79 inconsistent with stored nd=1.95375)",
```

This is better than leaving a wrong vendor name in place. A labelled glass whose catalog coordinates disagree with the
stored prescription is not resolved, and the element falls through to a lower-quality dispersion path. An explicit
`Unmatched` annotation:

- tells readers the glass is not catalog-resolvable;
- stops the relabel-candidate scans from flagging the element again;
- states the data-quality limit in any dispersion-quality readout the viewer shows.

### Round-trip verification

When the dispersion engine resolves a `glass` string against a Sellmeier catalog, it rejects the resolution if the
catalog coordinates disagree with the element's stored reference pair by more than Δn ±0.003 or Δν ±2. Helium d-line rows are
compared at C/d/F; native sodium D rows at C/D/F and e rows at C′/e/F′. D/e rows need an explicit name or alias. This catches accidental
relabels, but it does not replace the author's own check.

Before committing a `glass` change, verify:

1. The catalog entry exists for the named glass, and its stored Sellmeier coefficients reproduce the catalog's listed
   `nd` to high precision (typically 1e-4; a property of the catalog, enforced in CI).
2. The element's stored reference pair agrees with the catalog coefficients within the runtime window (Δn ≤ 0.003,
   Δν ≤ 2.0). For a confident named match, prefer much smaller residuals and document any family-level assignment that
   is not exact.
3. The source reference is identified correctly. If the prescription keeps `ne` / `νe`, set `indexReference: "e"` and
   use only an explicit name or alias that round-trips at C′/e/F′. Do not rely on a six-digit d-line code for an
   D- or e-line row. For retained nD / νD, use `indexReference: "D"` and check the named curve at C/D/F.

When these do not hold, prefer the `Unmatched` form to a speculative match.

### Anomalous partial dispersion

For elements with anomalous partial dispersion, fill the structured numeric fields when the patent or vendor
publishes them:

```ts
{
  // …
  dPgF: 0.0376, // P_g,F deviation from the Schott normal line; drives APO behavior
  nC: 1.49234, // C-line index (656.3 nm), when published
  nF: 1.49978, // F-line index (486.1 nm), when published
  ng: 1.50387, // g-line index (435.8 nm); recommended for APO designs
  apdNote: "dPgF = +0.0376; secondary-spectrum corrector at L23", // optional prose
}
```

The chromatic engine reads the structured fields (`dPgF`, `nC`, `nF`, `ng`); the prose `apdNote` is for readers and the
engine ignores it. When both are present, keep them consistent: the structured number is authoritative.

If the source defines a different normal line, recover its absolute `P_g,F` first and store
`dPgF = P_g,F − normalLinePgF(vd)` using the engine's baseline in
[`materialResolver.ts`](../optics/chromatic/materialResolver.ts). Do not copy a patent-specific deviation directly.
Keep the source's own deviation separately in the analysis when evaluating its conditions. A catalog deviation is on
its maker's own line too (HOYA's runs near 0.6483 − 0.0018·vd) and is converted the same way. Where a source prints a
deviation without stating its line, take the line from the same applicant's stated formula or from printed figures that
equal a maker's catalog deviations; if neither settles it, keep the printed figure and queue the element in
[`glass-relabel-followup.md`](../../agent_docs/glass-relabel-followup.md). Where the source prints nothing, use the
resolved catalog glass's `P_g,F` and say so in `apdNote`. A stored value within 0.0003 of the correct one is left as
written. `npm run audit:dpgf` lists stored values that fit a source line and miss the engine's. A published
partial-dispersion ratio alone does not justify `apd: "patent"`; that tag requires the source to identify the material
as anomalous.

### Cross-vendor equivalents

Several glasses have catalog equivalents across vendors:

- N-BK7 (Schott) ≈ S-BSL7 (Ohara) ≈ BSC7 (Hoya) ≈ H-K9L (CDGM)
- S-FPL51 (Ohara) ≈ FCD1 (Hoya)
- S-FPL53 (Ohara) ≈ FCD100 (Hoya)
- N-LAK8 (Schott) ≈ S-LAL14 (Ohara): close, but not identical Sellmeier coefficients
- SF6 (Schott) ≈ S-TIH6 (Ohara)
- N-KZFS5 (Schott) and S-NBH-class (Ohara): KZFS-family negative-ΔPgF glasses, different vendors

When a patent does not name the vendor, prefer the vendor whose name matches the rest of the lens (Japanese patents
typically use Ohara codes, German patents Schott, Hoya for some Fuji and Pentax designs, Sumita for some Voigtländer
K-prefix designs). When the patent names one, use it, even if another vendor's equivalent would be easier to source.

## Data Sourcing Checklist

When transcribing from an optical patent:

1. **Surfaces.** Copy the prescription table exactly (R, d, nd). Watch sign conventions: some patents use the opposite
   R sign convention.
2. **Semi-diameters.** Use patent values where listed; otherwise estimate from entrance-pupil geometry with 8–12%
   mechanical clearance. If the manufacturer publishes a cross-section diagram, use it to refine front-group clear
   apertures: compare each element's average (front + rear)/2 semi-diameter ratio against the diagram's proportions
   and adjust conservatively. The front group diverges most often, especially elements 2 and 3, which the marginal-ray
   method tends to over-size. The validator checks the rim slope (≤ `checks.maxRimAngleDeg`, ≈ 64.2° by default,
   including aspheric terms, so near-paraboloid surfaces with K ≈ −1 can exceed sd/|R| = 0.9), the front/rear ratio
   (≤ 3) and the cross-gap intrusion over the shared radial band (≤ `checks.gapSagFrac` × gap, which keeps visible
   clearance rather than accepting rim contact; often the binding constraint for thin air gaps). The renderer uses the
   same rim and gap policy, and production lenses fail when they would need more than 0.25 mm of hidden render trim:
   reduce the boundary clear aperture, or document and test an intentional exception. The stop's radius is not a
   semi-diameter to estimate unless it is authored ([Stop and Aperture](#stop-and-aperture)).
3. **Aspherical coefficients.** Copy from the asphere table, watching for notation differences between patents and the
   conic convention ([Aspheres](#aspheres-asphere)).
4. **Variable gaps.** Look for variable-spacing tables at different object distances.
5. **Elements.** Derive from the surface data: consecutive surfaces in the same glass (nd > 1) form one element, and
   cemented elements share a boundary surface.
6. **Glass identification.** See [Glass Identification](#glass-identification) for the `glass` forms, the
   `Unmatched (...)` convention and round-trip verification. Confirm whether the source coordinates are d-line or
   e-line before matching vendor catalogs; set `indexReference: "e"` when `nd`/`vd` keep native `ne`/`νe`, and not
   after an explicit e-to-d conversion. Match d-line pairs at C/d/F and explicit e-line names or aliases at C′/e/F′
   against vendor catalogs (Ohara, Schott, Hoya, Sumita, CDGM); six-digit codes are d-line only. Prefer the vendor the
   patent names; when it names none, the one consistent with the rest of the lens. When the patent publishes anomalous
   partial dispersion (`PgF`/`ΔPgF`) or per-element line indices (`nC`, `nF`, `ng`), transcribe them on the element.
7. **Focal length.** Record the patent's stated EFL, at the file's scale (item 9), in `catalog.focalLengthMm.design`,
   and check it against the computed one (item 10).
8. **F-number.** Use the patent's stated design f-number for `aperture.nominalFNumber` (or the stations'). If the
   patent gives only the stop diameter, compute `f/# = EFL / (2 × EP_SD)` and record the diameter in a comment.
9. **Scaling.** If the patent prescription is at a different focal length than production (f = 100 in the patent,
   f = 50 production), apply one scale factor `s` to all `R`, `d`, `sd`, image-plane coordinates and other lengths.
   Transform each aspheric term as `Aₙ(scaled) = Aₙ(patent) / s^(n−1)`, keep `K`, and scale diffractive terms as in
   [Diffractive phase surfaces](#diffractive-phase-surfaces-diffractive). Document the scale factor and the transforms
   in the file header.
10. **EFL verification.** After transcribing, check that the computed EFL (`buildLens()`, or the Summary tab) matches
    the patent's stated focal length, scaled if applicable. A mismatch usually means a sign error in R or a wrong nd.
11. **Cross-reference the patent text.** Compare the patent's prose element descriptions ("plano-convex",
    "biconcave") against the transcribed R values. Older patents use approximate language: "plane" may mean "very
    weakly curved" if the numerical example has a finite but large R.

### Zoom-specific sourcing

12. **Variable spacing tables at several focal lengths.** Look for gap values at 3–5 focal lengths (wide, middle,
    tele). The column headers become the stations' `focalLengthMm`, and each gap row supplies that station's row in
    `gaps`. Use the rules in [Published Stations](#published-stations) to mark source rows and exclude solved or
    sampled stations.
13. **Zoom-only versus zoom-and-focus gaps.** Identify which gaps change only with zoom (the infinity spacing varies
    across focal lengths, but the close-focus table shows the same change) and which change with zoom and focus
    (different infinity and close values at each station). Document which is which in the file header.
14. **Reversing groups.** Check whether a gap's spacing goes up then down across stations (`[28.12, 22.59, 27.71]`).
    The interpolation handles it, but include enough stations to bracket each reversal, and note it in the header.
15. **EFL at each station.** After transcribing, check the computed EFL at each station (`buildLens()` →
    `zoomEFLs`) against the patent's stated focal lengths. A mismatch usually means a transcription error in the
    variable-gap table.

For a prime or zoom with three or more published focus states, use `focus.keyframes` and keep every published spacing
row; mark the rows the source tabulates as published ([Published Stations](#published-stations)).

## Examples

Three complete files: a prime, a zoom and a folded mirror. They are synthetic, with no patent source, and
`__tests__/docDrift.test.ts` ingests and builds each one.

**Prime:** a Cooke triplet with unit focus. The stop's radius is derived from `aperture.nominalFNumber`; the last
surface's gap is the back focus.

```ts
import type { LensDataV2Input } from "../types/lensDataV2.js";

const LENS_DATA = {
  schema: 2,
  key: "example-triplet-50mm-f4",
  maker: "Reference",
  name: "REFERENCE TRIPLET 50mm f/4",
  subtitle: "Synthetic Cooke triplet",

  catalog: {
    specs: ["3 ELEMENTS / 3 GROUPS", "f = 50.0 mm", "F/4", "1 ASPHERICAL SURFACE"],
    elementCount: 3,
    groupCount: 3,
    focalLengthMm: { marketing: 50, design: 50.02 },
    fNumber: { design: 4 },
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.62041,
      vd: 60.32,
      focalLengthMm: 33.9,
      glass: "N-SK16 (Schott)",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.62004,
      vd: 36.37,
      focalLengthMm: -17.0,
      glass: "N-F2 (Schott)",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.62041,
      vd: 60.32,
      focalLengthMm: 24.4,
      glass: "N-SK16 (Schott)",
    },
  ],

  surfaces: [
    { label: "1", R: 22.014, d: 3.259, sd: 9.5, medium: 1 }, // L1 front
    { label: "2", R: -435.76, d: 6.008, sd: 9.0 }, // L1 rear → air
    { label: "3", R: -22.213, d: 1.0, sd: 7.0, medium: 2 }, // L2 front
    { label: "4", R: 20.292, d: 2.0, sd: 6.5 }, // L2 rear → air
    { label: "STO", R: "flat", d: 2.75 }, // radius derived from aperture.nominalFNumber
    { label: "5", R: 79.684, d: 2.952, sd: 7.5, medium: 3 }, // L3 front
    { label: "6A", R: -18.395, sd: 7.5, asphere: { A4: 2.4e-6, A6: -1.1e-9 } }, // L3 rear → air; d from gaps
  ],

  focus: { closeFocusM: 0.45, description: "Unit focus: the whole lens moves toward the object." },

  gaps: {
    "6A": { label: "BF", values: [[42.436, 49.69]] }, // [infinity, close focus]
  },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 6 },

  layout: { scFill: 0.5, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
```

**Fixed focus:** a synthetic plano-convex singlet. An object 100 mm ahead of the first surface focuses 98 mm behind
the rear vertex in the paraxial model. The 3 mm glass thickness gives a 201 mm object-to-image distance.

```ts
import type { LensDataV2Input } from "../types/lensDataV2.js";

const LENS_DATA = {
  schema: 2,
  key: "example-fixed-focus-singlet",
  maker: "Reference",
  name: "REFERENCE FIXED-FOCUS SINGLET 50mm f/8",
  subtitle: "Synthetic plano-convex singlet",
  catalog: { focalLengthMm: { design: 50 } },
  elements: [
    { id: 1, name: "L1", label: "Singlet", type: "Plano-Convex Positive", nd: 1.5, vd: 60 },
  ],
  surfaces: [
    { label: "1", R: 25, d: 3, sd: 5, medium: 1 },
    { label: "2", R: "flat", d: 2, sd: 5 },
    { label: "STO", R: "flat", d: 96 },
  ],
  focus: {
    closeFocusM: 0.201,
    range: { kind: "fixed" },
    description: "The fixed object plane is 100 mm ahead of the first vertex.",
  },
  aperture: { nominalFNumber: 8, fStops: [8, 11, 16] },
  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
```

**Zoom:** a two-group negative-positive zoom with three stations, a variable aperture, front-group focus and a cemented
doublet. Each station's stop radius is derived from its own design f-number.

```ts
import type { LensDataV2Input } from "../types/lensDataV2.js";

const LENS_DATA = {
  schema: 2,
  key: "example-zoom-30-55mm-f35-56",
  maker: "Reference",
  name: "REFERENCE ZOOM 30-55mm f/3.5-5.6",
  subtitle: "Synthetic two-group zoom",

  catalog: {
    specs: ["3 ELEMENTS / 2 GROUPS", "f = 30.0–55.0 mm", "F/3.5–5.6"],
    elementCount: 3,
    groupCount: 2,
    focalLengthMm: { marketing: [30, 55], design: [30, 55] },
    fNumber: { marketing: 3.5, design: 3.5 },
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconcave Negative",
      nd: 1.62041,
      vd: 60.32,
      focalLengthMm: -49.7,
      glass: "N-SK16 (Schott)",
      role: "Negative front group G1; moves forward to focus",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.62041,
      vd: 60.32,
      focalLengthMm: 25.0,
      glass: "N-SK16 (Schott)",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.62004,
      vd: 36.37,
      focalLengthMm: -64.9,
      glass: "N-F2 (Schott)",
      cemented: "D1",
    },
  ],

  surfaces: [
    { label: "1", R: -62, d: 2.0, sd: 16.0, medium: 1 }, // L1 front
    { label: "2", R: 62, sd: 14.0 }, // L1 rear → air; d from gaps
    { label: "STO", R: "flat", d: 1.0 }, // radius derived from each station's f-number
    { label: "3", R: 30, d: 5.0, sd: 10.5, medium: 2 }, // L2 front
    { label: "4", R: -30, d: 1.5, sd: 10.2, medium: 3 }, // L2 → L3 cemented junction
    { label: "5", R: -120, sd: 10.2 }, // L3 rear → air; d from gaps
  ],

  zoom: {
    stations: [
      { focalLengthMm: 30, nominalFNumber: 3.5, label: "Wide" },
      { focalLengthMm: 40, nominalFNumber: 4.5 },
      { focalLengthMm: 55, nominalFNumber: 5.6, label: "Tele" },
    ],
  },

  focus: { closeFocusM: 0.5, description: "Front-group focus: G1 moves toward the object." },

  gaps: {
    "2": {
      label: "D2",
      values: [
        [52.327, 58.16], // wide: [infinity, close focus]
        [36.053, 41.772],
        [22.739, 28.438], // tele
      ],
    },
    "5": {
      label: "BF",
      values: [
        [59.816, 59.816], // zoom only: the same at both focus keyframes
        [67.735, 67.735],
        [79.612, 79.612],
      ],
    },
  },

  aperture: { fStops: [3.5, 4, 4.5, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "G1 (−)", fromSurface: "1", toSurface: "2" },
    { text: "G2 (+)", fromSurface: "3", toSurface: "5" },
  ],
  doublets: [{ text: "D1", fromSurface: "3", toSurface: "5" }],

  layout: { scFill: 0.5, yScFill: 0.4 },
} satisfies LensDataV2Input;

export default LENS_DATA;
```

**Folded:** a Mangin mirror. Light passes the stop, enters the glass, reflects at the silvered rear face and leaves
through the entrance face again, to an image plane in front of the mirror. A folded system's stop keeps its authored
`sd`, and its EFL is `catalog.focalLengthMm.design`, which must be the one the prescription gives: a concave silvered
face of radius 220 mm in glass of index 1.5 has focal length 220 / (2 × 1.5) ≈ 73.33 mm. The example writes the
surfaces, stop, f-number and folded path of the reference fixture `reference/ReferenceManginSecondSurfaceMirror.data.ts`
in V2, with that focal length: its paraxial focus is at z ≈ 33.33, and its image plane at z = 35.

```ts
import type { LensDataV2Input } from "../types/lensDataV2.js";

const LENS_DATA = {
  schema: 2,
  key: "example-mangin-mirror-73mm-f4",
  maker: "Reference",
  name: "REFERENCE MANGIN MIRROR 73mm f/4",
  subtitle: "Synthetic second-surface mirror",

  catalog: {
    specs: ["SECOND-SURFACE MIRROR", "REPEATED FRONT SURFACE", "n = 1.5", "f = 73.3 mm"],
    elementCount: 1,
    groupCount: 1,
    focalLengthMm: { marketing: 73, design: 73.33 },
    fNumber: { marketing: 4, design: 4 },
  },

  elements: [
    {
      id: 1,
      name: "MG",
      label: "Mangin mirror",
      type: "Plano-Concave Second-Surface Mirror",
      nd: 1.5,
      vd: 60,
      focalLengthMm: 73.33,
      glass: "Unmatched (synthetic crown, nd = 1.5)",
      role: "Glass body whose silvered rear surface reflects rays back out through the entrance surface",
    },
  ],

  surfaces: [
    { label: "STO", R: "flat", d: 100, sd: 25 }, // authored: a folded system keeps its stop radius
    { label: "MG1", R: "flat", d: 10, sd: 25, medium: 1 }, // entrance face, crossed twice
    {
      label: "MG2",
      R: -220,
      d: 0,
      sd: 25,
      interaction: { type: "reflect", incidentSide: "front", inactiveSide: "block", mirrorKind: "second-surface" },
    }, // silvered rear face
  ],

  focus: { closeFocusM: 10 },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16] },

  projection: { kind: "rectilinear", fullFieldDeg: 8, maxTraceFieldDeg: 4 },
  opticalPath: {
    surfaceOrder: ["STO", "MG1", "MG2", "MG1"],
    imagePlane: { z: 35, label: "IMG" },
    maxInteractions: 5,
  },

  layout: { scFill: 0.62, yScFill: 0.55 },
  rays: { rayLeadFrac: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
```

## Reading V1 Audits

Audit logs (`*.audit.md`), analyses (`*.analysis.md`) and older agent records were written against lens-data V1. They
are historical records and are not rewritten, so they keep V1's field names. The app accepts only V2.
`npm run convert:lens-data -- --input <file> --write` permanently supports conversion of archived V1 files to V2
(and `--to-version 1` back). The organizer converts V1 files on arrival, including files inside maker folders;
the map below gives each of its fields' V2 paths.

### Field map

| V1 | V2 |
| --- | --- |
| *(none)* | `schema: 2` |
| `key`, `maker`, `name`, `subtitle`, `visible`, `publishedAt` | unchanged, first in the file |
| `lensMounts`, `imageFormat`, `imageCircleMm`, `specs`, `elementCount`, `groupCount`, `acceptsTeleconverters`, `opticalConfiguration` | `catalog.*`, same names |
| `focalLengthMarketing`, `focalLengthDesign` | `catalog.focalLengthMm.marketing`, `.design` |
| `apertureMarketing`, `apertureDesign` | `catalog.fNumber.marketing`, `.design` |
| `closeFocusMarketing` | `catalog.closeFocusM.marketing` |
| `patentNumber`, `patentYear`, `patentAuthors`, `patentAssignees`, `sourceErrata`, `sourceOmissions`, `sdSource`, `sourceIssuer`, `sourceLiterature` | `source.patentNumber`, `.patentYear`, `.authors`, `.assignees`, `.errata`, `.omissions`, `.sdSource`, `.issuer`, `.literature` |
| `surfaces[].nd` + `surfaces[].elemId` | `surfaces[].medium`: the element id, a `media` id, or left out for air (`elemId: 0`, `nd: 1`) |
| an air surface with `nd ≠ 1` | an entry in `media` |
| `elements[].fromSurface` / `toSurface` | `elements[].span: [from, to]` |
| `elements[].fl` | `elements[].focalLengthMm` |
| `R: 1e15` | `R: "flat"` |
| `asph[label]` | `surfaces[i].asphere`, sparse; `asph: {}` is left out |
| `var[label]`, `varLabels` | `gaps[label] = { label, values }` |
| a gap surface's `d` | left out; `gaps[label].values[0][0]` supplies it |
| `zoomPositions`, `nominalFno[]`, `zoomStopSemiDiameters`, `zoomCloseFocusM`, `zoomLabels` | `zoom.stations[i].focalLengthMm`, `.nominalFNumber`, `.stopSemiDiameter`, `.closeFocusM`, `.label` |
| `zoomApertureModel`, `zoomStep` | `zoom.apertureModel`, `zoom.step` |
| `nominalFno` (a number) | `aperture.nominalFNumber` |
| `closeFocusM`, `focusPositions`, `focusStep`, `focusDescription` | `focus.closeFocusM`, `.keyframes`, `.step`, `.description` |
| `publishedStations.zoom` / `.focus` | `zoom.stations[i].published` / `.publishedFocus`; on a prime, `focus.published` |
| `finiteConjugates[]` (`focusT`, `zoomT`) | `focus.conjugates[]` (`keyframe`, `zoomStation`) |
| `fstopSeries`, `maxFstop`, `apertureStep`, `apertureBlades`, `apertureBladeRoundedness` | `aperture.fStops`, `.maxFNumber`, `.step`, `.blades`, `.bladeRoundedness` |
| `STO` `sd` | kept only where the radius is authored (folded systems and stops inside glass); otherwise left out |
| `aberrationControl.var` / `.varLabels` | `aberrationControl.gaps` |
| `svgW`, `svgH`, `scFill`, `yScFill`, `maxAspectRatio`, `lensShiftFrac` | `layout.*` |
| `rayFractions`, `rayLeadFrac`, `offAxisFieldFrac`, `offAxisFractions` | `rays.*` |
| `gapSagFrac`, `maxRimAngleDeg` | `checks.*` |
| teleconverter `minHostFno` | `minHostFNumber` |

Names not listed keep their name and place: `projection`, `opticalPath`, `perspectiveControl`, `rearPlates`,
`sensorStack`, `groups`, `doublets`, every element field but `fl` and the span, and every surface field but `nd`, `elemId` and the
aspheres.

### V1 conventions an audit may assume

- **Surface media:** V1 wrote each surface's `nd` (index after the surface) and `elemId` (0 for air). A cemented
  junction carried the next element's `elemId`, as a V2 junction carries its `medium`.
- **Aspheres:** V1 kept them in a separate `asph` object keyed by surface label, with `K` and `A4`–`A14` required on
  every entry, so a printed zero could not be told from padding. Conversion drops zero terms; an audit that relies on a
  printed zero gets it back as an explicit `0`.
- **Variable gaps:** V1 wrote `var[label]` as `[d_infinity, d_close]` on a prime (one value per `focusPositions` entry)
  and as one such vector per zoom station on a zoom, with labels in `varLabels` pairs. The surface's own `d` repeated
  the first value: the converter requires the two to be exactly equal and refuses a file where they differ.
- **Stop radius:** V1 required `sd` on every surface, the stop included. For a stop whose radius is derived or comes
  from a schedule, the engine never read that value: it replaced it with the radius traced from the design f-number,
  or with the schedule. A V1 audit's comment on a stop `sd` (a hand calibration to an f-number, a figure reading)
  describes a value the engine did not use; conversion drops it and lists it in its report.
- **Stations:** V1 kept per-station facts in parallel arrays (`zoomPositions`, `nominalFno[]`, `zoomCloseFocusM`,
  `zoomStopSemiDiameters`) and addressed conjugates by normalized coordinates (`focusT`, `zoomT`); V2 holds them on the
  station record and addresses conjugates by index.
- **Defaults:** V1 files relied on a spread of catalog defaults; V2 ingest applies the same values from the schema
  table ([Schema defaults](#schema-defaults)).

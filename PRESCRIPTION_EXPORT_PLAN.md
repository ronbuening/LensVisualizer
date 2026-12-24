# Prescription Export Plan

Let a reader download a lens prescription from its page and open it in optical design software. Nothing is built yet.

- Format rules and the field-by-field translation: `agent_docs/prescription-export-formats.md`
- Prompts, environment and gates for running the stages in cloud sessions: `agent_docs/prescription-export-handoff.md`
- Working prototype, round-trip checker, sample files and mockups: `agent_docs/prescription-export/`

Delete a stage here when it merges. When the last one closes, move the lasting rules to `agent_docs/decisions.md` and
delete this file, the handoff and the materials folder.

## What Exists

- **LVRTC** (<https://github.com/ronbuening/LensVisualizerRayTraceComparator>) reads our prepared state into a neutral
  *lens state* and builds it in optiland through Python. It has no `.zmx`, `.seq` or `.len` writer. What carries over is
  the rule that a file is built from `prepareRuntimeState(...)`, never from authored rows, and its list of states that
  must be refused rather than approximated.
- **The Lens Builder** exports `.data.ts` and JSON. Neither opens in another program.
- **The prototype** writes all three lens formats. Optiland's own readers opened every file, and rays traced there land
  where ours do.

Prototype result over the whole catalog of 1,388 lens files (hidden and reference lenses included), base commit
`66ab2ceff`, optiland `a9e544a2`:

| State | `.zmx` | `.seq` | `.len` | Failures | Largest ray difference at the image |
| --- | --- | --- | --- | --- | --- |
| Infinity, wide | 1,360 | 1,301 | 1,360 | 0 | 1.8e-7 mm |
| Infinity, tele (zooms) | 399 | 369 | 399 | 0 | 1.2e-12 mm |
| Close focus, wide | 1,360 | 1,301 | 1,360 | 0 | 2.0e-7 mm |

What this does not show: **no file has been opened in OpticStudio, CODE V or OSLO.** The `.zmx` rays were compared at the
d line only. The checker supplies two readers optiland lacks (CODE V private glasses, Zemax extended aspheres), so those
two rest on the vendors' manuals and on this repository's reading of them. The prototype always writes the object at
infinity.

## Formats

| Format | Opens in | Offer | Lenses covered |
| --- | --- | --- | --- |
| Zemax `.zmx` | OpticStudio; many other programs import it | First release, the default | 1,360 |
| CODE V `.seq` | CODE V | First release | 1,301; 59 with odd-order aspheres wait for E5 |
| OSLO `.len` | OSLO | First release | 1,360 |
| Surface table `.csv` | Any spreadsheet | First release | All, folded and diffractive included |
| Zemax glass catalog `.agf` | OpticStudio, beside the `.zmx` | E3 | Same as `.zmx` |
| optiland Python script | optiland | Not planned; optiland already reads the three above | |
| PhotonsToPhotos Optical Bench | Its web page | Not offered: the site says the input format is undocumented | |

Fifteen lenses on public pages have no lens file in the first release: seven mirror lenses, seven with a diffractive
surface, and `samyang-af-35mm-f2p8-fe`, whose elements state indices at the e line and whose cover plate does at d.

## Decisions

1. **Export the prepared state, as shown.** The file holds the zoom, focus, aperture and aberration-control position on
   screen. This is what our tracer uses, so it can be checked ray by ray.
2. **Glass is written by index; the catalog name is a comment.** We trace the source's printed index. A catalog name
   would make the other program use its own index, which can differ enough to defocus the lens, and many of our names
   are stated equivalents, not the maker's glass.
3. **The primary wavelength is the line the source prints its index for** (d, D or e). Written at d instead, 116 of the
   142 exported D- and e-line lenses miss our image points, by up to 0.05 mm.
4. **Refuse, never approximate.** A state a format cannot hold is a disabled choice with its reason.
5. **ASCII text, CRLF line ends.** OSLO and FRED both document that they refuse Unicode `.zmx` files.
6. **Writers are pure functions** in `src/optics/export/` behind a new barrel, `src/optics/prescriptionExport.ts`. File
   text is English on every page; the interface translates reason codes.
7. **No Python in CI.** CI pins file text on small synthetic lenses. The optiland round trip is an on-demand audit.
8. **No new dependency.** The zip in E3 is a small stored-only writer.

## Where It Goes In The Interface

One `export ↓` link in the lens title row of `DiagramHeader`, after `flickr ↗`. It is the only per-lens row present on
desktop, on phones and in both comparison panes, and it wraps. `LensDiagramPanel`, its parent, already holds the lens
and the resolved slider positions.

- **Desktop:** the link opens a dialog in `OverlayModal`, 480 px wide. Mockup `mockups/01-desktop-dialog.svg`.
- **Phone (below 900 px):** the link has a taller tap area, and the same content opens as a bottom sheet with full-width
  rows and 44 px buttons. Mockup `mockups/02-phone-sheet.svg`.
- **Comparison:** one link per pane, exporting that pane's lens. The mounted teleconverter is part of the lens.
- **Dialog content:** position (as shown, or every published position from E4), format, a source line, Copy text and
  Download. A refused format stays visible and disabled with its reason.

Places considered and rejected:

| Place | Why not |
| --- | --- |
| Top bar | Knows only the lens key, not the slider positions, and belongs to the page rather than one lens |
| Phone button row under the diagram | The full English row leaves 2 px at 360 px |
| Analysis drawer | Export is not an analysis, and the drawer is closed by default |
| Page footer | Far from the lens, and shared by both comparison panes |

## Stages

Each stage is one pull request. E1 and E2 make the first release. E3 to E5 are independent of each other.

### E1. Export core and writers

No visible change.

- **Files to touch:** new `src/optics/export/` (`exportModel.ts`, `exportTypes.ts`, `zemax.ts`, `codev.ts`, `oslo.ts`,
  `csv.ts`, `text.ts`); new barrel `src/optics/prescriptionExport.ts`, added to `SEAM_REGISTRY` in
  `__tests__/src/optics/opticsArchitecture.test.ts` and to `agent_docs/architecture/public-functions.md`; new
  `scripts/audit-prescription-export.mjs` and `.py` with an `audit:prescription-export` npm script, listed in
  `agent_docs/workflow.md`; new test files under `__tests__/src/optics/export/`.
- **Reference to mimic:** `agent_docs/prescription-export/export-prototype.mjs` for the translation;
  `src/lensBuilder/serialize.ts` for text output.
- **Data-type contract:**

  ```ts
  type ExportFormat = "zemax" | "codev" | "oslo" | "csv";
  type ExportProblem =
    | "folded-path" | "diffractive-surface" | "curved-image" | "mixed-index-reference" | "codev-odd-asphere";
  interface ExportRequest { state: PreparedGeometry; stopSemiDiameterMm: number; fNumber: number }
  type ExportResult =
    | { ok: true; text: string; extension: "zmx" | "seq" | "len" | "csv"; notes: readonly ExportNote[] }
    | { ok: false; problems: readonly ExportProblem[] };
  function exportPrescription(request: ExportRequest, format: ExportFormat): ExportResult;
  ```

  `ExportNote` is a code for something left out: `movement-not-written`, `estimated-object-distance`,
  `field-capped-at-89`, `air-aperture-not-written`.
- **Steps:**
  1. Port the export model. Replace the prototype's shortcuts, listed in the handoff.
  2. Port the three writers and add CSV.
  3. Write the object distance: the certified conjugate where the state has one, else the slider's distance with the
     `estimated-object-distance` note.
  4. Add the header notes: lens page address, source and example, and that this is not the maker's production data.
  5. Move the round-trip checker into `scripts/`.
- **Gotchas:** surfaces come from the prepared state, where cover plates are already expanded. A cover plate whose rim we
  generated must not clip. A surface's clear radius is `evaluateAperture(...)`, not `sd`. `src/optics/` may not import
  `msg`.
- **Verification:** `npm run typecheck && npm run format:check && npm run lint && npm run test`; then the audit at wide,
  tele and close focus, with 0 failures, at least 1,360 `.zmx`, 1,301 `.seq` and 1,360 `.len` files at wide, and every ray
  within 1e-6 mm.
- **Out of scope:** interface, zip, `.agf`, several positions in one file.
- **Rollback:** revert the pull request.

### E2. Export link, dialog and phone sheet

First release.

- **Files to touch:** new `src/components/display/export/` (`PrescriptionExportDialog.tsx`,
  `usePrescriptionExport.ts`, `exportText.ts`); modified `DiagramHeader.tsx`, `LensDiagramPanel.tsx`,
  `LensDiagramLoadedState.tsx`; `src/i18n/messages/en/viewer.ts` and the German, Japanese and Korean files; one shared
  `src/utils/downloadBlob.ts` taken from `downloadMtfBlob`, used by MTF and the Lens Builder too; new
  `agent_docs/architecture/prescription-export.md`, replacing the format doc; a changelog entry.
- **Reference to mimic:** `LensDetailOverlays` in `LensDiagramLoadedState.tsx` for hosting the dialog;
  `src/components/relationshipMap/UniversalDetailSheet.tsx` for the sheet's styles.
- **Steps:**
  1. Add the link, gated by a prop as `showPhotoSearch` is, and off in the Lens Builder.
  2. Build the dialog, then the sheet variant on `useModalDialog`.
  3. Load the writers with `import()` when the dialog opens, through `loadChunkWithReload`.
  4. Add strings in all four languages and record them with `npm run i18n:record -- de`, `ja` and `ko`.
- **Gotchas:** pass `DiagramHeader` a stable `onOpenExport`, never slider values: it is memoized and would re-render on
  every drag. Read `focusT`, `zoomT` and `currentPhysStopSD` from `useLensComputation`, which are snapped to published
  stations in patent mode. `useModalDialog` handles Escape without `preventDefault`, so an open analysis drawer would
  close with the dialog.
- **Verification:** the standard chain and `npm run build`. In the browser at 1440, 820, 390 and 360 px and in all four
  themes: the link is visible, no header control overlaps, each format downloads a non-empty file with the right
  extension, Escape closes only the dialog, and focus returns to the link. A mirror lens shows its three lens formats
  disabled with a reason. In comparison, each pane exports its own lens.
- **Out of scope:** Lens Builder export, analytics, shareable export links.
- **Rollback:** revert the pull request; E1 can stay.

### E3. Exact glass for Zemax

A `.zmx` model glass is exact at the d line and approximate elsewhere, because OpticStudio rebuilds dispersion from
three numbers. A companion `.agf` catalog fixes that. A six-term fit to our index curve stays within 6e-7 from 436 to
656 nm over all 3,187 distinct glasses in the catalog.

- **Files to touch:** new `src/optics/export/agf.ts` and `src/utils/storedZip.ts`; modified `zemax.ts`, the dialog and
  the audit.
- **Steps:** fit each glass; write `NM`, `CD` and `LD` records; name the catalog in `GCAT`; offer `.zmx` alone or a zip
  of `.zmx`, `.agf` and a short text file saying where OpticStudio keeps glass catalogs.
- **Verification:** optiland reads the pair through `agf_dirs`; indices match ours within 1e-6 at every written line, and
  rays at F and C match within 1e-4 mm.
- **Needs first:** one `.zmx` and `.agf` pair opened in OpticStudio.

### E4. Every published position

One file per published zoom and focus station, named by position, in one zip. This needs no new syntax. A single file
with configurations (`MNUM`/`THIC` in Zemax, `ZOO` in CODE V, `CFG` in OSLO) is better for the user, but no genuine
sample of those rows was found, so it waits for one from each program.

- **Files to touch:** the export hook and dialog; `storedZip.ts` if E3 has not landed.
- **Reference to mimic:** `src/optics/publishedStations.ts` for the station list.
- **Verification:** a zoom with five stations gives five files; each equals the file exported at that station by hand.

### E5. Systems the first release refuses

Each row is its own pull request and starts only with its evidence in hand.

| System | Lenses | Zemax | CODE V | OSLO | Evidence needed |
| --- | --- | --- | --- | --- | --- |
| Odd-order aspheres | 59 | Done in E1 | `SPS ODD` | Done in E1 | A CODE V file using `SPS ODD`, or its manual page |
| Diffractive surfaces | 7 public | Binary 2 | `DIF DOE` | `DFR` | Each program's phase sign and units |
| Mirror lenses | 7 public | Repeated surfaces, `GLAS MIRROR` | `REFL` | `RFL` | LVRTC's folded path rules and a traced comparison |
| Curved image | Reference lenses only | Radius on the image surface | `SI` radius | Image `RD` | None |
| Mixed index lines | 1 | Per-surface indices at one line | Same | Same | None |

## Questions For Ron

1. **Who can open files in the real programs?** One prime, one zoom and one odd-order asphere lens in OpticStudio and
   CODE V would settle most of what is unproven. OSLO EDU is free but Windows-only and limited to 10 surfaces; 140 of
   our lenses fit.
2. **What may people do with the files?** The repository has no license. The header can state the source and stay silent
   on reuse, or carry terms you choose. The plan assumes source only.
3. **Label formats as untested until someone has opened them?** The plan ships all three without a label only if
   question 1 is answered first; otherwise CODE V and OSLO carry "not yet checked in CODE V" and "in OSLO".

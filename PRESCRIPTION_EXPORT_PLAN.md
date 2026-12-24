# Prescription Export Plan

Let a reader download a lens prescription from its page and open it in optical design software. The writers exist; the
interface does not.

- Format rules and the field-by-field translation: `agent_docs/prescription-export-formats.md`
- Prompts, environment and gates for running the stages in cloud sessions: `agent_docs/prescription-export-handoff.md`
- Sample files and mockups: `agent_docs/prescription-export/`

Delete a stage here when it merges. When the last one closes, move the lasting rules to `agent_docs/decisions.md` and
delete this file, the handoff and the materials folder.

## What Exists

- **LVRTC** (<https://github.com/ronbuening/LensVisualizerRayTraceComparator>) reads our prepared state into a neutral
  *lens state* and builds it in optiland through Python. It has no `.zmx`, `.seq` or `.len` writer. What carries over is
  the rule that a file is built from `prepareRuntimeState(...)`, never from authored rows, and its list of states that
  must be refused rather than approximated.
- **The Lens Builder** exports `.data.ts` and JSON. Neither opens in another program.
- **The writers** are in `src/optics/export/`, behind `src/optics/prescriptionExport.ts`: `exportPositions(lens)` lists
  what can be exported, `exportPrescription(lens, position, format)` gives a named file with note codes or the reason
  codes for a refusal, and `exportPrescriptionTable(lens)` gives the CSV. Nothing in the interface calls them yet.
- **The audit**, `npm run audit:prescription-export`, writes every published position of every catalog lens and traces the
  files in optiland.

What the audit does not show: **no file has been opened in OpticStudio, CODE V or OSLO.** The `.zmx` rays are compared at
the d line only. The checker supplies two readers optiland lacks (CODE V private glasses, Zemax extended aspheres), so
those two rest on the vendors' manuals and on this repository's reading of them.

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

1. **Export only positions the source publishes**, never interpolated ones: the zoom and focus stations of
   `publishedZoomStations` and `publishedFocusStations` in `src/optics/publishedStations.ts`, the list the viewer's
   patent-positions mode uses. Gaps between stations are this site's interpolation, and a file that cites the patent
   must show a position the patent lists. Not every gap at such a position is printed: about 300 public lenses have a
   calculated back focus and a few have element gaps adjusted to hold focus. All of them are exported, and every file
   header says that some gaps are calculated or adjusted. Ron decided on 2026-12-24 not to add a lens-data field that
   records which. Each position is wide open with the aberration-control ring at neutral. Its numbers come from the
   prepared state, which our tracer uses, so it can be checked ray by ray. A published row without a certified object
   distance is exported with the focus slider's distance and a note, because its gaps are published. For the same
   reason a lens shown with simulated sensor glass exports as its source lens, without the simulated glass; the export
   functions throw for the simulated one.
2. **Glass is written by index; the catalog name is a comment.** We trace the source's printed index. A catalog name
   would make the other program use its own index, which can differ enough to defocus the lens, and many of our names
   are stated equivalents, not the maker's glass.
3. **The primary wavelength is the line the source prints its index for** (d, D or e). Written at d instead, 116 of the
   142 exported D- and e-line lenses miss our image points, by up to 0.05 mm.
4. **Refuse, never approximate.** A format that cannot hold a lens is a disabled choice with its reason.
5. **ASCII text, CRLF line ends.** OSLO and FRED both document that they refuse Unicode `.zmx` files.
6. **Writers are pure functions** in `src/optics/export/` behind a new barrel, `src/optics/prescriptionExport.ts`. File
   text is English on every page; the interface translates reason codes.
7. **No Python in CI.** CI pins file text on small synthetic lenses. The optiland round trip is an on-demand audit.
8. **No new dependency.** The zip in E2 is a small stored-only writer.
9. **Exported files are CC BY-NC 4.0**, with credit to Surface & Stop and the lens page, and every file header says so.
   The terms cover the file; no claim is made to the values a patent prints.

## Where It Goes In The Interface

One `export ↓` link in the lens title row of `DiagramHeader`, after `flickr ↗`. It is the only per-lens row present on
desktop, on phones and in both comparison panes, and it wraps. `LensDiagramPanel`, its parent, already holds the lens
and the resolved slider positions.

- **Desktop:** the link opens a dialog in `OverlayModal`, 480 px wide. Mockup `mockups/01-desktop-dialog.svg`.
- **Phone (below 900 px):** the link has a taller tap area, and the same content opens as a bottom sheet with full-width
  rows and 44 px buttons. Mockup `mockups/02-phone-sheet.svg`.
- **Comparison:** one link per pane, exporting that pane's lens. The mounted teleconverter is part of the lens.
- **Dialog content:** position, format, a source line, Copy text and Download. A refused format stays visible and
  disabled with its reason.
- **Position:** one published position, chosen from a list and set to the one nearest the screen
  (`nearestPublishedStation`), or "All N published positions" as one zip. A lens with one position shows it as plain text.
  The CSV holds every position, so it has no position choice.
- **Simulated sensor glass:** the dialog exports the source lens and says in one line that the simulated glass is not in
  the file.

Places considered and rejected:

| Place | Why not |
| --- | --- |
| Top bar | Knows only the lens key, not the slider positions, and belongs to the page rather than one lens |
| Phone button row under the diagram | The full English row leaves 2 px at 360 px |
| Analysis drawer | Export is not an analysis, and the drawer is closed by default |
| Page footer | Far from the lens, and shared by both comparison panes |

## Stages

Each stage is one pull request. E2 makes the first release. E3 to E5 are independent of each other.

### E2. Export link, dialog and phone sheet

First release.

- **Files to touch:** new `src/components/display/export/` (`PrescriptionExportDialog.tsx`,
  `usePrescriptionExport.ts`, `exportText.ts`); modified `DiagramHeader.tsx`, `LensDiagramPanel.tsx`,
  `LensDiagramLoadedState.tsx`; `src/i18n/messages/en/viewer.ts` and the German, Japanese and Korean files; one shared
  `src/utils/downloadBlob.ts` taken from `downloadMtfBlob`, used by MTF and the Lens Builder too; new
  `src/utils/storedZip.ts`; new `agent_docs/architecture/prescription-export.md`, replacing the format doc; a changelog
  entry.
- **Reference to mimic:** `LensDetailOverlays` in `LensDiagramLoadedState.tsx` for hosting the dialog;
  `src/components/relationshipMap/UniversalDetailSheet.tsx` for the sheet's styles.
- **Steps:**
  1. Add the link, gated by a prop as `showPhotoSearch` is, and off in the Lens Builder.
  2. Build the dialog, then the sheet variant on `useModalDialog`.
  3. Load the writers with `import()` when the dialog opens, through `loadChunkWithReload`.
  4. List the positions with `exportPositions(lens)` and preselect the nearest one to the screen. Write "All N published
     positions" as a zip with a stored-only writer: no compression, one entry per file under the name the export gives it.
  5. Add strings in all four languages and record them with `npm run i18n:record -- de`, `ja` and `ko`.
- **Gotchas:** pass the export functions the source lens, `buildLens(resolveCameraSystem(lensKey, teleconverterKey,
  null).lens)`, never the lens on screen: with simulated sensor glass that one throws. Pass `DiagramHeader` a stable
  `onOpenExport`, never slider values: it is memoized and would re-render on every drag. Read `focusT` and `zoomT` from
  `useLensComputation` when the dialog opens, only to preselect a position; the iris and the aberration-control ring on
  screen do not reach the file. The nearest published position can differ from the one on screen, so the dialog names
  it. `useModalDialog` handles Escape without `preventDefault`, so an open analysis drawer would close with the dialog.
- **Verification:** the standard chain and `npm run build`. In the browser at 1440, 820, 390 and 360 px and in all four
  themes: the link is visible, no header control overlaps, each format downloads a non-empty file with the right
  extension, Escape closes only the dialog, and focus returns to the link. A mirror lens shows its three lens formats
  disabled with a reason. In comparison, each pane exports its own lens. The zip of a zoom opens with the system's own
  unzip tool, holds one file per published position, and each equals the file downloaded alone. With simulated sensor
  glass on, the files equal those exported with it off, and the dialog says that the glass is left out.
- **Out of scope:** Lens Builder export, analytics, shareable export links.
- **Rollback:** revert the pull request; the writers can stay.

### E3. Exact glass for Zemax

A `.zmx` model glass is exact at the d line and approximate elsewhere, because OpticStudio rebuilds dispersion from
three numbers. A companion `.agf` catalog fixes that. A six-term fit to our index curve stays within 6e-7 from 436 to
656 nm over all 3,187 distinct glasses in the catalog.

- **Files to touch:** new `src/optics/export/agf.ts`; modified `zemax.ts`, the dialog and the audit. The zip writer is
  E2's `src/utils/storedZip.ts`.
- **Steps:** fit each glass; write `NM`, `CD` and `LD` records; name the catalog in `GCAT`; offer `.zmx` alone or a zip
  of `.zmx`, `.agf` and a short text file saying where OpticStudio keeps glass catalogs.
- **Verification:** optiland reads the pair through `agf_dirs`; indices match ours within 1e-6 at every written line, and
  rays at F and C match within 1e-4 mm.
- **Needs first:** one `.zmx` and `.agf` pair opened in OpticStudio.

### E4. One file for every position

A zoom's published positions as configurations of a single lens file (`MNUM`/`THIC` in Zemax, `ZOO` in CODE V, `CFG` in
OSLO), beside E2's zip of separate files. This is better for the user, but no genuine sample of those rows was found, so
each format waits for one saved by its own program.

- **Files to touch:** the format's writer, the dialog and the audit.
- **Verification:** optiland reads each configuration, or a reader is added to the audit; its gaps, stop and object
  distance equal those of the separate file for that position.

### E5. Systems the first release refuses

Each row is its own pull request and starts only with its evidence in hand.

| System | Lenses | Zemax | CODE V | OSLO | Evidence needed |
| --- | --- | --- | --- | --- | --- |
| Odd-order aspheres | 59 | Written | `SPS ODD` | Written | A CODE V file using `SPS ODD`, or its manual page |
| Diffractive surfaces | 7 public | Binary 2 | `DIF DOE` | `DFR` | Each program's phase sign and units |
| Mirror lenses | 7 public | Repeated surfaces, `GLAS MIRROR` | `REFL` | `RFL` | LVRTC's folded path rules and a traced comparison |
| Curved image | Reference lenses only | Radius on the image surface | `SI` radius | Image `RD` | None |
| Mixed index lines | 1 | Per-surface indices at one line | Same | Same | None |

## Questions For Ron

1. **Who can open files in the real programs?** One prime, one zoom and one odd-order asphere lens in OpticStudio and
   CODE V would settle most of what is unproven. OSLO EDU is free but Windows-only and limited to 10 surfaces; 140 of
   our lenses fit.
2. **Label formats as untested until someone has opened them?** The plan ships all three without a label only if
   question 1 is answered first; otherwise CODE V and OSLO carry "not yet checked in CODE V" and "in OSLO".

# Comparison Architecture

Read this for comparison mode, shared sliders, normalized scale, and compare-route synchronization.

All comparison-mode files live in `src/comparison/`, a peer module alongside `src/components/`, `src/optics/`, and
`src/utils/`.

## Modules

`npm run generate:readmes` writes the full inventory into the folder's gitignored `readme.md`; these are the modules
with cross-module contracts.

| Module | Purpose |
| --- | --- |
| `ComparisonContent.tsx` | Full comparison-mode content area. Wires `ComparisonLayout`, `SharedAnalysisDock` or the analysis workspace (desktop), and `SharedSlidersBar`; surfaces errors. Owns the pane feed store. |
| `ComparisonLayout.tsx` | Side-by-side desktop or stacked mobile comparison panels. Passes each pane its prebuilt runtime lens, the interaction flag from the shared slider bar, and the callback that publishes its analysis feed. |
| `SharedSlidersBar.tsx` | Shared focus/aperture/zoom and perspective-movement controls for comparison mode, including independent shift/tilt reset actions. |
| `SharedAnalysisDock.tsx` | Desktop-only analysis/ZOOM button dock under both panes while analysis is closed. Opening a tab opens the analysis workspace. |
| `analysis/ComparisonAnalysisPanel.tsx` | The desktop analysis workspace: tab strip, close button, and one `useAnalysisSession` per lens above the tab body. |
| `analysis/ComparisonTabFrame.tsx` | The workspace's single scroller: sticky lens A / lens B headers with live readouts over aligned two-column rows, under an optional settings band that does not scroll. On a narrow screen it shows one lens, or lens A's cells above lens B's. |
| `analysis/ComparisonAnalysisSheet.tsx` | Comparison analysis on a narrow screen: one bottom sheet with a scrolling tab strip, an A / B / Both choice and the shared sliders in a folding footer. |
| `analysis/MtfComparison.tsx` | MTF for two lenses: one `useMtfTabModel` per lens, one control row, and the MTF tab's sections as aligned rows, or one overlay chart with a difference table. |
| `analysis/SummaryComparison.tsx` | The Summary tab for two lenses: a scorecard built by the pure `analysis/scorecard.ts` and drawn by `analysis/ComparisonMetricsTable.tsx`. |
| `analysis/useLensAnalysisJob.ts` | Reads one lens's analysis result from its session, for bodies that draw both lenses. |
| `analysis/comparisonTabs.ts` | Registry of tabs that render both lenses themselves. A tab without an entry uses `analysis/FallbackComparison.tsx`: its single-lens renderer once per lens. |
| `analysis/OverlayComparison.tsx` | Shared layout of a tab drawn as lines: the fallback side by side; in overlay, one `charts/ComparisonLineChart.tsx` per quantity and a table of headline numbers. |
| `analysis/tabOverlays.ts` | Pure readers that turn one lens's analysis result into overlay series and headline values, per tab. |
| `analysis/tabComparisons.tsx` | The bodies registered for distortion, vignetting, pupils, breathing, aberrations, chromatic and coma. |
| `analysis/comparisonAnalysisStore.ts` | Per-comparison store each pane publishes its `PaneAnalysisFeed` to; the workspace reads it with `useSyncExternalStore`. |
| `useComparisonOrchestration.ts` | LensViewer integration hook: comparison mode, sticky sliders, enter/exit, and default-aperture effect. |
| `useComparisonMode.ts` | Runtime lens building, per-lens slider mapping, normalized scale ratios, and header-height alignment. |
| `useStickySliders.ts` | Sticky shared-slider state machine. |
| `comparisonSliders.ts` | Pure mapping between shared slider positions and per-lens focus/aperture/zoom values. |
| `comparisonURLSync.ts` | Compare pathname building and compare-route SEO metadata. |

## Runtime Lens Reuse

Comparison orchestration builds each displayed runtime lens once per lens key change. `ComparisonLayout` passes those
runtime lenses to `LensDiagramPanel`, and `useLensComputation` uses the supplied runtime lens instead of rebuilding from
`LENS_CATALOG`.

Single-lens mode keeps the fallback path where `useLensComputation` builds from the selected catalog lens.

Both panes' prescriptions are fetched before the comparison view names them: the compare route preloads the pair, and
a pane switch or entering comparison waits in `useAfterLensLoad` (`routing-and-content.md`, Prescription Loading).

## Pane B On Entry

`compareEntryLensB` (`comparisonReducer.ts`) decides the lens pane B opens with, for both the reducer and the toggle
that has to load it first. A mounted converter or simulated camera is compared against its own bare lens. Otherwise,
until the reader or the URL has named a lens for pane B (`LensSlice.lensBChosen`), it is the lens
`suggestComparisonPartner` (`src/utils/catalog/comparisonPartner.ts`) picks from the lens summaries: same image
format and kind, then nearest focal length, aperture and patent year. The focal length is the marketed one; a lens
with none (a patent design, a historical reconstruction) is matched by `focalLengthDesign`, which the summaries carry
for those lenses alone.

## Shared Slider Flow

Shared sliders represent a normalized comparison control surface. `comparisonSliders.ts` maps shared positions into each
lens' actual focus, aperture, zoom, and optional perspective-control movement ranges. This keeps the UI ergonomic while
preserving each lens' real optical limits; lenses without `perspectiveControl` clamp shared shift/tilt to zero.

The aperture request scale stays fixed across zoom so a selected f-number and saved URL keep their meaning.
`fNumberAtStopdown` supplies the current-zoom aperture limits for both the diagrams and comparison readouts; the slider's
end label and stop buttons end at `attainableMaxFstop`, the smallest aperture either lens reaches at its zoom. The
optional readout under the shared aperture slider is each side's paraxial working f-number at the stop
`stopSemiDiameterForFNumber` sets, or that it is unavailable and why (a folded path).
When either lens cannot reach the request, the slider labels it "Requested" and shows both actual A/B apertures;
the optional effective-aperture row adds only the close-focus correction. The common-point marker and sticky flash
follow the current zoom limits, with no common-point marker when the aperture ranges do not overlap.

The shared focus slider requests an object distance, and each traveling pane takes the focus position whose own label
reads it (`focusAtLabelDistance`), so both lenses focus on the same object and the pane readouts match the shared one.
The slider ends where the closer-focusing lens's close-end label does. On a lens that focuses past 1:1 the request
stays on the far side of the turn, and the slider's end goes to the close end.

Focus ranges include only lenses with modeled focus travel. An infinity-only pane stays at infinity and displays
"Not modeled". When either lens is finite-only, the shared control requests a reciprocal distance across the
traveling panes' combined range. Each traveling pane clamps the request to its current focus range. A fixed-focus
pane stays at its own distance at the current zoom and contributes no shared travel. The shared control is disabled
when neither pane has modeled travel.

Sticky common-point detents apply only to pointer drags. Keyboard adjustments and aperture presets select their
requested value directly and release an existing detent.

Interactive zoom changes rescale normalized focus to preserve the current labelled distance, clamping to the new
focus range. Single-lens controls do the same through `remapFocusAcrossZoom`. A slider at its close end stays there
unless a lens's authored close distance gets nearer. Zoom actions carry the adjusted focus
atomically; URL hydration omits this adjustment so saved focus and zoom restore together without reinterpretation.

## Scale Modes

Comparison mode can normalize the two panels so users can compare physical scale or framing. Scale ratios are computed
in comparison orchestration and passed into diagram panels as explicit per-panel props.

## URL Sync

Compare routes use `/compare/:slugA/:slugB`; lens identity never moves into query params. Shared sliders use the stable
`focus`, `aperture`, `zoom`, `shift`, and `tilt` params, and shared overlay/view state uses the v1 params from
`src/utils/state/lensViewUrlState.ts`: `gm`, `chr`, `ptz`, `mv`, `ad`, and `tab` apply to both panes, while selected elements
are pane-specific via `a_el` and `b_el`. Path building and compare-route SEO metadata live in `comparisonURLSync.ts`,
legacy query URLs parse through `src/utils/state/parseComparisonParams.ts`, and all URL writes flow through the one
debounced callback in `src/utils/state/useURLSync.ts`. To add a shareable field, including a pane-specific `a_`/`b_`
variant, follow `agent_docs/adding_url_state.md`.

Patent-positions mode is single-lens only. Compare panes render with `showSliders={false}`, the `pp` param is neither
read nor written on compare routes, and the flag stays in state so the stored preference survives a compare session.

Compare identity may be a hidden member of a visible lens's `opticalConfiguration` group. The selector allow-list is
the visible catalog plus those group members; unrelated hidden debug/reference fixtures remain unavailable. This makes
configurations such as TC OUT versus TC IN directly comparable without an ambiguous pane-specific `cfg` query.

Each pane can also carry a detachable teleconverter (`teleconverterKeyA` / `teleconverterKeyB`, URL `a_tc` / `b_tc`).
`useComparisonMode` builds each pane through `resolveCameraSystem()`, and `ComparisonLayout` reads the converter back
from the built lens so pane identity follows the built system. Both panes may hold the same lens: pressing COMPARE
with a converter mounted opens lens + converter against the bare lens. Changing a pane's lens clears that pane's
converter, and a swap carries each converter with its lens.

Each pane also has its own camera glass (`sensorStackA` / `sensorStackB`, URL `a_ss` / `b_ss`), so one lens can be
compared on two mounts. It follows the same rules: a lens change clears it and a swap carries it. COMPARE with a
simulated camera opens the simulation against the lens's own source prescription; with a converter mounted too, both
panes keep the camera, so the converter is the only difference.

A compare-route lens switch or swap replaces the path and query. The panes' converters and cameras travel in that
navigation, because the debounced URL writer can run before the router applies it and its query would then be lost;
`LensViewer` also reschedules the writer for the rest of the view state.

## Analysis Workspace

On desktop, opening analysis replaces both diagrams with one workspace (`analysisWorkspaceOpen` in
`src/components/layout/lensDiagram/panelModel.ts`): a one-row tab strip, sticky lens A / lens B column headers, and
aligned rows in a single scroller, with the shared slider bar pinned beneath. Zoom mode and the overlays a pane draws
over its own diagram (group movement, chromatic, Petzval, glass map) take precedence, because they need the diagrams.

Both panes stay mounted while the workspace is open. A pane in that state is suspended: it keeps
`useLensComputation` and its analysis worker, skips element outlines, cardinal elements and ray fans, renders
nothing, and publishes its analysis inputs as a `PaneAnalysisFeed`. The workspace never derives lens inputs itself.
The feed is withdrawn only when the pane unmounts; clearing it between updates would remount the tabs.

`ComparisonAnalysisPanel` runs both sessions above the tab body, so one slider drag holds and releases both lenses
together and a later presentation switch cannot restart a lens. Guards are per lens: a guarded lens shows its notice
in its own column while the other lens keeps its tab.

A tab registered in `COMPARISON_TABS` lays out both lenses itself. MTF is the first: its settings render once in the
frame's settings band, offering only what both lenses support (the zoom sweep when both are zooms, the comparison
f-numbers both can reach), with one diagnostic-estimates toggle that sets both lenses and one Copy MTF link. Its rows
are lens state, chart, details and assumptions. What stays per lens (Copy CSV and the CSV, SVG and PNG exports) is a
menu in that lens's column header, passed to the frame as `headerActions`; the stacked narrow layout has no column
headers and keeps an actions row. A lens whose chart needs infinity focus offers a button that returns the shared
focus there. With Shared axes on
(the default), both charts use the union of the two lenses' x ranges, and a crosshair on one chart reads the nearest
sample on the other. Column markers use `compareSeries` with a round marker for A and a square one for B.

A body that draws both lenses reads each lens's results with `useLensAnalysisJob`, which passes that lens's job
source to `useAnalysisJob` explicitly; `AnalysisJobContext` can name only one lens. Summary is a scorecard: metric,
lens A, lens B and lens B minus lens A, with differences below a per-unit threshold muted. Its first table comes from
each lens's `computeOpticalSummary`. Edge distortion, edge relative illumination, spherical aberration, coma span and
pupil shift are requested only once More metrics is opened, and stay empty, with the reason as a tooltip, for a
folded or finite-only lens or while shift or tilt is applied.

Distortion, vignetting, pupils, breathing, aberrations and chromatic share `OverlayComparison`. Side by side they are
the fallback. In overlay each requests its analysis per lens through `useOverlayJob`, which asks only while the
overlay is on screen, so the fallback's own tab bodies and the overlay never subscribe to one worker method at the
same time. Field positions are a share of each lens's own field, so the edges line up between lenses of different
coverage. Aberrations draws transverse spherical aberration by pupil zone and sagittal and tangential focus shift by
field; chromatic draws the lateral spread between channels. A lens behind a guard, or one whose reader reports it
unavailable, shows the reason in its column and contributes no curve. While shift or tilt is applied the lenses are
shown side by side with a note, because each lens's moved-field analysis has no axis in common with the other's.

Coma and bokeh are side by side only. Coma's detailed-fan field and its open sections are held by its comparison
body and reach both `ComaTab`s through `ComaSharedStateContext`, so the control appears once.

The strip's Side by side / Overlay toggle sets `panels.analysisPresentation` (URL `cmp=ov`, written only while
comparing with analysis open; not a stored preference). It is enabled for tabs whose registry entry sets `overlay`,
and the choice is kept while another tab is open. In MTF's overlay, `mtf/mtfOverlay.ts` puts both lenses' curves on
one axis and `mtf/MtfComparisonChart.tsx` draws them: colour and marker mean lens, solid and dashed mean sagittal and
tangential, and each plot carries two series by line weight, with further series in further plots. Image height is in
millimetres while the two reference heights agree within 1%, otherwise in percent of each lens's own.
`mtf/MtfComparisonTable.tsx` lists both lenses' values with lens B minus lens A. A lens behind a guard or an
unacknowledged data warning contributes no curve. Each lens's own chart stays mounted out of view so its warning and
its SVG and PNG export keep working. Aperture and zoom sweeps, the f/N comparison and the diffraction limit are drawn
side by side only.

Below 900px the diagrams stay stacked and live, and one launcher under them opens `ComparisonAnalysisSheet` over
the bottom 62% of the viewport; the page gains the same bottom padding so both diagrams can scroll clear of it. A
pane then runs in `sheet` mode: it keeps its ZOOM button, mounts no pill or drawer, and publishes its feed while it
goes on drawing. The sheet's A / B / Both choice sets `ComparisonFrameLayoutContext`: A and B show one lens's cells
under its header, and Both asks the tab for its overlay, or stacks lens A's cells above lens B's where it has none.
A tab's settings fold into a Settings disclosure inside the scroller. The shared sliders move into the sheet's
footer, folded to a one-line readout until opened. The A / B / Both choice and the footer are local state. Zoom mode
hides the sheet and returns the sliders to the page until it ends.

Remaining items are in `COMPARISON_ANALYSIS_PLAN.md`.

## Header Details And Vertical Space

Desktop comparison panes expose an independent Details disclosure for specifications and current optical readouts.
The lens name, mount/format links (shared with the single-lens header), patent link, and inventors remain visible.
Details default to collapsed at viewport heights up to 800px, and expanded above that height. Manual choices survive resizing and slider changes; replacing a lens resets only its
pane's choice. Mobile retains the existing header preference.

The comparison content owns vertical scrolling while analysis is closed. Each desktop diagram reserves at least 280px
and grows into additional space; analysis controls and shared sliders follow in the same scroll region. With the
analysis workspace open, the workspace body is the only scroller and the sliders sit outside it. The header measurement observes natural
content inside the alignment spacer, allowing both panes to shrink after details collapse.

Desktop comparison toolbar groups use their natural label widths, with cardinal and dimension controls side by side.
This keeps the full controls on one row at ordinary desktop widths while allowing wrapping on smaller screens.

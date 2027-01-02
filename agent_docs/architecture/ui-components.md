# UI Components Architecture

Read this for the non-obvious behavior and cross-component rules of shared controls, display components, content
components, markdown rendering, analysis drawer tabs, charts, and homepage UI. For per-folder inventories, run
`npm run generate:readmes` and read `src/components/**/readme.md`; viewer orchestration and the SVG diagram layers are
covered by [`viewer-and-diagram.md`](viewer-and-diagram.md).

> Mount interface diagram components are in `src/components/mount/` (`MountDiagram`, `MountDiagramPanel`); the maker
> and mount pages cross-link via `src/components/content/LinkListSidebar.tsx` (also used, with `#anchor` items, for
> the lens-library group-navigation sidebar), placed by `src/components/content/SidebarLayout.tsx`. See
> [`mount-diagrams.md`](mount-diagrams.md).

## Navigation And Search

- `src/components/search/CatalogSearchBox.tsx` navigates an exact lens-name/patent/author hit straight to its page and
  sends every other query to `/search?q=`. The homepage mounts it below the hero; `PageNavBar` and the viewer's
  `BreadcrumbBar` provide a persistent Search link on every other route. `/search` focuses the box when it opens
  without a query. The homepage suggestions stay a list of links: the arrow keys move focus through them and back to
  the box, and a typed character returns there.
- `SidebarLayout` is a sticky column on wide viewports (>= 1200 px) and stacks above the content on narrow ones; the
  stacked layout is the SSR/first-render default so crawlers see the links.
- Maker, mount, format, and teleconverter indexes use `LinkListSidebar` for in-page jumps to their displayed entries.
- `LensSelector` moves focus into its open panel and takes arrow keys, Enter and Escape there. Given a `filter` it puts
  a filter box above the list, matched with the catalog search's lens-name rules (`src/utils/catalog/searchText.ts`, which
  stays free of the search index so the control does not load it); given `recent` it adds a toggle that lists those
  keys. The viewer's lens pickers pass both.
- `DropdownPanel` (used by `LensSelector`) and `HelpTooltipButton` render through portals with viewport positioning and
  Escape handling; reuse them instead of adding inline dropdowns. `HelpTooltipButton` opens on mouse hover only (pointer
  events), so a tap's compatibility `mouseenter` cannot open it before the tap's click toggles it.

## Controls

Source-prescription errata remain reachable from the diagram header's Source prescription notes disclosure even
when compact specifications are closed or the companion-description feature is disabled.

Companion `*.analysis.md` content and its desktop/mobile view controls are gated by `ENABLE_ANALYSIS_VIEW`. When the
flag is disabled, individual lens pages remain diagram-only and do not load or advertise the companion markdown.

The NORMAL / DENSE / DIAGNOSTIC ray-density segmented control belongs beside the FROM ∞ / TRACKS FOCUS tracing control
in both `DiagramHeader` and `ControlsBar`. It is a preference-backed view setting, so do not add it to the breadcrumb
theme toggles or the URL query state.

The CARDINALS / DIMENSIONS overlay controls are feature-flagged by `ENABLE_CARDINAL_ELEMENTS`. Desktop renders them to
the left of the existing ray controls; mobile uses left/right arrow buttons to page between the existing controls and
the cardinal control set. The overlays never widen the diagram's z-extent: a telephoto's H/H′ can sit metres away, so
cardinal points beyond the viewport collapse into one edge label per side (one row above the pupils' `EP →` hints), and
dimension spans are cut at the edge with a chevron or, when wholly off view, become an edge label with their value.
Dimension spans sit level in a band below the drawing, clear of the surface numbers and group labels;
`cardinalDimensionBand.ts` sizes it, and `DiagramSVG` and the zoom hook both take the extended viewBox height from it.

Lens-specific aberration controls are declared by `LensData.aberrationControl`. `DiagramControls` renders them only when
present, using the data-provided label, endpoint labels, optional center label, step, and readout labels. Controls with
a center label use signed `-1..1` travel with the center/default at `0`; controls without one retain `0..1` travel.

`DiagramControls` focus/zoom sliders expose a compact MOTION action (through `SliderControl`'s action slot) only when
modeled group movement is available. Without modeled focus travel, the disabled focus control labels its far end
"Not modeled" instead of presenting a schema placeholder or production specification as a reachable focus endpoint.
Shift/tilt sliders expose independent zero-reset actions through the shared
`SliderResetButton`, which comparison mode's shared sliders reuse.

`SensorStackControl` in `TopBar` chooses the camera glass behind a pane's lens (`optics-engine.md`, Sensor Stack
Simulation). It is offered for a lens whose source lists rear plates or that has been reviewed. The button always names
what is on screen: `SENSOR: SOURCE`, the simulated thickness, a request to choose, or a warning when a choice cannot be
honoured. The panel shows thickness, layers, the basis of the numbers, assumptions, sources and the focus shift, and
returns to the source in one click. Waiting for a mount or for a glass is not an error and is not shown as one. Profile
names, evidence and sources are English data and carry `lang`. Both mount and glass choices use `LensSelector`.
The glass list filters by name or thickness and labels adapted bodies. `DropdownPanel` tracks a nested selector's
portal so choosing a row or pressing Escape in the list leaves the surrounding dialog open.

Patent-positions mode is the SLIDERS / PATENT POSITIONS group drawn by `PositionModeToggle` in `BreadcrumbBar`, ahead
of the search link and theme toggles. Below the wide breakpoint it collapses to one PATENT on/off button so the
breadcrumb trail keeps its room. It changes how the page's zoom and
focus controls behave, so it sits with the page-level switches; do not move it in with the ray toggles in
`DiagramHeader` or `ControlsBar`. It is single-lens only: the breadcrumb bar omits it while comparing.
With the mode on, `DiagramControls` hands `SliderControl` a `track` (a `StationStepper`) in place of the zoom and
focus range inputs, keeping the label, readout, MOTION action and collapsible section. The buttons are the lens's
source-published stations from `src/optics/publishedStations.ts`, labeled by `patentStations.ts`; a station list
longer than twelve collapses to previous / next. A zoom step keeps the focus row only when the target station
tabulates the same one, otherwise focus returns to infinity. The aperture slider is disabled at wide open and loses
its f-stop shortcuts, an aberration control is disabled at neutral, and shift/tilt stay live. Notes under the
buttons say what is missing (no certified close-focus row, focus not modeled, a converter mounted, modeled zoom
stations that are not source rows).

## Display And Content Components

Diagram color readouts are unavailable when any material has only a constant index: overlapping spectral rays do
not establish zero chromatic error. The inspector marks missing Abbe data explicitly and omits spectral-index rows
for that constant-index fallback.

`ElementInspector` renders its "Compare to sphere" link for aspheric elements only when the optional
`onOpenAsphericCompare` prop is supplied. `DescriptionPanel` renders lens notes through `ThemedMarkdown`'s `description`
variant. `ArticleTOC` (in `src/components/content/`) is opt-in per article via `toc: true` frontmatter.

## Analysis Drawer

The drawer is controlled by `analysisDrawerOpen` / `analysisDrawerTab` in the panels slice and covers the diagram
viewport. How it is launched depends on `AnalysisControlsMode` (`lensDiagram/panelModel.ts`), chosen in
`LensDiagramPanel`:

- `pill` (mobile, below the 900px `isWide` breakpoint): the "ABERRATIONS & DISTORTIONS" pill and the FIELD MAP and
  ZOOM buttons float on the diagram in one row that wraps on narrow phones (FIELD MAP opens the drawer on that tab); the drawer slides down with its own horizontal tab strip, which scrolls itself (never the page) to keep
  the active tab in view with a margin, and marks it `aria-pressed`.
- `dock` (desktop single-lens): `AnalysisDock` renders two rows of tab buttons and a final column holding ZOOM above
  the tab marked `dock: "zoom-column"` (FIELD MAP), in the bottom band of `DiagramViewport`, below a `position: relative` stage that holds the SVG, overlays, and drawer. The
  drawer has no tab strip and slides up over the stage, so the dock stays visible as the tab switcher; clicking the lit
  button closes it. Each button's hover/keyboard-focus tooltip is the tab's `description` (`PortalTooltip`). The dock
  unmounts in zoom/pan mode.
- `shared` (desktop comparison): a pane has no launcher and no drawer. `SharedAnalysisDock` under both panes opens the
  comparison analysis workspace, which replaces the diagrams and uses the dock's one-row `strip` variant as its tab
  switcher (`comparison.md`, Analysis Workspace).
- `sheet` (mobile comparison): a pane keeps its ZOOM button and has no pill and no drawer. One launcher under both
  diagrams opens the comparison analysis sheet (`comparison.md`, Analysis Workspace).

Tab content unmounts when the drawer is closed, preventing hidden analysis work during slider drag.

Analysis tabs use stable `src/optics/*` imports only. The temporary engine selector has been removed; do not add a
user-facing or developer-only old-vs-new selector back to analysis components.

`AnalysisDrawerContent` owns global analysis notices. It shows a folded-optics notice for `L.isFoldedOptics`, allows the
mirror-safe aberrations path, and replaces complex tabs that still assume a sequential front-to-rear paraxial model with
an explicit unsupported message. Remove a tab from the folded unsupported set only after its math uses generalized
stop/image-plane ray intersections, has fixture-backed tests, and has clear UI copy for folded image-plane conventions.

To add a tab, follow the five registration points in `agent_docs/adding_an_analysis_tab.md`. `AberrationsPanel` is a
thin container over the section components and data hooks in `src/components/display/analysis/aberrations/`; the
every tab except MTF reads its results through `useAnalysisJob`, which runs the accessor in the panel's analysis worker
and falls back to the main thread when no worker is available.

With shift or tilt, the MTF chart shows signed sensor heights along the frame's longer side and marks the
optical axis where it crosses the frame. The frequency overview compares top, center and bottom. The MTF
tab's own field map of a shifted lens offers a Shift direction choice, along the short side (the default) or
the long side; the choice is tab state like the map switch itself, not a preference or link field.

A tilted chart or a map is withdrawn while its replacement is calculated. `mtf/HeldHeight.tsx` keeps the
header, the status note, the chart and the details at their last finished height until the new result is in,
the progress row keeps its place between calculations, and the status note states unconverged counts only
for a finished result. Wrap any new block that appears with the result the same way. Tilt restricts MTF to geometric curves,
hides the diffraction-limit overlay and adds a Subject plane selector alongside the focus control. The
sensor-parallel default and the optional Scheimpflug prediction share one focus across the frame. The header
names a Scheimpflug plane by its angle to the sensor and its hinge distance J = f / sin(tilt)
(`mtfTargetLabel`). Preferences and shared links retain the selection when tilt returns to zero. The signed
chart shades heights past the plane's infinity, and the field summary counts them as "no subject". When the
plane is imaged on less than 10% of the sensor height, the chart zooms to that interval automatically. Show
full sensor restores the whole frame. With zero tilt the single-lens Field map control pairs
sagittal and tangential MTF at one frequency with an optional comparison aperture. Both it and the separate
Field Map tab use `FieldMapSvg` to clip the radial profiles to the declared rectangle. Photo orientation
rotates the projected sensor image by 180° and Sensor orientation matches the signed chart. Switching
orientation or frequency reuses the same worker result.

`MtfTab` renders one lens's `useMtfTabModel` through the section components in `mtf/MtfSections.tsx`; the comparison
workspace renders two models through the same sections. `MtfChart` and the two-lens `MtfComparisonChart` build their
curves with `mtf/mtfChartSeries.ts` and share marks from `mtf/MtfChartMarks.tsx`; `charts/useChartCrosshair.ts` holds
the pointer and arrow-key crosshair for charts read at discrete samples. `charts/ComparisonLineChart.tsx` is the
generic two-lens line chart the other tabs' overlays use. `MtfTab` defaults to the diffraction-corrected method (`diffraction`), a photopic spectrum (with a note when glass dispersion is
estimated from nd/νd, or the reference line and the reason when a glass blocks spectral sampling), best axial focus
(with an explanatory note when the lens data's plane contradicts its own paraxial focus; "Design plane (auto)" and
"Design plane (always)" remain) and the image-height view at 10 % field steps showing 10 and 30 lp/mm. The header
names the marked f-number and, when the MTF's own axial marginal ray is vignetted
(`MtfResult.axialVignetting`), the surface that clips it ("f/1.4 (axial beam vignetted at surface 14)"). Plane readouts
follow the applied focus mode: held results name their shift from the authored plane, and the inconsistent-plane
note describes a held plane as authored only when that shift is exactly zero. Each dropdown
explains its options in a mouse-hover or keyboard-focus `PortalTooltip`, also linked through `aria-describedby`; on
hover-less (touch) devices a `HelpTooltipButton` beside each dropdown gives tap access. Method, spectrum, image plane, sampling (128² or 256² cap), view, field step (10/5/2/1 %) and frequency chips
(10–50 lp/mm) persist in localStorage through `src/utils/state/mtfPreferences.ts` and `useMtfPreferences`, which
comparison panes share; the existing `tab=mtf` URL selects the tab. "Copy MTF link", beside "Copy CSV" in the action
row, copies the current page URL with an explicit versioned `mtf` bundle containing every non-default MTF
setting, including chart references and Advanced. It opens the MTF tab, preserves exact optical state, and uses the
CSV action's clipboard confirmation. Ordinary visits do not write MTF settings to the URL. A valid shared bundle
overrides stored settings for the visit and both comparison panes. Lens switches, comparison swaps and entering or
leaving comparison carry the valid bundle unchanged; navigation to other page types does not carry it.
Comparison fallback lens-title links use `buildLensNavigationUrl` with the router's `location.search` to carry only a
valid shared bundle. Server rendering receives that query through `StaticRouter`'s URL; queryless renders add no bundle.
Static prerender routes contain no query, and arbitrary comparison pairs are client-only. On the client, the browser
router supplies the address-bar query when `main.tsx` mounts with `createRoot`, replacing the static body without hydration.
"Settings from a shared link" offers "Use my settings" to remove the override, resume stored choices and keep it
absent on subsequent lens-view navigation. Opening a link never saves its settings. Changing a control updates the
visit's URL and saves only that control as a preference, leaving other shared settings visit-only.
Warning acknowledgments and diagnostic disclosures are excluded, so a fresh visit still requires its own disclosures.
Copy CSV, Copy MTF link and Export stay visible in a wrapping row below the chart caption and above the collapsible
status line, value table and field notes, with confirmation and error messages beside the actions. The row renders
before the first result, on errors and for unsupported lenses. Copy MTF link needs only the settings and page URL
and stays usable in every tab state. Copy CSV and Export are disabled, with a short reason in their titles, when no
current result is displayed, values are stale or a chart-wide blocking data warning is unacknowledged. In either sweep,
data actions require at least one sample result for the current sweep settings; the empty chart's placeholder and the
aperture view's main result do not count. Partial results remain exportable. The action row stays
outside the warning's inert regions; explicit guards keep copying data and all four downloads behind the warning.
The action row's keyboard-operable Export menu downloads "CSV — this view", "CSV — all sampled values", SVG
or PNG through local Blobs and temporary anchors. Copy CSV retains its uncaptioned image-height table in the
image-height and frequency views. The view download follows the selected chart: the image-height table with field notes, or every frequency for each shown
field, including independently selected comparison overview fields. All sampled values includes every field and
computed frequency. Both CSV downloads preserve withheld cells and opt-in diagnostic disclosure, include enabled
comparison and diffraction-limit columns, neutralize formula-capable text with an apostrophe before CSV quoting, and start with
single-cell `# key: value` context records documented in `mtfExportContext.ts`. Decode optional CSV quoting before
stripping `# ` and splitting at the first `: `; quoted context values preserve commas, quotes and newlines.
Context records the lens/source, focal length and focus station, selected/design/marketed apertures, `working_f_number`
and, at a finite conjugate, signed `magnification` and `object_distance` with its reference, method,
actual spectrum and any preferred-spectrum fallback, applied focus shift, grid cap, reference height/basis,
shared MTF link, UTC generation date, status and prescription disclaimer. Exported zoom apertures identify the
charted station's design aperture and qualify a single marketed value as catalog metadata. CSV context and the
SVG's `desc` retain every key and spectral weight with lengths rounded to six decimal places. SVG captures the
rendered chart and legend with explicit theme colors and font, plus a short, wrapped caption summarizing the lens/source, optical
station, spectrum, applied plane, grid cap, enabled overlays, diagnostic/partial status, link/date and disclaimer.
Caption apertures, focal length and plane shifts use the tab's precision; long links end with an ellipsis while
metadata keeps the full URL. Caption wrapping and link shortening preserve Unicode characters and estimate wider
glyphs as two columns; the SVG replaces XML-invalid text with U+FFFD (see the optics engine's Simulated MTF section).
PNG rasterizes the same SVG at 2× resolution and reports unsupported browser paths.
Current partial results are labelled `status: partial`; superseded results
disable downloads and Copy CSV.
Malformed bundles and unknown versions fall back to stored preferences as a whole. Image-height and frequency
requests compute 0–100 lp/mm for every field, so changes between those views never recompute.
`useMtfComputation` debounces settled inputs for 150 ms, keeps earlier curves dimmed until the new request reports progress, and cancels superseded work; the mounted tab disposes its worker
on unmount. Main results, comparisons and sweeps share two page-wide computation slots and one 64 MiB result-cache
budget, in that priority order and FIFO within each class. Queued work shows “Waiting…”. Running status names
geometry, focus search, working aperture or the current field/grid/spectral line. Visible progress follows the
100 ms worker throttle; its polite live announcement updates at most once every three seconds. In the image-height view, `MtfChart` gives each frequency a fixed `chartSeries` slot, labels curve ends,
adds marker shapes up to 21 fields and hatches heights beyond the modeled edge. Spans across pending fields use
lighter dotted lines for both axes, the comparison and the diffraction limit, with a caption explaining the style
while either aperture is computing; unavailable or undisclosed unconverged values leave gaps. Completed results
retain the regular strokes. In the frequency view, each field's main curve pair carries a distinct marker shape at
a few sampled frequencies, named and shown in the legend; no field end labels compete with the Nyquist label.
Solid sagittal, dashed tangential, thin comparison and dotted/dash-dot limit strokes retain their meanings.
Its crosshair follows the pointer or the arrow keys
(Home/End, Escape) and announces values through a polite live region. "Compare f/N" runs a second ordinary worker
request, sizing its stop with `stopSemiDiameterForFNumber` at the current zoom and scaling the entrance pupil by
the stop-radius ratio. It draws thin lines in the same slots, including faded out-of-band frequency segments when
diagnostics are disclosed. Advanced reveals a "Comparison aperture" select beside the toggle: full stops
1/1.4/2/2.8/4/5.6/8/11/16/22/32/45/64/90/128 slower than the charted f-number by more than 0.05 for rounded labels,
with the exact bound `stop <= maxFstopAtZoom(zoomT, L)`. The minimum aperture itself, where the maker states it
(at the zoom ends only, when they differ), is included when it lies in f/1–f/128,
is slower than the charted aperture by more than 0.05 and is more than 0.05 from every returned attainable full stop.
A minimum just below a full stop is included exactly, while the unattainable full stop stays excluded.
`mtfComparisonFNumbers` supplies this range to the tab, select and sweep. The stored choice defaults to f/8.
In Advanced, an unavailable stored stop disables the overlay and its toggle;
the title explains the aperture-range requirement. No other stop is substituted or stored. Advanced still lists
attainable stops, with a disabled placeholder naming the unavailable stored stop; choosing a stop stores it.
An empty range hides the select. Turning Advanced off restores the regular f/8 comparison and hides the aperture
select; turning it on restores the stored Advanced aperture. Regular f/8 availability retains the rounded-aperture
boundary.
Its progress and errors appear independently of the main result. The overlay labels its applied plane and both its
authored-plane shift and its shift from the main
aperture's plane. A persisted plane selector beside the enabled toggle defaults to "Refocus at f/N" (the selected
focus policy applied independently); "Hold the wide-open plane" waits for the main result's first partial focus
and uses that exact plane at the comparison aperture. Changing the comparison aperture or plane policy resets
diagnostic disclosure and removes superseded comparison values. `compareF8` remains the persisted overlay-on
boolean. Stored options missing `comparisonFNumber` and old shared links default to 8; version-1 link encoding adds
optional `n` for a non-default comparison f-number, preserving f/8 link bytes.
Preferences and shared links validate comparison apertures as finite numbers from 1 through 128; availability
follows the current lens and zoom's attainable-stop list.
Advanced adds the Aperture chart button. A stored sweep view returns to the last regular image-height or frequency
view while Advanced is off, without overwriting the sweep preference. Its x axis is log2 f-number, with ticks at
the exact charted aperture and then
the comparison selector's slower stops, including a distinct minimum aperture within the shared range. Frequencies
keep their fixed colors, and fields use the frequency view's marker shapes, with hollow markers for isolated
diffraction references. The Fields selector chooses one field or the center/50 %/outermost available
overview; overview waits for the charted result's final edge and keeps those fractions fixed across apertures.
The waiting message appears only while a supported main computation is pending; unsupported states and errors
show only the main explanation.
`useMtfSweep` sends ordinary requests restricted to those fields, scales both aperture radii as for the
comparison, and runs one aperture after another on one retained worker client. Progress names the current aperture
and ordinal; partial values appear immediately, with gaps for pending apertures and no provisional bridges. A failed
aperture retains its error in the table and leaves a chart gap; the queue continues unless cancelled. The
view computes only while selected, cancels on optical/settings changes and reuses the client's completed-result
cache on return. A sweep plane selector shares persisted `comparisonFocus`: the selected policy applies
independently at each aperture, or every point holds the charted aperture's applied plane. The caption states the
policy; the aperture-row value table and CSV include each applied plane/shift. Overlay controls and requests are
hidden in this view. Crosshair/keyboard readouts, the live region, diffraction references, table and exports apply
the same stable-band and diagnostic disclosure as image height. Counts cover aperture × selected field × selected
frequency points (one S/T pair each), counting a frequency beyond a converged field's stable band as unconverged.
Copy CSV emits one uncaptioned row per aperture, field and selected frequency with S/T, status, stable band, image
height, plane/shift and notes, plus enabled diffraction references. This-view CSV adds context; all sampled values
includes every computed frequency at the sweep's sampled fields. Context records `view: aperture`, the sweep policy
and each aperture's applied plane. SVG/PNG capture the rendered sweep and caption. Stored settings and v1 shared
links accept the aperture view without changing older defaults.
Advanced also offers Zoom for zoom lenses. A stored Zoom view falls back to the remembered regular view with
Advanced off or on a prime, preserving the preference. It uses the same sweep hook, series, table, point counts, exports and withholding
policy. Published infinity stations come from `publishedZoomStations`, defaulting to all authored stations; each
uses its own wide-open iris through the viewer's controls and ordinary job builder. One worker computes stations
sequentially with focal-length/ordinal progress and partial results; changes cancel work and completed requests stay
cached. It does not move sliders. Focal length uses a logarithmic axis and authored design-focal-length ticks; a
marker identifies a matching current zoom station. The worker restricts each job to center, 50 % and that station's
outermost field-step position inside its modeled edge, or the selected single field. An unavailable edge field is
retried inward with the same focus and cached fields. The selected edge fraction and mm height travel explicitly
with the sample, including a fallback to center. Each sampled value equals the ordinary tab at that station. A
declared format supplies a common reference image height; without one the series are fractions of each station's
own modeled field and the caption states that image heights differ between stations. Crosshair, table and CSV
include each station's actual field fraction and mm height, including its edge. Unreachable fields stay unavailable.
The caption states infinity, each station's own wide-open aperture and independent focus: best axial focus per
station, each station's authored design plane, or Auto's per-station plane assessment. Comparison overlay controls
and requests are hidden. A failed station shows its error in the table, leaves a chart gap and allows the queue
to continue. Both sweeps retain structured limitations per sample. Short-field coverage uses each sample's field
geometry and the ordinary tab's full field-step grid, independent of the restricted fields computed by the sweep.
One warning names the affected stations or
apertures and their limitation texts; “Show chart anyway” acknowledges the listed blocking kinds for that system.
Until acknowledged, affected samples have no values in the chart, crosshair, table, clipboard or any export,
including diagnostic estimates. Unaffected samples remain readable and notes remain listed per sample.
Advanced lists station limitations and unsupported reasons below the table. Clipboard/current-view CSV includes
each station's design focal length, zoom coordinate, aperture, fields and applied plane; all-values CSV includes
every computed frequency there.
Context records `view: zoom`, policy and station details; SVG/PNG capture the rendered sweep and caption. Stored
settings and v1 shared links preserve the Zoom view.
A persisted "Diffraction limit"
toggle (off by default, disabled with a reason for geometric MTF) draws thin dotted S and dash-dot T references:
"Diffraction limit of the same traced pupil (no aberration)". References follow the main and comparison curves'
visibility rules, including stable bands and diagnostic disclosure, and appear in crosshair readouts, the value table and
CSV columns appended after all existing columns. In the frequency view, persisted "Fields" selects Overview
(center, 50 % and outermost available field) or one computed field labelled by reference-height percentage and mm;
a saved field missing from the result falls back to Overview. Persisted "Pixel pitch" offers none or 3/4/5/6/8 µm,
marking Nyquist at 500/pitch lp/mm or labelling it with a right-edge arrow beyond the chart range. The caption and
accessible value-table caption explain that this is the pixel-grid sampling limit, not a camera or sensor MTF
prediction. These display controls reuse results without tracing.
The persisted "Advanced" toggle is off by default. It offers "Single wavelength" in the spectrum selector and, when
selected, a compact nm input (435.8–656.3 nm, 1 nm steps) and g/F/e/d/C presets. Preset labels round to whole nm but
select exact reference-line wavelengths. Turning Advanced off removes the single-wavelength option, input and presets,
and restores the last regular spectrum (photopic by default). Turning it on restores the selected Advanced spectrum
and wavelength. A native-reference choice carries no glass-data warning. The wavelength persists, travels in
version-1 share links as an additive field,
appears in export metadata and captions, and applies to both the main and comparison computations.
Advanced opens the field table with each field's grid size, largest
change between the last two grids, stable-through frequency, nonzero unresolved-flux percentage, unaimed and failed
sample counts, non-stop pupil-sampling location, notes and message. Comparison rows use their own diagnostics,
including when no comparison curve is available. With Advanced off, notes stay in the deduplicated list below the
table. Advanced adds the main aperture's field status and stable-through frequency to pointer and keyboard crosshair
readouts and their polite live region in both chart views, while comparison values retain their compact format.
Advanced also shows a compact "Focus search" table for the main aperture and enabled comparison: requested
and applied modes, applied and best-axial shifts from the authored plane, design- and best-plane scores labelled
"mean axial geometric MTF at 10–50 lp/mm", the signed paraxial-focus minus authored-plane offset and its consistency
flag. Its caption separates numerical sampling from physical accuracy. Beside it, "Conjugate and working aperture"
shows infinity or the station's distance and reference, marked and traced working f-numbers, and the on-axis
diffraction cutoff at the spectrum's first line. Finite charts add signed magnification, its absolute `1:x` ratio,
and the selected image frequencies translated to object-side lp/mm on axis by `|m|`. The comparison column uses its
own working aperture, spectrum and magnification. Superseded readouts wait for the current result. On single-lens
pages with the existing viewer dispatch, eligible finite-station buttons use `SET_PATENT_STATION` to move focus
and zoom together; the active station includes its traced ratio. Comparison panes and standalone tabs offer no
station buttons. Field notes retain the engine's method-specific
qualifications: geometric unresolved flux can carry the 2ε error bound; diffraction omitted flux has no such bound.
Advanced is independent of "Show diagnostic estimates (unconverged or unverified frequencies)" and does not disclose
withheld values. Toggling Advanced reuses computations when the effective request settings stay the same.
`resolveMtfPreferences` supplies effective settings to requests, controls, headers, comparison labels, exports and
copied links. Stored `regularSpectrum` and `regularView` remember regular choices while `spectrum`, `wavelengthNm`,
`view` and `comparisonFNumber` retain Advanced choices. Selecting a regular spectrum or view updates its memory;
regular-mode edits preserve a stored single wavelength or sweep. Older stored shapes and links infer regular choices
from non-single spectra and non-sweep views, otherwise defaulting to photopic and image height. Copied links encode
only effective settings and the Advanced flag; live shared visits retain both memories across toggles using additive
version-1 fields `b` (regular spectrum) and `j` (regular view).
`mtf/MtfControls`, `mtf/MtfActions`, `mtf/MtfFieldSummary` and `mtf/MtfValueTable` hold
the controls, result-independent actions, status counts and per-field values; an enabled comparison with values adds
aperture-labelled table rows and appended aperture-prefixed CSV columns, retaining the main columns and their order. The f/8 column
names stay unchanged; another aperture replaces only the `f/8 ` prefix, for example `f/5.6 10 lp/mm sagittal`
and `f/5.6 notes`, including diffraction-limit columns in both CSV scopes. Each aperture keeps its own physical
image heights, field statuses and stable-band disclosure; missing values stay empty in CSV. The table copies as CSV
(`mtf/mtfCsv.ts`). When
`assessMtfDataLimitations` lists a `blocking` gap, `mtf/MtfDataWarning` blurs the chart and field summary, marks them
`inert` in separate regions around the action row and covers the chart with a warning card that lists every item.
"Show chart anyway" records the blocking kinds for that lens system in `src/utils/state/mtfDataWarnings.ts` (`useMtfDataWarning`); the warning then collapses to a
`<details>` line above the chart. Non-blocking notes (source errata) never blur the chart and appear in that line
from the start. Dismissals are in memory only: they survive tab switches, reset on reload, and a kind of gap not yet
dismissed on that lens brings the card back. Worker caching, numerical status, the gap kinds and
optical eligibility are documented in [`Simulated MTF`](optics-engine.md#simulated-mtf).

## Display Overlays

`src/components/display/overlays/` holds diagram/modal overlays whose lifecycle is managed by viewer state.
`AsphericComparisonOverlay.tsx` overlays the aspheric (solid) and best-fit-sphere (dashed) profiles with an exaggeration
slider, zoom/pan, and click-to-measure sag delta; it is opened from `ElementInspector` and its state lives in
`useOverlayState`, the only overlay outside the URL-shareable panels slice. `LensGroupMovementOverlay.tsx` stacks
inferred focus/zoom/combined groups vertically, uses the fixed focus plane as x=0, and keeps unavailable modes visible
but disabled in the side radio rail.

## Shared Chart Primitives

Use `src/components/display/analysis/charts/` (`chartMath.ts` scales/ticks/paths, `SvgChartFrame.tsx` frame/axes/legend)
and the metric/empty-state rows in `src/components/display/analysis/analysisUi.tsx` before adding chart-local SVG axis or
tick math. `StandardFieldCurvaturePlot` is a compatibility wrapper around the configurable `FieldCurvaturePlot`.

## Relationship Map Components

`src/components/relationshipMap/` mirrors the mount-diagram engine/renderer split. `layout.ts` is a pure, React-free
engine that maps a `RelationshipGraph` (from `src/utils/catalog/relationshipGraph.ts`) to a deterministic,
collision-free two-ring radial layout; `RelationshipMap.tsx` renders it as inline SVG (edges, then nodes, then labels)
with `useViewBoxZoom` pan/zoom, hover edge highlighting, and colorblind-safe role shapes (circle inventor / square
assignee), turning node clicks into recenter/select callbacks rather than navigating from inside the `<svg>`.
`PatentDetailCard.tsx` is a deliberate copy of `AuthorPage`'s local `PatentCard` whose party names recenter the map
instead of linking out. The page owns URL `focus`, inventor view, and exploration filter state. Inventor maps offer
Relationships, Assignees, Timeline, Co-inventors, and Evidence lanes; assignee maps keep the original ego graph.
The original renderer mounts when first selected, then stays mounted with gestures suspended in other views to preserve
its camera. Opening another view directly avoids computing a hidden map layout.

The catalog-wide `/relationships/universal` route uses `src/utils/catalog/universalRelationshipGraph.ts` and the pure
`universalLayout.ts` engine; `isRelationshipMapLens` leaves out hidden lenses and literature reconstructions
(`source.literature`). Connected components are partitioned into corporate-family hubs and standalone assignees
regardless of patent count (a family needs eight assignment edges or two patent-holding names not already held by a
stronger family, and a family whose names are all held elsewhere joins that neighborhood instead of forming its own;
networks without assignees fall back to the highest-degree node); shared inventors never absorb a small assignee into an unrelated hub. Each node joins its nearest
deterministic hub in capacity-limited local rings, except that an inventor joins the hub holding most of their
assigned patents (newest patents break ties) and an unassigned patent follows its inventors; the neighborhoods are contracted into a hierarchical-affinity hub
graph. Center, orbit, and angular-neighbor selection use lexicographic priority: corporate-history edge count, then
unique cross-neighborhood patent count, then neighborhood node count. `UniversalRelationshipMap.tsx` renders halos
inside each disconnected-network boundary, keeps every edge at its edge-kind brightness within and between
neighborhoods, curves cross-neighborhood edges, draws highlighted edges above the background, and draws nodes above
both boundary layers. Labels are placed in screen space by `universalMapGeometry.ts` (`placeUniversalLabels`): a fixed
on-screen size at every zoom, no overlaps (the overview panel and network captions count as obstacles), and priority
for the selection, the hovered node, the selection's neighbors, then hubs, so hub names read at Fit all. Nodes, edges
and labels outside the viewport are culled except the selection and its highlighted edges. Arrow keys move a roving
tab stop to the nearest node in that direction; Enter or Space selects it. Non-patent catalog models use distinct
`lens` and `maker` nodes with `catalog-maker` edges derived only from an explicit lens `maker` field, except that a model
with `source.issuer` joins that organization's assignee or organization node instead; these edges do not count as patents,
corporate history, or corporate affinity. A maker hub listed in `makerCorporateFamilies.ts` also takes a sourced `family`
edge to the corporate family its patent assignees share (KMZ), so its models sit in that network. Maker hubs center their models, and details link to the model and maker pages.

`UniversalMapSearch` searches only graph nodes and uses the shared portal dropdown with combobox keyboard semantics.
`src/utils/catalog/universalRelationshipSearch.ts` normalizes names and compact patent numbers, ranking exact matches,
prefixes, then reordered word matches with deterministic catalog sorting. A patent also matches the names of the
catalog lenses taken from it. The dropdown shows at most eight results;
Enter selects the highlighted or first result and never navigates to a search page; it is ignored during text composition.
Escape, outside interaction, and Tab dismiss it; selection clears the query and retains input focus.
Search selection opens the existing details and issues a numbered focus request; the renderer measures its SVG and
centers at readable magnification through `useViewBoxZoom.centerOn`. Requests are consumed once, including repeated
requests for the same node, so subsequent pan/zoom gestures remain under the visitor's control.
The navigation controls overlay the map's top-right corner at every width: icon buttons for bounded zoom, fit-all,
readable selection centering, and full screen, then the emphasis and overview toggles (on phones, outside full screen,
the toggles sit in a row under the map box so the overlay stays one row). Labels and network captions treat
the panel as an obstacle; fitting the viewport leaves selection and details intact. The map box height follows the
network's aspect ratio within 320 px to `min(70vh, 760px)`. On coarse pointers the map opts into
`useViewBoxZoom`'s `touchGesture: "two-finger"`: one finger scrolls the page (a brief hint says to use two) and two
fingers pan and zoom; other diagrams keep the one-finger default. Full screen is a fixed `role="dialog"` overlay
(z-index 1000, `aria-modal="true"`) with one-finger pan, page scroll lock, Escape, and focus returned to its toggle; it refits on entry and
exit, ends when the view goes inactive, and stops above a page panel named by `fullScreenBottomInset`. Each node has
an invisible hit circle of at least 12 screen pixels radius (22 on coarse pointers), and its label also selects it.
The page passes selection details as `belowMap`, rendered under the map box, or floating over its bottom-left corner
in full screen. The legend starts folded on phones.
While full screen, the map walks ancestor siblings up to body and makes background subtrees `inert`, descending
branches that contain a `data-map-companion` sheet so it stays operable. It tracks only newly inert elements and
restores those on exit or unmount, preserving pre-existing inert state. A DOM observer updates this boundary as the
sheet mounts or closes; Tab wraps through the overlay and sheet together. Escape in the sheet collapses, then closes
it without also exiting full screen; the sheet remains non-modal.
Universal detail cards use the same selection/focus path for related patents, inventors, assignees, organizations,
and families. Explicit focused-map and source links remain available. Keyboard navigation between cards focuses the
replacement heading without scrolling; pointer navigation leaves page focus alone.
The page owns selection history and camera intent; see [Routing and content](routing-and-content.md#pages-and-routes)
for the fragment, hydration, and Back/Forward contract.
The optional connection emphasis uses memoized adjacency to retain the selected node, its immediate neighbors, and
incident edges at normal opacity while multiplying other node/edge opacity by 0.15. Hover does not change membership,
all elements remain operable, and clearing selection temporarily suspends emphasis without forgetting the toggle.
`UniversalMapOverview` reuses the same layout for a cached simplified scene and shows the visible viewport measured
through the main SVG's inverse screen transform (`useSvgViewport` / `svgCoordinates`). Click/tap centers without
changing selection or zoom; double-click centers and doubles the zoom; arrow keys pan and Home fits the map. The
overview sits inside viewports at least 600 CSS pixels wide (and in full screen); below that it sits under the map and
starts hidden. A local toggle keeps the reader's choice. It does not run another layout or filter the graph.

The universal page likewise retains the original Network view after its first use while offering Neighborhoods, Trace connections, Inventor affiliations,
Company bridge, Affiliation matrix, Company chords, and Evidence lanes. Its width class (`widthClass()` on the measured
catalog row) starts as desktop for the server and first client render. Phones get a native view select (in the shared
`ViewChoices`, so inventor maps get it too), a two-line intro with More/Less, the Network note behind "How to use the
map", and details in `UniversalDetailSheet`: a fixed bottom sheet (z-index 1001, above full screen) whose collapsed row
shows the name, a one-line summary, Details, and close, and which expands into a non-modal dialog holding the detail
card. Escape inside it collapses, then closes it. A bare phone visit opens Neighborhoods, chosen once after measurement
(see [Routing and content](routing-and-content.md#pages-and-routes)). Tablet and desktop show details through
`belowMap` in the Network view and under the other views.
`UniversalNeighborhoodSummary` lists one card per layout hub cluster (`universalNeighborhoods.ts`), largest first by
patent and model records, filterable by the anchor or a member company name. Cross-neighborhood edges become patent
(weighted by distinct patents), corporate, or catalog bridges. A card hands its anchor to the Network view in one
history entry (view, selection, and focus request together). With an empty filter, the measured-width list starts at
12 cards on phones (below 560 CSS pixels), or 24 on tablet and desktop; a selected neighborhood beyond that cap is
appended. Show all / Show fewer retains the reader's choice across view changes; expansion focuses the first newly
revealed card. Filtering shows all matches and hides the toggle. Measurement starts at desktop width for matching
server and first-client markup.
`UniversalConnectionTrace` uses `universalConnectionPaths.ts` to find shortest paths over undirected traversal of the
original edges, with an option to exclude corporate records. A BFS predecessor graph retains alternate shortest routes;
bounded enumeration returns at most five plus a truncation indicator. The path diagram opens the same detail cards,
and the evidence list describes each edge in its recorded direction with dates and sources.
`inventorAffiliations.ts` projects authorship and assignment through each distinct patent into inventor–assignee links;
corporate relationships and catalog makers never imply work attribution. Joint assignments count once for each assignee,
while percentages use the union of an inventor's assigned patents. Unassigned patents remain separately counted.
`inventorAffiliationLayout.ts` places company anchors around a circle and inventors at patent-count-weighted centers,
with deterministic collision offsets and a spatial grid. `InventorAffiliationMap` starts with multi-assignee inventors,
offers organization and single-assignee filters, retains all ties of matching inventors, and shows exact counts and
supporting patents. Its zoom/pan uses `useViewBoxZoom`; the comparison table provides a text route to every shown inventor.

`relationshipCatalog.ts` lazily shares one graph and analysis across routes; the ordinary focused map does not request it.
`relationshipInsights.ts` indexes unique authorship evidence, inventors, assignees, unassigned patents, and company pairs,
reusing the same affiliation projection in every view. Matrix rows cache cell counts and sort weights; chord geometry
does not rerun on hover. `useRelationshipViewParams` reads and patches the router fragment for each view's controls.
`CompanyRelationshipViews` offers a two-company bridge (inventor position and line thickness weighted by patent counts),
a paginated inventor-by-assignee matrix (counts or shares), and undirected company chords (distinct shared inventor
records per pair). Matrix and chord views allow up to eight selected assignees. Chord arc sizes count pair incidences,
not unique people; the pure `companyChordLayout.ts` allocates equal-width ribbon endpoints and separates labels.
`InventorRelationshipViews` compares the selected inventor's assignees, plots patents by recorded year and company,
and groups direct collaborators by their most frequent recorded assignee. Timeline playback advances the cutoff only
after an explicit Play action, filters a cached lane layout, and cleans up its timer. Undated patents stay in a separate list.
The co-inventor graph includes all coauthorship among the displayed collaborators; a complete direct-collaborator list
remains available beyond its 6/12/24-person diagram limit without building a second graph for that list. Edge assembly
visits the displayed inventors' patents only. The pure `coInventorLayout.ts` reserves space for each name;
node rings divide patent–assignee incidences while evidence lists retain exact patent counts and shares.
`RelationshipEvidenceLanes` is shared by both scopes: inventor maps fix the person, while the universal view provides an
inventor selector. Joint assignments occupy one patent node with connections to both assignees; bounded diagram lanes
are accompanied by complete supporting-patent lists. All views, including the affiliation map, reuse `PatentEvidence`,
which mounts patent buttons when its disclosure opens. They share the patent inspector and existing theme tokens.
Company views link to the focused inventor with the chosen company pair retained. These projections describe catalog
patent attribution, never employment, formal teams, contracts, or inferred technology transfer.

## Markdown Renderer

`ThemedMarkdown` has an `article` variant (heading IDs, React Router internal links, special image renderers, GFM,
math, table styling) and a `description` variant (compact typography, themed colors, GFM, math, safe external links).
Keep article-specific behavior in the renderer rather than duplicating markdown component maps in pages.

## Lens Builder

`LensBuilderPage` owns the client-only `/lens-builder/` route. `ENABLE_LENS_BUILDER` is on in every build and gates
both the route and the homepage `QuickNavCards` card (badged "New"); remove the flag and inline both once the release
settles. That card is its only navigation entry; it has no sitemap entry and declares noindex/nofollow.

`SingleLensContent` accepts an optional side panel, a prebuilt `RuntimeLens`, `showPhotoSearch={false}` (threaded
through `LensDiagramPanel` to `DiagramHeader`, which hides the Flickr link for drafts) and `highlightElementId`. The
builder uses the slot for a 65/35 split at 900 px and stacks the editor below the diagram on smaller screens, under the
static pages' `PageNavBar` breadcrumb ("Home / Lens builder") whose theme toggles dispatch into the builder's own
`useLensState`. Those contexts keep sliders and the analysis drawer working without URL slider updates, and
`usePreferences` persists theme and ray toggles as the viewer does. Builds debounce for 250 ms; invalid drafts retain
the last successful runtime lens. Storage failures are ignored, autosave restores unfinished geometry, and replacing a
modified draft from the toolbar requires confirmation. `?from=<catalog-key>` and the toolbar picker copy authored data
for `PUBLIC_CATALOG_KEYS` only (hidden fixtures and withheld lenses stay out); the parameter is then removed from the
URL so a reload restores the autosave instead of asking again. Autosave stores the built draft from an effect, so only
a draft the diagram has rendered is kept, and `src/lensBuilder/untrusted.ts` bounds the numbers that drive per-render
work (`layout` scale, `maxInteractions`).

"Copy link" (`ShareLinkControl`) encodes a valid draft into `/lens-builder/#lens=<version>.<payload>` through
`src/lensBuilder/share/shareLink.ts`. The fragment is never sent to a server, so nothing is stored and the draft stays
out of logs and analytics; for the same reason the page title never names the lens. Each released encoding is frozen in
its own folder and fetched only when a link needs it (`agent_docs/adding_a_share_link_version.md`). Links leave out the
explanatory notes a catalog copy brings along (`src/lensBuilder/share/notes.ts`); JSON Export keeps them. The link is shown in
a field, with its length, in case the browser blocks copying, and goes away with the next edit. Past 2,000 characters
the control points to JSON Export, because chat apps cut off or refuse long messages.

A `lens` fragment renders `SharedLensPreview` in place of the editor: the full-width viewer under a notice that a visitor
made the lens and nobody checked it. The decoded text passes the same `parseUntrustedDraft` gate as an import, and the
preview leaves out the citation's outside link. It never touches the autosave. "Edit a copy" hands the shared draft to the
editor, after a question when the autosave holds more than the untouched template (`hasSavedWork`); Back returns to the
preview. `BuilderFrame` and `useBuilderViewer` hold the page chrome and viewer state both share.

The editor pane is an optical train read from the object (top) to the image (bottom), built on the element model in
`src/lensBuilder/elementModel.ts` (its doc comments are the contract). `BuilderEditor` derives the model from the draft
on each change; `OpticalTrain` applies every edit as a pure model operation and writes it back with
`applyElementModel`, so rebuild, autosave and export only ever see a V2 draft. Model refusals (`BuilderEditError`) and
other action errors appear in a sticky alert at the foot of the pane. A draft the model cannot show (folded paths,
media, spans, no single air stop, non-contiguous media) lists the reasons in place of the train and opens Advanced
JSON once.

- `GroupCard`: one card per air-separated group. An element block holds its name and description, the material chip,
  centre thickness, front/rear R with an ∞ toggle, Ø per surface (2 × semi-diameter, with a link toggle that sets every
  surface of the group), an aspheric disclosure per surface (conic and even terms; odd orders folded) and a computed
  shape and paraxial focal-length readout. A cemented card stacks its element blocks around each shared junction
  ("Cemented junction", with Split) and carries group move/delete plus per-element removal. An element's V2 `type`
  follows its computed shape on edits unless the author's type already differed from it.
- `OpticalTrain` gap rows: "Air gap after L1" between items and "Back focus to image" last, with Cement (between two
  groups on a fixed gap), + Element and, without a stop, + Stop. A prime's focus-scheduled gap edits every keyframe
  through `setGapSchedule`; zoom and aberration-ring schedules are read-only with a jump to Advanced JSON. The air
  stop row shows Ø as auto, because the engine sizes the air stop from the f-number or station schedule.
- `MaterialPicker`: the chip (glass, nd, νd, vendor when the catalog name resolves) opens a popover beside the pane, or
  under or over the chip on phones, with Search (common-glass row, name matches, nearest to the current nd/νd), a
  `GlassMap` nd–νd scatter of the catalog (vendor filter, click or arrow keys plus Enter; touch taps only move the
  cursor and Pick confirms) and Custom nd/νd with nearest matches. Escape closes it and returns focus to the chip.
  Elements with native spectral data must be reconciled in Advanced JSON before a new glass is chosen.
- Diagram link: hovering or focusing an element block sets `highlightElementId`, which `LensDiagramPanel` puts ahead of
  its own hover and selection; clicking an element in the diagram selects it as usual, and the matching card is marked
  (`aria-current`) and, on wide screens, scrolled into view.

Every input's accessible name includes its element (`L2 front radius`, `L2 thickness`, `Air gap after L2`,
`L2 material`, `L2/L3 junction radius`). `CommitInput` commits on blur or Enter, keeps refused text, rounds mm values
for display and reveals the exact value on focus, so an untouched field never rewrites authored precision.
`BuilderTouchContext` raises fields to 16 px below the wide breakpoint so iOS does not zoom.

The form also edits identity, aperture, close focus and vertical fill. Source (including `errata`, `omissions` and
`sdSource`), catalog, zoom/focus schedules, rear plates and all other authored fields survive edits and JSON transport.
Omission surface labels follow insertions, moves and renumbering; deleted surface references are removed,
and entries with no remaining surfaces are dropped. Splitting a cemented junction carries its omissions to both
resulting surfaces because both inherit its shape. Explicitly removing an existing asphere also removes that
surface's coefficient, term and equation omission references: a deliberately spherical surface needs none of those
assumptions. A spherical stand-in that already lacks an asphere keeps its declarations through unrelated edits.
The input gate requires known omission kinds, non-empty notes and non-empty lists of unique, existing surface labels;
`sdSource` accepts `source-table`, `figure-measured` or `heuristic`. `.data.ts` export prints the house root-level
type import, header, `const LENS_DATA = { ... } satisfies LensDataV2Input` and default export, using canonical group
order. It retains authored values, not original source comments; it does not import conversion-only optics code. The
built-in triplet is a synthetic teaching design with catalog N-BK7/N-F2 glasses, approximately 49 mm EFL at f/2.8,
declared 135 full frame so field-dependent analyses chart to a real format corner.

## MTF numerical presentation

Normal charts, crosshairs, tables and CSV show only converged fields within their reported stable frequency band.
Rows and status counts remain visible for omitted estimates. The explicit diagnostic disclosure includes unconverged
and unverified-frequency values, and labels exports accordingly. It resets when numerical request settings change,
while chart view/frequency selections retain the disclosure without starting another worker computation.
Stale results identify their previous settings and cannot be exported. The production sampler, cap and convergence
criterion remain owned by the optics engine; presentation never upgrades an unconverged result.

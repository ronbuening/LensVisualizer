# Comparison Analysis Plan

Open work to turn comparison-mode analysis into one shared workspace: controls once, one scroll, lens A and lens B
aligned on the same axes, and the shared sliders always in reach. The current comparison architecture is in
`agent_docs/architecture/comparison.md`; the analysis drawer is in `agent_docs/architecture/ui-components.md`. Stages
follow the per-item template in `FEATURE_ADDITION_PLAN.md`; expand a stage into the full template in its PR before
starting it, and delete its section here when it merges.

Mockups are static SVGs in `agent_docs/mockups/comparison-analysis/`. Their numbers are illustrative and their colours
are placeholders for the theme tokens named below.

## Why

Comparison mode drives both lenses from one slider bar, but analysis is still built per pane:

- Each `LensDiagramPanel` mounts its own `AnalysisDrawer` over its own diagram. Open and active-tab state are global, so
  both drawers open on the same tab, each with a full copy of the tab.
- MTF settings live in one page-wide store (`useSharedMtfPreferences`), yet the whole control block renders in both
  panes. The second block is a duplicate: changing either one changes both.
- Each drawer's content scrolls on its own inside a box as short as 280px, nested in the page scroller. Reading the
  same table row for A and B means scrolling twice.
- Every chart scales to its own lens. No chart carries both lenses, and there is no lens A / lens B colour.
- The shared slider bar is the last child of the page scroller, so it scrolls away while charts are being read.

## Decisions

- Side by side is the default presentation; Overlay is a toggle.
- On desktop the diagrams are hidden while the workspace is open; the workspace takes the whole content area.
- The compare scorecard (F4) is the Summary tab in comparison mode, not a block below the diagrams.
- Panes publish their analysis inputs to a comparison-scoped store and the workspace renders both lenses. Portals were
  rejected (two React subtrees cannot share an axis or draw one overlay chart). Lifting `useLensComputation` out of the
  panes is deferred: it rewrites the closed-state slider hot path, and the published feed type leaves it open as a
  later drop-in.

## UI Specification

### Desktop, analysis closed

Unchanged: two diagrams side by side, the shared analysis dock beneath them as the launcher, shared sliders below.

### Desktop, analysis open: the workspace

![Side-by-side MTF workspace](agent_docs/mockups/comparison-analysis/01-desktop-side-by-side-mtf.svg)

Top to bottom, between the viewer chrome and the slider bar:

1. **Tab strip (fixed).** The ten analysis tabs in one row, the presentation toggle (`Side by side | Overlay`) and a
   close button. The toggle's Overlay half is disabled on tabs without an overlay and while either lens is guarded.
   Closing (the button, Escape, or the active tab) returns the diagrams.
2. **Control row (fixed).** The active tab's settings, rendered once. For MTF: frequencies, spectrum, chart view,
   sagittal/tangential, the Shared axes toggle, Copy link, and a More settings disclosure for the rest. Options that
   depend on the lens are merged: comparison f-numbers are the intersection of both lenses, a zoom sweep is offered only
   when both are zooms, slow field steps apply when either lens needs them. Tabs with no settings show no row.
3. **Column headers (sticky).** One per lens: colour chip with a marker shape (A circle, B square), lens name, and live
   effective focal length, f-number and focus distance. These readouts replace the feedback the hidden diagrams gave,
   and they show each lens's actual value when the shared slider asks for something a lens cannot reach. A `⋯` menu
   holds what must stay per lens: Copy CSV and Export SVG/PNG.
4. **Aligned rows (the one scroller).** A two-column grid whose rows are the tab's sections, so section N of lens A is
   always beside section N of lens B: chart, field summary, value table, assumptions. Collapsing a row collapses both
   sides. Charts in a row share a union axis domain so their shapes are directly comparable; Shared axes (default on)
   releases the union when one lens flattens the other. Hovering either chart moves a linked crosshair on both.
5. **Slider bar (pinned).** The existing shared bar, moved outside the scroller. Sticky detents and limit flashes are
   unchanged. One "updates when the slider stops" badge covers both lenses.

Both panes stay mounted but render-suspended while the workspace is open, so workers, element selection, zoom state
and the Details disclosure survive closing it.

### One lens guarded

![One lens guarded](agent_docs/mockups/comparison-analysis/04-one-lens-guarded.svg)

A guard applies to one lens, so it occupies one cell: the notice replaces that lens's chart, states the reason, and
offers the fix when there is one (for MTF off infinity, a button that returns focus to ∞). The lens's other rows show
dashes. The other lens keeps charting. Overlay is disabled until both lenses chart.

### Overlay presentation

![Overlay MTF](agent_docs/mockups/comparison-analysis/02-desktop-overlay-mtf.svg)

Each row becomes one full-width chart carrying both lenses. The column headers collapse into a single legend line.

- Colour means lens, from a new `compareSeries` token pair defined in all four themes; every series also carries its
  lens's marker shape so the pair survives greyscale and colour-blind viewing.
- Solid and dashed stay sagittal and tangential. Frequency moves from colour to line weight plus an end label. Two
  frequencies share a chart; more become one small chart per frequency.
- One crosshair reads lens A and lens B at the same x. Tables gain a Δ (B − A) column, muted below a threshold.
- MTF x-axis: millimetres when the two reference image heights agree within about 1%, otherwise percent of each
  lens's reference height, with both heights named in the caption. Frequencies are never rescaled between formats; the
  caption says that lp/mm is not format-equivalent.
- Offered for: MTF image-height and frequency views, distortion, vignetting, pupils, lateral colour, longitudinal
  colour, field curvature, astigmatism, spherical aberration, breathing.
- Side by side only: MTF f/N comparison and sweeps, coma, bokeh, and the chromatic field plots (colour already means
  wavelength there).

### Summary tab

![Summary scorecard](agent_docs/mockups/comparison-analysis/03-summary-scorecard.svg)

In comparison mode the Summary tab is a scorecard at the shared slider state: metric, lens A, lens B, Δ (B − A).
First rows: effective focal length, effective f-number, total track, back focal distance, half-field angle, focus
breathing, telephoto ratio. Heavier rows (edge distortion, edge relative illumination, spherical aberration, coma
span, pupil shift) sit behind a collapsed More metrics row and compute on expand. A guarded lens shows a dash with the
reason in a tooltip. No presentation toggle on this tab.

### Mobile (below 900px)

![Mobile sheet](agent_docs/mockups/comparison-analysis/05-mobile-sheet.svg)

The diagrams stay stacked and live. One bottom sheet replaces the two 42vh drawers and their two tab strips:

- tab strip, scrolling horizontally;
- an `A | B | Both` segmented control: A and B show one lens's column full width, Both is the overlay where the tab
  supports it and stacked A-then-B rows where it does not;
- the control row once, behind Settings;
- one scroll for the whole sheet;
- the shared sliders as a sticky footer that collapses to a one-line readout.

Each pane keeps its zoom button; the per-pane analysis pill goes away.

## Stages

Each stage ships something usable on its own. Tests go into the existing comparison and analysis suites on synthetic
lenses (`agent_docs/architecture/testing.md`); every stage adds a changelog entry and updates the architecture docs
it changes.

### S1. Workspace shell

- [ ] Effort: L

Ships: hidden diagrams, pinned sliders, one scroller, sticky column headers with live readouts, per-lens guard cells.
Every tab renders through a fallback: the existing tab renderer twice, in the aligned two-column frame.

- New under `src/comparison/analysis/`: `comparisonAnalysisStore.ts` (per-side feed read with
  `useSyncExternalStore`), `ComparisonAnalysisPanel.tsx`, `ComparisonTabFrame.tsx`, `comparisonTabs.ts`
  (`COMPARISON_TABS: Partial<Record<AnalysisTabId, { overlay: boolean; Body }>>`, empty at this stage).
- New `src/components/layout/lensDiagram/useAnalysisSession.ts`, extracted from `AnalysisDrawerContent.tsx` (snapshot
  hold, prepared state, request, job source, guards). `AnalysisDrawerContent` becomes a thin wrapper so single-lens
  output is unchanged; the workspace calls the hook once per lens.
- `LensDiagramPanel.tsx`: `suspended` prop (ray flags off, no header measuring, nothing rendered) and a memoised feed
  published only while comparing with analysis open. `useLensComputation.ts`: skip diagram geometry while suspended.
- `ComparisonLayout.tsx`, `DiagramViewport.tsx`: shared analysis mode at all widths; the pane no longer mounts a drawer
  in that mode. `ComparisonContent.tsx`: flex column with the workspace as the only scroller and the slider wrapper
  outside it.
- `useAnalysisJob.ts`: optional explicit job source, so one component can read both lenses.

Gate: `npm run benchmark:slider-drag` compare scenarios hold the `SLIDER_RESPONSIVENESS_PLAN.md` targets (heavy
comparison tick at or under 10 ms, no task over 50 ms) with the workspace open and closed.

### S2. MTF side by side

- [ ] Effort: M

Ships: MTF controls once, aligned rows, shared x domain, column actions.

- Extract `useMtfTabModel` from `MtfTab.tsx` as a zero-diff refactor, then add `MtfComparison.tsx` as the first
  `COMPARISON_TABS` entry.
- `MtfChart.tsx`: optional `domain` and a controlled crosshair. `charts/chartMath.ts`: `ChartDomain`, `unionDomains`.
- `compareSeries` theme token in all four variants (`agent_docs/theme_tokens.md`).
- `agent_docs/adding_an_analysis_tab.md`: the optional comparison registration step.

### S3. Overlay and URL state

- [ ] Effort: M

Ships: the presentation toggle, `cmp=ov` in the URL (omitted at the default; written only while comparing with
analysis open; `agent_docs/adding_url_state.md`), and the MTF overlay chart.

- `analysisPresentation: "side" | "overlay"` in the panels slice; not persisted to localStorage.
- New `mtf/MtfComparisonChart.tsx` on series builders moved out of `MtfChart.tsx`; new `charts/useChartCrosshair.ts`.

### S4. Summary scorecard

- [ ] Effort: M

Ships F4 as the comparison Summary tab: pure `scorecard.ts` (rows, Δ = B − A, per-metric thresholds),
`ComparisonMetricsTable.tsx`, `SummaryComparison.tsx`, fed by `computeOpticalSummary` once per lens through the
existing analysis job. Moves F4 to "Already Shipped" in `FEATURE_ADDITION_PLAN.md`.

### S5. Mobile sheet

- [ ] Effort: M

Ships the single bottom sheet with `A | B | Both`, settings once, and the sticky slider footer. The A/B/Both choice
and the footer collapse are local state, not URL state.

### S6. Remaining tabs

- [ ] Effort: M each, one PR per tab

Order: distortion, vignetting and pupils on a generic `charts/ComparisonLineChart.tsx`; then aberrations, breathing
and chromatic; coma and bokeh last, side by side only. On conversion, per-lens local state that should be shared moves
to the tab body: coma's detail field, section collapses, the MTF diagnostics toggle.

## Constraints

- One consumer per analysis worker client and method: a second subscriber starves the first. Per-lens data hooks are
  called once, above the side/overlay and A/B/Both switches.
- MTF model hooks stay mounted across presentation changes. Each owns a worker client that is disposed on unmount, and
  the page budget is two concurrent jobs, so remounting discards the cache and recomputes both lenses.
- The workspace never re-derives lens inputs; it reads what the pane's `useLensComputation` published.
- Folded-system and finite-focus guards stay per lens and keep their current rules.

## Open Questions

- Keep the workspace open when lens A changes? Today `SET_LENS_A` closes the drawer and `SET_LENS_B` does not.
- Is line weight plus end label enough to tell two MTF frequencies apart in overlay, or should overlay always use one
  chart per frequency?
- How common are half-guarded pairs (finite-only lens against an ordinary one, folded against refractive)? If they are
  the usual case, overlay earns less than side by side and S3 can follow S4.
- Overlay export (one SVG with both lenses) is not planned; export stays per lens.

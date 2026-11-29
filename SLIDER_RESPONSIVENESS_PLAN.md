# Slider Responsiveness Plan

Plan for removing lag and visual desync while dragging the focus, zoom, aperture, shift and tilt sliders. Status:
**proposed, awaiting review** (2026-11-29). Nothing below is implemented. Items follow the per-item template in
`FEATURE_ADDITION_PLAN.md`; expand a terse item into the full template in its PR before starting it.

Status legend: `[ ]` open · `[x]` done · `[-]` rejected (keep the entry, note why).

## Summary

Three separate problems were measured, in this order of user-visible impact:

1. **Element outlines animate, their markers do not.** Every glass `<path>` carries `transition: "all 0.12s"`
   (`src/components/diagram/DiagramElementLayer.tsx`). Chromium and Firefox treat SVG `d` as a CSS property, so each
   geometry change starts a 120 ms interpolation of the outline, retargeted on every tick. Asphere strokes, "A" labels,
   surface accents, rays and the stop have no transition and jump at once. During a zoom drag 18 of 20 outlines on the
   Sony FE 24-70 GM II were mid-animation on every sampled frame, with the drawn outline 11 px behind its own `d`
   attribute. This is the detached-marker bug, and it also makes the glass itself trail the slider by up to 120 ms,
   which reads as lag on any lens where most elements move. The declaration dates from 2026-03-18 (`e17061191`).
2. **An open analysis drawer runs a full analysis pass on every tick.** `useDeferredValue` postpones the pass but
   cannot interrupt it, so it lands as one blocking task between input events: 30 ms per tick on the Sony zoom drag
   and 61 ms per tick on a PC-Nikkor 19mm tilt drag (a long task over 50 ms on every tick), then 100–230 ms at drag start
   and release when the quality switches.
3. **The diagram path itself does work nobody sees.** With the drawer closed, a format-corner chief-ray search runs on
   every focus/zoom tick (about 30 % of the tick). In chromatic mode the LoCA inset solve and hidden monochrome fans add
   more. Comparison view doubles all of it and never signals a drag to the panes. On a 120 Hz display (8.3 ms per
   frame) the chromatic and comparison cases already exceed the frame budget on an M4 Pro; at 4× CPU throttle every
   heavy-settings tick is a long task.

Why it has been getting worse: the per-tick field-limit search arrived on 2026-09-25 (`57c862ea7`), Tracks Focus became
the default on 2026-09-22 (`45d9d6900`), and the chromatic readouts gained real-stop aiming and four-channel zone
selection on 2026-10-27 (`d04df7c19`, `27dfefbf5`, `d804a8ca1`). Under `npm run dev` the closed lens selector also
rebuilds one row per catalog lens on every tick (2.5 ms of an 11 ms dev tick, growing with the catalog); in a production
build that costs 0.15 ms.

## Measurements

Method: unminified `vite build` of `0e3273e6b`, served with `vite preview`; Chromium 1223 headless through Playwright,
1440×900, Apple M4 Pro. A drag is 40 `input` events on the real range input after `pointerdown`, each followed by two
animation frames. "Sync" is the time inside `dispatchEvent` (React render and commit), median of ticks 9–40. Style,
layout and paint are trace totals over the 40 ticks. Long tasks come from `PerformanceObserver`. Headless Chromium does
not rasterize to a display, so GPU and raster cost are not in these figures. "Heavy settings" means chromatic R/G/B/V,
diagnostic ray density, off-axis rays, pupils and all cardinal marks.

Sync time per tick, ms (median, with the maximum in brackets where it matters):

| Case | Zoom | Focus | Aperture | Shift | Tilt |
| --- | --- | --- | --- | --- | --- |
| Sony FE 24-70 GM II, default | 4.1 | 4.1 | 1.2 | | |
| Nikon PC 19mm f/4E, default | | 4.3 | 1.2 | 2.5 | 3.1 |
| Fujifilm GF 20-35, default | 3.5 | 4.1 | 1.2 | | |
| Compare Sony + GF, default | 4.6 | 7.6 | 1.3 | | |
| Sony, heavy settings | 9.7 (14) | 7.7 | 4.7 | | |
| Nikon PC 19, heavy settings | | 8.8 | 4.9 | 9.8 (18) | 10.7 |
| Compare, heavy settings | 13.7 (26) | 19.9 (34) | 1.2 | | |
| Sony, default, 4× CPU throttle | 15.3 | 17.3 | | | |
| Sony, heavy, 4× CPU throttle | 38 (69) | 33 (65) | | | |
| Nikon PC 19, heavy, 4× throttle | | 35 | | | 44 (90) |
| Compare, heavy, 4× throttle | 56 (110) | 80 (123) | | | |

Analysis drawer open on the Aberrations tab, diagnostic density, 1× CPU. Sync time is unchanged (4–5 ms); the cost is
the deferred pass:

| Case | Main-thread script per tick | Long tasks during a 40-tick drag |
| --- | --- | --- |
| Sony zoom, drawer closed | 5 ms | none |
| Sony zoom, drawer open | 30 ms | 110, 101, 120 ms |
| Nikon PC 19 tilt, drawer open | 61 ms | 50–60 ms on every tick, then 158 and 123 ms |
| Nikon PC 19 aperture, drawer open | 27 ms | 118, 81, 112 ms |

Outline transition, Sony zoom drag, before and after restricting the transition to paint properties with a CSS
override:

| | Animations running per frame | Outline behind its `d` attribute | Style recalc, 40 ticks | Paint, 40 ticks |
| --- | --- | --- | --- | --- |
| `transition: all 0.12s` | 18 | 11 px (sampled mid-drag) | 59 ms | 22 ms |
| `fill, stroke, stroke-width` only | 0 | 0 px | 3.4 ms | 14.5 ms |

CPU profile attribution, production build, ms per tick:

| Sony zoom, default (5.4 total) | | Sony zoom, heavy settings (10.7 total) | |
| --- | --- | --- | --- |
| `computeAnalysisFieldGeometryAtState` | 1.59 | `useChromaticRays` | 4.36 |
| `computeElementShapes` | 0.72 | of which `computeLongitudinalChromaticFocus` | 2.64 |
| garbage collection | 0.69 | `computeAnalysisFieldGeometryAtState` | 1.40 |
| `useRayTracing` (all fans) | 0.26 | garbage collection | 1.02 |
| `LensSelector` | 0.15 | off-axis field geometry, second and third copies | 0.75 |
| React commit, attributes, remainder | 2.0 | `computeElementShapes` | 0.70 |
| | | `useOffAxisRays` + `useOnAxisRays` (hidden behind chromatic) | 0.78 |

Drawer open: Sony zoom spends 15.1 ms per tick in `computeFieldCurvatureBundle` and 7.8 ms in
`useSphericalAberrationData`; Nikon PC 19 tilt spends 44.5 ms in `computePerspectiveFieldAberrations`, of which 34.6 ms
is `solveMeridionalSensorChief` (the P8 scalar-root cost in `EFFICIENCY_IMPROVEMENT_PLAN.md`).

Static audits (three independent read-only passes) added what the profiles cannot show: the shared comparison sliders
never set either pane's `sliderInteracting`, so comparison drags keep full ray density and settled analysis quality;
`useOnAxisRays` traces while ON-AXIS is off and both monochrome fans trace behind chromatic display; cardinals and the
working f-number are computed with their displays off; `conjugateK` runs for Tracks Focus even with both ray families
hidden; `LensViewer` re-renders `ViewerChrome`, `TopBar`, `ViewerOverlays` and the breadcrumb on every tick; no
tick-path code forces synchronous layout, and the URL write is debounced until release.

## Targets

On the reference machine and method above:

- Outline and marker positions agree on every frame of a drag: zero running `d` animations.
- No task over 50 ms during a drag at 1× CPU, drawer open or closed, single or comparison view.
- Sync median per tick: default single lens ≤ 3 ms, heavy settings ≤ 6 ms, heavy comparison ≤ 10 ms.
- At 4× CPU throttle, heavy single-lens drags stay under 25 ms per tick.
- Settled results are unchanged: every optics test passes without edits to expected values, and the settled
  drawing and analysis after release are bit-identical to today's.

## Constraints

From `agent_docs/decisions.md`; none of the items below may break these:

- Exact surface tracing, intersection tolerances and solver root selection stay as they are. No neighbor warm starts
  (2026-10-20). No "interactive" multiplier in `src/optics/trace/raySampling.ts` (2026-05-20).
- Prepared states have one owner, `src/optics/state/preparedGeometry.ts`; new per-state memos attach to the prepared
  geometry the way the chief-ray cache does, not to a second cache (2026-10-16).
- The raw diagram field (`computeFieldGeometryAtState`) and the analysis field
  (`computeAnalysisFieldGeometryAtState`) stay distinct (2026-09-24).
- The three ray hooks stay separate; `sx` / `sy` / `clampedRayEnd` are already stable; per-element closures in
  `DiagramElementLayer` are required (2026-07-06). Patent-station snapping stays at render time (2026-10-05).
- The drawer renders only the active tab and already defers; item R2 changes when the deferred pass runs, and needs the
  2026-07-06 and 2026-05-20 entries amended, since the measurement shows the deferred value does advance during a drag.
- Engine result changes need independent evidence and approval (2026-10-20). Every item here is behavior-preserving for
  settled output and uses the 2026-08-04 refactor gate.

## Order Of Work

| Stage | Items | Outcome |
| --- | --- | --- |
| 0 | R0 | A repeatable browser measurement; replaces P11 |
| 1 | R1, R2, R3, R12 | The visual bug is gone; analysis runs off the main thread and stays live during a drag |
| 2 | R4, R5, R6 | The diagram path computes only what is drawn |
| 3 | R7, R8, R9 | Slider ticks re-render only the panels; shared geometry is computed once |
| 4 | R10, R11 | Structural follow-ups, each only if Stage 0 numbers still miss a target |

Stages 1 and 2 are independent of each other and each item is one small PR. Stage 3 touches state plumbing and should
follow Stage 2 so its effect is measurable on its own. Every item ends with
`npm run typecheck && npm run format:check && npm run lint && npm run test` and a before/after run of R0 in one sitting.

---

## Stage 0

### R0. Browser drag benchmark

- [ ] Effort: S · Risk: none (tooling) · Replaces `EFFICIENCY_IMPROVEMENT_PLAN.md` P11

- **Files to touch** — **new**: `scripts/benchmark-slider-drag.mjs`; **modified**: `package.json`
  (`benchmark:slider-drag`), `agent_docs/benchmarks/README.md`, `EFFICIENCY_IMPROVEMENT_PLAN.md` (P11 points here).
- **Reference to mimic** — `scripts/benchmark-child.mjs` and the output policy in `agent_docs/benchmarks/README.md`.
  The prototype used for the tables above drives Playwright against `vite preview`.
- **Data-type contract** — one JSON record per run: `{ commit, machine, chromium, cpuThrottle, cases: [{ path, prefs,
  slider, syncMedianMs, syncMaxMs, longTasksMs: number[], styleMs, layoutMs, paintMs, scriptMs, runningAnimationsMax,
  outlineLagPx }] }`. `outlineLagPx` compares `getComputedStyle(path).d` with the `d` attribute one frame after a tick.
- **Steps** — (1) build once with `vite build --outDir <tmp> --minify false` and serve it; (2) run the fixed matrix:
  Sony FE 24-70 GM II, Nikon PC 19mm f/4E, Fujifilm GF 20-35 and `/compare/<sony>/<gf>`, each at default and heavy
  preferences (set through the `lensvis:prefs` localStorage key before load), drawer closed and `?v=1&ad=1`, at 1× and
  4× CPU throttle; (3) discard the first 8 ticks of each drag (JIT warm-up); (4) print the table and write the record.
- **Gotchas** — the installed Chromium build may lag the Playwright version: pass `executablePath`. Do not run it
  while Codex, tests or another benchmark load the machine. Absolute times drift 20–40 % between sessions; compare a
  baseline worktree and the branch in one sitting.
- **Verification** — a run on `main` reproduces the default and heavy rows above within 30 %.
- **Out of scope** — CI gating; headed raster timing (note it as a limitation in the README).
- **Rollback** — revert the branch.

## Stage 1

### R1. Stop animating element outlines

- [ ] Effort: S · Risk: low · Fixes the detached markers and removes up to 120 ms of drawn lag

- **Files to touch** — **modified**: `src/components/diagram/DiagramElementLayer.tsx`,
  `__tests__/src/components/diagram/DiagramSVG.test.tsx`.
- **Steps** — (1) replace `transition: "all 0.12s"` with `transition: "fill 0.12s, stroke 0.12s, stroke-width 0.12s"`
  so hover and selection still fade; (2) add one assertion that an element path's inline transition names neither `all`
  nor `d`; (3) search `src/components/diagram` and `src/components/layout/lensDiagram` for any other transition on an
  element whose geometry changes (none found on 2026-11-29: the rest are backgrounds, button styles and the flash).
- **Gotchas** — the highlight `filter` switches between `none` and `url(#…)`; it is not interpolable and needs no entry.
- **Verification** — R0 reports `runningAnimationsMax` 0 and `outlineLagPx` 0 on zoom, focus, shift and tilt drags;
  style recalc for the Sony zoom drag falls from about 59 ms to under 10 ms per 40 ticks. Hovering an element still
  fades its fill.
- **Out of scope** — restyling the highlight. **Rollback** — revert the branch.

### R2. Hold analysis during a drag, compute once on settle

- [ ] Effort: S–M · Risk: medium (behavior change in the drawer) · Removes 25–56 ms per tick with the drawer open

Today the deferred snapshot advances whenever React finds a gap, so each tick is followed by an uninterruptible
analysis pass at interactive sampling, and the release triggers a second pass at settled sampling. The item holds the
last settled snapshot while `sliderInteracting` is true and releases it when the drag settles. A pause of 150 ms with
the pointer still down already ends the interaction (`useInteractionSignal`), so pausing mid-drag refreshes the tabs.

- **Files to touch** — **modified**: `src/components/layout/lensDiagram/AnalysisDrawerContent.tsx`,
  `src/optics/analysis/analysisQuality.ts` (remove interactive sampling if nothing else uses it),
  `agent_docs/decisions.md` (amend the 2026-05-20 and 2026-07-06 entries), `agent_docs/architecture/viewer-and-diagram.md`,
  the drawer's test suite.
- **Reference to mimic** — the existing single-snapshot memo in `AnalysisDrawerContent`, which already keeps lens,
  sliders and perspective context consistent.
- **Steps** — (1) keep a ref to the last snapshot taken while not interacting and feed that to `useDeferredValue`
  while interacting; a lens, converter or configuration change always passes through; (2) show the held state: dim the
  drawer body and add a short "updates when the slider stops" note, using existing theme tokens; (3) drop the
  `interactive` quality branch if the hold makes it unreachable; (4) test: slider props change while interacting → the
  tab's inputs keep their identity; interaction ends → one recompute.
- **Gotchas** — `agent_docs/decisions.md` 2026-10-05: a new `L` must never pair with stale sliders in the snapshot.
- **Verification** — R0 with `ad=1`: no long task during the drag on any case; script per tick within 1 ms of the
  drawer-closed figure; exactly one analysis pass after release.
- **Maintainer decision (2026-11-29)** — tabs should update live during a drag. The hold is therefore the fallback
  for a section that still computes on the main thread; R12 moves each section to a worker, where it runs live.
- **Out of scope** — making the settled pass itself faster (R12, P8, P12). **Rollback** — revert the branch.

### R3. Signal drags from the shared comparison sliders

- [ ] Effort: S · Risk: low · Brings comparison in line with single view

- **Files to touch** — **modified**: `src/comparison/SharedSliderSection.tsx`, `src/comparison/SharedSlidersBar.tsx`,
  `src/comparison/ComparisonContent.tsx`, `src/comparison/ComparisonLayout.tsx`,
  `src/components/layout/LensDiagramPanel.tsx` (accept an external `sliderInteracting`).
- **Reference to mimic** — `useInteractionSignal` wiring in `src/components/controls/DiagramControls.tsx`.
- **Steps** — (1) use `useInteractionSignal` in the shared bar; (2) pass the flag to both panes; (3) in the panel, OR
  it with the local flag so the heavy-lens density clamp and R2's hold apply; (4) test that a shared-slider change sets
  the flag on both panes and clears it after release.
- **Verification** — R0 heavy comparison rows fall for lenses that meet `isHeavyLensForRayWork`; with `ad=1` no
  long task during a shared drag.
- **Out of scope** — widening `isHeavyLensForRayWork`. **Rollback** — revert the branch.

## Stage 2

### R4. Compute only what the frame draws

- [ ] Effort: M (four small PRs) · Risk: low to medium · About 30 % of a default focus/zoom tick, more with rays hidden

- **R4a. Field-limit search off the diagram path.** `useLensComputation` calls `computeAnalysisFieldGeometryAtState`
  on every focus/zoom/aberration tick (1.4–1.6 ms; the real-chief corner walk added by `57c862ea7`) although the
  drawing uses it only inside `entrancePupilAtState` for the pupil sizes. Files: `src/components/hooks/useLensComputation.ts`,
  `src/components/layout/LensDiagramPanel.tsx`, `src/components/layout/lensDiagram/AnalysisDrawerContent.tsx`,
  `src/optics/state/fieldAdapters.ts`. Steps: confirm which fields of `FieldGeometryState` `entrancePupil` reads; feed
  the live pupil sizes from the raw geometry if those fields are identical in both, otherwise from a narrow helper;
  compute the analysis geometry inside the drawer from its (held) snapshot. Verification: `baseEPSD` and `currentEPSD`
  bit-identical across the catalog at default, close-focus and tele states (temporary sweep, not committed);
  `computeAnalysisFieldGeometry` absent from a drawer-closed profile. Risk: medium, folded pupils and field parity.
- **R4b. Skip hidden monochrome fans.** `useOnAxisRays` runs whenever `L` exists and both monochrome hooks run behind
  chromatic display (0.8 ms per tick at diagnostic density). Files: `src/components/hooks/useRayTracing.ts`,
  `useOnAxisRays.ts`, `useOffAxisRays.ts`. Return a stable empty result when the layer is not drawn. First list every
  other reader of the monochrome results (`rayError`, folded hit labels, widgets) and keep those fed. Risk: low.
- **R4c. Gate `conjugateK`, cardinals and the working f-number on a consumer.** `conjugateK` (two field geometries and
  sensitivity traces per finite-focus tick) only when a visible fan uses Tracks Focus; `computeCardinalElements` only
  when marks or the dimension band show, keeping the cheap availability test that `diagramViewHeight` needs;
  `paraxialWorkingFNumberForRuntimeLens` only when its readout shows. Files: `useRayTracing.ts`, `useLensComputation.ts`,
  `LensDiagramPanel.tsx`. Risk: low.
- **R4d. Lens selector rows only while open.** `TopBar` builds a fresh options array and `LensSelector` builds one row
  with a style object and three closures per catalog lens on every render, then `DropdownPanel` returns `null`. Files:
  `src/components/layout/TopBar.tsx`, `src/components/controls/LensSelector.tsx`. Memoize the options; render rows only
  when `open`. Verification: opening still centers the selected row; `LensSelector` drops out of the dev profile
  (2.5 ms per tick today, 0.15 ms in production). Risk: low.

Common verification: R0 default rows fall by at least 1.2 ms on focus and zoom; settled drawing unchanged (existing
diagram snapshot and corpus tests pass untouched). Out of scope: changing what any visible layer shows. Rollback:
revert the sub-item's branch.

### R5. Chromatic mode: settle the LoCA inset, trace only shown channels

- [ ] Effort: S–M · Risk: low · About 25–30 % of a chromatic tick

- **Files to touch** — **modified**: `src/components/hooks/useChromaticRays.ts`,
  `src/components/layout/LensDiagramPanel.tsx`, `src/components/diagram/LocaInsetWidget.tsx`,
  `src/components/diagram/ChromaticFanSpreadWidget.tsx`.
- **Steps** — (1) feed `computeLongitudinalChromaticFocus` (2.6 ms per tick: four cold aiming models plus zone search)
  from a deferred copy of its inputs and hold it while `sliderInteracting`, with the inset dimmed like R2's drawer;
  (2) with off-axis color on, trace the hidden channels only when the fan-spread widget or the chromatic overlay
  needs them, not whenever any channel is selected; (3) keep four-channel zone selection exact on settle.
- **Gotchas** — `agent_docs/decisions.md` 2026-08-04: live chromatic paths set both `indexAtSurface` and
  `wavelengthNm` with the channel in the cache key; keep that.
- **Verification** — R0 heavy rows: `computeLongitudinalChromaticFocus` absent from mid-drag profiles; inset values after
  release bit-identical to today's.
- **Out of scope** — the aiming model itself. **Rollback** — revert the branch.

### R6. Share per-state field geometry

- [ ] Effort: M · Risk: medium · 0.7–1.5 ms per tick with off-axis rays, more at finite focus

The raw field geometry is derived separately by `useLensComputation`, the monochrome off-axis hook, the chromatic
off-axis hook and twice inside `conjugateK` in a single tick. Memoize it per prepared geometry, beside the existing
chief-ray cache, and make the off-axis launch setup independent of aperture and screen transforms so an aperture tick
reuses it.

- **Files to touch** — **modified**: `src/optics/field/geometry.ts`, `src/optics/state/preparedGeometry.ts`,
  `src/components/hooks/offAxisRayUtils.ts`, `src/components/hooks/useLensComputation.ts`.
- **Reference to mimic** — the bounded per-`PreparedGeometry` chief cache (`agent_docs/architecture/optics-engine.md`).
- **Gotchas** — one cache owner (2026-10-16); a cache hit must return the bits a fresh call would.
- **Verification** — a profile of a focus drag with off-axis rays shows one `computeFieldGeometry` per tick; catalog
  sweep of the returned geometry bit-identical.
- **Out of scope** — the analysis field geometry (R4a). **Rollback** — revert the branch.

## Stage 3

### R7. Keep slider ticks out of the page chrome

- [ ] Effort: M · Risk: medium (state plumbing, comparison) · Removes every non-panel render from the tick

`LensVisualization` owns the reducer, so each tick re-renders `ViewerChrome`, `TopBar`, `ViewerOverlays`,
`ViewerContent` and every `LensStateContext` consumer. Split the slider slice into its own context read only by the
panels and the slider bar, return the existing state object from both reducers when a dispatched value equals the
current one, and memoize `ViewerChrome` and `ViewerOverlays` on the props that remain.

- **Files to touch** — **modified**: `src/utils/state/LensContext.ts`, `src/utils/state/lensReducer.ts`,
  `src/comparison/comparisonReducer.ts`, `src/components/layout/LensViewer.tsx`,
  `src/components/layout/lensViewer/ViewerChrome.tsx`, `src/components/layout/BreadcrumbBar.tsx`,
  `src/comparison/ComparisonLayout.tsx`, `agent_docs/architecture/state-and-utilities.md`.
- **Reference to mimic** — `PanelStateContext`, which the reducer already keeps stable across slider dispatches.
- **Gotchas** — zoom ticks also write focus (`remapFocusDistance`); URL sync reads sliders through a ref and must keep
  doing so; auto holiday mode builds a fresh theme object per render and would defeat the memo, so stabilize it first.
- **Verification** — a React Profiler trace of one tick lists only the diagram panels and the slider control; R0
  comparison rows improve; a pane whose resolved sliders did not change does not render.
- **Out of scope** — moving state to an external store. **Rollback** — revert the branch.

### R8. Memo boundaries inside the panel

- [ ] Effort: M · Risk: low · Cuts React commit work per tick

`LensDiagramLoadedState`, `DiagramViewport` and `DiagramControlPanel` take fresh `computed`, `rayData`, `displayFlags`
and `interactions` objects each render, so the legend, inspector, header and every slider row re-render with the
picture. Pass stable, narrower props; memoize the legend, inspector and closed drawer shell; move the live readouts out
of `DiagramHeader` so `focusT` / `zoomT` / `fNumber` stop invalidating it; replace the effect relay that copies
`interacting` into the panel (one extra render at drag start and end) with a callback from the handler; skip
`DiagramControls` in comparison panes that hide their sliders.

- **Files to touch** — **modified**: `src/components/layout/LensDiagramPanel.tsx`,
  `src/components/layout/lensDiagram/LensDiagramLoadedState.tsx`, `DiagramViewport.tsx`,
  `src/components/layout/DiagramControlPanel.tsx`, `src/components/controls/DiagramHeader.tsx`,
  `src/components/controls/DiagramControls.tsx`, `src/comparison/ComparisonLayout.tsx`.
- **Gotchas** — `agent_docs/decisions.md` 2026-07-06: verify each prop's identity before adding `memo`; function
  props from `useLensComputation` are already stable.
- **Verification** — Profiler trace of an aperture tick renders only the ray layers, stop, aperture readout and
  slider row; R0 aperture rows fall below 1 ms.
- **Out of scope** — restructuring the header layout. **Rollback** — revert the branch.

### R9. Compute comparison readouts once

- [ ] Effort: S · Risk: low to medium (aperture limits)

`src/comparison/useComparisonDisplayValues.ts` derives EFL and the working f-number for the shared bar, and each pane
derives them again. Lift one result per pane and pass it to both consumers. Files: `useComparisonDisplayValues.ts`,
`useLensComputation.ts`, `ComparisonContent.tsx`. Verification: the shared bar shows the same strings as before on
three lens pairs; one `paraxialWorkingFNumberForRuntimeLens` call per pane per tick in a profile.

## Stage 4

Start one of these only if R0 still misses a target after Stage 3.

### R10. Reuse element outlines that only translate

- [ ] Effort: M–L · Risk: medium (rim lands, coatings, labels) · 0.7 ms per tick today

`computeElementShapes` resamples 97 points per face for every element on each geometry tick, although most elements in
a focus or zoom move keep their shape and only shift along z. Cache each element's local outline keyed by its own
surfaces, thickness and effective trims (which depend on neighbors), then place it. Files:
`src/optics/diagram/elementShapes.ts`, `surfaceOutline.ts`, `renderDiagnostics.ts`. Verification: path strings
bit-identical across a catalog sweep at five states per lens. Take it only with profile evidence that shapes dominate
after R4–R6.

### R11. Reuse scene-locked chiefs on moved lenses

- [ ] Effort: M · Risk: medium (root selection across poses)

On an active shift or tilt, an aperture tick re-solves one moved chief per axis and wavelength although its inputs did
not change. Cache them in the exact `PerspectiveTraceContext`, keyed by direction, wavelength and solver options.
Files: `src/optics/perspective/fieldSampling.ts`, `src/optics/perspective/trace.ts`. Constraint: the 2026-10-20
warm-start decision; a hit must be the cold solve's own result.

### R12. Analysis worker (Stage 1, after R2 and R3)

- [ ] Effort: L · Risk: medium to high · Live tabs during a drag with no main-thread analysis cost

Moved up from Stage 4 on the maintainer's decision that tabs stay live. One analysis worker per diagram panel takes
the heavy sections' computation. The panel posts the current state on every tick; the worker computes the latest
request and drops superseded ones, so tabs refresh at the worker's pace (a 30–60 ms pass gives 15–30 updates per
second) while the diagram keeps its frame rate. Sections move one at a time, in order of measured cost: field
curvature, spherical aberration and perspective field aberrations (the default Aberrations tab) first, then the
longitudinal-colour spread of R5, then vignetting (P12), coma, distortion, bokeh, pupils and summary. A section not
yet moved keeps R2's hold.

Which work belongs in a worker:

| Work | Worker? | Why |
| --- | --- | --- |
| Analysis tab sections | Yes | 30–61 ms per tick today; results are readouts and charts that may arrive a frame or two late |
| Longitudinal-colour inset and chromatic overlay numbers | Yes, same worker | 2.6 ms per tick; a readout beside the drawing, not part of it |
| Field-limit search (R4a) | Yes, with the drawer's sections | Only analysis reads it |
| Second pane in comparison | Yes, its own worker | Two panes compute in parallel |
| Splitting one pass across several workers | Later, with P12 | Fields are independent; worth it only for multi-second passes such as vignetting |
| Element outlines, rays, stop, pupils on the diagram | No | They must land in the same frame as each other, or they separate the way outlines and markers did; they cost 1–3 ms after Stage 2 |
| React render and commit | No | Cannot leave the main thread; Stage 3 shrinks it |

- **Reference to mimic** — `src/components/hooks/mtf.worker.ts` and `mtfWorkerClient.ts`: the client sends
  `canonicalLensFromRuntime(lens)` once, the worker rebuilds it with `buildCanonicalLens`, and each job carries only
  slider state; a superseded request is cancelled.
- **Gotchas** — worker inputs and results must be structured-cloneable (no `RuntimeLens`, no functions); results must
  match the main-thread pass bit for bit; prerender and tests have no worker, so the main-thread path stays as the
  fallback.
- **Verification** — R0 with `ad=1`: no task over 50 ms during a drag or at release; script per tick on the main
  thread within 1 ms of the drawer-closed figure; tab values after release identical to the main-thread path on the
  benchmark lenses; a tab visibly updates during a drag.
- **Out of scope** — changing analysis sampling; moving diagram geometry or rays off the main thread.

## Not Planned

- Throttling or debouncing the slider itself, or coalescing ticks to animation frames: Chromium already delivers one
  `input` per frame, and after Stage 2 a tick fits the frame.
- Lower ray density or looser solver tolerances during a drag, beyond the existing heavy-lens clamp.
- Replacing inline SVG with canvas.

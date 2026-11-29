# Adding an Analysis Drawer Tab

Recipe for adding a new tab to the lens-viewer analysis drawer. Five registration points, all
enforced by the type system — if `npm run typecheck` passes, the wiring is complete. The tab's results
then come from the panel's analysis worker (Results Come From The Worker, below); typecheck does not
enforce that part.

## The Five Registration Points

1. **Tab id** — `src/types/state.ts`: add your id string to the `ANALYSIS_TAB_IDS` const array
   (near the top of the file). This drives the `AnalysisTabId` union and the `isAnalysisTabId()`
   guard, which also makes the tab automatically URL-shareable via the existing `tab` query param —
   no URL-state work needed.
2. **Tab label** — `src/components/layout/lensDiagram/analysisTabs.ts`: add
   `{ id: "yourTab", label: "YOUR TAB", description: "…" }` to `ANALYSIS_TABS` (labels are ALL
   CAPS; order in this array is display order). `description` is the one-sentence tooltip on the
   desktop dock button. The dock distributes analysis tabs across two rows and reserves the final
   column for a double-height ZOOM button (currently five analysis columns plus ZOOM).
3. **Display component** — new file `src/components/display/analysis/YourTab.tsx`. Copy the
   structure of an existing simple tab (`FocusBreathingTab.tsx` or `VignettingTab.tsx` are good
   models; `OpticalSummaryTab.tsx` shows the metric-row pattern via `AnalysisMetricRow` from
   `analysisUi.tsx`).
4. **Renderer** — `src/components/layout/lensDiagram/analysisTabRenderers.tsx`: add an entry to
   `ANALYSIS_TAB_RENDERERS`. It is a `Record<AnalysisTabId, AnalysisTabRenderer>`, so typecheck
   FAILS until you add your entry — this is the safety net.
5. **Movement support** — register its analysis sections in `AnalysisDrawerContent.tsx` and add
   new section ids to `analysisMovementSupport.ts`. Only register movement-aware support after
   fixed-sensor fixtures pass; otherwise the drawer suppresses the tab during active movement.

## What Your Renderer Receives

`AnalysisTabRendererContext` (defined in `analysisTabRenderers.tsx`):

- `L: RuntimeLens` — the runtime lens; pass it explicitly to any optics helper.
- `t: Theme` — theme tokens; never hardcode colors.
- `zPos: number[]` — current surface z positions.
- `preparedState: PreparedOpticalState` — the geometry snapshot for request construction.
- `analysisContext` — the synchronous `AnalysisComputationContext`. It is `undefined` whenever the panel's worker is
  serving the tab, which is the normal case; it is set only on the no-worker fallback, standalone and prerender paths.
  Never call its accessors directly from a view.
- `inputs` — `{ focusT, zoomT, aberrationT, currentEPSD, currentPhysStopSD, dynamicEFL, fieldGeometry }`.
  `fieldGeometry` is `null` while the worker is serving the tab; the worker solves its own.

Only the ACTIVE tab renders (`ANALYSIS_TAB_RENDERERS[activeTab]` in `AnalysisDrawerContent.tsx`),
so per-tab computation cost is paid only while the tab is open.

## Results Come From The Worker

Every tab except MTF updates live during a slider drag because its results are solved in the per-panel analysis
worker, not in the tab's render (`agent_docs/decisions.md`, 2026-11-29). A tab that computes in `useMemo` runs on the
main thread on every tick and brings the drag lag back. Wire a new result like this:

1. **Accessor** — add a zero-argument `compute*` accessor to `AnalysisComputationContext`
   (`src/optics/analysis/`). Any such accessor is an `AnalysisMethod` the worker can run; there is no per-method
   dispatch to register. Every argument must come from the request, because the worker rebuilds the request from
   `AnalysisJobState` (`analysisWorkerClient.ts`). A new user control that changes the result needs a field there and
   in `analysisJobKey`, the way `comaDetailFieldFraction` has.
2. **Reply shape** — add an entry for the accessor to `replyFields` in `src/components/hooks/analysisTransport.ts`
   listing only the fields the view reads. Without an entry the whole result is cloned across the worker boundary on
   every reply. Views take their result types from `AnalysisResult<"computeYourThing">` in that file, not from the
   engine's full type.
3. **Read it in the view** — `useTabAnalysisRequest(analysisContext)` gives the request the tab is showing (worker or
   fallback); build a standalone request with `createAnalysisRequest` only when it returns `undefined`.
   `useAnalysisJob("computeYourThing", request)` returns `{ data, pending }`. `data` is `undefined` until the first
   reply for this lens: render `AnalysisPending`. After that the last result stays up while a newer state is in
   flight; the drawer marks the tab `aria-busy`. `VignettingTab.tsx` is the smallest complete example.
4. **Fallback is automatic** — with no worker, `useAnalysisJob` runs the same accessor and the same projection on the
   main thread, and the drawer holds its snapshot while a slider moves. Do not write a second code path.

A tab that must stay on the main thread or own a different worker is listed in `MAIN_THREAD_TABS` in
`AnalysisDrawerContent.tsx` (today only MTF). Do not add to it without a decision recorded in
`agent_docs/decisions.md`.

## Rules

- Optics math and sampled-series orchestration live in a pure helper under
  `src/optics/analysis/<family>/`, taking `AnalysisRequest`. Expose migrated helpers through
  `src/optics/analysis.ts`; implementation leaves import lower-level sources directly.
  The component formats and renders. Summary/cardinals/breathing/group movement and spherical aberration/SA
  profile/blur character/best focus, field curvature/astigmatism/chromatic field-focus summary, coma,
  distortion, vignetting, pupil aberration, bokeh and chromatic LoCA/lateral color/fans use this path.
  The historical job-table names now dispatch centered requests. Perspective focus/bokeh/best focus and
  field curvature/astigmatism/coma, chromatic, distortion, vignetting and pupils stay under
  `src/optics/perspective/analysis/` and also take `AnalysisRequest`.
- Reuse the request from `useTabAnalysisRequest`, or memoize `createAnalysisRequest` from the supplied prepared
  state and every used control/aperture/EFL/field input. Memoize the context/result on that identity.
  Do not mix one request's geometry with controls from another state. The breathing series intentionally omits
  aberration control; preserve that input contract when reusing its chart pattern.
  Coma detail-field overrides use a distinct request with `sampling.comaDetailFieldFraction`;
  retain that fraction in memo dependencies so changing it updates the previews.
  Distortion's context forwards sampling to its curve while retaining separate grid defaults;
  preserve that distinction when reusing its two-result context pattern.
  Vignetting uses both aperture radii, field geometry and request sampling; its standalone request
  uses zero for the unused dynamic EFL. Keep survivor counts separate from absorption-weighted illumination.
  Pupils share one combined per-angle solve for entrance and exit profiles. Reuse the context request's sampling;
  standalone pupil requests leave sampling unset (17 samples) and use zero for unused EFL/aperture values.
  Keep field geometry in the memo dependencies and preserve scalar-domain entrance fallback and vector exit tracing.
  Bokeh reuses the context request or snapshots prepared controls and both aperture radii (zero unused EFL).
  Keep both aperture values in memo dependencies. Pair previews trace their own infinity/near layouts with
  request sampling and recomputed field geometry, retaining T2 best focus; moved bokeh still uses perspective focus.
  Chromatic summary, fans and field-focus bundle share one request/context. Retain field geometry and both apertures
  in request memo dependencies; only lateral color forwards the field geometry, while fans recompute it.
  Diagram LoCA preserves supplied surface z and obstruction-aware marginal fractions through an explicit options
  override. Keep intrinsic LoCA available in the moved frame without routing perspective chromatic through centered jobs.
- Moved Bokeh, Coma, Aberrations, Summary, Chromatic, Distortion, Vignetting and Pupil reuse the drawer's request/context
  for all perspective families. Their lazy job entries take that request directly;
  optional family options override only field/channel/pupil sampling, with aperture and pose supplied by the request.
  Moved Chromatic uses the same request for its separately labelled intrinsic LoCA. Keep the request in memo dependencies:
  its identity includes shift, tilt, pivot, focus and both aperture radii. Reuse its perspective trace context
  to retain one sensor-target solve per point across families, including failures. The shared policy in
  `analysis/perspectiveAnalysisSampling.ts` retains signed top/center/bottom interactive fields and denser
  settled fields. Explicit standalone sampling keeps its own defaults. Preserve movement/folded guards;
  an unavailable fixed-sensor result must never fall back to centered analysis. Distortion stays scene-locked:
  its sensor solves are deliberately null. Chromatic locks only its reference channel to the sensor; other channels
  trace that shared scene direction. Vignetting must use the request's original perspective context and its
  separate `zeroMovementContext()` reference: zero-center and matched-field samples share the zero context's memo,
  while active fields share the active memo with other families. Keep absolute survivor counts, absorbed flux and
  zero-center normalization separate. Pupils use request aperture for both intrinsic references and apparent bundles.
  Explicit family options override sampling only; passing `{}` preserves standalone sweep/quadrature defaults.
  Preserve the physical format band for sensor-locked fields/fans and strict format bounds for scene-locked
  non-reference channels.
- MTF entry points live in `analysis/mtf/` and are exposed through `optics/mtf.ts`. They take
  `AnalysisRequest` plus `MtfRequestOptions`; geometry-only helpers take `PreparedGeometry`. Reuse
  `analysisContext.request` (MTF is in `MAIN_THREAD_TABS`, so the context is always supplied), or memoize a standalone request with prepared geometry and both aperture radii.
  Keep every request input and MTF setting in memo dependencies. The f/8 comparison uses a separate request
  with scaled radii. `useMtfComputation` serializes controls for the worker, which reconstructs the request;
  do not serialize prepared geometry or its caches. Preserve the worker's debounce, cancellation, progress,
  field-cache and chart-only reuse behavior. MTF has no context accessor or job-table entry, and comparison
  mode uses the shared renderer. Preserve its movement/folded guards and verified kernels.
- Aspheric comparison is an element overlay, with no job/context accessor. Its request-facing element
  resolution lives in `analysis/asphericComparison/`; scalar/surface helpers stay request-free. Keep its
  `[L, info.id]`, `[surfaces, mode]` and `[departureBySurf]` dependencies and element-local construction
  vertices. Mode resets use `lastModeRef`, never request identity. Preserve its explicit `SAMPLES + 1`
  profile override and the separate overlay/profile sag arithmetic at coefficient-free spherical rims.
- Slider-dependent values come from `preparedState`/`inputs` at render time — never bake them into
  `buildLens()`.
- Folded/mirror lenses: check how existing tabs guard folded systems before computing (several
  analyses are guarded until fixture-backed validation exists — see CLAUDE.md Core Working Rules).
  Follow the same guard pattern; render an explanatory placeholder rather than wrong numbers.
- Default tab is `"aberrations"`; don't change that without direction.

## Verification

```bash
npm run typecheck && npm run format:check && npm run lint && npm run test
```

Then `npm run dev`, open a lens page, open the drawer, click your tab, and drag focus/zoom/aperture
sliders to confirm the chart follows the slider during the drag, not only on release. For a costly accessor run
`npm run benchmark:slider-drag` and compare the drawer rows in `SLIDER_RESPONSIVENESS_PLAN.md`. A new
`AnalysisJobState` field needs a case in `__tests__/src/components/hooks/analysisWorker.test.ts`. Test files mirror
the source path:
`__tests__/src/components/display/analysis/YourTab.test.tsx` (see `agent_docs/testing_recipes.md`).
Add a changelog entry per `agent_docs/changelog.md` for user-visible tabs.

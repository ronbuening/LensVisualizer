# Adding an Analysis Drawer Tab

Recipe for adding a new tab to the lens-viewer analysis drawer. Five registration points, all
enforced by the type system — if `npm run typecheck` passes, the wiring is complete.

## The Five Registration Points

1. **Tab id** — `src/types/state.ts`: add your id string to the `ANALYSIS_TAB_IDS` const array
   (near the top of the file). This drives the `AnalysisTabId` union and the `isAnalysisTabId()`
   guard, which also makes the tab automatically URL-shareable via the existing `tab` query param —
   no URL-state work needed.
2. **Tab label** — `src/components/layout/lensDiagram/analysisTabs.ts`: add
   `{ id: "yourTab", label: msg("analysis.yourTab.label"), description: msg("analysis.yourTab.description") }` to
   `ANALYSIS_TABS`, with the text in `src/i18n/messages/en/analysis.ts` (labels are ALL CAPS; order in this array is display order). `description` is the one-sentence tooltip on the
   desktop dock button. The dock distributes analysis tabs across two rows and reserves the final
   column for ZOOM (currently five analysis columns plus that column). A tab with `dock: "zoom-column"` sits under
   ZOOM instead of in the rows, as FIELD MAP does; only one tab can, and the one-row `strip` lists it with the rest.
3. **Display component** — new file `src/components/display/analysis/YourTab.tsx`. Copy the
   structure of an existing simple tab (`FocusBreathingTab.tsx` or `VignettingTab.tsx` are good
   models; `OpticalSummaryTab.tsx` shows the metric-row pattern via `AnalysisMetricRow` from
   `analysisUi.tsx`). Its text goes in a message area of its own (`agent_docs/architecture/localization.md`).
4. **Renderer** — `src/components/layout/lensDiagram/analysisTabRenderers.tsx`: add an entry to
   `ANALYSIS_TAB_RENDERERS`. It is a `Record<AnalysisTabId, AnalysisTabRenderer>`, so typecheck
   FAILS until you add your entry — this is the safety net.
5. **Movement support** — register its analysis sections in `useAnalysisSession.ts` and add
   new section ids to `analysisMovementSupport.ts`. Only register movement-aware support after
   fixed-sensor fixtures pass; otherwise the drawer suppresses the tab during active movement.

## Optional: A Comparison Layout

The comparison workspace shows any tab as its single-lens renderer once per lens. To give a tab one control row and
aligned rows instead, add a `Body` to `COMPARISON_TABS` in `src/comparison/analysis/comparisonTabs.ts`. It receives
both lenses' feeds and sessions and returns a `ComparisonTabFrame`. Split the tab into a per-lens model hook and
section components first, as MTF does (`mtf/useMtfTabModel.ts`, `mtf/MtfSections.tsx`), and call both lenses' data
hooks at the top of the body (`COMPARISON_ANALYSIS_PLAN.md`, Constraints). Set `overlay: true` only when the body
draws both lenses on one chart for `presentation === "overlay"`; the workspace then enables the Overlay toggle. A tab
whose result is lines against one x value needs only a reader in `tabOverlays.ts` and a three-line body in
`tabComparisons.tsx` on `OverlayComparison`.

## What Your Renderer Receives

`AnalysisTabRendererContext` (defined in `analysisTabRenderers.tsx`):

- `L: RuntimeLens` — the runtime lens; pass it explicitly to any optics helper.
- `t: Theme` — theme tokens; never hardcode colors.
- `zPos: number[]` — current surface z positions.
- `preparedState: PreparedOpticalState` — the geometry snapshot for request construction.
- `analysisContext` — optional `AnalysisComputationContext`; its `request` owns the deferred snapshot. Reuse it for migrated helpers.
- `inputs` — `{ focusT, zoomT, aberrationT, currentEPSD, currentPhysStopSD, dynamicEFL, fieldGeometry }`.

Only the ACTIVE tab renders (`ANALYSIS_TAB_RENDERERS[activeTab]` in `AnalysisDrawerContent.tsx`),
so per-tab computation cost is paid only while the tab is open. Compute inside `useMemo` keyed on
the prepared state / slider inputs you actually use.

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
- Reuse `analysisContext.request`, or memoize `createAnalysisRequest` from the supplied prepared
  state and every used control/aperture/EFL/field input. Memoize the context/result on that identity.
  Do not mix deferred geometry with live controls. The breathing series intentionally omits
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
- Moved Bokeh, Coma, Aberrations, Summary, Chromatic, Distortion, Vignetting and Pupil reuse the deferred request/context
  for all perspective families. Their lazy job entries take that request directly;
  optional family options override only field/channel/pupil sampling, with aperture and pose supplied by the request.
  Moved Chromatic uses the same request for its separately labelled intrinsic LoCA. Keep the request in memo dependencies:
  its identity includes shift, tilt, pivot, focus and both aperture radii. Reuse its perspective trace context
  to retain one sensor-target solve per point across families, including failures. The shared policy in
  `analysis/perspectiveAnalysisSampling.ts` retains signed top/center/bottom interactive fields and denser
  settled fields. Explicit standalone sampling keeps its own defaults. Use the per-section availability registry;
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
  `analysisContext.request`, or memoize a standalone request with prepared geometry and both aperture radii.
  Keep every request input and MTF setting in memo dependencies. The f/8 comparison uses a separate request
  with scaled radii. `useMtfComputation` serializes controls for the worker, which reconstructs the request;
  do not serialize prepared geometry or its caches. Preserve the worker's debounce, cancellation, progress,
  field-cache and chart-only reuse behavior. MTF has no context accessor or job-table entry, and comparison
  mode uses the shared renderer. Use per-section availability and `assessMtfSupport` for MTF prerequisites.
- Aspheric comparison is an element overlay, with no job/context accessor. Its request-facing element
  resolution lives in `analysis/asphericComparison/`; scalar/surface helpers stay request-free. Keep its
  `[L, info.id]`, `[surfaces, mode]` and `[departureBySurf]` dependencies and element-local construction
  vertices. Mode resets use `lastModeRef`, never request identity. Preserve its explicit `SAMPLES + 1`
  profile override and the separate overlay/profile sag arithmetic at coefficient-free spherical rims.
- Slider-dependent values come from `preparedState`/`inputs` at render time — never bake them into
  `buildLens()`.
- Use `analysisSectionAvailability` in `analysis/analysisMovementSupport.ts` for folded and obstructed paths.
  Render the section's reason when unavailable. See [Mirror And Folded Optical Paths](architecture/optics-engine.md#mirror-and-folded-optical-paths).
- A tab whose result is one value per field height can also be a field map measure: add an id to
  `FIELD_MAP_METRIC_IDS` (`src/utils/state/fieldMapUrlState.ts`), a definition and an adapter in
  `src/components/display/analysis/fieldMap/fieldMapMetrics.ts`, and its job in `useFieldMapLayers.ts`. The adapter
  reads the tab's own result through the tab's own selector and computes nothing
  (`agent_docs/architecture/optics-engine.md`, Field Map).
- Default tab is `"aberrations"`; don't change that without direction.

## Verification

```bash
npm run typecheck && npm run format:check && npm run lint && npm run test
```

Then `npm run dev`, open a lens page, open the drawer, click your tab, and drag focus/zoom/aperture
sliders to confirm live updates. Test files mirror the source path:
`__tests__/src/components/display/analysis/YourTab.test.tsx` (see `agent_docs/testing_recipes.md`).
Add a changelog entry per `agent_docs/changelog.md` for user-visible tabs.

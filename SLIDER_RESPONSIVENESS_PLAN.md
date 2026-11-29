# Slider Responsiveness Plan

Open work on lag while dragging the focus, zoom, aperture, shift and tilt sliders. The standing rules that came out of
the first round (paint-only outline transitions, live analysis in the per-panel worker) are in
`agent_docs/decisions.md` under 2026-11-29; the architecture is in `agent_docs/architecture/viewer-and-diagram.md`.
Items follow the per-item template in `FEATURE_ADDITION_PLAN.md`; expand a terse item into the full template in its PR
before starting it.

Status legend: `[ ]` open · `[-]` rejected (keep the entry, note why).

## Where A Tick Goes Now

- The diagram, its rays and its markers are computed and committed on the main thread in one pass, so they land in the
  same frame. Only work that is drawn runs on a tick.
- Analysis tabs and the longitudinal-colour readout are solved in one worker per panel for the newest slider state; the
  previous result stays on screen, dimmed, until the reply arrives.
- A single-view tick re-renders the diagram panel and the slider row that moved. A comparison tick re-renders the panes
  whose resolved values changed.

## Measurements

Method: `npm run benchmark:slider-drag` (`agent_docs/benchmarks/README.md`, Slider Drag Benchmark): unminified
production build, headless Chromium through Playwright, 1440×900, Apple M4 Pro, 40 `input` events per slider after
`pointerdown`. "Sync" is the median time inside `dispatchEvent` (React render and commit). "Heavy" means chromatic
R/G/B/V, diagnostic ray density, off-axis rays, pupils and all cardinal marks. Headless Chromium does not rasterize to a
display, so GPU and raster cost are not in these figures. Measured 2026-11-29 with other work running on the machine;
re-measure before and after any item, in one sitting.

Sync per tick, ms, at 1× CPU and (in brackets) 4× CPU throttle:

| Case | Zoom | Focus | Aperture | Shift | Tilt |
| --- | --- | --- | --- | --- | --- |
| Sony FE 24-70 GM II, default | 2.9 (8.4) | 2.3 (5.6) | 0.8 (1.9) | | |
| Nikon PC 19mm f/4E, default | | 2.1 (6.4) | 0.8 (1.6) | 2.2 (6.5) | 2.5 (7.7) |
| Fujifilm GF 20-35, default | 2.1 (5.7) | 2.0 (5.5) | 0.9 (1.5) | | |
| Compare Sony + GF, default | 3.0 (9.7) | 3.0 (10.2) | 0.1 (0.1) | | |
| Sony, heavy | 3.8 (14.1) | 3.0 (11.5) | 2.1 (5.9) | | |
| Nikon PC 19, heavy | | 3.2 (11.7) | 1.9 (5.5) | 6.9 (28.4) | 8.2 (30.6) |
| Compare, heavy | 3.6 (14.7) | 4.7 (18.6) | 0.2 (0.1) | | |

Analysis drawer open on the Aberrations tab, diagnostic density, 1× CPU:

| Case | Main thread per tick | Worker per tick | Ticks of 40 that showed a new result |
| --- | --- | --- | --- |
| Sony zoom | 4.5 ms | 25 ms | 13 |
| Sony focus | 3.2 ms | 23 ms | 11 |
| Nikon PC 19 focus | 4.0 ms | 22 ms | 13 |
| Nikon PC 19 shift / tilt | 4.1 / 4.0 ms | 28 / 28 ms | 5 / 5 |
| Compare zoom / focus | 6.0 / 5.1 ms | 37 / 40 ms | 9 / 11 |

No case has a running outline animation, an outline behind its own `d` attribute, or a main-thread task over 50 ms at
1× CPU. At 4× throttle three tasks of 51–59 ms remain: two in the heavy Nikon PC 19 shift drag and one in the heavy
comparison zoom drag.

Not measured, and open below: any drawer tab other than Aberrations (R15), time to a tab's first result (R16), MTF
during a drag (R17), and any browser or display other than headless Chromium (R18).

## Targets

Held today, and to keep holding:

- Outline and marker positions agree on every frame of a drag: zero running `d` animations.
- No task over 50 ms during a drag at 1× CPU, drawer open or closed, single or comparison view.
- Sync median per tick: default single lens ≤ 3 ms; heavy settings ≤ 6 ms on a centered lens; heavy comparison ≤ 10 ms.
- At 4× CPU throttle, heavy drags on a centered lens stay under 25 ms per tick.
- Settled results are unchanged: every optics test passes without edits to expected values, and the settled drawing
  and analysis after release are bit-identical.

Still missed:

- Shift and tilt with heavy settings: 6.9 and 8.2 ms per tick against 6 ms, and 28–31 ms at 4× against 25 ms.
- Analysis tabs follow the slider: a new result on at least half the ticks of a drag (now 5–13 of 40).

## Constraints

From `agent_docs/decisions.md`; none of the items below may break these:

- Exact surface tracing, intersection tolerances and solver root selection stay as they are. No neighbor warm starts
  (2026-10-20). No "interactive" multiplier in `src/optics/trace/raySampling.ts` (2026-05-20).
- Prepared states have one owner, `src/optics/state/preparedGeometry.ts`; new per-state memos attach to the prepared
  geometry the way the chief-ray and field-geometry caches do, not to a second cache (2026-10-16).
- The raw diagram field (`computeFieldGeometryAtState`) and the analysis field
  (`computeAnalysisFieldGeometryAtState`) stay distinct (2026-09-24).
- The three ray hooks stay separate; `sx` / `sy` / `clampedRayEnd` are already stable; per-element closures in
  `DiagramElementLayer` are required (2026-07-06). Patent-station snapping stays at render time (2026-10-05).
- Tabs update live from the worker at settled quality; views receive only the typed projections in
  `src/components/hooks/analysisTransport.ts` (2026-11-29).
- Engine result changes need independent evidence and approval (2026-10-20). Every item here is behavior-preserving for
  settled output and uses the 2026-08-04 refactor gate.

## Open Items

Start each with a CPU profile of the row it targets, and take it only if the profile shows the named cost.

### R10. Reuse element outlines that only translate

- [ ] Effort: M–L · Risk: medium (rim lands, coatings, labels) · Targets every focus and zoom row, most at 4×

`computeElementShapes` resamples 97 points per face for every element on each geometry tick, although most elements in
a focus or zoom move keep their shape and only shift along z. Cache each element's local outline keyed by its own
surfaces, thickness and effective trims (which depend on neighbors), then place it. Files:
`src/optics/diagram/elementShapes.ts`, `surfaceOutline.ts`, `renderDiagnostics.ts`. Verification: path strings
bit-identical across a catalog sweep at five states per lens.

### R11. Reuse scene-locked chiefs on moved lenses

- [ ] Effort: M · Risk: medium (root selection across poses) · Targets PC-lens aperture ticks and the worker's
      shift/tilt pass

On an active shift or tilt, an aperture tick re-solves one moved chief per axis and wavelength although its inputs did
not change. Cache them in the exact `PerspectiveTraceContext`, keyed by direction, wavelength and solver options.
Files: `src/optics/perspective/fieldSampling.ts`, `src/optics/perspective/trace.ts`. Constraint: the 2026-10-20
warm-start decision; a hit must be the cold solve's own result.

### R13. Shift and tilt with heavy settings: profile the moved chromatic path

- [ ] Effort: S to measure, M to act · Risk: low to medium · Targets the heavy shift/tilt rows

Heavy shift and tilt are the only sync rows still over target; a centered heavy tick costs half as much. Profile
Nikon PC 19 shift and tilt with heavy settings and attribute the tick between moved-lens chromatic tracing
(`useChromaticRays` through `PerspectiveTraceContext`: four channels, each solved through the moved stop), scene-locked
chiefs (R11), element shapes (R10), React commit of several hundred ray paths, and garbage collection. Candidates, each
only with that evidence: reuse a channel's moved chief across fans in the same tick; commit ray fans as one `<path>` per
colour and family instead of one per ray; hoist per-tick allocations in the ray-segment compilers. Not a candidate: tracing fewer
rays or channels during a drag. Hidden off-axis channels still decide the fan-spread zone
(`src/optics/chromatic/zoneSelection.ts`), and density is the user's setting.

### R14. Raise the worker's refresh rate

- [ ] Effort: M · Risk: medium · Targets tab refreshes per drag

A worker pass for the Aberrations tab takes 22–28 ms for one lens and 37–40 ms per tick across both panes in
comparison, so a tab shows every third or fourth tick; shift and tilt show every eighth. In order of expected return:

1. `computePerspectiveFieldAberrations` dominates shift/tilt passes, mostly in `solveMeridionalSensorChief`. This is
   `EFFICIENCY_IMPROVEMENT_PLAN.md` P8, now with a visible effect.
2. Run a multi-second pass (vignetting, `EFFICIENCY_IMPROVEMENT_PLAN.md` P12) across two workers by field; fields are
   independent.

Constraints: results stay bit-identical to the synchronous path (the parity tests in
`__tests__/src/components/hooks/analysisWorker.test.ts`); no sampling change; one context per slider state in the
worker.

### R15. Measure every drawer tab during a drag

- [ ] Effort: S · Risk: none (measurement) · Targets the refresh-rate target for seven unmeasured tabs

The drawer cases open only the Aberrations tab. Give `scripts/benchmark-slider-drag.mjs` a tab option and record
worker time per tick and refreshed ticks for Summary, Chromatic, Coma, Distortion, Vignetting, Bokeh and Pupils on the
three drawer cases, centered and (Nikon PC 19) moved. Vignetting is the expected worst case: its pass takes seconds, so
it may show nothing new until release. Add the rows to Measurements and let them rank R14's two steps.

### R16. Time to a tab's first result

- [ ] Effort: S to measure, M to act · Risk: low · Targets drawer open, tab switch and lens switch

A tab used to compute in the render that mounted it. It now waits for the worker to start, rebuild the lens from its
canonical input and reply, and shows `AnalysisPending` until then. The worker starts on the first job, not when the
panel mounts. Measure click-to-first-chart for drawer open, tab switch and lens switch against the no-worker path on
the Sony and Nikon PC 19 cases. Candidates, only if the wait is visible: start the worker and send the lens when the
panel goes idle after mount; solve the first result for a selection synchronously at rest, as `useDiagramLocaSpread`
does. Constraint: no synchronous analysis while a slider is moving.

### R17. MTF during a drag

- [ ] Effort: S to verify · Risk: low · Targets the MTF tab

MTF stays on its own worker (`useMtfComputation`) behind a 150 ms debounce, so it probably refreshes only when the
slider pauses. Confirm what a drag shows (curves dimmed, progress, or stale without a cue). Then either record waiting
for a pause as intended in `agent_docs/decisions.md`, or drop the debounce during a drag and rely on the worker's
cancellation. Files: `src/components/hooks/useMtfComputation.ts`, `mtfWorkerClient.ts`.

### R18. Real browsers and displays

- [ ] Effort: S–M · Risk: none (measurement) · Targets everything above

Every figure here is headless Chromium on an M4 Pro, with no raster or GPU cost. Check by hand, heavy settings and
drawer open: Safari and Firefox on the Mac, Safari on an iPhone, Chrome on a mid-range Android phone. Look for
outlines trailing markers (browsers differ on transitioning `d`), module-worker support and the no-worker fallback,
and dropped frames in the browser's own performance tools. Where Playwright's WebKit and Firefox builds can run the
benchmark's animation and outline-lag probes, add a `--browser` option.

### R19. Name the animations still running during a drag

- [ ] Effort: S · Risk: low · Targets the zero-trailing-element target

The benchmark counts two or three running animations on aperture drags and one on shift and tilt drags. They predate
this work and no outline lags, so they are likely paint transitions on labels or readouts, but they are unidentified.
List them with `document.getAnimations()` during those drags (target element and property), and fix any that moves
geometry: position, size, `d`, `transform`, `points`. Then have the benchmark report geometry animations on any
element, not only outline lag.

### R20. Worker count and memory

- [ ] Effort: S to measure · Risk: low · Targets comparison view and phones

Each panel's worker holds its own rebuilt lens and prepared-state caches, starts on the first job (the colour readout
is enough, with the drawer closed) and lives until the panel unmounts or its lens changes. Comparison runs two, plus
the MTF worker while that tab is open. Measure heap per worker and total for the comparison case after a long drag.
Candidates, only if the total matters on a phone: end a worker after an idle period, or share one worker between
comparison panes.

## Not Planned

- Throttling or debouncing the slider itself, or coalescing ticks to animation frames: Chromium already delivers one
  `input` per frame, and a default tick fits the frame.
- Lower ray density or looser solver tolerances during a drag, beyond the existing heavy-lens clamp.
- Moving element outlines, rays, the stop or pupils off the main thread: they must land in the same frame as each
  other, or they separate the way outlines and markers did.
- Replacing inline SVG with canvas.

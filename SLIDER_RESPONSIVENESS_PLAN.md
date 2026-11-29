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
| Sony FE 24-70 GM II, default | 2.8 (11.3) | 2.1 (9.3) | 0.9 (3.3) | | |
| Nikon PC 19mm f/4E, default | | 2.0 (8.4) | 0.8 (3.1) | 2.1 (8.7) | 2.5 (10.4) |
| Fujifilm GF 20-35, default | 1.8 (8.1) | 1.9 (8.1) | 0.8 (3.1) | | |
| Compare Sony + GF, default | 3.2 (12.5) | 3.1 (13.2) | 0.2 (0.8) | | |
| Sony, heavy | 7.4 (29.8) | 6.0 (26.4) | 3.9 (18.5) | | |
| Nikon PC 19, heavy | | 7.0 (29.1) | 4.3 (19.6) | 7.8 (31.4) | 8.8 (35.9) |
| Compare, heavy | 8.2 (32.2) | 10.2 (45.4) | 0.2 (0.8) | | |

Analysis drawer open on the Aberrations tab, diagnostic density, 1× CPU:

| Case | Main thread per tick | Worker per tick | Ticks of 40 that showed a new result |
| --- | --- | --- | --- |
| Sony zoom | 4.8 ms | 24 ms | 10 |
| Sony focus | 3.4 ms | 22 ms | 12 |
| Nikon PC 19 focus | 4.4 ms | 24 ms | 9 |
| Nikon PC 19 shift / tilt | 4.3 / 4.6 ms | 26 / 25 ms | 4 / 5 |
| Compare zoom / focus | 6.2 / 6.6 ms | 36 / 44 ms | 9 / 9 |

No case has a running outline animation, an outline behind its own `d` attribute, or a main-thread task over 50 ms at
1× CPU. At 4× throttle the heavy rows still produce tasks of 56–80 ms (2–6 per single-lens drag, 13–27 in comparison).

## Targets

Held today, and to keep holding:

- Outline and marker positions agree on every frame of a drag: zero running `d` animations.
- No task over 50 ms during a drag at 1× CPU, drawer open or closed, single or comparison view.
- Sync median per tick, default single lens: ≤ 3 ms.
- Settled results are unchanged: every optics test passes without edits to expected values, and the settled drawing
  and analysis after release are bit-identical.

Still missed:

- Sync median per tick, heavy settings: ≤ 6 ms (now 6.0–8.8); heavy comparison: ≤ 10 ms (now 8.2–10.2).
- At 4× CPU throttle, heavy single-lens drags under 25 ms per tick (now 26–36).
- Analysis tabs follow the slider: a new result on at least half the ticks of a drag (now 4–12 of 40).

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

- [ ] Effort: M–L · Risk: medium (rim lands, coatings, labels) · Targets the heavy and 4× rows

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

### R13. Heavy-settings tick: profile the chromatic and dense-fan path

- [ ] Effort: S to measure, M to act · Risk: low to medium · Targets heavy single-lens sync and the 4× rows

The heavy rows are the only sync targets still missed. Profile Sony zoom and Nikon PC 19 tilt with heavy settings and
attribute the tick between chromatic tracing (`useChromaticRays`: four channels, on- and off-axis), element shapes
(R10), React commit of several hundred ray paths, and garbage collection. Candidates, each only with that evidence:
commit ray fans as one `<path>` per colour and family instead of one per ray; reuse the per-channel aiming model across
ticks that change only aperture; hoist per-tick allocations in the ray-segment compilers. Not a candidate: tracing fewer
rays or channels during a drag. Hidden off-axis channels still decide the fan-spread zone
(`src/optics/chromatic/zoneSelection.ts`), and density is the user's setting.

### R14. Raise the worker's refresh rate

- [ ] Effort: M · Risk: medium · Targets tab refreshes per drag

A worker pass for the Aberrations tab takes 22–26 ms for one lens and 36–44 ms per pane in comparison, so a tab shows
every third or fourth tick; shift and tilt show every eighth. In order of expected return:

1. `computePerspectiveFieldAberrations` dominates shift/tilt passes, mostly in `solveMeridionalSensorChief`. This is
   `EFFICIENCY_IMPROVEMENT_PLAN.md` P8, now with a visible effect.
2. Run a multi-second pass (vignetting, `EFFICIENCY_IMPROVEMENT_PLAN.md` P12) across two workers by field; fields are
   independent.

Constraints: results stay bit-identical to the synchronous path (the parity tests in
`__tests__/src/components/hooks/analysisWorker.test.ts`); no sampling change; one context per slider state in the
worker.

## Not Planned

- Throttling or debouncing the slider itself, or coalescing ticks to animation frames: Chromium already delivers one
  `input` per frame, and a default tick fits the frame.
- Lower ray density or looser solver tolerances during a drag, beyond the existing heavy-lens clamp.
- Moving element outlines, rays, the stop or pupils off the main thread: they must land in the same frame as each
  other, or they separate the way outlines and markers did.
- Replacing inline SVG with canvas.

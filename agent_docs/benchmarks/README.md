# Benchmarks

On-demand records for optics computation, SVG rendering and aberration-panel analysis/rendering.

## Command

```bash
npm run benchmark:optics-rendering
npm run benchmark:optics-rendering -- --dry-run
npm run benchmark:optics-rendering -- --report-only
npm run benchmark:optics-rendering -- --iterations=5 --warmups=2
npm run benchmark:optics-rendering -- --heavy --iterations=15 --warmups=2
npm run benchmark:optics-rendering -- --memory
npm run benchmark:optics-rendering -- --memory --heavy
```

A plain run measures the full matrix on the current checkout, writes one record, prunes old records and updates the
trend report. `--dry-run` validates module loading, schema and lens/cell keys without measuring or writing.
`--report-only` rebuilds the report from existing full-matrix records. It cannot be combined with heavy/memory modes
or a dry run. `--memory` runs only the memory session and takes no timing counts or dry-run flag. Unknown options fail.

The driver builds a Vite SSR bundle, then runs every measured pass in `scripts/benchmark-child.mjs`. Building and
measuring in the same process contaminates V8 object maps and heap measurements; the child imports only the prebuilt
bundle. A plain timed pass inherits the parent's Node flags. Heavy timed passes use raw heap mode; memory passes use
`--expose-gc`. Progress goes to stderr. There is no cross-commit benchmark mode or historical-engine adapter.

## Heavy Set

`--heavy` runs seven cells of the matrix, about half of its run time:

- `nikon-pc-nikkor-19mm-f4e-ed` at `default`, `stopped-close` and `interactive-drag`
- `canon-tse-50f28l-macro` at `stopped-close` and `interactive-drag`
- `sony-fe-24-70mm-f28-gm-ii` at `default`
- `fujifilm-gf-20-35mm-f4-r-wr` at `default`

The list is `HEAVY_BENCHMARK_CELLS` in `src/benchmarks/opticsRenderingBenchmark.tsx`, typed against the lens and
scenario lists. A cell runs on the caches the cells before it left, so a heavy record is comparable with other heavy
records and not with the same cells of a full run.

## Memory Session

`--memory` measures one scripted session on the current commit; `--heavy` selects the heavy set's four lenses,
otherwise all fifteen participate. A fresh child imports one prebuilt bundle with forced GC available.

Each of three cycles builds every lens in turn, sweeps focus, zoom, aperture and perspective shift/tilt one control
at a time, computes diagram rays and settled analysis for every state, then drops lens references. Measurements before
the first cycle, after each cycle and at the end include both `heapUsed` and `arrayBuffers`; their sum includes typed
array storage. The summary reports absolute retained memory and growth over the initial reading. Catalog size affects
the absolute figure, so record it with machine, Node and V8 versions.

A memory record has no timed scenarios. `config.memorySession` records the at-rest state, cycles and control sweeps.

## Output Policy

Plain runs write `agent_docs/benchmarks/runs/<timestamp>-<short-sha>.json`. At 15 JSON records, the runner prunes the
oldest until 14 remain. `benchmark-report.md` summarizes the newest ten full-matrix records. Dry runs never prune.
Records before 2026-10-12 were measured beside the build; later records use child processes, so that process change
can cause a step in the trend.

Heavy and memory records go to `agent_docs/benchmarks/sessions/`, outside the full-matrix trend and without automatic
pruning. Keep meaningful measurement records; delete trials. Heavy runs keep raw samples and untimed completed-work
tallies separately from timing so fast failure can be distinguished from successful computation. Status, grid size,
convergence and explicit skips remain evidence to review, not a cross-commit comparison verdict.

Do not hand-edit run JSON. After report-format changes use `--report-only`. Keep machine, Node version and workload
fixed when interpreting trends. Reduced sampling, unsupported returns and changed physical models do not establish a
speedup. Temporary instrumentation may measure evaluation counts; counters do not belong in production.

### Record Schema

`benchmarkReport.ts` owns schema version 3. Plain records retain the original result, summary, environment and git
shape, including schema-1 `total` compatibility. Session records add raw `samplesMs`, deduplicated `workTallies` with
entry references, subset `config.cells` / `caseSet`, or `memory.head` and `config.memorySession`. The `head` memory key
is retained as the single session's serialized name. Records contain no base side, bootstrap or regression verdict.

## Slider Drag Benchmark

```bash
npm run benchmark:slider-drag
npm run benchmark:slider-drag -- --throttle=4
npm run benchmark:slider-drag -- --only=compare --out=drag.json
npm run benchmark:slider-drag -- --url=http://localhost:4173 --dry-run
```

The Node benchmarks above time computation only. This one measures what a slider tick costs in a browser: it builds
the client without minification, serves it, and in headless Chromium drags every slider of ten fixed views (three
lenses and one comparison pair, at default and heaviest display settings and with the analysis drawer open). A drag
is 40 `input` events on the real range input, each followed by two animation frames; the first eight ticks are
measured but left out of the medians.

Per case and slider it prints the median and maximum time inside the event dispatch (React render and commit), the
main-thread script time per tick including deferred work, the script time per tick spent on worker threads, on how
many ticks the open analysis tab changed, style-recalculation and paint totals, the most CSS animations running at
once, how far a glass outline's painted path trailed its `d` attribute, and every main-thread task over 50 ms. An
outline lag above zero means element paths are being animated and will separate from their markers during a drag. A
tab that updates on few ticks is not live: its results are being held or discarded while the slider moves.

It is report-only: nothing is written unless `--out` names a file, and no record is committed by default. `--url`
measures a server that is already running, `--throttle` sets Chromium's CPU slowdown, `--only` filters case ids by
substring. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` when the installed Chromium is not the build Playwright expects.
Headless Chromium does not rasterize to a display, so GPU and raster cost are outside these figures. Compare a
baseline checkout and a branch in one sitting on an otherwise idle machine; absolute times drift between sessions.

## MTF Benchmark

```bash
node --import ./scripts/ts-js-specifier-hook-register.mjs scripts/benchmark-mtf.mjs
node --import ./scripts/ts-js-specifier-hook-register.mjs scripts/benchmark-mtf.mjs --method=diffraction --spectrum=photopic --fields=11
node --import ./scripts/ts-js-specifier-hook-register.mjs scripts/benchmark-mtf.mjs --method=diffraction --finite --stopped-down --iterations=15 --warmups=2
```

This separate computation benchmark prints JSON to stdout without writing source files. It reports each sample and
median at grid caps 32/64/128/256, image-height coordinates, availability and convergence. Warmups default to one and
measured iterations to three. Method is `geometric` (default) or `diffraction`; spectrum is `reference` (default), `cdf`
or `photopic`. `--fields=N` chooses 2–101 evenly spaced fractions (default three); `--sweep` chooses nine.
`--stopped-down` uses one quarter of both open aperture radii. `--finite` selects the documented GF80mm station.
`--diffraction` and `--cdf` remain aliases. Value flags accept a following argument or `=value`; unknown flags fail.

Redirect stdout to JSON. `mtf-geometric.json`, `mtf-diffraction.json`, `mtf-spectral.json` and `mtf-finite.json` retain
the latest corresponding measurements. A rejected field is not a completed MTF timing. Browser latency also includes
worker startup, debouncing, messages and rendering, which these Node runs do not measure.

## MTF Drift Signature

Run `npm run audit:mtf-drift` before and after changes to tracing, pupil sampling or MTF kernels. This opt-in
numerical signature check is separate from `npm test` and manufacturer-chart comparisons. The baseline is
`reports/data/mtfDriftSignature.json`; `npm run audit:mtf-drift -- --update` replaces it after review. Every moved
value needs an explanation in the PR. The absolute 1e-7 tolerance measures repeatability, never optical accuracy.
The workload fixes the grid cap at 64 and records the actual grid, including early convergence; it pins numbers
without judging convergence. It uses the spherical Canon Serenar 50mm f/1.8, retrofocus Sony FE 12–24mm f/2.8 GM
at 12mm, and Fujifilm GF 80mm f/1.7 at infinity and its verified finite station. Both methods, reference and photopic
spectra, design and best-axial focus run wide open at fields 0 and 0.7 and 0/10/30/50 lp/mm. Values are rounded to
1e-9; status and settings changes also fail. Lens-file SHA-256 hashes and a combined hash of sorted optics source
paths and contents distinguish input edits; moved values with unchanged engine and lens hashes report nondeterminism.

## Coverage

The rendering suite measures 15 representative lenses across four scenarios:

- simple classic prime
- Voigtlander APO-Lanthar 50mm f/2
- compact modern wide/aspheric
- fast high-correction prime
- standard and tele zooms
- macro/focus-heavy lens
- perspective-control wide (Nikon PC Nikkor 19mm f/4E ED)
- perspective-control close-focus macro (Canon TS-E 50mm f/2.8L Macro)
- fisheye/projection path
- large-format wide zoom
- fully Sellmeier-covered complex APO zoom
- Sigma APO Macro 180mm f/2.8 and 150mm f/2.8 heavy macro lenses
- folded mirror/reference path

The scenarios are `default`, `stopped-close`, `tele-dense-chromatic` and `interactive-drag`. `stopped-close` and
`interactive-drag` carry shift and tilt, which move the two perspective-control lenses and leave every other lens
centered; `interactive-drag` also uses reduced analysis sampling to represent slider-drag responsiveness.

Each run records:

- main pipeline categories: `build`, `layout`, `rays`, `analysis`, `svgRender`, `totalCold`, and `totalWarm`
- analysis subcategories for a centered lens: optical summary, distortion curve, distortion field grid, vignetting, pupil
  aberration, bokeh pair, and best focus
- analysis subcategories for a moved lens: perspective focus, field aberrations, chromatic, distortion, vignetting, and
  pupils, which replace the centered ones other than the optical summary
- aberration-panel data categories: spherical aberration, SA profile, SA blur character, field curvature, chromatic field
  curvature, field-curvature bundle, and coma
- aberration-panel render categories: full tabs plus section-level spherical, field curvature, astigmatism, meridional
  coma, sagittal coma, and coma preview rendering
- explicit skips for folded-system sections guarded by the UI, and for the centered sections a moved lens replaces

## Notes

The runner builds the benchmark module through Vite SSR so TypeScript, TSX, React, and `import.meta.glob` catalog imports
resolve the same way they do in the app. It is intentionally opt-in and is not called by `test`, `build`, `lint`,
metadata generation, glass reports, or mirror reports.

# Gotchas — LensVisualizer

Non-obvious constraints and failure modes: one trap per bullet, with the full rule in the linked doc.

- Trace-path, folded/mirror (`opticalPath`, `surfaceOrder`, `imagePlane.normal`, `interaction.normal`, `mirrorKind`,
  `innerSd`), and field-launch (`projectionLaunchSlopeForField`, `solveChiefRay`) conventions are defined in
  `agent_docs/architecture/optics-engine.md`; lens-file authoring rules are in `src/lens-data/LENS_DATA_SPEC.md`. Do not
  reintroduce a legacy trace selector, per-lens rollout state, or a `traceMode` option.
- Rebuilding the same canonical identity reuses its compiled/runtime owners. Mutating a runtime or a supplied z array
  invalidates identity-based assumptions; create new inputs instead. Prepared geometry and request cache keys and
  bounds are in `architecture/optics-engine.md` (Prepared Geometry; Cache Ownership And Architecture Guards).
- Archived V1 files are refused by app ingest; use [`workflow.md`, Adding Archived V1 Files](workflow.md#adding-archived-v1-files).
- Weak ownership alone does not bound a live owner's cache. Register a finite working set and preserve pure
  recomputation on eviction (`architecture/optics-engine.md`, Cache Ownership And Architecture Guards).
- A prepared geometry does not include stop-down. Build a new analysis request when physical aperture or sampling
  changes; otherwise a lazy context may legitimately return the previous result (`architecture/optics-engine.md`,
  Analysis Requests, Context and Jobs).
- `solveChiefRay` solves the real chief ray through the stop at every field but 0°, with safeguarded Illinois
  refinement and scan fallback, and returns a typed status plus `vectorLaunch` when applicable. Near the axis a long
  lens's pupil moves a long way for a tiny launch change, so a fixed stop-height tolerance accepts the paraxial seed
  there (the Sony FE 400 mm at 0.01° and below); the tolerance shrinks with the field below 1° instead.
- A centrally obstructed stop blocks its stop-centre chief ray at every field. `solveChiefRay` still returns that
  launch, which centres a pupil fan, but never trace it to the image as a field reference: use the annulus reference
  rays, and count a ray as reaching the image only when it follows the designed hit sequence, because a ray through the
  primary's perforation lands on the image plane too (`architecture/optics-engine.md`, Obstructed Stops).
- A generalized (folded) trace already ends on the image surface. Adding `u·d` from the last array surface, as the
  sequential helpers do, is wrong whenever the last authored gap is not zero, and the last array surface is often not
  the last surface the ray meets. Land folded rays with `foldedImageLanding`, and re-land on a shifted sensor from the
  final physical hit (`architecture/optics-engine.md`, Obstructed Stops).
- A loop or interaction-limit exit can already be off-path. Use `DesignPath.classify` before charging a failed
  trace to unresolved beam flux ([Obstructed Stops](architecture/optics-engine.md#obstructed-stops)).
- The annulus pair's plate scale on a defocused plane varies with the sensor position. Keep it out of EFL and
  focus-breathing readouts ([Distortion](architecture/optics-engine.md#distortion)).
- `traceParaxialSurfaces` follows construction order and cannot measure folded power. Use the folded cardinal
  solver where supported ([Cardinal Elements](architecture/optics-engine.md#cardinal-elements)).
- A positive obstruction estimate can describe an iris closed over the obstruction. Use `annularStopZone` to
  identify a usable annulus ([Obstructed Stops](architecture/optics-engine.md#obstructed-stops)).
- Never reach the image with `y + u·d` or a bare `skewImagePlaneIntercept` transfer in new code: pass the lens's
  `imageSurface` (null when flat) so a curved sensor lands rays on its surface, and keep the flat branch verbatim
  (`architecture/optics-engine.md`, Image Surface).
- Sign conventions: field-curvature shift is positive aft (toward the sensor) and negative fore; the Petzval shift is
  negated relative to geometric sag so it matches the T/S direction for converging systems; coma spot diagrams put
  sagittal on the horizontal axis and tangential on the vertical.
- Cardinal overlays stay behind `ENABLE_CARDINAL_ELEMENTS`. Render H/N and H′/N′ as explicitly coincident for same-index
  systems, and never describe nodal points as no-parallax or panoramic rotation points.
- SD validation is slope-based (`sagSlopeRaw`, rim threshold ~64.2°), not the old `sd/|R| ≤ 0.90` proxy — aspheres with
  K near −1 legitimately exceed 0.9. Front/rear SD ratio ≤ 3.0; cross-gap sag intrusion ≤ `gapSagFrac × gap` (default
  0.90); production tests fail if `computeElementRenderDiagnostics()` would hide more than 0.25 mm of a surface.
- Station `nominalFNumber` must appear on every zoom station or none; a scalar design f-number lives at
  `aperture.nominalFNumber`, never both (`src/lens-data/LENS_DATA_SPEC.md`, Stop and Aperture).
- `buildLens()` derives the physical stop from the design f-number and whole-system EFL, so appending surfaces behind the stop
  resizes the iris unless the design f-number is rescaled by the same focal ratio. `attachTeleconverter()` does this per zoom
  station, measuring on the plate-expanded prescription; see `agent_docs/architecture/optics-engine.md`.
- Entering or leaving compare mode changes route and mounts a fresh viewer initialized from the URL, before the debounced
  URL writer runs. State that must survive goes in the navigation's own query (`agent_docs/adding_url_state.md`).
- In patent-positions mode `state.sliders` (and the `zoom` / `focus` / `aperture` URL params) may be off-station until
  the first step. Anything that draws or analyses the single lens must use the resolved `focusT` / `zoomT` /
  `aberrationT` / `stopdownT` returned by `useLensComputation`, not `state.sliders`.
- Some zoom patents publish only infinity-focus spacing tables; copying them unchanged into the close-focus slot leaves
  the focus slider visually static. Infer close-focus pairs only for the true focusing gaps, preserve the mechanism
  constraint (a single rigid translator keeps the adjacent-gap sum constant), and document the approximation in the
  file header and `focus.description`.
- A zoom with more than three authored stations must mark its published zoom stations, even when every station is a
  source row; `__tests__/src/lens-data/publishedStations.test.ts` fails otherwise. A flagged focus keyframe that moves
  no `gaps` value fails validation (`src/lens-data/LENS_DATA_SPEC.md` § Published Stations).
- The `import.meta.glob` patterns in `src/utils/catalog/lensCatalog.ts` are relative to that file (`../../lens-data/`),
  and analysis files match by relative stem path — naming and placement matter for auto-registration.
- `scripts/prerender.mjs` validates that every route pattern in `src/routes/routeManifest.tsx` is covered by
  `src/generated/build-metadata.json`; a new pattern without a `scripts/generate-build-metadata.mjs` update fails the
  build. Client-only patterns (e.g. `/compare/:slugA/:slugB`) are exempt via `CLIENT_ONLY_PATTERNS`.
- Cloudflare silently drops any `public/_redirects` rule whose source ends in `/*` and whose target ends in `/index`
  or `/index.html`: its parser logs "Infinite loop detected" and ignores the line. The compare fallback targets `/`
  for this reason; see the comment in `public/_redirects` before changing it.
- `vite.config.js` sets `base: '/'`; Cloudflare Pages serves production from the domain root.
- `tsconfig.json` is `strict: true` with `allowJs: false`; `.data.ts` lens files are type-checked through the `"src"`
  include. Test files are `.ts`, and Vitest resolves `.js` import specifiers to `.ts` sources automatically.
- The report generators in `reports/*.report.ts` never run in `npm test` and, outside the post-merge refresh, write
  only the gitignored `.reports/` preview, which each run clears first; a `git diff` of `agent_docs/generated/` after
  `npm run generate:reports` therefore shows nothing — use `npm run reports:diff`. The six-digit and
  glass-coverage-opportunities scans skip their rewrite when the patent inventory is empty
  (`agent_docs/README.md` § Generated reports and benchmarks).
- GitHub starts no `push` or `pull_request` workflow, not even a failed run, when the pushed commit's message, or a pull
  request's head commit message, contains a skip marker (`[skip ci]`, `[ci skip]`, `[no ci]`, `[skip actions]`,
  `[actions skip]`) anywhere, body included. Only the report refresh bot's commits should carry one; a commit that merely
  describes the bot must not quote it, or its pull request shows no checks until a later commit lands on top.
- `.git-blame-ignore-revs` lists the initial Prettier commit. GitHub honors it automatically; locally run
  `git config blame.ignoreRevsFile .git-blame-ignore-revs`.
- Keep `react`, `react-dom`, `@types/react`, and `@types/react-dom` on the same React 19 line. `react-helmet-async` 3
  delegates metadata to React 19's native hoisting, so its old SSR context is intentionally empty; prerender metadata
  must continue through the boundary/extraction path in `src/entry-server.tsx`. See
  `agent_docs/records/react-types-downgrade-2026-07-07.md` for the resolved React 18-era mismatch.
- `analysisDrawerOpen` is NOT persisted to localStorage (the drawer always starts closed); `analysisDrawerTab` IS
  persisted so the last-used tab is remembered. The drawer also closes on `SET_LENS_A` and `ENTER_COMPARE` so stale
  analysis never shows for a new lens.
- The drawer stays open across `SET_OPTICAL_CONFIGURATION` and `SET_TELECONVERTER`, which replace `L` without a
  remount. `AnalysisDrawerContent` defers `L` in the same snapshot as its slider inputs and perspective context; a
  prepared-state/perspective-context mismatch throws in `createAnalysisRequest`; see `architecture/optics-engine.md`
  (Analysis Requests, Context and Jobs).
- `AsphericComparisonOverlay` is an `OverlayModal` opened from `ElementInspector`, not a drawer tab; its open state in
  `useOverlayState.ts` is the only overlay outside the URL-shareable `panels` slice
  (`agent_docs/architecture/viewer-and-diagram.md`).
- New analysis tabs: `agent_docs/adding_an_analysis_tab.md`. New URL-shareable fields: `agent_docs/adding_url_state.md`.
- Mount and image-format ids are single `:param` route segments (`/mounts/:mountId`, `/formats/:formatId`). An id with a
  `/` never matches, so the prerender emits a noindex Page Not Found and `seo-audit` reports a missing canonical. The
  slug rule lives in `src/utils/catalog/lensTaxonomy.ts` and is guarded by `lensTaxonomy.test.ts`.
- Browser translators replace React-owned Text nodes, so a changing text run that shares its element with other
  children crashes on removal or freezes on update in a translated page. Keep it in its own element
  (`code_conventions.md`, Translator-Safe Display Text); `translation/owned-text` and the browser suite's detached-text
  audit enforce it.
- Writing markdown through a string that evaluates backslash escapes (a JS or Python literal, `echo -e`) turns `\nu`,
  `\tan`, `\frac` and `\approx` into a line break, tab, form feed and BEL. The first two still render, as the wrong
  letters (`u_d`, `an`). Write files from raw text; the strict math check in `ThemedMarkdown.test.tsx` catches all four
  (`article_formatting.md`, Math).

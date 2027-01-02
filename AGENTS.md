# CLAUDE.md - LensVisualizer

## Project Overview

LensVisualizer (public site: Surface & Stop) is an interactive React + TypeScript optical lens cross-section visualizer.
It renders patent-derived camera lens sections as inline SVG, traces rays in real time, and exposes analysis tools for
aberrations, pupils, distortion, vignetting, bokeh, chromatic behavior, glass, lens comparison, perspective-control
movement, folded mirror paths, annular apertures, arbitrary image planes, and projection-aware fisheye tracing. Mount
pages render programmatic camera/lens mount interface diagrams. The site is prerendered for SEO and deployed to
Cloudflare Pages.

## Tech Stack

- React 19 functional components + TypeScript strict mode; React Router 8, Vite 8, Vitest, Testing Library
- Inline SVG rendering only (no canvas for lens diagrams); inline styles only (no CSS files or UI libraries)
- `react-helmet-async` for SEO metadata; `react-markdown` with remark/rehype plugins for articles and lens notes

## Project Map

Top-level layout; the full tree with `src/components/*` subfolders is in `agent_docs/architecture.md`.

```text
src/main.tsx          - React entry point (src/entry-server.tsx is the SSR/prerender entry)
src/router.tsx        - Browser router built from src/routes/routeManifest.tsx
src/routes/           - Shared route manifest
src/generated/        - Build-generated metadata and maker-prefix JSON (gitignored)
src/pages/            - Route-level page components (lensIndex/ holds the lens library module)
src/components/       - React UI: controls, diagram layers, display/analysis, layout, hooks, markdown, mount, search
src/i18n/             - Interface messages per language (messages/en is the source) and msg()
src/comparison/       - Comparison mode feature module
src/lensBuilder/      - Pure authored V2 draft edits, validation, export, glass search, and share links
src/optics/           - Pure optical engine and analysis helpers (public barrels; geometry, math, trace, field, prescription, state, first-order, analysis, mount)
src/types/            - Shared TypeScript types
src/utils/            - State, URL sync, themes, catalog, SEO, metadata utilities
src/lens-data/        - Auto-registered *.data.ts prescriptions, *.teleconverter.ts converters, *.analysis.md notes,
                        *.audit.md audit logs
src/mounts/           - Mount diagram *.mount.ts specs, schema, and authoring guide
src/content/          - Auto-registered markdown articles, static content, and changelog/ entry files
src/benchmarks/       - Optics/render benchmark harness
scripts/              - Metadata, folder-readme, prerender, sitemap, SEO, and lens-data build helpers
__tests__/            - Vitest unit/component/script tests
reports/              - Report generators (local previews in .reports/; main's post-merge refresh writes agent_docs/generated/)
agent_docs/           - Focused agent docs; start at agent_docs/README.md
```

## Commands

```bash
npm install
npm run dev                     # Generate metadata, then start Vite on http://localhost:5173
npm run build                   # Organize lens data, generate metadata, build, prerender, sitemap, RSS feeds
npm run generate:metadata       # Organize lens data, refresh src/generated/
npm run generate:readmes        # Write gitignored per-folder import maps (src/**/readme.md) on demand
npm run test                    # Vitest; pretest regenerates src/generated/
npm run typecheck
npm run lint                    # npm run lint:fix to auto-fix
npm run format:check            # npm run format to fix
npm run generate:reports        # Preview every report into gitignored .reports/ (not part of npm test)
npm run generate:glass-reports  # Preview the glass reports after glass-data changes
npm run generate:mount-svgs     # Preview mount SVG specifications after src/mounts/ changes
npm run reports:diff            # What the last preview changes in the committed agent_docs/generated/ reports
npm run where-used -- <file>[#<symbol>]  # Importers of a file, or every use of an export through barrels
```

Full script inventory (audits, benchmarks, feeds, branding, SEO): `agent_docs/workflow.md` § Commands.

## Agent Docs

Read the smallest relevant doc before changing an area. `agent_docs/README.md` is the tagged index
(`[policy]` `[recipe]` `[architecture]` `[queue]` `[record]` `[generated]`); route by task:

- Architecture and subsystem boundaries: `agent_docs/architecture.md`, then the matching `agent_docs/architecture/*.md`
- Change recipes (lens, article, route, analysis tab, URL state, UI control, theme token, tests): `agent_docs/adding_*.md`,
  `agent_docs/testing_recipes.md`, `agent_docs/theme_tokens.md`
- Lens data formats: `src/lens-data/LENS_DATA_SPEC.md`, `src/lens-data/LENS_ANALYSIS_SPEC.md`,
  `src/lens-data/LENS_MOUNT_FORMAT_OPTIONS.md`, `src/lens-data/TEMPLATE.data.ts.template`,
  `src/lens-data/TELECONVERTER_DATA_SPEC.md`; mounts: `src/mounts/MOUNT_SVG_SPEC.md`
- Patent and semi-diameter audits: `agent_docs/lens-patent-audit.md`, `agent_docs/patent-figure-sd-audit-procedure.md`;
  open queues: `agent_docs/sd-audit-queue.md`, `agent_docs/lens-mount-format-backfill.md`, glass queues via the index
- Planned features: `FEATURE_ADDITION_PLAN.md`; open efficiency items: `EFFICIENCY_IMPROVEMENT_PLAN.md`; trace-model status
  and deferred work: `TRACE_MODEL_IMPROVEMENT_PLAN.md`; MTF accuracy findings and open stages: `MTF_ACCURACY_PLAN.md`;
  comparison-mode analysis workspace: `COMPARISON_ANALYSIS_PLAN.md`
- Standing "do not rebuild / do not fix" decisions: `agent_docs/decisions.md`; failure modes: `agent_docs/gotchas.md`
- Conventions and process: `agent_docs/code_conventions.md`, `agent_docs/commenting_guide.md`, `agent_docs/workflow.md`,
  `agent_docs/changelog.md`, `agent_docs/article_formatting.md`; what to document where: `agent_docs/documentation-policy.md`

## Core Working Rules

- Keep optics helpers pure; analyses take `AnalysisRequest`, field/trace helpers take prepared geometry, and UI adapters
  take `RuntimeLens`. Use the public barrels in `agent_docs/architecture/public-functions.md`.
- Exact surface tracing is the only trace path. Do not add per-lens trace rollout state or thread `mode` / `traceMode`
  options through new helpers.
- Fisheye and ultra-wide field launch go through `src/optics/projection.ts` and `solveChiefRayForRuntimeLens`; do not inline
  `Math.tan(field)` or bypass the bounding-sphere vector path.
- Mirror/folded systems opt into `LensDataV2Input.opticalPath` and per-surface `interaction` / `innerSd`. Keep ordinary
  sequential defaults for refractive lenses, use explicit `surfaceOrder` when hit order is known, and route folded
  stop/chief-ray solves through the generalized tracer instead of sequential `stopAt` partial traces.
- Folded and centrally obstructed analyses count design-path rays only (`foldedDesignPathForState`), take their field
  reference from the annulus pair on an obstructed stop (`annularFieldReference`; no virtual chief ray) and land rays
  with `foldedImageLanding`. Availability is per section in `analysis/analysisMovementSupport.ts`: side or tilted image
  planes, diffraction MTF and finite-conjugate launch stay refused. Never run the sequential paraxial tracer or add the
  last authored gap on a folded path (`agent_docs/architecture/optics-engine.md`, Mirror And Folded Optical Paths).
- A curved sensor, film gate or focal surface is `LensDataV2Input.imageSurface` (shape only; flat is `null`). Reach the
  image through `skewImagePlaneIntercept(..., imageSurface)` or `landImageSurface*`, never `y + u·d`, and keep the flat
  branch verbatim (`agent_docs/architecture/optics-engine.md`, Image Surface).
- Source-listed camera-side cover glass / filter plates go in `LensDataV2Input.rearPlates` with the source's physical gaps;
  never fold t/n into the last gap by hand. `buildLens()` traces them everywhere and hides them from drawing via
  `synthetic`. A required drop-in filter in the lens's own holder is a drawn `Plane-Parallel Plate` element instead.
- Another camera's sensor glass is the reader's choice: `simulateSensorStack()` swaps it in before `buildLens()`, and the
  source prescription stays the default. Lens files state `rearPlates[].identity` and `sensorStack`; profiles come from
  `src/utils/catalog/sensorStackProfiles.ts` on evidence, never from fitting MTF charts
  (`agent_docs/adding_a_sensor_stack_profile.md`).
- Detachable teleconverters are `*.teleconverter.ts` entities composed onto a host by `attachTeleconverter()` before
  `buildLens()`; never author a host + converter copy, and keep `buildLens()` and analyses converter-unaware. Built-in
  converters stay on `catalog.opticalConfiguration`.
- Keep slider-state-dependent analysis out of `buildLens()`; analysis tabs compute from current focus/zoom/aperture state.
- Author finite-only focus with `focus.range` ([Focus](src/lens-data/LENS_DATA_SPEC.md#focus-focus)). Use
  `isInfinityFocus(lens, focusT)` for the display cutoff. MTF requires exact-zero focus on infinity-capable lenses for
  collimated launch. MTF requires a source-certified conjugate at other focus positions and throughout finite-only ranges.
- The browser fetches one prescription per lens: `LENS_CATALOG[key]` exists only once loaded, so routes `preload` the
  lenses they name and viewer switches go through `useAfterLensLoad`. Never import every `*.data.ts` into client code
  (`agent_docs/architecture/routing-and-content.md`, Prescription Loading).
- Use existing shared utilities/components before adding new abstractions; render article and lens-description markdown
  with `src/components/markdown/ThemedMarkdown.tsx`.
- Add analysis drawer tabs by following `agent_docs/adding_an_analysis_tab.md`; add shareable view state by following
  `agent_docs/adding_url_state.md`.
- Released share-link versions (`src/lensBuilder/share/v1/`) are frozen: links people sent decode only with that exact code
  and dictionary. Put improvements in a new version (`agent_docs/adding_a_share_link_version.md`).
- Keep perspective-control movement in `src/optics/perspective.ts` (implemented in `perspective/lensMovement.ts`) unless explicitly upgrading full moved-optics analysis.
- Interface text that has a key in `src/i18n/messages/` is read with `msg()`, one whole sentence or label per key.
  Workers and `src/optics/` return keys, never text (`agent_docs/architecture/localization.md`).
- Update all four theme variants when changing theme color tokens (`agent_docs/theme_tokens.md`).
- Lens data and content are auto-discovered; avoid manual catalog/route edits unless changing the pipeline itself.
- Never commit `agent_docs/generated/` or the README lens count: `.github/workflows/refresh-reports.yml` refreshes them on
  `main` after merge, and CI refuses them in PRs. Preview with `npm run generate:reports` and `npm run reports:diff`.
- Do not commit per-lens or per-batch test files; the corpus sweeps already validate every catalog lens. Only a shared
  engine, UI, or data-contract regression justifies a new test, added as the smallest synthetic case to the matching
  subsystem suite (`agent_docs/architecture/testing.md`).
- `catalog.lensMounts` and `catalog.imageFormat` use canonical ids from `src/utils/catalog/lensTaxonomy.ts`; do not free-type labels.
- Mount diagrams: author `src/mounts/*.mount.ts` with `satisfies MountSpecInput`, register in `src/mounts/index.ts`, keep
  `src/types/mount.ts` and `src/mounts/lens-mount.schema.json` in sync, then preview with `npm run generate:mount-svgs`.
- Documentation follows `agent_docs/documentation-policy.md`: no per-branch records, delete queue rows when done, one
  rule in one place, and keep this file under 200 lines and byte-identical to `AGENTS.md`.

## Adding Content

- Lens: `agent_docs/adding_a_lens.md` (template, `satisfies LensDataV2Input`, optional `*.analysis.md`, canonical mount/format ids).
  A prescription from a book or journal is a literature reconstruction in its own `literature/` folder:
  `src/lens-data/LENS_DATA_SPEC.md` § Literature reconstructions.
- Camera sensor glass: `agent_docs/adding_a_sensor_stack_profile.md`.
- Teleconverter: `agent_docs/adding_a_teleconverter.md` (`satisfies TeleconverterDataV2Input`;
  hosts declare `catalog.acceptsTeleconverters`).
- Mount diagram: `src/mounts/MOUNT_SVG_SPEC.md`, then preview with `npm run generate:mount-svgs`.
- Article: `agent_docs/adding_an_article.md` (`slug` and `title` frontmatter; `series`/`seriesOrder`; `toc: true` for long pieces).

## Verification

Before starting LensVisualizer work, fetch `origin/main` and use its latest commit as the base. Fast-forward a clean
`main` checkout with `git pull --ff-only origin main`. If updating would disturb local changes or divergent history, use a
separate checkout based on the fetched tip. Record the base commit when reporting a catalog audit.

Before commits or PRs:

```bash
npm run typecheck && npm run format:check && npm run lint && npm run test
```

`typecheck` and `test` regenerate `src/generated/` through their `pre*` hooks, so they work on a fresh clone. Run
`npm run generate:metadata` first only when running lint alone or when stray root-level lens files need organizing.
Run `npm run build` for route, metadata, lens-data organization, SEO, article, or sitemap changes. Production deploys
through Cloudflare Pages with a GitHub Pages mirror; see `agent_docs/workflow.md`.

## Compaction Instructions

When compacting context, preserve:

- The current task description and acceptance criteria
- The list of files modified in this session
- Active build/test commands and their last results
- The `agent_docs/README.md` routing so focused docs can be re-read as needed

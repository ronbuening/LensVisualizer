# Agent Docs

Focused docs for agents working in LensVisualizer. Read the smallest relevant doc before changing an area, then follow
links outward only when the task crosses boundaries. Every living doc is listed here once with a tag;
`documentation-policy.md` says what goes where and when it is deleted, and `__tests__/docDrift.test.ts` enforces the
index.

Tags: `[policy]` how we work · `[recipe]` steps for one change type · `[architecture]` how the code works now ·
`[queue]` open work only · `[record]` linked historical or in-progress notes · `[generated]` regenerable reports.

## Policy and conventions

- [policy] [`documentation-policy.md`](documentation-policy.md) — where things go, what is not documented, retention triggers, CLAUDE.md rules
- [policy] [`decisions.md`](decisions.md) — verified-healthy, rejected, and excluded items; check before "fixing" or rebuilding
- [policy] [`workflow.md`](workflow.md) — commit style, the full npm script inventory, CI, deployment
- [policy] [`code_conventions.md`](code_conventions.md) — naming, TypeScript, the optics public seam, formatting, architecture constraints
- [policy] [`commenting_guide.md`](commenting_guide.md) — comment the why, not the what
- [policy] [`changelog.md`](changelog.md) — `/updates` entry rules for the one-file-per-entry `src/content/changelog/`
- [policy] [`article_formatting.md`](article_formatting.md) — markdown polish expectations for articles
- [policy] [`gotchas.md`](gotchas.md) — non-obvious constraints and failure modes, with pointers

## Architecture

- [architecture] [`architecture.md`](architecture.md) — subsystem index, system shape, full project map
- [architecture] [`architecture/program-flow.md`](architecture/program-flow.md) — route shell and diagram computation flow (Mermaid)
- [architecture] [`architecture/public-functions.md`](architecture/public-functions.md) — import boundaries and which public barrel to use
- [architecture] [`architecture/routing-and-content.md`](architecture/routing-and-content.md) — routes, SSR, SEO, articles, generated metadata
- [architecture] [`architecture/viewer-and-diagram.md`](architecture/viewer-and-diagram.md) — LensViewer, diagram panels, zoom/pan, error tiers
- [architecture] [`architecture/ui-components.md`](architecture/ui-components.md) — controls, display components, markdown renderer, analysis tabs
- [architecture] [`architecture/optics-engine.md`](architecture/optics-engine.md) — tracing, launch conventions, folded paths, aberrations, diffractive surfaces, validation
- [architecture] [`architecture/mount-diagrams.md`](architecture/mount-diagrams.md) — mount data, polar geometry renderer, `/mounts` pages, SVG generator
- [architecture] [`architecture/state-and-utilities.md`](architecture/state-and-utilities.md) — reducer state, preferences, URL sync, themes, utilities
- [architecture] [`architecture/localization.md`](architecture/localization.md) — interface messages, translations, plural and worker rules, adding a language
- [architecture] [`architecture/comparison.md`](architecture/comparison.md) — comparison mode, shared sliders, compare URLs
- [architecture] [`architecture/prescription-export.md`](architecture/prescription-export.md) — the export link and dialog, the syntax of each file format, the field-by-field translation and how sure each rule is
- [architecture] [`architecture/testing.md`](architecture/testing.md) — test layout, regression anchors, optics architecture guards, and the per-lens test retention policy

## Recipes

- [recipe] [`adding_a_lens.md`](adding_a_lens.md) — lens data workflow and validation troubleshooting; field rules live in `src/lens-data/LENS_DATA_SPEC.md`
- [recipe] [`adding_a_teleconverter.md`](adding_a_teleconverter.md) — detachable teleconverter workflow; field rules live in `src/lens-data/TELECONVERTER_DATA_SPEC.md`
- [recipe] [`adding_a_sensor_stack_profile.md`](adding_a_sensor_stack_profile.md) — evidence and steps for a camera sensor-glass profile or a mount default
- [recipe] [`lens-data-integration-handoff.md`](lens-data-integration-handoff.md) — copy-ready AI handoff for constructing data/analysis pairs
- [recipe] [`lens-patent-audit.md`](lens-patent-audit.md) — four-phase patent audit and the per-lens `*.audit.md` log format
- [record] [`lens-review-coverage.md`](lens-review-coverage.md) — patent review log for element heights, concave trimming and glass, with coverage and per-lens audit links
- [recipe] [`patent-figure-sd-audit-procedure.md`](patent-figure-sd-audit-procedure.md) — semi-diameter vs patent-figure runbook
- [recipe] [`glass-catalog-buildout.md`](glass-catalog-buildout.md) — glass catalog playbook and how to add a Sellmeier entry safely
- [recipe] [`adding_an_article.md`](adding_an_article.md) — article and series frontmatter, TOC, links, verification
- [recipe] [`adding_a_route.md`](adding_a_route.md) — new page/route with prerender and sitemap wiring
- [recipe] [`adding_an_analysis_tab.md`](adding_an_analysis_tab.md) — the five registration points for a new analysis drawer tab
- [recipe] [`adding_url_state.md`](adding_url_state.md) — the three coordinated edits for a URL-shareable view-state field
- [recipe] [`adding_a_share_link_version.md`](adding_a_share_link_version.md) — frozen encodings of lens builder links and how to add the next one
- [recipe] [`adding_ui_controls.md`](adding_ui_controls.md) — sliders and toggles via shared controls and dispatch adapters
- [recipe] [`theme_tokens.md`](theme_tokens.md) — adding or changing theme color tokens across all four variants
- [recipe] [`testing_recipes.md`](testing_recipes.md) — copy-paste test patterns and the shared `__tests__/testUtils.tsx` helpers

## Queues (open work only)

- [queue] [`../FEATURE_ADDITION_PLAN.md`](../FEATURE_ADDITION_PLAN.md) — planned features; owns the per-item template and the "already shipped" list
- [queue] [`../EFFICIENCY_IMPROVEMENT_PLAN.md`](../EFFICIENCY_IMPROVEMENT_PLAN.md) — open cleanup and performance items with verification gates
- [queue] [`../TRACE_MODEL_IMPROVEMENT_PLAN.md`](../TRACE_MODEL_IMPROVEMENT_PLAN.md) — trace-model status, deferred items, suggested next work
- [queue] [`../MTF_ACCURACY_PLAN.md`](../MTF_ACCURACY_PLAN.md) — MTF audit findings; numerical estimator/convergence workstream; prescription, uncertainty and validation stages; external comparator workflow
- [queue] [`../GENERATED_REPORTS_PLAN.md`](../GENERATED_REPORTS_PLAN.md) — open follow-ups to the post-merge report refresh: first-run checks, open-PR migration, MTF runtime, remaining conflict hotspots
- [queue] [`../SLIDER_RESPONSIVENESS_PLAN.md`](../SLIDER_RESPONSIVENESS_PLAN.md) — slider-drag responsiveness: current measurements, targets still missed and open items
- [queue] [`../COMPARISON_ANALYSIS_PLAN.md`](../COMPARISON_ANALYSIS_PLAN.md) — comparison-mode analysis workspace: remaining items and open questions, with mockups of the intended end state in `agent_docs/mockups/comparison-analysis/`
- [queue] [`../PRESCRIPTION_EXPORT_PLAN.md`](../PRESCRIPTION_EXPORT_PLAN.md) — prescription export: decisions, the stages still open after the first release, and open questions
- [queue] [`prescription-export-handoff.md`](prescription-export-handoff.md) — cloud-session setup, prompts and gates for the export stages, with sample files in `agent_docs/prescription-export/samples/`
- [queue] [`sd-audit-queue.md`](sd-audit-queue.md) — semi-diameter floor failures, shape deviations, source blockers, MTF field and image-plane censuses, traced field-coverage shortfalls, prescription errors found in passing, stops still opened to the marketed f-number, stations whose stated axial beam does not pass, mirror-lens obstruction and source mismatches, the in-progress diagram sweep
- [queue] [`lens-mount-format-backfill.md`](lens-mount-format-backfill.md) — mount/format metadata coverage and review queue
- [queue] [`sensor-stack-review-queue.md`](sensor-stack-review-queue.md) — unresolved sensor glass, limits on substitution and mounts without a default
- [queue] [`finite-conjugate-backfill.md`](finite-conjugate-backfill.md) — published close-focus states without `focus.conjugates`, by what the source prints and why it could not be declared
- [queue] [`patent-example-queue.md`](patent-example-queue.md) — patent-backed lenses without `source.example`, and the schema decision each needs
- [queue] [`glass-relabel-followup.md`](glass-relabel-followup.md) — catalog-mismatch relabel status and closed families
- [queue] [`proprietary-glass-backfill.md`](proprietary-glass-backfill.md) — patent line-index backfill for proprietary glasses
- [queue] [`dispersion-estimate-exploration.md`](dispersion-estimate-exploration.md) — paused proposal: narrow the MTF warning's estimated-dispersion blur and refit the nd/νd estimate; findings and the audit script
- [queue] [`seo-optimization-plan.md`](seo-optimization-plan.md) — SEO rollout and Search Console triage, blocked on user-supplied inputs
- [queue] [`search-traffic-actions.md`](search-traffic-actions.md) — quick snippet, opening-paragraph and crawl fixes from the November 2026 Bing and Google exports
- [queue] [`search-traffic-research.md`](search-traffic-research.md) — lens families, mounts and features to investigate from the same exports, with open questions
- [queue] [`article-preplanning.md`](article-preplanning.md) — candidate articles with target queries, overlap to check and outlines

## Records

Kept only while a living doc or a lens `*.audit.md` sidecar links them; see [`records/README.md`](records/README.md).

- [record] [`records/README.md`](records/README.md) — admission rule and where deleted records went
- [record] [`records/lens-shape-audit-first-200-2026-09-08.md`](records/lens-shape-audit-first-200-2026-09-08.md) — in-progress diagram sweep, paused at lens 40 of 200, with resume handoff
- [record] [`records/patent-figure-sd-audit-2026-07.md`](records/patent-figure-sd-audit-2026-07.md) — 2026-07 semi-diameter audit report of the odd-asphere lenses
- [record] [`records/fixed-iris-patent-audit-2026-10.md`](records/fixed-iris-patent-audit-2026-10.md) — the 88 fixed-iris zooms read against their patents: verdict per lens and the findings queued from it
- [record] [`records/konica-ar-september5-audit.md`](records/konica-ar-september5-audit.md) — Konica AR batch audit linked from its lens audit logs
- [record] [`records/relationship-map-2026-07-22.md`](records/relationship-map-2026-07-22.md) — patent relationship map (F25) outcome record
- [record] [`records/mirror-lens-tracing-and-authoring.md`](records/mirror-lens-tracing-and-authoring.md) — historical mirror/folded implementation notes
- [record] [`records/optics-2-stage-05-performance.md`](records/optics-2-stage-05-performance.md) — trace performance stage record
- [record] [`records/react-types-downgrade-2026-07-07.md`](records/react-types-downgrade-2026-07-07.md) — resolved React 18-era types mismatch

## Generated reports and benchmarks

Never hand-edit or commit these. `agent_docs/generated/` and the README lens count are written only by
`.github/workflows/refresh-reports.yml`, which runs `npm run refresh:reports` on `main` after every merge and commits the
result as the `lensvisualizer-reports` App. The quality workflow's `reports` job refuses them in pull requests and writes
the branch's report changes to its job summary (`decisions.md`, 2026-11-27). Locally, `npm run generate:reports` and its
subsets write the same files into the gitignored `.reports/` preview, and `npm run reports:diff` shows how they differ
from the committed copies (`-- --full` for the whole diff); since `main` is refreshed after every merge, on an
up-to-date branch that difference is the branch's own effect. Reports are deterministic. Judge glass coverage by the
share of surfaces with trusted chromatic data, not by absolute missing counts.

The generators live in `reports/` and never run in `npm test`. `npm run generate:reports` previews every report, but
the MTF chart regression only refreshes its Status line unless `MTF_CHART_REPORT=1` is set: its full run takes over half
an hour, and on `main` it runs only when the refresh workflow is started by hand with its `mtf` input.
`npm run generate:glass-reports` previews all glass reports, `npm run generate:mirror-reports` the mirror fixtures, and
`npm run generate:mount-svgs` the mount SVG specification plus per-view SVGs. Each command below previews one report:

- [generated] [`generated/unresolved-glass.generated.md`](generated/unresolved-glass.generated.md) — `npm run generate:reports -- unresolvedGlassScan`
- [generated] [`generated/catalog-mismatches.generated.md`](generated/catalog-mismatches.generated.md) — `npm run generate:reports -- catalogMismatchScan`
- [generated] [`generated/element-focal-lengths.generated.md`](generated/element-focal-lengths.generated.md) — `npm run generate:reports -- elementFocalLengths`
- [generated] [`generated/glass-relabel-candidates.generated.md`](generated/glass-relabel-candidates.generated.md) — `npm run generate:reports -- glassRelabelCandidatesScan`
- [generated] [`generated/glass-relabel-by-lens.generated.md`](generated/glass-relabel-by-lens.generated.md) — `npm run generate:reports -- glassRelabelByLensScan`
- [generated] [`generated/glass-ambiguities.generated.md`](generated/glass-ambiguities.generated.md) — `npm run generate:reports -- glassAmbiguityScan`; one rollup row per distinct ambiguity, per-candidate residuals come from `explainCompatibleGlassResolution`
- [generated] [`generated/six-digit-glass-codes.generated.md`](generated/six-digit-glass-codes.generated.md) — `npm run generate:reports -- sixDigitGlassCodeScan`
- [generated] [`generated/six-digit-glass-codes-missing-sellmeier.generated.md`](generated/six-digit-glass-codes-missing-sellmeier.generated.md) — `npm run generate:reports -- sixDigitGlassCodeScan`
- [generated] [`generated/sellmeier-coverage.generated.md`](generated/sellmeier-coverage.generated.md) — `npm run generate:reports -- sellmeierCoverageScan`
- [generated] [`generated/glass-coverage-opportunities.generated.md`](generated/glass-coverage-opportunities.generated.md) — `npm run generate:reports -- glassCoverageOpportunitiesScan`
- [generated] [`generated/mirror-fixtures.generated.md`](generated/mirror-fixtures.generated.md) — `npm run generate:reports -- mirrorFixtureAuthoringReport`
- [generated] [`generated/mtf-chart-regression.generated.md`](generated/mtf-chart-regression.generated.md) — `MTF_CHART_REPORT=1 npm run generate:reports -- mtfChartRegression`; simulated MTF against digitized manufacturer chart values (`reports/data/`), with diffraction for every maker and under each maker's chart convention, plus the estimator's cross-check against optical path. A report, never a test threshold
- [generated] [`generated/lens-mount-svg-specifications.md`](generated/lens-mount-svg-specifications.md) — `npm run generate:reports -- mountSvgSpecificationsReport`; figure counts and content hashes, with full SVG markup in [`generated/mounts/`](generated/mounts/) and diffable geometry in `src/mounts/`
- [generated] [`benchmarks/README.md`](benchmarks/README.md) — on-demand `npm run benchmark:optics-rendering`; one JSON per plain run in [`benchmarks/runs/`](benchmarks/runs/), latest report in [`benchmarks/benchmark-report.md`](benchmarks/benchmark-report.md); single-commit heavy and memory records in `benchmarks/sessions/`, which the report does not read

The six-digit and glass-coverage-opportunities scans match lenses against the patent archive's PDF filenames: the
committed `reports/data/patent-inventory.txt` once it lists any, else the untracked local `patents/` directory, and they
skip their rewrite when neither has one. After adding PDFs to `patents/`, run `npm run patents:inventory` and commit the
manifest so the refresh on `main` sees them. Both scans also read the hand-written review sidecar
`reports/data/six-digit-glass-codes-missing-sellmeier-reviewed.md`.

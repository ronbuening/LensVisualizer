# Workflow — LensVisualizer

## Commit Style

- **Small, focused commits** — one logical change per commit (add a type, fix a bug, update a component, add a test)
- **Commit and push frequently** — after each working stage, not only at the end
- **Break larger tasks into stages** — commit at the end of each stage before moving to the next
- **The PR description is the record** — do not write per-branch notes under `agent_docs/records/`; see
  `agent_docs/documentation-policy.md`

Typical stage breakdown:
1. Types / interfaces → commit
2. Optics/utils logic + tests → commit
3. UI components → commit
4. Final typecheck + lint + format pass → commit

## Commands

`CLAUDE.md` lists the day-to-day subset. This is the full script inventory; `__tests__/docDrift.test.ts` fails when
`package.json` and this fence disagree.

```bash
npm install
npm run dev                # Generate metadata, then start Vite on http://localhost:5173
npm run build              # Organize lens data, generate metadata, build, prerender, sitemap, RSS feeds
npm run generate:metadata  # Organize lens data, refresh src/generated/build-metadata.json
npm run generate:readmes   # Write the gitignored src/**/readme.md folder maps on demand; never committed
npm run generate:feeds     # Rebuild dist/feeds/ RSS from metadata, lens summaries, changelog
npm run i18n:status        # Missing and outdated translations per language, and lens wording without one
npm run i18n:record -- <id> [keys] # Record the English source of new or updated translations
npm run organize:lens-data # Convert archived V1 files and file root-level lenses/converters under their makers
npm run convert:lens-data -- --input <file|dir> # Convert lens files between V1 and V2; dry run unless --write
npm run preview
npm run test
npm run test:coverage
npm run test:tooling               # Benchmark-harness, audit-script and where-used tests excluded from npm test
npm run test:browser               # Chromium translation DOM-replacement route and interaction coverage
npm run generate:reports           # Preview every report generator in reports/ into gitignored .reports/
npm run generate:glass-reports
npm run generate:mirror-reports
npm run generate:mount-svgs
npm run reports:diff               # The last preview against the committed agent_docs/generated/; -- --full, -- --markdown
npm run refresh:reports            # Post-merge refresh on main (CI only): rewrite agent_docs/generated/ and the README count
npm run patents:inventory          # Record local patents/ PDF filenames in reports/data/patent-inventory.txt; -- --prune
npm run generate:sa-figure-svgs     # Regenerate static spherical-aberration article figures from their components
npm run generate:do-figure-svgs     # Regenerate static diffractive-optics article figures from their components
npm run generate:holiday-branding   # Recolor the base marks into public/branding/holiday/
npm run audit:aperture              # traced vs stated f-number per lens and zoom station, and what limits it
npm run audit:catalog-pgf           # glass catalog PgF fields that disagree with the entry's own curve
npm run audit:dependencies          # Fail on non-allowlisted high/critical npm advisories or stale allowlist entries
npm run audit:dpgf                  # dPgF values that fit a source normal line instead of the engine's
npm run audit:field-coverage        # traced analysis half-field vs format corner, and the rim that stops it
npm run audit:finite-conjugates     # declared finite objects vs paraxial image planes; --json, --strict, --lens, --files
npm run audit:image-circle          # semi-diameters that cannot cover their own image circle
npm run audit:mtf-weighting         # Geometric magnitude/complex gaps, diffraction weight sensitivity and gated reference
npm run audit:mtf-drift             # Opt-in MTF numerical signature check; --update replaces the baseline
npm run audit:patent-figure         # measure a patent cross-section against a lens data file
npm run audit:prescription-export   # Every published position exported, read back by optiland and ray-traced; needs Python, see the script header
npm run audit:sensor-stack          # rear-plate census (--census), unreviewed lenses, or what other camera glass does to a lens
npm run audit:surface               # aspheric domain scan + validator with trial semi-diameters
npm run audit:rim-cut-probe         # dense grid check of a lens's inferred rim cuts against its beams
npm run benchmark:optics-rendering  # On-demand optics/render benchmark; --heavy and --memory select focused runs (not part of build or test)
npm run benchmark:slider-drag       # On-demand browser slider-drag latency (headless Chromium against a fresh build; report-only)
npm run where-used -- <file>[#<symbol>] # importers of a file, or every use of one export through barrels, across src, tests, reports and scripts
npm run typecheck
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm run seo:audit
```

## Adding Archived V1 Files

Drop an archived V1 lens or teleconverter into `src/lens-data/`, run `npm run organize:lens-data`, review the
conversion report, and commit the V2 file. Files already in maker folders convert in place. The organizer uses the
converter's checks and safe writes; a refusal leaves the source unchanged and exits non-zero before any files move.
Metadata generation stops on V1 with the organizer command, without writing the catalog or generated metadata.
The catalog schema test requires V2 for every lens and teleconverter, including hidden fixtures.

## Pre-Commit Checks

Before every commit and before opening a PR, all of the following must pass:

```bash
npm run typecheck     # Zero TypeScript errors
npm run format:check  # Prettier formatting passes (run npm run format to fix)
npm run lint          # ESLint passes (run npm run lint:fix to auto-fix)
npm run test          # All tests pass
```

CI enforces the same checks via `.github/workflows/quality.yml` — failing them blocks deploy. Its `reports` job fails a
pull request that commits `agent_docs/generated/` or changes the README lens count, and writes the branch's report
changes to the job summary; `.github/workflows/refresh-reports.yml` commits both on `main` after merge (see
`agent_docs/README.md` § Generated reports and benchmarks). Where a job has already
written `src/generated/`, or its suite never reads it, CI adds `--ignore-scripts` to skip the `pre*` metadata hook
(`agent_docs/architecture/testing.md`); locally, run the plain commands, whose hooks regenerate it on a fresh clone.

Open a pull request as a draft while it is still receiving pushes. A draft runs only lint, format, typecheck, the
dependency audit, the build and the unit tests; the rim corpus, the tooling suite, the browser suite and the report
preview start when it is marked ready for review and then run on every later push. Mark it ready once the work is
complete, and convert it back to a draft before another long round of pushes.

## Deployment

The site deploys to two targets from the same `npm run build` output. Cloudflare Pages is canonical production;
GitHub Pages is an active mirror/backup.

- **Cloudflare Pages (canonical production, surfaceandstop.com):** builds with `npm run build` and serves `dist/`
  from the connected production branch after a successful build.
- **GitHub Pages (mirror/backup):** `.github/workflows/deploy.yml` runs after Quality Checks pass on `main` (or on
  manual dispatch), rebuilds, and publishes the same `dist/`. `public/CNAME` exists for this target.
- **Cloudflare-only artifacts:** `public/_headers` and `public/_redirects` are read by Cloudflare Pages only. The
  security headers they set (CSP, COOP/CORP, Permissions-Policy, Referrer-Policy, `X-Content-Type-Options`,
  `X-Frame-Options`) and the SPA `200` rewrites therefore do **not** apply on the GitHub Pages mirror. Canonical URLs
  point at surfaceandstop.com, which mitigates duplicate-content SEO from the mirror.
- Builds use the normal pipeline and deploy the generated `dist/` output.
- Cloudflare build logs stay short on purpose: `vite.config.js` switches to `logLevel: "warn"` when `CF_PAGES` is
  set, and the metadata step unshallows with `git fetch --quiet`. On 2026-09-16 Cloudflare dropped the ~900-line
  per-asset listing mid-stream and failed the build stage with "an internal error occurred"; GitHub Actions and local
  builds keep the full listing. If that error recurs, retry the deployment from the Cloudflare dashboard before
  debugging the build.
- Base path set to `/` in `vite.config.js` because Cloudflare Pages serves the production site from the domain root
- Quality checks run on PRs via `.github/workflows/quality.yml` (lint, format, typecheck, test, npm audit, build,
  report preview), for `main` and the configured integration branches; only `main` deploys
- Report refresh commits from `.github/workflows/refresh-reports.yml` change only `agent_docs/generated/` and
  `README.md` and say `[skip ci]`; `quality.yml` also ignores pushes limited to those paths, so they rerun no checks
  and trigger no GitHub Pages deploy
- Build pipeline: `generate-build-metadata.mjs` (routes + metadata) → `vite build` → `prerender.mjs` (SSR static HTML +
  manifest validation) → `generate-sitemap.mjs` → `generate-rss-feeds.mjs` (writes both static RSS feeds from generated
  metadata)

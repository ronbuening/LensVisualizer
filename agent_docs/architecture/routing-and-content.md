# Routing And Content Architecture

Read this for route definitions, static pages, SSR/prerendering, SEO metadata, markdown articles, lens descriptions, and
build metadata.

> The `/mounts/:id` pages embed mount interface diagrams (`MountDiagramPanel`) and `/makers/:maker` pages embed a
> mounts sidebar; both render from `src/mounts/` data. See [`mount-diagrams.md`](mount-diagrams.md).

## Pages And Routes

| Module | Location | Purpose |
| --- | --- | --- |
| `router.tsx` | `src/` | Browser router created from `routeManifest.tsx`. |
| `routeManifest.tsx` | `src/routes/` | Shared React route patterns used by the client router and SSR entry. |
| `RouteLayout.tsx` | `src/routes/` | Shared route layout: scrolls new pages to the top and honors fragment targets after commit. |
| `entry-server.tsx` | `src/` | SSR render function and manifest path export for static prerendering. |
| `HomePage.tsx` | `src/pages/` | Homepage shell with hero, navigation cards, articles, recent lenses, and legacy redirect handling. |
| `SearchPage.tsx` | `src/pages/` | Lightweight catalog search at `/search` for lens names, patent numbers, and authors. |
| `LensPage.tsx` | `src/pages/` | Individual lens page at `/lens/:slug` with SEO fallback content plus client-only `LensViewer`. |
| `LensIndexPage.tsx` | `src/pages/` | Browsable lens library at `/lenses`. |
| `MakerPage.tsx` | `src/pages/` | Maker page at `/makers/:maker`, lists maker lenses. |
| `MakersIndexPage.tsx` | `src/pages/` | Maker index at `/makers`, lists makers with counts. |
| `AuthorPage.tsx` | `src/pages/` | Author page at `/authors/:author`, grouping related patents by assignee or co-author. |
| `AuthorsIndexPage.tsx` | `src/pages/` | Author index at `/authors`, listing represented patent authors with patent/lens counts, persisted name/count sorting, and assignee-company strata/filtering. |
| `PatentsIndexPage.tsx` | `src/pages/` | Patent-number index at `/patents`, grouping unique source patents by publication country/jurisdiction and then assignee; each patent lists its lenses in `source.example` order with the example label. |
| `MountPage.tsx` | `src/pages/` | Mount page at `/mounts/:mountId`, lists lenses for one mount. |
| `MountsIndexPage.tsx` | `src/pages/` | Mount index at `/mounts`, lists represented mounts with counts. |
| `FormatPage.tsx` | `src/pages/` | Image-format page at `/formats/:formatId`, lists lenses for one format. |
| `FormatsIndexPage.tsx` | `src/pages/` | Image-format index at `/formats`, lists represented formats with counts. |
| `TeleconverterPage.tsx` | `src/pages/` | Teleconverter page at `/teleconverters/:teleconverterKey`: specs, patent, and the lenses it can mount on. No diagram; each lens link opens the viewer with `?v=1&tc=<key>`. |
| `TeleconvertersIndexPage.tsx` | `src/pages/` | Teleconverter index at `/teleconverters`. |
| `LensBuilderPage.tsx` | `src/pages/` | Flagged client-only editor at `/lens-builder/`; noindex/nofollow, excluded from metadata/sitemap, linked from the homepage cards. |
| `ComparePage.tsx` | `src/pages/` | Comparison page at `/compare/:slugA/:slugB` with SEO fallback content plus client-only `LensViewer`. |
| `ArticlesPage.tsx` | `src/pages/` | Article archive at `/articles`. |
| `ArticlePage.tsx` | `src/pages/` | Article page at `/articles/:slug`. |
| `UpdatesPage.tsx` | `src/pages/` | Updates hub at `/updates`: the newest two months of changelog entries and added lenses, plus the monthly archive links (see below). |
| `UpdatesMonthPage.tsx` | `src/pages/` | Monthly archive at `/updates/:month` (`YYYY-MM`); unknown months redirect to `/updates/`. |
| `RelationshipMapPage.tsx` | `src/pages/` | Patent relationship map at `/relationships`; the focus inventor/assignee lives in a `#focus=<role>:<slug>` fragment (see below). |
| `UniversalRelationshipMapPage.tsx` | `src/pages/` | Catalog-wide patent and corporate-lineage network at `/relationships/universal`, with shareable `#node=…` selection; linked from the relationship-map index. |
| `NotFoundPage.tsx` | `src/pages/` | Catch-all 404. |

The Updates pages share `src/components/content/UpdatesView.tsx`. A month exists when it has a changelog entry or a
published lens (`buildUpdateMonths` in the import-free `src/utils/content/updateMonths.ts`, which the metadata generator
also calls to emit one `/updates/<month>` route per month, so routes and pages cannot disagree). `updatesArchive.ts`
binds it to the compiled changelog and lens publication dates without reading the clock. The hub shows the newest
`RECENT_UPDATE_MONTH_COUNT` months; every month keeps its archive page. Changelog anchors are permanent: when a
`#changelog-YYYY-MM-DD-…` fragment's entry is not on the current page, `UpdatesView` replaces the URL with the same
fragment on the entry's month page (the month is read from the id), and `RouteLayout` scrolls to it after commit.
`scripts/seo-audit.mjs` (`auditUpdatesArchive`) checks this contract on the built pages.

`RelationshipMapPage` is one static route whose content is driven by a fragment rather than a path param: with no
`focus` it renders the intro + entity picker + "most-connected" link columns (this is the prerendered SEO state), and with
a valid `#focus=<role>:<slug>` it builds and renders the interactive ego graph. The prerenderer only ever emits the
no-focus HTML, so all fragment-dependent content is gated behind a `mounted` flag (the same mechanism as `ClientOnly.tsx`)
to keep the server render and first client render identical; the real focus appears one paint after hydration.
Recentering pushes a new fragment, so browser Back retraces the exploration path without exposing separate query URLs to
crawlers. Legacy `?focus=` links are read and replaced with the fragment form after hydration. The canonical URL is
always `/relationships/`. Assignee slugs come from the build-generated `assignees` array in `client-metadata.json`
(alongside `authors`); assignees have no dedicated pages. Assignee records also carry sourced, dated `successorOf`,
`acquiredBy`, `subsidiaryOf`, and `corporateFamily` arrays curated in
`src/utils/catalog/assigneeCorporateHistory.ts`. Those fields are deliberately not consumed by the selected-party ego
graph: `relationshipGraph.ts` continues to derive its nodes and edges only from patent attribution.

`/relationships/universal` is a separate, client-rendered clustered SVG that combines every visible patent-party edge
with those corporate-history records. Shared corporate families become hub nodes (a catalog-maker hub joins the family
its maker belongs to, from `src/utils/catalog/makerCorporateFamilies.ts`), uncataloged parents/predecessors
become external-organization nodes, and disconnected components are packed into separate outlined networks. Selecting
a patent opens the shared patent detail card; selecting any other entity exposes its dated corporate records and links
catalog parties back to the ordinary focused map. No homepage or global navigation link points directly to this route;
the prominent entry point lives in the no-focus `/relationships` index state. Each focused inventor or assignee map
also links to its center node on the universal map using `universalMapHash`, restoring selection, details, and framing.

`src/utils/state/universalMapUrl.ts` serializes the complete graph ID with `URLSearchParams` and validates restored
IDs against the graph. IDs containing already-encoded corporate names must round-trip without an extra manual decode.
The selected node is read from the committed router location after hydration; keeping a separate mirrored selection
can become stale when Back interrupts a concurrent navigation. Changed selections and explicit deselection push history;
reselecting the same node can recenter without another history entry. Search and detail navigation carry pending camera
intent, consumed only when the corresponding URL commits. Direct SVG selection and closing details preserve the camera.
Reload and Back/Forward restore selection, details, and readable framing; absent, malformed, or unknown targets restore
the overview. The same fragment also stores `view=trace|affiliations` (absent means Network, except that a phone visit
naming neither `view` nor `node` opens Neighborhoods and then writes `view=network` explicitly), validated `from` and `to`
trace endpoints, and `corporate=0` when corporate history is excluded. Additional universal view ids are `bridge`,
`matrix`, `chords`, and `evidence`. View and endpoint changes push history without
changing the original network camera; the Network renderer mounts on first use, then stays mounted with gestures and
focus handling suspended while hidden. Query text, pan/zoom, emphasis, overview visibility, and affiliation filters remain local. Unrelated URL parameters are preserved,
and the canonical URL remains `/relationships/universal/`.
`relationshipViewUrl.ts` patches only the supplied fragment fields and validates inventor view ids (`assignees`,
`timeline`, `co-inventors`, `evidence`; absent or unknown means Relationships). The same focus remains selected across
these options. New comparison controls share `left`/`right` assignee ids, `inventor`, selected `companies`, matrix
`measure`/`sort`/`q`/`singles`/`cell`/`page`, chord `minimum`, timeline `year`, and collaborator `limit`/`cross` through
the fragment through `useRelationshipViewParams`; each view validates ids and bounds against its data. Slider, playback, and typing updates replace history,
while discrete choices push history. Legacy focus-query normalization retains filters and unrelated query parameters.
Selected patent state on the focused page belongs to its focus id, so Back to another person cannot show stale details.
Component interactions are documented in
[UI components](ui-components.md#relationship-map-components).

## Static Page Shells

- `PageNavBar.tsx` provides themed static-page navigation; it and the LensViewer `BreadcrumbBar.tsx` render the same
  inline `ThemeToggleGroup.tsx` theme and high-contrast toggles.
- `StaticPageShell.tsx` wraps static pages that need shared breadcrumbs, page theme state, and `PAGE_BASE_STYLE`.
- `src/utils/style/pageStyles.ts` exports shared static page base styles and fallback link styles.
- Lens index-specific filter/results styles live under `src/pages/lensIndex/`, but reuse shared base styles where possible.
- `TeleconvertersIndexPage.tsx` uses `teleconverterIndex.ts` for maker, inventor, assignee, mount, format, and patent-decade
  grouping. The `group` query selects the view; named-party grouping, catalog collation, anchors, and sidebar UI are shared
  with the lens library. Format grouping reads each converter's declared `catalog.imageFormat`.

## SSR And Prerender Flow

The app uses React Router 8 with client-side routing plus static prerendering for SEO:

- `main.tsx` mounts `RouterProvider` with the browser router once the router has fetched the page's chunk and
  whatever its route preloads (Prescription Loading, below). If that fetch fails and the document still holds the
  route's own prerendered page (`hasPrerenderedPageFor` in `src/utils/seo/prerenderedPage.ts` compares the stamped
  canonical URL with the path), it does not mount: the static page stays, with a reload notice. A route served another
  route's shell mounts and reports through its error boundary.
- `RouteLayout.tsx` wraps the routes in both browser and SSR trees. Its client effect scrolls pathname changes to the top,
  or scrolls to a decoded fragment after the destination commits. Query-only state changes keep their scroll position.
- `router.tsx` assigns `RouteErrorBoundary` to every browser route so render, effect, and lazy-chunk failures use the
  shared stack-aware error display and prefilled GitHub issue flow instead of React Router's generic fallback. A
  manifest entry's `preload` runs as the route's loader, so the router awaits it with the page chunk before it commits
  a navigation.
- `entry-server.tsx` exports `render(url): { html, helmet }` using `StaticRouter`. With React 19,
  `react-helmet-async` emits native metadata elements; the server entry separates React's hoisted title/meta/link tags
  and JSON-LD scripts from the body while preserving the existing structured prerender contract.
- Every head tag the server entry emits is stamped with `data-prerender-head` (`src/utils/seo/prerenderedHead.ts`).
  `main.tsx` mounts with `createRoot`, not hydration, so React 19 hoists a fresh title/meta/canonical set into
  `<head>`; `PrerenderedHeadCleanup` removes the stamped static copies in a layout effect after the first commit, so
  the post-boot document has exactly one of each while non-JS clients still get the full prerendered head.
- `scripts/generate-build-metadata.mjs` expands the concrete prerender route list into
  `src/generated/build-metadata.json`, including homepage, search, lens, patent, author, maker, mount, format, article,
  and update routes.
- The same generator emits `src/generated/client-metadata.json` for runtime imports: lens and route public dates,
  lens publication ordering, article display fields, maker slugs, authors, and assignees. The projection sorts a copy
  of the articles by latest publication or edit timestamp, retaining publication order for ties, before dropping Git
  hashes, precise timestamps, and build-only route inventories. Browser modules import this projection. RSS reads the
  original publication order from the full build artifact.
- The generator also validates the changelog entry files under `src/content/changelog/` with
  `scripts/changelog-lib.mjs`, early in the run, and writes them newest first to `src/generated/changelog.json` for
  `src/utils/content/changelogData.ts`, the RSS feed, and the SEO audit. It records the archive months as build-only
  `updateMonths` and dates each `/updates/<month>` route from that month's entry dates and lens publication dates
  (entry dates capped at today, so a scheduled entry never yields a future lastmod).
- `scripts/prerender.mjs` reads that concrete route list, builds the SSR entry, validates it against
  `manifestPaths` exported from `entry-server.tsx`, and writes each route plus `404.html` into `dist/`.
- `/compare/:slugA/:slugB` is routeable and SSR-capable, but it is intentionally excluded from the generated concrete
  route list and prerender coverage check because arbitrary comparison pairs are noindex client/deep-link pages.
- Each translation is prerendered by a child process of the same script, for the routes it has translated pages for;
  every other route shares a shell. See [`localization.md`](localization.md).
- `scripts/generate-sitemap.mjs` consumes the same route list and route freshness map from
  `src/generated/build-metadata.json`, then omits any prerendered route whose robots metadata contains `noindex`.
- `scripts/generate-rss-feeds.mjs` consumes the build metadata, generated lens summaries, and compiled changelog. It
  writes the 50 newest entries to `dist/feeds/lenses.xml`, `dist/feeds/articles.xml`, and
  `dist/feeds/changelog.xml`.
- `scripts/seo-audit.mjs` audits the built/prerendered output.

The generated metadata continues to use slashless route identifiers such as `/lenses` as lookup keys. Public page URLs
use Cloudflare Pages' directory-index form: `/` for the homepage and a trailing slash for every other prerendered route.
`src/utils/seo/siteUrls.ts` owns runtime normalization, while `scripts/site-url.mjs` applies the same contract to build
artifacts. Sitemap locations, canonical and Open Graph URLs, JSON-LD, RSS item links, and crawlable internal links must
all use that direct-`200` form. Static files such as `/sitemap.xml` and files under `/feeds/` retain filename URLs.

`ClientOnly.tsx` wraps browser-only interactive components. `LensPage` and `ComparePage` pass crawlable fallback content
for SSR and replace it with `LensViewer` after hydration.

### Prescription Loading

The browser fetches one code-split chunk per `*.data.ts` file; no chunk holds every prescription. In
`src/utils/catalog/lensCatalog.ts` the key lists, names and configuration groups are complete everywhere, read in
the browser from the generated `lens-summaries.json` and `lens-files.json` (lens key → data file), but
`LENS_CATALOG[key]` is defined only once `loadLenses` has resolved for that key. Prerendering, tests, reports and
benchmarks take the other branch of the same module (`import.meta.env.SSR`, or the `test` mode) and import every file
up front, so there the catalog reads synchronously as before.

The viewer reads the catalog synchronously (teleconverter fit, zoom conversion, `buildLens`), so viewer state must
never name an unloaded lens:

- The `/lens/:slug`, `/compare/:slugA/:slugB` and `/lens-builder` routes `preload` the lenses their URL names.
  `loadViewerLenses` adds each lens's configuration group, which the viewer switches between without a fetch.
- A switch made inside the viewer (a lens selector, entering comparison) goes through `useAfterLensLoad`, which runs
  the dispatch and navigation after the fetch, or at once when nothing has to be fetched.
- A new place that puts a lens key into state or reads `LENS_CATALOG` for a key the route did not name has to load it
  first. `__tests__/src/utils/catalog/lensCatalogBrowser.test.ts` evaluates the browser branch.

Mount diagram specs load the same way, one per `/mounts/:mountId` page ([`mount-diagrams.md`](mount-diagrams.md),
Generator + serving).

`npm run seo:audit` fails when a script or stylesheet in `dist/assets/` exceeds 2 MB uncompressed, the size a crawler
reads of each file, and warns when a prerendered page does.

## SEO Metadata

- `SEOHead.tsx` sets page title, meta tags, Open Graph, Twitter Card, canonical URL, and JSON-LD.
- `src/utils/seo/siteUrls.ts` owns the public trailing-slash URL contract for application pages.
- `src/utils/catalog/lensMetadata.ts` owns lens page titles, descriptions, canonical URLs, maker extraction, and lens JSON-LD.
- `src/utils/seo/structuredData.ts` owns page-level JSON-LD helpers.
- Maker prefixes are generated from the script-owned source of truth in `scripts/maker-prefixes.mjs` into
  `src/generated/maker-prefixes.json`, which runtime metadata helpers consume.

## Markdown Content

Articles and lens description panels share `src/components/markdown/ThemedMarkdown.tsx`.

The shared renderer preserves:

- GFM tables and footnotes.
- KaTeX math via `remark-math` and `rehype-katex`.
- Article heading IDs via `rehype-slug`.
- Article internal links through React Router.
- Article special image renderers for entrance pupil, exit pupil, telecentricity, and working f-number diagrams.
- Description-panel compact typography and safe external links.

Article markdown files live in `src/content/**/*.md`. Their frontmatter flows through
`scripts/generate-build-metadata.mjs`; raw markdown is loaded by `import.meta.glob` in
`src/utils/content/homepageContent.ts` and joined to the generated client metadata there. The viewer imports
`stripFrontmatter` from its standalone utility so its help dialogs do not pull in the complete article registry.

Lens description markdown files live beside lens data files as `*.analysis.md` and render in `DescriptionPanel.tsx`.

## RSS Feeds

The RSS feeds are static build artifacts rather than React routes. `npm run build` writes RSS 2.0 files at
`/feeds/lenses.xml`, `/feeds/articles.xml`, and `/feeds/changelog.xml` after prerendering and sitemap generation. Lens and
article items use the same git-derived publication metadata as the Updates and Articles pages: the date remains available
as `publishedOn`, while `publishedAt` and `publishedCommit` preserve the exact first-commit timestamp and identity. Newest
commits sort first, including multiple commits from one day; lenses or articles introduced by the same commit sort
alphabetically by display name/title. Before new content is committed, its date-only Git fallback sorts ahead of
committed content from that same date so local Recently Added lists reflect the active addition; its exact commit
timestamp takes over after commit. RSS `pubDate` uses the exact timestamp. Replacement lens models may explicitly set
`publishedAt` as described in `src/lens-data/LENS_DATA_SPEC.md`; that timestamp replaces inherited publication history
consistently across cards, feeds, and SEO.

Changelog items come from `src/generated/changelog.json`, which `scripts/changelog-lib.mjs` compiles newest first from
the entry files under `src/content/changelog/` (`agent_docs/changelog.md`). Their permanent GUIDs and links use
deterministic fragment IDs shared with `ChangelogList`, so each item opens the matching entry on `/updates/`. All feeds
use summary-only descriptions and a 50-item limit. Page item links use the same trailing-slash URLs as the sitemap and
HTML canonical tags. Article series members appear as individual items; hidden lenses are excluded.

The shared HTML template advertises all three feeds with absolute RSS autodiscovery links. Visible subscription links
live on the homepage and the corresponding Lens Library, Updates, and Articles pages. The feed URLs stay out of the route
manifest and sitemap because Cloudflare Pages serves them directly from `dist/` with MIME overrides from
`public/_headers`.

## Article Series

Series members share a `series` id. The landing page uses `seriesOrder: 0`. Archive, homepage, breadcrumb, and back-link
logic collapse series members through the landing page when appropriate.

See [`../adding_an_article.md`](../adding_an_article.md) for frontmatter and authoring details.

## Build Metadata

Metadata generation is split across:

- `scripts/lens-data-lib.mjs` - lens data scanning, root-file organization helpers, maker slug derivation. Identity
  fields come from `scripts/lens-data-ast.mjs`, which evaluates a file's default export from its source with the
  TypeScript compiler API, never running it, and reads V2 identity fields (mounts
  and format live in `catalog`). Before filing root-level lenses and converters, the organizer converts V1 files anywhere
  in the catalog through the converter runner, prints its report, and stops on a refusal. It rewrites a filed V2
  file's `types/lensDataV2.js` import. Maker slugs are one safe path segment (an unsafe first word is reduced to its
  letters and digits), and `assertMovePlanContained` refuses, before anything changes, a move whose source or
  destination resolves outside `src/lens-data/` through `realpath`. `--dry-run` prints the checked plan only.
  The converter (`scripts/lens-data-convert/`) reads through the same module, which also shows it the syntax behind
  each value (`walkLensDataSource`).
- `scripts/lens-summaries.mjs` - lens and teleconverter display summaries, selected from canonical prescriptions
  through `src/optics/buildLens.ts` ingest. Metadata stops on V1 through `assertV2Catalog` before summarizing.
  Only `scripts/lens-data-convert/load.mjs` loads `src/optics/lensDataConversion.ts`; the organizer reaches that
  loader through the converter runner.
- `scripts/build-metadata-lib.mjs` - git history index and freshness lookups, batched reads of committed files, route
  freshness aggregation.
- `scripts/generate-build-metadata.mjs` - top-level metadata orchestration, concrete route enumeration, generated route
  freshness, generated author index, generated maker-prefix JSON, and README lens-count refresh. Before writing, it
  rejects V1 catalog files with the command `npm run organize:lens-data`. It also writes
  `src/generated/teleconverter-summaries.json`: each `*.teleconverter.ts` summary plus `compatibleLensKeys`, resolved
  by importing the import-free fit predicate (`src/optics/prescription/teleconverterCompatibility.ts`) under plain Node
  so the page lists and the viewer cannot disagree. Hidden converters (`visible: false`) keep a summary but get no
  route, and `/teleconverters` itself is emitted only when a published converter exists; `scripts/prerender.mjs`
  lists the section in `OPTIONAL_SECTIONS` so its manifest patterns may go uncovered in that case.
- `scripts/maker-prefixes.mjs` - single source of truth for maker prefixes, emitted to
  `src/generated/maker-prefixes.json`.

Freshness collection reads the whole history once (`gitHistory`): one `git log -M --name-status` over every commit, indexed
by path, answers each file's lookup, and a file's history continues under its old path across a rename but not across a
copy. The committed contents that map moved lenses and articles to their tracked paths come from one
`git cat-file --batch` (`readTrackedFiles`). Git runs through `execFile`/`execFileSync` argument arrays, never shell
strings. Freshness records the committer timestamp and hash for the first and latest commits, then assigns a generated
`publicationOrder` shared by page lists and RSS feeds. Keep generated route and freshness artifacts stable unless a
content change intentionally updates them.

The modified date skips format-only lens-data conversion commits (`isFormatOnlyCommit` in `build-metadata-lib.mjs`),
so converting a file to V2 moves no page date. Recognition and fallback rules are recorded in
[Decisions](../decisions.md) (format-only page freshness).

## Route Change Checklist

When adding a route pattern:

1. Add the React route in `src/routes/routeManifest.tsx`.
2. Update concrete route expansion in `scripts/generate-build-metadata.mjs`, or add the pattern to
   `CLIENT_ONLY_PATTERNS` in `scripts/prerender.mjs` if it is intentionally not prerendered.
3. Update `buildRouteFreshness()` and sitemap priority logic if the route should appear in generated SEO artifacts.
4. Add page smoke tests plus route-sync, SEO, and structured-data tests that apply.

The `/lens-builder` manifest path is conditional on `ENABLE_LENS_BUILDER` (on). Like comparison paths, it is
listed in `CLIENT_ONLY_PATTERNS` and has app-shell 200 fallbacks in `public/_redirects`. The viewer mounts inside
`ClientOnly`, so importing the page during SSR does not access browser APIs.

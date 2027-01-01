# State And Utilities Architecture

Read this for reducer state, preferences, URL sync, contexts, theme tokens, metadata utilities, and general shared
helpers. For per-folder inventories, run `npm run generate:readmes` and read `src/utils/**/readme.md`; this document
keeps the behavior that is not visible from a module's exports.

## State Shape

Lens viewer state is split into these slices:

- `lens` - selected lens, single-lens optical configuration, and comparison identity.
- `display` - mobile/desktop view, theme, high contrast, scale behavior.
- `rays` - on-axis/off-axis/chromatic display toggles, ray tracing mode, and persisted ray density.
- `sliders` - focus, zoom, optional aberration-control, aperture, optional PC shift/tilt, and related numeric UI state.
- `sharedSliders` - comparison-mode shared slider positions, including shared PC shift/tilt when either compared lens
  supports it.
- `panels` - inspector, drawer, legend, zoom/pan, lens-group movement overlay, analysis tab state, and the
  `patentPositions` mode flag.
- `overlays` - modal and diagram overlay state.

`src/types/state.ts` owns the type definitions, literal unions, and runtime guards for tab/view/mode strings. Invalid
persisted or URL-provided strings should be normalized at the boundary.

## Reducer, Persistence, And URL Sync

State modules live under `src/utils/state/`.

- `lensReducer.ts` guards invalid analysis tab, view, and off-axis values. Its `APPLY_URL_VIEW_STATE` action hydrates
  panels and sliders from the URL using the `VIEW_STATE_FIELDS` table owned by `lensViewUrlState.ts`.
- `useLensState.ts` wraps `useReducer` with preference and URL initialization; it calls `parseLensViewQuery` once and
  `parseLensKeysFromSearch` for catalog-validated lens-key resolution.
- `useURLSync.ts` is the single 100 ms-debounced URL writer plus `popstate` hydration, route/legacy identity handling,
  and one-time zoom init. Route pages preserve `/lens/:slug` and `/compare/:slugA/:slugB`; legacy homepage query URLs
  are kept for backward compatibility.
- `lensViewUrlState.ts` is the pure parser/builder and single source of truth for shareable query state. To add a
  shareable field, follow `agent_docs/adding_url_state.md`.
- `lensViewUrlSync.ts` bridges reducer `LensState` to the URL surface and converts focal length to and from `zoomT`
  against the loaded lens(es) through `zoomConversion.ts`.
- `parseComparisonParams.ts` parses legacy comparison query URLs and is kept for backward compatibility.
- `preferences.ts` / `usePreferences.ts` load and persist localStorage preferences behind runtime fallback guards.
- `recentLenses.ts` keeps the lens keys opened lately on the device, newest first. The viewer records them through
  `useRecentLenses`; the lens pickers and the homepage read them.

`rayDensity` is a local preference, not a shareable URL parameter. Keep its runtime guard in `src/types/state.ts`,
load/save handling in `preferences.ts` / `usePreferences.ts`, and reducer field guard in sync when adding density modes.
Cardinal overlay toggles (`showCardinals`, `showCardinalDimensions`) are also local preferences, not URL parameters.

## Shareable View URLs

Canonical lens identity stays in route paths: `/lens/:slug` and `/compare/:slugA/:slugB`. Query params encode the
shareable view state:

- Stable slider params remain unversioned: `focus`, `aberration`, `aperture`, `zoom`, `shift`, and `tilt`.
- Versioned v1 view params are `v=1`, `el`, `a_el`, `b_el`, `gm`, `chr`, `ptz`, `mv`, `ad`, `tab`, `cfg`, `tc`,
  `a_tc`, `b_tc`, `ss`, `a_ss`, `b_ss`, and `pp`.
- Single-lens optical configuration uses `cfg`; the parser accepts only a bounded catalog-key shape, and lens-aware
  initialization/popstate handling validates it against the canonical lens's `opticalConfiguration` group. Invalid,
  stale, and cross-group values fall back to the canonical prescription and disappear on the next URL write.
  Comparison identity stays in `/compare/:slugA/:slugB`, so `cfg` is ignored and omitted in compare mode.
- A mounted detachable teleconverter is lens identity too: `LensSlice.teleconverterKeyA` (single-lens view and pane
  A) and `teleconverterKeyB`. It serializes as `tc` on `/lens/:slug` and as `a_tc` / `b_tc` in compare mode, and is
  validated like `cfg`: bounded key syntax in the parser, then `resolveTeleconverterKey()` against the lens it mounts
  on at init and popstate, so a converter the lens cannot take is dropped. A composed lens + converter is not a
  catalog key, which is why it cannot live in the compare path the way a configuration variant does.
  `resolveTeleconverterKey()` accepts hidden test models (`visible: false`), so the URL is how they are mounted;
  `teleconverterOptionsForLens()` offers published converters plus the mounted one.
- Simulated camera glass is per pane as well: `LensSlice.sensorStackA` and `sensorStackB`, `ss` on `/lens/:slug` and
  `a_ss` / `b_ss` in compare mode. The value is `<mount>.<profile>` with `auto` for either part and a final `.r` for a
  refocused image plane (`src/utils/state/sensorStackToken.ts`); `null` and an absent param are the source
  prescription. The parser checks only the shape. Unlike a converter, a well-formed choice that the lens cannot take is
  kept, so the control can say why the source is on screen instead of dropping the reader's camera without a word.
- Entering or leaving compare mode navigates to a different route, which mounts a fresh viewer initialized from the
  URL. Identity that must survive the transition travels in that navigation's query; `toggleCompare` builds it with
  `buildLensViewQuery()`. The lens page's own history entry is left as it was, so Back returns to the same converter,
  camera and view.
- Single-lens selection uses `el`; comparison selection uses `a_el` and `b_el`.
- Overlay flags: `gm` (Abbe/glass-map modal), `chr` (chromatic-aberration overlay), `ptz` (Petzval-curvature overlay),
  `mv` (lens-group movement overlay mode: `focus`, `zoom`, or `combined`), `ad` (analysis drawer); `tab` names the
  active analysis drawer tab.
- Boolean params decode strictly as `1` for true and `0` or omitted for false. Invalid values fall back to defaults.
- `pp` (single-lens patent-positions mode, `panels.patentPositions`) is the exception: it is also a stored preference,
  so it is tri-state. `pp=1` turns the mode on, `pp=0` turns it off, and an absent or malformed value leaves the
  preference in charge at init and on popstate. It requires an explicit `v=1`, is written only as `pp=1`, and is
  neither read nor written in compare mode. `SET_PATENT_POSITIONS` toggles the flag without moving sliders;
  `SET_PATENT_STATION` writes zoom and focus together, resets aperture and aberration control, and leaves `panels`
  untouched.
- Unknown `v` values ignore v1-only params while continuing to honor stable slider params.
- `shift` and `tilt` are clamped against each lens' `perspectiveControl` config at render time; lenses without that
  config resolve both values to zero.
- `aberration` is a normalized single-lens control for lenses that declare `aberrationControl`; ordinary controls use
  `0..1`, while optional centered controls use `-1..1` with `0` as their default. Comparison mode does not share it
  because the cam meaning is lens-specific.
- `ai` is reserved for future analysis-tab item state and should not be used until a concrete tab item UI exists.
- Ray density intentionally stays out of this URL surface and persists only through localStorage preferences.

`useOverlayState` keeps only the aspheric-comparison element open state (per-element modal lifecycle that does not
belong in a shareable URL). All other diagram overlays live in the panels slice.

## Contexts

`src/utils/state/LensContext.ts` exports `LensStateContext`, `SliderStateContext`, `LensDispatchContext`, `PanelStateContext`, and the
`useLensCtx` / `useSliderCtx` / `useLensDispatch` / `usePanelCtx` hooks. Slider values travel only in `SliderStateContext`, so
components that read `useLensCtx` alone do not re-render on a slider tick. The panels context value is `state.panels` directly; the reducer
preserves this object across slider dispatches, which keeps panel consumers from rerendering during slider changes.

## Theme System

Theme modules live under `src/utils/theme/`. `themes.ts` builds the four variants (dark, light, darkHC, lightHC) from
one factory; `themePreferences.ts` resolves theme mode against system dark/high-contrast media queries, and
`usePageTheme.ts` / `usePageThemeToggle.ts` resolve and cycle the theme for static pages. When adding or changing color
tokens, update all four theme definitions; see `agent_docs/theme_tokens.md`.

## Catalog And Metadata Utilities

Catalog modules live under `src/utils/catalog/`, content registries under `src/utils/content/`, and JSON-LD helpers under
`src/utils/seo/`. The relationships worth knowing:

- `lensCatalog.ts` auto-registers lens data and companion analysis markdown via `import.meta.glob`; do not edit the
  catalog by hand. The browser fetches each prescription on demand (`routing-and-content.md`, Prescription Loading).
- `lensSummaries.ts` is generated lightweight metadata (plus freshness lists) for index-style pages, search, and the
  author/assignee/patent catalogs, which must never ship full prescriptions.
- `lensTaxonomy.ts` owns the canonical mount and image-format ids (`src/lens-data/LENS_MOUNT_FORMAT_OPTIONS.md`);
  `makerDetails.ts`, `mountDetails.ts`, and `imageFormatDetails.ts` hold the display metadata for taxonomy pages.
  Its `*_BY_ID` tables have no prototype and the guards use `Object.hasOwn`; look up an id from data or a URL with
  `lensMountMetadata` / `imageFormatMetadata`, which return `undefined` for anything else, and skip it.
- `patentRecords.ts` is the pure, index-free leaf shared by `patentCatalog.ts` and `authorCatalog.ts`;
  `lensPatentMetadata.ts` is re-exported by `lensMetadata.ts` so lens pages and cards share patent subtitles; its
  `sourceDocumentKind` is the one patent / maker-document / literature test (lens index filter, station notes).
- `src/utils/content/changelogData.ts` exposes the update history compiled from `src/content/changelog/` (rules in
  `agent_docs/changelog.md`);
  `src/utils/seo/siteUrls.ts` normalizes page URLs to Cloudflare Pages' trailing-slash direct-`200` form while
  preserving static-file URLs.

## Other Shared Utilities

- `src/utils/errorReporting.ts` builds the prefilled GitHub issue URLs used by every `ErrorDisplay`.
- `src/utils/pageViews.ts` counts page views in GoatCounter after each page has set its title. count.js counts the
  first view itself, unless `public/goatcounter-config.js` passes over it: a shell has no title of its own yet.
  GoatCounter reads a campaign (`utm_campaign`, `utm_source`) from the query string sent with a view, so
  `keepUncountedCampaign()` holds those parameters on the addresses `useURLSync` writes until a view is counted.
- `src/utils/errorBeacon.ts` reports boundary, window, and rejection errors as privacy-sanitized GoatCounter events,
  under `/_error/<key>`, or `/_error/ja/<key>` on a translated page;
  startup events wait briefly for the async analytics script instead of being dropped. A `telemetryId` (the lens
  builder passes `"lens-builder"` through `SingleLensContent` → `LensDiagramPanel` → `PanelErrorBoundary`) replaces
  the lens key and drops the message, so a private draft's text never leaves the browser.
- `src/utils/perfProbe.ts` is a dev-only timing wrapper that logs a `console.table` summary every 10 calls; no-op in
  production.
- `src/utils/style/` holds the shared inline style factories, slider stop collections, and static-page base styles;
  reuse them before adding local style constants.

## Type System

Definitions live in `src/types/`: `optics.ts` (lens data, runtime lens, surfaces, elements, rays, transforms,
chromatic data), `state.ts` (reducer state, actions, preferences, URL state, display/ray/panel unions and guards),
`theme.ts` (tokens, closures, variants), and `index.ts` (barrel). Lens data files use `satisfies LensDataInput` for
compile-time validation and are also validated at runtime.

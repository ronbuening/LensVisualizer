# Adding a URL-Shareable View-State Field

Recipe for making a piece of lens-view state shareable in the URL. This doc is the canonical statement of the three
coordinated edits; `src/utils/state/lensViewUrlState.ts` is the code-level source of truth — read its header comment.

## How the System Works

- Stable slider params (`focus`, `aberration`, `aperture`, `zoom`, `shift`, `tilt`) are always parsed and handled
  individually; do not add new fields to that group without direction.
- Everything else is **v1-gated view state**, honored only when the URL carries `v=1`, so older clients silently ignore
  fields they do not know. `buildLensViewQuery()` emits `v=1` automatically when any view-state field is non-default
  (the `usesV1ViewState` disjunction).
- Hydration is table-driven: `lensViewQueryToUrlState()` and the reducer's `APPLY_URL_VIEW_STATE` branch both iterate
  `VIEW_STATE_FIELDS`, so a table entry reaches the reducer with no extra plumbing.
- `configurationKey` → `cfg` deliberately stays out of the table: generic parsing enforces only a bounded key syntax,
  while `useLensState` and `useURLSync` validate group membership against the canonical lens before hydration.
  Teleconverter keys (`tc`, `a_tc`, `b_tc`) follow the same pattern and are resolved against the lens they mount on.
  Camera choices (`ss`, `a_ss`, `b_ss`) are checked for shape only and resolved when the lens is built, because a stale
  one has to stay visible.

## The Three Coordinated Edits

Every new field touches exactly these three places. Using `myOverlayOpen` → param `myo` as the example:

1. **Table entry** — `src/utils/state/lensViewUrlState.ts`: add `{ key: "myOverlayOpen", default: false }` to
   `VIEW_STATE_FIELDS`, add the key to the `LensViewQueryKey` union, and add the same default to `DEFAULT_URL_STATE`.
2. **State types** — `src/types/state.ts`: add `myOverlayOpen` to `URLState` (optional) and to `PanelsSlice`, and to the
   `PanelField` union when it is a boolean toggled through `SET_PANEL_EXPANDED`. Then seed it in `createInitialState`
   (`src/utils/state/lensReducer.ts`) as `urlState.myOverlayOpen ?? false`, mirroring `petzvalOverlayOpen` — grep that
   sibling and touch every location the grep hits.
3. **Parse/build branch** — back in `lensViewUrlState.ts`: in `parseLensViewQuery()` parse with
   `parseBooleanParam(params, "myo")` and assign only when not `undefined`; in `buildLensViewQuery()` destructure the
   option, `params.set("myo", "1")` when true, and add it to the `usesV1ViewState` disjunction; in
   `buildLensViewQueryFromState()` read `state.panels.myOverlayOpen`. Pick a short, unused param key — existing keys:
   `el`, `a_el`, `b_el`, `gm`, `chr`, `ptz`, `ad`, `tab`, `cmp`, `mv`, `cfg`, `tc`, `a_tc`, `b_tc`, `ss`, `a_ss`,
   `b_ss`, `pp`, `ims`, `mtf`, `fm`.

### Custom-Encoded Fields

A non-boolean field (compare `analysisDrawerTab` → `tab`, `analysisPresentation` → `cmp` and `groupMovementMode` → `mv`) skips the `VIEW_STATE_FIELDS`
entry in step 1 and instead needs a validated parse (an `isAnalysisTabId(tab)`-style guard in `src/types/`), an explicit
build branch that omits the param at its default, and an explicit line in both `lensViewQueryToUrlState()` and the
reducer's `APPLY_URL_VIEW_STATE` branch.

A boolean that is also a stored preference (compare `patentPositions` → `pp`) is custom-encoded too. A
`VIEW_STATE_FIELDS` boolean reads an absent param as `false`, which would override the preference on every load and
reset it on every history entry. Parse it as tri-state, leave it out of `DEFAULT_URL_STATE`, and seed it in
`createInitialState` as `urlState.x ?? prefs.x ?? false`.

Explicit preference bundles can live outside reducer state: `mtf` is a v1-gated, independently versioned override
owned by `src/utils/state/mtfUrlState.ts` and `useSharedMtfPreferences`. Its value is `1` for all defaults, or `1.`
followed by base64url JSON with short keys for non-default settings. JSON numbers preserve exact values. Unknown
versions, duplicate parameters, unknown keys or any invalid setting reject the whole bundle; absent or invalid
overrides leave stored preferences in charge. `buildMtfLink` adds the bundle only on an explicit copy action.
`lensViewUrlSync` preserves an existing valid bundle unchanged without introducing one during ordinary synchronization.
Lens-view navigation uses `buildLensNavigationUrl` to carry that bundle through lens switches, comparison swaps and
entering or leaving comparison mode, including legacy lens-query redirects; invalid bundles are dropped. Read the live
query when navigating so "Use my settings" removes the override for subsequent navigation too. Links to other page
types do not carry the bundle.
The visit hook updates it when its controls change. Both comparison panes use the same override. No warning
acknowledgments or diagnostic disclosures belong in this bundle.

The field map's view (`fm`, owned by `src/utils/state/fieldMapUrlState.ts` and `useFieldMapView`) is the same kind of
bundle with ordinary synchronization: the tab rewrites the parameter whenever a control changes and writes nothing at
the default view. Its value is `lines.color.layout.frequency.detail.shading.palette.scale`
(`illumination.mtfSagittal.o.30.fine.bands.viridis.fit`); any invalid part rejects the whole value. `lensViewUrlSync` and `buildLensNavigationUrl` carry a valid one unchanged, and both
comparison panes read the same view.

## Tests

Extend `__tests__/src/utils/state/lensViewUrlState.test.ts` with (a) round-trip parse→build→parse identity and (b) the
field being dropped when `v` is missing or ≠ 1.

## Rules

- Params are omitted at default values so URLs stay minimal.
- Serialize slider numbers with `String(value)` so links restore exact state; do not round normalized focus/aperture values.
- Validate everything parsed from the URL (type guards, clamping) — URLs are user input.
- Never rename existing param keys; shared links in the wild depend on them.
- Comparison mode uses `a_`/`b_`-prefixed variants for per-panel fields (`selectedElementIdA/B` is the model); decide
  whether your field needs per-panel treatment. Optical configuration is the counterexample: single-lens URLs use `cfg`,
  while compare routes carry each variant in `/compare/:slugA/:slugB` and never serialize `cfg`.
- State that must survive entering or leaving compare mode has to be in the navigation URL itself: the route change
  mounts a fresh viewer that initializes from the URL before the debounced writer runs.

## Verification

```bash
npm run typecheck && npm run test
```

Manual: `npm run dev`, toggle the state, confirm the URL updates; reload the URL in a fresh tab and confirm the state
restores; strip `v=1` from the URL and confirm the field is ignored gracefully.

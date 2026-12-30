# Public Functions

This project is an application, not a published library. "Public functions" here means the stable project-internal
import surface that app code, tests, scripts, and future agents should prefer over deep imports into implementation
details. The symbols themselves are documented by their TypeScript exports and the on-demand `src/**/readme.md` folder
maps (`npm run generate:readmes`); this document only records where to import from and the contracts that are not
visible in a signature.

## Import Boundaries

- Prefer the barrel or focused module listed below before importing from a deeper file.
- `src/optics/` is the authoritative optics implementation. App code should prefer the stable `src/optics/*` public
  paths; deeper engine modules are for optics internals and focused tests.
- Import focused implementation modules only inside the optics engine or a targeted optics test.
- The seam guard in `__tests__/src/optics/opticsArchitecture.test.ts` enforces this boundary for `src/`, `scripts/`
  and `reports/`; see "Architecture Guards" in `agent_docs/architecture/testing.md`.
- Treat `src/generated/` as read-only build output. Regenerate metadata instead of editing it.
- Lens data modules are auto-discovered through `import.meta.glob`; do not manually import individual lens files for
  catalog behavior.
- React components can be imported directly when composing UI, but shared behavior belongs in hooks, utilities, or pure
  optics modules.

## Which Optics Module To Import From

The final seam is the 18 top-level barrels below. Outside `src/optics/`, imports (including types and script-loaded
paths) use these barrels. Focused tests may import the internal module they test. The permanent plain-Node exception
is `prescription/teleconverterCompatibility.ts`; `mount/` is outside this boundary.

| Module in `src/optics/` | Public surface |
| --- | --- |
| `buildLens.ts` | `buildLens` (named/default), canonical ingest, `canonicalInput`, `compileLens`, `buildCanonicalLens`, `canonicalLensFromRuntime`, `compiledLensFromRuntime`, `lensDataVersion`, `prepareRuntimeState`, `rearPlateSurfaceLabels`, `withImageSurfaceSection` |
| `teleconverter.ts` | Converter composition, compatibility, geometry and labels |
| `sensorStack.ts` | Camera sensor glass behind a lens: `sensorStackEligibility`, `simulateSensorStack`, the plates' paraxial shift, the smallest clearance and their types |
| `optics.ts` | Layout and station values, RuntimeLens state adapters, exact ray adapters, focus/aperture controls, the stop rule (`stopSemiDiameterForFNumber`, `fNumberRuleStopSemiDiameter`, `wideOpenStopAtZoom`, `stopRuleGeometry`, which also takes a compiled lens), the paraxial f-numbers (`imageSpaceFNumber`, `paraxialWorkingFNumber`, `paraxialWorkingFNumberForRuntimeLens` with its unavailable reason), pupil-ray density and display formatting (`formatParaxialWorkingFNumber`, `showsParaxialWorkingFNumber`), and the meridional curved-image landing (`landImageSurfaceMeridional`) |
| `fieldGeometry.ts` | Field and pupil geometry, the state-time obstructed-stop exit pupil (`annularExitPupilAtState`), image-height inversion, RuntimeLens chief-ray adapters and bounded chief-ray diagnostic snapshots |
| `projection.ts` | Projection domains, fisheye mapping, slopes and bounding-sphere launch vectors |
| `analysis.ts` | Analysis requests, memoized contexts, per-section availability (`analysisSectionAvailability`, with shared refusal copy `FOLDED_ANALYSIS_GUARD_TEXT`), `analysisJobs`, `analysisPreviewJobs`, the aimed pupil launch (`prepareAimedPupilLaunch`, `prepareAimedPupilLaunchForState`, `prepareAimedPupilTrace`, `spectralTraceOptions`) and aimed stop lattices (`prepareAimedStopLattice`, `prepareAimedStopLatticeForState`), the shared stop lattice (`stopLattice`), the vignetting stop lattice, per-field results and Rimmer helpers (`vignettingStopLattice`, `computeVignettingField`, `computeVignettingCurve`, `exitPupilZ`, `referenceSphere`, `referredDirection`), the real-ray working f-number (`computeWorkingFNumber`), summary/cardinal and aberration/chromatic/bokeh/aspheric families |
| `mtf.ts` | MTF support, spectrum, effective display method (`resolveMtfMethod`), orchestration and the numerical helpers used by reports and benchmarks, including the stop-lattice pupil (`aimMtfStopLattice`, `traceMtfStopBundle`, `traceMtfLattice`) and the launch-plane pupil of bounding-sphere fields (`findMtfFieldFootprint`, `traceMtfLaunchPlaneBundle`) |
| `perspective.ts` | Movement clamping, transforms, trace context, diagram fans, viewport and analysis types |
| `diagramGeometry.ts` | SVG transforms, shapes, surface paths, curved image-surface sections (`imageSurfacePathD`, `imageSurfacePoint`), display sag/trimming and folded-path labels |
| `chromatic.ts` | Channel metadata, spectral lines, dispersion compilation/resolution/quality and chromatic ray tracing |
| `glassCatalog.ts` | Glass entries, catalog resolution, tolerances and index evaluation |
| `publishedStations.ts` | Published station grids, coordinates, labels and availability |
| `prescriptionExport.ts` | The positions a lens can be exported at (`exportPositions`: its published stations, never one between them), one position as a Zemax, CODE V or OSLO file (`exportPrescription`), every position as one CSV (`exportPrescriptionTable`), the glass catalog for Zemax files (`exportGlassCatalog`), and why a format cannot hold a lens (`exportProblems`); `buildExportModel` gives the format-neutral rows to `npm run audit:prescription-export` |
| `validation.ts` | Named `validateLensData`, `validateCanonicalLens`, `validateTeleconverterData`, the rim-cut beam rule (`validateRimCutBeams`, `rimCutBeamReach`) and its dense probe (`rimCutDenseProbe`) and schema helpers |
| `geometry.ts` | Positional sag functions, numerical geometry constants, shared vector helpers and a surface's clear radius under a rim cut (`clearSemiDiameter`) |
| `types.ts` | Engine types and preparation errors |
| `lensDataConversion.ts` | Canonical/V1/V2 mapping, source paths and printers; loaded only by `scripts/lens-data-convert/load.mjs` outside focused tests |

## Names And Runtime Adapters

Canonical subdirectory implementations keep their plain names. Where a positional RuntimeLens adapter has a different
contract, its public name says so: `solveChiefRayForRuntimeLens`, `traceParaxialRayForRuntimeLens`, the RuntimeLens
image-height/launch adapters, `doLayoutForRuntimeLens`, `thickOrZero`, and `eflAtZoomClamped` / `epAtZoomClamped` /
`fopenAtZoomClamped`. The station-table interpolators and throwing `thick` keep their plain names. Callers retain the
contract they previously used; these names do not introduce a new optical model.

Prepared field geometry lives in `field/geometry.ts`, chief solves in `field/chiefRaySolve.ts`, the reference rays of
a centrally obstructed stop in `field/annularReference.ts` and `field/annularFieldReference.ts`, the shared
stop-crossing root solve in `field/stopCrossingSolve.ts`, and image-height inversion in `field/imageHeight.ts`. Outside callers use `fieldGeometry.ts`; analysis tabs use
`computeAnalysisFieldGeometryAtState`. `computeCardinalElementsFromState` takes prepared geometry, while
`computeCardinalElements` takes an analysis request. `analysisJobs` is the full request-facing registry;
`analysisPreviewJobs` retains the smaller historical job subset with its distinct key set.

The shared off-axis geometry helpers take `PreparedGeometry`. `computeOffAxisFieldGeometry(state, fieldFraction,
stateGeometry?)` is the canonical projection-aware entry; `computeOffAxisFieldGeometryScalar` and
`computeOffAxisFieldGeometryParaxial` preserve their scalar/current-state and first-order reference contracts.
Bundle/chief tracing takes the request plus derived launch geometry, samples and an optional channel/adapter.
Control sweeps explicitly add only their varied coordinates and reuse prepared geometry, as described in
[Optics Engine](optics-engine.md#analysis-requests-context-and-jobs).

`getChiefRayDiagnostics` returns defensive snapshots keyed by compiled identity and retains at most 2,048 owners.
Published stations return canonical `zoomT` / `focusT`; `distanceM` is a slider label and only `conjugate` is a source
claim. Channel/index helpers expose qualified dispersion data, not historical production-glass identity.

## Runtime Lens Contracts

`ingestLens` and `ingestTeleconverter` accept authored V2 inputs only. `buildLens`, `canonicalInput`, and the internal
`compileLensData` accept a `LensDataV2Input` or `CanonicalLens`; `attachTeleconverter` accepts those host types and a
`TeleconverterDataV2Input` or `CanonicalTeleconverter`. Archived V1 handling is owned by
[`workflow.md`, Adding Archived V1 Files](../workflow.md#adding-archived-v1-files).
`isV1File` is internal; the `buildLens.ts` barrel exposes `lensDataVersion` for version detection.

`buildLens()` ingests V2 or accepts canonical input and returns the shared frozen read model for that canonical
identity. A new same-key canonical object has a separate compilation. `L.source` is the unexpanded canonical
prescription; provenance and the optional composition descriptor travel separately through `canonicalLensFromRuntime`.
The engine never reconstructs a prescription from UI fields, and `RuntimeLens.data` does not exist.

Use `prepareRuntimeState` to translate UI controls to cached `PreparedGeometry`, then `createAnalysisRequest` for
current aperture, field, sampling and optional pose. Analysis families and their internal state-dependent helpers pass that same request through; a lazy context memoizes its
jobs by request identity. Low-level traversal takes `TraceGeometry`, independent of RuntimeLens ownership. Cache
lifetimes and bounds are in [Optics Engine](optics-engine.md#cache-ownership-and-architecture-guards).

For mirror or telescope data, inspect `L.opticalPath`, `L.imagePlane`, and `L.isFoldedOptics` instead of inferring
behavior from surface order. Public `traceRay*` helpers report folded termination through `reachedImagePlane`; targeted
optics tests may import the exact tracer to assert generalized-path `hits`, `terminalPoint`, `terminalDirection`, and
repeated stop behavior. Folded callers that need an intermediate stop hit use the generalized stop helper, not
sequential partial tracing.

## Non-Optics Entry Points

- Types: `src/types/lensDataV2.ts` (authored `LensDataV2Input` and `TeleconverterDataV2Input`),
  `src/types/optics.ts` (internal construction projection, runtime lens, folded-path and projection metadata, result shapes),
  `src/types/state.ts` (reducer state, actions, preferences, `URLState`, UI unions with `is*` guards),
  `src/types/theme.ts`.
- Catalog: `src/utils/catalog/lensCatalog.ts` exports `LENS_CATALOG`, which in the browser holds only the
  prescriptions fetched so far (`loadLenses`, `loadViewerLenses`, `isLensLoaded`; `routing-and-content.md`,
  Prescription Loading); index-style pages and search must use
  the generated summaries in `src/utils/catalog/lensSummaries.ts` and the author/assignee/patent catalogs so they never
  ship full prescriptions. Mount and image-format ids come from `src/utils/catalog/lensTaxonomy.ts`.
  Teleconverters mirror the split: `src/utils/catalog/teleconverterCatalog.ts` holds full prescriptions, per-lens
  options and `resolveCameraSystem()` (lens, converter and simulated camera glass) for the viewer, and `src/utils/catalog/teleconverterSummaries.ts` holds the
  generated summaries with build-time `compatibleLensKeys` for pages and search.
  Camera sensor glass: `src/utils/catalog/sensorStackProfiles.ts` is the profile registry and
  `src/utils/catalog/sensorStackCatalog.ts` resolves a reader's choice (`optics-engine.md`, Sensor Stack Simulation).
- Routing: `src/routes/routeManifest.tsx` is the single source of truth for route patterns used by both
  `src/router.tsx` and `src/entry-server.tsx`; concrete prerender paths are generated into build metadata.
- State: `src/utils/state/lensReducer.ts` exports action constants (prefer them over string literals).
  `src/utils/state/lensViewUrlState.ts` is the single source of truth for shareable query fields; to add one, follow
  `agent_docs/adding_url_state.md`. Comparison URL helpers live in `src/comparison/comparisonURLSync.ts` and
  `src/utils/state/parseComparisonParams.ts` (legacy query URLs).
- UI extension points: `src/components/markdown/ThemedMarkdown.tsx` for all article and lens-description markdown;
  `src/components/SEOHead.tsx` for route-level tags and JSON-LD; `src/components/errors/ErrorBoundary.tsx` for page and
  panel boundaries. Analysis drawer tabs register through `src/components/layout/lensDiagram/analysisTabs.ts` and
  `src/components/layout/lensDiagram/analysisTabRenderers.tsx`, which must stay in sync; see
  `agent_docs/adding_an_analysis_tab.md`.
- Build scripts: `scripts/lens-data-lib.mjs` and `scripts/build-metadata-lib.mjs` are ESM helpers shared by build
  commands and tests. They are public for scripts, not browser code.

## Adding Or Changing Public Functions

- Add or update focused tests for the behavior, especially for optics math, URL parsing, and build scripts.
- Export from the stable module or barrel expected by callers; keep callers on the public seam.
- Update this document only when an import boundary or a non-obvious contract changes, not for every new symbol.
- For lens data shape changes, update `src/types/lensDataV2.ts`, canonical ingest, `src/lens-data/LENS_DATA_SPEC.md`, templates, validation,
  and any generated-report scripts that inspect lens files.

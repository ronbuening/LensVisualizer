# Viewer And Diagram Architecture

Read this for `LensViewer`, `LensDiagramPanel`, diagram composition, slider plumbing, zoom/pan, and diagram-level error
handling. Shared controls, analysis tabs, and overlays are covered by [`ui-components.md`](ui-components.md).

## LensViewer Orchestration

`src/components/layout/LensViewer.tsx` owns state management, context provision, and high-level layout composition. It
delegates rendering to children:

- `lensViewer/ViewerChrome.tsx` - breadcrumb, selectors, compare controls, ray/cardinal controls, and mobile/desktop view
  toggles.
- `lensViewer/ViewerContent.tsx` - switch between single-lens and comparison layouts.
- `lensViewer/ViewerOverlays.tsx` - site, author, optics primer, aberrations primer, and mobile about-footer overlays.
- `SingleLensContent.tsx` - single-lens diagram plus description layout.
- `ComparisonContent.tsx` - comparison-mode error display, `ComparisonLayout`, and `SharedSlidersBar`.

State is managed through `useLensState`, a reducer wrapper. The state is split into lens, display, rays, sliders,
sharedSliders, panels, and overlays slices. Shared hooks handle persistence, URL sync, comparison orchestration, and
overlay state.

## Contexts

`LensViewer` provides:

- `LensStateContext` - slider-independent viewer state, active theme, and layout breakpoint information.
- `SliderStateContext` - single-view slider values, read through `useSliderCtx`, so a slider tick re-renders the
  diagram panel and not the page chrome.
- `LensDispatchContext` - stable dispatch reference.
- `PanelStateContext` - `state.panels` directly. The reducer keeps this object stable across slider dispatches.

Diagram sub-components should receive per-instance values as explicit props and avoid reaching into global context when
the value is specific to one diagram panel.

## LensDiagramPanel

`src/components/layout/LensDiagramPanel.tsx` orchestrates per-panel computation and rendering. It owns local hover and
selection state plus structural wiring.

Key responsibilities:

- Builds or receives a `RuntimeLens` through the stable `src/optics/buildLens.ts` entry point. In comparison mode,
  `ComparisonContent` / `ComparisonLayout` pass prebuilt runtime lenses to avoid rebuilding the same lens inside each
  panel.
- Takes an optional `teleconverterKey` and `sensorStack` choice. `useLensComputation` builds
  `resolveCameraSystem(lensKey, teleconverterKey, sensorStack)` (`src/utils/catalog/teleconverterCatalog.ts`), and every
  lens-keyed reset in the panel — overlay state, header height, hover, the error boundary — keys on `lensSystemKey()` so
  a changed converter or camera resets them too.
  `LensViewer` offers converters through `TeleconverterControl` in `TopBar`, from `teleconverterOptionsForLens()`
  for the prescription actually shown; a converter the lens cannot take is never passed down. It offers camera glass
  through `SensorStackControl`, from `useSensorStackState()`; a choice that cannot be honoured is passed down and
  resolves to the source prescription, with the reason in the control.
- Wires computation hooks for layout, density-controlled rays, chromatic spread, overlays, and slider feedback.
- Builds one `PerspectiveTraceContext` for supported perspective-control lenses from the camera-anchored layout,
  clamped movement, fixed sensor, and authored tilt pivot. The diagram rays use that context; the analysis
  worker rebuilds an equivalent one from the same anchoring, movement, sensor, and pivot, so a shift- or tilt-only
  change invalidates both together.
- Keeps centered perspective-control lenses at the ordinary lens scale. Active movement expands the coordinate bounds
  only for the currently posed glass envelope, reducing scale as needed to prevent clipping without reserving every
  authored movement extreme while the lens is centered.
- Supports folded mirror runtime lenses by consuming `L.imagePlane`, `L.isFoldedOptics`, generalized ray endpoints, and
  obstruction-aware ray sampling instead of assuming the final surface's right-hand BFD is the only imaging plane.
- Creates one `AnalysisWorkerClient` per built lens and passes it to the analysis drawer and to the ray hooks, which
  use it for the diagram's longitudinal-colour readout. Analysis field geometry is
  solved in the worker (or in the drawer's fallback path), never on the diagram tick.
- Owns `useInteractionSignal`, hands its handlers straight to the sliders, and ORs in the shared comparison bar's flag.
  The result clamps heavy-lens ray density and tells the drawer and the colour readout a drag is in progress.
- Surfaces build, shape, ray, and render errors through the panel error tiers.

## Computation Hooks

Hooks live in `src/components/hooks/`. The ones with non-obvious contracts:

| Hook | Behavior |
| --- | --- |
| `useLensComputation.ts` | Lens building/reuse, camera-anchored layout, rigid lens pose, element shapes, aperture, current-state field geometry, and the shared fixed-sensor `PerspectiveTraceContext`. It imports stable optics modules directly; there is no old-vs-new selector. Stabilizes `zPos` by element-wise comparison. With `snapToPublishedStations` it first resolves the requested sliders to the nearest published station (wide open, aberration control neutral) and returns the resolved `focusT` / `zoomT` / `aberrationT` / `stopdownT`; `LensDiagramPanel` renders everything with those. |
| `useRayTracing.ts` | Traces enabled fans at the selected density, computes the Tracks Focus correction for centered fans that use it, and reports the first error from a traced fan. A fan that is not drawn is not traced. With active PC movement, its children trace through the physically posed lens and project the exiting rays onto the fixed sensor. Folded systems receive generalized trace results terminating on `L.imagePlane`; missed surfaces stop tracing while preserving preceding display hits. |
| `useOnAxisRays.ts` | Density-derived on-axis ray fan segments, solving through the moved stop when PC movement is active and using obstruction-aware sampling for folded mirror systems. At a finite focus with Tracks Focus, the fan leaves the axial object point and scales its fractions to where that fan meets the stop rim (`fanLaunchSemiDiameter`), not the paraxial entrance pupil; the chromatic axial fan does the same. |
| `useOffAxisRays.ts` / `offAxisRayUtils.ts` | Density-derived visible off-axis rays using camera-space scene directions, state-aware field geometry, and folded image-plane termination; the utils share tracing geometry and optional edge-projection endpoints with the chromatic fans. In Tracks Focus at a finite focus, a slope fan offsets its rays about the chief by the object-point fan height (`offAxisFanLaunchSemiDiameter`); vector fans keep the paraxial entrance pupil. At close focus the field angle narrows so the fan lands no farther out than the infinity fan (`closeFocusFieldAngleDegForRuntimeLens`); `DiagramLegend` prints that angle. |
| `useChromaticRays.ts` | Density-derived axial and off-axis chromatic R/G/B tracing plus axial LoCA and off-axis fan spread. Active PC movement solves and traces each channel through the moved stop rather than reusing a centered or green chief ray. |
| `analysis.worker.ts` / `analysisWorkerClient.ts` / `useAnalysisJob.ts` / `analysisTransport.ts` | Per-panel analysis worker. The client sends the canonical lens once and slider state per job; the worker rebuilds the lens, runs the zero-argument `AnalysisComputationContext` accessors for the newest state in one batch (plus the diagram's `computeDiagramLocaSpread` job, which has its own key), and replies with typed projections that carry only the fields views read. `useAnalysisJob(method, context)` returns `{ data, pending }` and applies the same projection on the synchronous fallback path. |
| `useOverlayState.ts` | Aspheric-compare modal state with lens-key reset (`asphCompareElementId`, `openAsphCompare(eid)`, `closeAsphCompare`). Abbe/glass-map, chromatic, Petzval, bokeh, and analysis-drawer state are reducer-backed so they can be encoded in shareable URLs. |
| `useViewBoxZoom.ts` | SVG viewBox zoom/pan with wheel, drag, pinch, and keyboard support. |

## Diagram Layout Components

| Module | Purpose |
| --- | --- |
| `LensDiagramLoadedState.tsx` | Loaded panel composition after build/layout succeeds. |
| `LensDiagramErrorState.tsx` | Build/shape/ray error presentation. |
| `DiagramViewport.tsx` | SVG viewport wrapper with chromatic/Petzval/group-movement overlay gating, zoom/pan toggle, and keyboard shortcut handling. |
| `useAnalysisSession.ts` | One lens's analysis inputs for the active tab: the slider-drag snapshot hold, prepared state, analysis request, live worker job source (`AnalysisJobContext`) keyed to the current slider state, notices and the guard. A tab keeps its last result, marked `aria-busy`, until the reply for the live state arrives. Without a worker the session computes on the main thread and holds its snapshot while a slider moves. MTF stays on its own worker. Active movement routes ray-based sections to fixed-sensor adapters, labels intrinsic-only results, and suppresses any unsupported section instead of showing centered-lens output. Folded systems likewise gate tabs that still assume sequential front-to-rear paraxial math. |
| `AnalysisDrawerContent.tsx` | Runs one session for the single-lens drawer. Its `AnalysisSessionContent` renders a session's notices, then the guard or the tab through `analysisTabRenderers.tsx`; the comparison workspace renders it once per lens. |

## SVG Diagram Components

Layers live in `src/components/diagram/`.

| Module | Purpose |
| --- | --- |
| `DiagramSVG.tsx` | Top-level SVG renderer. Keeps the camera grid, camera axis, and sensor fixed while rendering a distinct moved-lens axis; accepts viewBox override and zoom handlers and is wrapped in `React.memo`. |
| `DiagramGridAxisLayer.tsx` | Camera-fixed grid and horizontal camera-axis reference. |
| `DiagramElementLayer.tsx` | Lens element paths, aspheric overlays, and surface accents. Annular elements use even-odd fill, tilted flat mirrors render from `interaction.normal`, and second-surface mirror coatings render as dashed substrate accents. |
| `DiagramRayLayers.tsx` | On-axis, off-axis, and chromatic ray layers. When chromatic mode is active, it hides monochrome layers and lets ON-AXIS/OFF-AXIS gate the chromatic axial/off-axis groups. Folded ray polylines follow the generalized tracer rather than surface-list order. |
| `RayPolylines.tsx` | Consolidated ray segment polyline rendering. Clipped ghost rays display only from the last solid point to the first clipped point, keeping zoomed SVG bounds finite. |
| `DiagramOverlayLayer.tsx` | Composes fixed-camera and lens-local overlays. The stop, pupils, element annotations, cardinal markers/dimensions, and folded hit labels follow the rigid lens pose; the sensor/image-plane overlay does not. |
| `ImagePlaneOverlay.tsx` | Camera-fixed sensor/image-plane line and label, including explicit folded-system planes that may be in front of, behind, or above the axial layout. A curved image surface is drawn as its section (`imageSurfacePathD`), a cylinder to the frame's edge along the viewed section (`drawnExtentMm`) and any other surface over its `sd`, and `createCoordinateTransforms({ imageSurface })` ends unreached rays on it. It never receives the lens movement transform. |
| `ImageSectionBadge.tsx` | Upper-left chip shown for a cylindrical image surface in the single-lens view; picks the frame direction drawn and analysed: long edge, short edge or corner (`imageSection`, URL `ims`). |
| `CardinalElementsOverlay.tsx` | Feature-flagged intrinsic F/F′, H/H′, N/N′ and axial span overlay, rigidly posed with the lens for display. |
| `LocaInsetWidget.tsx` | Magnified longitudinal-chromatic (LoCA) inset on a fixed reference scale, so worse-corrected lenses show wider bars. |
| `ChromaticFanSpreadWidget.tsx` | Magnified inset of the displayed off-axis chromatic ray-fan spread relative to the G/d-line reference, sharing the LoCA inset's visual language. |
| `ChromaticOverlayContent.tsx` / `PetzvalOverlayContent.tsx` | Enlarged chromatic (axial color plus off-axis fan spread) and Petzval overlay content rendered inside `PanelOverlay`. |
| `PanelOverlay.tsx` (in `layout/`) | Panel-scoped absolute overlay for diagram-level measure overlays: chromatic, Petzval, and lens-group movement. |

## Perspective-Control Frame Boundary

The diagram uses two explicit coordinate frames. The camera frame owns the horizontal reference axis and the sensor;
neither tilts nor shifts. The intrinsic lens frame owns the prescription surfaces, stop, pupils, cardinal points, and
other lens-local annotations. `PerspectivePose` rigidly maps those lens-local points and directions into the camera
frame. Positive authored shift moves the lens toward camera `-y` because SVG/optical `+y` is down, and positive tilt is
a right-handed rotation about camera `+x`.

Active-movement ray hooks do not transform a completed centered trace. They transform a camera-space launch into the
lens frame, exact-trace through the intrinsic prescription, transform physical hits and the exit direction back into
the camera frame, and intersect that ray with the fixed sensor. The identity pose retains the centered fast path.

## Error Display Tiers

`LensDiagramPanel` displays the first truthy tier:

1. `buildError` - `buildLens()` failed.
2. `shapeError` - `computeElementShapes()` failed.
3. `rayError` - a ray-trace hook failed.
4. `PanelErrorBoundary` - render-phase errors not caught above.

All `ErrorDisplay` instances include a prefilled GitHub issue URL from `buildIssueURL`, including component name, lens
key, browser user agent, and component stack when available.

## Zoom/Pan Mode

`useViewBoxZoom` manages SVG viewBox state for infinite-resolution zoom and pan. `DiagramViewport` activates it via a
toggle button, hides unrelated controls, and shows persistent Reset/Cancel buttons. Keyboard shortcuts: `+` / `-` zoom,
arrow keys pan, `Escape` cancels zoom/pan, `0` resets the viewBox.

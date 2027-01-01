# Optics Engine Architecture

Read this for pure optical calculations, lens building, ray tracing, aberration analysis, vignetting, distortion, bokeh,
validation, and diagram geometry.

> Mount-diagram geometry lives in `src/optics/mount/` (polar/annular path builders, deterministic SVG renderer),
> separate from this lens cross-section engine. See [`mount-diagrams.md`](mount-diagrams.md).

## Public Seam

The 18 top-level barrels are `buildLens`, `teleconverter`, `sensorStack`, `optics`, `fieldGeometry`, `projection`,
`analysis`, `mtf`, `perspective`, `diagramGeometry`, `chromatic`, `glassCatalog`, `publishedStations`,
`prescriptionExport`, `validation`,
`geometry`, `types` and `lensDataConversion` (all `.ts`). They contain only declarations, imports and re-exports; implementations live in the
subdirectories. The seam guard admits these and the permanent plain-Node entry
`prescription/teleconverterCompatibility.ts`. `mount/` is outside the seam. Tests follow their internal subjects.

The public contracts and descriptive adapter names are listed in [Public Functions](public-functions.md). The engine
has no rollout-suffixed helper names or compatibility/alias barrels. See the exact conversion-import boundary under
[Canonical Prescription](#canonical-prescription), enforced by `SEAM_REGISTRY` in
`__tests__/src/optics/opticsArchitecture.test.ts`.

## Core Rule

The engine has one canonical input, one compiler and one exact trace stack. Optical helpers are pure and take
explicit geometry or requests; React and slider orchestration stay outside the engine.

| Contract | Owner and contents | Lifetime |
| --- | --- | --- |
| `CanonicalPrescription` (`CanonicalLens` / `CanonicalTeleconverter`) | `prescription/canonical.ts`: semantic records with defaults and authority applied; provenance is separate | One immutable identity per ingested file; worker-serializable |
| `CompiledLens` | `prescription/compile.ts`: indexed profiles, resolved media, path plan, controls, aperture tables, annotations and construction constants | One successful compile per canonical identity; no RuntimeLens back-pointer |
| `RuntimeLens` | `prescription/runtimeView.ts`: frozen display/read model with constants, explicit view fields and unexpanded canonical `source` | Shared while live, weakly referenced by compiled owner; no `data` field |
| `PreparedGeometry` | `state/preparedGeometry.ts`: current vertices, gaps, surfaces, iris and image plane for exact focus/zoom/aberration controls | Bounded compiled-owner LRU; `PreparedOpticalState` is its type alias |
| `TraceGeometry` | `trace/types.ts`: indexed surfaces and media, z positions, stop index, image plane, path plan and selected traversal | Shared prepared-state view, or constructed directly for build/validation probes |
| `AnalysisRequest` | `analysis/request.ts`: prepared geometry, physical aperture, EFL, channels, field, pose/context, quality, sampling and capture | Frozen current-control snapshot; lazy context keyed by its identity |

`CompiledLens` and `PreparedGeometry` are declared in `src/optics/types.ts`; `RuntimeLens` is declared in
`src/types/optics.ts`. The owner column names the builder of each contract.

```mermaid
flowchart LR
  V2[V2 file] --> I[Ingest and provenance]
  I --> C[Canonical prescription]
  C --> K[Compose and compile]
  K --> R[RuntimeLens UI view]
  K --> G[PreparedGeometry]
  G --> T[TraceGeometry and exact traversal]
  G --> Q[AnalysisRequest]
  T --> Q
  Q --> A[Analyses and MTF]
  G --> D[SVG geometry]
```

| Directory under `src/optics/` | Responsibility |
| --- | --- |
| `prescription/` | V2 ingest, defaults, canonical identity, composition, compilation, runtime view and `validate/`; converter-only V1 mapping in `v1/` |
| `geometry/` | Surface profiles, fused sag/slope, aperture bands, intersection kernel and operand envelopes |
| `trace/` | Sequential/generalized traversal, path selection, interactions, apertures, capture and absorption |
| `state/` | Layout, exact control interpolation, prepared geometry, iris and camera anchoring |
| `first-order/` | Build constants, cardinals, breathing and f-numbers |
| `field/` | Projection-aware launch, chief solves, field geometry and image-height inversion |
| `math/` | Vectors, paraxial propagation, phase and numerical root helpers |
| `chromatic/` (including `chromatic/glassCatalogEntries/`) | Channel metadata, material resolution, dispersion tables and qualified glass catalog |
| `analysis/` | Requests, lazy contexts, jobs, sampling and per-family modules, including `mtf/` |
| `perspective/` | Pose, sensor frames, targeting, shared solve contexts, diagram fans and moved analyses |
| `diagram/` | SVG transforms, surface outlines, shapes, trim diagnostics and labels |
| `export/` | A lens's published positions as Zemax, CODE V and OSLO files and one CSV table: the position list, a format-neutral model and one writer per format |
| `diagnostics/` | Bounded chief-ray status snapshots |
| `mount/` | Independent mount diagrams; outside the lens-engine seam |

State-dependent analyses consume `AnalysisRequest`; lower-level geometry/trace/field helpers consume prepared or
trace geometry. RuntimeLens adapters translate UI controls into those contracts. Construction never runs
slider-dependent analysis or reconstructs the engine from a runtime display view.

## Omitted Sensor Optics

Source-listed cover/filter plates declared in `rearPlates` are traced by every analysis, including MTF, while staying
hidden in the diagram; see [Rear Plates](#rear-plates). The limitations below apply only to optics still omitted
because source data is missing, a prescription has not been migrated, or its path is unsupported.
An air-equivalent replacement preserves paraxial propagation at the reference index, not higher-order aberrations or
wavelength-dependent propagation. A converging beam through a plane-parallel plate can acquire spherical aberration,
and a prescription designed with that plate can depend on its contribution.

Consequences depend on the analysis, not just whether its numerical solver converges:

- MTF, spherical aberration, coma, real sagittal/tangential focus curves and bokeh can change substantially, particularly
  at wide apertures. The flat plate has zero Petzval surface power; that does not preserve the traced focus curves.
- Chromatic focus and lateral color omit the plate's dispersion; distortion can change through chief-ray displacement.
- A rear plate leaves the entrance pupil and upstream lens-aperture clipping unchanged at a fixed field angle, assuming
  it adds no clipping. Exit-pupil positions and off-axis behavior can change; field bounds may also change.
- Effective focal length, physical stop size and EFL-based breathing are largely preserved. Physical back-focus and
  track distances are not interchangeable with air-equivalent coordinates. Existing illumination estimates also omit
  coating/Fresnel and sensor-response effects.

These are model limitations, not corrections to apply empirically or proof of an error in the manufactured lens.
Use the source-prescription label for results. Model additional source-backed plates through the shared `rearPlates`
contract in `src/lens-data/LENS_DATA_SPEC.md`; do not add an analysis-specific stack or infer missing plate data. A
reader who wants a camera's glass behind such a lens chooses it, and every analysis then reads the one simulated system;
see [Sensor Stack Simulation](#sensor-stack-simulation).

## Simulated MTF

`src/optics/mtf.ts` exposes `analysis/mtf/` entry points taking `AnalysisRequest` plus method, spectrum, focus,
field and frequency settings (`MtfRequestOptions`). The request supplies prepared geometry and both physical aperture
radii; geometry-only helpers take `PreparedGeometry`. Resolved `MtfOptions` remain internal to the unchanged sampling
and OTF code, and serve as the serializable worker controls. Every request names its focus mode: the engine has no default plane, and a request without one is
`invalid-input`. This estimates the authored prescription; numerical convergence and source-data confidence are
separate. Sagittal frequencies run along image X, tangential along Y; the field lies in the Y/Z meridian. The
image-height and frequency views share the same computed fields, one image plane and physical lp/mm units.

**Field axis** (`mtfFields.ts`). Field fractions are fractions of a reference image height: the declared format-corner
radius (`imageCircleMm`, else the canonical format diagonal), or the modeled edge when neither is declared. On an
ordinary sequential path the modeled edge is first the largest height whose real, stop-aimed chief ray passes every authored clear aperture. It
starts from the shared field geometry, which tests a paraxially launched chief and can stop short in wide-angle
designs with strong pupil aberration, and walks outward; a chief that passes the format corner is solved back to it,
so the edge angle always lands on the edge height. Where that edge falls short of a declared format corner the rest of
the beam still forms an image, so the edge continues out to the last height at which a footprint scan finds
transmitted rays (`mtfBeamHeight`). The chief traced without aperture checks keeps defining image height there, never
a flux centroid, which moves with coma; such a field carries a note. That chief runs over surface zones beyond their
rims, so the extension is kept only if its height rises steadily all the way, and another wavelength that loses the
chief there borrows the reference line's image point. Without a declared format the chief's own edge stays the
reference, because the height where the beam vanishes cannot be charted. Targets map to chief angles through the
shared exact inversion (infinity) or a bracketed root solve on the aimed chief (finite sources). The inversion serves
heights up to the chief's own clip (`chiefEdgeHeightMm`); past it its chief ignores rims in its own way, so those
heights take the root solve too. Heights beyond the modeled edge are `outside-modeled-field` and are not traced.
Fields run center, corner, then coarse to fine.

**Shifted MTF.** A pure shift preserves rotational symmetry about the translated lens axis. Both geometric
and diffraction-corrected MTF use the signed sensor centerline for a shifted chart. The centerline runs along
the frame's longer side (±18 mm on a 36 × 24 mm frame), as if the camera were turned so the movement acts along
that side; the other moved analyses and the Field Map tab keep the short side upright. Fractions run from −1 at
the top through zero at the center to +1 at the bottom. For an upward shift `s`, `sensorHeightMm` stays signed
and the radial target is `abs(sensorHeightMm + s)`. A `fieldMap` request samples radii from zero to the farthest
corner, `hypot(widthMm / 2, heightMm / 2 + abs(s))`. With `mapShiftSide: "long"` the shift acts along the long
side instead and the corner is `hypot(widthMm / 2 + abs(s), heightMm / 2)`; `mtfMapAxis` places the axis for both. Both physical scans solve the chief at the bundle's
reference wavelength on the selected focus plane. They require a known format and flat axial sensor.
The worker rebuilds the shift from the job and separates cache entries by shift and scan type.

**Tilted MTF.** Geometric scans with tilt use the same signed centerline, with an optional shift.
`mtfTiltPlane.ts` intersects the moved lens axis and each transmitted ray with one fixed sensor plane.
Axial focus sets one common translation along the sensor normal. Both targets in `mtfTilt.ts` pass through
the chart's own axial object, so the field on the lens axis matches the untilted chart in every focus mode.
A sensor-parallel subject keeps the camera's orientation at that point, or stays at infinity. The Scheimpflug
target takes its orientation from the reference-wavelength system matrix at the paraxial image of that point.
Never conjugate the refocused sensor itself: real-ray best focus is not the paraxial image. With the axial
object at infinity the Scheimpflug target is parallel to the lens axis at f / tan(tilt) and its infinity
boundary lies on the lens axis. At each sensor height the incoming chief through the
real stop fixes one point or direction for all wavelengths. A virtual subject leaves a gap. The chart traces
one collimated chief parallel to the target to find the boundary at infinity. When this boundary falls
inside the frame, the scan keeps the requested samples and bisects the widest real interval until it has
at least five positions. The tilted phase check asks a quarter cycle per cell of the reported grid and half
a cycle of the grid it is compared with. On the final pair of adjacent grids, a stable tilted field that fails
the phase check only at higher frequencies can still report its verified lower band. The worker keeps
the full pose and target choice in the cache key. The zero-tilt paths ignore the target preference.

Generalized paths and obstructed sequential stops use an aperture-checked reference for the edge walk and height
inversions. An obstructed stop uses the whole annulus pair's mean landing. The curve ends when the reference
becomes incomplete, and all focus planes share the authored plane's image-height axis.

**Pupil sampling** (`mtfTracing.ts`, `pupils/stopLattice.ts`, `pupils/aimedPupil.ts`). Pupil coordinates are positions
on the real aperture stop, sampled evenly, as in OpticStudio with ray aiming on and in CODE V (see
[Pupil Convention](#pupil-convention)). Each wavelength of a field launches the stop lattice, `gridSize` cells across
the stop's diameter and the cells whose centre lies in its disc, through `prepareAimedStopLattice` at that
wavelength's own indices (`mtfAimSpectrum`: the anchored indices of a resolved run, the shared default launch on the
authored ones); finite conjugates aim from the object point. Every aimed ray is traced with every aperture checked and
the stop at the launch's clip radius. A lit cell weighs 1 times its bulk transmission (uniform amplitude on the
stop): the geometric OTF sums its landing with that weight and the sheared-ray estimator reads √weight on the lattice.
On a lens `mtfMirrorSymmetric` accepts, the +x half is traced and mirrored; the ladder's even sizes put no cell on the
meridian. Each ladder level's lattice is seeded from the same wavelength's lattice half as fine (see Lattices under
[Pupil Convention](#pupil-convention)), so a cell costs about one stop trace where a lone sample spends three to six. The grid ladder, refinement and convergence keep their meaning with
`gridSize` counted across the stop instead of across the beam, so a vignetted beam fills fewer cells of the same grid
than before. That coarsening is systematic where the beam is cut, so the outer fields of fast lenses can need 256
cells to converge: the default cap (`MTF_DEFAULT_GRID_CAP`, the tab's Standard) is 256, and a field converged earlier
never traces that level. The tab's Faster choice caps at 128 and labels the rest unconverged (`agent_docs/decisions.md`). A grid on which no ray transmits is `vignetted` and one with fewer than `MTF_MIN_RAYS` is `empty-pupil`;
both refine, since a finer lattice can find a thin beam. A lattice that aims no cell at all, none of them proven
blocked, is `aim-failed`, its message counting the aimer's reasons; it ends the ladder, since a finer lattice solves its
cells alike. No footprint scan or expansion runs where the stop defines the extent. What remains of launch-plane
sampling: a field the aimed launch reaches only through the bounding sphere
(`MtfFieldLaunch.aim` null) keeps the footprint scan, its guard-band expansion and equal launch-plane cells
(`traceMtfLaunchPlaneBundle`), and reports `pupilSampling: "launch-plane"` with a note. No supported field uses it today.
Geometric MTF accepts coaxial generalized paths with mirrors, annular surfaces or blockers, and sequential paths
with a central hole at the stop. It refuses fisheye projections, diffractive or tilted optical surfaces, tilted or
non-forward-facing image planes. Only ordinary sequential paths support movement. `MtfSupport.pathReasons` lists the applicable
optical-path refusals. Rectilinear fields stay below the 89° launch cap. For clear sequential paths, the field
axis also keeps the lit-or-dark footprint probe past the chief's own clip (`mtfBeamHeight`). Full-beam results
depend on authored clear apertures, so estimated semi-diameters that vignette less than the production lens
lower off-axis curves.

**Axial vignetting / working f-number.** The chart is labelled with the marked f-number; the stop rule sizes the iris
for it. `MtfResult.conjugate` records infinity or the certified station's object distance and distance reference.
The axial launch used by the focus search supplies that same physical object to the Summary's marginal-ray machinery
(`traceWorkingFNumber`), instead of substituting the Summary's paraxial object. At the spectrum's first line, one
real ray through the charted stop rim supplies `workingFNumber = 1/(2 n′ sin θ′)` and `axialVignetting`. A clip makes
the working number unavailable and names its surface (and whether it is before the stop) in the header; an unaimed
or failed marginal ray also leaves the number null. At a finite station, a chief ray from a 0.01 mm off-axis object
height supplies signed `magnification` as chief image height / object height on the applied chart plane, including
a held or best-axial shift. Infinity and failed chief rays carry null magnification. These readouts are cached
with the focus search and do not change any field values. Advanced shows the working aperture and the on-axis
first-line diffraction cutoff `1/(λ·N_working)`, plus finite object-side frequency examples `ν_object = |m|·ν_image`.

**Ray failures** (`trace/rayClassification.ts`, also used by the aimed launch and the vignetting tab). TIR and aperture
clips are blocking on both sides of the stop: the aimed launch's search ahead of the stop takes them as blocks at their
surface (see [Pupil Convention](#pupil-convention)). A failed intersection blocks only
when an independent proof shows the ray misses the next clear cap: analytic for flat and spherical caps, a Lipschitz
interval test for aspheres. Unaimed stop samples and aimed rays whose full trace fails otherwise are unresolved, never
replaced: counted per field (`unaimedRays`, `failedRays`) and named in the field's note or message, so neither
estimator returns a number from a lattice with an unreported hole in the beam. A field is judged by those beside its
transmitted beam (a row or column neighbour of a lit cell, the vignetting tab's `unresolved-in-beam` rule:
`unresolvedInBeamRays`), each charged at full transmission; samples that touch no transmitted cell are named but carry
no weight (`agent_docs/decisions.md`). The unresolved share weights both transmitted and unresolved flux by each
line's incident spectral weight, matching the OTF mixture. Unresolved flux ε up to 0.5% of the beam is omitted. The
geometric method's note bounds the MTF error at 2ε; the diffraction method's note reports the omitted flux share and
states that the estimate does not account for it, without an error bound. A larger share makes that grid unavailable
(`trace-failed`) and refinement goes on, since a finer lattice can resolve a beam edge a coarser one cannot. A coarser
curve the ladder keeps because no finer grid gave one says why. On ordinary sequential paths a chief traced
without aperture checks fixes the common image reference. Generalized paths use the design path to count
obstruction, off-path and clipped flux separately from unresolved flux.

**Methods.** Geometric OTF is the normalized intensity-weighted Fourier sum of exact landing points, evaluated
independently in the sagittal and tangential directions on a generalized path. The diffraction
method (`mtfShearedOtf.ts`, the tab's default, labelled "Diffraction-corrected") evaluates Hopkins' OTF from the same rays. At frequency ν the pupil
overlaps itself sheared by λν, and each overlapping pair carries the phase exp(i2π[W(p+s) − W(p−s)]). That wavefront
difference is the integral of the wavefront slope along the shear, which is what a ray's landing error measures
(ε = −(λ/NA) ∂W/∂p), so five rays per pair (centre, ±s/2, ±s, Boole's rule) give the phase from landings alone.
The rule integrates the slope exactly through sixth-order aberration along the shear; what remains is lattice
sampling, which the grid ladder refines (at a 32-cell pupil two waves of balanced spherical read 0.011 low). The pupil is √weight on the regular stop lattice, with
amplitude and landing error interpolated linearly along each lattice line. The shear is fixed in direction cosine:
each pair opens by the lattice cells that λν spans at its own centre, from the rays' own cosines, because a
wide-angle corner maps the lattice onto the exit pupil unevenly. That correction is first order and grid refinement
does not remove its residual: within 0.003 up to 55 % of the cutoff on catalog corners, 0.009 near the cutoff of
a 55° corner. Half-cutoff analytic controls pin two known limitations that grid refinement does not remove: about
0.0023 low for 3r⁸ waves and about 0.0005, 0.0019 and 0.007 high for the Jacobian-weighted map
q_y/NA = v + a(1 − v²) at a = 0.05, 0.1 and 0.2, respectively. Every wavelength shears its own lattice
against the field's one image reference, so lateral color stays in the phase that `combineOtfs` sums. It needs no
optical path, reference sphere or validity gate, and tends to the geometric OTF as ν → 0. Its kernel costs two to five
times the geometric sum, which the ray trace dwarfs: request time did not rise. `MtfFieldResult.diffractionLimit` is the same overlap with zero phase: the response the traced pupil
would give with no aberration. A pair whose rays straddle a gap in the beam has no landing errors between them, so its
phase is right only for defocus. An explicit diffraction request on a generalized path or at an obstructed
sequential stop returns `method-unavailable`. The tab, comparison and exports resolve the display method through
`resolveMtfMethod`, preserving the stored preference. On a clear-stop refractive path a detached arc can transmit
beside the main beam. A field whose overlap is more than 1 % straddling pairs says so (`MTF_STRADDLING_NOTE_SHARE`).

`mtfWavefront.ts` is the reference the estimator is held against, not a product path. With `recordOpticalPath` the
sequential trace accumulates incident-medium optical length; `rayOpticalPathToImageMm` carries it to the foot of the
perpendicular from the image point (a reference sphere at infinity, whose pupil coordinate is the ray's own direction
cosine). `waveLatticeOtf` anchors quadrature at each lit endpoint and locates its partner at the exact shear ±λν in
a piecewise-affine 2-D direction mesh, holding the perpendicular cosine fixed. For the local finite-difference
stop-to-direction area Jacobian J, it interpolates field amplitude √flux/√J and unwrapped optical path, then
integrates endpoint pairs with direction-area weight J. It averages the equivalent forward and backward integrals
to preserve symmetry on the sampled grid. Pairs across an obstruction still count without sampling dark midpoints.
Dark cells carry linearly extended map coordinates and zero amplitude; only triangles touching a lit vertex enter
the endpoint lookup, and a point outside that support contributes zero.
It reads how far the rays travelled where the estimator reads where they land, so the two share only the trace.
It is valid only while the phase turns less than a quarter wave per lattice cell (`waveLatticePhaseStep`),
which returns infinity for a folded or degenerate map on that interpolation support. Consistent triangle orientation,
disjoint boundary edges and unit winding inside boundary triangles establish invertibility, including holes and
disconnected pieces. The gate and the lit-cell Jacobian stencil read only supported geometry; folds confined to
unused dark padding do not exclude the reference. The source-prescription
result must not be presented as the manufacturer's production MTF; the shared omitted-sensor limitations above also
apply.

**Spectra.** Reference runs retain native d/e indices; mixed references require usable physical conversion. A `single`
spectrum requires a finite `wavelengthNm` in the inclusive 435.8–656.3 nm g-to-C interval; invalid wavelengths return
`invalid-input`. An exact native-reference choice retains authored indices and bypasses the glass gate, with identical
curves, field launch and focus to `reference`. Every other chosen wavelength uses anchored spectral indices and the
same glass gate and named reference fallback as C/d/F and photopic. Its one line supplies field launch and best-axial
focus without spectral mixing; `MtfResult.support.spectralLines` records the actual wavelength and weight. C/d/F
(equal weights) and photopic (nine-point Gauss-Legendre quadrature over 470-650 nm, with quadrature weights times
CIE 1924 V(λ) on an equal-energy source, 560 nm first) share one glass gate, `assessMtfSpectralData`, which uses
`collectMtfSpectralBlockers` to collect every blocking element while retaining the first-blocker message. Photopic V(λ)
uses linear interpolation of the 5 nm table; the centre node anchors lateral color and field launch. Catalog
Sellmeier and d-referenced line indices qualify, and so do d-referenced nd/νd-only glasses through the Abbe tier's
normal-line estimate, which the tab notes. A glass with no
νd, an e-line glass without catalog data, or an nd/νd-only glass above νd 65 without `dPgF`
(`MTF_ESTIMATED_DISPERSION_MAX_VD`, where anomalous glasses sit) blocks spectral sampling; `resolveMtfSpectrum` then
falls back to the reference wavelength and names the reason. With about 17 % of each lens's glasses reduced to nd/νd,
the estimate's median error against full-data photopic MTF was 0.002 over 18 lenses (the reference wavelength's was
0.068), but degrading fluorite-class glasses without `dPgF` in a 400 mm telephoto cost up to 0.14. Spectral indices
are anchored: `anchoredIndexAtWavelength` (`chromatic/indexResolver.ts`) adds the catalog's wavelength dependence
to each authored index (Sellmeier offset, or a four-term Cauchy fit through C/d/F/g line indices), so a spectral run
keeps the design's focus at its reference line. Compatible catalog glass is explicitly a
spectral proxy. Complex OTFs combine, weighted by incident line weight × transmitted flux, before magnitude, which
retains lateral color. Every chromatic trace sets `wavelengthNm` beside its indices.

**Convergence and focus.** Grids refine 16 → 256 up to `maxGridSize` (256 by default). Convergence is
judged at positive requested frequencies at and below 50 lp/mm (absolute change ≤0.01), where a sampled geometric sum
is not yet dominated by aliasing noise. If none is in that band, all positive requested frequencies decide convergence.
A DC-only request is `unconverged` on its first successful grid and `converged` after its second, with `maxDelta: 0`.
Each field reports `convergedThroughLpMm`, the highest requested frequency through which every change stays in
tolerance, evaluated in frequency order. A finer grid that fails keeps the last good curve as unconverged.
Generalized-path sampling also bounds the unwrapped landing phase step between neighbouring lit cells to a
quarter cycle in each transform direction. A lone positive frequency in the convergence band needs two
consecutive passing grid comparisons. Undersampling above the verified band leaves that band visible.
The axial bundle is re-projected without retracing to find the image plane that maximizes mean axial MTF at
10–50 lp/mm (a scan, then golden-section refinement). For sequential paths the scan spans the flux-weighted axial crossings of the rays
with 2 % of the flux ignored at each end, so a stray ray cannot stretch its steps past the focus, and it counts the
virtual crossing of a ray that is already diverging. No candidate plane lies in front of the rearmost point of the
last surface (`mtfNearestImagePlaneZ`): gaps of hundredths of a millimetre exist, and a ray cannot land on a plane it
has passed. It is always reported as a
diagnostic, and `focus: "best-axial"` (the tab's default) applies the shift to every field.
An optional `heldFocusShiftMm` overrides focus selection with an exact shift from the authored plane for every field;
`MtfFocus.mode` is `held`, while the requested mode and best-axial diagnostic remain reported. Nonfinite shifts and
planes in front of `mtfNearestImagePlaneZ` are rejected. Field targets stay solved on the authored plane.
`mtfImagePlaneOffset` (`mtfFocus.ts`) also
compares the authored plane with the prescription's paraxial focus at infinity: beyond `MTF_IMAGE_PLANE_DEPTHS` (10)
depths of focus, 2λN² at the d line and the open f-number, the plane is flagged as inconsistent lens data.
`focus: "auto"` applies best axial focus only to flagged lenses and keeps the design plane otherwise, so the
spherical-aberration focus shift of fast classic designs stays visible there. `scripts/audit-mtf.mjs --focus` lists the
flagged zoom stations of every lens, and Section E of `agent_docs/sd-audit-queue.md` queues them. On generalized paths
best axial focus brackets the real axial crossings and re-lands each ray from its last physical hit along its own final
leg. `mtfImagePlaneOffset` returns null there, so Auto keeps the authored plane. Finite rays share one isotropic object
point, are aimed from it at the stop and include spherical launch phase; their weights are uniform on the stop like
every field's.
Finite-distance MTF is unavailable on generalized paths and at obstructed sequential stops. Elsewhere it requires
a station that `mtfConjugates.ts` resolves as source-certified. `mtfSupport.ts`,
`mtfFields.ts` and `mtfFocus.ts` use the same finite path for a certified row 0 of a finite-only lens. At an
uncertified state a finite-only lens reports “MTF requires a source-certified finite focus station.” The usual
path and spectral prerequisites still apply.
See [Finite conjugates](../../src/lens-data/LENS_DATA_SPEC.md#finite-conjugates-focusconjugates) for authoring requirements.

`assessMtfConjugateConsistency` checks a prepared certified finite state without changing any MTF result.
It traces the axial paraxial ray at the reference wavelength, scaled to the physical stop rim. At the last surface,
height y, slope u and image-medium index n′ give transverse miss h_a = y + u L_a at the authored image vertex,
where L_a is the positive distance from that surface. A linear combination of the axial and parallel basis rays
with zero recorded height at the stop locates its image, the exit pupil, at l_ep = −y_c/u_c from the last surface.
The pupil rim has height a = y + u l_ep and authored radius R_a = L_a − l_ep, giving reference slope u_a = −a/R_a.
An image-space telecentric pupil (|u_c/y_c| ≤ 10⁻¹²/mm) uses u_a = u; an authored plane at the pupil is unavailable.
Defocus on the pupil sphere is W = −n′ u_a h_a/2 = n′ a²/2 (1/R_a − 1/R_i), independent of the last-surface location.
Signed `offsetDepths` = W/(λ/4) measures quarter waves; for a small image offset Δ it tends to Δ/(2λn′N_i²), where
`paraxialWorkingFNumber` = N_i = 1/(2n′|u|). Positive defocus means the real image lies beyond the authored plane.
`authoredPlaneWorkingFNumber` = N_a = 1/(2n′|u_a|) sets `diffractionDepthMm` = 2λn′N_a² and `limitMm` = 25 times
that depth. The millimetre depth describes the authored-plane cone from the exit pupil. For a finite real image,
the quarter-wave measure equals the small-offset normalization times R_i/R_a, retaining its finite-offset correction.
A real image lies beyond the last surface, or on or inside trailing flat plates when the axial ray's height changes
sign after the last powered surface; its reported position is then the final-medium ray's back-extrapolation.
The calculated image position, offset, magnification and N_i are null for infinite or virtual images;
`paraxialImageUnavailableReason` explains why without suppressing their pupil-referenced defocus. Such images
cannot certify consistency. An invalid authored plane or unavailable support instead sets `unavailableReason`.
The separate `realRayWorkingFNumber` reuses the MTF stop-rim ray and is null when it clips or fails;
`realRayUnavailableReason`
names that failure without affecting the verdict. The reference-line axial best-focus search remains a diagnostic
bounded to ±10 mm.

A conjugate that carries `sourceMagnification` has a solved distance, and the report's `magnification` block checks
it against the print. Two unit basis rays at the first vertex, parallel (y = 1) and angular (u = 1), land on the
authored plane at heights A and B: an object at distance s focuses there when s = −B/A, and A is the magnification
of that conjugate. At its own paraxial image an object at s has magnification D/(s u_p + u_a), where u_p and u_a are
the two rays' final slopes and D their invariant y_p u_a − u_p y_a. `solvedObjectDistanceMm` is −B/A when that
object is real and |A| lies within half a unit of the print's last decimal. Otherwise it is the distance whose
magnification is the value in that interval nearest |A|, solved for the in-focus conjugate's image orientation
first and for the other when the first has no real object in front of the lens with a finite real image; an afocal
system (|u_p| ≤ 10⁻¹²/mm) has no such solution. A ratio or whole number has no interval. `withinPrint` tests the
declared distance's magnification against the same interval, widened by the 0.005 mm to which the distance is
written. `matchesSolve` requires the declared distance to be the solved one to that rounding. Such a conjugate is `consistent` when it is inside the depth limit,
`withinPrint` and `matchesSolve`, and `inconsistent` otherwise; its first-surface reference is fixed by
construction, so the other-reference verdicts do not apply.

`npm run audit:finite-conjugates` checks every declaration at its open physical stop, including axial conjugacy on
fisheyes, retaining every support check except the off-axis projection requirement. The limit is
`MTF_FINITE_CONJUGATE_DEPTHS` = 25 quarter waves, an empirical outlier threshold: the catalog's declarations lie within
24.5 except three separated outliers that begin at 29.3. This accommodates the main source-rounded residual range; it
does not certify source accuracy, and a wrong distance on a short or slow lens can stay inside it. The other distance reference is checked
independently by the same authored-plane wavefront measure, never applied. `referenceDiscriminated` is true
when the other reference would put the object at or behind the first surface, exceeds 25 absolute depths, or has an
absolute offset in depths at least 10 times the declared one and above one depth. Any other unavailable alternate does
not establish discrimination.

A declared reference within the limit is `consistent` when discriminated, otherwise `ambiguous-reference`: the source
still defines the reference, but this check cannot confirm it. A declared mismatch is `other-reference` when the alternate
passes, otherwise `inconsistent`; unavailable declared paraxial evidence is also `inconsistent`.
`--lens=<key>` and `--files=<comma-separated data files>` filter inputs; `--json` retains full precision. The audit
exits 0 unless `--strict` finds an `inconsistent` or `other-reference` row or a loading error. Ambiguous references
are informational and pass strict checks.

**Data limitations** (`mtfDataLimitations.ts`). `MtfSupport.limitations` are the model's standing assumptions;
`assessMtfDataLimitations` lists what the lens data lacks for the chart on screen, as kinds with their facts;
`mtfNoteText.ts` holds the sentences. Each item is `blocking` (the tab
holds the chart behind a warning until the reader has seen it) or a note listed beside the chart. A gap is listed
only when it changes that display; the first five are blocking:

- `reference-only`: a glass blocks the preferred spectrum, so the chart is the reference wavelength alone.
- `estimated-dispersion`: a spectral chart uses Abbe-only glasses or measured red/blue tables with an estimated g
  index. For `single`, a glass is counted only when the selected index depends on an estimate. The resolver's
  four-term Cauchy fit uses all native C/d/F/g, C/D/F/g or C′/e/F′/g nodes: an exact measured node is independent of
  estimates at other nodes, while interpolation away from the nodes depends on every node, including an estimated
  g index. An Abbe-only glass estimates every node except its authored reference index. Estimated glasses are named,
  and split between lens and converter on a composed system. Synthetic rear plates are not counted: a flat plate
  only shifts focus with color, and the estimate keeps its F−C span exact.
- `image-plane`: the authored plane is inconsistent and the applied mode is `design`, or `held` with an exactly
  zero `appliedShiftMm`. A shifted held plane has no authored-plane gap, regardless of the requested mode, even
  when it coincides with the best-axial diagnostic. Automatic refocus to `best-axial` carries a disclosure that the
  curves use best axial focus; an explicitly requested and applied `best-axial` plane has no gap.
- `short-field`: requested field positions are `outside-modeled-field`. An optional ordinary field grid lets
  `assessMtfDataLimitations` count those positions from the result's reference height and modeled edge, with the
  target resolver's edge tolerance, independently of which fields the result computes.
- `scale`: the prescription and marketed focal lengths differ by more than 10 % (`mtfPrescriptionScale`). The
  comparison follows the charted zoom position: endpoint pairs use the nearer wide/tele end; lists with one value
  per authored station use the nearer station. Midpoint ties go wider, and marketed focal lengths are never
  interpolated. The warning names the compared pair; scalar values stay fixed.
- `incomplete-prescription`: one entry lists every `source.omissions` declaration and its surfaces. It blocks
  only when an `asphere-coefficients` omission declares a source-designated asphere with no published coefficients;
  the warning states that the curves describe the modeled stand-in, not the lens itself. With only `asphere-term`
  (individual blank coefficients taken as zero) or `asphere-equation` (an absent or ambiguous equation given a
  documented interpretation), it is a note that states the assumption and that the curves rest on it.
  Zero coefficients alone establish no omission.
- `estimated-apertures` (note): `source.sdSource` is `heuristic`, so off-axis curves depend on estimated clear
  apertures. `figure-measured` carries a milder measurement-uncertainty note; `source-table` and an absent declaration
  carry none. A composition retains either part's declared uncertainty and remaps converter omission labels. These
  source fields travel in the canonical prescription and survive the MTF worker's rebuild, like `source.errata`.
  The engine and builder validate them through the same pure source-declaration contract; text and collection
  limits are defined beside the fields in `src/lens-data/LENS_DATA_SPEC.md`.
- `source-erratum` (note): the lens carries `corrected` `source.errata`, so a printed source value was replaced.
- `source-inconsistent` (note): the lens carries `unresolved` `source.errata`; the curves describe the printed table.

A lens with a converter is assessed as one system; no separate gap is raised for the pairing. A reference-line chart
the reader chose has no glass gap. A paused proposal to narrow the `estimated-dispersion` blur and refit the
estimate is in `agent_docs/dispersion-estimate-exploration.md`.

**Validation.** `__tests__/src/optics/mtfDiffraction.test.ts` holds the analytic controls: an aberration-free
plano-hyperbolic singlet (conic −n², the Cartesian oval) that meets the circular pupil's diffraction-limited curve
within the stop lattice's own bound, a Hopkins quadrature on
synthetic aberrated pupils that the diffraction estimate meets within 0.004 at every shear (defocus, balanced
spherical and coma with astigmatism on a 64-cell pupil, sixth-order spherical on 128), the lattice optical-path
reference against the same quadrature, and the two routes against each other on a traced singlet. Outside those
controls the error is rim sampling: other aberrations and vignetted pupil shapes read up to 0.007 off on a 64-cell
pupil and 0.004 on 128, inside the 0.01 convergence tolerance. `reports/mtfChartRegression.report.ts`
compares the catalog with digitized manufacturer chart values (`reports/data/mtfChartAnchors.csv`) with diffraction
for every maker and under each maker's chart convention (`reports/data/mtfChartConventions.ts`: geometric,
diffraction-inclusive or measured, with a documented / inferred basis), comparing both pair midpoint and
assignment-free S/T separation deltas by configuration, frequency, field band and totals, with per-direction deltas
where chart strokes are explicitly assigned; it repeats the
two-route cross-check on those lenses and keeps the audit's own values, computed with the retired product, as a
frozen reference. The cross-check samples wide open and at f/8 (or the nearest attainable aperture), each on its own
best axial focus plane, at 10, 30 and 50 lp/mm on a 128-cell lattice. Each pass prints per-configuration and total
coverage beside the magnitude and complex OTF gaps: fields compared, fields excluded as not checked, phase-step
exclusions with their largest step, non-invertible maps (infinite gate step), unresolved flux over the product's
spectrally weighted 0.5% cap, and unavailable fields or bundles.
Only fields whose full spectrum passes the unresolved-flux, quarter-wave phase-step and invertibility gates contribute
differences; compared and excluded step maxima are separate. The two routes share the ray trace, so agreement is not proof
against an outside reference. It is a report, never a test threshold: maker focus and spectrum are undocumented,
and a patent example is not proven to be the production lens. The generated report stamps its UTC date, git commit,
working-tree state, shared MTF settings and hashes of the engine, report sources, anchors, conventions and traced
prescriptions.
Each compact configuration entry names its key, zoom, marked f-number, maker-convention method and field count,
plus the first 12 hex digits of the SHA-256 of its full resolved settings as canonical JSON (recursively sorted
object keys, preserved array order), including the shared controls, spectrum and cross-check apertures and planes.
The versioned stamp uses a text fence to preserve compact JSON through Markdown formatting; an older stamp version
is stale. Running the report without `MTF_CHART_REPORT=1` only refreshes its `Status: current` or `Status: STALE`
line from the version and input hashes, without tracing. The kernels are checked against exact Hopkins
integrals. `scripts/mtf-external-reference.mjs` (opt-in) compares one published design, a monochromatic Cooke triplet
with tabulated OpticStudio values: first-order values and single rays match to the printed precision and axial MTF
within 0.006 (60 lp/mm on a 256-cell pupil; 0.004 on the adaptive grid, which stops at 64 cells); off axis the tools differ by up to 0.047 because the source samples the paraxial entrance pupil
without ray aiming and the engine samples the stop. No catalog lens has been compared with another tool.

The MTF tab reuses `analysisContext.request`, or memoizes a standalone request from prepared geometry, aperture and
EFL. `resolveMtfPreferences` resolves stored or visit-specific choices once for requests, controls, headers,
comparison labels, exports and copied links. With Advanced off, it uses f/8, the remembered regular spectrum
(photopic by default), and the remembered regular image-height or frequency view. The single wavelength and
sweep choices remain stored for Advanced. Older stored shapes and links infer regular memories from non-single
spectra and non-sweep views, otherwise defaulting to photopic and image height. Copied links include only effective
settings; live shared visits retain both memories with additive version-1 fields `b` and `j`.
Its stopped-down comparison creates a separate ordinary request, sizing the stop at the current zoom and
scaling the entrance pupil by the stop-radius ratio. It reports its own progress and errors and labels the applied
plane and refocus shift relative to the main aperture. The comparison follows the selected
focus policy independently by default; a persisted control can instead hold the main result's image plane, starting
once its focus is available on the first partial result. Held shifts are part of both worker cache keys.
`mtfComparisonFNumbers` shares the attainable stops between the tab, select and aperture sweep: standard full stops
through f/128 slower than the charted aperture (a gap greater than 0.05 f-number for rounded labels), with the exact
bound `stop <= maxFstopAtZoom(zoomT, L)`, the minimum aperture at the charted zoom position. Where the maker states
that minimum (`statedMaxFstopAtZoom`: everywhere, or at the zoom ends when they differ), it is also offered when it is
within f/1–f/128, slower than the charted aperture by more than 0.05, and more than 0.05 from every returned attainable
full stop. A minimum just below a full stop is offered exactly; the unattainable full stop stays excluded. The
preference defaults to f/8. In Advanced, a stored stop outside this list disables the overlay without substitution or preference
changes; its disabled toggle's title explains the aperture-range requirement. Advanced reveals the comparison aperture
select, which lists attainable stops and shows an unavailable stored stop as a disabled placeholder. Choosing a stop
stores it. Advanced off hides the select and uses the regular f/8 overlay, including its toggle, requests and labels;
turning Advanced on restores the stored aperture. Regular f/8 availability matches the rounded-aperture rule.
`compareF8` keeps its overlay-on meaning; `comparisonFNumber` defaults to 8 for older stored preferences and shared
links. Version-1 share encoding adds only optional `n` for a non-default aperture; f/8 payloads stay unchanged.
Stored preferences and shared links accept every finite comparison f-number from 1 through 128, including
non-full-stop minima; the attainable-stop helper determines availability for the current lens and zoom.
The comparison shares the chart's diagnostic disclosure policy, including faded out-of-band frequency segments,
and adds aperture-labelled table rows and appended CSV columns without changing the main CSV columns. The existing
`f/8 ` column prefix stays unchanged at f/8; another stop uses its own prefix, such as `f/5.6 `, for comparison,
notes and diffraction-limit columns in the clipboard and both contextual CSV scopes. Legends, plane labels,
crosshair values, Advanced focus/working-aperture blocks, export context and captions name that same aperture.
Advanced exposes Aperture and, for zoom lenses, Zoom views. With Advanced off, either stored sweep view returns
to the remembered regular view without changing the sweep preference; a prime also falls back to that regular view
from a stored Zoom view. The Aperture sweep
starts at the exact charted aperture, then uses the comparison selector's slower stops, including a distinct
minimum aperture within the shared range. Each point is an ordinary request with the same stop/pupil scaling,
restricted to the center, 50 % and charted result's outermost available field, or the frequency selector's single
field. Overview waits for the charted result to finish so its edge stays fixed throughout the sweep. The waiting
message appears only while a supported main computation is pending; unsupported states and errors use the main
explanation alone. One retained `useMtfSweep` client runs the apertures sequentially, publishes partial results and
reports the current f-number and aperture count. A failed sample records its error and leaves a chart gap while
the queue continues; only cancellation stops later samples. Only the selected view computes; optical/settings
changes cancel it and completed requests reuse the client's result cache when the view returns. Its plane selector shares `comparisonFocus`:
refocus applies the selected focus policy independently, while hold uses the charted aperture's exact applied
shift. The caption states that policy, and table/CSV rows record each applied plane and shift. Comparison-overlay
controls and requests are hidden in this view. Aperture ticks use a log2 f-number axis; frequency colors and field
marker shapes identify S/T pairs; hollow reference markers keep isolated limit samples visible. Pending apertures and withheld values leave gaps without provisional bridges.
The chart, crosshair/live region, diffraction references, aperture-row value table and CSV share the normal
stable-band and diagnostic disclosure rules. The status line counts aperture × selected field × selected frequency
points (one S/T pair each), including frequencies beyond a converged field's stable band as unconverged.
The infinity Zoom sweep is disabled for finite-only lenses. The Zoom view uses `publishedZoomStations` for
source-declared published zoom stations, or every authored station when none are declared. Every station is at
infinity and its own wide-open aperture, using the viewer's
`fopenAtZoomClamped`, stop rule, prepared state and entrance-pupil controls through `mtfJobForRequest`. The same
`useMtfSweep` client runs one ordinary job per station sequentially, with station/ordinal progress, partial results,
cancellation and completed-result caching. It does not move the sliders or run a comparison overlay. The x axis is
log focal length, with ticks labelled by the authored design focal lengths; a marker identifies the current zoom
slider position only when it coincides with a published station. Each station applies the selected focus policy
independently: best axial focus is found per optical state, design uses its authored plane, and Auto assesses that
plane at that station. The caption states infinity, each station's own wide-open aperture and this focus policy.
On the worker, the station's modeled field geometry selects center, 50 % and the outermost field-step position
inside its modeled edge, or the selected single fraction, before tracing pupils. These jobs restrict the field list
and reuse that geometry in the ordinary engine request. If its edge field is unavailable, the worker tries inward
field-step positions, retaining the same focus and completed fields, until it finds a usable edge. During inward
retries, progress retains the prior snapshot until no retry field is pending, so completed statuses and grid sizes
do not regress. The selected edge fraction and actual height travel explicitly with each sample, including an edge
that falls back to center.
Every sampled field matches the ordinary request at that station. A declared format supplies the common reference
height; without one each station retains its own modeled-field reference. Series labels name that station-specific
basis and the caption states that image heights differ between stations. The crosshair, table and CSV give actual
fractions and mm heights per station, including the selected edge. Heights beyond a station's modeled edge remain
unavailable. The shared sweep chart, diffraction-limit references, value table, point counts and exports keep the
same stable-band and diagnostic withholding rules. A failed station records its error in the table, leaves a gap
and allows later stations to run.
Both sweeps retain structured data limitations per sample. Coverage uses each sample's field geometry and the ordinary
tab's full field-step grid, so restricting computation to inner fields cannot remove a short-field warning. Spectrum,
glass, applied-focus, scale and source-declaration limitations use the same sample inputs as an ordinary request.
One warning lists affected stations or apertures and their
limitation texts, with the existing “Show chart anyway” acknowledgement per system and limitation kind. Unacknowledged
blocking kinds withhold only the affected samples from charts, crosshairs, tables, clipboard and every export;
diagnostic disclosure does not release them. Unaffected samples remain readable. Notes stay listed per sample.
Copy CSV and Export require at least one actual result in the current sweep; an empty-chart placeholder or the
aperture view's main result alone does not enable them. Pending and entirely failed sweeps disable both actions with
a reason, while partial results remain exportable and Copy MTF link stays enabled.
Zoom CSV adds design focal length, zoom coordinate and each station's aperture,
plane and limitations. Context records `view: zoom`, its sweep policy and all stations; SVG/PNG include the rendered
chart and caption. The persisted view and version-1 shared bundle accept `aperture` and `zoom` while older settings
retain their defaults.
The opt-in diffraction limit draws the same traced pupil's aberration-free S/T response as thin dotted and
dash-dot references, with the same field, stable-band and diagnostic visibility as its curves; geometric mode
disables it. Crosshair readouts, the value table and CSV include these reference values only when enabled, with
CSV columns appended after the comparison columns. The frequency view shows the center/50 %/outermost overview or
one computed field selected by reference-height percentage and mm; a saved field absent from the result falls back
to Overview. An optional 3/4/5/6/8 µm pixel pitch marks Nyquist at 500/pitch lp/mm, or labels it at the right edge
with an arrow beyond the chart range. The caption and accessible table identify it as the sampling limit of a
pixel grid, not a camera or sensor MTF prediction. These three display choices persist in localStorage.
Copy CSV keeps the uncaptioned image-height table in the image-height and frequency views. In Aperture it emits
an uncaptioned row for each aperture × selected field × selected frequency, including S/T values, status, stable
band, image height, applied plane/shift and notes, plus enabled diffraction references. Pending or undisclosed
values have blank numerical cells. The current-view download adds context to that table; all sampled values
includes every computed frequency at the sweep's sampled fields. Aperture export context records `view: aperture`,
the sweep policy and each aperture's applied plane; SVG and PNG capture its chart and caption. The Export menu adds
contextual CSVs for the current chart view or every sampled field × computed frequency, with per-field notes and the chart's same withheld-value,
diagnostic, comparison and diffraction-limit policies. Its `# key: value` context records the lens/source, optical
station, selected/design/marketed apertures, actual spectrum and fallback reason, method, applied focus shift, grid cap,
reference height/basis, shared settings link, UTC date and prescription disclaimer. A zoom's design wide-open
aperture comes from `fopenAtZoomClamped`, shared with the aperture control. Marketed endpoint or station lists use
the nearest listed value, with midpoint ties going wider and no interpolation, as for `mtfPrescriptionScale`.
A single marketed zoom aperture is labelled as a catalog value rather than a station value. Prime apertures use
the catalog design and marketed values. CSV context and the SVG's `desc` retain every key and spectral weight,
rounding lengths to six decimal places. SVG captures the rendered chart and legend with explicit theme colors/font
and a short, wrapped caption: lens/source, aperture, focal length,
focus distance, spectrum summary, applied plane, grid cap, enabled overlays, diagnostic/partial status, link/date
and disclaimer. Caption f-numbers match the tab; focal length rounds to 0.1 mm, heights to 0.01 mm and plane
shifts to signed 0.001 mm. Caption and legend wrapping and link shortening use grapheme boundaries through
`Intl.Segmenter`. When unavailable, the fallback groups code points with combining marks, variation selectors,
skin-tone modifiers and zero-width-joiner sequences, and pairs regional indicators. The width estimate counts East
Asian wide glyphs and emoji as two Latin monospace columns and other graphemes as one. Lone surrogates and other XML-invalid text
characters become U+FFFD throughout SVG text. Long links end with an ellipsis while metadata retains the full URL.
PNG rasterizes that SVG at 2× and shows an error if the browser cannot encode it. Downloads use local Blobs. Current calculations export as `status: partial`;
results retained from superseded settings disable every export, including Copy CSV.
The persisted "Advanced" preference defaults to false. It exposes per-field sampling diagnostics in the value table
(including the comparison's own rows): grid size, `maxDelta`, `convergedThroughLpMm`, nonzero `unknownFluxFraction`
as a percentage, `unaimedRays`, `failedRays`, non-stop `pupilSampling`, notes and message. Field notes keep the engine's
method-specific unresolved-flux wording, including the geometric 2ε bound and the diffraction estimate's lack of a
bound. With Advanced off, the existing deduplicated notes list remains. A "Focus search" block reports each
aperture's requested and applied mode, applied and best-axial shifts, design and best scores as mean axial geometric
MTF at 10–50 lp/mm, `imagePlaneOffsetMm` (paraxial focus minus authored plane) and `imagePlaneInconsistent`. Null
diagnostics are shown as absent, with no consistency assessment when the offset is absent. Its caption identifies
these as numerical sampling and focus-search details, separate from physical accuracy. Toggling Advanced can change
the effective spectrum, comparison aperture and chart view; unchanged request settings reuse computations. It does not
enable the independent diagnostic-estimates disclosure or alter withheld-value policy.
The hook serializes only slider and
aperture controls plus MTF settings, so chart-only changes retain the same computation key. MTF is worker-driven and
has no lazy analysis-context accessor or job-table entry. Single-lens and comparison drawers share this renderer.
The tab lazily creates a worker from the runtime's unexpanded canonical prescription, provenance and optional
composition descriptor. `buildCanonicalLens()` compiles that input once; rear plates expand in the compiler with the
same physical gaps and dispersion as on the main thread. The worker reconstructs prepared geometry and an
`AnalysisRequest` for `computeMtfSteps`; compiled geometry and its solve caches never cross the worker boundary.
The typed protocol (`init | compute | cancel` → `progress | result | cancelled | error`) drives
`computeMtfSteps` with a 30 ms slice target, checked at geometry boundaries, after each axial spectral bundle,
and between spectral lines of each field/grid evaluation. Phase-only yields expose no unfinished spectral field;
only complete grid evaluations accompany partial results. A single lattice trace, the geometry solve and the focus
score search remain synchronous, so the slice target is not a hard latency bound. Progress includes geometry,
focus search, working aperture, or field ordinal/grid/line ordinal and posts at most every 100 ms. The tab shows
short phase text and waiting jobs show “Waiting…”. Polite live announcements update at most once every three seconds.
Cancellation is cooperative, so the built lens stays warm, and request ids reject stale replies. A shared page
scheduler admits at most two computations, prioritizing main visible results, then comparisons, then sweeps, FIFO
within each class. Cancelling queued work removes it; running work holds its slot until the worker acknowledges
cancellation or completes, and disposal or worker failure releases it. Each client retains its own warm worker;
no computation is split across workers. The worker caches finished fields and the focus search per request minus
its field list (`MtfJobCache`), so a finer field step reuses coarser fields. Completed results share one page-wide
64 MiB LRU byte budget across clients; disposing a client removes its entries. Chart changes reuse curves without
tracing. The read-only census is `scripts/audit-mtf.mjs`; its default support totals include additive
`unsupported-path:<sub-reason>` keys, so a lens with several path refusals contributes to each matching key.
Options include `--cdf`/`--photopic` for spectral
eligibility, `--fields` for structural eligibility → modeled-field inclusion → curve production → convergence at
center, half-height, modeled edge and corner, explicitly requesting fraction 1 for the corner, at the authored
(`design`) focus plane; `--list` retains each lens's field stages, status, reason, final grid size and convergence band,
and `--grid=32|64|128|256` selects the census cap, default 32, distinct from the product tab's 256-cell refinement.
`--blockers` defaults to photopic and reports every blocking element, class totals, shares of all catalog glass-bearing
surfaces, and how many reference-supported lenses each class alone unlocks; `--list` includes fallback and estimated-element
rows, and `--limit=N` restricts the audited visible catalog. Counts use the infinity, wide-zoom, wide-open state and
include hidden rear plates and glass-bearing embedded stops, counting a surface by its following medium.
Of 1,102 visible lenses and 12,811 glass-bearing surfaces, 999 are photopic-eligible, 70 fall back to the reference line,
and 33 are otherwise unsupported. Among fallbacks, high-νd glasses without partial dispersion block 39 lenses
(59 elements/surfaces; resolving that class alone unlocks 38), non-catalog e-line glasses block 22 (67 elements/surfaces;
22 unlocked), and glasses without Abbe numbers block 10 (32 elements, 34 surfaces; 9 unlocked). The 280 eligible lenses
using estimated dispersion include 138 estimating exactly one element; the chart's `estimated-dispersion` warning excludes
hidden rear plates and covers 264 lenses, 128 with exactly one estimated authored element.
`scripts/benchmark-mtf.mjs` flags are
listed in `agent_docs/benchmarks/README.md`. Benchmarks retain status alongside timings so fast rejection is not
confused with a completed curve.

## buildLens.ts

`buildLens(data)` is the stable public constructor and re-exports `buildLens` from `src/optics/prescription/buildRuntimeLens.ts`.
`prescription/compile.ts` validates and ingests authored data, then caches one successful `CompiledLens` per canonical
prescription identity. `prescription/identity.ts` associates each canonical catalog prescription with its original ingest and each
runtime with its compiled owner, using weak keys with one value per owner. Repeated builds of one catalog object
share runtime and compiled geometry; a freshly ingested same-key object stays independent. The runtime association
is lookup-only. Provenance supplies source echoes and diagnostics; optical construction uses canonical values.
`first-order/lensConstants.ts` derives constants once from indexed compiled prescription records, using shared
profiles and the resolved material table. Local surface copies carry stop sizing through the baseline and station
traces; finalization publishes the sized surfaces, constants, display dimensions and image plane together.
`prescription/runtimeView.ts` assembles one frozen `RuntimeLens` per compiled identity in a weak-owner cache.
The canonical construction projection requires the defaulted `lensShiftFrac`; compiler constants and display read it
without another fallback. The chromatic ray-fan summary likewise reads the defaulted `offAxisFieldFrac` directly
(0.08 and 0.6 respectively when omitted).
Compiled lenses contain no runtime back-pointer. Preparation reads compiled aperture schedules and explicit-plane
authority; tracing and diagram consumers read compiled facts directly. Analyses consume explicit requests. View assembly never compiles, resolves materials or prepares geometry.
`compiledLensFromRuntime()` and `prepareRuntimeState()` expose the compiled owner and prepared state for tracing and analysis.

The constructor validates lens data and constructs a frozen `RuntimeLens` with:

- `source`: the original canonical prescription, before generated rear-plate expansion, and a separate optional
  `attachedTeleconverter` descriptor. There is no `data` field or source-preserving V1 runtime view.
- Effective focal length, entrance pupil, field angle, total track, Petzval sum, and scale constants.
- Zoom metadata: positions, EFLs, EPs, half-fields, tracing half-fields, y-ratios, and back focal distances.
- Stop data: physical stop SD, blade stub fraction, stop housing SD, and f-stop series.
- Element/group/doublet/aspheric/variable maps for runtime lookup.
- `chromatic/dispersionTable.ts` builds one material table per compilation, resolving each medium identity once;
  its runtime and compiled descriptor views share those callbacks. `chromatic/dispersionQuality.ts` owns the weakest
  non-air quality loop; runtime, compiled and prepared-state entry points pass their descriptor views to it. Shared descriptor types live
  in `src/types/dispersion.ts`, keeping `src/types/optics.ts` independent of the dispersion engine seam.
- Per-surface dispersion resolvers. Catalog Sellmeier substitution compares d-line-authored elements at C/d/F and
  native e-line elements at C′/e/F′. E-line matching requires an explicit catalog name or alias; six-digit codes stay
  d-line-only because their encoded coordinates are nd/νd. For d-line elements with authored `dPgF`, the catalog
  curve supplies C/d/F while the patent/source partial dispersion remains authoritative at g. The Abbe tier
  (`abbeLineIndices`) keeps the exact F−C span from `nd`/`vd` and places the d line within it with the catalog-fitted
  P_d,C normal line (`normalLinePdC`, ≈0.28–0.31 for real glasses; native e-line elements use `normalLinePeC` across
  C′–F′), extending to g with the Schott P_g,F line plus `dPgF`. A midpoint split (P_d,C = 0.5) misstates focus
  against wavelength wherever estimated glasses sit beside real ones. Anomalous-dispersion glasses without `dPgF`
  remain uncertain at g.
- `chromatic/channels.ts` owns channel metadata and order for engine and UI, including native e-line text and
  wavelengths. The wavelength exports in `chromatic/indexResolver.ts` alias its d-line lookup;
  Cauchy interpolation nodes and full-channel traversals derive from the same metadata and order.
- Native sodium D (`indexReference: "D"`) uses C/D/F/g with D at 589.2938 nm. Named catalog curves are checked at
  C/D/F and anchored to nD; code-only d-line matches are refused. The Abbe tier estimates P_D,C against νD without
  rewriting authored values, and arbitrary-wavelength Cauchy interpolation uses the D node. Uniform D-reference MTF
  uses D; explicit C/d/F MTF still samples physical helium d. Mixed-reference MTF keeps the catalog-data guard.
- Channel lines are set per element by `indexReference`, and every tier must return them, with G equal to the
  authored index. A d-line element traces R/G/B/V at C/d/F/g; its Sellmeier tier is the authored `nd` plus the
  catalog's index difference from the d line. A native e-line element traces C′/e/F′/g: its Sellmeier tier
  is the authored `ne` plus the catalog's index difference from the e line, and its Abbe tier reaches g from F′ with
  `normalLinePgFPrime`, because P_g,F′ runs about 0.06 below P_g,F. Catalog matches are accepted within 0.003 of the
  stored index, so catalog values at other lines beside Abbe-tier neighbors read that mismatch as color-focus error
  (1.8 mm on a 100 mm lens). `CHROMATIC_CHANNEL_METADATA` stays the d-line set the tracer's channel
  wavelengths are keyed to; the inspector, the channel tooltips, the chromatic overlay and the Chromatic tab print
  C′/e/F′ through `lensChromaticReference` when every element of the lens is e-referenced. An e-line element that authors `nC` /
  `nF` / `ng` is read as written; none exists in the catalog.
- Folded-path metadata: resolved `opticalPath`, explicit `imagePlane`, `isFoldedOptics`, and normalized surface/image-plane
  normals when mirror data opts into the generalized model.
- Folded entrance/exit pupil geometry derived from generalized real-ray stop and full-system basis traces, with finite
  geometric fallbacks when a folded path cannot produce reliable stop/full traces.

**`halfField` vs `tracingHalfField`.** Rectilinear lenses set both to the same slope-launch-bisected value
(real chief ray vignetting check) by default. Fisheye lenses set `halfField = projection.maxTraceFieldDeg`
(the declared coverage — the patent-stated half-field, which can be wider than what slope-launch chief rays
can traverse) and `tracingHalfField = halfFieldBisected × TRACING_SAFETY_FACTOR` (the bisection-narrowed
value with a small safety margin). The diagram's off-axis ray rendering uses `tracingHalfField` so bundle
rays actually reach the image plane on fisheyes; `halfField` drives distortion grid extent, projection
metadata, and info displays. Zoom variants use `zoomHalfFields[]` / `zoomTracingHalfFields[]` accessed via
`halfFieldAtZoom()` / `tracingHalfFieldAtZoom()`. Rectilinear lenses may opt into the declared-coverage
behavior by setting `projection: { kind: "rectilinear", fullFieldDeg, maxTraceFieldDeg }` — used for
ultrawides like the Carl Zeiss Hologon 15 mm f/8 where the paraxial chief-ray bisector under-counts the
published 120° coverage. The override only changes `halfField`; `tracingHalfField` still uses the bisected
value so rendered ray bundles stay safely within what real surfaces can carry.

**Analysis half-field.** `computeFieldGeometryAtState()` computes that same paraxial-seeded estimate once per prepared
state (a frozen result in a `WeakMap`) and shares it with the diagram's off-axis fan, so it must stay in step with `L.halfField`. Analysis tabs and the
Summary field of view instead use `computeAnalysisFieldGeometryAtState()`, which follows the real chief ray, solved
through the stop centre, out to the format corner (`imageCircleMm`, else the `imageFormat` diagonal, full-frame when
missing) and ends where a clear aperture first clips it. It searches both ways from the raw estimate, because pupil
aberration and distortion move real chief rays off their paraxial heights in either direction. Each probe after the
first re-solves from its converged neighbour, and the final field is confirmed with the full solve the analyses use
(an unseeded walk runs when it fails), so the edge never lands where analysis chief rays fall back. Declared-coverage
projections (fisheye, rectilinear `fullFieldDeg`/`maxTraceFieldDeg`) and folded paths keep the raw field, capped to
the format, also when the chief ray at a declared edge fails partway through the lens. `npm run audit:field-coverage` reports each lens's modeled edge against its corner and names the stopping
rim.

**Stop rule.** One rule turns an f-number into a stop at every N (`src/optics/state/apertureStop.ts`, exported
through `src/optics/optics.ts`): the paraxial entrance-pupil diameter is F/N, OpticStudio's "Image Space F/#" system
aperture. F is the aperture reference focal length (the EFL, or a fisheye's projection focal length), and the stop
radius is (F / 2N) × the paraxial marginal ray's height ratio at the stop (`stopRuleGeometry`), evaluated at focus
row 0 and aberration 0 of the current zoom position. Focus never moves the iris. Build constants, zoom tables and
`assertRectilinearFocalReference` use the same focus row because Gaussian EFL is object-independent.
`aperture.nominalFNumber` or station `nominalFNumber` is the marked wide-open infinity-equivalent N.
`LensConstants.stopRule` names what sizes the wide-open stop:

- `"f-number"`: the rule at the marked wide-open N. Between zoom stations that N is interpolated linearly in zoom and
  the rule is evaluated at the zoom position itself (`zoomStopSDs` holds the station values).
- `"schedule"`: station `stopSemiDiameter`, interpolated between stations.
- `"fixed-iris"`: `zoom.apertureModel: "fixed-iris"`, one iris, the rule's radius at the first station.
- `"authored"`: a stop inside drawn glass and a folded system keep the authored `sd`. A folded path's rule uses
  `EP.yRatio`, the generalized tracer's near-axis stop ratio, since the sequential paraxial kernel does not follow a
  fold.

Stopped down, `stopSemiDiameterForFNumber(N, zoomT, L)` applies the rule on every lens, capped at the wide-open stop
(`wideOpenStopAtZoom`). The aperture control, the MTF tab's aperture comparison, comparison mode and the benchmark
harness all call it; no caller scales a stop linearly. The paraxial entrance pupil of a state (`entrancePupil` in
`field/geometry.ts`) divides the stop by the same paraxial ratio, so at row 0 a stop set for f/N gives
EPD = F/N to a few ulp. Every other semi-diameter is a hard clip with no margin, so a rim smaller than the beam the
iris admits makes the lens trace slower than its label; `npm run audit:aperture` lists those stations and what limits
each. The data rules are in `src/lens-data/LENS_DATA_SPEC.md` (Stop and Aperture).

**F-numbers.** The Summary reports OpticStudio's three, beside the marked f/N: image-space f/# = EFL / EPD, paraxial, of
the current state (`imageSpaceFNumber`); paraxial working f/# = 1 / (2 n′ |u′|) of the paraxial marginal ray at the
current object distance (`paraxialWorkingFNumber`); and working f/# = 1 / (2 n′ sin θ′) of the real marginal ray from
the axial object point through the stop rim, at the authored indices (the result names their line by the chromatic tab's
rule: e only when every element, rear plates left out, is e-referenced), aimed with the axial zone of the aimed pupil
launch at f = 1 under its rim rule (`computeWorkingFNumber`). The current object distance is the paraxial object plane
the image plane is conjugate to (`paraxialObjectVergence`), infinite at infinity focus. A marginal ray that is
vignetted, unaimed or untraceable reports that state; the MTF header names the vignetting surface. Folded paths have no
paraxial working f/#. The aperture control's optional readout and comparison mode show the paraxial working f/#, or that
it is unavailable and why (`paraxialWorkingFNumberForRuntimeLens`), never the marked f-number in its place.
For finite-only lenses, Summary shows the focus label distance, paraxial magnification and working f-number, with
“Far-end EFL” as the row-0 reference. Breathing uses the row-0 EFL for a finite range. The fixed-focus tab reads
“Fixed focus: no breathing to plot”.

`paraxialTrace()` is exported for low-level first-order tracing tests.

### Canonical Prescription

`src/optics/prescription/canonical.ts` defines the version-independent prescription. Its shape is the V2 model: records by consumer, a surface's index
from its `medium` (an element, an undrawn medium in `media`, or air), sparse `asphere` terms, `R: "flat"`, zoom station
records, focus keyframes, conjugates by station index, gaps by label as `[zoom][focus]`, and the stop's radius
authority (`authored`, `schedule` or `derived`, by the rule `buildLens` applies). Provenance sits beside it: the
defaulted paths, the authored values the engine ignores, and the V1 spellings it holds once. Asked for them
(`{ sources: true }`), either ingest also records its source paths (`SourcePaths`): where it read each value,
record and copied subtree, what it holds in another form (a V1 surface's `nd` and `elemId`, held by its `medium`), why
it set each ignored value aside, and the home of each V1 container V2 dissolves. Each recording site is one branch,
so an ingest that was not asked builds no path. `sourcePaths.ts` spells every path, `surfaces[3].R` and
`asph["3A"]`, for ingest, the V2 view and the converter alike.

- App `ingestLens` / `ingestTeleconverter` (`ingestV2.ts`) accept only `schema: 2`. An archived V1 file is
  refused with its file path and `npm run convert:lens-data -- --input <file> --write`; catalog loaders supply
  repo-root-relative file paths via the ingest request. Without a path, the refusal names the key and asks for
  conversion of its `.data.ts` lens file or `.teleconverter.ts` teleconverter file. Non-object inputs fail as invalid
  lens data. `buildLens` also accepts an optional `{ path }` request for diagnostics.
  V2 ingest applies defaults at canonical paths, numbers undrawn media by first use (authored ids and names stay in
  provenance), and takes each variable gap's first value as its surface's `d`. It refuses unreadable shapes and V2
  rules at authored paths before canonical validation; [Validation Rules](../../src/lens-data/LENS_DATA_SPEC.md#validation-rules) lists them. Shared rules for
  unknown fields, defaults, aspheres and rear plates live in `ingestCommon.ts`.
- The permanent converter alone dispatches between V1 and V2. `prescription/v1/` holds `ingestV1.ts`, its
  two-version dispatcher `ingest.ts`, `toLensData.ts` and `v1SourceMap.ts`, reachable only through
  `lensDataConversion.ts`. V1 ingest preserves defaults, ignored values, source spellings and paths for round trips,
  and refuses contradictory copies of a value or shapes the canonical form cannot hold. The organizer converts V1
  arrivals, including files in maker folders; metadata stops on V1 and never converts it. The seam guard restricts
  the conversion barrel to the exact importer `scripts/lens-data-convert/load.mjs`, whose only importers are
  `cli.mjs` and `convert.mjs` in that directory. Stale importer entries fail the guard. The guard excludes all V1 mapping
  modules from every runtime seam dependency graph. Tests may follow their internal subjects.
- A stop carries `sd` in V2 only where its radius is authored. A stop whose radius is not authored (traced from the
  design f-number, or taken from the station schedule) leaves it out, and V2 ingest refuses one written there.
  `validateLensData` accepts it absent, generated rear-plate rims skip it (below), and canonical ingest records it in `aperture.stopRadius` via `stopRadiusAuthority()`.
  `lensDataStopRadiusAuthority()` serves V1 ingest and runtime validation of the numeric-column construction projection.
- `toLensData` (`v1/toLensData.ts`) is the converter-only V1 view: it gives a V1 file back exactly, with the catalog defaults merged,
  and `toLensDataInput` gives it back as authored. A V2 file records no V1 spelling, so its view writes each field in
  the plain V1 form.
- `toLensDataV2Input` and `toTeleconverterDataV2Input` (`toLensDataV2.ts`) are the V2 view the converter prints, in
  the V2 field order; nothing in the app imports them. Given a `v2Writes()` collector they record the canonical path
  behind each node they write, and `v2SourceMap` composes that with ingest's source paths: the literal each written
  value was read from, where each comment of the source goes (moved when its node has no counterpart), and the
  set-aside values the V2 file drops. `prescriptionDifference` (`canonical.ts`) compares two prescriptions under the
  canonical semantic equality rules. The converter reaches all of these through `src/optics/lensDataConversion.ts`.
- Going to V1 (`--to-version 1`), the converter prints `toLensDataInput` or `toTeleconverterData` in
  `V1_PRINT_ORDER` with blank lines before `V1_GROUP_STARTS`, and keeps the source's blank rows in the lists
  `V1_ROW_LISTS` names (`v1/toLensData.ts`). `v1SourceMap` (`v1/v1SourceMap.ts`)
  ingests that V1 object with source paths and composes them with the source's, as `v2SourceMap` does for V2. A
  comment that opens with the converter's own `(moved from X)` returns to X when the V1 file writes X from inside its
  node; a banner on a member V1 has no counterpart for leads the first V1 member written from inside it; any other
  comment on a node V1 has no counterpart for (a station record, a medium) moves to the first V1 container whose home
  holds it (`zoomPositions` first), or to its nearest ancestor's V1 node. `v1StopRadius` names the stop whose `sd`
  V1's type requires and the prescription does not hold; the converter supplies the engine's radius through
  `toLensDataInput`'s `stopRadius` option, and V1 ingest sets it aside again.
- Lens data gets its defaults from canonical ingest; nothing outside tests spreads the defaults table.
  `buildLens.ts` exposes ingest, `canonicalInput`, `compileLens`, and the runtime/worker identity helpers. The
  source-preserving V1 printers are exported only by `lensDataConversion.ts`, for the permanent converter and its
  tests. An architecture guard keeps both conversion printers out of the runtime seam's dependency graph.
  - `buildLens` accepts authored V2 files or a canonical prescription. Canonical validation runs before successful
    compiler publication.
    Construction and diagnostics use numeric columns derived from canonical facts, without the converter's V1 view.
  - `attachTeleconverter()` returns a canonical prescription associated with its provenance and composition descriptor.
    The descriptor stays outside prescription semantics and is exposed on `RuntimeLens.attachedTeleconverter` for
    labels. The public compatibility adapter checks that association to reject stacking; the import-free fit leaf
    remains shared by metadata generation and runtime fit checks. Worker transport uses `canonicalLensFromRuntime()`.
  - `LENS_CATALOG` and `TELECONVERTER_CATALOG` expose canonical prescriptions, ingested lazily once per key. Name and
    configuration lists still read authored identity fields without ingesting every lens. SEO, comparison, search,
    lens-index and maker-page metadata retain their display DTOs; the generator picks those fields from canonical
    records directly, without constructing a V1 file view.
  - Audits read canonical prescriptions; glass reports read canonical metadata and compiled surface/element records.
    The validator's diagnostic columns preserve ignored source values only where diagnostics need them.

### Rear Plates

Source-listed cover glass and filter plates (`LensData.rearPlates`) are expanded once on an internal canonical
representation by `expandCanonicalRearPlates()` in `prescription/rearPlates.ts`, before compiler indexing. It appends two flat refracting surfaces
per plate (reserved labels `RP<n>a` / `RP<n>b`) and one element per plate, all marked `synthetic: "rearPlate"`.
Because the expansion runs before `S`, `N`, `labelIdx` and every derived constant, EFL, pupils, field limits, prepared
states, the exact tracer, chromatic dispersion and all analyses see the plate, with no per-analysis correction.
The variable-gap compiler also resolves schedules on the final plate's rear face after expansion. See
[Rear Plates](../../src/lens-data/LENS_DATA_SPEC.md#rear-plates) for authoring.
`RuntimeLens.source` retains the unexpanded canonical prescription; `CompiledLens.elements` includes generated
media, while runtime `elements` exposes drawable metadata only. The canonical prescription stays unchanged. Each medium resolves once, including each generated plate; runtime
and compiled dispersion tables share those resolvers. Quality summaries and table access perform no resolution.

A plate without a published `sd` gets a generated rim marked `clips: false`. The aperture checks (`activeSemiDiameter`
in `trace/aperture.ts`) and the paraxial half-field estimates
(`buildLens`, `computeFieldGeometryAtState`) skip it, so the plate never clips a ray or limits the field at any rim
size. The rim, 1.5 × the larger of the largest authored `sd` and the image semi-diagonal, still extends the envelopes
that ray launch and intersection bounds read from surface rims. The `sd` of a stop whose radius is not authored does
not count: the engine never reads it, and V2 leaves it out. A published plate `sd` is a real aperture.

What is hidden, and where:

- `RuntimeLens.ES` and `RuntimeLens.elements` exclude synthetic elements. That covers diagram shapes, render
  diagnostics, element numbering, the inspector, the Abbe diagram and fallback construction groups.
  `CompiledLens.elements` keeps every traced medium for dispersion lookup, including generated plates.
- `maxSD` ignores synthetic surfaces, whose generated rims are deliberately non-clipping.
- `RuntimeLens.lastLensSurfaceIdx` is the last authored surface. Cardinal BFD is measured from it, or from the last lens
  vertex ahead of it when the lens ends in a stop, while the matrix vertex (`rearVertexZ`) stays at the plate's rear face. The Summary tab counts authored surfaces and lists plates
  separately. A gap readout includes "to plate" when its next surface is a rear plate.
- Rays are drawn exactly as traced, including the small refraction at the invisible plate faces.

Folded paths and perspective-control lenses reject `rearPlates`; a camera-fixed plate would otherwise tilt with the
lens. Lenses whose notes still fold a plate as t/n remain valid; see `src/lens-data/LENS_DATA_SPEC.md`.

Each plate can carry an `identity` (function, owner, evidence) and the lens a `sensorStack` policy. Both are metadata:
the compiler never reads them.

### Sensor Stack Simulation

A reader can put another camera's sensor glass behind a lens. The source prescription stays the starting view, and
nothing changes it.

| Step | Module |
| --- | --- |
| What the source has behind the lens | `rearPlates[].identity` and `sensorStack` in the lens file (`LENS_DATA_SPEC.md` § Sensor Stack) |
| Which camera glass exists, and which mounts have a default | `src/utils/catalog/sensorStackProfiles.ts` |
| What a reader's choice comes to | `resolveSensorStack()` in `src/utils/catalog/sensorStackCatalog.ts` |
| Lens, then converter, then camera, as one system | `resolveCameraSystem()` in `src/utils/catalog/teleconverterCatalog.ts` |
| The changed prescription | `simulateSensorStack()` in `src/optics/prescription/sensorStack.ts` |

`simulateSensorStack()` works on the canonical prescription before `buildLens()`, as converter composition does. It
returns an independent `CanonicalLens` whose rear plates are the chosen layers, so expansion, the exact tracer, the
workers and every analysis see one physical system and none of them knows about simulation. Do not add a plate
correction to an analysis. The descriptor `sensorStackSimulation` travels beside the prescription in
`IngestedPrescription`, reaches `RuntimeLens.sensorStackSimulation` for labels and notes, and crosses to workers with
`canonicalLensFromRuntime()`. The simulated prescription has its own key (`<lens>-s-<profile>[-rf]`) and a name that
says "(simulated: …)", so caches, comparison columns and exports cannot take it for the source.

**Placement.** The change is anchored at the last surface that stays: the last lens surface, a converter's, or a rear
plate that is no sensor glass. Everything ahead keeps its vertices, clear apertures and stop.

- `assembly`: the source's trailing assembly is taken out as one unit and its length joins the free space, so a stack
  is never counted twice.
- `air`: the free space is the last gap.
- `airEquivalent`: the gap already counts glass as t/n and the physical plane is not recorded. The new stack is placed
  so that Σ(gap + t/n) holds, which leaves the image where the source focuses.

The stack and its last air then stand against the image plane, and what is left is the air ahead of it.

**Image plane.** By default the physical plane stays, as it does when a lens is moved between cameras, and paraxial
focus shifts by the difference of Σ t(1 − 1/n) between the two stacks. The control reports that shift. With `refocused`
the plane moves by it instead, which leaves the glass's own aberrations. A plate's distance from the image does not
change its aberrations while it stays in the image space, so a profile's air gaps decide clearance and little else.

**What a result means.** Behind a source that lists its own plate, another stack shows the difference between two
cameras. Behind a source that lists none, it rests on an open question: patents rarely say whether the tabulated design
already allows for camera glass. In the catalog some of these lenses gain from added glass and others lose. Neither
outcome shows which the maker meant, so the control states the question, and a gain or loss in MTF is no ground for
changing `sensorStack.source`.

**Refusals.** `sensorStackEligibility()` gives the reason, and the interface words it: not reviewed, unresolved or no
digital sensor for native camera simulation; folded paths, perspective control and curved image surfaces; an assembly whose last gap is scheduled
(its movement cannot be carried over to other glass); a plate ahead of a converter; finite-only focus with an image
plane that would lose focus; a stack already simulated; and less than 0.1 mm between the last surface, over its whole
aperture, and the first layer. Table entries interpolate linearly, so that check at every entry covers every focus,
zoom and aberration-control state. A stack that does not fit is refused, never squeezed.

**Certified conjugates** (`focus.conjugates`) survive only where paraxial focus does. When the plane stays and focus
moves they are removed, which makes the analyses that need them unavailable at close focus. When the plane moves,
distances counted from it follow, as they do behind a converter.

**Converters.** The stack goes behind the converter, in place of the host's camera plates. A host without plates
becomes `airEquivalent` when composed, because its last gap then holds the converter's own reference glass as t/n.

**MTF notes.** `mtfDataLimitations.ts` subtracts the simulation's own focus shift before it blames an image plane on
the lens data.

**Resolution.** A selection is a token of mount, profile and image plane (`src/utils/state/sensorStackToken.ts`); `null`
is the source.

- Mount: the reader's, else `sensorStack.defaultMount`, else the only one. A lens for several mounts asks; the order of
  `catalog.lensMounts` never decides.
- Profile: the reader's, else the lens file's for that mount, else the lens file's own, else the source's assembly,
  else the mount's default for the image format. `null` in the file ends the search.
- Explicit camera choices include one-way adapters from Nikon F to Z, Canon EF to RF and Sony A to E. The token
  retains the lens mount, so a Nikon F lens can use `nikon-f.nikon-z-design-v1` without inheriting the Z default.
  Both glass menus sort by maker and name with model numbers in numeric order.
- A choice that cannot be honoured keeps the source on screen and stays selected, with its reason. No other camera is
  put in its place.

**Glass-only comparisons.** The explicit `glass.<profile-id>[.r]` token uses a registered optical profile with no
mount or camera default. `glass.auto` asks the reader to choose. This is the available comparison for a system
without a native profile, including a film source with verified `comparisonAir`. It makes no assertion about adapting
the lens or the size of the sensor. The normal clearance and geometry checks still apply. An unknown mount or stale
profile never redirects to this mode. In a simulation the original last gap travels in the descriptor so source
errata can still be checked against it while geometry checks use the substituted gap.

**Evidence.** A profile is `measured` (every layer thickness read on a camera), `patentEquivalent` (the plate that lens
patents for the mount design for) or `estimated` (at least one thickness assumed); the interface shows which. Defaults
exist only where the evidence for a mount agrees. Thicknesses are never chosen by comparing a curve with a published
chart. [Adding a Sensor-Stack Profile](../adding_a_sensor_stack_profile.md) has the rules. `npm run audit:sensor-stack`
reports both plates and lenses (`--census`). Use `--census --lenses --csv` for one row per lens, including hidden designs. The impact audit accepts `--stack=glass.nikon-z-design-v1` for an explicit comparison.

### Teleconverter Composition

A detachable rear teleconverter is authored as `TeleconverterDataV2Input` (`src/types/lensDataV2.ts`).
`attachTeleconverter(host, tc)` in `src/optics/prescription/teleconverter.ts` accepts authored V2 or canonical inputs,
ingests authored inputs and composes canonical surfaces, media, elements, gaps and metadata in `composeTeleconverter.ts`.
It returns a `CanonicalLens` associated with the pair's provenance and composition descriptor for `buildLens()`. Nothing
downstream is converter-aware: the exact tracer, prepared states and every analysis see one sequential lens whose stop
is the host's. Built-in converters stay on `opticalConfiguration`.

- **Fit and spacing** live in `src/optics/prescription/teleconverterCompatibility.ts`, which has no runtime imports so
  the build script can load it under plain Node. `teleconverterCompatibility()` returns the composed spacing or the
  first failing rule; field semantics are in `src/lens-data/TELECONVERTER_DATA_SPEC.md`.
- **Spacing is air-equivalent.** The converter is placed by its virtual object (`masterImageDistanceMm` behind its
  first vertex), so the junction gap is the host's air back focus minus that distance and replaces the host's last gap
  in `surfaces[].d`, `gaps[].values` and `aberrationControl.gaps`. The converter's own plates only convert
  its authored last gap.
- **Host plates split around the converter.** A plate whose rear face is at least `masterImageDistanceMm` from the
  image is lens-side and stays ahead; the rest are camera-side and stay behind. Drop-in filters are authored as drawn
  elements, so the split only matters for a file that lists some other plate far ahead of the sensor. With plates ahead
  the host's last gap is untouched and the last plate ahead trails into the converter. `expandCanonicalRearPlates()`
  reads the descriptor's `platesAhead` and emits those plates before the converter's first surface, so expansion stays the only
  place plates become surfaces, including when the worker compiles the transported canonical pair.
- **The stop is preserved through the canonical design f-number.** `buildLens()` derives the physical stop from `aperture.nominalFNumber` or
  `zoom.stations[].nominalFNumber` and whole-system EFL, so the composer rescales the number at each zoom station by the exact paraxial ratio
  EFL(composed) / EFL(host). The entrance pupil is then unchanged and the real trace to the stop, which only touches
  surfaces ahead of it, lands on the same radius. A zoom host's scalar f-number moves to `zoom.stations[].nominalFNumber`. The
  ratio is measured the way `buildLens()` measures EFL: on the plate-expanded prescription, with the first station
  taken from the surfaces as authored rather than the resolved `gaps[].values`.
- **Metadata `buildLens()` and the controls trust is rescaled** by the same ratio: `catalog.focalLengthMm.design` (the build
  throws when it disagrees with the Gaussian EFL), `zoom.stations[].focalLengthMm`, `aperture.fStops`,
  `aperture.maxFNumber`. `catalog.imageCircleMm` is the
  analysis image-circle diameter, so it grows only up to the format diagonal.
- **Image-referenced object distances grow by the converter's extension**, because only the image plane moves:
  `focus.closeFocusM`, `zoom.stations[].closeFocusM`, and `focus.conjugates` entries with
  `distanceReference: "image-plane"`. Entries measured
  from the first surface are unchanged. A `sourceMagnification` rides through as the bare host's print, so the
  station button still says the distance is solved; the conjugate audit skips its magnification check on a
  composed lens.
- **Station provenance rides through unchanged:** composition keeps the host's station counts, so `publishedStations`
  indices stay valid and `publishedStationAvailability()` reports the pairing as `composed`.
- **Identity:** converter surface labels take the reserved `TC` prefix, element ids continue after the host's, and the
  composed data carries an `attachedTeleconverter` descriptor. `validateLensData()` accepts the prefix only with the
  descriptor and requires the prefixed surfaces to be exactly the trailing block; `LensDataV2Input` omits the descriptor
  so catalog files cannot author it. A converter group annotation is added only when the host authors `groups`,
  because authored groups replace the group-movement overlay's element-span fallback.
- **Validation:** `validateTeleconverterData()` merges the converter behind a powerless reference host and reuses
  `validateLensData()` under default thresholds, then checks the converter's own paraxial conjugate and magnification.

Not composable: folded or mirror hosts, fisheye projections, and perspective-control hosts (the movement model poses
the whole prescription while a converter is camera-fixed).

## optics.ts

`src/optics/optics.ts` is the stable barrel for commonly consumed pure optics helpers. Continue importing from this
stable path in app code unless working inside the engine itself. Import from deeper `src/optics/**` engine modules only
for engine-native work or focused tests that need prepared-state APIs.

It exports runtime layout/station adapters, physical iris controls, exact ray adapters and first-order exposure
readouts. Drawing sag and trimming come from `diagramGeometry.ts`; positional surface math from `geometry.ts`;
field, pupil and chief-ray adapters from `fieldGeometry.ts`. The import table in
[Public Functions](public-functions.md) is the entrypoint inventory.

### Chief-Ray Solving

`solveChiefRay()` returns a typed `ChiefRaySolveResult` (`converged` / `paraxial-fallback` / `bracket-failed` /
`out-of-domain`, iteration count, and `launchSurface: "object-plane" | "bounding-sphere"`), memoized in a `WeakMap`
owned by `PreparedGeometry`, with an LRU of at most 512 solves per geometry keyed on
field angle, launch surface and channel. Controls are already fixed by the geometry identity. The solver dispatches on
`launchSurfaceForFieldDeg(fieldDeg, projection)`: **fisheye projections always route through
`solveChiefRayBoundingSphere`** regardless of angle, so every fisheye solve in the catalog exercises the bounding-sphere
code. Rectilinear projections keep cap-based dispatch: object-plane below `MAX_FIELD_LAUNCH_DEG` (89°), bounding-sphere
at/above. The bounding-sphere solve varies the EP-crossing height `yEP` and traces directly via
the prepared geometry traversal; both paths return `yLaunch` projected to z=0 for semantic consistency. Callers that only
need a scalar launch height should read `solve.yLaunch`; new analysis code should still inspect `solve.status` and
`solve.vectorLaunch` instead of assuming every field has a finite slope.

Bracket selection follows the launch domain: the object-plane solve first tries the interval around the
paraxial seed; if it fails, it uses the expanding 96-sample scans. The bounding-sphere path starts with those scans.
Scans retain the first adjacent sign change, in-scan convergence, and nearest valid sample on bracket failure.
A scan restarts its sign comparison after a null sample, so a root between a clear sample and a clipped neighbour has
no bracket, and the wider retries only resample a coarser subset of the same grid. When all four bounding-sphere scans
fail, the solve revisits each recorded clear/clipped pair in scan order and halves toward the clipped side (at most 8
steps per pair, 128 traces in all), never joining samples across a clipped point. The first sign change or
in-tolerance midpoint becomes the bracket, and its refined launch must retrace to a finite stop height inside the
field's tolerance; otherwise the solve returns `bracket-failed` with the nearest valid sample. Successful scans keep
their traces and root. The object-plane stop trace does not check semi-diameters, so its scans have no clipped gaps
to recover. Within the chosen bracket, a shared refinement takes the first midpoint and keeps its half, then uses
Illinois regula falsi with a midpoint safeguard for an interpolation outside the open bracket. Acceptance remains
`|stop height| < 1e-7 mm` or bracket width `< 1e-9 mm`, with a 30-iteration cap. A null first midpoint returns
`paraxial-fallback`; a later null replays bisection from the original bracket and returns its result. Iterations
count the returned refinement (the replay on fallback), excluding bracket scans and discarded secant work. The
neighbour-seeded field-walk solver keeps its existing refinement.

The prepared implementation is split into `field/geometry.ts` (raw field, pupil and conjugate geometry),
`field/chiefRaySolve.ts` (object-plane and bounding-sphere solves), and `field/imageHeight.ts` (traced image heights,
inversion and the analysis field walk). Exact stop/image trace helpers live below the solves in `field/geometry.ts`,
keeping those dependencies acyclic. `state/fieldAdapters.ts` preserves the positional RuntimeLens APIs at the UI
boundary; the field core consumes `PreparedGeometry` and request options. `PreparedOpticalState` remains a type alias for prepared geometry. Bounding-sphere launch bounds retain baseline prescription thicknesses,
and image-height requests retain caller-supplied vertex positions; neither changes the solver's arithmetic.

A cache miss of `solveChiefRay()` counts its outcome through `reportChiefRayFallback()` in `diagnostics/chiefRay.ts`;
`computeChiefRaySolve`, `solveChiefRayFromSeed` and direct `solveChiefRayBoundingSphere` calls are not counted.
`src/optics/fieldGeometry.ts` exposes `getChiefRayDiagnostics()` / `resetChiefRayDiagnostics()` for audit scripts
and tests. Snapshots are defensive `Map<CompiledLens, ChiefRayDiagnostics>` copies: equal catalog keys do not merge
separate compiled prescriptions. The diagnostic store retains at most 2,048 recently used compiled identities;
reset clears counters without clearing chief solves.

`math/rootSolve.ts` supplies the scalar solves for perspective chief aiming, meridional sensor targeting,
finite-conjugate MTF aiming and MTF field-height inversion. It scans each expanding interval's sample grid outward
from the seed, checking adjacent grid entries; null, undefined and non-finite grid samples split the scan.
A finite off-grid seed joins that ordered grid; an unavailable off-grid seed leaves the straddling pair intact.
Once bracketed, Brent's method combines secant and inverse quadratic interpolation with safeguarded bisection
(Brent, _Algorithms for Minimization without Derivatives_, 1973, ch. 4). A refinement sample that is unavailable
returns `evaluation-failed`. Convergence still accepts either the caller's residual tolerance or the bracket-width
tolerance; diagnostics retain the original bracket and count callback evaluations. Multiple roots can select a
different bracket because scanning starts near the seed.

### Obstructed Stops

A central obstruction (`stopInnerBlockedSemiDiameter()` > 0) blocks the stop-centre chief ray at every field.
`solveChiefRay` still solves that launch, and pupil fans stay centred on it, but nothing traces it to the image as a
reference. `annularStopZone()` (`trace/stopObstruction.ts`; `annularStopZoneForState` for prepared geometry) gives the
open annulus of the wide-open stop and its reference height, the area-weighted mean radius
`(2/3)(r_s³ − r_b³)/(r_s² − r_b²)`. It is null when the centre is clear or the blocked radius covers the whole stop,
and an ordinary sequential lens returns before any surface scan.

Two rays through the stop at ± that height replace the chief ray:

- **Field limit.** `solveFieldGeometry` aims the pair from the near-axis stop basis (`−epRatio·u ± ρ / yRatio`) and
  counts a field as reached while either ray follows the designed path to the image. On generalized paths the basis
  comes from exact stop crossings. If there is no declared `maxTraceFieldDeg`, the search starts at one degree, grows
  by 1.25× while the test passes, then bisects. Sequential annular paths seed that search from the paraxial field estimate.
- **Designed path.** An unclipped trace is not enough: a ray can pass through the primary's perforation, or take an
  extra bounce, and still land on the image plane. A ray counts only when it reaches the image by the prescription's
  sequence of *physical encounters* (`trace/designPath.ts`): face, interaction, incident side, entered index and
  diffractive phase. Coincident radial zones of one face are one encounter, so a return through either zone of a split
  face is the same path. `foldedDesignPathForState` (`field/geometry.ts`) resolves the sequence once per prepared
  state and spectrum: the authored `surfaceOrder` where one is given (the first on-axis ray that completes it), else
  the on-axis sequence that carries the most pupil area through the wide-open stop (512 midpoint bands per side,
  with transitions refined when the margin is close). The active aperture never redefines it. A lens whose stray
  light outweighs its imaging path on axis needs an authored order; the scan is meridional, so a tilted system whose
  two sides disagree has no design path without one.
- **Ray classes.** `DesignPath.classify` gives every generalized ray one class: `transmitted`, `obstructed` (a block
  surface, a mirror's blocking back, or a central hole it should have reflected at), `stray-path`, `vignetted` (an
  outer rim or TIR) or `failed`. The encounter prefix is checked before the termination status, so a ray that
  leaves the sequence is a known off-path loss even if it later fails. Sequential lenses never build a design path.
- **Field reference.** `annularFieldReference` (`field/annularFieldReference.ts`) returns the pair, its mean landing,
  `whole` / `partial`, the unit bisector, and `landAt(shiftMm)`, which re-lands each ray on the shifted sensor and
  averages again (the bisector is not the derivative of the mean landing). It takes a channel or an explicit
  wavelength and index resolver, and the active stop radius; a reference ray off the design path makes the reference
  unavailable for that ray. Analyses using the pair as their field datum require both landings. The image-height
  and exit-pupil helpers below are callers.
- **Landing.** A generalized trace ends on the image surface, so `foldedImageLanding` (`trace/foldedImageLanding.ts`)
  reads that point and, for a shifted sensor, re-lands the final leg from the last physical hit in three dimensions.
  A positive sensor translation follows the image-plane normal, which shortens the final leg of a beam returning
  toward −z. Reported longitudinal aberrations and pupil shifts on folded paths are signed along the final leg's
  direction of travel.
- **Bundles.** `traceOffAxisBundleFromSamples` and `traceOffAxisChiefRay` stand the whole reference in for a blocked
  chief (`chiefRay.reference: "annulus-pair"`), land every folded sample through the helper above, and count
  `obstructedSampleCount` and `straySampleCount` apart from `clippedSampleCount` on generalized paths. Bokeh and
  spherical blur re-land through `offAxisSensorIntercept`.
- **Solve.** `solveAnnularReferenceRays` (`field/annularReference.ts`) finds each launch through the exact stop trace
  with `solveStopCrossingLaunch`, the bracket scan and refinement the object-plane chief ray uses, at a fixed
  1e-7 mm stop tolerance. It returns null for a clear stop and for bounding-sphere fields.
- **Image height.** `chiefRayImageHeightAccurate` returns `annularReferenceImageHeight`: the mean image height of the
  rays that reach the image, flagged `partial` when one is lost. It differs from the blocked chief ray's by the
  tangential coma at the reference height. `computeAnalysisFieldGeometry` therefore caps a reflex lens's field at its
  format corner; when the solved rays clip a little before the paraxially aimed limit, the cap is still taken from the
  height table inside it.
- **Exit pupil.** The pupil profiles back-project the line through the pair's meeting point that bisects their
  directions, and take the baseline the same way at 1 % of the half-field. Averaging heights and slopes instead
  misplaces the pupil by the square of the pair's convergence angle. The diagram's obstructed-stop marker uses
  `annularExitPupilAtState` to get the position and radius from that reference at the current state.

## Surface Geometry

`src/optics/geometry/surfaceProfile.ts` is the one implementation of surface sag, slope, and profiles. Both exact
tracers, validation, the `diagram/runtimeSurface.ts` display helpers (`renderSag()`, `sagSlope()`), the diagram outlines, the
aspheric-comparison helpers, and the audit scripts read a surface's sag and slope from it, so a drawn surface is the
traced surface. Engine modules import that file directly; code outside `src/optics/` imports the
`src/optics/geometry.ts` barrel, which re-exports the positional functions and the flat-radius and rim-slope constants
and is their only outside door.

- **Profiles.** `createSurfaceProfile()` gives each prepared surface a `SurfaceProfile` of kind `flat`, `spherical`,
  `aspheric`, or `tilted-plane`. A tilted interaction normal wins over the radius, and any surface with coefficients
  is `aspheric`, including one with a flat base or all-zero terms. A profile carries `sag`, `slope`, a fused
  `evaluate(radius)` that returns both, `normalAt`, `pointAt`, `finiteRadiusLimit()` (the conic domain radius), and,
  on aspheres only, `maxAbsSlope` (the absolute-term slope bound). It also exposes its base conic as data
  (`curvature`, `conic`, `hasPolynomial`, `planeNormal`), from which the intersection kernel takes closed-form roots
  and the seed of a polynomial-asphere solve ([Exact Surface Trace](#exact-surface-trace)). A tilted plane's `sag`
  and `evaluate` read their argument as signed y, not as a radius.
- **Positional functions.** `sag(h, R)`, `conicPolySag(h, R, asph)`, and `sagSlopeRaw(h, R, asph)` serve callers that
  hold a radius and coefficients instead of a prepared surface: validation, layout, the
  aspheric-comparison helpers, and scripts.
- **One arithmetic.** The module header fixes the association. The conic term and the even and odd polynomial sums are
  separate addends, and each sum is one Horner chain in h² from the highest nonzero coefficient, with slots taken from
  `ASPHERIC_POLYNOMIAL_TERMS` by power. `evaluate(r)` equals `sag(r)` and `slope(r)` bit for bit, and a positional
  function equals the profile method of the same surface.
- **Clamp.** Only the conic square-root argument is clamped, so sag and slope stay finite beyond the conic domain;
  rejecting that region is the intersection kernel's job ([Exact Surface Trace](#exact-surface-trace)). `sag(h, R)`
  clamps the argument to 0 and the conic path clamps it to `1e-12`. The two differ wherever the argument is not
  positive: at `|R|` and beyond it.
- **Coefficients.** A frozen coefficient object is compiled once, and one aspheric profile is cached for it: that of
  the base radius it was last built with. A mutable one is re-read on every call. A spread copy of a profile keeps the
  data fields it was copied with, so over mutable coefficients they can disagree with its evaluators.
- **Not in the module yet.** Sag and slope have no other implementation, but four derived formulas do:
  - the conic limit `|R| / sqrt(1 + K)` in `prescription/validate/geometry.ts` and `diagram/renderDiagnostics.ts`, beside
    `finiteRadiusLimit()`;
  - the "beyond the sphere extent" test `r² > R²` in `trace/sequentialTrace.ts`, which can be reached by
    an asphere whose conic domain is wider than `|R|`, but not by a sphere hit;
  - the base conic as a quadric, with its conic root `w = 1 − κcz`, its domain radius and the turning rate of its
    normal, in `geometry/intersectConic.ts`. The kernel's closed-form roots are built on the profile's `curvature`
    and `conic` and checked against `evaluate` ([Exact Surface Trace](#exact-surface-trace));
  - a second set of closed-form sphere roots, and the sampled slope bound, in `trace/rayClassification.ts`,
    which proves misses for the MTF sampler and does not call the kernel's.

## Prepared Geometry

`state/layout.ts` owns controlled-gap composition, state-surface copies and sequential z accumulation. Construction
(including baseline and folded geometry), folded validation and preparation use the same vertex builder; runtime
layout adapters retain their existing raw-control or prepared-control entry contracts. Prepared thickness validation
remains in `preparedGeometry.ts`; both layout paths read the compiled `hasExplicitImagePlane` decision for folded
systems.

`state/stationTables.ts` owns focus keyframe, zoom-row and aberration interpolation, plus the runtime derived-table,
focus endpoint and physical-iris readers. `farFocusAtZoom(zoomT, lens)` is beside `closeFocusAtZoom`.
`compileControls.ts` only compiles labels/ranges and reads authored defaults.
The scalar station segment is shared by the runtime adapters, first-order, projection, perspective and group-movement readers.
Layout tables and gap resolvers can extrapolate;
prepared controls validate before interpolation; runtime adapters and distance/iris readers clamp with a non-finite fallback to
wide. Derived tables interpolate the preceding interval at zoom 1; projection tables evaluate the final node. These
expressions can differ in their last bits, so the endpoint policy is explicit. Exit-pupil layout readers retain their
whole-table non-finite guard; first-order exposure readers retain their local interpolation instead.

`first-order/focusBreathing.ts` and `first-order/fNumber.ts` each expose one prepared-state adapter for paraxial
EFL and exposure-correction math, retaining existing control and fallback contracts.
`isInfinityFocus(lens, focusT)` in `state/focusDistance.ts` applies
`focusT < FOCUS_INFINITY_CUTOFF` (0.003) only when the runtime lens has no `focusRange`. It gates distance labels
and remapping, EFL (including perspective field scale), f-number and magnification summaries, pupil-aberration
baselines. MTF support and field launch use exact row 0 for infinity-capable lenses. Gap interpolation on traveling
lenses uses the actual focus coordinate.

For infinity-capable lenses, `conjugateK` is zero below the cutoff and uses the real-ray sensitivity difference
`kt - k0` elsewhere. The `kt` reference ray sits at 0.1 of `axialFanSemiDiameter` at the state's paraxial vergence
relative to infinity, so it stays inside the lens where the entrance pupil recedes toward infinity. The `k0` ray
sits at 0.1 of the infinity entrance pupil, so matching spacings give `kt - k0 = 0` exactly. For finite-only
lenses, `paraxialObjectVergence` reuses
`paraxialInFocusVergence` to give the absolute solved vergence at every state, including row 0. The diagram fans
use that absolute vergence.

Focus labels (`formatDist` and `focusLabelDistanceM` in `first-order/format.ts`, which feed the focus readout, breathing,
and uncertified patent-station buttons) report `modeledFocusDistanceAt` (`state/fieldAdapters.ts`).
Each label solves the state at its own focus position: `paraxialInFocusVergence` plus the total track, as an
object-to-image distance. The gaps move linearly between authored rows and that distance does not, so a label
interpolated between rows reads too far (EF 100mm f/2.8 Macro at half travel: 61 cm for a state in focus at 49.5 cm).

Two corrections apply. `STATION_FOCUS` holds each station's residual, and which rows have a distance, per
`CompiledLens`:

- **Infinity residual.** Row 0 of an infinity-capable lens reads infinity, but its printed image plane leaves a small
  vergence there. A few micrometres of defocus move a far in-focus distance by tens of metres, so the raw state would
  jump at the infinity cutoff. The residual is subtracted in full at row 0 and fades linearly to zero at the first near
  row, so every authored row keeps its own distance.
- **Zoom stations.** The label solves the two bracketing stations at the current focus position and interpolates their
  inverse distances. Between stations the interpolated gaps leave the image out of focus even at infinity (median worst
  case 0.7 m⁻¹ across the catalog's zooms), and that is not a focus distance. A station authored without focus travel
  gives `focusDistanceAt` instead, so the label blends between the two rules rather than jumping at the solved station.

At an authored station the label's vergence therefore differs from the traced state's by at most the infinity row's own
residual. Between 20 % and 80 % of travel, the distance agrees within 1 % on 683 of 819 lenses (December 2026); the
rest carry a larger printed residual, or a station authored without focus travel. Between stations no such bound holds.
Object-to-image distance has its minimum around 1:1, and on two lenses (Laowa 58mm 2X, Kodak Enlarging Ektar 100mm) the
travel passes it and the label turns back up.

Finite-only lenses have no residual and solve every position, including the far or fixed row. On an infinity-capable lens
a row whose spacings equal its infinity row has no solved distance, and a station's distance next to such a row falls
back to `focusDistanceAt`. So do folded paths, runtimes the canonical compiler did not build, and finite-only rows
without a real solved object. Summary uses `focusLabelDistanceM` for both focus domains.

`first-order/focusRemap.ts` inverts the label. `focusAtLabelDistance` finds the focus position that reads a distance,
staying on the far side of a 1:1 turn, and `focusLabelEnds` gives the distances at both ends. `remapFocusAcrossZoom` uses
them to keep the labelled distance when the zoom changes, and `computeFocusPair` to focus both comparison panes on the
shared distance. The slider convention in [Focus](../../src/lens-data/LENS_DATA_SPEC.md#focus-focus) remains in
`focusDistanceAt`, its inverse `focusAtDistance`, and `PublishedFocusStation.distanceM`.
`marketedCloseFocusNote` names `catalog.closeFocusM.marketing` beside the label. Certified station buttons
(`PublishedFocusStation.certifiedDistanceM`) show the source's object-to-image distance or the one solved from its
printed magnification.

`DiagramControls.tsx` labels the start of a finite range with the far distance. A fixed lens shows the distance
under “Fixed focus” with the slider disabled. The URL `focus` parameter keeps its existing normalized coordinate and
default of 0. Fixed lenses normalize to 0 after lens resolution. The builder edits the authored range and uses
far and fixed captions in `OpticalTrain.tsx`.

`state/preparedGeometry.ts` owns `prepareState()` and the only prepared-control LRU. It retains prepared states for
the two most recently used compiled lenses (`PREPARED_LENS_CACHE_LIMIT = 2`), so a comparison keeps a full slider
history for both lenses, and at most 96 immutable states per `CompiledLens` (`PREPARED_STATE_CACHE_LIMIT`).
Preparing a third lens drops the least recently used lens and all its states. Runtime adapters, fields, first-order
calculations, pupil and chromatic analyses, and diagrams share it. Focus and zoom retain their [0, 1] clamps;
aberration retains [0, 1] or [-1, 1] for a centered control. All three normalize signed zero and compare numbers
exactly, without formatted keys. A same-key prescription with a different compiled identity has an independent cache.
Within a lens, hits move to most recent and misses evict the least recent state. `prepareStateUncached()` uses the
same builder without touching the cache.
The state's string `cacheKey` is diagnostic, using unrounded control values; it does not select prepared geometry or requests.

`stateWithZ()` is the shared coordinate override. Camera traces translate a refractive image plane and recompute
its final gap and track; diagram callers select `"preserve"` to keep image-plane metadata and the final gap unchanged.
Folded systems always keep their authored plane and track. Both modes rebuild trace geometry with the supplied
vertices and adjacent gaps, and reuse overrides by base-state identity, immutable caller-array identity and mode.
The per-state weak array store retains at most those two modes per live array.

## Exact Surface Trace

Replacement intersection paths are compared with the iterative path at reference tolerances of `1e-9` mm per
unclipped hit and `1e-10` per unit-normal component. `MAX_ROOT_MOVE` and `MAX_NORMAL_MOVE` use half these tolerances
to leave margin for rounding; residual acceptance remains a separate requirement.

Exact tracing is the only trace path. `traceRay()`, `traceRayChromatic()`, `traceSkewRay()`,
`traceSkewRayChromatic()`, and the chief-relative skew wrappers take their full positional parameters and
have no mode/options surface — every call resolves to an exact trace. Keep the single trace path; do not
introduce a `RayTraceOptions` parameter or a `traceMode` flag.

The prepared-state engine in `src/optics/trace/` implements that path, with sequential and generalized traversal
sharing the refract-or-fail step in `trace/interactions.ts`:

- **Production adapters and construction** — the `optics.ts` exports
  `traceRay()`, `traceRayChromatic()`, `traceSkewRay()`, `traceSkewRayChromatic()`, and their `*Vector` forms are the
  adapters in `src/optics/trace/rayAdapters.ts`, so diagram rays, the bounding-sphere vector-launch branches of the
  off-axis and chromatic analyses, and everything else that calls those exports run here. The chief-relative
  scalar wrappers in `trace/chiefRelative.ts` use the same adapters: scalar off-axis bundles, field-curvature
  parabasal rays, and scalar chromatic fans run here, including the coma, spherical blur-character,
  bokeh, and chromatic field analyses that consume them. `first-order/lensConstants.ts` also builds `TraceGeometry` directly
  from compiler-owned profiles for stop sizing, EP/XP basis rays, half-field bisections, zoom stations
  and folded pupils. Construction requires no partial runtime lens or prepared state. Baseline and station geometry
  views replace thicknesses and apertures while sharing the profiles, and are rebuilt after stop sizing
  to retain the derived aperture in subsequent traces; paraxial estimates and fallbacks use `math/paraxial.ts`.
  State pupil baselines in `pupilAberration.ts` reuse prepared geometry away from infinity focus or with
  `aberrationT ≠ 0`, retaining first-vertex slope launches and the inferred lead (including tilted first surfaces).
  Folded stop probes use `traceGeometryToStop`; full basis rays retain generalized image-plane endpoint semantics.
  `validateFoldedImagePlaneReachability()` compiles authored surfaces directly into geometry before a runtime lens
  exists, preserving the five conservative zero-lead axial probes, aperture checks and explicit-plane requirement.
  It still skips auto paths and repeated surface orders; malformed probe-surface compilation returns validation
  errors alongside the schema errors rather than throwing.
- **Analysis sampling** — `analysis/sampling.ts` owns the identical pupil/field laws: `uniformFieldFraction`
  (`index / (count - 1)`), `evenlySpacedSigned` (`-1 + (2 * index) / (count - 1)`), the fixed-sensor vertical
  adapter, orthogonal fans, population-defined circular rings and their weighted u/v adapter. It also owns the
  shared marginal-search and quarter-field sequences. Distortion, vignetting, EP/XP profiles and the field-curvature
  curve reuse these laws without changing their count policy, loop bounds, ordering or weighting. Keeping the
  unsigned law indexed preserves the existing fractional-count difference between loops and `Array.from`.
  `analysisQuality.ts` selects counts/fractions; `perspectiveAnalysisSampling.ts` retains signed plan normalization
  (finite odd counts of at least three, mirrored magnitudes, required center/bounds). Orthogonal fans instead allow
  a singleton chief ray; raw signed spacing retains even counts and its singleton NaN. Bokeh/coma perspective
  adapters share circular point generation while retaining their different default ring populations.
  Deliberately different samplers remain beside their consumers, with comments naming the distinction:
  `raySampling.ts` preserves authored display extents/parity, step-first rounding, zero snapping and obstruction
  fallback; perspective `analysis/shared.ts` uses equal-population radial strata with no central point and different
  radius arithmetic; focus crosses append a perpendicular arm with unit weights; chromatic normalizers retain
  their family-specific clipping, ordering, duplicates and zero rules; SA profiles keep their rim-dense zones.
  Perspective field requests retain explicit scene/sensor coordinates and failures in caller order. Distortion
  curves space image-height targets rather than angles. These policies do not replace the independent MTF lattice
  in `analysis/mtf/`.
- **Analysis helpers** — the skew image-plane intercept lives in `trace/rayAdapters.ts`. Public callers use the
  `optics.ts` barrel. Paraxial references use `math/paraxial.ts` over current state surfaces and apply the final
  image gap explicitly.

Each `PreparedOpticalState` owns a frozen `TraceGeometry` view (`trace/types.ts`), built by `trace/geometry.ts`.
It shares the state's surface, z and image-plane references and the lens's path metadata, with the stop index and
indexed `surface.nd` values; chromatic indices and physical stop-radius overrides remain request options. Sequential
and generalized traversal, path planning, aperture checks and trace diagnostics consume this view without a lens
reference. The factory classifies geometry once and stores full and partial traversal entries: full rays use the
selected sequential or generalized tracer, while a defined `stopAt` selects sequential partial traversal per request.
The active perspective guard reads the cached traversal kind; the geometry-level stop helper requests generalized
traversal explicitly and serves prepared-state, state-pupil and folded build-time stop probes. Prepared-state cache
hits reuse the view, and coordinate overrides rebuild it from the exact new records without changing cache keys or
ownership.

`TraceOptions.capture` selects `terminal`, `hits`, or `diagnostics` (the default) before traversal through
`trace/capture.ts`. The terminal recorder is shared and stateless: it allocates no hit history, direction snapshots,
clip events, auto-candidate diagnostics or final diagnostics. Hit capture records the same encounters without diagnostic
storage; full capture retains UI diagnostic outputs. Requested heights and sequential OPL are independent of
capture. Status, failure reason, terminal surface/point/direction, medium and image-plane state remain available in all
three modes. MTF's clear-cap miss proof uses that terminal state and prepared geometry: an unproved intersection failure
stays numerical/unresolved rather than becoming physical vignetting.

Scalar construction, chief-ray and pupil-basis projections and MTF aiming/footprint classification request terminal
capture. Skew adapters choose terminal capture for nonabsorbing lenses and hit capture when Beer-Lambert weighting
needs intermediate distances; their public intercept/transmission result is unchanged. Meridional diagram and perspective
adapters, folded stop occurrence searches, folded pupil hit consumers keep full capture.
The options cache keys include capture, so alternating diagram and analysis requests cannot reuse a reduced policy.

Trace memoization has explicit weak owners and bounded per-owner storage. `trace/rayAdapters.ts` retains at most
256 options records per `PreparedOpticalState` (`TRACE_OPTIONS_CACHE_LIMIT`), keyed by exact stop radius, ghost flag,
channel, normalization and capture policy; the last-hit shortcut avoids constructing a key for repeated rays.
`analysis/mtf/mtfTracing.ts` retains at most 64 index tables per `PreparedGeometry`
(`MTF_INDEX_TABLE_CACHE_LIMIT`), keyed by exact wavelength. `perspective/analysis/vignetting.ts` retains at most
64 zero-movement center references per state (`MAX_REFERENCE_CACHE_ENTRIES_PER_STATE`), keyed by zero context,
aperture, pupil quadrature, spectral channel and chief sampling options. These maps evict the oldest insertion;
eviction only recomputes pure results and does not invalidate records already held by a request.
`trace/rayClassification.ts` instead holds one reusable bounds record per `CompiledStateSurface`, with the
last evaluated aperture; changing aperture recomputes the same sampled bounds into that record without allocating
another map or bounds record. The cache registry in `opticsArchitecture.test.ts` checks owners and named limits.

`prepareRayTrace` binds runtime controls, optional supplied vertices, channel, aperture and vector launch bound once
per request. Its scalar/vector ray and skew methods reuse options and the geometry's full traversal directly;
`prepareRayTraceForState` accepts an existing prepared state. Analysis bundles, SA/profile and best-focus fans,
chromatic marginal searches, pupil/vignetting sweeps, distortion grids and folded display searches use these bound
forms. Public per-call adapters keep their signatures. Scalar skew retains the base state's vertices, while vector
skew and meridional rays honor supplied vertices. A request is an immutable-control snapshot for its fan; create a
new one when controls or launch bounds change. The engine-native `prepareEngineTrace` binds full/partial traversal
and shared options for MTF and chief-ray search loops; `traceEngineRay` keeps that selection for standalone calls with optional `stopAt`.

Chief-relative scalar launches retain their first-vertex pupil offsets and delegate preparation and tracing to
`trace/rayAdapters.ts`. The first search starts at the later of the origin and `z0 - |sag(sd)| - 1`.
Negative leads are used verbatim and can start beyond the first surface and miss it. Controls follow production
preparation: focus/zoom and aberration controls are clamped to their supported ranges, and non-finite controls throw `OpticsPreparationError` with code `invalid-control`. Runtime
lenses must remain immutable for the adapter's identity-based preparation cache.

In the prepared-state engine, surface-intersection misses are terminal in both the sequential and generalized paths,
including ghost-mode diagram traces: the result preserves already solved hits for display and diagnostics, but does not
fabricate fallback surface points after a miss. Aperture/semi-diameter clips remain distinct from misses; ghost mode
can retain real clipped hit points, and the diagram display layer renders only the first clipped span so zoomed SVG
bounds stay finite. The sequential search for a ray's first-surface hit starts `|sag(sd)| + 1` mm ahead of the
first vertex (`sequentialSurfaceMinT()`, the chief-ray solver's launch plane), not at a far-upstream origin such as
the diagram lead: aspheric polynomials diverge outside their clear aperture, and a steep wide-field ray would
otherwise land on that extension. For the same reason `geometry/intersect.ts` evaluates a conic only inside its domain
radius (`finiteRadiusLimit()`): samples past it count as no surface rather than as the clamped sag, and when a scan
step crosses the domain edge the edge is bisected and sampled, so a root just inside it still brackets. The closed
form described below applies the same rule through the sign of the conic root.

The sequential trace meets the next surface of the sequence along the ray's line in either direction
(`intersectSequentialSurface()` in `trace/pathPlanner.ts`), as OpticStudio and CODE V trace a negative thickness and as
the Ray-Trace Comparator's contract defines a sequential trace. A stop plane set inside the sag of the surface before
it, or two neighbouring surfaces that cross inside their clear apertures, lie behind the ray's last hit. The search
runs forward from that hit as before; only where it finds no root (`noBracket`) is the line behind the hit searched,
back to 1 mm in front of the surface's rim-sag plane (`sequentialSurfaceBackT()`). The hit is on the surface's own sag
branch; where the line crosses it twice behind the hit, as across a concave face, the crossing nearer the vertex plane
is the hit, as OpticStudio takes a surface's root from its vertex plane (the second search starts
`BACKWARD_SECOND_CROSSING_GAP` = 1e-6 mm past the first crossing). Its `t`, `segmentLength` and `opticalPathLength` are
negative, so the sequential OPL (`recordOpticalPath`) and bulk absorption charge the step with its sign. A search
behind that fails for a reason other than `noBracket` reports that reason. A forward hit, and any forward failure other
than `noBracket`, is unchanged, so every ray that passed before passes bit for bit. An iterative solve whose probe
rays were lost this way (the chief-ray solve, stop sizing, image-height inversion) can take another path: inside a
lens's field it lands within its tolerance, and elsewhere on the root a lost probe hid. There is no step back to the
first surface (the launch lies in front of the lens), for a ray whose direction z is not above `1e-12` (it is blocked
at the next surface, as the contract also says), or on a folded path (`traversal.kind === "generalized"`, its
sequential partial traces included): the generalized tracer searches forward only, and the contract blocks a hit
behind the ray there. Where the trace may step back, `provesApertureMiss()` proves a miss over the whole line, so a crossing behind
the hit inside the cap is never counted as vignetting; MTF, vignetting and the aimed pupil launch all read it through
`traceRayClassification()`.

Aspheric hits are then restricted to the authored cap (`selectAsphericCapHit` in `geometry/intersect.ts`, with one
implementation and one caller, the kernel's iterative path, using the surface's `sd`): the first root inside the
radial cylinder `r <= sd`, in ray order, wins over any polynomial-continuation root outside it, while a ray with no
cap root keeps its exterior hit so aperture clipping still reports the first clip. The cap is the authored `sd`,
independent of the iris and inner holes, and a physical hit blocked by the iris is never skipped for a later clear
one. To avoid a second solve, a conservative slope certificate (`SurfaceProfile.maxAbsSlope`; `|dz| > maxAbsSlope *
|dxy|` makes the sag equation strictly monotone over the covered radii) reuses the established hit or proves a cap
miss from the cylinder endpoints; any uncertified case falls back to an ordered bracket scan of the cylinder interval.
In `geometry/intersect.ts` the cap does not depend on the unbounded solve succeeding: when that solve finds a bracket
and fails to converge on it, the cylinder interval is still scanned in ray order, and a root found there is returned.
With none found the failure stands.

In `geometry/intersect.ts` a polynomial asphere with a cap and default budgets first tries the conic-seeded route
described below, which returns a cap hit under a slope certificate of its own. That certificate covers every cap
point of the ray from the lower bound to one step of the bracket scan past the hit, so the hit it returns is the
same first cap root. Cap selection as described above is what runs when the route refuses, on every call that sets
a budget.

`traceEngineRay(state, ray, options)` accepts a vector-native launch against prepared geometry. The public
slope adapters normalize `[ux0, uy0, 1]` and apply the configured lead distance. Grazing or backward vector
launches use a finite `launchBoundT`, typically `2 × launchRadiusMm` for bounding-sphere launches.
`traceGeometryToStop(geometry, ray, stopIdx, options)` runs generalized traversal and selects the requested
unclipped stop occurrence, including a later occurrence on repeated folded paths.

`geometry/intersect.ts`, the shared intersection kernel, finds a root by profile kind:

- **Planes** (`flat`, `tilted-plane`) solve analytically.
- **Spheres and polynomial-free conics** are solved in closed form by `geometry/intersectConic.ts`. A conic is an
  `aspheric` profile whose `hasPolynomial` is false: the four kinds stay, and a sphere still gets no cap selection.
- **Polynomial aspheres with an authored cap** first try the conic-seeded route (`seedAsphereSolve`): a Newton
  iteration from the root of the base conic, whose point is returned only under a certificate that the iterative
  path returns the same root.
- **Every other curved solve** takes the iterative path, a bracket scan with safeguarded Newton refinement. So does a
  closed-form solve that falls back, a seeded solve that is refused, and any call that sets `maxIterations` or
  `bracketSamples`, which describe that path.

The closed form does not change the contract. It proposes a root, and the root is accepted as an iterative one is:

- **The quadratic.** In the vertex frame the base conic is `c(X² + Y² + κZ²) − 2Z = 0` with `κ = 1 + K`, the curvature
  form of Spencer and Murty's conic (*J. Opt. Soc. Am.* 52(6), 672, 1962), which has no `1/c` and so covers a flat
  base. The ray is first moved to the foot of the perpendicular from the vertex, which works for every direction and
  keeps the discriminant from losing digits with distance. The two roots are taken as `g/q` and `q/a` with
  `q = −(b + sign(b)·sqrt(b² − a·g))`, so neither cancels and a vanishing `a` leaves one root.
- **Which root.** The quadric also has the far half of an ellipsoid and the second sheet of a hyperboloid. The sign
  of the conic root `w = 1 − κcZ` separates them, and only roots with `w > 0` are roots of the sag. Among those the
  closed form returns the root the iterative path selects: the first inside the bounds in ray order, and on an
  aspheric profile the first inside the cap's cylinder interval, else the first.
- **Validation.** The profile is evaluated once, at the point that will be returned, and the residual is the
  iterative path's own, `z_ray − (vertexZ + sag)`. The root is accepted only at the raw target, so a closed-form hit
  always reports `effectiveTolerance` equal to the requested tolerance: the roundoff envelope is a stall rule, and
  one evaluation cannot stall. The normal comes from the slope of that same evaluation, bit for bit what
  `normalAt` builds. A closed-form hit therefore costs one profile evaluation, and a miss costs none.
- **Bounds.** The iterative path tests the residual at each bound before it looks between them and returns the bound
  when that passes. A root within rounding of a bound is therefore proposed at the bound, the lower one first, and
  validated there, so the residual reported is that of the point returned.
- **Fallback.** Wherever the answer rests on rounding, or on one of the iterative path's own rules for the points it
  tests, the closed form decides nothing and the iterative path runs with the caller's inputs and its full budget,
  taking no seed or bracket from the closed form. Near tangency uses the bracket split below; other reasons
  retain the sampled search. The reasons are:
  - `nearTangency`, where the ray grazes the surface:
    - the sign of the discriminant is inside its rounding;
    - the line misses the quadric by less than the scan could accept as a touch. That is twice the tolerance plus
      the rounding of the residual a sample evaluates, which far from the origin of coordinates is the larger part;
    - the root validates, but the point the iterative path would stop on can lie more than `5e-10` mm from it, half
      the hit reference tolerance, or have a normal more than `5e-11` from its normal, half the unit-normal reference tolerance. Two points that both meet the target lie up to twice the target plus the rounding of an
      evaluation, over `|f'|`, apart. At the coordinates of a lens that makes the first limit a floor of `4e-3` per
      mm on the residual slope `|f'|`. The second is a floor of `4e-2` mm times the rate at which the normal turns
      along the ray; it is the higher one where the surface is strongly curved, on a sphere once `|R|` is under
      10 mm.
  - `domainEdge`, where a root lies on a point the iterative path has a rule of its own for:
    - a root with `|w| <= 3e-2`, within 0.05% of the conic's domain radius, when any of the ray from that root out
      to the domain radius is inside the bounds. One evaluation cannot tell a root that reaches the target there
      from one that only stalls inside the envelope. An aspheric profile also floors its conic root at the domain
      radius, so the sag it evaluates there is off the quadric and the iterative path can accept, or bracket on, a
      point that is no root of the quadratic. For the same reason a line that misses the quadric, but passes that
      close to the edge of the domain, is not called a miss;
    - a root within rounding of the cap's rim;
    - the later of two roots, at the upper bound or on a sample of the scan, of the bounds or of the cap interval.
      The iterative path tests those points before it looks for a sign change, and returns such a root ahead of
      the earlier one: at the bound always, and on a sample when no sample separates the two;
    - a root moved onto a bound that lies outside the domain, which takes a slack as wide as the rim and so a ray
      launched from very far away.
  - `failedValidation`: the evaluated residual is above the raw target, or the coefficients or a conic root are not
    finite. A ray launched from far away usually ends here, and the iterative path then reports the envelope it
    stalls at.
- **The reason is on the kernel's result only.** `intersectSurfaceProfile` returns `closedFormFallback`: null when the
  closed form gave the hit or the miss, the reason after a fallback, and absent when the closed form was not tried.
  The tracers copy named members of a hit into their records and do not copy this one.
- **A miss rests on the profile's data.** A hit is accepted on the profile's own `evaluate`, so wrong data cannot
  produce one. A miss is decided from `curvature` and `conic` alone, so those have to describe the evaluators, as
  they do on a factory profile (see [Surface Geometry](#surface-geometry) for spread copies over mutable
  coefficients) everywhere but at the edge of the domain, where nothing is decided.

Closed-form and iterative root selection can differ at numerical boundaries:

- **Roots the scan does not resolve.** The closed form finds a chord, or a short span inside the conic's domain,
  that falls between two samples whose residuals share a sign
  ([#779](https://github.com/ronbuening/LensVisualizer/issues/779)). Below the slope floors, `nearTangency` now
  splits the bracket at the quadratic turning point instead of scanning. Polynomial aspheres still depend on the
  scan: the conic-seeded route
  certifies one scan step past its root, so it never returns a root the scan does not resolve.
- **The raw target where the iterative path stalls.** Where the rounding of the residual is close to the target,
  from an operand sum of a few hundred mm, the iterative path can stop on a float that evaluates just above the
  target and report the envelope, while the closed-form root evaluates inside the target and is accepted there. The
  contract's raw-target-first rule decides it; the hit moves by rounding and its `effectiveTolerance` changes from
  the envelope to the target. No closed-form hit goes the other way.
- **A plane at zero gap.** A closed-form hit lies on the surface, where an iterative solve may stop anywhere inside
  the target, including on the vertex plane when its seed there already meets it. That matters for a plane at zero
  gap behind a surface whose sag is positive at the hit, a prescription that overlaps off the axis: the plane is
  behind a closed-form hit by the sag along the ray. Up to `dz` times the tolerance of sag, the parametric plane
  slack moves the hit onto the plane at `t = 0`; beyond that the plane is missed, where the iterative path, having
  stopped on the vertex plane, went on.

A fourth comes from a hit that moves by an ulp or two. Two surfaces that share a vertex can return the same float for
a ray near the axis on the iterative path, whose evaluated residual is quantized more coarsely than the surfaces are
apart there, and floats an ulp or two apart in closed form. The candidate search of the generalized tracer takes the
nearest hit and keeps the lower surface index on a tie (`findNearestGeneralizedSurfaceHit()` in
`trace/pathPlanner.ts`), so which of two such surfaces a ray meets can change. On the Zeiss Mirotar 500mm f/4.5 the two are the rear face of the second corrector and the secondary mirror coated on it, `3.8e-15` mm
apart at `5.6e-5` mm from the axis. The closed form puts the mirror's blocked side first there, as the prescription
has it, where the iterative path had let the ray through; the state's raw half-field, a bisection that ends on such a
ray, moves by one of its steps. At the lens's analysis samples, below about `4e-5` mm of vertex radius, the two
surfaces' `t` are closer than one ulp on every route, so rounding decides which one a ray meets. Neither numerical route resolves the prescription's order at those radii.

The conic-seeded route (`seedAsphereSolve` in `geometry/intersect.ts`) does not change the contract either. It serves
a polynomial asphere with an authored cap, on a call that sets no budget, and it decides one thing: a hit that the
iterative path is shown to return as well, on the same root and at the raw target. Everything else is that path's.

- **The seed.** `baseConicRoot` in `geometry/intersectConic.ts` gives the first root of the ray on the base conic's
  sag sheet inside the cap's cylinder interval, from the closed form's quadratic. On a flat base, and wherever the
  conic's root is within twice the target of the vertex plane, the seed is the vertex-plane crossing in the
  iterative path's own expression. That path accepts that point when the sag there is within the target, and the
  route then returns the same float.
- **The iteration.** Plain Newton steps on the iterative path's residual, with that path's evaluation and domain
  rule, accepted at the raw target alone. There is no bracket, no bisection, no halving rule and no envelope. The
  route spends at most six profile evaluations, which are its own: they are not charged to
  `INTERSECTION_MAX_ITERATIONS`. Six is a measured margin like that cap, not a convergence guarantee: it is the most
  a certified solve of the catalog needs, and three is usual. A step that leaves the cap interval or the conic's
  domain, a derivative that cannot be divided by, or a correction that cannot move the ray parameter ends it.
- **The certificate.** One `maxAbsSlope` call over a stretch of the ray shows `|dz| − maxAbsSlope·|dxy| > 1e-10`
  there, so the residual is strictly monotone on it. The stretch holds every cap point of the ray from the lower
  bound to one step of the 24-sample scan past the point: a ray that starts inside the cap is covered from its lower
  bound, and one that enters the cap later from a step before the point, and never from later than its entry. The
  point's root is therefore the first inside the cap, and the two scan samples about it are inside the stretch, so
  the scan resolves it. The certificate is computed for a window of one step about the seed before anything is
  evaluated, and once more about the point itself when the point has left that window, or when the window's
  certificate refuses the point and a shorter stretch could have a lower slope bound.
- **Two roundings, each in its own unit.** The rounding of a transverse coordinate,
  `16ε(|ox| + |oy| + |dxy|·t)`, with `16ε(|ox| + |oy|)²/sd` for the ends of the cap interval, which are solved from
  the origin, is held to the clear-aperture tolerance `max(1e-9, sd·1e-12)` mm (`capCoordinateTolerance` in
  `geometry/intersectTolerance.ts`) and added to every radius the certificate compares. The rounding of the
  residual is the iterative path's envelope at the point, under the stretch's slope bound, and is held to 31/32 of
  the target. One of the two floats about the root then evaluates inside the target, so that path accepts at the
  raw target before its bracket can collapse, and reports the target as well. The cap interval is solved from
  `|dxy|²`: where that square underflows, under a transverse speed of about `1e-154`, its ends are not the ray's
  and the route refuses, an exactly axial ray excepted.
- **Agreement within budget.** Two points of the stretch that both meet the target lie within
  `2·(target + envelope) / min|f'|` of each other along the ray. That move is held to `5e-10` mm and, times the
  turn of the unit normal per mm of radius, to `5e-11`: the closed form's two limits (`MAX_ROOT_MOVE`,
  `MAX_NORMAL_MOVE`), half the hit and unit-normal reference tolerances. The turn bounds a smooth
  normal, and `normalFromSlope` returns the axis under `1e-12` mm of radius: where the two points can lie on either
  side of that radius, the slope bound there has to be within `5e-11` as well. The normal steps there by about
  `1e-12 / |R|`, so this binds only under a base radius of a few hundredths of a millimetre.
- **The points the iterative path has a rule for.** The point has to be farther than that move from both bounds,
  and inside the cap by more than the move and the rounding of both paths' radii. Within twice the target of the
  vertex plane it has to be the vertex-plane crossing itself. And one scan step has to be longer than the
  tolerance: cap selection takes two hits for one root when their ray parameters differ by no more than the
  tolerance, which is a length only on a unit direction, and any other root is more than a scan step from the
  point's.
- **The result.** A hit with the members every hit has. `effectiveTolerance` is the requested tolerance,
  `iterations` is the evaluations the route spent (1 to 6), the normal comes from the slope of the accepted
  evaluation, bit for bit what `normalAt` builds, and `closedFormFallback` is absent, as on every polynomial-asphere
  result. No trace record gains a member. The route returns no miss and no failure: every failure the kernel
  reports is the iterative path's.
- **Refusal.** Where any of this does not hold the route decides nothing, and the iterative path runs with the
  caller's inputs and its full budget, taking no seed or bracket from the route. The result is then exactly that
  path's. What the ray and the slope bound already decide is refused before the profile is evaluated; a refusal
  after that has cost the route's evaluations on top of that path's. `seedAsphereSolve` returns the reason
  (`SeedRefusal`), which is on no result:
  - `noSeed`: the base conic has no root on its sag sheet inside the cap interval;
  - `coordinateRoundoff`: the coordinate rounding over the stretch is above the clip tolerance, or `|dxy|²`
    underflows. The first term of the rounding takes a launch 280 m away; the term for the cap interval's ends
    takes one more than `530·sqrt(sd)` mm off the axis, which is 0.5 m at a cap of 1 mm and 2.7 m at one of 25 mm;
  - `shortBounds`: one scan step is not longer than the tolerance, which takes bounds no longer than 24 times the
    tolerance in the ray parameter. On a unit direction that is a search of `2.4e-11` mm; a direction that is not a
    unit vector reaches it with ordinary bounds once it is about `1e12` long;
  - `slopeBound`: the slope bound does not leave `|f'|` above `1e-10` over the stretch. It is the usual refusal,
    because the bound is a sum of absolute terms taken at the stretch's largest radius;
  - `farEnvelope`: a cap point beyond the stretch could be accepted by the iterative path under one of its own
    certificates. The envelope it is held against is taken under a slope of `|dz| / |dxy|`, so the bounds it
    refuses grow as `1 / |dxy|`: a few nanometres long at `|dxy| = 1e-6`, a few millimetres at `1e-12`, and
    every ordinary search below about `1e-13`. A stretch that reaches the upper bound, and an exactly axial ray,
    are not tested;
  - `roundoff`: the envelope is above 31/32 of the target, from about 270 mm of axial and slope-weighted
    transverse operands;
  - `nearTangency`: the move between the two paths' points, or between their normals, is not inside its limit;
  - `axisNormal`: the two points could lie on either side of the radius under which a normal is the axis', and
    the normal steps there by more than `5e-11`;
  - `notConverged`: the iteration left the cap interval or the domain, met a derivative it cannot divide by,
    could not move, or has not met the target in six evaluations;
  - `vertexPlane`, `atBound`, `atRim`: the point is on one of the points the iterative path has a rule for.
- **Not tried.** The route returns null on a call that sets `maxIterations` or `bracketSamples`, on a profile
  without a polynomial term or a slope bound, on input the iterative path rejects, and without a clear radius or
  for a ray with no span inside the cap: nothing certifies an exterior root. Nothing is evaluated for it; the last
  case costs the cap interval. A zero or exhausted budget therefore means what it means on the iterative path.
- **Tolerance.** `tolerance` selects no path, and every gate uses the caller's value. At `1e-9` mm the move limit
  refuses every solve; at `1e-13` mm the route is taken where the envelope allows.
- **What rests on the profile's data.** The hit is accepted on the profile's own `evaluate`, and the residual is
  shown monotone by its own `maxAbsSlope`. `curvature` and `conic` give the seed and the bound on the normal's
  turn, so they have to describe the evaluators, as they do on a factory profile.

A seeded hit differs from the iterative path's by a number inside budget and by no outcome. It is usually another
float of the same root, a few ulps away, and its `iterations` counts the route's own evaluations. None of the closed
form's three transitions is this route's: a root the scan does not resolve stays that path's miss, a hit whose
rounding is near the target stays that path's hit, and a hit within the target of the vertex plane stays that path's
point. The fourth is narrowed, not excluded. Two surfaces that share a vertex can return floats an ulp or two apart
where the iterative path returned one, wherever the hit is more than twice the target of sag from the vertex plane.
That matters only where the generalized tracer's candidate search chooses between the two surfaces; in a
sequential trace, or under an explicit `surfaceOrder`, the order is fixed.

For a sphere or polynomial-free conic marked `nearTangency`, `findConicBracket` evaluates the sag residual at the
quadratic turning point `t0 - b/a`. That point lies between both roots even when their chord is shorter than one
scan step. It partitions the in-domain ray interval into two candidate brackets, searched in ray order. Invalid
endpoints are moved to the conic domain edge without evaluating outside it; the nearest transverse point supplies
an interior point when the quadratic turn is outside the domain. The sag residual, not the discriminant, decides
whether a root is bracketed or a touch meets the raw target. A nonzero crossing is bracketed before accepting its
near-zero interior point, so a resolved short chord returns its entry. The existing Newton refinement and stall
rules below then apply unchanged, as does authored-cap selection (including its own split bracket search).
`domainEdge` and `failedValidation` fallbacks, polynomial aspheres, and calls with explicit iteration or sampling
budgets retain the scan. A touch outside the raw target is not granted an envelope merely for being near tangency.

The kernel's iterative path uses a safeguarded Newton step (rtsafe). A step is accepted only inside the
sign-changing bracket and when it moves at most half the step before last; otherwise the solver bisects, so grazing
and steep-rim roots stay bracketed. A zero or non-finite derivative bisects instead of failing. The kernel takes the
sag and slope of each point it evaluates from one `SurfaceProfile.evaluate()` call and reuses that pair for the
roundoff envelope. The seeded iteration is separate from it: no bracket, no envelope, and a limit of six evaluations.

The iterative path has one 72-iteration cap (`INTERSECTION_MAX_ITERATIONS`). The fixtures need 23: the
hemisphere-rim root stalls at its 24th evaluation, which the pending step after the cap still judges. Measured Zeiss ZX1 analysis solves making slow progress on an asphere's polynomial continuation need 71.
Explicit caller budgets remain supported. The cap is a measured margin, not a convergence guarantee for arbitrary
profiles or bounds.

The shipped residual target is `INTERSECTION_TOLERANCE = 1e-12` mm for all production intersections. Sag profiles measure axial `z_ray - (vertexZ + sag)`; tilted planes measure signed normal distance
`n · (point - planePoint)`. Dividing the latter by `n.z` gives the axial residual only for a nonvertical plane;
normal distance remains the stable convention near vertical. Analytic hits on surface planes (flat and tilted) validate
their returned residual, including after bound clamping. `intersectRayPlane` in `geometry/intersectPlane.ts`, which
lands rays on the image and sensor planes, validates the point it returns under the same rule: the raw target first,
then the plane's operand envelope. A landing that meets neither is no intersection and returns null, which takes a
coordinate that is not finite: for finite input the envelope covers the residual's own rounding, so the check
rejects nothing a finite ray produces. Its result keeps the two members `t` and `point`. Two landings do not pass
through it. A sequential trace's returned `x` and `y` are projected to the return plane along the terminal direction
(`projectCoordinateToZ()` in `trace/utils.ts`), and `projectTraceToSensor()` returns a camera trace's terminal point
as it stands when that point is already within `1e-9` mm of the sensor plane. Parametric plane-bound
slack and cap-root equivalence track the requested tolerance;
neither widens the forward search. The cap-selection certificate also requires coordinate error below the
requested tolerance, which at `1e-12` mm is a transverse operand sum of 281 mm. The seeded route's certificate
bounds its two roundings apart, each in its own unit: the transverse coordinates against the cap's clip tolerance,
and the residual's envelope against 31/32 of the requested tolerance. The conservative slope/radius safety margins of
both remain proof guards, not acceptance limits.

Iterative curved solves attempt the raw target at every bracket sample and Newton evaluation. The residual may use
the operand-based roundoff envelope in `geometry/intersectTolerance.ts` only at a stall, of which there are three: a
Newton correction cannot change the floating-point ray parameter; the safeguarded midpoint cannot advance within its
floating-point bracket; or, after a Newton step, the next correction is at most four ulps of the evaluated point's
largest coordinate (or of t where that is larger), points the same way and is more than half as long. The first two
are fixed points: the point is accepted under the envelope, or the solve fails at once with
`noConvergedIntersection`. The third is Newton creeping on the residual's rounding, which is set by the coordinates
the residual is computed from; it is a stall only where the residual is inside the envelope, and otherwise the solve
goes on. Before accepting a creep under the envelope, the solver evaluates the next safeguarded point once if an
evaluation remains, counting it as the next iteration. If it meets the raw target, that point is returned;
otherwise the stalled point is returned under the envelope. A reversed correction is not a stall. The envelope
includes absolute `origin` and `direction*t` terms (even when their sum cancels), vertex position, sag operand
magnitudes, and transverse error multiplied by a conservative slope bound. For aspheres, the absolute-term slope bound also bounds cancelling polynomial terms.
Analytic planes use the analogous normal-weighted operand bound. Unavailable/nonfinite bounds do not authorize
acceptance. Successful intersections expose `effectiveTolerance` so diagnostics can distinguish the requested target
from floor-assisted results; a floor-assisted hit is not a claim of raw `1e-12` mm accuracy. No solve evaluates a
surface beyond its conic domain. The pending final step after iteration exhaustion is evaluated under the same
raw-target and three stall rules, including the bracket update and safeguarded midpoint check. It cannot spend a
further evaluation on a creep. Clear-aperture clipping retains its independent
`max(1e-9, abs(sd)*1e-12)` mm semantic tolerance.

### Bulk Absorption And Apodization

`ElementData.absorptionCoefficientPerMm` opts a sequential element into broadband Beer–Lambert intensity loss.
`trace/bulkAbsorption.ts` walks exact hits in encounter order, assigns each hit-to-next-hit segment from the departing
surface's `elemId`, measures its three-dimensional chord length, and accumulates `exp(-αd)`. `CompiledElement` carries
coefficients, cached per compiled lens in a `WeakMap`. Absorption reads compiled flags, elements and surface medium ids
without consulting RuntimeLens; ordinary lenses retain the constant-time transparent fast path. All meridional, skew,
scalar, and vector runtime adapters expose the result as optional `ray.transmission`, with `1` as the compatibility
default.

Keep this energy channel distinct from aperture state:

- A ray can survive every clear aperture while carrying less than unit intensity.
- Mechanical pupil footprints, vignetting survival fractions, and stop geometry must not be inferred from absorption.
- Photometric bokeh point weights, bokeh best focus, and relative illumination do consume the intensity.
- Zero total energy is a valid physical/numerical outcome and must produce an empty result rather than divisions by zero.

Validation rejects the property on folded/generalized prescriptions. Supporting those paths requires explicit
encounter-side medium accounting because a repeated or reverse surface order cannot safely infer the traversed material
from sequential `elemId` ownership alone.

The implementation is geometric-radiometric, not wave-optical. It models a source-published broadband intensity
coefficient along the actual glass path. It does not infer a product T-number or model wavelength-dependent ND response,
coatings, Fresnel loss, diffraction, scatter, or flare. The Minolta AF 135mm f/2.8 [T4.5] STF is the catalog reference:
its 0.300 mm axial L5 path at `α = 0.55 mm⁻¹` yields `exp(-0.55 × 0.300) = 0.8478937041`.

## Diffractive Phase Surfaces

`SurfaceData.diffractive` attaches a rotationally symmetric optical-path polynomial to a refracting surface. It models
Nikon PF, Canon DO, and equivalent patent-described kinoform interfaces as one authored diffraction order; the lens-data
authoring rules and a filled example live in `src/lens-data/LENS_DATA_SPEC.md`.

### Data Contract

- Authored form (`src/types/optics.ts`): `DiffractivePhaseSurface` is `{ kind: "radial-polynomial",
  referenceWavelengthNm, diffractionOrder, terms }`, each `RadialPhaseTerm` being `{ radialPower, coefficient }`. `kind`
  is a discriminator so other phase forms can be added without touching existing data.
- Runtime form (`src/optics/types.ts`): the canonical compiler calls `compileDiffractivePhase()` once per surface and stores a
  frozen `CompiledDiffractivePhase` (`quadraticCoefficient`, per-term `derivativeCoefficient`, original `source`) on
  `CompiledSurface.diffractive`, or `null` for ordinary surfaces. Tracers test that `null` first, so only phase surfaces
  evaluate the polynomial, and the hot path allocates no per-hit arrays or closures.
- `prescription/validate/diffractive.ts` enforces the canonical shape before any polynomial is evaluated: `referenceWavelengthNm` finite
  in `[100, 2000]`; `diffractionOrder` a non-zero integer in `[-16, 16]`; 1–16 `terms` with unique, strictly
  increasing integer `radialPower` in `[2, 32]`; every `coefficient` finite and non-zero. `diffractive` is rejected on
  `"reflect"` and `"block"` interactions, is per-surface data that is never merged as a lens-wide default, and, when
  omitted, leaves every existing lens and golden value unchanged.

### Physical Convention

`src/optics/math/diffractivePhase.ts` owns the kernel shared by every first-order and exact path:

```text
W(h)     = Σ Cp · h^p                              [mm, with h = hypot(x, y) in mm]
dW/dh    = Σ p · Cp · h^(p-1)                      [dimensionless]
scale(λ) = diffractionOrder · λ / referenceWavelengthNm
kick     = scale(λ) · dW/dh                        [tangential optical momentum]
phiD(λ)  = -2 · C2 · scale(λ)                      [equivalent paraxial power]
```

- `W(h)` is optical path, not sag. Phase data never changes intersection geometry, surface normals, element outlines,
  render trim, edge-thickness or rim-slope validation, or the material sequence. A phase surface keeps its ordinary
  spherical or aspheric profile and is not added to `asph`.
- `interactParaxialSurface()` in `math/paraxial.ts` adds `diffractiveParaxialPower()` to the refractive surface power,
  so every `buildLens()` first-order quantity (EFL/BFD, pupils, zoom construction, focus recalculation) includes the
  phase term.
- The Petzval sum is purely refractive. A phase surface is a thin lens in the limit n → ∞, so its term `phiD / n` is
  zero. `petzvalSum` and `foldedPetzvalSumForState()` count only refraction and reflection at the surface profiles.
- Exact tracing applies `diffractiveRefractedDirection()`: generalized Snell adds `kick` along the tangent-plane
  projection of the global radial unit vector to the incident tangential momentum, then takes the positive transmitted
  normal component. That projection is the derivative of authored `h` on the curved interface and is not
  renormalized; it is exactly zero on axis and keeps the same global radial sign from either side, so a reversed ray
  retraces its path.
- `interactRefractiveSurface()` in `trace/interactions.ts` is the single refract-or-fail step shared by the sequential
  and generalized/folded tracers. It runs the phase kernel even when
  `nIn === nOut` (phase plates must not fall into the same-index skip), and when `|pT,out| > nOut` it returns the typed
  `nonPropagatingDiffractionOrder` failure / `non-propagating-diffraction-order` clip reason instead of fabricating a
  ray.
- Wavelength is explicit. Trace options carry `wavelengthNm`, defaulting to `DEFAULT_PHASE_WAVELENGTH_NM` (the d line)
  for monochrome construction and tracing; chromatic adapters set it from `CHROMATIC_CHANNEL_WAVELENGTH_NM[channel]`
  rather than inferring it from the index callback. A channel uniquely determines its wavelength, so the channel
  already in the trace cache identity covers it; any future arbitrary-wavelength option must extend that key.
  Diffractive power therefore scales with λ, opposite to glass dispersion, and both mechanisms act in every chromatic
  trace.

### Display And Scope

`computeElementShapes()` emits a `"diffractive-phase"` surface accent, consumed by the diagram element layer, legend,
and element inspector, so the interface is marked without drawing groove microstructure; the rendered outline stays the
authored prescription. The model is geometric-ray only: it does not simulate blaze efficiency, multi-order energy split,
interference, PSF/MTF, scatter, or characteristic PF flare, and it has no freeform, decentered, or user-selectable-order
surfaces.

## Independent apertures

See [the prescription contract](../../src/lens-data/LENS_DATA_SPEC.md#independent-clear-apertures).
`compileSurfaces` keeps the physical outline and the narrower `clearSd` on the same face.
`evaluateAperture` uses the latter for the exact hit. The stop override remains local to the iris.
An `airApertureSchedule` resolves to a radius in both station calculations and prepared states.
`traceSequential` bounds the plane crossing by the two physical hits, before interacting with the
next face. A terminal clip ends on the plane with the last real surface index and a separate
`blockedByAperture` label. Ghost traces record the crossing before continuing. Surviving rays
retain the original hits, dispersion and path lengths. Chief aiming can still disable clipping.
The diaphragm has no glass span, synthetic medium or independent refraction.

## Rim Lands: Cuts And Extensions

`rimCutDepthMm` (`src/lens-data/LENS_DATA_SPEC.md`, Rim cuts) is resolved once, in `compileSurfaces`, into
`CompiledSurface.rimCut` (`geometry/rimCut.ts`: the land's signed offset and the cut radius). Every consumer reads that
record rather than the depth: `evaluateAperture` clips at the cut radius, so sequential, generalized, MTF and field
traces agree; `runtimeRayResult.ts` draws a cut-clipped ray to the land while the engine hit stays on the uncut cap;
`surfaceOutline.ts` draws the land and adds its corners to the outline samples; render diagnostics and the validator
read the land's sag for gap, edge and slope checks. `CompiledSurface.rimLand` holds the shared drawn geometry
(`radius`, `sag`, `outerRadius`); a cut uses the same record for `rimCut`. An extension (`rimExtensionSd`, see the
spec's Rim extensions) resolves its land at the cap's original `sd` and leaves `rimCut` null. Drawing and clearance
validation use the shared land; tracing and field limits continue to use `sd` and `rimCut`. `outlineSemiDiameter`
includes the land in diagram bounds and render diagnostics without enlarging the optical aperture. Both kinds of
land are state-independent, since they belong to the glass.
The clear radius (`clearSemiDiameter`) also bounds the half-field estimates and the field-coverage and image-circle
audits. A ray that crosses a stop plane a land sits on, above the cut radius, steps back to the cap behind the plane
and is clipped there by `evaluateAperture`. `validateRimCutBeams` (`prescription/validate/`) applies
the spec's beam rule to a built lens, in the catalog sweep and `audit:surface` rather than compile-time validation. It
recompiles the lens with its inferred cuts removed, without the validator (a cut can hide a rim it would refuse), and
traces that lens wide open at its own stop radius: a screen over zoom and focus in steps of 0.05 and fields at 3° or
less, bisecting each beam's edge in twelve launch-plane directions from a seed ray (the chief estimate, else the ray
nearest the middle of a polar grid aimed across the stop). The reach peaks sharply where a beam vanishes and where the
aperture setting a meridional edge changes, so the field is bisected to each: a vanishing beam is followed by seeding
each field from its meridional chord, extrapolated from the fields before. Each cut's highest peak is then measured
with 360 samples aimed at the stop's rim (`prepareAimedPupilLaunchForState`), each bisected back to the vignetted edge
and the furthest refined along the rim. A cut near its limit has its three highest peaks measured, with the fields
either side scanned finely on a direction-refined screen and the best one refined on the full measurement.
Certified finite-conjugate keyframes launch from `mtfFiniteObjectPoint`. For finite-only lenses an uncertified
keyframe also launches from a finite object point, using the modeled conjugate. A field launched any other way is
reported, and refuses the cuts.

## Mirror And Folded Optical Paths

Folded systems opt into the generalized exact tracer through lens data, not through a trace-mode flag:

- `SurfaceData.innerSd` defines an annular active aperture. Rays interact only inside `[innerSd, sd]`; central holes pass
  without reflecting, refracting, or blocking.
- `SurfaceData.interaction.type` selects `"refract"`, `"reflect"`, or `"block"`. Side-specific `incidentSide` /
  `inactiveSide` controls whether a surface is active from the front, rear, both sides, ignored from the inactive side,
  or treated as a blocker from the inactive side. Reflective reference fixtures annotate inactive-side blocking
  explicitly so mirror back-side opacity is visible in the data.
- `interaction.mirrorKind` documents first-surface vs second-surface mirrors. Refractive-index transitions still come
  from the physical `nd` sequence so explicit repeated orders can enter a Mangin body, reflect, and exit through the
  same front surface.
- Second-surface mirrors also emit a diagram surface accent from `computeElementShapes()` so the SVG can draw the
  coating separately from the glass substrate. This is visual-only; tracing behavior still comes from
  `SurfaceData.interaction`.
- `interaction.normal` turns a surface into a tilted meridional plane for both intersection and SVG element rendering.
  Use it for flat fold mirrors and their passive backing planes; omit it for curved mirrors so sag-derived normals are
  used.
- `LensData.opticalPath.surfaceOrder` is an explicit label sequence and may repeat labels. This is the preferred path
  for known Mangin or Cassegrain hit orders.
- `LensData.opticalPath.mode: "auto"` uses nearest-valid-surface selection with self-hit tolerance, passive same-index
  refractive-surface skipping, image-plane termination, and `maxInteractions` protection.
- `LensData.opticalPath.imagePlane` supplies arbitrary meridional image planes. `doLayout()` reports `imgZ` from this
  plane for folded systems, and ray traces terminate at the plane rather than assuming the final right-hand BFD. An
  `imageSurface` curves it about that vertex and normal ([Image Surface](#image-surface)).

`traceRay*` remains the public caller surface for diagram rays. Focused optics tests can import
`trace/rayAdapters.ts` (`traceEngineRay`) or geometry traversal to inspect generalized-path details such as hit labels, terminal direction, final medium,
and whether the explicit image plane was reached.

Coaxial folded paths support spherical aberration, pupil aberration, Bokeh, Coma, Distortion, Vignetting, Chromatic,
field curvature and astigmatism, and geometric MTF. The exact analyses follow the physical design path and use
its image landings. Off-axis references use a real chief ray for a clear stop and the annulus pair for an obstructed stop
([Obstructed Stops](#obstructed-stops)). Axial reflective paths with a first-order solve can also report cardinals.

`analysisSectionAvailability` in `analysis/analysisMovementSupport.ts` owns the per-section registry shared by the
drawer, comparison and worker transport. It distinguishes clear folded, obstructed folded and sequential
obstructed stops. On a folded path it refuses Coma, Distortion, Vignetting, Chromatic, field curvature and MTF
unless the normalized image plane faces along +z and its transverse normal and vertex components are within the
shared axial-plane tolerance. Field Map uses these same section decisions. Summary also requires that plane for
the real working f-number. Spherical aberration and field curvature are unavailable for sequential obstructed stops.
Folded analysis uses collimated launch and has no perspective-movement solve. See [Simulated MTF](#simulated-mtf) for method and conjugate limits and
[Distortion](#distortion) for the folded breathing readouts.

## Image Surface

`LensData.imageSurface` (authoring: `LENS_DATA_SPEC.md`, Image Surface) is a shape only; its vertex sits where a flat
image would. `createImageSurfaceShape()` (`geometry/imageSurface.ts`) compiles it to an `ImageSurfaceShape` on
`CompiledLens`, `RuntimeLens` and `TraceGeometry`. A flat image is `null`, never a shape. The shape lives in a local
frame: vertex at the origin, local z along the image-plane normal (+z on every sequential lens), local x along global
x. Spheres, aspheres and a cylinder viewed along a frame edge are mirror-symmetric in x and in y, so pupil and field
mirroring stay exact; a cylinder turned toward the frame corner is not (`xSymmetric`).

- **Landing.** `landImageSurfaceLine()` lands on the sheet through the vertex. A signed transfer takes the root nearest
  the vertex, so a ray reported at the last vertex can land behind it; a forward ray (the generalized tracer, the MTF
  landings) passes `minT` and takes its first crossing past it. A polynomial asphere refines its base conic's root and
  falls back to the lens surfaces' bracketed solver (`intersectSurfaceProfile`) when the conic misses or Newton fails.
  The sequential tracer is unchanged: it reports x/y at the last vertex and every caller lands from there. Skew rays use `skewImagePlaneIntercept(…, imageSurface)` in
  `trace/rayAdapters.ts`, which returns `z` only when curved; meridional rays use `landImageSurfaceMeridional()`. The
  generalized tracer ends on the surface through `intersectImagePlane` (`pathPlanner.ts`), in the plane's local frame.
- **Flat stays bit-identical.** Every branch is `shape === null ? <old expression> : <landing>`, each caller keeps its
  own image-vertex z, and a new result field (`imageSurfaceSagMm`, an intercept's `z`, a bundle's `imageSurface`) is
  absent on a flat image.
- **Heights and shifts.** Reported image coordinates come from `shape.toImageCoordinates()`: the lateral position of
  the landing on a sphere or asphere (owner's decision), the position on the unrolled film on a cylinder, which is
  developable. `skewImagePlaneIntercept`, `meridionalImageHeight()` and the MTF landings return them; the diagram, sag,
  the reference sphere and the Petzval comparison use the lateral point (`fromImageCoordinates()` inverts).
  Field-curvature and astigmatic shifts are z-measured from the surface at the chief ray's landing, keeping the "positive
  aft" sign; the Petzval shift is the Petzval sag less the surface's there. Focus locators (`bestFocusPlane`,
  `bestRelativeFocusPlane`) stay planar: they locate where a bundle converges, which the sensor does not change.
- **Defocus.** Moving the image by δ translates the whole surface: spherical spread at a plane, the SA blur
  character, bokeh `sensorZ` and the MTF best-focus search re-land each ray on the translated surface without
  retracing.
- **MTF and illumination.** The MTF lands on the surface, takes the chief landing as its wavefront reference, and adds a
  limitation note (frequencies in image coordinates). Its diffraction estimates measure pupil cosines along the image
  axes at the reference (`imageTangentsAt()`), so their frequencies are in the same coordinates as the spots. Relative illumination centres the Rimmer reference
  sphere on the chief landing and refers cosines to the surface's local tangent frame, so it is irradiance on the
  curved sensor.
- **Unchanged.** Paraxial and axial quantities (`paraxialInFocusVergence`, `realK`, cardinals, BFD, total track to the
  vertex, f-numbers, conjugates, LoCA axial focus, pupils, breathing) read the vertex plane, where sag(0) = 0.
- **Cylinders.** A cylinder is not azimuthally equivalent, so its 1-D y-field results follow one frame direction. The
  data names the side it curves along (`curvedAlong`) and needs `imageFormat`; `withImageSurfaceSection()`
  (`prescription/imageSurfaceSection.ts`) picks the long edge, short edge or corner before `buildLens()`, the way a
  converter is attached. The compiled shape turns the cylinder by `cylinderAngle` so that direction lies in the drawn
  meridian (toward the film's own corner: a curved side of arc length s spans R·sin(s/R) laterally), and
  `fieldExtentMm` (the frame's half-length along it on the film) replaces the image-circle radius as the sweep limit
  in the analysis field, the distortion corner and the MTF reference height. `drawnExtentMm` is the same length as a
  lateral height, where the diagram ends the section. Validation checks clearance against the least sag over the
  film at each radius, which on a cylinder bending away from the lens is its straight direction. A corner view is not x-symmetric:
  `imageMirrorSymmetricAboutMeridian()` (`trace/symmetry.ts`) turns MTF and vignetting mirroring off for it.
- **Scope.** Validation rejects `imageSurface` with `perspectiveControl`. Folded paths trace and draw the surface; their
  guarded analysis tabs stay guarded.

## Field-Launch Convention

Every analysis launch slope flows through `projectionLaunchSlopeForField(L, fieldAngleDeg)` in
`projection.ts` rather than computing `uField = -Math.tan(θ)` inline. The helper returns
`{ uField, status: "ok" | "out-of-domain" }` and applies the shared `MAX_FIELD_LAUNCH_DEG = 89` guard so
overflow cannot leak into downstream tracers. All chief-ray, vignette, distortion, pupil-aberration, and
off-axis-aberration call sites consume the helper; loops that sample across the field skip iterations whose
`status === "out-of-domain"`.

For 2D angular sampling (the distortion field grid), `projectionLaunchVectorForFieldAngles(reference, θ_x,
θ_y)` is the 2D analog. It takes azimuthal projections of a single off-axis direction and returns
`{ fieldSlopeX, fieldSlopeY, idealImageX, idealImageY, totalFieldDeg, status }`. The Distortion tab routes
non-rectilinear projections through this helper to sample angular Cartesian grids that don't suffer the
inverse-map's π/2 rejection.

For past-cap fisheye fields (θ ≥ 89°), `boundingSphereLaunchVector(epZ, θ_x, θ_y, R)` builds a vector launch
from a bounding sphere centered near the entrance pupil. The chief-ray solver auto-dispatches to this path
via `launchSurfaceForFieldDeg(fieldDeg, projection)`, and fisheye projections use the bounding-sphere path at
every field angle. Vector-aware callers consume `solve.vectorLaunch` directly: visible off-axis and chromatic
diagram rays promote to vector launch when the declared fisheye off-axis field exceeds `tracingHalfField`;
bokeh footprint sampling, vignetting, and pupil-aberration loops trace vector rays when the scalar slope is out of
domain; the distortion field grid traces vector skew rays for fisheye angular cells beyond the slope cap.
Scalar-only logic must still check `projectionLaunchSlopeForField(...).status` before using `uField`.

## Pupil Convention

Ray-based analyses sample one pupil: pupil coordinates are positions on the real aperture stop, as in OpticStudio with
ray aiming on and in CODE V. A sample at normalised (px, py) is the ray from the field's object point that crosses the
stop surface at (px·R, py·R) about the axis, R = `request.aperture.stopSemiDiameterMm` (the stopped-down radius). The
ray is collimated at the field's direction for an infinite object and passes through the object point for a finite one.
The chief (0, 0) is the field's chief-ray solve, kept within its own acceptance, max(1e-7 R, 1e-7 mm); bundles take
their chief from `launch.chief`, per channel. A finite object's chief starts from the caller's solved launch point
(`AimedFiniteObjectField.chiefLaunch`; the MTF passes its stop-centre root), else from the straight line to the stop
centre, which misses the front surfaces of a lens whose entrance pupil lies far ahead of its stop at close focus.
Samples are uniform in those coordinates with equal weights (uniform apodization on the stop); each tab keeps the bulk
transmission it applied before, and nothing multiplies in the stop-to-launch Jacobian. Paraxial quantities (EP, XP,
f-number, focal length) stay paraxial and labelled so.

Product MTF weights are uniform on the stop, multiplied by bulk transmission. Incident-flux weighting instead uses
the stop cell's pre-image area on a plane normal to the collimated object-space beam: the projected Jacobian of the
stop-to-launch map. At a finite conjugate it uses the cell's object-side solid angle times the emission cosine for a
Lambertian source surface normal to the optical axis. `analysis/mtf/mtfIncidentFlux.ts` computes these diagnostic
weights from finite differences of the aimed lattice, with one-sided rim stencils and mirrored launch geometry.
`npm run audit:mtf-weighting` compares both geometric weightings against uniform launch-plane quadrature (with
Lambertian source weights at finite distance). It retains complex geometric OTFs about the shared chief image point
and reports both signed MTF-magnitude differences and complex gaps |OTF_a − OTF_reference|. The diffraction weight
column is the sheared estimator's sensitivity to its weights only: √weight on the stop lattice lacks the
direction-space amplitude √(F/J), area measure J and exact 2-D shear endpoints, so its change does not predict
diffraction MTF under incident-flux weighting. A separate optical-path reference receives incident cell flux F and
handles its own direction-map Jacobian; product-estimator-minus-reference MTF-magnitude differences include both
estimator and weighting differences. It reports gate exclusions and includes reference values only for invertible
maps with phase steps below a quarter wave per cell. The audit counts attempted, unavailable (with reasons), clean
and warned field/aperture samples, keeps clean and warned statistics separate, and retains every field warning.
Unresolved-flux shares state their measure: stop-uniform shares do not establish incident-flux shares, and finite
launch-plane shares use an upper bound on the missing source cosine. Unresolved samples assume full transmission.
The audit keeps one product-weighted best-axial plane per station and aperture, reports footprint expansion, and
accepts `--lens=<key>`, `--grid=<cells>` and `--json`; it does not select product weights. On its default twelve
stations, reference spectrum, 256-cell grids, wide open and f/8, fields 0/70%/corner and 10/30/50 lp/mm, the largest
measured absolute product-minus-reference difference in geometric MTF magnitude across 72 clean field/aperture
samples (zero unavailable or warned) is 0.030342 (signed −0.030342, Nikon 105 mm f/1.4 E prescription at f/1.45,
70% field, sagittal 50 lp/mm), with a shared best-axial plane selected on a 64-cell axial grid over
10/20/30/40/50 lp/mm. The launch-plane reference is independent quadrature of the same tracer, not an independent
optical simulation; fixed-grid comparisons are not convergence claims.

`analysis/pupils/aimedPupil.ts` owns the launch, exported through `analysis.ts`. `prepareAimedPupilLaunch(request,
samples, geometry, channel?)` is pure and deterministic: a sample's solve depends only on the request, field, channel
and its own target, so an external cross-checker calling it gets the tabs' rays bit for bit.
`prepareAimedPupilLaunchForState` takes a prepared state and radii instead (the perspective lens frame).

- **Solve.** Newton on the two launch coordinates (first-vertex-plane x/y for object-plane fields, offsets along the
  sagittal and radial pupil axes for bounding-sphere and perspective launches, a launch-plane point for a finite
  object). Each field first aims 16 fixed reference targets (rings of eight at half and full radius) from the chief and
  a central-difference Jacobian there, and fits a cubic stop-to-launch map to them; a sample starts from that fit and
  its derivative (or from the chief when the fit's launch cannot be traced) and is corrected with Broyden updates. Aim
  rays go to the stop without aperture checks. A sample converges within `AIMED_PUPIL_RESIDUAL_TOLERANCE` × R (1e-7 R,
  the chief solve's 1e-7 mm at a 1 mm stop) of its target and is then polished: Newton continues until the residual
  stops falling or reaches `AIMED_PUPIL_POLISH_TOLERANCE` × R (1e-12 R), so a ray depends on the optics and not on the
  path its seed took. The field model (chief crossing, Jacobian, fit) is memoized per prepared state by every number it
  is built from, with −0 kept apart from 0, so a cache hit returns the bits a fresh build would.
- **Symmetry.** On optics mirror-symmetric about the meridian (`trace/symmetry.ts`), a meridional field pins the
  sagittal launch coordinate to 0 for xFraction = 0 and solves each −px sample as the mirror of +px; vector launches in
  the meridian have their x components cleared first. Axis zones are a one-dimensional solve, −f the exact negation of
  +f. Mirror images therefore agree to the bit.
- **Rim rule.** Callers trace every returned ray through all apertures with `prepareAimedPupilTrace`, which sets the
  stop to `clipSemiDiameterMm` = R plus that tolerance. A rim sample aimed at R is therefore admitted by the stop it was
  aimed at; any other clip is vignetting.
- **Outcomes.** `aimed`: the ray crosses its target. `blocked`: the solve ended on a step it could not trace whose ray
  already leaves a clear aperture before the stop (an aperture clip, or a failed intersection that
  `trace/rayClassification.ts` proves misses the next clear cap). Lens-design programs aim through mathematically
  extended surfaces; this tracer cannot follow a ray where an element's surfaces cross outside its rim, so such a
  target is returned with the blocking ray and `achievedStopMm: null`, traces as clipped, and is counted
  (`blockedCount`, `blockedSampleCount`) apart from rays a later rim vignettes. A solve that reaches the 24-trace cap
  with a proven block as its last failed step is blocked too; a stall, or the cap with no proven block, never is.
  `unaimed` (`aim-not-converged`, `stop-unreachable`, `trace-failed`): no ray; counted with the reason in every
  result and never traced or replaced by a paraxial launch. Total internal reflection ahead of the stop is a block at
  the reflecting surface, as it is after the stop (`blockedAt` uses `traceRayClassification`): a solve whose failed
  step reflects totally ends `blocked` there under the rules above and is vignetting in every analysis. A target past
  the fold of the stop-to-launch map, beyond every transmitted ray's reach, can still end unaimed. Bokeh transmission and
  moved-lens vignetting leave unaimed samples out of their denominators and report how many there were.
- **Spectra.** A launch is aimed at the authored reference indices, at a chromatic channel's, or at a spectral line's
  supplied indices (`AimedPupilSpectralLine`, the MTF's anchored lines); the spectrum is part of the field-model key.
- **Lattices.** `prepareAimedStopLattice(request, n, geometry, spectrum?, coarse?)` aims the stop lattice
  (`pupils/stopLattice.ts`) for one field. Up to `AIMED_LATTICE_DIRECT_CELLS` (8) across it aims sample by sample.
  Finer, each cell is seeded from the same field's lattice half as fine (supplied, or aimed first): tensor-product cubic
  Lagrange interpolation over a 4 × 4 block of aimed coarse cells (centred, else shifted by up to two cells, which
  extrapolates at the rim), else bilinear over the 2 × 2 around it, with that interpolation's Jacobian. At most
  `AIMED_LATTICE_MAX_CORRECTIONS` (2) Broyden-updated Newton steps then reach the tolerance; most cells land within it
  on the seed's own trace. A cell without a block, or whose seeded steps fail, runs the lone solve from the nearest
  aimed coarse cell instead of the field's fit or chief, so a target in the blocked region ends in two or three traces.
  Lattice rays are never polished: they lie within the tolerance of their targets and can differ from a lone sample's
  by up to 1e-7 R at the stop. A seeded start can also reach a target the lone solve's search ended `blocked` on (12
  of 12,892 cells at the corner of the Sigma 35/1.4 Art at 128 cells); that ray exists, and its full trace decides
  whether it is vignetted. The result depends only on the field, spectrum, R and n, so supplying the coarse lattice
  never changes a bit.
- **Consumers.** The off-axis bundle (`traceOffAxisBundleFromSamples`: coma cloud and fans, bokeh tiles, field-curve
  real-ray fans, spherical blur character); the spherical-aberration, best-focus and axial-colour zones
  (`prepareAxialZoneLaunch` in `aberration/shared.ts`); both chromatic ray fans, aimed per channel at that channel's
  indices; the perspective analysis bundles, aimed in the intrinsic lens frame; and the stop lattices, through
  `prepareAimedStopLattice`, of the vignetting tab and of the MTF (one per spectral line), so at infinity the two tabs
  trace the same rays for one field.
- **Not aimed.** Diagram rays (`useOnAxisRays`, `useOffAxisRays`, `useChromaticRays`' segments, folded display fans and
  the moved-lens diagram fan, `launch: "paraxial-entrance"`) are rendering samplers and keep paraxial entrance-pupil
  fractions. Fans in Tracks Focus at finite distances use an object point for the axial fan, for an off-axis slope
  fan's offsets about its chief, and for their chromatic copies (`fanLaunchSemiDiameter`). Finite-only lenses always
  use that path. The controls show “FROM OBJECT” in place of the ray source toggle for the finite-only lens, and
  the diagram legend reads “from object at <distance>”. The fan uses the object
  vergence for the ray slope at height h, so the fractions scale `axialFanSemiDiameter`, the first-vertex height at
  which that fan's paraxial ray meets the stop rim. At k = 0 that height is the paraxial entrance pupil, so infinity focus and
  parallel rays are unchanged. A macro lens's entrance pupil can recede through infinity before 1:1, where a
  pupil-scaled fan would start every ray outside the front rim. A vector (fisheye) off-axis fan offsets at its
  bounding-sphere launch, not the first vertex, so it keeps the paraxial entrance pupil
  (`offAxisFanLaunchSemiDiameter`). The diagram's off-axis field angle narrows at close focus
  (`closeFocusFieldAngleDeg`): unit focusing moves the image plane back, so a fixed angle would land past the infinity
  fan's image point and, near 1:1, start outside the front rim. The helper scales the field slope by the paraxial
  chief ray's image height per slope at infinity over the current state's, capped at 1; the diagram takes the smaller of
  that angle and the state's own field. The legend prints the same narrowed angle. The field-curvature parabasal pair
  (`FIELD_CURVATURE_PARABASAL_RAY_HEIGHT_MM`, 0.01 mm about the chief) is a documented convention within 5.7e-6 mm of an infinitesimal pair and stays as it is. A bounding-sphere MTF field
  keeps launch-plane sampling (see Simulated MTF).

Consequences. A candidate zone list (`MARGINAL_PUPIL_FRACTIONS`) now falls back only when another aperture vignettes a
zone: the stop never clips an aimed zone, and an unaimed zone ends the search. LoCA compares every selected channel at
the outermost zone all four channels pass, as do the chromatic fans, and names any channel a fallback leaves out (see
Chromatic Analysis). A real-ray field focus needs surviving fan rays out to 0.25 R on both sides of the chief
(`FIELD_CURVATURE_MIN_FAN_HALF_SPAN`): defocus is odd in the pupil and coma even, so a one-sided sliver of a vignetted
fan would fit coma as defocus. Such a field carries `diagnosticUnavailableReason` (`one-sided-fan`, or `too-few-rays`
/ `trace-failed`), and the real-ray plots leave it out. Behind a front group, equal stop area is not
equal entrance-pupil area, so the bokeh brightness profile also carries the stop-to-pupil map: a fast lens can read
edge-bright on both sides of focus where entrance-pupil sampling showed spherical aberration's flip. Fields beyond a
fisheye's traceable chief have no aimed samples (`trace-failed`).

## Ray Sampling Policy

Lens data owns the baseline ray fans through `rayFractions` and `offAxisFractions`. `raySampling.ts` preserves
those arrays exactly for `normal`, then derives symmetric denser viewport-only samples for `dense` and
`diagnostic`. Use the helper from display/tracing hooks instead of mutating runtime lens data or adding
density-specific arrays to lens files.

For folded systems, `obstructionAwareRayFractionsForDensity()` scans usable pupil bands so visible on-axis/off-axis rays
avoid central blockers and annular mirror holes automatically. Do not work around a secondary obstruction by hand-editing
`rayFractions`; fix the physical blocker or `innerSd` data instead. `stopObstruction.ts` infers the annular stop
obstruction identically for stop display and sampling: authored `STO.innerSd` first, then folded central blockers and
annular mirror holes, ignoring ring blockers whose center stays clear.

`raySampling.ts` also exports `isHeavyLensForRayWork(L)` — the shared heaviness heuristic. `LensDiagramPanel`
uses it to downgrade interactive diagram ray density during slider drag; analysis modules use it to halve
pupil sweep / pupil-correction sample counts on heavy lenses regardless of interaction state. Reuse this
helper instead of reimplementing the criteria.

## Performance And Rollback

Focused benchmarks live under `agent_docs/benchmarks/` and run manually with `npm run benchmark:optics-rendering`. Each
plain run writes one JSON record under `agent_docs/benchmarks/runs/`, and `agent_docs/benchmarks/benchmark-report.md`
summarizes the latest records. The benchmark covers lens building, current-state layout, ray tracing, generic analysis
work, static SVG rendering, and aberration-panel data/rendering.

`--heavy` runs the seven-cell subset; `--memory` runs a scripted retained-heap session in a fresh child with
forced collections. They write single-commit records under `sessions/`, outside the full-matrix trend.
[Benchmarks](../benchmarks/README.md) owns commands, output policy and speedup evidence requirements.

The earlier baseline is retained in [Optics performance](../records/optics-2-stage-05-performance.md).

There is no old-engine selector or fallback stack. Rollback is an ordinary git revert or a focused fix with regression
coverage. The engine refactor gate is recorded in [Decisions](../decisions.md).

## Cardinal Elements

`analysis.ts` exposes `computeCardinalElements` and `computeCardinalElementsFromState` for the Tier 1 first-order overlay from the current focus and zoom state. It uses current
surface spacings, receives the visible `zPos`/image-plane positions from the diagram computation pipeline, and returns
all six cardinal points atomically plus EFL, BFD, FFD, Hiatus, and Total track spans. BFD starts at the last lens
vertex, so modeled rear plates count as back focus and a terminal aperture or flare stop does not move it. For ordinary same-index
photographic lenses, H/N and H′/N′ are marked coincident explicitly; non-unity image-side systems compute N/N′
independently. Axial folded reflective systems share the same paraxial transfer/interaction stepper with an enabled
reflect branch; folded systems with tilted image planes still return no cardinal result until a rotated-frame reporting
convention exists. The folded stepper restarts each surface in air, so any folded path that refracts into glass (Mangin
and catadioptric lenses) also returns null rather than a wrong result. Explicit orders can list surfaces a real ray only
passes outside of, so lifting that guard needs real-ray hit discovery for explicit orders too, not only index tracking.

## Off-Axis Geometry Policy

Use explicit naming:

- `computeOffAxisFieldGeometryParaxial()` - first-order/paraxial geometry for compatibility and comparisons.
- `computeOffAxisFieldGeometryScalar()` - current focus/zoom-aware geometry using solved chief-ray behavior.

Visible off-axis rays, chromatic off-axis rays, distortion, vignetting, pupil aberration, coma, and bokeh use the
state-aware solved-chief-ray path where current focus/zoom can move pupil geometry. Folded callers that need the stop
height use generalized stop tracing rather than sequential `stopAt`, and folded image-plane coordinates use the same
plane-normal intersection helper as sequential callers. Keep paraxial behavior only where the UI or test explicitly
needs first-order comparison.

## Perspective-Control Movement

Perspective-control optics use two frames rather than moving the complete diagram:

- The **camera frame** owns the fixed sensor plane and its orthonormal basis. For an axial sensor, `u` is camera `+x`
  (right), `v` is camera `+y` (down/meridional), and the canonical normal is `+z` (imageward). The camera grid and axis
  remain fixed.
- The **intrinsic lens frame** owns the prepared prescription, stop, first-order pupils, cardinal points, and other
  lens-local quantities. `PerspectivePose` maps points, directions, rays, and planes rigidly between the two frames.

Positive shift translates the lens toward camera `-y`, matching the UI convention that optical/SVG `+y` is down.
Positive tilt is the right-handed `Rx(+tiltDeg)` rotation about a camera-fixed line parallel to `x`, followed by the
shift translation. The sensor never follows either movement. `perspective/lensMovement.ts`, exposed by `perspective.ts`, clamps user movement to the declared
`perspectiveControl` capability and supplies the 2D display adapters over that same rigid pose.

### Pivot Contract

Every tilt-enabled `perspectiveControl` declaration has a `tiltPivot` in the camera frame. Its
`zOffsetFromImagePlaneMm` is a finite negative distance from the fixed sensor/image plane; negative is objectward. The
offset is authored from the canonical reference layout (`focusT = zoomT = aberrationT = 0`) and remains camera-fixed as
focus or zoom moves the lens groups. It must not be recomputed from the current rear vertex.

`basis: "mechanical-axis"` is permitted only for a directly sourced physical rotation axis.
`basis: "patent-principal-point-guidance"` means a patent directs the rotation center to a principal-point region, so
the stored canonical principal point is source-guided but is not a dimensioned or measured production hinge.
`basis: "rear-vertex-fallback"` means the canonical rear vertex supplied the deterministic reference because the
mechanism axis is unpublished. The latter is deliberately a geometry fallback, not evidence about the manufactured
hinge. Shift-only lenses omit the pivot. `createPerspectivePose()` rejects non-zero tilt without one; old standalone
display helpers retain a zero-offset compatibility fallback, but lens data and the physical trace path do not rely on
it.

### Exact Trace And Field Sampling

`createPerspectiveTraceContext()` binds one camera-anchored `PreparedOpticalState`, fixed sensor and sensor basis,
clamped movement, and pivot. Its cache key includes the complete prepared geometry, sensor, basis, movement, and pivot,
so shift- or tilt-only changes invalidate diagram and analysis results. The identity pose preserves the centered fast
path.

For active movement, a camera-space launch is transformed into the lens frame, exact-traced through the intrinsic
prescription, transformed back into the camera frame, and extended to the fixed sensor. Diagram rays therefore show
physical surface hits and fixed-sensor intercepts, not a rigidly transformed centered polyline. Chief rays are solved
against the moved stop center, including a channel-specific solve for chromatic fans.

The shared `FieldSample` contract keeps every requested point in input order and reports one of `usable`,
`outside-projection-domain`, `chief-unreachable`, `clipped`, or `missed-sensor`. It carries the requested normalized
sensor coordinate/point, camera- and lens-frame scene directions, zero-pose ideal, posed ideal, actual chief intercept,
solve diagnostics, and optional pupil bundle. Normalized sensor `(u, v)` uses `[-1, +1]` at the declared image-format
edges; authored `catalog.imageFormat` metadata is therefore required for perspective field sampling.
`perspective/fieldGeometry.ts` owns sensor UV conversion and the shared finite bounds check (normalized edge
allowance `1e-9`). Analyses use `sensorPointForUv`, which returns null for invalid metadata or UVs and delegates
coordinate arithmetic to `pointForSensorUv` with the context's fixed sensor basis. Field sampling keeps the
unchecked conversion so unavailable samples retain their requested coordinates.

Two field domains prevent analyses from accidentally changing the question while the lens moves:

- **Scene-locked** sampling holds an arbitrary camera-space scene direction fixed. Its zero-pose ideal point is the
  composition reference. Distortion uses this domain so movement-induced composition and residual optical distortion
  remain distinguishable.
- **Sensor-locked** sampling holds a physical point on the fixed sensor. The analytic posed-lens inversion is only a
  seed; a two-coordinate solve adjusts the camera scene direction until the actual moved chief reaches the requested
  sensor point through the moved stop. Blur, focus, bokeh, field aberrations, chromatic field behavior, vignetting, and
  apparent pupils use this domain.

Sensor-locked landings and their pupil rays use a physical format band of
`SENSOR_LOCK_FORMAT_TOLERANCE_MM = 2 * SENSOR_LOCK_RESIDUAL_TOLERANCE_MM` (0.00002 mm) beyond each half-dimension.
This keeps a converged exact-edge chief and its centre ray inside despite the sign of the solve residual. The band
also applies to focus/field fans, coma/bokeh bundles, vignetting active/zero pass counts, apparent pupils, and the
chromatic reference-channel fan. Requested UV bounds remain `1 + 1e-9`; scene-locked landings (including distortion
and chromatic non-reference channels at the reference scene direction) retain that normalized bound.

Sensor-locked chief results, including failed solves, are memoized in the trace context by exact sensor point,
projection scale and chief options (including channel). Context identity fixes the prepared state, pose, pivot,
sensor and frames; pupil quadrature and aperture do not enter the chief solve. Focus, vignetting, field aberrations,
chromatic reference locks and apparent pupils share these results, while retaining their own pupil bundles. Each
context also retains its separate zero-movement reference context with its own solve memo, so vignetting's center
and matched-field requests share zero-pose solves across calls without mixing them with active-pose solves. Distortion
remains scene-locked and does not substitute a sensor-targeted chief.

The **posed ideal** is not taken from a real trace. It maps the intrinsic ideal image point and paraxial exit-pupil
center into the camera frame, joins them, and intersects that line with the fixed sensor. This supplies a stable
composition baseline between the zero-pose ideal and the exact traced intercept.

### Analysis Metric Contract

| Family | Frame and interpretation during active movement |
| --- | --- |
| EFL, cardinal elements, Petzval, focus breathing | Intrinsic lens-frame properties. They remain available and are explicitly labeled as intrinsic. |
| Classical lens-axis spherical aberration and longitudinal chromatic aberration | Intrinsic lens-axis diagnostics. They are not presented as fixed-sensor movement effects. |
| Blur, best focus, and bokeh | Sensor-locked footprints and focus offsets measured from the fixed sensor along its canonical normal. |
| Field curvature, astigmatism, and coma | Sensor-locked tangential/sagittal focus and chief-relative spot metrics in fixed-sensor axes. |
| Chromatic field analysis | Sensor-locked focus, transverse color, field blur, and retained channel-specific fans in the fixed sensor basis. |
| Distortion | Scene-locked displacement in sensor `u/v`: composition = posed ideal - zero-pose ideal; optical residual = actual - posed ideal; total = actual - zero-pose ideal. |
| MTF | Signed sensor centerline along the frame's longer side for shift or tilt. Tilt requires geometric MTF. Only pure shift supports radial maps. |
| Vignetting | Sensor-locked area-weighted aperture survival and transmitted flux. Active/zero comparisons use the same signed sensor coordinate and never renormalize to the active center. |
| Pupils | Intrinsic EP/XP centers and sizes stay in the lens frame; their posed centers are rigid references. Field-dependent apparent pupils come from solved chief/bundle lines and report displacement in the fixed sensor basis. |

Movement-aware reductions preserve mechanical pupil weights separately from Beer-Lambert transmission. Sensor-relative
focus uses planes parallel to the fixed sensor; a positive normal offset follows the canonical sensor normal and a
negative offset is lensward.

Fallbacks must be honest. While movement is active, no ray-based section may silently reuse centered-lens results.
Intrinsic sections stay visible with intrinsic labels. Unsolved samples retain their requested coordinate and explicit
status, and an unsupported section is suppressed by the per-section availability registry. Active full traces through
generalized/folded paths fail closed with `PerspectiveTraceUnsupportedError` rather than falling back to sequential
math.

### Movement Limits

The perspective-control model supports one vertical lens translation (`shift-Y`) and one meridional tilt about camera
`X` (`tilt-X`). It does not model horizontal/independent XY shift, swing/tilt about `Y`, mechanism rotation, separately rotated shift and tilt axes,
or a complete mechanical linkage. The sensor remains fixed and untilted. Full perspective-control tracing is limited
to sequential optical paths; folded/generalized perspective-control systems are unsupported and remain guarded.

## Lens-Group Movement

`analysis/summary/groupMovement.ts` infers display groups from `RuntimeLens.groups` and falls back to construction groups when annotations
are absent. It samples prepared focus and zoom geometry, applies the same camera anchoring used by
the viewer, and reports each group center as a signed axial position relative to the fixed focus plane (`0` on the image
side, negative toward the object side). The overlay consumes these pure profiles; do not move the calculations into
React components or `buildLens()`.

## Published Stations

`publishedStations.ts` answers which authored stations the source tabulates. V2 authors `zoom.stations[].published`,
`.publishedFocus`, `focus.published` and `focus.conjugates`; see
[Published Stations](../../src/lens-data/LENS_DATA_SPEC.md#published-stations). The helpers read these canonical
records from `L.source` and return slider coordinates: zoom station `i` of `n`
at `zoomT = i / (n - 1)`, focus keyframe `j` at the authored `focus.keyframes[j]` coordinate.
`publishedStationGrid()` works on lens data alone and can return no published focus rows. In that case
`nearestStationInGrid` returns `null` and `nearestPublishedStation` throws. The `L`-taking helpers add focal lengths,
wide-open f-numbers, distance labels, snapping and the reasons a lens offers few stations. Nothing here feeds
tracing. `buildLens()` does not normalize the field onto `RuntimeLens`, and aberration-control keyframes are not
stations: any non-neutral setting is off-station.

## Analysis Requests, Context and Jobs

`analysis/request.ts` builds one frozen `AnalysisRequest` from current controls outside `buildLens()`. It carries
`preparedGeometry`, dynamic EFL, entrance-pupil and physical-stop semi-diameters (mm), chromatic channels, optional
field geometry, optional perspective trace context and its pose, quality, sampling and trace capture. Geometry and
perspective tracing share their existing immutable owners and solve caches; field geometry, aperture, sampling and
sampling arrays are frozen snapshots. Channels and capture describe the shared defaults (R/G/B/V and `diagnostics`); families retain their physical trace policies.

Request interning compares prepared geometry and perspective trace context by object identity, then aperture, EFL,
field values, quality and sampling by exact value (`Object.is` for numbers, including array entries). A fresh params
object or equivalent field/sampling arrays therefore reuse the request. The history is an LRU of two requests per compiled lens for two recent compiled identities. This short history
retains adjacent interactive/settled renders without retaining an analysis control sweep. No rounded or serialized
control key participates in request lookup.

Internal analysis kernels pass the same request through their call chains, including shared real-ray, coma,
field-curvature, chromatic, distortion and pupil helpers. Calls between analysis helpers do not reconstruct positional
`RuntimeLens`/surface-position/control lists. Derived field geometry, prepared ray adapters, channels, pupil samples
and independent intercept planes may accompany the request; pure numeric reductions remain state-free.
Geometry-only off-axis, chromatic image-plane and pupil-baseline helpers take `PreparedGeometry`.
`computeOffAxisFieldGeometry` is the projection-aware implementation; its `Scalar` and `Paraxial` variants retain
their narrower launch/reference contracts. The AST guard in `opticsArchitecture.test.ts` rejects runtime-lens
parameters paired with separate state controls throughout centered and perspective analysis implementations.

Group movement's `buildPoint` and `anchoredSurfacePositions` accept the request plus the focus/zoom coordinates
being swept, preparing those states through the existing bounded geometry cache. Bokeh's `buildBokehTraceContext`
similarly varies focus and retains its already-created varied request for all fields. Neither allocates requests
inside field/ray loops. `focalLengthAtZoomT` and `zoomSamples` use only numeric station tables. Existing cache
owners, exact keys, bounds and memoized context identities remain unchanged.

`analysis/analysisContext.ts` weakly memoizes one lazy context per request identity. Sibling tabs and subsequent
renders share the same computed results; request-history eviction releases the cache's ownership, while a live caller
can continue using its request/context. `cacheKey` remains a lazy diagnostic description for existing consumers and
is never read by the memo. Benchmark jobs explicitly copy the frozen request to obtain a fresh context, so they
continue timing actual work rather than cached answers.

With a worker, `AnalysisDrawerContent` builds no main-thread context: the worker keeps one context per slider state
(two most recent) and tabs read its accessors through `useAnalysisJob`. Without a worker the drawer memoizes the
request from its held optical snapshot, then memoizes the context on that request. `usePreparedAnalysisState` gets stable geometry from the prepared-state cache; `useLensComputation` keeps
field and perspective objects stable with `useMemo`. The small request history also absorbs equivalent scalar or
field snapshots when React rebuilds the drawer's inputs. A new perspective trace identity intentionally creates a
new request, since its trace functions and solve cache belong to that object even if its diagnostic key matches.

The summary family lives in `analysis/summary/`, exposed through `analysis.ts`. Summary, cardinals, current EFL,
breathing series and group-movement profiles take `AnalysisRequest`. The summary job table key is unchanged but now
takes the request directly; `OpticalSummaryTab` creates/reuses a request and lazy context without a prepared-job
fallback. Spherical aberration, SA profile, blur character and best focus also take requests through the unchanged job
keys. Field curvature, its chromatic bundle, coma, distortion, vignetting and pupil aberration also take requests,
including field geometry and sampling. Bokeh and chromatic LoCA/lateral color/fans also take requests. The job registries bind requests directly; no centered job takes a prepared-state or RuntimeLens signature.
Perspective focus/bokeh/best focus, field curvature/astigmatism/coma, chromatic, distortion, vignetting and pupils
remain under `perspective/analysis/` and consume `AnalysisRequest`. Their options override field/channel/pupil sampling only;
both aperture radii and the shared perspective trace context come from the request. `perspectiveAnalysisJobs.ts`
binds the same request directly to all six lazy jobs; no perspective family options duplicate aperture or pose.
Intrinsic pupil references also take the request. Image-space ray reductions still accept their physical context
or ray inputs; only the aperture resolver takes a request. Vignetting uses the original trace context and its
`zeroMovementContext()` for active/zero matched fields and the zero-center reference, preserving both solve memos.
Distortion keeps scene-locked vertical/grid sampling with deliberately null sensor solves. Chromatic
locks the reference channel to the sensor and traces other channels at that shared scene direction: only the
sensor-locked reference uses the physical format band, while scene-locked channels retain strict format bounds.
`perspectiveAnalysisSampling.ts` owns the unchanged signed drag/settled policy separately from job dispatch, so
request-facing leaves can use it without a cycle. The unchanged equal-area disk quadrature lives in
`perspective/analysis/shared.ts`, re-exported by vignetting for existing callers. Explicit standalone quadrature
retains its existing defaults.
The moved Bokeh, Coma, Aberrations, Chromatic, Distortion, Vignetting and Pupil panels key their jobs on the live request,
including pose/pivot, focus and aperture; Summary uses the same request/context for fixed-sensor focus. Moved Chromatic also
uses that request for the separately labelled intrinsic lens-axis LoCA. No moved section falls back to centered results.
The sensor-solve cache remains owned by the original perspective context and shared across families.

Centered and movement-aware jobs retain their numerical kernels, sampling defaults and section-availability guards.
Finite-only availability is enforced in `AnalysisDrawerContent.tsx` and in the computation entry points for the
[guarded analysis tabs](../decisions.md#standing-maintainer-decisions). The drawer leaves those tabs selectable and
shows “Not available for finite-focus lenses yet: this analysis traces an object at infinity.”

Canonical cardinal and EFL math remains in `first-order/`. Request-facing cardinals accept optional camera surface
z and image-plane overrides, including the folded reflective path. The breathing series preserves its 21 regular
samples plus endpoints/current-focus insertion and intentionally uses zero aberration, matching the original chart.
Current EFL retains the cached infinity value and zoom-station interpolation at infinity and default aberration.
The finite-only baseline, `farEndEFL`, traces row 0 at the current zoom and default aberration. `eflAtFocus`
remains the compatibility entry for perspective field geometry and public layout/optics consumers; these lower-level
owners must not depend on requests. Group availability/inference still accept runtime lenses for diagram controls,
comparison sliders and published-station eligibility; only profile computation takes a request.

## Aberration Analysis

The request-facing spherical family lives in `analysis/aberration/spherical.ts`, with weighted best focus in
`analysis/aberration/bestFocus.ts`. Public entries are exposed through `analysis.ts`. The SA tab hook creates/reuses one request and lazy context from the
supplied state and both apertures. Its standalone path preserves supplied surface coordinates with
`stateWithZ`; a supplied prepared state or context remains authoritative. Blur character reuses the context's SA
result. Null-result cache behavior, ghost/clipping rules and ordered profile fractions are unchanged.

On a folded annulus, the spherical profile measures longitudinal focus across the transmitted zones relative to
the area-mean reference zone's axial focus. The headline is the outer transmitted zone's shift from that same
datum. Virtual or parallel rays without a usable focus leave the zonal result unavailable.

Best focus deliberately recomputes its own full layout from the request's controls, rather than using camera-anchored
request coordinates. It preserves the transmission-weighted least-squares reduction and nominal-layout image-plane
fallback for insufficient hits. Bokeh reuses that solver with each preview state's own layout.

Shared coordinate, real-ray and focus reductions, off-axis bundle helpers and result types live in
`analysis/aberration/{shared,offAxis,types}.ts`. These lower-level leaves accept explicit ray/runtime inputs by design. Pure radial-profile and brightness-classifier reductions live in
`analysis/aberration/radialProfile.ts`, shared by spherical, bokeh and perspective focus.

Field curvature and astigmatism live in `analysis/aberration/fieldCurvature.ts`, exposed through `analysis.ts`. `computeFieldCurvature(request, chromatic)` retains its single-result
boolean contract; `computeFieldCurvatureBundle(request)` shares the monochrome base before adding ordered
R/G/B/V focus shifts. The family owns `summarizeChromaticFieldFocus` and its types, preferring usable curve
samples over named fields. Parabasal tangential/sagittal focus, real-ray diagnostic focus and the Petzval
reference remain distinct. Both the aberration hook and Chromatic tab reuse the context request or construct
one from their supplied geometry, apertures and field inputs. The UI selects the field-aberration section through
the per-section registry.

Clear folded stops retain parabasal and real-ray solves. On a folded annulus, tangential focus is the meridional
reference pair's crossing and sagittal focus comes from the matched sagittal rays crossing the meridional plane. Both use the
same zone's axial focus as the datum and account for image-surface sag. The annulus-zone chart omits parabasal
curves. An incomplete pair ends the usable branch, parallel rays have no finite focus, and an unusable full-field
sample leaves the edge result null. The folded Petzval reference sums `(1/n − 1/n′)/R` in design encounter order
at the current state, using signed indices. The diagram's Petzval badge and overlay use the build-time
`RuntimeLens.petzvalSum` on refractive lenses. On folded lenses the badge is hidden and a saved open overlay refers to
Field Curves where available.

Coma lives in `analysis/aberration/coma.ts`; its meridional, sagittal, compact-preview,
point-cloud and aggregate entries take requests. The aggregate shares chief-relative field geometry
and pupil samples across its diagnostics. Pupil samples are aimed at the real stop (see [Pupil Convention](#pupil-convention));
a sample's `clipped` means vignetted and `unaimedReason` names an unaimed one, which every result counts separately.
A whole annulus pair centres obstructed-stop coma at its mean landing. Folded fan and spot counts report
obstructed and off-path rays separately from clipped rays, and fan lines break at missing samples. The annular
fan derives its odd and even components from a matched equal-radius pair. A point-cloud field's centroid, RMS
radius and the radii enclosing 50 % and 80 % of its traced energy come from `computeSpotMetrics`
(`analysis/aberration/spotMetrics.ts`): geometric, weighted by each ray's pupil area, and null below ten usable
rays. The tab prints the two enclosed-energy radii for the outer field on sequential lenses only. The Coma tab reuses the context's
request for default sampling. A custom detail field creates a distinct request using the supplied apertures and field,
with the detail fraction retained in the memo dependencies. Standalone calls preserve supplied
surface positions with `stateWithZ`. Every centered family consumes requests.
Implementation leaves import lower-level engine sources directly, never cycle-sensitive public barrels such as
`optics.ts` or `analysis.ts`.

Sign convention: negative spherical aberration means undercorrected; positive means overcorrected. Keep copy, tests, and
primers aligned to that convention.

## Distortion

`analysis/distortion/distortion.ts`, exposed through `analysis.ts`, takes `AnalysisRequest` and computes:

- `computeDistortionCurve()` - center-to-edge samples with independent ray validation. On the ordinary sequential path,
  the shared inversion selects the first neighboring table nodes straddling the target and evaluates the legacy first
  midpoint, retaining its non-finite rejection or in-tolerance acceptance. Otherwise it seeds by inverse linear
  interpolation inside the half selected by that midpoint, then refines with safeguarded Illinois secants. The scalar
  inversion uses its existing field endpoints in the same way.
  Both use a strict 1e-4 mm success tolerance. After eight evaluations (including the first midpoint) without
  convergence, or a non-finite secant height, they discard that progress and replay the original pure bisection from
  the original bracket, with its 40-step cap and return values. Out-of-range targets retain their existing failure
  paths. No global monotonicity rejection is added: a later valid bracket remains usable after an earlier height jump.
  Each returned ray must complete and reach its own target within that tolerance; invalid samples are dropped,
  and later valid samples remain. An earlier failure or height jump does not exclude a later field. The corner
  is unavailable only when its own inversion has no valid ray. Retained samples keep their requested target heights
  and normalization; solved angles are judged by their forward image-height residual, so derived distortion values
  can move within the inversion criterion.
  The analysis field limit also uses this lookup and retains its exhausted-iteration fallback. Replaying pure
  bisection keeps the legacy field limit and target grid at trace discontinuities where no root exists. The first
  midpoint retains its legacy trace-failure flag; discarded secant probes do not leave sticky failures. Trace
  diagnostics are observed on rays already traced; only a 40-step fallback needs a final height check. A distinct format-corner
  target for rectilinear curves is checked independently when needed, including the raw field if the analysis field
  stops short. Fisheye Edge reporting keeps the historic last bracketed target. Ordinary
  design/aperture limits retain Edge reporting; no earlier failure vetoes a corner ray that reaches its target. No continuity scan or
  synthetic last-valid endpoint is used. Chief-solve fallback discontinuities remain independent of this per-sample validity guard. Scalar rim continuation,
  and vector aperture clipping are retained. Residuals use the declared
  rectilinear/equidistant/equisolid projection; vector chief launches remain supported.
- `computeDistortionFieldGrid()` - traced 2D chief-ray field grid. The internal `resolveDistortionGridLaunch`
  helper forks on `reference.projectionReference.kind`: rectilinear uses the image-space Cartesian sampler +
  inverse-map; fisheye kinds sample angular Cartesian and forward-map through
  `projectionLaunchVectorForFieldAngles`. Cells inside the slope cap use the slope/skew path; out-of-domain angular
  cells trace through `computeBoundingSphereVectorFieldLaunch` + `traceSkewRayVector`.
- `computeDistortionReference()` - near-axis reference setup; picks the projection reference from
  `L.projection.kind` via `distortionProjectionReferenceForLens()`.

Rectilinear ideals are `scale × tan`, with the scale from a near-axis real chief-ray probe. When
`isInfinityFocus(lens, focusT)` is true, the tangent is that of the object-space chief-ray angle. At finite focus it
is the paraxial entrance-pupil tangent of the chief ray's object point, taken on the paraxial object plane conjugate to the current image
plane (`paraxialObjectVergence`), so the ideal is that point's paraxial image, magnification × object height. The field
grid's circle ends at the object point of the half-field chief ray, where the curve ends, and the grid rescales each
cell's slope launch so its chief ray starts from the cell's object point. Pupil aberration moves the real
chief ray off the paraxial pupil centre, so `scale × tan(theta)` is an infinity-conjugate reference that misreads
close-focus distortion by several percent on wide-angles. Fisheyes keep their declared mapping at the object-space angle
and folded paths keep the infinity reference.

On long macros the entrance pupil recedes through infinity near 1:1 and returns beyond the object, so a positive field
lands above the axis instead of below it. The sequential inversion searches on the side its table leaves the axis, the
reference's `heightSign` puts ideals and grid launches on that side, and the scale probe's launch height is capped at a
share of the front semi-diameter. Never assume chief heights are negative.

For folded and centrally obstructed paths, `prepareCompleteImageHeightBranch` owns the common boundary used by the
curve, grid and both height inversions. It stops at the first incomplete reference or loss of monotonicity. At
an obstructed stop the near-axis plate scale and real heights use zone-mean landings. Inversion uses the active
stop radius. The grid solves an angle from the ideal radius and scales the image vector by real over ideal radius.

The Distortion and Breathing tabs report breathing from the folded cardinal solve, or explain when the solve is
unavailable. On sequential paths, state EFL reads the build-time value at infinity focus with default aberration.
At every folded state, EFL uses the design encounter-order cardinals when supported and the build-time EFL or zoom
table otherwise.

The per-field pupil correction sample count halves on heavy lenses via `isHeavyLensForRayWork`. Both public jobs
read optional precomputed field geometry from the request; the reference helper is private. The job-table keys and
context accessors remain unchanged. The context forwards request sampling to the curve, but deliberately uses default
grid sampling even when quality or custom sampling overrides are present. Direct grid requests retain their sampling
overrides. `DistortionTab` requests both results through `useAnalysisJob`; standalone it memoizes a request from its
prepared state and all used controls. Its separate moved-content component continues to
use perspective analysis.

## Vignetting

`analysis/vignetting/vignetting.ts`, exposed through `analysis.ts`, takes `AnalysisRequest` and computes OpticStudio's
two field analyses on one lattice on the stop per field. `vignettingStopLattice(n)` (the shared `stopLattice`, also
the MTF's) keeps the cells of an n × n grid
(`BEAM_GRID_CELLS` = 64 across the stop's diameter; `vignettingPupilSampleCount` overrides it, at least 4) whose centre
lies in the unit disc, at coordinates (2k + 1 − n)/n so mirror columns are exact negatives. Each field launches the
lattice through `prepareAimedStopLattice`, the MTF's own aimer (see [Pupil Convention](#pupil-convention)), and traces every aimed ray with
every aperture checked; on a meridional field of a system `mirrorSymmetricAboutMeridian` accepts, the +px half is
traced and the −px half mirrors it. Field spacing is unchanged. `computeVignettingField(request, fraction)` returns one
field's rays, per-cell flags, direction cosines and cosine-space areas, with its exit pupil, image point and
reference sphere; `computeVignettingCurve` returns the tab's curve and the reason a state has none, tracing the exit
pupil once for all its fields. `exitPupilZ`, `referenceSphere` and `referredDirection` are exported pure functions, so a
cross-checker can restate Rimmer's sum from a field's cells.

- **Object distance.** Away from infinity focus a refractive path's rays leave the field's object point
  (`finiteObjectFieldForChief`): where the field's solved chief ray meets the paraxial object plane conjugate to the
  current image plane, the plane finite-focus distortion uses. A chief ray crosses the stop centre at any object
  distance, so the field angle, half field, image height and exit pupil are those of the infinity launch and only the
  beam around the chief changes. Aiming scales by `axialFanSemiDiameter`, since the entrance pupil can recede to
  infinity. The launch stays collimated for a lens or zoom station without focus travel (its solved conjugate is print
  rounding; `hasModeledFocusTravel` is the focus control's own test), for an object past
  `COLLIMATED_OBJECT_DISTANCE_MM`, and where the spacings bring no real object into focus. Folded and annular paths, and
  the moved-lens analysis, are collimated at every focus. A curve traced from infinity at close focus gives the reason in
  `infinityObjectReason`; the tab, Field Map and comparison views show it, and a comparison gives no difference between
  curves traced from different objects. Finite-only lenses stay behind their
  [guard](../decisions.md#standing-maintainer-decisions).
- **Vignetting** (`unvignettedFraction`): the share of the lattice's samples that reach the image, as OpticStudio's
  Vignetting Diagram counts rays. On ordinary sequential paths it is geometric (no absorption or coating loss),
  absolute and at most 1; the axis reads
  below 1 only where an aperture clips the axial beam. Blocked samples, and full traces `traceRayClassification` calls
  blocked (a rim, total internal reflection, a proven aperture miss), count as vignetted. Unaimed samples and full
  traces it calls failed, or that leave the last surface backward, are left out of both counts and counted
  (`unaimedCount`, `failedCount`); a field where together they exceed `VIGNETTING_MAX_UNAIMED_SHARE` (1 %) of its
  lattice has neither figure (`too-many-unaimed`, or `too-many-failed` when failed samples are the larger share).
- **Total internal reflection.** It vignettes on both sides of the stop. An aimed ray reaches the stop (traced there
  without aperture checks), so total internal reflection in its full trace is after the stop; ahead of the stop the
  aimed launch takes it as a block at the reflecting surface, so a sample whose solve fails on a totally reflected step
  is `blocked` there. Either way the sample counts as vignetted.
- **Relative illumination**: Rimmer's method, as OpticStudio computes it. Each transmitted ray is referred to the image
  point through the reference sphere (Rimmer's Eq. 3): its (L, M) are the direction cosines of the segment from its
  crossing of a sphere centred on the chief ray's image-plane point, through the chief ray's crossing of the exit-pupil
  plane, to that point. The exit pupil is the state's own: where the real chief ray of a field at 1 % of the half field
  crosses the axis in image space, at the current focus and zoom (an interpolated station table crosses the pupil's pole
  between zoom stations). A cell contributes n′² · bulk transmission · |det J| · cell area, J the Jacobian of
  (px, py) → (L, M) by finite differences between transmitted neighbours (central, one-sided at the beam's edge, and
  borrowed from the nearest cell along the other axis where a cell has no transmitted neighbour along one, never across
  a cell that does not transmit). The field's
  sum over its beam is divided by the axis's. Taking each ray's own exit direction instead reads a field that focuses
  off the image plane as brighter (a singlet with field curvature rises above 1); the referred cone is the exit pupil
  as seen from the image point. The chief ray that names the image point is traced without aperture checks. Where
  the exit pupil lies beyond the image plane the pupil-side crossing comes after the image point; the referred
  direction is oriented along the ray either way.
- **No figure, with a reason.** A field whose cell map folds or collapses in cosine space (a transmitted cell's oriented
  area reversed, or below `RIMMER_MIN_CELL_AREA_RATIO` of the median), whose rays do not localize at the image point
  (a transmitted ray more than `RIMMER_MAX_REFERRED_DEVIATION`, 5 %, from its referred direction: its transverse
  aberration over the exit-pupil distance, OpticStudio's stated assumption), whose transmitted ray misses the reference
  sphere, or whose beam has a cell with no neighbour in its row and column has no relative illumination. Nor has a
  field whose unaimed or failed samples beside its beam (the row or column neighbour of a transmitted cell) exceed
  `RIMMER_MAX_UNRESOLVED_SHARE` (0.35 %, the lattice's convergence band: doubling the lattice moves no benchmark
  field's RI by more than 0.0035) of its transmitted cells (`unresolved-in-beam`). Each such sample's share of the sum
  is unknown; up to that share the figure stands and can read low by up to about it (high by the axis's). The bound
  counts the samples next to the beam, not further ones behind them. Their missing area, estimated from their
  transmitted neighbours, is 0.96–1.12 times their count share on the catalog's 14 fields where they occur (default
  state, 64 cells, computed with the refusal off). A bounding-sphere field suppresses the curve.
  Each refusal carries a reason, and the chart breaks at a field without a figure.

The independent `vignettingPath` gate accepts coaxial mirrors, blockers and annular surfaces with a forward-facing
axial image plane. Only transmitted design-path rays contribute, with the encounter-prefix rule under
[Obstructed Stops](#obstructed-stops). The folded or annular curve divides the transmitted count by the traced
axial open beam, so its axis reads 100 % when available. The obstruction readout gives the nominal blocked area
fraction and the axial fraction of the full stop lattice that transmits. At an obstructed stop the annulus
reference sets the sphere centre and its bisector places the exit-pupil crossing. Relative illumination follows
the actual final leg, including a returning beam.

The job table and lazy context accessor dispatch the request directly. `VignettingTab` requests its curve through `useAnalysisJob`; standalone it memoizes a request from the
prepared geometry, both aperture radii and field geometry. Dynamic EFL is unused by
this family. The separate moved-content component uses perspective analysis.

## Pupil Aberration

`analysis/pupils/pupilAberration.ts`, exposed through `analysis.ts`, takes `AnalysisRequest` and provides
`computePupilAberrationProfile()` (entrance pupil z-shift per field angle from the
solved/paraxial chief-ray launch ratio), `computeExitPupilAberrationProfile()` (exit pupil z from full-system chief-ray
back-projection), and `computeBothPupilAberrationProfiles()`. At a clear stop the combined helper shares one per-angle
chief-ray solve across both pupils. At an obstructed stop the exit pupil uses a separate annulus-pair pass. Prefer
the combined helper in UI code. All read optional precomputed field geometry and the pupil field-sample count
from the request, retaining the 17-sample default.
Exit-pupil back-projection uses vector chief rays when available; entrance-pupil correction ratios remain tied
to finite slope launches and fall back to neutral correction when no scalar reference exists.
On a clear folded stop, the Gaussian baseline and chief-ray back-projection share the image vertex and final
propagation direction as their longitudinal frame.
On an obstructed stop the exit-pupil profile leaves a missing sample when the pair is incomplete. The plot
breaks there, its maximum uses measured samples, and the tab and comparison overlay report the missing reference.

The job table and lazy context accessor dispatch the request directly. `PupilAberrationTab` requests the paired result through `useAnalysisJob`; standalone it memoizes a request from prepared geometry
and field geometry. Its standalone request leaves sampling
unset and uses zero for the unused dynamic EFL and aperture radii; context requests retain supplied quality sampling.
The kernels still reconstruct their own full layout, preserving pupil baselines independently of camera-anchored
request coordinates. The moved-content component uses perspective analysis, with availability from the section
registry. For finite-only lenses, the Pupils tab keeps the paraxial pupil readouts and suppresses the angular profiles.

## Field Map

The Field Map tab draws field measures across the image frame: one as contour rings, one as a color fill. It computes
no optical value of its own. Every analysis here returns one value per field height, so a measure's map is its tab's
curve revolved about the optical axis and clipped by the declared format rectangle (`analysis/fieldMap/`).

- `radialProfile.ts` holds a curve against image-plane radius. Nodes are a result's own samples, unchanged; the value
  between two nodes is linear, as the charts draw their lines, so a contour sits where the tab's line crosses the level
  (`contourRadii`). A sample without a value breaks the profile and the map hatches that span.
- Contour levels are round values of the displayed unit (`fieldMapContours`). The Detail control sets their spacing:
  labelled index lines, and at the finer settings unlabelled lines between them, as on a topographic map. Every line
  is a level the profile is read at, so more detail adds no values.
- The color fill is a smooth ramp or, with Shading set to Bands, flat bands (`fieldMapBands`). Bands cut the measure's
  color scale, not the profile's range, at round values, so a bounded measure keeps the same bands on every lens; each
  band takes the ramp's color at its middle value, and Detail sets the band width. A value on an edge belongs to the
  band below it (`fieldMapBandAt`).
- Palette picks the fill's colors (`fieldMapRamp`): the theme ramps or one of the theme's `fieldMapPalettes`. Scale
  sets what a bounded measure's colors span (`fieldMapDomain`): its full scale, so lenses compare, or this lens's own
  range, which spends the whole palette on the variation across its field. The legend says when colors are fitted,
  and neither choice changes a value.
- The reading is a probe (`FieldMapProbe`: radius, direction, pinned) the tab holds for every map on screen. Hover,
  tap, sideways drag or the arrow keys set it; a click or tap pins it so it survives the pointer leaving. Each map
  labels the point with its own layers' values, and the readout under the maps is the announced copy. The map keeps
  `touch-action: pan-y` so a vertical swipe still scrolls the drawer.
- `frameGeometry.ts` resolves the frame from `catalog.imageFormat`. A lens without a declared format gets no
  rectangle and is drawn as its image circle to the last sampled field; it is never assumed to be full frame.
- The measure adapters live with the tab (`components/display/analysis/fieldMap/fieldMapMetrics.ts`) and read each
  result through its tab's own selector: `fieldSeries`' `curveValue` for MTF, `astigmatismPlotFields` and
  `fieldCurvaturePlotFields` for real-ray astigmatism and focus, the vignetting and distortion curves' samples, and the
  lateral-color fields' spread. `useFieldMapLayers` requests each job with the tab's
  request, only while a selected measure reads it, and builds the MTF request with `useMtfChartRequest`, shared with
  the MTF tab. An MTF layer stays behind the MTF tab's data warning.
- Availability is each measure's own section rule (`analysisSectionAvailability`). A cylindrical image surface has
  no map, since its field is not radial.

`useAnalysisSession` opens the Field Map on folded lenses with an axial image plane, and the layers follow the
availability of their own sections. Folded vignetting preserves the tab's measured image heights on Distortion's
complete reference branch and uses Distortion's traced knots with interpolated values within each metric's coverage.
The MTF layer uses the MTF tab's chart request and convergence rules, including geometric fallback for a diffraction
preference on supported folded paths and the tab's short-field reason.

Shift keeps the lens symmetric about its own axis, which lands off the frame centre (`fieldMapShiftGeometry`).
`shiftProfiles.ts` takes the moved tab's analysis for the request (its vertical sensor samples) and adds six sensor
points on the line to the farthest corner through the same function and sampling plan
(`computeFieldMapShiftVignetting`, `…FieldCurvature`, `…Chromatic`, each a context accessor that reuses the moved
tab's memoized result). Samples are placed by distance from the axis landing point, so samples above and below the
axis fold onto one profile. Focus and color analyses keep only rays and channels that land inside the format, so a
sample on the boundary is measured from a clipped fan and is left out (`FIELD_MAP_SHIFT_EDGE_INSET`); vignetting
samples run to the corner. Shifted MTF uses its radial frame request with the same convergence and gap rules
as the MTF chart. Moved distortion is scene-locked. Tilt has no map.

## Bokeh

`analysis/bokeh/bokeh.ts` takes `AnalysisRequest` and traces circular pupil bundles, aimed at the real stop, at
infinity and near focus.
`computeBokehPreviewPair()` shares the single-preview kernel with `computeBokehPreview()`.
`computeBokehFieldFootprint()` returns the per-field point cloud, surviving pupil footprint and radial blur profile;
`buildBokehDensityGrid()` derives a grid from that cloud. Radial profiles and brightness classification are shared
pure reductions in `analysis/aberration/radialProfile.ts`; best focus is owned by `analysis/aberration/bestFocus.ts`.

The job table and context retain the `computeBokehPreviewPair` key. `useBokehPreviewData` reuses the supplied
context request or builds a request from prepared controls and both aperture radii, then memoizes its context/result.
Each pair recomputes separate infinity, near, view and complementary-focus layouts, sharing identical focus states
within the pair; it never traces the current request geometry twice. Field geometry is recomputed at each focus state,
and the standalone field-footprint entry keeps its default sampling independently of request sampling.
Moved Bokeh uses the request-facing perspective focus analysis.

The traced image-plane point cloud is the source of truth; radial profiles are derived summaries. Off-axis bokeh
footprints use projection-aware field geometry and vector launches for fisheye/past-cap fields when available.
Folded tiles use design-path rays and re-land the field reference on the tile's sensor, using both rays when the
stop is obstructed. On a folded annulus, brightness character comes from equal-area stop samples of the
transmitted annulus. A parallel beam or side-facing plane can still give a nominal-plane footprint, with no
axial best-focus fit.

Each displayed bokeh point uses `equalAreaSampleWeight × ray.transmission`. Reference and near-focus planes use the same
transmission weights in their least-squares best-focus solve. The pupil-footprint inset deliberately retains the base
equal-area weights so its centroid and shift radius remain mechanical diagnostics; absorption changes photometric
density, not the reported pupil position. Point and pupil reductions guard zero total weight and return empty results
rather than usable structures containing non-finite metrics.

## Chromatic Analysis

`analysis/chromatic/analysis.ts` owns longitudinal chromatic focus (LoCA), lateral color and the combined summary;
`analysis/chromatic/rayFan.ts` owns the on/off-axis fans. All take `AnalysisRequest`, exposed through
`analysis.ts`. Channels normalize into R/G/B/V order, with G as reference when requested and the first channel otherwise.
The combined summary forwards request field geometry to lateral color; the fan intentionally recomputes its own field
geometry. Lateral color traces each channel's own chief ray (`computeOffAxisChannelFieldGeometry`, solved through the
stop's centre at that channel's indices) at the field angle the channels share; the reference channel's solve is the
channel-less one to the bit. The off-axis fans start from the one channel-less chief ray of `computeOffAxisFieldGeometry`
and aim each channel's samples at the same stop positions at that channel's indices; LoCA and the on-axis fan aim each
channel's zones the same way.

One zone rule (`selectChromaticZone`, `chromatic/zoneSelection.ts`) serves LoCA, both analysis fans and the diagram's
off-axis fan (`chromaticSpreadFromRays`). The zone is chosen from all four channels (`CHROMATIC_ZONE_CHANNELS`),
whichever are requested: the outermost candidate all four pass, and only when none does the first that two pass. The
requested channels' spread is read at that zone (`requestedZoneChannels`), so toggling channels never moves it and a
subset's spread never exceeds a larger set's; hidden channels are traced for the choice (off axis, the diagram traces
them without drawing them). Requested channels the zone leaves out are listed in the spread's `omittedChannels` (and
LoCA's result) with a reason: `vignetted`, `no-axis-crossing`, `unaimed`, or `untraced` (the display sampler has no
ray). In LoCA and both analysis fans, a fraction an unaimed ray falls on ends the search; the ray is recorded as
`searchEndedBy` on the spread and, for the fans, `ChromaticRayFanAnalysis.searchEnds`, so a fan with no spread still
says why. Fan fractions are searched by magnitude, positive side first. Every readout states a left-out channel and an
unaimed end (`formatChromaticZone`: "0.90 R, R–G; B vignetted; search ended at 0.85 R: V unaimed (stop unreachable)",
"EP" for the diagram fan, which samples the paraxial entrance pupil). Lateral color has no zone to choose: each field
lists `omittedChannels` (`unaimed` with no chief solve, `vignetted` when the chief clips), the maximum
(`maxLateralSpreadMm`, `maxLateralFieldFraction`, null when no field compares every channel) is over the fields that
compare every channel, and the tab names each field it leaves out with its partial spread. A chromatic field-focus field
needs every channel's finite focus. The moved-lens chromatic maxima name the channels missing at their field. A LoCA
search that ends before any zone returns null without the reason. LoCA is a real-ray zonal figure: OpticStudio's single
axial-colour figure is the paraxial Chromatic Focal Shift, and its real-ray counterpart is the longitudinal aberration
curve across zones. The fans report `unaimedRayCount`. LoCA retains its authored folded image plane, while the fan uses
the current folded focus plane.

At an obstructed stop, lateral color compares the pair-mean heights at each wavelength using common field angles,
stop targets and image datum. A field with an incomplete pair is left blank. Folded axial color uses a common
longitudinal datum and, when its default marginal zone clips on an obstructed stop, searches the axial interval
transmitted by all channels. Folded fans classify design-path rays and break at missing samples, with markers for
isolated samples. The on-axis fan plots image height in mm. Off axis it plots displacement in µm about the
reference height, or image height in µm if that reference is absent.

`ChromaticTab` reuses one request/context for its centered summary, fans and the chromatic field-focus bundle owned by
`analysis/aberration/fieldCurvature.ts`. The context's intrinsic LoCA also takes that request and caches null explicitly.
The diagram's on-axis spread comes from `computeDiagramLocaSpread` in `src/components/hooks/analysisTransport.ts`, shared by
the analysis worker and the synchronous fallback: it builds a request from supplied z positions and the current
controls/apertures, keeping the obstruction-aware marginal fractions. Perspective chromatic and the tab's moved intrinsic LoCA retain their existing
movement wiring.

`analysis/chromatic/rayFanScaling.ts` is the sole bar-scaling implementation. The LoCA inset uses the fixed 0.15-mm
reference; the off-axis fan widget uses the generic helper with its 0.01-mm image-height reference. The public scaling exports preserve multiplication and clamp order. Channel/index/dispersion
infrastructure stays in `chromatic/`.

## Aspheric Comparison

`analysis/asphericComparison/`, exposed through `analysis.ts`, owns departure, best-fit sphere and click helpers.
`computeAsphericElementComparison(request, elementId)` resolves the selected element through the request's compiled
lens identity. It intentionally reads construction radii, coefficients and thickness: vertices remain local to the
element (front = 0, rear = front-surface thickness), independent of focus/zoom layout or camera anchoring. The overlay
creates this request inside its existing `[L, info.id]` memo with unused EFL/apertures set to zero. It has no analysis
job, context accessor or fallback. Mode-change resets remain guarded by `lastModeRef`, never request identity.

The scalar/surface helpers need no request. `computeAsphericDeparture`, `computeDepartureProfile` and
`computeBestFitSphereR` retain the overlay's `conicPolySag`/`sag` arithmetic. Their `FromProfiles` counterparts retain
the engine callers' profile-factory arithmetic, exposed with those descriptive names through `analysis.ts`.
The two paths agree bit for bit on every catalog aspheric surface, but with absent coefficients at a spherical rim,
the conic evaluator floors the root while the spherical profile clamps it to zero; preserve both behaviors.
They share the inclusive 96-sample profile, 64-sample fit, golden-section bracket, 60-step cap, relative tolerance
and flat/degenerate fallback. `peakAbsDeparture`, `rmsDeparture` and `nearestSurfaceForClick` share one implementation;
click ties keep the first surface. The overlay retains its explicit 97-sample (`SAMPLES + 1`) profile. None belong in `buildLens()`.

## Validation And Rendering Geometry

`prescription/validate/` owns validation; `validation.ts` exposes the named lens and teleconverter validators.
App ingest reads only V2; canonical validation uses a diagnostic projection with provenance to retain ignored values.
Raw numeric-column validators remain available for structural probes, without any V1-to-canonical mapping;
`paths.ts` keeps V1 messages unchanged and maps V2 nested fields and gap indices back to their authored paths.
Malformed inputs retain guarded raw checks so ingest cannot hide their aggregate diagnostics. Folded reachability
compiles only lower-level probe surfaces, never a full lens or material table. The concern modules check required
fields, references, STO presence, the d/D/e `indexReference` enum, diffractive
phase-polynomial bounds/canonical ordering, element edge thickness, SD consistency, rim slope, boundary-surface
cross-gap overlap, conic limits, and zoom field consistency. Authored element `span` pairs and stops marked
`stopPlacement: "inside-element"` follow [Stop and Aperture](../../src/lens-data/LENS_DATA_SPEC.md#stop-and-aperture)
and the exceptions in [Folded Paths](../../src/lens-data/LENS_DATA_SPEC.md#folded-paths). The full checks and their code
pointers are in [Validation Rules](../../src/lens-data/LENS_DATA_SPEC.md#validation-rules); older catalog files and audit
terminology use the [Reading V1 Audits](../../src/lens-data/LENS_DATA_SPEC.md#reading-v1-audits) field map.

`geometry/apertureBands.ts` is the shared pure radial-band leaf for validation and rendering.

`diagramGeometry.ts` provides:

- `createCoordinateTransforms()` - optical mm to SVG coordinate mapping.
- `computeElementRenderDiagnostics()` - declared/rendered SD, trim amount, and trim cause.
- `computeElementShapes()` - closed SVG element paths using the same rim and boundary gap policy as validation; accepts an
  optional point transform for perspective-control movement.

Production tests treat excessive hidden render trim as a data-quality failure.

## Cache Ownership And Architecture Guards

The guards in `__tests__/src/optics/opticsArchitecture.test.ts` own the approved registries. They reject runtime import
cycles, outside imports through unregistered optics modules, unlisted module-level containers, and analysis signatures
that pair a lens with separate state scalars.
Admission rules, exclusions and scanner limits live in [Testing Architecture](testing.md#architecture-guards).

| Cache owner | Key and retained bound |
| --- | --- |
| `prescription/identity.ts` | Weak authored/view → ingest and runtime → compiled associations; one value per owner |
| `prescription/compile.ts` | Weak canonical identity → one successful immutable compilation |
| `prescription/runtimeView.ts` | Compiled identity → one weak reference to its frozen UI view |
| `state/apertureStop.ts` | Weak lens owner, up to 128 stop-rule geometry records keyed by clamped zoom |
| `state/fieldAdapters.ts` | Weak compiled-lens owner, one table of station and focus-keyframe vergences |
| `state/preparedGeometry.ts` | Two recent compiled identities, 96 exact clamped control tuples each; z overrides weakly keyed by immutable array identity, at most two plane modes per array |
| `analysis/request.ts` / `analysisContext.ts` | Two recent compiled identities, two exact requests each; one weak lazy context per request |
| `field/chiefRayCache.ts` | Weak prepared-geometry owner; 512 exact field/launch-domain/channel solves per owner |
| `field/geometry.ts` | Weak prepared-geometry owner; one frozen raw field geometry and up to 64 design paths or misses keyed by wavelength and resolved indices |
| `field/imageHeight.ts` | Weak prepared-geometry owner; one complete branch for the most recent stop radius and field geometry |
| `diagnostics/chiefRay.ts` | 2,048 compiled owners; defensive status snapshots |
| `trace/rayAdapters.ts` | Direction caches: `DIRECTION_CACHE_LIMIT` (4,096) each; trace options per prepared state: `TRACE_OPTIONS_CACHE_LIMIT` (256), keyed by stop radius, ghost, channel, normalization and capture |
| `analysis/mtf/mtfTracing.ts` | Per prepared state, `MTF_INDEX_TABLE_CACHE_LIMIT` (64) wavelength index tables |
| `analysis/pupils/aimedPupil.ts` | Per prepared state, `FIELD_MODEL_CACHE_LIMIT` (64) aim field models keyed by every launch input. Each lattice weakly owns one model key and prepared-state association for safe reuse as a seed |
| `perspective/analysis/vignetting.ts` | Per state, `MAX_REFERENCE_CACHE_ENTRIES_PER_STATE` (64) zero-center references, keyed by context, aperture, pupil/channel and chief sampling |
| `trace/rayClassification.ts` | One reusable bounds record per compiled surface; aperture changes recompute it |
| `geometry/surfaceProfile.ts` | Frozen coefficients weakly own one Horner compilation and the last-radius profile |
| `chromatic/indexResolver.ts` | Weak dispersion descriptor → one coefficient vector. Weak compiled lens → one reference-line table by element |
| `trace/bulkAbsorption.ts` | Weak compiled lens → one absorption table by element |

Capped per-state maps evict the oldest insertion; eviction recomputes pure results without invalidating request-held records.
Lookup tables in the registry are immutable after construction. Request-local stores live with their context:
perspective `sensorChiefSolves` shares exact sensor-point/chief-option/channel solves across families, and MTF's
job cache shares the focus search and requested fields. They are not global control histories.

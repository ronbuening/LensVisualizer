# Canon EF 400mm f/2.8 L IS USM Patent Audit

Patent: US 6,115,188 A, Numerical Example 25

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Numerical Example 25 on `patents/US6115188.pdf` PDF page 79 (cols. 33–34): D29 = 15.00, R30/R31 = ∞ with
  D30 = 2.20, N17 = 1.516330, ν17 = 64.1, D31 = 15.28 to the inactive flare-cutter plane R32, and D32 = 38.95 to the
  image plane. The filter FL is now a `rearPlates` entry (`S-BSL7`, catalog-compatible at 1.51633 / 64.1) with
  `gapAfterMm` 54.23 (D31 + D32; FC omitted as a non-medium bookkeeping plane).
- The legacy file stored a paraxially normalized air-equivalent R29→IMG of 70.697755606 mm (printed fold
  70.680871512 mm plus +0.016884094 mm to the independently traced infinity focus). That image-plane choice is kept:
  R29→FL = 70.697755606 − 2.20/1.51633 − 54.23 = 15.016884094 mm (printed 15.00). The close-focus D12/D15 solve is
  unchanged.
- Paraxial check against the previous data: EFL identical and defocus unchanged at infinity and at the 3.0 m keyframe
  (worst difference 1.4e-10 mm). Physical R1→IMG track grows by 2.20(1 − 1/1.51633) = 0.749128 mm to 372.206884 mm.

## 2026-10-04 — Drop-in filter drawn as an element

- The rear drop-in filter plate FL moved out of `rearPlates` into the drawn prescription: surfaces 30–31 and element
  17 (`Plane-Parallel Plate`), with the same thickness, index and gaps. The lens is computed with the filter in place
  and a teleconverter mounts behind it, so it is part of the lens rather than a camera-side plate.
- The source lists no clear aperture for the plate. Its semi-diameter, 20.5 mm, is a ray-trace estimate: the largest
  height on the plate of any ray that reaches the 135 format or the diagram's off-axis field at infinity, mid and
  close focus (19.47 mm), plus 5%, rounded up to 0.5 mm. Not figure-audited.
- Before/after check: EFL, entrance pupil, stop radius, image plane, half-field, analysis half-field and the traced
  axial, mid-field, corner and diagram bundles are unchanged. `npm run audit:field-coverage` still reports 100% of the
  corner.

## 2026-10-12 — Semi-diameter pass for the stated axial beam (historical)

- Original Numerical Example 25, PDF p. 79 col. 34 and Fig. 88, PDF p. 59 were inspected. At that runtime,
  S7 at 53.3 mm clipped the stated beam at 55.490 mm and traced f/3.010 instead of f/2.9. S7 and S8 were
  raised to 55.5 mm; the then-supported renderer did not yet represent the visible S8 outer shoulder.
- The guard changed from default 0.90 to 0.97 on that date. S6–S7 retain 0.097669 mm physical air at
  55.5 mm, while 0.96 refused the 2.582331 mm intrusion across D6 = 2.68 mm. No source R/d, pair,
  stop or aperture target changed. This review does not repeat or expand that historical guard change.
- Native source was 2320 × 3408 at 300 ppi, about 6.14 px/mm. Historical front rims were measured as
  HG 68.8, L1a 67.5, L1b-P 56.8, L1b-N 55.2, L1c-P 49.1, L1c-N 41.0 and L2 32.6 mm.
- The historical infinity/field/renderer checks passed, and a composed 2× extender was checked then.
  Finite-focus axial clearance remained limited at S7; the other oversized rims were left open under
  the then-applied raise-only rule. Historical stop/field/vignetting outputs are not current guarantees.
  The original analysis was not synchronized then; the 2026-10-30 review below supersedes current
  shape and spectral-reference conclusions while preserving this actual review date and decisions.

## 2026-10-30 — Original shape and glass review

Original Fig. 88 is on PDF p. 59, sheet 57. The native embedded raster is 2320 × 3408 px at 300 ppi.
The rotated 2420 × 1000 optical crop is unresampled; its roughly 2285 px first-vertex-to-image span over
372.207 mm gives about 6.14 px/mm. A pixel is about 0.163 mm; practical rim uncertainty is ±0.8 mm
because of stroke width and cap/shoulder junctions. The 4× rear crop is a reading enlargement only.

| Surfaces                       | Adopted clear sd (mm) | Resolved outer sd (mm), where different |
| ------------------------------ | --------------------- | --------------------------------------- |
| 1–2, HG                        | 69                    | —                                       |
| 3–4, L1a                       | 68.1                  | —                                       |
| 5–6, L1b-P                     | 57.5                  | —                                       |
| 7 / 8, L1b-N                   | 55.5 / 52.0           | S8: 55.5                                |
| 9–10, L1c-P                    | 49.5                  | —                                       |
| 11 / 12, L1c-N                 | 41.4 / 36.5           | S12: 41.4                               |
| 13 / 14 / 15, L2               | 33 / 33 / 30.8        | S15: 33                                 |
| 17–19, L3a                     | 20                    | —                                       |
| 20 / 21 / 22, first L3b pair   | 18.8 / 18.8 / 16.8    | S22: 18.8                               |
| 23 / 24, separate L3b negative | 16.8 / 17.8           | S23: 17.8                               |
| 25–29, L3c                     | 20                    | —                                       |
| 30–31, FL                      | 25                    | —                                       |

The 28 cap changes and five `rimExtensionSd` shoulders preserve connected optical contours without
opaque bonded lands. S7 and S23 keep their existing clear caps. The front and rear shoulder choices
follow visible optical edge strokes; no bracket, leader, ray or mechanical flange is counted.
The actual generated SVG was compared at approximately the native figure scale, including every
concave end, the four cemented interfaces, protection glass and filter. It preserves the source
hierarchy while replacing oversized rims and continuous concave caps with the resolved shoulders.

Rejected trials are retained as constraints: clear S7 = 57.4 mm needs 2.76 mm sag intrusion across
D6 = 2.68 mm, beyond both the physical gap and unchanged 2.5996 mm guard allowance. Continuing both
S22/S23 caps to the blank heights needs 5.68 mm across D22 = 5.65 mm, beyond the 5.4805 mm allowance.
Their cap-plus-shoulder model is retained. Initial smaller S11/S12 and S8 trials newly clipped the
finite pupil; 41.4/36.5 and 52.0 mm remain within the figure-reading uncertainty and avoid adding
restricted focus states. No cut, source R/d change, stop adjustment or guard increase was used.

A 201-position focus sweep produces 17 finite closed connected contours with zero renderer trimming.
The source infinity state passes surface, image-circle, 3% aperture and ≥99% corner-field checks.
A separate 101-focus × three-field × 97-pupil census traces 29,391 rays using stop-centered aiming
and actual Gaussian conjugates. It has no seed/aim failures, no trace failures and clear chiefs at
every sampled field. Infinity passes all 97 axial samples. The baseline and revised model both
restrict the axial outer ring in 49/101 states, focus 0.52–1.00. In the revised source-height model,
S7 limits focus 0.52–0.72; S5 limits 0.73–1.00 (closest sampled height 58.309972 mm versus clear 57.5).
This is a retained finite-focus reconstruction limitation, not full finite axial clearance.

The actual reconstructed close conjugate is 3000.749128 mm from the physical image plane. The
0.749128 mm difference from nominal 3.0 m is the filter’s physical versus air-equivalent track;
the existing focus cam and +0.016884094 mm rear normalization remain unchanged. Finite field heights
use Gaussian magnification and do not certify a production focus map. Only centered IS is represented;
transverse actuator travel, displaced-state clearance and attached teleconverter combinations are
not established by this review. Source fidelity, sampled runtime behavior and product correlation
are separate conclusions.

### Original source and glass disposition

- Exact original: `patents/US6115188.pdf`, US 6,115,188 A, Numerical Example 25, PDF p. 79 col. 34;
  Table 3 PDF pp. 79–80 cols. 34–35; matching Fig. 88 PDF p. 59 sheet 57; Fig. 92 PDF p. 61.
  The original third-embodiment prose on PDF pp. 76–78 and certificate on PDF pp. 82–83 were inspected.
  The certificate does not amend Example 25.
- All 31 modeled source R/d rows, 17 N/ν pairs, focus-adjacent source gaps, source HG/FL plates and
  existing focus/stop/aperture controls are retained. Printed D29 = 15.00 mm keeps its documented
  existing +0.016884094 mm focus normalization; D31+D32 = 54.23 mm remains behind the physical FL.
- PDF p. 78 col. 32 defines Ni/νi without a material reference wavelength. All 17 media now use
  `Unmatched` plus `indexReferenceNote`; 17 catalog curves are disabled. No unsupported per-lens
  spectral override was present. The d/C/F/g plot labels supply no per-element line indices or
  reference anchor. No partial-dispersion or APD evidence is published for this example.
- Approximate d-reference tracing, coordinate plausibility and prior production fluorite/UD associations
  do not establish a source wavelength, historical chemistry, supplier or melt. No hybrid/resin or
  separate cement medium is modeled. No inferred cuts require a cut-beam exemption.

- Catalog metadata now counts all 17 source media / 13 groups, including HG and required drawn FL,
  consistent with the retained maker count. The old FL exclusion is superseded. Source c-7 (PDF p. 78,
  col. 32) describes alternative integral front optical members, not optional/removable accessories;
  the selected numerical rows and Fig. 88 explicitly include HG. Geometry and controls are unchanged.

## 2026-10-31 — d-line inferred from printed coordinates

Scope: reference-line classification and catalog curves only. No source pair, geometry, rim, stop or control changed, and no new whole-lens review is claimed.

The patent names no spectral line for its index and Abbe columns, and the 2026-10-30 review marked every medium `Unmatched` for that reason. Under the coordinate test in `src/lens-data/LENS_DATA_SPEC.md`, 17 of 17 printed pairs match a catalog nd/νd within |Δn| ≤ 6e-5 and |Δν| ≤ 0.15, and none matches a catalog ne/νe. The table is therefore read as d-line, and the per-element `indexReferenceNote` fields are removed.

17 media carry qualified catalog curves. Rows keep the earlier selection where it is still an exact match. Catalog-copied C/F/g indices and dPgF stay removed. Supplier, melt and chemistry stay unspecified.

| Element | Printed n / ν | Curve | Δn | Δν |
| --- | --- | --- | --- | --- |
| Protection glass | 1.51633 / 64.1 | S-BSL7 | -0.000000 | +0.042 |
| L1a positive | 1.496999 / 81.5 | S-FPL51 | +0.000000 | +0.046 |
| L1b positive | 1.496999 / 81.5 | S-FPL51 | +0.000000 | +0.046 |
| L1b negative | 1.834807 / 42.7 | TAFD5G | -0.000000 | +0.021 |
| L1c positive | 1.43387 / 95.1 | CaF2 | -0.000021 | -0.104 |
| L1c negative | 1.51633 / 64.1 | S-BSL7 | -0.000000 | +0.042 |
| L2 positive | 1.805181 / 25.4 | S-TIH6 | -0.000000 | +0.025 |
| L2 negative | 1.804 / 46.6 | H-ZLaF50D | -0.000000 | -0.025 |
| L3a negative | 1.846658 / 23.9 | PBH53 | -0.000000 | -0.014 |
| L3a positive | 1.772499 / 49.6 | E-LASF016 | +0.000000 | +0.008 |
| L3b positive | 1.846658 / 23.9 | PBH53 | -0.000000 | -0.014 |
| L3b negative 1 | 1.622992 / 58.2 | S-BSM15 | -0.000000 | -0.034 |
| L3b negative 2 | 1.804 / 46.6 | H-ZLaF50D | -0.000000 | -0.025 |
| L3c positive 1 | 1.622992 / 58.2 | S-BSM15 | -0.000000 | -0.034 |
| L3c positive 2 | 1.6779 / 55.3 | S-LAL12 | -0.000000 | +0.041 |
| L3c negative | 1.882997 / 40.8 | S-LAH58 | -0.000000 | -0.035 |
| Drop-in filter FL | 1.51633 / 64.1 | S-BSL7 | -0.000000 | +0.042 |

## 2026-12-22 — R32, defer

US 6,115,188 A, Numerical Example 25. R32 is a rear FC after the integral filter. The 15.28 mm interval fixes
a candidate location. A radial dimension is still needed. Keep the filter and D31 + D32.

Wide-open exact traces at 15.28 mm after S31 give peak sampled axial / all-field radii of 6.64 / 20.07 mm.
Illustrative circular limits of 14.50 / 15.21 mm reject at most 83.5% / 75.2% of otherwise passing off-axis
cells on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

## 2026-12-22 — R32 source check

[US 6,115,188 A](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6115188), Fig. 88 and
Numerical Example 25 (PDF 59, 79). FC about 18.7 mm. FC sits 15.28 mm after R31 and 38.95 mm before the image,
behind the fixed integral FL. The 300 px crop gives about 119 px tip separation and 125 px from FC to IP.
Allow ±1 mm or more for drawing scale. The illustration spans materially different outer pupil cuts. No bore
is tabulated.

## 2026-12-23 — Fixed stop FC at R32, adopted

Split the space behind FL at R32: 15.28 mm to FC, then 38.95 mm to the image. FC takes `sd: 19`.

[US 6,115,188 A](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6115188), Numerical Example 25
(PDF 79), prints both spacings. Fig. 88 (PDF 59) draws and labels FC. Column 32, item (c-10), calls for “a fixed stop …
in the air space between the rearmost lens surface and the image plane.” The size is not printed, so it comes from
the drawn opening. The iris strokes SP in the same figure supply a check on scale.

| Figure (lens) | FC from image, mm | SP half gap, px | FC half gap, px | FC by the iris, mm | FC by axial scale, mm |
|---|---:|---:|---:|---:|---:|
| 88 (EF 400mm f/2.8 L IS) | 38.95 | 120.5 | 116.0 | 19.2 | 18.9 |
| 87 (EF 500mm f/4 L IS) | 38.94 | 101.0 | 111.5 | 19.6 | 19.0 |
| 85 (EF 600mm f/4 L IS) | 39.01 | 99.5 | 94.5 | 19.0 | 18.5 |

FC stands 39 mm before the film in all three lenses, about 5 mm inside the EF flange, and the six readings average
19.0 mm (18.5–19.6 mm). One stroke pixel is 0.16–0.20 mm. A shared rear baffle is the simplest reading, so the three
prescriptions use one radius. The figures are not dimensioned. A measured rear baffle would settle the last 0.5 mm.

The stop acts only at the edge of the field. At infinity it leaves the sampled pupil unchanged through 90% of the
21.63 mm height and lowers the corner from 0.480 to 0.425 of the iris area, and corner illumination from 0.490 to 0.431. At the
closest focus, traced from the finite object, the corner falls from 0.468 to 0.410. At 30 lp/mm the corner S/T moves from .900/.688 to .900/.695 against .85/.82 read from Canon's archived
full-aperture chart. The other compared heights do not move. Vertices, iris, image plane and drawing paths are unchanged, and no state loses axial light.

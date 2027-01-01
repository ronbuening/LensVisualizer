# Nikon AF-I NIKKOR 600mm f/4D IF-ED Patent Audit

Patent: JP H04-238311 A, Example 5

## 2026-08-18 — Initial integration audit

- Reviewed the untracked local patent PDF `patents/JP_H04238311_A.pdf`; Figure 9 on PDF page 10 is the controlling optical section.
- The authored front-group diameter, narrowing focus group, rear group, stop, and filter spacing follow the schematic proportions. No SD change was justified; the roughly 79mm front semi-diameter is also consistent with the f/4.11 entrance-pupil requirement.
- Retained all patent prescription and glass-coordinate values. HIKARI `E-LAF11` now supplies a compatible curve for L13 at `1.75692 / 31.7` without asserting a production melt.
- Romanized the inventor metadata from `佐藤 進` to `Susumu Sato`, retaining the Japanese form in the analysis. This resolves the metadata test failure and matches the same inventor's romanization in JP H04-294310 A.
- Normalized the display name to `NIKON AF-I NIKKOR 600mm f/4D IF-ED`.

## 2026-08-18 — Screenshot follow-up

- Compared the supplied site screenshot directly with Figure 9. The front collector, compact focus group, and single rear element remain a close silhouette match; no additional SD edit was justified.
- Confirmed the constrained production-distance order: G2 moves `+11.2563mm` imageward while G1 and G3 remain fixed.
- Added the missing `FOCUS` role to the G2 diagram label and marked L11/L12/L31 as the three inferred ED positions.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Example 5 on PDF page 6 (printed p. 58) at 250 dpi: surface 18 d = 65.20 to the filter; surfaces 19–20 are the
  fixed filter F, 2.00 mm, nd 1.51680, νd 64.1; the constant table prints 20 → image 135.31, and the file keeps the
  corrected focus-table d20 = 135.3069 mm as `gapAfterMm`. STO (inferred 22.3 mm after surface 18) now stores the
  physical 42.9 mm to F; the front protective plate (surfaces 1–2) stays omitted.
- Glass label J-BK7A (HIKARI, matching the file's other catalog equivalents; `resolveCompatibleGlass` accepts it at
  1.51680 / 64.1).
- Paraxial check against the previous folded data: EFL identical, defocus unchanged at both focus keyframes
  (`42.9 + 2/1.5168 + 135.3069` equals the old 179.5254654 mm exactly). Physical track grows by 0.681 mm to 428.026 mm.

## 2026-10-04 — Slip-in filter drawn as an element

- The rear slip-in filter plate F moved out of `rearPlates` into the drawn prescription: surfaces 19–20 and element 10
  (`Plane-Parallel Plate`), with the same thickness, index and gaps. The lens is computed with the filter in place and
  a teleconverter mounts behind it, so it is part of the lens rather than a camera-side plate.
- The source lists no clear aperture for the plate. Its semi-diameter, 25.5 mm, is a ray-trace estimate: the largest
  height on the plate of any ray that reaches the 135 format or the diagram's off-axis field at infinity, mid and
  close focus (24.19 mm), plus 5%, rounded up to 0.5 mm. Not figure-audited.
- Before/after check: EFL, entrance pupil, stop radius, image plane, half-field, analysis half-field and the traced
  axial, mid-field, corner and diagram bundles are unchanged. `npm run audit:field-coverage` still reports 100% of the
  corner.

## 2026-10-29 — Fresh shape and glass reinspection

- Directly viewed local `patents/JP_H04238311_A.pdf`: Example 5 table on PDF page 6 and Figure 9 on page 10, including a 600 dpi optical-section crop. Inspected all 16 active lens faces and the rear filter faces. Exposed concave arcs meet their rims; the visible S10 shoulder is cemented. No independently resolved exposed cap-end land supports a new cut or extension, so geometry is retained.
- Rechecked all 9 active lens media and the source-listed rear filter against the printed d-line nd/νd table. Retained all coordinates and compatible catalog curves; qualified the rear-filter J-BK7A label and removed unsupported fluorophosphate chemistry from the public analysis. The source supplies no C/F/g indices or partial dispersion; none are authored. ED-position flags remain inferred, not APD measurements.
- Surface and image-circle audits pass; the infinity aperture remains iris-limited at f/4.110000. Actual renderer output at 3 focus x 3 secondary-control states has 10 finite element paths and zero trim diagnostics per state; inspected the SVG raster. Four cardinal full-iris marginal rays clear at infinity and the authored 6.0 m endpoint using the fixed physical iris.
- Existing front-plate omission, corrected rear focus-table gap, and constrained production-distance focus endpoint remain disclosed. Shared dispersion, glass-resolution-parity, and partial-dispersion tests pass (3 files / 94 tests for this triad); catalog consistency passes.

## 2027-01-01 — Production section and aperture review

JP H04-238311 A Example 5 Fig. 9 infinity. The 6050 g AF-I 600 mm is documented with nine blades in The Lens DB, AllPhotoLenses and the Nikon Lens Specifications table. The latter lists both 417 and 425 mm for this model. They are distinct length conventions. Neither changes the optical prescription.

Record 9 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[thelensdb.com](https://thelensdb.com/lenses/nikon-af-i-nikkor-600mm-f4d-ed-if-1992) · [allphotolenses.com](https://allphotolenses.com/lenses/item/c_1704.html) · [johnmeister.com](https://johnmeister.com/TECH/NIKON/www.photosynthesis.co.nz/nikon/specs.html)

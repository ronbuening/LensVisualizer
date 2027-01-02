# Audit Log - Nikon AI AF-S NIKKOR ED 300mm f/2.8D IF

Patent: US 5,745,306 A, Example 1, Fig. 1 (PDF page 2)

## 2026-08-16 - Screenshot-led patent figure and metadata audit

### Semi-diameters

- Rechecked the current cross-section directly against Fig. 1. The prior integration correction reducing terminal L33 surfaces 21/22 from `22.5 / 23.5` mm to `16.0 / 16.5` mm is supported by the source's visibly smaller last element.
- The remaining G11, G12, G2, and rear G3 proportions agree within the audit's visual tolerance. Figure rays and leaders contaminate automated rim readings, so no additional changes were taken from that screen.

### Materials, labels, identity, and movement

- Corrected the display name and suffix styling to Nikon's official ordering: `NIKON AI AF-S NIKKOR ED 300mm f/2.8D IF`.
- Marked active positions 1, 2, and 5 as inference-qualified ED elements, matching Nikon's published three-ED layout without inventing patent partial-dispersion values.
- Restored concise source group labels G1, G2, and G3.
- Confirmed published negative-G2 travel is 10.8239 mm imageward toward near focus. This prime lens has no zoom travel.

## 2026-09-24 — Rear filter modeled as `rearPlates`

- Replaced the air-equivalent S22-to-image gap (106.9520654 mm) with Table 1's physical rear stack: d22 14.5 + d23 7.0 =
  21.5 mm to the filter (field-stop plane S23 folded out), `rearPlates` surfaces 24–25 at 2.0 mm, nd 1.516800, νd 64.10
  (J-BK7A catalog equivalent), then d25 10.0 + Bf 74.1335 = 84.1335 mm to the image (field-stop plane S26 folded out).
- Nikon's instruction manual says always to use a filter with the lens; the 52 mm slip-in holder ships with an NC filter.
- EFL and paraxial defocus are identical at infinity and close focus. Physical track grows by 0.681435 mm to 315.074700 mm
  from S3 (TL/EFL 1.071210, still not telephoto under the project criterion).

## 2026-10-04 — Slip-in filter drawn as an element

- The rear slip-in filter plate F moved out of `rearPlates` into the drawn prescription: surfaces 24–25 and element 12
  (`Plane-Parallel Plate`), with the same thickness, index and gaps. The lens is computed with the filter in place and
  a teleconverter mounts behind it, so it is part of the lens rather than a camera-side plate.
- The source lists no clear aperture for the plate. Its semi-diameter, 19.5 mm, is a ray-trace estimate: the largest
  height on the plate of any ray that reaches the 135 format or the diagram's off-axis field at infinity, mid and
  close focus (18.37 mm), plus 5%, rounded up to 0.5 mm. Not figure-audited.
- Before/after check: EFL, entrance pupil, stop radius, image plane, half-field, analysis half-field and the traced
  axial, mid-field, corner and diagram bundles are unchanged. `npm run audit:field-coverage` still reports 100% of the
  corner.

## 2026-10-30 — Fresh original-patent shape, source-filter and glass reinspection

- Direct source: `patents/US5745306.pdf`, Example 1, Fig. 1 on PDF page 2 (600 dpi render, native 300 ppi); Table 1 and d-line definition on PDF page 21, columns 9–10. All13 media including both filter plates were directly read at d=587.6 nm; all 13 resolve to compatible curves. Source material pairs and source-only partial-dispersion scope are retained.
- Exact structural restoration: prepend S1 `R=flat,d=4.0,medium=13,sd=55.5`, S2 `R=flat,d=0.6,sd=55.5`; append media 13 FF, `nd=1.5168,vd=64.10`, drawn/traced plane filter. The original explicitly includes this plate; no optional omission clause was located. Catalog powered count 11/eight groups remains, while complete modeled optical-piece count is13 (11 lenses +2 filters). Rear filter S24/S25 and all its physical gaps remain unchanged. Full-field/focus source-complete trial with generous plate apertures reaches52.413056/52.121593 mm at its faces (focus.35, field 6.32867°), no untraced field. Maxreach×1.05 rounded upward0.5 gives55.5 mm; no printed diameter is claimed.
- Source height correction: Fig. 1 finalL33 is comparable to/slightly taller than L32, contrary to the prior audit's smaller-element reading. Restore S21/S22 `16.0/16.5→19.5/19.6 mm`. Other source-consistent modest raises: S3 `51.1→51.2`, S4 `50→50.8`, S6 `46.5→48.1`, S7 `45.6→46.1`, S10 `31.5→31.8`, S12/S13/S14/S15 `19.5→19.9` (all mm, L22 remains square). Full nominal 20.3 mm coupled S12/S13 trial gives4.206302 mm sag across4.51 mm gap, above existing90% bound4.059 mm. Policy radius 19.947869 mm; physical contact 21.005957 mm. No source gap or tolerance is changed. Final traced f/2.940733 vsstated2.88 is within3%; S12 remains the explicit exact-nominal limit.
- All original powered R/d, source Bf, internal focus-gap values, stop/aperture controls, old media coordinates and check tolerances remain unchanged. Every original material's C/d/F/g runtime channels are invariant. Both filters use qualified compatible J-BK7A curves; source indices remain authoritative and do not establish production suppliers/melts. No individual C/F/g or partial-dispersion datum is printed, and none is invented. All convex/concave/cemented/filter faces were inspected; apparent short straight ends cannot be separated reliably from ordinary shallow profiles/ink (and Fig. 10 ray contamination), so no inferred cut or extension is adopted. Geometry passing is not treated as source evidence.
- Source-complete comparison: infinity EFL294.129638 mm and rear-filter BFL84.133641 mm are invariant; full track315.0747→319.6747 mm. At retained published close gaps, object-to-image2513.944427→2515.307296 mm, unchanged magnification−.141397137. Object-to-front2195.632596 mm closely matches printed2195.6253 mm; the source R2500 label/rounded2.5 m production correlation is not forced into exact physical equality. All aspheres absent.
- Verification: surface/image-circle/aperture pass;39-media batch source/curve/structural-invariance checks pass. Nine focus/zoom SVG states finite, hidden trimzero, viewed with both plates and connected compounds. Public fulltrack/conjugate/aperture/condition12 numbers synchronized. Shared dispersion/resolver parity tests pass2 files/93 tests. PDF/temporary renders remain untracked research inputs.

## 2026-11-14 — Published finite conjugates

Patent: US5745306-2, Example 1.

| State (zoom/keyframe) | Field | Before | After | Source and axial residual |
| --- | --- | --- | --- | --- |
| 0/1 | `focus.conjugates` | None | 2195.6253 mm, `first-surface` | PDF p. 21, Example 1, Table 1, Variable Interval Upon Focusing, Closest Distance column, D0 row; D0 = 2195.6253; d10=40.3744 mm, d15=8.4568 mm. Image minus authored plane: +0.0001458715 mm (+0.01496587 diffraction depths), `consistent`. Alternate reference: 708.7951107141496 depths. |

Reference definition (PDF p. 21, printed col. 10): “D0 is a distance from the object to the first lens surface (object distance).”

The text also prints R=2500, defining R as object-to-image distance (PDF p. 22, col. 11). The trial uses the tabulated D0 without any conversion.

## 2026-12-22 — S23 and S26, defer

US 5,745,306 A, Example 1. S23 and S26 are field stops on opposite sides of the filter. Their 14.5 and 10 mm
legs locate different candidate boundaries. Retain the filter and require both clear dimensions.

Wide-open exact traces on a 24 × 24 pupil grid. Loss is the largest extra rejection among passing
off-axis cells at either illustrative radius. The existing transcription supplies no measured openings.

| Test location | Peak axial / all rays, mm | Trial radii, mm | Extra loss, % |
| --- | ---: | ---: | ---: |
| 14.5 mm after S22 | 15.73 / 19.05 | 16.20 / 16.99 | 27.9 / 20.9 |
| 10 mm after S25 | 12.62 / 19.38 | 12.99 / 13.63 | 67.4 / 61.6 |

## 2026-12-22 — S23 and S26 source check

[US 5,745,306 A](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5745306), Fig. 1 and Table 1
(PDF 2, 21). Separate S2 and S3 lines, no bores. S23 lies 14.5 mm after S22 and 7 mm before the integral
filter. S26 follows its back by 10 mm in the rear assembly. The 2 mm glass is explicit between the two stops.
Neither line has readable opening tips. Leave the integral filter and both original physical air totals
intact.

## 2026-12-23 — d16 decimal slip corrected

Change the iris-to-L31 gap (S16, `STO`) from 17 to 1.7 mm.

[US 5,745,306 A](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5745306), Table 1 (PDF 21, col. 10),
prints d16 = 1.7000. Four parts of the source agree with it and not with 17 mm.

| Check | Patent | d16 = 17 | d16 = 1.7 |
|---|---:|---:|---:|
| Focal length F, mm | 294.0000 | 294.1296 | 294.0014 |
| D0 plus track, against R (col. 11), mm | 2500 | 2515.3000 | 2500.0000 |
| Magnification at the closest distance | −0.1413 | −0.14140 | −0.14134 |
| Iris to S17 in Fig. 1 (PDF 2), 8.3 px/mm, mm | 2.3 | 17 | 1.7 |

The light is almost parallel in this gap, so focus did not reveal the slip: the image plane moves by 0.0002 mm. The
2026-10-30 and 2026-11-14 entries above recorded the 15.3 mm excess and read R = 2500 as a rounded label. It is
exact. The track from S1 is now 304.3747 mm, the close focal length 275.827 mm and the iris radius 19.348 mm.

All drawn rims are kept. The model passes more light off axis because L33 now stands nearer the iris: at 90% of the
21.6 mm height the passed iris area rises from 45 to 53% at infinity and from 46 to 54% at the closest distance.
On-axis transmission is unchanged at close focus and rises from 0.978 to 0.980 of the iris radius at infinity.

## 2026-12-23 — S23 and S26 against the printed coma curves, still deferred

Table 1 lists both field stops, S23 (S2, 14.5 mm behind S22) and S26 (S3, 10.0 mm behind the filter). Fig. 1 draws them as
lines through the axis at those stations, so it marks planes and gives no opening. Figs. 2(d) and 3(d) (PDF 4 and 6)
plot coma at five image heights at infinity and at the closest distance, and vignetting shortens the curves.

With the corrected d16, traced from the finite object at close focus and without rims, the lower ends cross:

| Plane | Infinity, Y = 21.6 / 15.1 / 10.8 mm | Closest, Y = 21.6 / 15.1 mm |
|---|---:|---:|
| S23 | 18.35 / 19.19 / 19.17 | 16.12 / 19.43 |
| S26 | 19.00 / 18.38 / 17.51 | 17.20 / 18.56 |

Neither plane gives one height. At Y = 21.6 mm the infinity curve runs along the axis line, and at close focus the color
curves end between 0.56 and 0.61, so those ends read to about ±0.05 (±1 mm at the stop). Keep both stops
omitted. A dimensioned rear filter section or a cleaner scan of Fig. 2(d) would settle it.

## 2026-12-31 — Production section

[Nikon, Nikkor Lenses, printed pp. 22–23](https://docs.ampnuts.ru/eevblog.docs/Nikon/lenses%20nikkor.pdf#page=12).
US 5,745,306 A, Example 1, Fig. 1, infinity. The AF-S 300/2.8D II section shows two large ED lenses and a separated ED component. The model targets the 1996 first version. The drawing does not resolve that variant.

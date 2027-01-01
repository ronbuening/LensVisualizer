# Audit Log - Canon FD 50mm f/1.2 L

Patent: US 4,364,644, Example 1

## 2026-05-19 - Glass relabel + catalog-backed rear crown

### Phase 1 - Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L1 / S1 | `glass` | `OHARA S-LAH58 (804466)` | `S-LAH65V (OHARA)` | Patent nd/vd is 1.80400 / 46.6; S-LAH65V is the catalog-consistent 804466 target. |
| L2 / S3A | `glass` | `OHARA S-LAH52 (744447)` | `S-LAM2 (OHARA)` | Patent nd/vd is 1.74400 / 44.7; S-LAM2 is the closest catalog-consistent target. |
| L6 / S9 | `glass` | `OHARA S-LAH64 (883408)` | `TAFD30 (HOYA)` | Patent nd/vd is 1.88300 / 40.8; TAFD30 is exact. |
| L7 / S11 | `glass` | `OHARA S-LAL18 (773496)` | `S-LAH66 (OHARA)` | Patent nd/vd is 1.77250 / 49.6; S-LAH66 is exact. |
| L8 / S13 | `glass` | `OHARA S-BAL35* (623582...)` | `BACD15 (HOYA)` | Patent nd/vd is 1.62299 / 58.2; refractiveindex.info/HOYA BACD15 resolves the former provisional mismatch. |

### Phase 2 - Retained-information audit

- Spot-checked the flagged rows against the US patent table; stored nd/vd values are retained.
- No radius, spacing, or asphere edits were needed in this scoped glass pass.

### Phase 3 - Spectral / metadata enrichment

- Added `BACD15` from refractiveindex.info's HOYA Zemax source.

### Phase 4 - Analysis sync

- Updated the companion analysis glass table and L1/L2/L6/L8 discussion.

## 2026-07-29 - Catalog expansion follow-up

- Corrected L3 from `S-TIM27` to OHARA `S-TIM6`, the exact 1.63636 / 35.39 row.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design: 1.2` from US 4,364,644 PDF p. 13, col. 5, the Example 1 table heading "Focal Length f = 100
  F-number F = 1:1.2 Image Angle 2ω = 46°" (about line 32). The stop's `nominalFNumber` 1.2 matches it. No optical
  value changed.

## 2026-12-31 — Example 1 asphere, iris beam and R5 land

[US 4,364,644](https://patents.google.com/patent/US4364644A/en), PDF p. 13, col. 5 gives D = −6.621355 × 10⁻¹⁴ at f = 100. Column 6 continues Example 2 with the D previously used. At half scale the eighth-order term multiplies by 128. The scan also resolves E. This corrects the transcription, leaving the printed source unchanged.

| Surface | Before | After | Evidence |
| --- | --- | --- | --- |
| 3A | A8 −8.215767e−12 | −8.4753344e−12 | Example 1. A6 and A10 retain the full scaled precision. At 22 mm the departure is −171.9 µm. |
| 5 | 17 mm cap | 16.1 mm outer radius, cut 6.00 mm deep | Fig. 1, short land before the bevel |
| 7, 8 | 15.3, 17 | 17.3, 18.3 | Exact iris-edge ray at 17.230, 18.227 mm |
| 9, 10 | 17, 17.5 | 19.2 both | Square rim, ray at 19.042, 19.122 mm |
| 11, 12 | 17.5, 17 | 18.4 both | Square rim, ray at 18.345, 18.259 mm |
| 13, 14 | 17, 16.5 | 17.2 both | Square rim, ray at 17.147, 16.857 mm |

On PDF p. 2, Fig. 1 at 300 dpi spans about 773 pixels over 52.474 mm at infinity, about 14.73 px/mm. The tilted centreline gives about 214/237 for the R5 cap end to land edge, q ≈ 0.903 ± 0.008 from one pixel at either end. The inferred cut moves outward to 14.633 mm to clear the 14.5794 mm maximum beam reach by 0.05 mm. R6 has a sloping bevel. The short step at the cemented R7 junction is approximated by unequal R7/R8 heights because a cemented face cannot carry a separate land. The illustrated last three radii are roughly 18.6, 18.0 and 17.7 mm. The real iris beam and square edges govern the estimates within the drawing uncertainty. No factory dimensions inferred.

The aperture audit moves from f/1.301 at R9 to f/1.200 at the iris. The physical radius stays 14.269 mm. The surface, image-circle and field-coverage checks pass, with no hidden trims at five focus positions. The corner reaches 21.65 mm. At design focus, full-radius axial pupil transmission rises from 85.9% to 100%. Photopic diffraction MTF at 10/30 lp/mm changes from 0.257/0.152 to 0.437/0.176 on axis and from 0.914/0.590 to 0.917/0.598 at half radius. Four fields converge at each radius. These are model comparisons, not factory measurements.

[Canon’s New FD 50mm f/1.2L specification](https://global.canon/en/c-museum/product/nfd208.html) lists 0.5 m and 0.13×. The stored 6.384 mm D12 gives 599.99 mm and 0.10081× by paraxial transfer from the object to the film. Recorded the marketing distance separately and retained the existing 0.6 m focus row. The patent describes the moving group but supplies no close travel here.

## 2026-12-31 — Production variant evidence

US4364644 Example 1 Fig. 1 infinity. The L-specific MIR reproduction marks the asphere in red at the entrance to the first compound. Slim front shell, broad doublet with squared upper edge and cut inner face, opposed compound then three progressively flatter separated rear pieces agree. The first compound is drawn as tall as the entry shell and the step at R5 is less distinct. No measurement of its rim or justification to extend the near model to 0.5 m. An attributed factory section is still needed.

[mir.com.my](https://www.mir.com.my/rb/photography/companies/canon/fdresources/fdlenses/50mm.htm) · [mir.com.my](https://www.mir.com.my/rb/photography/companies/canon/fdresources/fdlenses/50mmf12lensoptic.jpg)

## 2027-01-01 — Diaphragm specifications and section review

US 4364644 Example 1 Fig. 1 infinity. The Japanese Museum entry specifies eight blades for the L. Keep the earlier front shoulder and near-focus questions open. The shared f/1.2 rating does not justify substituting the non-L drawing.

Record 8 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[Canon Camera Museum](https://global.canon/ja/c-museum/product/nfd208.html)

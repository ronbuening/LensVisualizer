# Audit Log - Canon EF-M 32mm f/1.4 STM

Patent: JP2018-180366A, Numerical Data 1
Catalog version: local working tree, 2026-05-19

## 2026-05-19 - Full patent audit and partial-dispersion enrichment

### Phase 1 - Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L8 / surface 13 | `glass` | `Unmatched (675/348 partial-dispersion flint; patent nd=1.67542, vd=34.8, theta_gF=0.5825)` | retained | Numerical Data 1 row 13 lists nd=1.67542, vd=34.8, theta_gF=0.5825. Source searches for code 675348 and the exact nd/vd/theta tuple did not find a public manufacturer or refractiveindex.info catalog entry, so the explicit `Unmatched` label remains correct. |

### Phase 2 - Retained-information audit

- Checked Numerical Data 1 surface rows 1-23 against the data file. Stored `R`, `d`, `nd`, and the aspherical surface label `20A` match the patent table, with `STO` representing row 11.
- Confirmed the patent's plane-parallel GB/sensor cover rows 24-25 are intentionally excluded; the final air-equivalent back focus in the data file matches the file header calculation.
- Confirmed variable gap `d20` is 1.10 mm at infinity and 9.71 mm at closest focus, matching the patent.
- Confirmed aspherical surface 20 coefficients `K`, `A4`, `A6`, `A8`, `A10`, and `A12` match the patent table; `A14` remains zero-filled because the patent table stops at `A12`.

### Phase 3 - Spectral / metadata enrichment

| Element | Field | Before | After | Justification |
|---|---|---|---|---|
| L5 / surface 8 | `dPgF` | omitted | `0.0157` | Patent row 8 lists theta_gF=0.5441; value is derived against the project normal line. |
| L6 / surface 9 | `dPgF` | omitted | `0.0004` | Patent row 9 lists theta_gF=0.5899; value is derived against the project normal line. |
| L7 / surface 12 | `dPgF` | omitted | `-0.0033` | Patent row 12 lists theta_gF=0.5589; value is derived against the project normal line. |
| L8 / surface 13 | `dPgF` | omitted | `-0.0028` | Patent row 13 lists theta_gF=0.5825; value is derived against the project normal line. |

- Existing metadata already records the patent reference, publication year, Canon maker, EF-M mount, APS-C format, design focal length/aperture, and 14 elements / 8 groups.

### Phase 4 - Analysis sync

- Updated the LF/LR doublet prose to include the newly stored derived dPgF values.
- Updated the glass-identification table to note that L8 retains the unmatched 675348 code but now has a derived partial-dispersion value.

### Report status

- The unresolved 675348 row remains in `six-digit-glass-codes-missing-sellmeier.generated.md` because no coefficient-backed public catalog match was found.

## 2026-08-07 - Partial-dispersion ambiguity audit

- Rechecked Numerical Data 1 in the ignored local `patents/JP2018180366A.pdf`.
- Corrected L5's catalog-equivalent label from FCD505 to FCD515. Both HOYA rows share the 593686 d-line coordinate,
  but the stored FCD515 coefficient curve gives PgF ≈ 0.54410, reproducing the patent θgF = 0.5441; FCD505 gives
  approximately 0.54432. The patent does not identify the production supplier.
- Retained the patent's structured `dPgF: 0.0157`; the dispersion cascade now preserves that authored evidence at
  the g-line even when a compatible catalog curve supplies C/d/F.

## 2026-09-23 — Glass block modeled as `rearPlates`

- Read Numerical Data 1 on PDF page 12 (printed page 12) at 110 dpi: surface 23 d = 8.52; surfaces 24–25 are one
  plate, 1.75 mm, nd 1.54400, νd 60.0 (no θgF printed), labeled GB in FIG. 1; 25 → image is 1.55 mm. Surface 23 now
  stores 8.52 mm, with `rearPlates` GB and gapAfter 1.55 mm. No catalog glass is compatible with 1.544 / 60.0, so
  the plate carries no `glass` label and uses the Abbe-number estimate.
- Paraxial check against the previous data: EFL identical; defocus changes by 0.00002 mm at both focus keyframes
  (rounding in the old 11.2034). Physical track grows by 1.75 × (1 − 1/1.544) = 0.617 mm, to 68.91 mm; the patent's
  68.28 mm lens length is the air-equivalent figure.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.23 → 0.27 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 17.4 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: patent close state is beta = -0.188, not a distance; 0.23 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.23 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

Text sync: analysis: 0.23 m is marketed metadata, and the close-focus label reports the 0.27 m row.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “近距離撮像倍率：−0.188” → `"0.188"` | JP 2018-180366 A, Numerical Data 1 (PDF p. 13) | 192.39 mm, first-surface | in focus 0.18777; at the declared distance 0.18777; +0.02 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-31 — Inferred rim heights

Compared JP 2018-180366 A, PDF p. 22 in `patents/JP2018180366A.pdf`, with the Numerical Data 1 model. The outline fit is approximately 2.217 px/mm at a page length of 870 pixels. The first three components have broad rims in the drawing. The two square-edged elements retain equal heights on their paired faces.

The wide-open axial ray sets the minimum clear radii in millimeters — S2 from 10.33 to 11.56, S3 from 10.33 to 11.7, S4 from 12.0 to 12.6, S5 from 12.0 to 12.6, S6 from 12.0 to 13, S7 from 12.0 to 13. These values are inferred. The centered infinity trace changed from f/1.637 to f/1.450. The chief ray reached 100.00% of the format corner before and 100.00% after. Canonical validation passed without hidden trim. The patent does not establish the exact bevel dimensions.

## 2026-12-31 — Native-section audit

[Canon Camera Museum section](https://global.canon/ja/c-museum/product/ef470.html) and JP 2018-180366 A, Example 1, Fig. 1, PDF p. 22, both show the rear train rising in steps. The first and last glass vertices are about 214 px apart on the 400 px factory image and 254 px apart on the 402 px patent section over 57.09 mm. The GB plate is outside that span. The last three components are about 40, 44 and 50 px tall from the axis in the factory drawing, about 45, 51 and 56 px in the patent.

The drawn blanks are inferred. Use a shallow cut on S12 at the visible step, from a 9.5 mm blank to an 8.8 mm clear radius. The uncut beam reaches 8.20 mm. The S2, S17 and S18 flats approximate the nearly touching edges while preserving clearance across the 1.16 and 1.52 mm gaps. Extending the full spherical caps to the outer heights violates signed sag limits. Those flat lengths are inferred from the envelope and clearance, not printed dimensions. The site’s 14.175 mm APS-C radius extends beyond the roughly 13.41 mm corner of the EOS M50.

# Audit Log - Minolta AF 100mm f/2.8 Macro

Patent: US 4,764,000, Example 8 / claim 9

## 2026-05-19 - Missing-Sellmeier queue audit

### Patent evidence

- Local patent file checked: `patents/US4764000.pdf`.
- Example 8 / claim table rows confirmed:
  - L4 / d7: nd = 1.74000, vd = 31.72.
  - L5 / d9: nd = 1.69680, vd = 56.47.
  - L7 / d13: nd = 1.80741, vd = 31.59.

### Catalog-search disposition

- Added OHARA `BPH50` from the public OHARA 2017 Zemax / refractiveindex.info formula-3 row; it is the exact coefficient-backed `740317` match for L4.
- Added CDGM `H-LAK12` as a coefficient-backed equivalent for the patent's `697565` family. Public CDGM cross-reference tables map `H-LAK12` (`697562`) to old OHARA `LAL64` (`697565`), but no coefficient-backed public LAL64 row was found, so this remains an equivalent assignment rather than supplier proof.
- No coefficient-backed public match was found for L7 / `807316`.

### Changes made

| Element | Before | After | Disposition |
|---|---|---|---|
| L4 | `Unmatched dense flint (740/317 class...)` | `BPH50 (OHARA)` | Exact catalog match. |
| L5 | `Unmatched high-index crown (697/565 class...)` | `H-LAK12 (CDGM equivalent; patent 697565)` | Coefficient-backed equivalent. |
| L7 | `Unmatched dense lanthanum flint (807/316 class...)` | `807316 - dense lanthanum flint ...` | Unresolved; explicit code retained. |

### Analysis sync

- Updated L4/L5/L7 descriptions and the glass-identification table.

## 2026-06-24 - Folder-wide patent audit

### Patent evidence

- Rechecked local `patents/US4764000.pdf`, Example 8 / claim 9.
- The prior May glass audit remains valid: `BPH50 (OHARA)` for L4, `H-LAK12 (CDGM equivalent; patent 697565)` for L5, and unresolved code `807316` for L7.

### Disposition

- No glass-label, APD, or high-index-status changes were needed in this pass.
- The patent gives no clear apertures. Existing SDs remain inferred from the f/2.83 marginal envelope, 55 mm production filter constraint, edge thickness, and cross-gap sag clearance, so no SD edits were made.

## 2026-11-14 — Published finite-conjugate certification

Patent: US4764000.pdf; source locators below use one-based PDF pages.

| Zoom / keyframe | Field | Before | After | Source and paraxial residual |
|---|---|---|---|---|
| 0 / 1 | `focus.conjugates` | Absent | 266.4 mm, `first-surface` | PDF p. 21, Table 8, Embodiment 8, col. 12; d8=18.36, d12=10.64; offset +4.31984122429e-06 mm (+0.000289886312 depths), other reference 1730.4269 depths; `consistent`, reference discriminated. |
| 0 / 2 | `focus.conjugates` | Absent | 171 mm, `first-surface` | PDF p. 21, Table 8, Embodiment 8, col. 12; d8=27.50, d12=1.50; offset +3.9818814912e-11 mm (+1.4912141e-09 depths), other reference unavailable (object at or behind first surface); `consistent`, reference discriminated. |

State 0/1: reference basis is audit-resolved. "In the tables, object distance represents the distance from the lens system to the focussed object." (PDF p. 19, col. 7) The text names the lens system without identifying a vertex. The first-surface reference is discriminated by the conjugate audit. The negative printed sign denotes the object side; objectDistanceMm stores its positive magnitude. Source length units are interpreted as mm. The distance, focus gaps and image plane are retained without adjustment.

State 0/2: reference basis is audit-resolved. "In the tables, object distance represents the distance from the lens system to the focussed object." (PDF p. 19, col. 7) The text names the lens system without identifying a vertex. The first-surface reference is discriminated by the conjugate audit. The negative printed sign denotes the object side; objectDistanceMm stores its positive magnitude. Source length units are interpreted as mm. The distance, focus gaps and image plane are retained without adjustment.

## 2026-12-24 — L5 glass label

Printed pair 1.69680 / 56.47. L5 now takes the curve of the discontinued SCHOTT LAK31 (1.69673 / 56.42; Δnd −0.0001, Δνd −0.05) in place of CDGM H-LaK12, which missed by −0.29 in νd. The trace keeps the printed nd; only the dispersion curve changes. On axis at infinity the g focus moves by −0.006 mm, F by −0.003 mm and C by +0.001 mm. That is under 0.01 % of the focal length, so it was not compared with the patent's figures.

## 2026-12-31 — Production geometry follow-up

US 4,764,000 Embodiment 8, Fig. 8 at infinity. The archived AF Macro cutaway shares the long D12, isolated two-element third group and inward taper of the fourth element. Both sections show nearly level first and second rims. The production cutaway gives about 329 and 308 px across the first two elements. Fig. 8 gives about 92 and 87 px on a 650 px page. Both ratios favor 21.5–22 mm on L1 at the retained 20.4 mm L2 scale. Reduce both L1 faces from 27 to 21.5 mm. This is an estimate referenced to the adjacent element. The 55 mm filter thread does not establish a glass diameter. A 21-position sweep from infinity to 1:1 at full and half stop radius found no change in admitted fraction at seven field samples. The floating spacings and iris are unchanged.

[Production reference](https://minolta.eazypix.de/AF/100_2,8_macro_cross.jpg)

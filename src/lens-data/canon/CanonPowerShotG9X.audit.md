# CanonPowerShotG9X patent audit

## 2026-09-06 UTC

- Source: local `patents/JP2016161889A.pdf`, Example 1, Fig. 1, PDF page 20. Original PDF retained unchanged and untracked.
- Reviewed the exact embodiment at 600 dpi, distinguishing optical rims from brackets, arrows, and mechanical outlines.

### Semi-diameters

Enlarged the front and rear groups to match the optical rims. The automatic RIM detector cannot establish a full axial span on the faint scanned figure after two attempts, so its ratios were rejected. Manual 600-dpi measurements use approximately 44.9 mm per 1000 pixels across the active glass and independently about 20.6 mm per 459 pixels from S6 to S15. Optical half-heights are about 210, 190, and 200 pixels for L11, L12, L31, giving approximately 9.4, 8.5, and 9.0 mm. Labels, leaders, and the excluded cover block are outside these measurements.

| Surfaces | Before (mm) | After (mm) |
|---|---:|---:|
| 1A / 2A | 6.2 | 9.4 |
| 3 / 4 | 6.1 | 8.5 |
| 14 / 15A | 5.7 | 9.0 |

Central surfaces and STO are unchanged. Revised aspheric departures: S1A -217.0 um, S2A -770.6 um, S15A +99.8 um. Surface scans show no turnover within these apertures. These are diagram-derived modeling estimates, not published clear apertures.

### Glass and identity

Strict catalog coverage: 6/8 before, 7/8 after. All patent nd/vd coordinates are retained. Catalog matches describe spectral proxies, not production supplier identities. No new catalog entry was needed.

Corrected TAFD307 to M-TAFD307. Independently checked the existing six polynomial coefficients, nd 1.88202, vd 37.22, and code 882372 against the [HOYA July 7 catalog](https://www.hoya-opticalworld.com/common/agf/HOYA20260707_include_obsolete.agf), accessed September 6. L23 remains unmatched at 1.84660/20.6; ordinary catalog flints near that index have incompatible Abbe numbers. Romanized the local patent inventor as Akihiko Yuki, consistent with the [same inventor in JP2017037199A](https://patents.google.com/patent/JP2017037199A/ja). Added Canon to the parenthetical camera name.

Normalized assignee metadata to the catalog spelling `Canon Inc.` where needed. Display names follow the data specification, including hyphenated ranges and parenthetical product-case camera names.

## 2026-09-06 UTC — screenshot follow-up

Rechecked Fig. 1 against the screenshot and retained the enlarged L11/L12/L31 rims plus the validated central apertures. The numbered 24/27 cemented assemblies are genuine patent callouts and remain visible.

Backfilled all five Example-1 θgF ratios from PDF pp. 12–13 as normal-line deviations: L11 −0.0043296; L21 −0.0069518; L22/L26 −0.0024254; L23 +0.0084492. Absolute spectral line indices remain unauthored. L23 receives a patent-backed APD tag and a dPgF-corrected Abbe model; its special SnO-rich candidate family has no defensible public Sellmeier identity. Strict catalog coverage remains 7/8.

Camera-fixed L1 reverses at mid (+2.63 then −1.61 mm relative to wide), L2 moves objectward, L3 imageward. The independently moving stop is preserved. No finite-focus table is published and no focus travel is fabricated.

Surface/image-circle audits and the source-station, dispersion, and render-clearance regressions validate this follow-up; final repository gates are recorded in the batch record.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Replaced the air-equivalent fold with Example 1's physical rear stack (local PDF p. 13, ¶0074 surface table and
  zoom data): d15 = 5.14 / 3.38 / 2.74 mm, then a 1.09 mm plate at nd 1.51633, νd 64.1 (surfaces 16–17; no patent
  designation, described in ¶0070 as a filter member) and 1.62 mm to the image plane. Printed BF 7.48 / 5.72 / 5.08 mm
  is reproduced by d15 + 1.09/1.51633 + 1.62. Glass label S-BSL7 (exact nd/νd match; resolves as compatible).
- Paraxial check against the previous data: EFL identical and defocus unchanged at all three zoom stations (the old
  fold was computed exactly). Physical track grows by 1.09 × (1 − 1/1.51633) = 0.371 mm.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP2016161889A.pdf`, Example 1, PDF page 13.
- The source tabulates all three infinity states. The focal lengths match (10.5 / 19.76 / 29.9 mm).
- The zoom gaps after S4, the stop, S13 and S15A match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

# Audit Log - Sony E 50mm F1.8 OSS

Patent: JP 2012-242690 A, Example 2

## 2026-08-13 - Initial patent-figure, identity, and glass audit

- Reviewed ignored local `patents/JP2012242690A.pdf`, especially Example 2 Figure 8, against the new data and analysis sidecar.
- Corrected the inventor metadata to the required romanized names, Toshihide Hayashi and Naoki Miyagawa. This was the root cause of the failing patent-metadata test.
- Figure 8 showed that the initial L211 and L212 envelopes were materially oversized. Tightened surfaces 1-2 from 15.7/14.9 mm to 10.7/10.1 mm and surfaces 3-4 from 14.2/12.2 mm to 9.8/8.4 mm, preserving each element's internal rim taper.
- Confirmed the display name `SONY E 50mm f/1.8 OSS` and SEL50F18 production correlation.
- All nine physical glass media already resolve to trusted catalog curves, so no glass-catalog addition or relabel was needed.

## 2026-08-13 - Screenshot-led diagram and catalog-completeness review

- Re-rendered Example 2 Figure 8 from the ignored patent PDF and compared its oriented silhouette directly with the supplied site screenshot.
- Retained the first-element 10.7/10.1 mm envelope, revised L212 to 10.0/9.6 mm, tightened L213 and L214 to 9.0 mm, L215-L216 to 9.6 mm, L221 to 8.5 mm, and L232 to 9.8 mm. These are conservative figure-matching changes that still contain the f/1.85 and focus/OSS ray envelopes.
- Added the patent's L211-L216, L221, and L231-L232 identifiers to the diagram, plus an explicit OSS annotation over L214. The displayed name remains the verified `SONY E 50mm f/1.8 OSS`.
- Replaced opaque coordinate-only inspector text with the resolver-selected S-LAH55, TAFD35, H-ZF4A, NBFD15, J-SF03, J-SK16, TAC8, and J-SF6 catalog equivalents. Every one of the nine media remains covered by an existing trusted curve; supplier wording remains explicitly non-production-specific.
- Added no catalog glass: the current catalog already covers every medium, and the patent supplies no evidence for APD/ED tags or authored partial dispersion.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Re-read Example 2 on PDF page 11 (¶0057 table): d18 = 5, cover glass CG d19 = 2 with nd10 = 1.5168 / νd10 = 64.2, d20 = 9.15 to the image plane, fixed across all three focus rows. Surface 18 now stores the physical 5.0 mm (legacy 15.468565 = 5 + 2/1.5168 + 9.15) and the plate is a `rearPlates` entry labeled CG with the N-BK7 catalog equivalent, which resolves compatibly for 1.5168 / 64.2.
- Plate check against the folded version: EFL identical and paraxial defocus unchanged to ≤ 1e-6 mm at infinity, 0.025×, and 0.142×; the physical track grows by 0.681435 mm (= 2.0 × (1 − 1/1.5168)) to 75.8016 mm.
- `closeFocusM` moves from 0.457 to 0.458 m because it was the traced air-equivalent conjugate (456.98 mm); the physical object-to-image distance is about 457.66 mm. Surface and image-circle audits pass with no undersized surfaces.

## 2026-09-25 — MTF image-plane census

Visually checked `patents/JP2012242690A.pdf`, Example 2 ¶0057–0059, PDF pp. 10–11. Every one of the 17 powered radii, all thicknesses/gaps, nine lens nd/νd pairs and the CG plate match. No scale or aspheres. Infinity D12=1.796, D14=11.829; middle 2.630/10.994 and closest 6.599/7.027 are correctly retained. Rear path is d18=5, CG t=2 / nd=1.5168 / νd=64.2, d20=9.15 to image S21, already in rearPlates.

Independent EFL=51.299977306 agrees with source 51.30. Air BFL=15.514218449 versus reduced rear distance 5+2/1.5168+9.15=15.468565401 leaves +0.045653049 mm. No transcription error or supported plate-distance correction found. The source describes infinity longitudinal/transverse aberrations but does not explicitly label the image surface as designer best focus. Reference-index axial geometric MTF (32 grid, 812 rays, 10/20/40 lp/mm) prefers +0.021446 mm, score .926139→.990901. That supports a finite-aperture/rounding possibility but cannot establish full-field designer intent.

**Cause/action:** small published-image/paraxial discrepancy; document uncertainty and preserve source values. Offset **+0.045653 → +0.045653 mm**; Section E row deleted, no numerical change/changelog.

Validation: focused runtime/paraxial check; full corpus gates at the ten-lens checkpoint.

## 2026-11-03 — Image-plane consistency (kept as best-focus plane)

Source: local `patents/JP2012242690A.pdf` (text layer), Example 2 ¶0057–0059: every r/d/nd, CG d19 = 2 (1.5168),
d20 = 9.15, and the D12/D14 rows at infinity, 0.025× and 0.142× still match; f = 51.30 reproduces (51.299977).
LENS_DATA_SPEC § Image-Plane Consistency: the real-ray axial best focus lies within 10 depths of the plane.

| Field | Before | After | Justification |
|---|---|---|---|
| Header | "designer intent is unproven, so preserve the printed gaps" | best-focus-plane line | Paraxial +0.046 mm (11.4 depths at f/1.85); real-ray axial best focus +0.021 mm (5.2 depths), axial RMS spot +0.009 mm |

- No gap, plate, keyframe or `closeFocusM` changed. The three-decimal gaps cannot produce 0.046 mm, and the plane
  sits at the spherical-aberration best focus, so it is kept.
- For the record, a paraxial re-solve by magnification would need D12 +0.030 / +0.033 / +0.097 mm at infinity /
  0.025× / 0.142×, so the printed rows do not share one plane shift either way.

Follow-ups:

- None.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “0.025倍” → `"0.025"` | JP 2012-242690 A, Example 2 (PDF p. 11) | 2107.62 mm, first-surface | in focus 0.02403; at the declared distance 0.02450; +5.81 quarter waves |
| 0 / 2 | “最至近距離（0.142倍）” → `"0.142"` | JP 2012-242690 A, Example 2 (PDF p. 11) | 376.16 mm, first-surface | in focus 0.13926; at the declared distance 0.14150; +22.28 quarter waves |

The patent prints a magnification and no object distance for these states. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-31 — Cross-section and traced aperture

JP 2012-242690 A, PDF p. 17, Fig. 8, rotated in `patents/JP2012242690A.pdf`. The axial fit is approximately 3.505 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates. [Sony production diagram](https://www.sony.jp/ichigan/products/SEL50F18/feature_1.html)

The first blank spans about 114 pixels in radius for 418 pixels over the 59.65 mm glass span on the 1740-pixel sheet. L213 has a clear rear land. Surface 4 stops at 11.5 mm to keep a 0.073 mm physical air gap to surface 5 and meet the axial requirement. Its outer shoulder is inferred from the square profile. The 0.93 gap fraction allows that close approach without contact. The old 10.7/10.1 mm front element clipped the beam.

Flat lands, listed by surface with inner and outer radii in mm — 4 (11.5 to 13.1 mm), 6 (10.3 to 12.4 mm).

The centered, wide-open infinity trace changed from f/2.427 to f/1.850. The chief ray reached 90.49% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.


The concave shoulder at S6 is represented by a depth cut. The figure's approximate cap-to-blank ratio is 10.3/12.4 = 0.831 ± 0.010 for one native pixel at each endpoint (about 14.1 px/mm from the axial fit). At 3.90 mm depth the cap ends at 10.295 mm. The uncut beam reaches 9.825 mm with 0.050 mm clearance required. The depth is inferred. The wide-open f-number and corner reach are unchanged to four decimal places.

## 2026-12-31 — Native-section audit

JP 2012-242690 A, Fig. 8, PDF p. 17, rotated native image, compared to [Sony’s optical section](https://www.sony.jp/ichigan/products/SEL50F18/feature_1.html). The glass vertex span is about 843 px over 59.65 mm. Beyond the S6 cut, the native outline shows straight shoulders on the rear of L221 and front of L232. S14 ends about 116 px from the axis on a 135 px blank. S17 ends about 174 px out on a 190 px blank. These correspond to 8.2 and 12.3 mm clear radii on 9.6 and 13.5 mm blanks. The smaller factory section confirms the stepped outline but cannot determine these precise depths.

Use explicit extensions. Cutting the full blanks to the measured shoulders as inferred depths would intercept the uncut beam. S6 remains a depth cut with clearance. The cap dimensions come from the outline, independently of the manufacturer MTF comparison.

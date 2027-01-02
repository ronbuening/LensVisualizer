# Audit Log — FUJIFILM FUJINON XF 16mm f/1.4 R WR

Patent: US 2016/0282590 A1, Example 1 (FUJIFILM Corporation; Tables 1–3, Figure 1)

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Example 1 Tables 1 and 3 on PDF page 15 at 160 dpi: surfaces 26–27 are optical member PP, 2.8500 mm,
  nd 1.51680, νd 64.20, followed by 2.1206 mm air to the image plane; Table 3 `DD25` (L31 → PP) is
  13.7445 / 14.2045 / 16.0338 mm at INFINITY / MIDDLE / CLOSE. These reproduce the old folded S25 values
  17.744056 / 18.204056 / 20.033356 mm exactly.
- S25 `d` and `var` now store the patent `DD25` values, with `rearPlates` PP (N-BK7, the 1.51680 / 64.2 catalog
  match) and `gapAfterMm` 2.1206. Paraxial check against the previous data: EFL and defocus are identical at all
  three focus keyframes (the old fold was exact). Physical track grows by 0.971 mm (2.85 × (1 − 1/1.5168)).

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “β 0.031” → `"0.031"` | US 2016/0282590 A1, Example 1 (PDF p. 15) | 511.61 mm, first-surface | in focus 0.03110; at the declared distance 0.03110; +0.00 quarter waves |
| 0 / 2 | “β 0.209” → `"0.209"` | US 2016/0282590 A1, Example 1 (PDF p. 15) | 61.42 mm, first-surface | in focus 0.20895; at the declared distance 0.20894; −0.07 quarter waves |

The patent prints a magnification and no object distance for these states. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-31 — Front element shoulder

US 2016/0282590 A1, Example 1, PDF p. 2. The concave face of the first element ends in a flat shoulder. The [manufacturer section](https://fujifilm-x.b-cdn.net/wp-content/uploads/2019/10/xf16mmf14-r-wr_cross.png?height=327&width=560) confirms the front element layout. In the patent drawing (section crop scaled to 560 px on its long side), the curved opening spans roughly 226 px across a 294 px blank. These are visual estimates for identifying the shoulder. The modeled blank diameter remains 40 mm.

Extended the flat on S2 from 15.7 to 20 mm to meet the front rim. The optical semi-diameter stays at 15.7 mm. The rim clearance check passed. Sampled diffraction MTF and illumination results were unchanged at full and half stop radius at the initial focus and zoom settings.

# ZEISS BATIS 85mm f/1.8 — integration audit

## 2026-09-15 (UTC)

### Patent geometry

Source: local untracked `patents/JP2015096915A.pdf`, PDF page 35, Fig. 6; inspected at 600 dpi.

S18–S20: 12.35 → 15.8 mm, matching the rear cemented component (about 650 px full height at 47.52 µm/px). S22: 13.678 → 16.8 mm. S21: 12.652 → 14.5 mm; the approximately 16.3 mm figure-sized candidate overlapped the preceding gap under the validator. S5/S6: 16.34 → 16.0 mm, allowing removal of gapSagFrac = 0.95 and passing the default 0.90 policy. The VC bracket is not an optical rim; ignore the automated 22.14 mm L8 reading.

### Glass classification

The patent nd/νd coordinates are retained. The following existing catalog curves pass the shared coordinate guard; they are dispersion proxies, not evidence of a production supplier or historical melt. No complete per-element nC/nF/ng or unsupported partial-dispersion values were introduced. All 11 elements resolve; no additional catalog type is required.

| Element | Patent nd / νd | Runtime curve | Catalog minus patent nd / νd |
| --- | --- | --- | --- |
| L1 | 1.9037 / 31.31 | N-LASF46B | -0.000040 / 0.010 |
| L2 | 1.497 / 81.61 | H-FK61 | 0.000000 / 0.003 |
| L3 | 1.7408 / 27.76 | E-FD13 | -0.000030 / 0.000 |
| L4 | 1.6584 / 50.85 | BACED5 | 0.000040 / 0.010 |
| L5 | 1.4875 / 70.44 | H-QK3L | -0.000010 / 0.000 |
| L6 | 1.7847 / 25.72 | H-ZF13 | 0.000020 / 0.000 |
| L7 | 1.5928 / 68.62 | FCD515 | 0.000020 / 0.010 |
| L8 | 1.8042 / 46.5 | N-LASF44 | 0.000000 / 0.000 |
| L9 | 1.8061 / 33.27 | J-LASFH6 | 0.000000 / 0.075 |
| L10 | 1.4875 / 70.44 | H-QK3L | -0.000010 / 0.000 |
| L11 | 1.5182 / 58.96 | S-NSL3 | 0.000029 / -0.058 |

### Metadata

Display names follow the catalog's uppercase manufacturer/line convention. Canonical maker and assignee spelling and romanized inventor names are used while the analysis preserves source wording and qualified production correlations.


Inventor romanization corroboration: [Hirofumi Tabata](https://patents.google.com/patent/JP2017026716A/en) and [Yasuhiko Obikane](https://patents.google.com/patent/JP2017040874A/en) identify the same Japanese-script names in Tamron publications.

### Second figure, glass and live-diagram review

The second live-site comparison retains the corrected rims. The rear-face limits exclude the patent's short mechanical steps and keep the preceding air gap open. L2 and L7 now carry inferred APD tags with H-FK61 and FCD515 proxy evidence, respectively; no measured patent partial-dispersion values are claimed. Catalog proxy names are explicit in the element inspector. The patent label preserves the leading zero in JP 2015-096915 A, and the specifications identify the VC group without implying that lateral stabilization is simulated.

Infinity, the intermediate |β|=0.025 keyframe, and the |β|=0.125 endpoint are correctly ordered. The live control increases the G1–G2 gap 4.538 → 5.870 → 11.462 mm and decreases G2–STO 13.725 → 12.393 → 6.801 mm: G2 moves imageward.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Example 2 Table 5 on PDF page 21 at 110 dpi: surface 22 d = 14.700; surfaces 23–24 are one plate, 2.500 mm,
  nd 1.5168, νd 64.20; 24 → IMG is 1.000 mm. Fig. 6 (PDF page 35) labels the plate CG. The focus gaps d1/d2
  lie ahead of the stop, so the rear path is fixed at all three published states.
- Surface 22 now stores the printed 14.700 mm, with `rearPlates` CG (N-BK7, the catalog match for 1.5168 / 64.2) and
  gapAfter 1.000 mm. Paraxial check against the previous data: EFL identical and defocus unchanged at all three focus
  states (the old 17.348206751055 mm fold was exact). Physical track grows by 0.852 mm, to 1.190 × EFL.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “1/40: /β/ 0.025; d1 4.580; d2 12.393” → `"0.025"` | JP 2015-096915 A, Example 2 (PDF p. 21) | 3385.41 mm, first-surface | in focus 0.02477; at the declared distance 0.02477; +0.00 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-22 — S8 and S17, retain

JP 2015-096915 A, Example 2. S8 and S17 are same-index planes in different groups. The separate gap probes
show the consequence of a hypothetical edge. Neither a split nor a clipping radius is independently
established.

Wide-open exact traces on a 24 × 24 pupil grid. Loss is the largest extra rejection among passing
off-axis cells at either illustrative radius. The existing transcription supplies no measured openings.

| Test location | Peak axial / all rays, mm | Trial radii, mm | Extra loss, % |
| --- | ---: | ---: | ---: |
| 50% of gap after S7 | 14.12 / 14.80 | 14.54 / 15.25 | 0.6 / 0.0 |
| 50% of gap after S16 | 9.20 / 11.03 | 9.48 / 9.94 | 34.0 / 24.5 |

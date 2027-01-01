# Audit Log - FUJIFILM FUJINON GF45mmF2.8 R WR

Patent: US 2020/0174231 A1, Example 1

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US20200174231A1.pdf`. The patent publishes Example 1 prescription, focus data, asphere data, and Fig. 1 section, but no clear-aperture or semi-diameter table.
- Fig. 1 shows a balanced medium-format retrofocus layout: broad front G1, a smaller moving G2 around the stop, and a broad rear G3 rather than a narrow tail.
- Stored SDs preserve that balance: G1 is about 16.5-20.5 mm, the stop and central moving group contract to roughly 13-15.7 mm, and rear G3 returns to about 17-20.6 mm.
- No SD values changed. Current values remain inferred from the patent figure, f/2.8 stop geometry, focus-group ray envelopes, edge thickness, and cross-gap sag limits.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Example 1 Table 1 on PDF page 16 (rendered at 160 dpi): surface 20 d = 25.000; surfaces 21–22 are the parallel
  plate PP, 3.200 mm, nd 1.51680, νd 64.20, θgF 0.53430; 22 → image is 4.617 mm. The legacy fold
  25.000 + 3.200/1.51680 + 4.617 = 31.726704641 reproduces the old stored value exactly.
- Surface 20 now stores 25 mm, with `rearPlates` PP labeled N-BK7 (exact 1.51680 / 64.2 class; OHARA S-BSL7 is 1.51633)
  and dPgF −0.00152 from the printed θgF, gapAfter 4.617 mm. The focus gaps D6/D17 are unaffected.
- Paraxial check against the previous data: EFL identical and defocus unchanged (worst |Δ| 3.5e-10 mm) at infinity and
  the modeled close focus. Physical track grows by 1.0903 mm to the patent's 110.197 mm.

## 2026-12-31 — Front element shoulder

US 2020/0174231 A1, Example 1, PDF p. 2. The concave face of the first element ends in a flat shoulder. The [manufacturer section](https://fujifilm-x.b-cdn.net/wp-content/uploads/2025/09/gf45mmf28-r-wr_cross.webp?height=327&width=560) confirms the front element layout. In the patent drawing (section crop scaled to 560 px on its long side), the curved opening spans roughly 216 px across a 280 px blank. These are visual estimates for identifying the shoulder. The modeled blank diameter remains 41 mm.

Extended the flat on S2 from 16.5 to 20.5 mm to meet the front rim. The optical semi-diameter stays at 16.5 mm. The rim clearance check passed. Sampled diffraction MTF and illumination results were unchanged at full and half stop radius at the initial focus and zoom settings.

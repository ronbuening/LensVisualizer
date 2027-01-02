# Nikon1NikkorVR1030mmf3556PDZoom — patent, aperture, and glass audit

## 2026-09-26 (UTC)

Source: local `patents/US20180196240A1.pdf`, Example 11 / Table 11; Fig. 30A/B, PDF p. 31. Exact source pages and 600-dpi optical rims were inspected, excluding leaders, brackets, and mechanical outlines.

### Semi-diameters

All SDs retained.

The 600-dpi wide figure gives about 27.8 µm/px. Direct optical half-heights are approximately 9.2/7.5/7.0/4.5/4.3/3.9/3.9/3.6/6.9 mm. Differences from the authored values are small; the automated L12 9.1 mm reading belongs to the adjacent L11 rim. Cemented and stepped edges were inspected directly.

### Glass classification

Coefficient-backed catalog coverage: **9/9 → 9/9 material entries**. Source coordinates are retained. Catalog names designate supplier-neutral spectral proxies, not production suppliers or melt identities. No measured line indices or `dPgF` were invented, and no APD claim was added from branding alone.

| Element | Authored nd / vd | Catalog curve / disposition |
|---|---:|---|
| L11 | 1.61800 / 63.3 | S-PHM52 |
| L12 | 1.62300 / 58.2 | S-BSM15 |
| L13 | 2.00100 / 25.5 | TAFD40 |
| L21 | 1.61900 / 63.9 | M-PCD4 |
| L22 | 1.60300 / 38 | S-TIM5 |
| L23 | 1.58300 / 46.5 | S-BAM3 |
| L24 | 1.49800 / 82.6 | J-FKH1 |
| L31 | 1.61900 / 63.9 | M-PCD4 |
| L41 | 1.51700 / 63.9 | N-BK7 |

### Source and modeling limits

Source W total length 63.0 mm conflicts with the 59.995 mm table sum; no compensating spacing is introduced. Published zoom/focus gaps and inferred stop remain unchanged. No supplier identity or measured anomalous partial dispersion is inferred from the marketed ED designation.

Surface geometry and image-circle floors pass with no undersized or skipped entries. The runtime renderer produces zero trim across sampled zoom/focus states, and the live optical silhouettes were compared with the figures. These checks do not remove the source/model limitations above.

### Second live-diagram review — ED inference and travel

Fig. 30A/B and the local wide/tele silhouettes support the retained SDs and seven aspheric-surface markings. Table 11 orders the zoom stations 10.2 → 20.0 → 29.4 mm. With the image plane fixed, G1 first travels imageward 3.820 mm then objectward 3.040 mm; G2/G3 travel objectward and G4 stays fixed. Infinity-to-near focus moves G3 imageward by 0.410/1.580/3.190 mm at W/M/T. The 0.010-mm middle-state shift of the preceding groups follows the source's rounded D13/D15 sum and is retained.

L24 changes from unflagged to `apd: "inferred"`: its coordinate-compatible J-FKH1 curve has catalog dPgF approximately +0.0337 against the engine baseline. This fills the ED-class diagram color and inspector badge without asserting patent-measured dispersion or a production supplier. No per-lens spectral values are copied from the proxy. Coverage remains 9/9; no new catalog row is needed. The source Nikon Corporation spelling already matches the canonical assignee node.

## 2026-11-14 — Source-backed finite conjugates

Patent: US 2018/0196240 A1.

| Zoom / keyframe | Added distance | Source locator and matching gaps | Paraxial residual |
| --- | --- | --- | --- |
| 1 / 1 | 200 mm, image-plane | PDF p. 84; Example 11, Table 11 [Various Data], close-distance M column | -0.016471384 mm; -0.528815 diffraction depths; alternate -24.332328 depths. |
| 2 / 1 | 200 mm, image-plane | PDF p. 84; Example 11, Table 11 [Various Data], close-distance T column | -0.090412590 mm; -1.779556 diffraction depths; alternate -36.967629 depths. |

- Zoom 1: the patent prints “D 200.00” without an explicit reference definition. The conjugate audit identifies the image-plane reference (`audit-resolved`).
- Zoom 2: the patent prints “D 200.00” without an explicit reference definition. The conjugate audit identifies the image-plane reference (`audit-resolved`).
- Wide state remains uncertified: D=200.00 mm has no explicit reference definition, and the image-plane residual (+0.050758465 mm, +3.263648 depths) and first-surface residual (-0.148039724 mm, -9.638445 depths) do not discriminate the reference.
- The authored gaps and image plane are retained.

## 2026-11-14 — Additional source-backed finite conjugates

| Zoom / keyframe | Source distance and reference | Source locator and matching gaps | Paraxial residual |
| --- | --- | --- | --- |
| 0 / 1 | 200 mm, image-plane | US 2018/0196240 A1, Example 11, Table 11 (PDF p. 84), close-distance W column: D=200.00 mm; d6=18.51 mm, d13=1.98 mm, d15=4.95 mm | +0.050758465 mm; +3.268853 quarter waves; alternate -9.593612. |

The reference follows the declared sibling states in the same source table: image-plane for Table 11 M/T, first-surface for Table 4 closest-focus states. These additional rows are within the limit but the audit cannot independently discriminate their references (`ambiguous-reference`).

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-31 — Front element shoulder

US 2018/0196240 A1, Example 11, Fig. 30A, wide end. The concave face of the first element ends in a flat shoulder. The [manufacturer section](https://nij.nikon.com/cms/products/nikkor/1mount/1_nikkor_vr_10-30mm_f35-56_pd-zoom/img/spec/pic_03.png) confirms the front element layout. In the patent drawing (page scaled to 1550 px on its long side), the curved opening spans roughly 122 px across a 155 px blank. These are visual estimates for identifying the shoulder. The modeled blank diameter remains 16.8 mm.

Extended the flat on S2 from 6.8 to 8.4 mm to meet the front rim. The optical semi-diameter stays at 6.8 mm. The rim clearance check passed. Sampled diffraction MTF and illumination results were unchanged at full and half stop radius at the initial focus and zoom settings.

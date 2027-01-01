# MirandaAutoEC135mmf28 — patent, aperture, and glass audit

## 2026-09-26 (UTC)

Source: local `patents/JPA 1976074627-000000.pdf`, Example 1, Fig. 1, PDF p. 4; prescription p. 3. Exact source pages and 600-dpi optical rims were inspected, excluding leaders, brackets, and mechanical outlines.

### Semi-diameters

All SDs retained.

The initial automated crop touched an edge and was rejected. The wider crop 0.32,0.16,0.54,0.28 at 600 dpi gives approximately 68.4 µm/px. Manual rims are about 23/21/15.4/11.7/11.7 mm, versus authored 26.5/24/18/13.5/13.5; differences are around the figure-noise threshold. The apparent larger L3/L5 automated readings pick up leaders, not optical rims. Retain the ray-clearance values.

### Glass classification

Coefficient-backed catalog coverage: **2/5 → 5/5 material entries**. Source coordinates are retained. Catalog names designate supplier-neutral spectral proxies, not production suppliers or melt identities. No measured line indices or `dPgF` were invented, and no APD claim was added from branding alone.

| Element | Authored nd / vd | Catalog curve / disposition |
|---|---:|---|
| L1 | 1.58913 / 61 | S-BAL35R |
| L2 | 1.58913 / 61 | S-BAL35R |
| L3 | 1.78472 / 25.6 | J-SF11 |
| L4 | 1.71736 / 29.5 | S-TIH1 |
| L5 | 1.62041 / 60.2 | J-SK16 |

The OHARA S-BAL35R addition uses the [manufacturer 25-04 datasheet](https://www.ohara-inc.co.jp/assets/en/product/pdf/esbal35r.pdf), with published Sellmeier constants and code 589610. Catalog integrity checks pass without changing coordinate tolerances. The Miranda 135mm L5 now uses the existing J-SK16 curve (1.62041/60.25) for its 1.62041/60.2 coordinate rather than treating the rounded-code difference as evidence against a qualified proxy.

### Source and modeling limits

The printed normalized f=100 and BFD=46.916 do not reproduce exactly from the table. The existing uniformly scaled prescription and its computed image-plane distance remain unchanged; this audit does not force agreement. The patent cover reads 島田 邦夫 (Kunio Shimada), not the draft transcription 富田 錦夫.

Surface geometry and image-circle floors pass with no undersized or skipped entries. The runtime renderer produces zero trim across sampled zoom/focus states, and the live optical silhouettes were compared with the figures. These checks do not remove the source/model limitations above.

### Second live-diagram review — optical rims and labels

At the same 39.1 µm/px scale, direct top/bottom readings in Fig. 1 place L3/L5/L6 near 7.3–7.8 mm. Leader curves inflated the automated envelope readings. The live diagram showed the rear positive lenses standing above L2, unlike the figure. S5/S6/S10/S11/S12 change from 9.5/8.2/9.1/9.65/9.65 to 8.0/8.0/8.0/8.0/8.0 mm; the modest allowance preserves the format-corner chief ray. Other rims remain unchanged. Labels now read L1–L6, matching the source element names.

All six catalog curves remain compatible. Ordinary glass colors remain appropriate; there is no new source-backed APD classification. The focus control correctly reads “Not modeled”: the static patent does not establish travel direction or endpoints. There is no zoom control. The source applicant remains consolidated under Miranda Camera Co., Ltd.

## 2027-01-01 — Production specifications and optical evidence

JP S51-074627 A sole Fig. 1 infinity. JAPB records six straight blades on the 55 mm filter Auto Miranda EC specimen weighing 356 g. The click list ends at f/16. Keep the DX-3 chart’s f/22 limit pending evidence that this applies to a distinct production version. The chart gives no shoulder dimensions.

Record 6 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[japb.net](https://japb.net/gear/gear-review-index/ds_miranda-135f28-ec/)

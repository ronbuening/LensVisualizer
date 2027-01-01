# MirandaAutoEC35mmf28 — patent, aperture, and glass audit

## 2026-09-26 (UTC)

Source: local `patents/JPA 1976053823-000000.pdf`, Example 1, Fig. 1, PDF p. 4; prescription p. 3. Exact source pages and 600-dpi optical rims were inspected, excluding leaders, brackets, and mechanical outlines.

### Semi-diameters

S1/S2 17.4/14.4 → 12.2/11.6; S3/S4 13.0/12.5 → 8.0/8.0 mm.

The 600-dpi glass span is about 883 px for 34.54 mm (39.1 µm/px). Direct top/bottom optical-rim readings give approximately 12.1 mm for L1 and 7.9 mm for L2, excluding the labels and leader curves below the axis. The much larger initial front apertures were ray-envelope estimates. Other apertures retain ray-clearance allowances; shrinking the whole prescription to a schematic silhouette is not justified.

### Glass classification

Coefficient-backed catalog coverage: **6/6 → 6/6 material entries**. Source coordinates are retained. Catalog names designate supplier-neutral spectral proxies, not production suppliers or melt identities. No measured line indices or `dPgF` were invented, and no APD claim was added from branding alone.

| Element | Authored nd / vd | Catalog curve / disposition |
|---|---:|---|
| L1 | 1.51633 / 64 | N-BK7 |
| L2 | 1.75700 / 47.8 | S-LAM54 |
| L3 | 1.63930 / 44.8 | S-BAM12 |
| L4 | 1.71736 / 29.5 | SF1 |
| L5 | 1.62041 / 60.2 | J-SK16 |
| L6 | 1.62041 / 60.2 | J-SK16 |

### Source and modeling limits

The full 135-format corner chief ray clears. This does not establish full-pupil corner illumination; old 401-ray throughput counts have been removed from the analysis because they described the initial apertures.

Surface geometry and image-circle floors pass with no undersized or skipped entries. The runtime renderer produces zero trim across sampled zoom/focus states, and the live optical silhouettes were compared with the figures. These checks do not remove the source/model limitations above.

### Second live-diagram review — optical rims and labels

At the same 39.1 µm/px scale, direct top/bottom readings in Fig. 1 place L3/L5/L6 near 7.3–7.8 mm. Leader curves inflated the automated envelope readings. The live diagram showed the rear positive lenses standing above L2, unlike the figure. S5/S6/S10/S11/S12 change from 9.5/8.2/9.1/9.65/9.65 to 8.0/8.0/8.0/8.0/8.0 mm; the modest allowance preserves the format-corner chief ray. Other rims remain unchanged. Labels now read L1–L6, matching the source element names.

All six catalog curves remain compatible. Ordinary glass colors remain appropriate; there is no new source-backed APD classification. The focus control correctly reads “Not modeled”: the static patent does not establish travel direction or endpoints. There is no zoom control. The source applicant remains consolidated under Miranda Camera Co., Ltd.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design` = 2.8: `patents/JPA 1976053823-000000.pdf` PDF p. 4 (gazette p. 150), 第3図, which the text on the same page names as the Example 1 aberration diagram (第3図は第1実施例の収差図). Its spherical-aberration axis is labelled 1:2.8 at the top, then 1:3.4, 1:4 and 1:5.6 (read from a 300 dpi render). The Example 1 table heading (PDF p. 3) prints only f = 100, back focus 109.50 and overall length 208.18; the description (PDF p. 2) gives 口径比 "2.8前後" for the invention generally. The stop's `nominalFNumber` 2.8 passes the 0.5% guard.
- Reconciled: a 330 dpi crop of 第3図 shows both spherical-aberration curves reaching the top line labelled 1:2.8,
  so Example 1 is plotted wide open at 1:2.8. The page 2 description assumes the same aperture (口径比が2.8前後).
  Example 1's table names no f-number, so the aberration figure is the example-level source.

## 2027-01-01 — Production specifications and optical evidence

JP S51-053823 A Example 1 Fig. 1 infinity. JAPB’s Auto EC 35 mm f/2.8 specimen has six straight blades and stops to f/16. The external views and aperture data leave the rear shoulder and clear radius unresolved.

Record 6 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[japb.net](https://japb.net/gear/gear-review-index/ds_miranda-35f28-ec/)

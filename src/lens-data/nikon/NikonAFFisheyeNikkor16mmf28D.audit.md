# Audit Log — Nikon AF Fisheye-Nikkor 16mm f/2.8D

Patent: US 5,434,713 A, Example 1 / Figure 1.

## 2026-08-06 — New-lens patent-figure, SD, and glass audit

### Semi-diameters

The patent drawing shows the rear four optical components materially wider than the first draft. The revised apertures preserve each component's profile while staying below the physical validator limits.

| Surfaces | Before (mm) | After (mm) |
|---|---:|---:|
| 3–4 | 16.9, 11.3 | 18.0, 12.0 |
| 5–7 | 10.25, 10.25, 7.35 | 11.0, 11.0, 7.9 |
| 8–10 | 8.45, 8.45, 8.45 | 10.0, 10.0, 10.0 |
| 11–13 | 9.9, 10.25, 10.9 | 11.1, 11.5, 12.2 |

Surface 2 remains at 14.3 mm because its steep rim and adjacent gap are the physical limits. The stored revision passes the full surface validator and image-circle audit without layout clipping.

### Glass and identity

- Classified L1, L32, L42, and L51 as coefficient-backed HIKARI J-LAK01, J-LASF017, J-K3, and J-PKH1 optical equivalents. Each annotation retains the patent coordinate and explicitly leaves the production supplier unspecified.
- The other four elements already resolve through compatible catalog class tokens. The patent gives no line-index or partial-dispersion table, so no APD claim was introduced.
- Confirmed Nikon's display designation as `NIKON AF FISHEYE-NIKKOR 16mm f/2.8D`.

## 2026-08-06 — Screenshot display and element-label audit

- Rechecked the supplied viewer screenshot against Example 1 / Figure 1 after the SD revision above. The element shapes, three cemented junctions, all-spherical flag, and revised apertures remain source-consistent; both focused geometry audits pass.
- Added the patent's compound identifiers `L1`, `L2`, `L31`, `L32`, `L41`, `L42`, `L51`, and `L52` to the diagram while retaining the patent component labels `L3`, `L4`, and `L5` for the three cemented pairs.
- Reconfirmed the Nikon display designation and the romanized inventor name Haruo Sato. No patent partial-dispersion evidence supports an APD flag.

## 2026-10-04 — Patent filter left out as optional

- Patent check (US 5,434,713, First Embodiment, Table 1): surfaces 14–15 are both printed `r = 0.000` (flat), 1.20 mm
  thick, n 1.51680, ν 64.1, 0.88 mm behind the last element, with Bf 38.5974 mm behind the plate. Fig. 1 labels it F.
- The patent calls F "a so-called filter" that can be "disposed everywhere in the optical system" and says that with
  none the fundamental performance is unaffected. Filters the source calls optional are not modeled, so the file is
  unchanged: no plate, and the last gap is the filter-absent back focus, 0.88 + 1.20/1.51680 + 38.5974 = 40.268539 mm.
- The header and the inline comment now give that reason in place of "filter normalization".


## 2026-10-29 — F-mount surface and glass reinspection

Fresh direct Figure 1 review: `patents/US5434713.pdf`, PDF page 2, rendered at 600 dpi. Native page raster 300 dpi; the approximately 1580 px S1–S13 span at 600 dpi over 59.7383 mm gives about 26.45 px/mm, or 13.22 native px/mm. Every convex/concave face and all three cemented boundaries were inspected. The original clearly resolves large concave rear seats on L1 and L2. Added extensions at S2 (14.3 mm optical cap →26.0 mm drawn rim) and S4 (12.0→18.0 mm), retaining the original optical caps.

No inferred rim cut is authored on this fisheye. The source’s L3 rear silhouette continues its curved face toward a taller rim; it does not show a flat cap-end seat at the constrained 7.9 mm S7 cap, so no invented extension is used there. Cemented S6/S9/S12 cannot use this feature. Other faces retain their existing geometry. The declared equisolid modeling inference, vector launch/projection fields,72° rim-angle and 0.92 gap allowance are retained.

The optional source filter F (Table 1 S14–S15,1.20 mm, nd 1.51680/νd 64.1) stays unmodeled under the standing decision. Its existing filter-absent final spacing is unchanged; it is recorded separately and is not counted among eight physical lens media.

Fresh source glass review: `patents/US5434713.pdf`, First Embodiment Table 1 and explicit d-line definition on PDF page 8; optional-filter description also rechecked. All 8 lens-media nd/νd pairs match the source and retain its d-line convention (587.6 nm). No source θgF/partial-dispersion, extra spectral-line indices or glass-dispersion coefficient table is published; no APD flag or spectral datum is inferred from the source.

| Medium | Source nd / νd | Current coefficient-backed proxy |
|---|---|---|
| L1 | 1.640000 / 60 | J-LAK01 |
| L2 | 1.620410 / 60.1 | N-SK16 |
| L31 | 1.625880 / 35.7 | F1 |
| L32 | 1.796680 / 45.4 | J-LASF017 |
| L41 | 1.581440 / 40.8 | PBL25 |
| L42 | 1.518230 / 58.9 | J-K3 |
| L51 | 1.518600 / 70 | J-PKH1 |
| L52 | 1.784700 / 26.1 | S-TIH23 |

Coverage: 8/8 modeled media, representing 8 physical lens elements. All available curves remain qualified spectral proxies; source coordinates are authoritative, and supplier/melt identity is unconfirmed. No tolerance is relaxed.

Verification: focused surface and projection-aware image-circle audits, aperture census, and actual native SVG shapes/render diagnostics at nine focus/zoom states (prime-lens zoom states coincide); no inferred cut was authored. No hidden rim trim was observed. Current-label glass resolver, `assertCatalogConsistent()` and the shared dispersion/partial-dispersion suites pass (2 files, 93 tests). Full repository gates are recorded by the coordinator at commit time.

## 2026-11-14 — Source-backed finite conjugates

Patent: US 5,434,713 A.

| Zoom / keyframe | Added distance | Source locator and matching gaps | Paraxial residual |
| --- | --- | --- | --- |
| 0 / 1 | 457.2746 mm, first-surface | PDF p. 8; First Embodiment, Table 1, finite β=−0.0333 row: d7=11.3033, Bf=39.0700 mm | +0.003185571 mm; +0.314104 diffraction depths; alternate +14.140415 depths. |

- Reference definition: “The symbol d0 is the distance from the object to the top of the closest-to-object lens” (PDF p. 8).
- The authored gaps and image plane are retained.

## 2026-12-24 — L52 glass label

- Printed pair: 1.78470 / 26.1 (d line). New label row: SF56A (SCHOTT), 1.78470 / 26.08, Δnd 0.0000, Δνd −0.02. The previous label's row, S-TIH23 (OHARA), missed by Δνd +0.19. PgF changes from 0.6136 to 0.6098.
- Axial colour at infinity, from the d focus: near the axis F moves from −0.082 to −0.074 mm and g from −0.076 to −0.067 mm; at full aperture F moves from +0.057 to +0.067 mm and g from +0.195 to +0.207 mm.
- US 5,434,713 has lens sections only, so there is no colour plot to compare. SF56A is the discontinued leaded glass at these coordinates; the production supplier stays open.

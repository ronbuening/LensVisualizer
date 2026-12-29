# Audit Log — Canon EF 100-400mm f/4.5-5.6 L IS USM

## 2026-10-30 — Original-patent heights, concave ends and glass

Original: supplied `patents/JP_2000047107_A.pdf`, JP 2000-47107 A, Numerical Example 2. The publication, inventor Hiroshi Endo, Canon applicant and 2000-02-18 publication date are legible on p.1. Prescription begins at the foot of p.6 and continues on p.7; corresponding wide/infinity section is Fig. 6 on p.13 (caption mapping on p.10). Table 2 on p.9 gives the wide/tele 4 m focus motions. The scan is readable but has no text layer, so values and figures were read from extracted native page images rather than treating empty text extraction as an absent source.

### Shape decisions

The original pages are 1656×2339 px at 200 ppi. Fig. 6 was inspected at native resolution; a 600-dpi page render only upsamples those pixels. The first/last refracting-vertex span is approximately 926 px for the model's 158.28 mm wide/infinity glass-vertex length, giving approximately 5.85 native px/mm (0.17 mm/px before schematic uncertainty). Brackets labeled L1–L6, zoom arrows and the SP leader are excluded. Every element, concave end, direct doublet interface and both triplet interfaces was inspected; no hybrid resin or separately modeled cement is published.

| Element / surfaces      | Before               | After / retained decision                         | Evidence                                                                                                                                                                                                                                                                       |
| ----------------------- | -------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| E1, surfaces 1/2        | `sd: 36` / 36 mm     | Retained                                          | Fig. 6 front collector; front/rear caps reach their outer edges without a resolved separate land.                                                                                                                                                                              |
| E2, surface 4           | `sd: 36` mm, no cut  | `sd: 36` retained; inferred `rimCutDepthMm: 9.48` | Upper cap/outer heights approximately 185/193 native px: q≈0.959 with ±(1+q)/193≈0.010 one-pixel endpoint uncertainty. Adopted spherical cap radius 34.4945 mm gives q = 0.9582 and a 1.5055 mm land. The source does not dimension the depth, so rimCutDepthSource is absent. |
| E3, surfaces 5/6        | `sd: 34.5` / 34.5 mm | Retained                                          | The neighboring near-flat rear face and front-group relative heights agree with the existing inferred apertures within schematic precision.                                                                                                                                    |
| E4–E6, surfaces 8–12    | `sd: 13.85–14.1` mm  | Retained                                          | G2 relative height is within approximately 12% of the existing model ratio to G1. Source doublet surface 11 stays a transparent shared interface.                                                                                                                              |
| E7–E9, surfaces 13–18   | `sd: 15.6` mm        | Retained                                          | G3 relative height is within approximately 8% of the model ratio. The horizontal stroke beneath the group is its bracket, not an equal-height glass block or rim extension.                                                                                                    |
| E10, surfaces 20/21     | `sd: 15.3` mm        | Retained                                          | G4 concave front and rear cap reach the drawn edges; the existing relative height matches the figure.                                                                                                                                                                          |
| E11–E14, surfaces 22–29 | `sd: 15.6` mm        | Retained                                          | All four G5 elements and close air gaps inspected. Group bracket and zoom arrow rejected as rim evidence.                                                                                                                                                                      |
| E15–E17, surfaces 30–33 | `sd: 14.8` mm        | Retained                                          | Rear triplet outlines connect and its two bonded interfaces remain transparent; no opaque junction lands are added.                                                                                                                                                            |

No R/d or stop correction is indicated by the table check. The omitted source surface 7 remains an inactive air/air plane; its 2.00 mm spacing remains folded into the preceding air space. The existing `gapSagFrac: 0.96` policy is retained without relaxation; source stations and the qualified 1.8 m focus reconstruction are unchanged. Table 2's published 4 m movements remain separate from that reconstruction.

The inferred surface 4 cut clears the full standard zoom/focus beam guard. An independent collimated-launch dense beam probe over 21 zoom × 21 focus-control positions reaches 33.8161 mm against cut radius 34.4945 mm, with required margin 0.1035 mm, no clipped beam ray and no unlaunchable field. Extra finite launches at the three existing 1.8 m reconstructed states also clear the guard; separate source-configuration checks use Table 2's 4 m G4 shifts −1.000 mm and G6 shifts +0.754/+5.610 mm at wide/tele. Those diagnostic finite configurations are not written as certified conjugates in the catalog. These are sampled runtime findings, not proof of continuous 3D/skew-ray clearance. Actual SVG comparisons cover wide/middle/tele and three focus-control positions, with 17 finite connected element paths and zero hidden trimming per view. IS decentering is unmodeled.

### Glass decisions

Every indexed medium was checked against the original numerical table, including both cemented units. ¶0047 on p.5 defines nᵢ/νᵢ without specifying a wavelength; the source reference line remains unknown. Full original-prose review found no numerical-table wavelength definition; p.10 identifies d/g aberration-curve labels, which do not explicitly anchor the nᵢ/νᵢ table. All 17 media therefore change from coordinate-derived labels to Unmatched with indexReferenceNote; approximate d-line tracing retains the numeric pairs while all catalog curves are disabled. No C/F/g indices, PgF/dPgF or element-specific APD evidence is supplied. No per-lens numerical spectral override is authored, and no source numerical cement, resin, filter or rear plate is omitted.

| Source element | Source n / ν   | Former label or class         | Disabled former curve |
| -------------- | -------------- | ----------------------------- | --------------------- |
| E1 / E11       | 1.48749 / 70.2 | 487702                        | S-FSL5                |
| E2             | 1.74950 / 35.0 | 750350                        | H-LaF4                |
| E3             | 1.43387 / 95.1 | CaF2 correlation              | CaF2                  |
| E4             | 1.71300 / 53.9 | 713539                        | LAC8                  |
| E5             | 1.62299 / 58.2 | 623582                        | S-BSM15               |
| E6             | 1.84666 / 23.8 | 847238                        | J-SF03                |
| E7             | 1.43875 / 95.0 | 439950 / Super UD correlation | S-FPL53               |
| E8             | 1.70154 / 41.2 | 702412                        | BAFD7                 |
| E9             | 1.62012 / 49.5 | K-SSK9 qualified proxy        | K-SSK9                |
| E10            | 1.60311 / 60.6 | 603606                        | N-SK14                |
| E12            | 1.80518 / 25.4 | 805254                        | N-SF6                 |
| E13            | 1.51633 / 64.1 | 516641                        | S-BSL7                |
| E14            | 1.66672 / 48.3 | 667483                        | BAF11                 |
| E15            | 1.83481 / 42.7 | 835427                        | S-LAH55V              |
| E16            | 1.72825 / 28.5 | 728285                        | S-TIH10               |
| E17            | 1.77250 / 49.6 | 773496                        | J-LASF016             |

All 17 media are unresolved in this review (0/17 active catalog curves). Their numerical index/Abbe pairs are unchanged; each indexReferenceNote states that the source spectral line is unspecified and the d-line convention is approximate. The discarded coordinate-derived curves above are historical audit evidence, not current material assignments. K-SSK9's catalog Abbe 49.8 cannot establish the source's 49.5 reference, and production fluorite/Super UD descriptions cannot identify the source medium or wavelength. Analysis element labels, glass table, roles and source qualifications agree with the Unmatched data. No new supplier, melt, chemistry or APD claim is made.

## 2026-10-30 — Runtime interpolation follow-up; source coverage reused

This follow-up reuses the completed original-PDF shape/glass coverage and its actual 2026-10-30 date; no new original
inspection or fresh-review count is claimed. R/d, caps, the surface-4 inferred cut, unmatched media and controls remain
unchanged. A 65-position diagnostic copy matches runtime positions and stop diameters at focus controls 0/0.5/1
exactly, with maximum geometry difference zero.

All 65 full-frame chiefs converge and clear. Forty-eight aperture samples stay within 3% of their nominal value;
14 interpolated positions are limited at surface 17 and three at 12. Worst: f/5.949586497 versus 5.5375 (+7.441743%),
near displayed 303.82 mm. These limits are independent of the previously cleared surface-4 cut.

Worst infinity defocus is 21.492391071 mm at t = 0.8125: BF 127.324891071 versus image gap 105.8325 mm,
actual EFL 309.426408480 versus displayed 303.8175 mm. The three source-anchor BF residuals are
+0.006000803/+0.010194756/−0.013072788 mm. The source does not supply a continuous cam, so interpolated controls
remain illustrative rather than focus-preserving. The approximate d-line tracing convention for the unknown source
index reference remains explicit; these numerical matches do not resolve it. The analysis now separates quantitative
source anchors, sampled runtime limits and production correlation. No prescription or tolerance is changed.

### 2026-10-30 — Finite-object supplement and launch-scope clarification

The original 3,837,997-ray dense probe used collimated launches at every focus-control
position because the deliverable has no source-certified finite conjugates. Its
focus census validates changed geometry, not a focused finite-object prescription.
The separate earlier 1.8 m keyframe and source 4 m motion checks remain valid,
limited diagnostics; they did not cover actual conjugates through the full cam.

A new geometry-identical 21 zoom × 21 focus clone reproduces positions and current
iris radii to 2.84e−14 mm. Of 420 non-infinity controls, 354 have positive actual
Gaussian object distances at the modeled image plane; 66 produce virtual Gaussian
objects and cannot represent real front-object imaging. A mixed diagnostic uses
those 354 actual finite points and retains collimated launches at infinity and the
66 virtual controls. Across 3,498,837 accepted beam rays, maximum S4 reach is
33.816375 mm against cut radius 34.494532 mm and required margin 0.103484 mm; there
are zero cut/margin violations and no unlaunchable field. This is not a claim of
420 real finite conjugates.

A separate positive-object supplement launches from image-plane distances
1800 mm / focus at all 420 non-infinity controls, plus collimated infinity. Its
3,412,929 accepted beam rays reach at most 33.816187 mm at S4, with zero cut/margin
violations and no unlaunchable field. These positive objects are not necessarily
focused and are not source-certified distances. Both probes use the canonical
field range, a 41×41 launch grid, 0.5° field steps and adaptive edge refinement.
The precise historical source-review dates, R/d, gap controls, cut and clear caps
are unchanged. These are additional centered runtime-clearance results, separate
from source fidelity, continuous 3D clearance and production focus correlation.

## 2026-10-31 — d-line inferred from printed coordinates

Scope: reference-line classification and catalog curves only. No source pair, geometry, rim, stop or control changed, and no new whole-lens review is claimed.

The patent names no spectral line for its index and Abbe columns, and the 2026-10-30 review marked every medium `Unmatched` for that reason. Under the coordinate test in `src/lens-data/LENS_DATA_SPEC.md`, 16 of 17 printed pairs match a catalog nd/νd within |Δn| ≤ 6e-5 and |Δν| ≤ 0.15, and none matches a catalog ne/νe. The table is therefore read as d-line, and the per-element `indexReferenceNote` fields are removed.

16 media carry qualified catalog curves. Rows keep the earlier selection where it is still an exact match. Catalog-copied C/F/g indices and dPgF stay removed. Supplier, melt and chemistry stay unspecified.

| Element | Printed n / ν | Curve | Δn | Δν |
| --- | --- | --- | --- | --- |
| Element 1 | 1.48749 / 70.2 | S-FSL5 | -0.000000 | +0.036 |
| Element 2 | 1.7495 / 35 | H-LaF4 | +0.000000 | -0.011 |
| Element 3 | 1.43387 / 95.1 | CaF2 | -0.000021 | -0.104 |
| Element 4 | 1.713 / 53.9 | LAC8 | -0.000000 | +0.039 |
| Element 5 | 1.62299 / 58.2 | S-BSM15 | +0.000002 | -0.034 |
| Element 6 | 1.84666 / 23.8 | J-SF03 | +0.000000 | -0.003 |
| Element 7 | 1.43875 / 95 | S-FPL53 | +0.000000 | -0.054 |
| Element 8 | 1.70154 / 41.2 | BAFD7 | +0.000003 | -0.051 |
| Element 10 | 1.60311 / 60.6 | N-SK14 | +0.000000 | -0.003 |
| Element 11 | 1.48749 / 70.2 | S-FSL5 | -0.000000 | +0.036 |
| Element 12 | 1.80518 / 25.4 | N-SF6 | +0.000000 | -0.040 |
| Element 13 | 1.51633 / 64.1 | S-BSL7 | -0.000000 | +0.042 |
| Element 14 | 1.66672 / 48.3 | BAF11 | +0.000001 | +0.083 |
| Element 15 | 1.83481 / 42.7 | S-LAH55V | -0.000003 | +0.025 |
| Element 16 | 1.72825 / 28.5 | S-TIH10 | -0.000000 | -0.039 |
| Element 17 | 1.7725 / 49.6 | J-LASF016 | +0.000000 | +0.020 |

The other medium has no exact catalog match and stays `Unmatched`: Element 9 (1.62012 / 49.5).

## 2026-12-22 — S7, retain

JP 2000-47107 A, Numerical Example 2. S7 is a bookkeeping row with d7 = 2.00 mm. A split preserves the same
propagation. A separate opaque boundary is unverified.

Wide-open exact traces at -2 mm from vertex after S6 give peak sampled axial / all-field radii of 14.05 /
14.43 mm. Illustrative circular limits of 14.47 / 15.17 mm reject at most 0.0% / 0.0% of otherwise passing
off-axis cells on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP_2000047107_A.pdf`, Numerical Example 2, PDF page 7.
- The source tabulates all three infinity states. The focal lengths match (102.68 / 161.53 / 389.19 mm).
- The zoom gaps after S12, the stop, S21, S29 and S33 match the print at every station.
- The gap after S6 is the printed spacing plus a constant 2.000 mm.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

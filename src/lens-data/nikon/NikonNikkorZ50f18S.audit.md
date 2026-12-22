# Audit Log — NIKON NIKKOR Z 50mm f/1.8 S

Patent: WO2019/220618 A1, Example 9

## Historical audits prior to 2026-10-29

The May and September reviews checked WO 2019/220618 A1, Example 9, Table 9 against all
26 rows, including A4–A10 on 6, 16 and 17. The 0.100 mm bonded layer at 6A was restored with
nd 1.56093 and νd 36.6. The κ = 1 to K = 0 conversion is consistent with the modeled profile.
Equation (A) is absent from both the inspected copy and JP 7131609 B2 pp. 11–12.
The later glass table below supersedes early relabels. No partial dispersion was inferred from Table 9.

The October Figure 17 review used 48.767 mm over 1,074 native pixels. S11 and S14 now
match their partners' outer radii. The figure-derived cap ends at 11.54 and 10.92 mm would
respectively clip the stated axial ray and leave only 0.08 mm. The adopted lands leave 1.40
and 2.10 mm to the stop plane. S23 limits the modeled half field to 24.63°.
Steps at bonded joints 2, 10 and 21 are preserved.

[Detailed source readings and superseded decisions](https://github.com/ronbuening/LensVisualizer/blob/aa4fb6b789ad30f0f2c2986e555d946498cca5cc/src/lens-data/nikon/NikonNikkorZ50f18S.audit.md#L5-L158)

## 2026-09-23 — Filter modeled as `rearPlates`

- Replaced the air-equivalent surface-24 gap (12.554852 mm) with Table 9's physical rear stack (PDF p. 52, printed
  p. 50; FL named as a removable filter in ¶0127, PDF p. 50): surface 24 d = 10.500 mm, then `rearPlates` FL 1.600 mm,
  nd 1.51680, νd 64.1 (J-BK7A, compatible catalog match), and D26 = 1.000 mm at both focus states.
- Paraxial check against the previous data: EFL identical; defocus unchanged at infinity and close focus (the old fold
  was computed exactly). Physical track grows by 0.545 mm to the patent's 92.330 mm total length, so `closeFocusM` returns
  from the D0-preserving 0.399455 m to the source's 0.4 m object-to-image distance (D0 = 307.67 mm is unchanged).

## 2026-10-27 — Rim-cut figure review

Figure 17 (PDF p. 154, native 300 ppi CCITT raster, axis vertical) was read element by element on the leader-free half
and checked on the other, for flat lands square to the axis at the rims of concave faces. Scale 0.0454 mm/px (L13 rear
to L23 rear vertex, 48.767 mm over 1074 px).

| Surface | Figure land (cap end ÷ element edge) | Cut depth | Cut radius | sd | Largest stated axial ray |
|---|---|---|---|---|---|
| 11 (L16 rear, R 20.990) | 0.855 (271.5/318 px; 274.5/320.5) | 3.77 mm | 12.00 mm | 13.5 (was 12.0) | 11.68 mm |
| 14 (L21 front, R −23.418) | 0.888 (237.5/267.5 px; 240/270.5) | 3.02 mm | 11.50 mm | 12.3 (was 11.5) | 10.84 mm |
| 23 (L33 front, R −50.208) | 0.952 (391.5/411 px; 393.5/413.5) | 3.01 mm | 17.12 mm | 18.0 | 3.85 mm |

- Surface 11: cut radius 12.0023 mm. The beams reach 11.4807 mm there (at infinity, 0.09°), a clearance of
  0.5216 mm against a 0.05 mm margin, 0.4716 mm spare.
- Surface 14: cut radius 11.5032 mm. The beams reach 11.37 mm there (focusT 0.05, 10.50°), a clearance of 0.1332 mm
  against a 0.05 mm margin, 0.0832 mm spare.
- Surface 23: cut radius 17.1228 mm. The beams reach 16.7591 mm there (focusT 0.15, 25.03°), a clearance of
  0.3636 mm against a 0.0514 mm margin, 0.3123 mm spare.

## 2026-10-29 — Patent rim-extension review

Directly re-read `patents/WO2019220618A1.pdf`, PDF p. 154, Figure 17 / Example 9, including a 600 dpi crop of the complete section. Native scale remains 22.023 px/mm from the 1074 px L13-rear to L23-rear vertex span / 48.767 mm.

No data change is supported. All three resolved concave lands, surfaces 11, 14 and 23, already carry cuts that pass the inferred-beam rule; they keep the cap ends and drawn rims recorded above. The other concave air faces reach their corners. The visible steps at 2, 10 and 21 are cemented junctions, where an air-face rim extension is not valid. No additional resolved flat land needs `rimExtensionSd`, and no new clear-aperture clipping was added.

Validation: `audit:surface` and `audit:image-circle` pass on the retained data. Parent records full gates with the three-lens commit.


## 2026-10-29 — Glass-only reinspection

Fresh direct review: `patents/WO2019220618A1.pdf`, Example 9 / Table 9, PDF pp. 51–52. Prescription table images were rendered and read again for this pass; earlier audit notes were used only to locate them. Checked every stored medium against the source's d-line nd/νd columns, including bonded layers and rear plates separately. All source indices and Abbe numbers are retained.

| Medium | Source nd / νd | Current coefficient-backed proxy | Verdict |
|---|---|---|---|
| L11 | 1.67270 / 32.2 | S-TIM25 | source pair retained; compatible proxy |
| L12 | 1.94595 / 18 | FDS18 | source pair retained; compatible proxy |
| L13 | 1.72916 / 54.6 | S-LAL18 | source pair retained; compatible proxy |
| L14a | 1.56093 / 36.6 | none | unresolved; Abbe approximation |
| L14 | 1.80400 / 46.6 | S-LAH65V | source pair retained; compatible proxy |
| L15 | 1.59319 / 67.9 | J-PSKH1 | source pair retained; compatible proxy |
| L16 | 1.64769 / 33.7 | S-TIM22 | source pair retained; compatible proxy |
| L21 | 1.64769 / 33.7 | S-TIM22 | source pair retained; compatible proxy |
| L22 | 1.77377 / 47.2 | M-TAF401 | source pair retained; compatible proxy |
| L23 | 1.49782 / 82.6 | J-FKH1 | source pair retained; compatible proxy |
| L31 | 1.94595 / 18 | FDS18 | source pair retained; compatible proxy |
| L32 | 1.64769 / 33.7 | S-TIM22 | source pair retained; compatible proxy |
| L33 | 1.64769 / 33.7 | S-TIM22 | source pair retained; compatible proxy |

Coverage: 12 physical lens elements, 13 authored media, 12 modeled media resolving to dispersion curves; 1 rear plate(s) checked separately (FL 1.51680/64.1, J-BK7A). Compatible curves are spectral proxies, not evidence of the production supplier, melt or material chemistry.

All twelve physical lens-glass pairs and the additional 0.1 mm bonded medium match the source. Two broad proxy labels were improved using already available coordinate-matched curves: L15 S-FPM2/FCD505 → J-PSKH1 (1.59319/67.9), and L23 S-FPL51/FCD1 → J-FKH1 (1.49782/82.6). These improve spectral-coordinate agreement without identifying production suppliers or chemistry. L15/L23 APD tags remain inferred; this source table publishes no θgF. L22 already resolves to M-TAF401 and its stale public unresolved wording was corrected. Twelve of thirteen modeled media resolve to curves; only the source-listed bonded medium 1.56093/36.6 stays unresolved and uses Abbe approximation. No per-lens spectral overrides were added, and geometry remains unchanged.

Verification: current-label resolver and native-coordinate compatibility sweep plus `assertCatalogConsistent()`; shared `dispersion.test.ts` and `partialDispersionLine.test.ts` checks. No catalog tolerance was relaxed. Full repository gates are recorded by the parent at the three-lens commit boundary.

## 2026-11-14 — Published finite-conjugate certification

Patent: WO 2019/220618 A1, Example 9.

| Zoom / keyframe | Field | Before | After | Source and paraxial residual |
|---|---|---|---|---|
| 0 / 1 | `focus.conjugates` | absent | 307.67 mm, `first-surface` | Example 9, Table 9 variable-spacing data, near column, PDF p. 52 (printed p. 50); D0 = 307.67 mm. Image minus authored plane: 0.0000391144602 mm (0.00956807651 diffraction depths); other reference: 710.151030 depths; consistent. |

Reference basis: audit-resolved. The patent prints the distance without explicitly defining its reference; the first-surface interpretation is consistent and the image-plane interpretation is rejected by the conjugate audit.

The source gap columns match the authored keyframes. The declarations preserve all optical surfaces, gaps, rear plates and the authored image plane.

Patent D12=2.409 mm plus dummy-plane gap d13=2.700 mm equals existing STO gap=5.109 mm; D19=14.267 mm, D26=1.000 mm in rearPlates.

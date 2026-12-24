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

## 2026-12-22 — S5 and virtual S13, defer both effective openings

WO 2019/220618 A1, Example 9, ¶0128, Table 9 (PDF pp. 51–52), Figures 17–18 (pp. 154–155).
This is a numerical recheck against the existing transcription, section measurements and digitized fan endpoints.
The original scans and live charts were unavailable for fresh measurement. Table 9 has no aperture column.
Figure 17's 1,074 px over 48.767 mm give 22.02 px/mm. S5 appears about 17 mm in radius
(about 20 in the production schematic), S14 about 12.2 outside and 10.8–10.9 at the cap.
Neither drawing establishes a 16 mm opening on S5 or a 10 mm baffle at S13.
Set `source.sdSource` from undeclared to `heuristic` to expose the existing entrance-pupil
clearance estimates on the MTF chart. No numerical field changed.

**Controlled geometry.** The separate Snell calculation and the engine use the same R, gaps, indices, Abbe
numbers, aspheres and FL. S12 remains the f/1.85 iris, radius 11.125434 mm, entrance pupil radius
13.946195 mm at infinity, EFL 51.600921 mm. Splitting 13.020 → 5.109 into 10.320 → 2.409
plus 2.700 places S13 on G2. S19 opens 6.356 → 14.267. G2 travels 7.911 mm.
D0 is 307.67 mm ahead of S1 at 0.4 m. S24 air 10.5, FL 1.6 at 1.5168/64.1 and final air 1.0
stay fixed. All three trials preserved every physical vertex, cap, land and all 19 SVG paths at
65 focus settings within 1e−10 mm. The 21.63 mm field solve succeeded throughout. An unlimited
air opening preserved the baseline. A split flat with radius 11.5 also preserved the sampled fan endpoints.

**Fan and pupil test.** Aim at the iris and bisect the connected transmitted interval from the chief,
then subtract the chief intercept at the authored plane. Five fields and both signed endpoints per
distance give the following d-line errors. The last two columns use the infinity 21.63 mm field,
7,232 samples, wide open. Relative illumination includes the engine's weighting.

| Trial | Infinity RMS µm | 0.4 m RMS µm | Joint RMS µm | Pupil passed | Relative illumination |
| --- | ---: | ---: | ---: | ---: | ---: |
| Catalog | 51.47 | 87.27 | 71.64 | .534 | .383 |
| S5 curved hit, 16 | 44.66 | 63.18 | 54.71 | .399 | .294 |
| S13 ideal flat, 10 | 25.60 | 60.21 | 46.26 | .492 | .352 |
| Both | .955 | .709 | .841 | .365 | .268 |

The largest combined endpoint miss is 2.69 µm. Separate fits give S5 15.945/15.977 and S13
about 10.01/10.01 mm. The scan scale is about 1.4 µm per pixel. S4 at 15.6 with S13 also
gives 0.928 µm joint RMS. A 10.05 mm S14 substitute gives 1.452 µm with S5 and changes the land.
The normalized angular proxy still misses by 5.8 px RMS at close focus. Endpoint agreement alone
does not locate a physical opening.

**Axial contradiction.** The full-stop axial ray at S13 rises from 9.04544 to 10.76449 mm.
S5 passes it. The 10 mm flat admits 0.92846 of near iris radius, or .862 of the area.
The polychromatic near-axis grid passes 6,228 of 7,308 rays with zero failed or unaimed rays.
Infinity NA stays .265415. Near NA falls from .267059 to .247273 and the axial fan endpoints
from ±94.55 to ±50.20 µm against ±51. Forcing the reported .24 NA requires .90114 of the iris
and gives ±44.63 µm. The residual exceeds ordinary rounding to two decimal places.
At S14, R = −23.41799 gives 2.700 mm forward sag at radius 10.916 mm. Its 3.02 mm land extends
0.32 mm past S13 out to the 12.3 mm edge. A continuous opaque annulus at S13 would intersect
this glass. Testing only actual air crossings lets some outer rays bypass the plane and changes
the 60% lower 30 lp/mm result from .815 to .790. A mathematical cutoff and a physical ring
therefore give distinct predictions. Keep the original silhouette, 19 mm S5 and merged gap.
Reconsider with independent evidence of the mask profile, effective boundary and near NA convention.

**Independent illumination check.** Integrating the d-line image direction-cosine area on a
0.03 mm launch grid gives DX 14.1 mm losses at design f/1.85, 2, 2.8 of .445/.301/.225 EV
before and .875/.675/.228 with both. The corresponding FX 21.63 mm values are
1.390/1.196/.673 and 1.905/1.687/.914. [LensTip](https://www.lenstip.com/577.8-Lens_review-Nikon_Nikkor_Z_50_mm_f_1.8_S_Vignetting.html)
reports .83/.65/.22 and 2.20/1.89/.99 at nominal settings. Near-focus FX wide-open loss
in the same geometric calculation moves from .882 to 1.062 EV. At half iris the infinity
corner pupil fraction moves from .989 to .959. The full-field wide-open defocus footprint
at +1 mm passes 178 → 121 of 337 rays with RMS radius .147 → .119 mm.

**MTF.** Nine-line photopic diffraction, wide open, ten-percent steps through 21.63 mm, adaptive
sampling through 256. All infinity trials choose the same best axial plane, −18.971 µm.
Sagittal/tangential values at 60% field follow.

| Trial | 10 lp/mm | 30 lp/mm | 45 lp/mm |
| --- | --- | --- | --- |
| Catalog | .859/.724 | .596/.598 | .489/.540 |
| S5 | .896/.839 | .719/.722 | .583/.647 |
| S13 | .914/.817 | .664/.683 | .551/.618 |
| Both | .966/.959 | .815/.839 | .668/.755 |

Weaker-direction mean absolute errors below pair 0–90% / 50–90% (10 / 5 points).
The archived [Nikon](https://imaging.nikon.com/imaging/lineup/lens/z-mount/z_50mmf18s/img/mtf.jpg)
and [LABORI](https://labori.jp/en/reviews/nikkor-z-50mm-f18-s/) readings retain the lower
curve only. Separate external S/T error sweeps, archived 100% samples, Nikon 45 and corrected LABORI comparisons are
unavailable. Uncorrected LABORI 30 is center only, .881 against .897 for all four trials.

| Trial | Nikon 10 | Nikon 30 | LABORI 10 | LABORI 45 |
| --- | --- | --- | --- | --- |
| Catalog | .111/.180 | .097/.136 | .110/.174 | .095/.157 |
| S5 | .054/.084 | .051/.037 | .052/.078 | .038/.056 |
| S13 | .068/.115 | .068/.085 | .067/.109 | .059/.104 |
| Both | .008/.011 | .074/.063 | .004/.003 | .020/.015 |
| Both, design plane | .013/.009 | .033/.038 | .022/.022 | .147/.147 |
| Both, −5 µm | .007/.005 | .023/.016 | .015/.016 | .084/.093 |

At 60%, the lower 30 lp/mm curve moves from .455 to .652 at design focus and .500 to
.707 at −5 µm. At 0.4 m, holding the baseline −175.221 µm gives .351 → .452.
Reoptimizing to −173.023 µm gives .439. No focus shift or aperture fit enters the prescription.

**Independent Nikon chart check at infinity.** The linked 1000 × 789 JPEG labels solid S
and dashed M (tangential). Using x = 119–935 for 0–21.63 mm and y = 615–18 for 0–1,
60% field lands at x ≈ 609. Adjacent dashes bracket that column. Stroke centers near
y = 40/46 and 151/183 give S/T ≈ .963/.953 at 10 and .777/.724 at 30 lp/mm
(allow about .006 for half a stroke). The last visible strokes near x = 932 give
roughly .84/.93 and .53/.60. Both weaker directions switch to sagittal near the edge.

Signed 60% residuals below use the archived optimized simulations above minus these fresh
chart readings. Each triple gives S / T / weaker, taking the minimum independently in
each pair. The chart supplies no 45 lp/mm or close-focus reference.

| Trial | 10 lp/mm | 30 lp/mm |
| --- | --- | --- |
| Catalog | −.104 / −.229 / −.229 | −.181 / −.126 / −.128 |
| S5 | −.067 / −.114 / −.114 | −.058 / −.002 / −.005 |
| S13 | −.049 / −.136 / −.136 | −.113 / −.041 / −.060 |
| Both | +.003 / +.006 / +.006 | +.038 / +.115 / +.091 |

The two-mask trial matches the 10 lp/mm strokes within reading precision while
overpredicting tangential contrast at 30. Neither observation establishes land clearance.

## 2026-12-22 — Example 9 scan and ray fans

[WO 2019/220618 A1](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=WO002019220618A1),
¶0073, ¶0124–0130, Table 9 and Figs. 17–18 (PDF 24, 50–53, 154–155). S5 and S13 openings unspecified. S5 is
the rear face of L13. S13 is virtual and stays 2.700 mm before S14 as G2 moves 7.911 mm objectward. Figure 17
resolves glass and iris only. The fan readings carry about ±1.5 px at 36 px per 100 µm. A flat opaque ring
intersects the land by 0.320 mm. The 10 mm trial also gives near NA 0.24727, which rounds to 0.25.

Figure 17 shows the infinity section. With 537 px over 48.767 mm the S5 outline spans roughly 374 px, or a 17
mm radius. The [production
drawing](https://imaging.nikon.com/imaging/lineup/lens/z-mount/z_50mmf18s/img/lensconstruction.jpg) shows
glass and barrel outlines. Neither defines a separate 16 mm opening. Paragraph 0128 explicitly calls S13
virtual. Table 9 gives D12 = 10.320 / 2.409 mm followed by 2.700 mm, and D19 = 6.356 / 14.267 mm. D0 = 307.67
mm plus the 92.33 mm track gives 0.4 m. S24, FL and the final air retain 10.500 / 1.600 / 1.000 mm.

At 1239 × 1754 px, the new Figure 18 reading gives a near axial magnitude of about 50 ± 4 µm. Axial NA = 0.24
would give 44.63 µm. The upper rounding boundary 0.245 gives 48.08 µm, within the reading band. Paragraph 0073
identifies maximum-aperture NA without specifying the computation. At the 10 mm trial plane the paraxial S13
height for full stop is 10.79586 mm. Scaling the paraxial image slope 0.268074 by 10/10.79586 gives u =
0.248312. The cone estimate u/√(1+u²) = 0.24099 would print as 0.24. This is a possible convention only. The
exact boundary ray gives 0.24727. The full iris gives 0.26706 and 94.55 µm. The 10 mm trial gives 50.20 µm and
admits 86.20% of the near axial iris area. S14 reaches the plane at r = 10.916 mm and the land starts at
11.503 mm. A continuous mask is incompatible with the preserved 3.02 mm cut throughout travel.

RMS over the 20 newly read signed endpoints is 71.59 / 54.69 / 46.22 / 1.16 µm for baseline, S5, S13 and both.
S4 at 15.6 mm with the same rear trial gives 1.19 µm. The front edge is not uniquely identified. Across 11
infinity fields the weaker 30 lp/mm MAE against the [Nikon
chart](https://imaging.nikon.com/imaging/lineup/lens/z-mount/z_50mmf18s/img/mtf.jpg) at the common −18.971 µm
optimum is .096 / .051 / .068 / .070. At 50–90% it is .135 / .037 / .084 / .063. Against the weaker raw
[LABORI 10](https://labori.jp/data/optics-low.json) and [45](https://labori.jp/data/optics-curves.json)
curves, baseline to both changes full-field MAE from .106 to .005 and .094 to .019. No near chart was
available. Retain the original construction.

## 2026-12-23 — Adopt the inferred S5 opening alone

[WO 2019/220618 A1](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=WO002019220618A1),
Example 9, Table 9 and Figures 17–18. The earlier comparisons use “Catalog” for the model
before this change.

| Surface | Field | Before | After | Basis |
| --- | --- | --- | --- | --- |
| S5, rear of L13 | `clearSd` | Unset, using `sd` of 19 mm | 16 mm | Effective radius inferred from the off-axis fan endpoints at both focus distances |

The earlier fits gave 15.95 mm at infinity and 15.98 mm at 0.4 m. Repeating the fit with
the Figure 18 readings above, the four off-axis left endpoints at each distance independently
favor 15.98 mm on a 0.01 mm grid. At 16 mm their joint RMS error is 0.92 µm. Radii from
15.84 to 16.12 mm keep all eight errors within the ±1.5 px reading allowance. These
estimates hold the rest of the model fixed. A joint fit on S4 at 15.61 mm also gives
0.99 µm RMS. Neither Table 9 nor Figure 17 identifies a dimensioned opening. A section
of the L13 cell with dimensions could resolve which face limits the beam.

The rounded S5 radius applies at the curved hit. The 19 mm glass radius and
`source.sdSource: "heuristic"` stay unchanged.

On the re-read scan, S5 alone reduces RMS error across 20 signed fan endpoints from 71.59
to 54.69 µm. At infinity the full-aperture pupil fraction at 21.63 mm falls from .534 to
.399 and relative illumination from .383 to .294. The axial beam is unchanged.

The chart comparisons check the fan-derived radius. At the common −18.971 µm axial focus,
mean absolute errors average the two listed frequencies equally over 11 field heights
from 0 to 100% or five from 50 to 90%. Nikon uses both directions separately. LABORI
provides the weaker direction only.

| Reference | lp/mm | Full field, before → after | 50–90%, before → after |
| --- | --- | --- | --- |
| [Nikon](https://imaging.nikon.com/imaging/lineup/lens/z-mount/z_50mmf18s/img/mtf.jpg) | 10, 30 | .096 → .049 | .142 → .053 |
| LABORI raw | 10, 45 | .100 → .046 | .165 → .067 |
| LABORI corrected | 10, 45 | .102 → .048 | .166 → .068 |

S13 remains virtual (¶0128), with its 2.700 mm included in the gap behind the iris.
S5 alone leaves the near axial NA at .26706 against the printed .24. The 10 mm rear
trial still conflicts with the S14 land by .320 mm. Retain S14’s 12.3 mm radius and
3.02 mm rim cut, the iris, focus travel and FL.

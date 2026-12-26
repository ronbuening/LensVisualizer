# SIGMA 18-250mm f/3.5-6.3 DC MACRO OS HSM — Audit Log

## Source

[JP 5955656 B2](https://patents.google.com/patent/JP5955656B2/en), *Zoom lens system*, Yutaka Kamimura, Sigma Corporation. Application JP 2012-134857 filed June 14, 2012. [JP 2013-257508 A](https://patents.google.com/patent/JP2013257508A/en) published December 26, 2013. Grant registered June 24, 2016 and published July 20, 2016.

Example 1 (数値実施例1), ¶0126, pp. 19–20. The dimensions are in millimeters at the printed scale. Figure 1 shows the wide-end section. Figures 2–4 show infinity and Figs. 5–7 show a shooting distance of 450 mm. The conditions are on pp. 26–27.

## Transcription Check

The 31 surfaces agree with page 19, including the plane iris at S15, the 17 pairs of d-line indices and Abbe numbers, four zero conic constants and 16 polynomial coefficients. The 0.1000 mm resin layer between S6 and S7 belongs to L4. The 17 media represent 16 elements in 13 air-separated groups. The three glass doublets share S2, S19 and S22.

Page 20 supplies the six configurations below. The middle back focus is shown as used. All other spacings in these six configurations are as printed.

| Setting | d0 | d5 | d14 | d15 | d25 | Back focus |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Wide, infinity | ∞ | 2.4500 | 26.8130 | 2.0000 | 7.7170 | 38.3000 |
| Middle, infinity | ∞ | 33.4700 | 11.9525 | 1.5007 | 2.1000 | 68.9481 |
| Telephoto, infinity | ∞ | 56.5024 | 1.9531 | 0.8000 | 0.4500 | 89.2686 |
| Wide, 450 mm | 317.4921 | 1.6060 | 27.6570 | 2.0000 | 7.7170 | 38.3000 |
| Middle, 450 mm | 276.8007 | 31.0015 | 14.4210 | 1.5007 | 2.1000 | 68.9481 |
| Telephoto, 450 mm | 245.8015 | 46.7633 | 11.6922 | 0.8000 | 0.4500 | 89.2686 |

The patent describes G3B as positive in ¶0101. Its table gives −52.61 mm, consistent with the calculated negative power of L11–L13. The table also gives the image height as 14.20 mm. The half-angles in Figs. 2 and 3 are 38.38° and 14.13°, compared with 38.03° and 11.42° from the tabulated full fields.

## First-Order Check

| Quantity at infinity | Wide | Middle | Telephoto |
| --- | ---: | ---: | ---: |
| Printed focal length (mm) | 18.68 | 67.10 | 241.00 |
| Calculated focal length (mm) | 18.6813 | 67.0985 | 240.9961 |
| Printed and modeled f-number | 3.63 | 5.24 | 6.53 |
| Printed back focus (mm) | 38.3000 | 69.0349 | 89.2686 |
| Paraxial back focus (mm) | 38.299955 | 68.948126 | 89.265034 |
| Back focus used (mm) | 38.3000 | 68.9481 | 89.2686 |
| Printed total length (mm) | 132.51 | 173.29 | 204.20 |
| Modeled total length (mm) | 132.5080 | 173.1993 | 204.2021 |
| Printed half-field | 38.03° | 11.42° | 3.30° |
| Traced half-field at 14.20 mm | 38.028° | 11.428° | 3.285° |
| Paraxial image minus plane (mm) | −0.000045 | +0.000026 | −0.003566 |

The zoom ratio is 12.9004. The calculated focal lengths of G1, G2, G3, G4, G3A and G3B are +90.2366, −12.8502, +38.5057, +52.6274, +26.2575 and −52.6091 mm. All six round to the printed figures.

At the three printed finite settings the image offsets are −0.000034, +0.000037 and −0.003489 mm. Each d0 is consistent with a distance to S1. The corresponding object-to-image distances are 450.0001, 450.0000 and 450.0036 mm. The positive magnitudes of the reproduction ratios are 0.0527, 0.1581 and 0.2797.

The surface geometry passed throughout the grid. All 38 zoom stations reached the stated aperture without axial clipping and covered the 14.20 mm image height. Direct refraction through all 988 settings gave a minimum axial clearance of 1.018 mm at S17. The chief ray at the corner cleared the rims in every setting. The smallest margin was 0.011 mm at S1 near 99 mm and 350 mm focus.

## Values Not Printed in the Patent

### Clear radii and aperture

Figure 1 has different axial and radial scales. The 94.208 mm span from S1 to S31 fixes the axial scale. In the original Fig. 1 raster the vertices give 8.28 samples/mm along the axis. The arcs at S1, S2 and S4 give 9.14 samples/mm radially. Sigma's section gives 5.16 and 5.18 samples/mm respectively. Reading uncertainty is about 0.2–0.5 mm. Some clear radii also depend on the available air space.

Sigma shows a step at the front pair. Figure 1 gives both lenses the same outside radius. The model keeps a common rim through S2. Figure 1 shows a flat behind L4. Sigma draws a sloping shoulder before the flat. At L5 the drawings suggest outer radii of about 9.9–10.2 mm. A square 9.60 mm rim leaves 0.156 mm of air against the S8 flat. The sag consumes 96.99% of the axial gap, requiring a limit of 0.97. The two rear lands approximate the narrow junction where the outlines merge. Continuing both curves to 10.50 mm would make them intersect.

| Surfaces | Clear radius (mm) | Basis |
| --- | ---: | --- |
| 1–3 | 25.20 | Shared front doublet outline |
| 4–5 | 23.20 | L3 outline in Sigma's section |
| 6–7 | 13.00 | Hybrid front and resin junction |
| 8 | 9.25 | L4 rear curve with a land to 13.00 |
| 9–10 | 9.60 | Square L5 rim opposite the flat on L4 |
| 11–12 | 9.65 | L6 outline |
| 13–14 | 9.50 | L7, allowing clearance across the 0.517 mm gap |
| 16–17 | 9.00 | L8 outline |
| 18–20 | 8.85 | Shared L9–L10 outline |
| 21–23 | 8.40 | Shared L11–L12 outline |
| 24–25 | 9.00 | L13 outline |
| 26–27 | 10.60 | L14 outline |
| 28, 31 | 10.50 | Outer faces of L15 and L16 |
| 29–30 | 9.50 | Facing curves, both with lands to 10.50 |

The printed S15 position takes precedence over the schematic iris location. At infinity the paraxial entrance pupil diameter is the focal length divided by the stated f-number. Mapping that pupil to S15 gives iris radii of 7.38719, 7.37271 and 7.41088 mm. At the middle setting the axial ray entering at the paraxial pupil radius of 6.403 mm reaches S15 at 7.452 mm. Using that height as an alternative iris radius reproduces condition 3 to the printed precision. The ray that just clears the modeled iris enters at 6.336 mm.

At 14.20 mm image height and full aperture, the bundles fill 63.3%, 58.6% and 62.9% of the iris at infinity. Some outer rays cannot reach the iris edge. The wide-end chief ray follows the branch that passes through the front glass and reaches the specified image height.

### Zoom and focus

The 38 zoom stations include the three printed settings at indices 0, 15 and 37. The 26 focus keys include infinity at index 0 and 450 mm at index 22. The latter lies at 350/450 of the focus range. Only these six configurations represent published positions.

Between the printed settings, d15 and back focus vary linearly along each part of the calculated zoom path. The paths of d5 and d25 are quadratic. The gap d14 is solved for paraxial focus, allowing for the small residuals at the printed endpoints. Intermediate f-numbers follow the interpolated iris radius. The monotone path omits the G2 reversals described in ¶¶0086 and 0090.

At each zoom setting, the calculated focus rows move G2 by equal and opposite changes in d5 and d14. The object-to-image distance is 350 mm divided by the focus coordinate. At 350 mm, the G2 travel is 1.1730, 3.2104 and 10.9296 mm. The calculated telephoto magnification is 0.3461×.

With the calculated gaps rounded to four decimal places, the maximum absolute image displacement is 0.01961 mm at infinity and 0.03982 mm at finite distances. The largest displacement relative to the local infinity residual is 0.03982 mm on the same grid of 128 subdivisions per zoom interval and 64 per focus interval. Refining the peaks between samples gives about 0.03983 mm for both finite measures. Removing any one calculated station or focus key exceeded a limit. The maximum interpolated focal-length discrepancy is 0.167 mm near 63 mm.

### Glass equivalents

All 16 glass elements have catalog equivalents within 0.0001 in nd and 0.15 in νd. The Hoya equivalents are TAFD25, FCD1, PCD51, TAFD30, TAF1, FDS90, FC5, TAFD35, M-TAF1, M-PCD51 and E-FL6. The resin at nd 1.518400 and νd 52.10 has no match. The patent gives no production supplier names.

At infinity, the mean longitudinal shifts from the d line at 352 uniformly sampled pupil radii are as follows. Positive shifts lie behind the d-line focus. The calculation uses the catalog curves anchored at the printed indices and an Abbe estimate for the resin.

| Focal length (mm) | C − d (µm) | g − d (µm) |
| --- | ---: | ---: |
| 18.68 | +22.6 | −20.6 |
| 67.10 | −35.1 | +60.1 |
| 241.00 | +15.4 | −0.1 |

The telephoto g line near the axis separates the alternatives most clearly. Figure 4 places it about 0.06 mm behind the d line. TAF1 (Hoya) at L5 and L7 with FC5 (Hoya) at L8 and L13 gives 0.053 mm. N-LAF34 (Schott) with H-QK3L (CDGM) gives 0.085 mm. Keeping H-QK3L with TAF1 gives 0.064 mm. The plotted strokes are about 0.01–0.02 mm wide, too broad to distinguish the two closer fits reliably.

## Product Identification

The association with Sigma's Macro zoom is strong. The [manufacturer's section](https://www.sigma-global.com/lenses/18_250_35_63_macro_specification_01_01.jpg) agrees with Example 1 in element count, cemented interfaces and the placement of the three aspherical elements. The patent gives L9 the same low-dispersion coordinates as L2, although Sigma marks only L2 as SLD.

An axial scale and offset were fitted to the wide-end vertices of each example. The hidden resin junction and iris were excluded. The closely spaced pairs S3–S4 and S17–S18 each contributed a single midpoint. Only corresponding surfaces were compared.

| Example | Positions | Axial RMS (mm) | Largest difference (mm) |
| --- | ---: | ---: | ---: |
| 1 | 27 | 0.18 | 0.34 |
| 2 | 27 | 2.17 | 4.15 |
| 3 | 26 | 1.65 | 3.61 |
| 4 | 25 | 1.83 | 3.21 |
| 5 | 25 | 2.14 | 3.72 |

[Sigma's specifications](https://www.sigma-global.com/en/lenses/18_250_35_63_macro/) give 16 elements in 13 groups, 350 mm minimum focus and 1:2.9 maximum magnification. The [June 15, 2012 announcement](https://www.dpreview.com/articles/5569910325/sigma-launches-18-200mm-f3-5-6-3-macro-hsm-superzoom-lens/) identifies one SLD element and three aspherical elements. The [earlier non-Macro lens](https://www.sigma-global.com/en/lenses/18_250_35_63/) has 18 elements in 14 groups.

## Corrections, 2026-12-26

The first version covered only the wide end at infinity. It gave the Abbe numbers in annotations and rendered the inventor's surname as Uemura. The prescription now includes numerical Abbe values, all six published settings and the inventor's name as Yutaka Kamimura.

Both middle rows give 69.0349 mm back focus. This places the paraxial images 0.08677 mm and 0.08676 mm ahead of the plane at infinity and 450 mm respectively. The finite row then gives a shooting distance of 450.0868 mm. The 450 mm distance in Fig. 6 requires 450 − 276.8007 − 104.2512 = 68.9481 mm. The d-line curve in Fig. 3 starts near zero, consistent with that value.

The middle rows use 68.9481 mm. The correction changes the total length from 173.2861 to 173.1993 mm and leaves the 2.4685 mm focus travel and 67.0985 mm infinity focal length intact. The printed total of 173.29 mm remains inconsistent with the shorter gap. The wide and telephoto back focuses are retained.

Rim, glass and data review:

- Increased the square L5 radius from 9.25 to 9.60 mm and distinguished measured edges from estimates limited by spacing.
- Changed L5 and L7 to TAF1 (Hoya) and L8 and L13 to FC5 (Hoya) after comparing the color curves.
- Added the SA weight, clarified the repeated curves in Fig. 6 and distinguished sampled focus errors from the peaks between samples.

## Remaining Questions

The exact zoom cam and the positions of the G2 reversals are unknown. The clear radii are uncertain by roughly 0.2–0.5 mm from the drawings alone. This exceeds the smallest calculated corner clearance at close focus.

The spherical aberration plots in Figs. 3 and 6 are identical despite the change in focus. At 450 mm the calculated d-line marginal ray intersects the axis about 0.20 mm ahead of the image plane, farther from zero than Fig. 6 suggests. The exact stop opening and the marginal agreement remain uncertain.

The glass suppliers, the lateral travel of the stabilizing doublet and the camera's sensor stack are unspecified. The centered prescription ends in air.

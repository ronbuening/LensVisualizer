# OLYMPUS M.ZUIKO DIGITAL ED 300mm f/4 IS PRO — Audit Log

## Source

US 10,107,992 B2, _Telephoto Lens and Image Pickup Apparatus Using the Same_, Olympus Corporation. Inventors: Yasuji Ogata, Akiko Naito and Kento Hara. Filed on 1 September 2015 (application 14/842,247), published as US 2016/0109690 A1 on 21 April 2016 and granted on 23 October 2018. Priority: JP 2014-212600 of 17 October 2014, and JP 2015-023900, 2015-023901, 2015-023902 and 2015-023993 of 10 February 2015. [Patent](https://patents.google.com/patent/US10107992B2/en)

Example 4 fills the end of column 26 and most of column 27. Column 22 describes the example, Fig. 2B shows its section, Figs. 5E–5H plot its aberrations and columns 29–30 give its condition values.

The maker's specifications, its section drawing and two Digital Camera Watch articles supply the product facts. [Specifications](https://jp.omsystem.com/product/lens/single/pro/300_4ispro/spec.html) · [Features and section drawing](https://jp.omsystem.com/product/lens/single/pro/300_4ispro/feature.html) · [Announcement, 6 January 2016](https://dc.watch.impress.co.jp/docs/news/737678.html) · [Interview, 19 February 2016](https://dc.watch.impress.co.jp/docs/news/interview_dcm/744033.html)

## Transcription Check

All 152 printed values were read from the page images: radii, spacings, indices, Abbe numbers, the two variable spacings at both distances and the plate. The model agrees with every one. All surfaces are spherical, and nothing is scaled.

## First-Order Check

| Quantity                            |             Patent |       Model |
| ----------------------------------- | -----------------: | ----------: |
| Focal length                        |          291.00 mm |  291.004 mm |
| Aperture                            |             f/4.08 |      f/4.08 |
| Full field                          |              4.27° |      4.273° |
| Image height                        |           10.82 mm |    10.82 mm |
| Back focus, plate as air            |           32.89 mm |   32.888 mm |
| Length, plate as air                |          242.64 mm |  242.638 mm |
| Spherical aberration, full aperture | 0.016 mm (Fig. 5E) |    0.016 mm |
| Distortion at 10.82 mm              |   −0.33% (Fig. 5G) |      −0.33% |
| Object to image, near state         |              1.4 m | 1,400.07 mm |

The group focal lengths divided by the focal length agree with the printed condition values: 0.438, −0.163, 0.199, −0.063 and 0.105 for G1 to G5. The axial ray heights of conditions 17 and 18 also agree, at 0.271 and 0.749.

## Values Not Printed in the Patent

- **Clear radii.** The patent gives none. They were read from Fig. 2B at the scale of its surface vertices, averaging the upper and lower halves, to about 0.15 mm. Each cemented joint carries the smaller member's radius. The figure draws S20 and S21 meeting at their rims, near 10.3 mm.
- **Air-gap limit at S20–S21.** The clear radii there are 10.2 mm, where the two faces fill 98.0% of the 3.96 mm air gap. The usual limit of 90% would stop both at 9.79 mm and cut the drawn faces short. The limit is therefore set to 0.98 (`gapSagFrac`), and 10.20 mm is the largest radius it admits. The light in the picture is the same with either radius.
- **Iris.** The position is printed (surface 12). The 15.22 mm radius follows from f/4.08. Fig. 2B draws the tips of the iris at about 15.05 mm.
- **Image plane.** The printed 0.80 mm behind the plate is kept. The calculated focus lies 0.803 mm behind it, within the rounding of the table.
- **Focus positions.** The infinity and 1.4 m spacings are printed. The 15 positions between them are calculated for a fixed image plane, with d12 + d15 held at 44.290 mm. The image stays within 0.002 mm of the plane at the calculated positions and within 0.020 mm between them. They are not marked as published. The near state carries the printed 1.4 m as its object distance. The patent does not define where that distance starts, and only the image plane agrees with the printed spacings.
- **Rear plate.** Surfaces 29–30 (4.00 mm, nd 1.51633, νd 64.14) are assigned to the camera. Column 20 describes a parallel plate that forms a low-pass filter and the cover glass of a sensor, but it does not name these surfaces, so the assignment is inferred.
- **Glass names.** The patent gives none. Every pair matches one catalog row within 0.00001 in index and 0.02 in Abbe number: S-FSL5, S-LAL59, S-FPL53, S-LAH53, S-TIL1, S-NPH1, S-LAL8, S-LAL14, S-NBH51, S-TIM8 and S-BSL7 (OHARA), and E-FDS1 and PCD4 (HOYA). E-FDS1 also has the printed θgF of 0.639. The key beside Fig. 4 names the three plotted lines: 587.56 nm (d), 656.27 nm (C, short dashes) and 435.84 nm (g, long dashes). The foci calculated with these glasses lie 0.035 mm (C) and 0.021 mm (g) behind the d-line focus near the axis and 0.050 and 0.039 mm behind it at full aperture. Fig. 5E plots 0.034, 0.020, 0.049 and 0.038 mm. In image height the largest differences are −0.0011 mm (C) and +0.0022 mm (g), against −0.0011 and +0.0021 mm in Fig. 5H. Other catalog rows with the same printed values were tried one element at a time, and none improves both lines by more than the reading error of about 0.001 mm.
- **Anomalous dispersion.** L3 and L4 are marked from the patent, which asks for glass with anomalous dispersion in both positions (columns 11 and 14) and lists their νd of 94.93 as meeting conditions 15, 16 and 19. L10 has the same glass values and Olympus's Super ED mark, but the patent does not call it anomalous, so its mark is inferred.
- **Image circle.** 21.64 mm is twice the printed image height of 10.82 mm.

The surfaces clear one another. The full f/4.08 axial beam passes every clear radius, the format corner is reached at every focus position checked, and 85.5% of the full beam for that angle reaches the corner at f/4.08 and infinity.

## Product Identification

The link to the production lens is strong. Of the six examples, Examples 1, 3 and 4 have the maker's 17 elements in 10 groups. Fitting 27 surface vertices to Olympus's section with one scale and one offset gives these errors:

| Example |     RMS |   Worst |
| ------- | ------: | ------: |
| 4       | 0.15 mm | 0.29 mm |
| 3       | 0.43 mm | 1.10 mm |
| 1       | 1.03 mm | 2.10 mm |

One reading of a vertex is uncertain by 0.1–0.2 mm. At the scale of Example 4 the barrel in the drawing measures about 280 mm to the mount and 92 mm across, against the maker's 280 mm and 92.5 mm, so the example is not enlarged to 300 mm. The three Super ED marks fall on L3, L4 and L10, the only elements at νd 94.93. The three HR marks fall on L11, L15 and L17, the only elements at nd 1.92286. The maker's 1.4 m and 0.24× agree with the printed near state, which gives 0.237×. Kento Hara, a named inventor, appears to be the 原 健人 who answers on the optics in the launch interview.

The match is not proof of factory data. Two differences remain:

- The maker marks L12 as E-HR. Example 4 prints nd 1.618 there.
- Several faces are drawn with another curve. In millimetres, drawn against printed: S8 273 / 220.1, S21 46 / 35.6, S22 58 / 47.7, S20 26 / 23.0, S25 64 / 79.5. The largest effect on the depth of a face at the rims used here is 0.35 mm, at S21.

The maker's section draws larger glass blanks than Fig. 2B: 26.5 against 24.0 mm at L5, 13.9 against 11.4 mm at L10, 15.3 against 13.5 mm at L16 and 17.0 against 14.0 mm at the rear of L17, each read to about 0.3 mm. The clear radii follow the patent figure. The section also ends the two facing curves of L12 and L13 at about 9 mm, with flat rims outside them. Fig. 2B draws those curves out to the edge. Flat rims from 9 mm would lower the light in the corner from 85.5% to 78.9%, so they are not used.

## Corrections, 2026-12-24

- The earlier file gave estimated clear radii. They are replaced by the readings from Fig. 2B.
- The 4 mm plate was drawn as part of the lens. It is now a camera-side plate that is traced but not drawn.
- Focus had only the two printed states, joined by a straight line. That put the image as much as 4.6 mm off its plane at the marked distances. The 15 calculated positions remove the error.
- The second group is a cemented pair, L8–L9. An earlier note called it a triplet.
- The key, subtitle and element descriptions are in the site's usual form. The aperture range, blade count, circular opening, image circle and closest focus are recorded from the sources above.
- 2026-12-24 rim, glass and data review:
  - Every rim was measured again in Fig. 2B. The largest difference from the stored value is about 0.2 mm, less than the thickness of the drawn line (0.3 to 0.5 mm). No rim changed.
  - All 17 glass names were kept after the comparison with Figs. 5E and 5H. The notes had called the lines of the broken curves unnamed; the key beside Fig. 4 names them.
  - The corner light is now given as a share of the full beam at that angle.
  - The differences from the maker's section were corrected: 0.35 mm at S21 for the depth of a face, and larger blanks ahead of the iris as well as behind it.

The printed prescription is unchanged. It has no misprint that affects the model. In the condition table, condition 20 is printed as 0.483. The definition in column 14 gives 56.52 / 107.29 = 0.527, and the printed figure divides by the length of the first group instead. Both lie inside the limits.

## Remaining Questions

- The glass of L12 in the production lens is unknown, because the maker's E-HR mark does not fit the printed index.
- The patent gives no shift distance for the stabilizing group, so its movement is described but not modelled.
- The planned Japanese on-sale date of 26 February 2016 comes from a press article published a week earlier. No maker page with the date was found.

# SIGMA 18-200mm f/3.5-6.3 DC — Audit Log

## Source

JP 2006-259016 A, _High Variable Power Ratio Zoom Lens_ (高変倍率ズームレンズ), was filed by Sigma Corporation on 16 March 2005 as 特願2005-074207 and published on 28 September 2006. The inventors are Norikazu Yokoi (横井 規和) and Tetsusuke Kusakawa (草川 徹介), as the English abstract page spells them. The later grant, JP 4628828 B2 (9 February 2011), was not compared. [Patent](https://patents.google.com/patent/JP2006259016A/ja)

The model uses Example 1 (実施例1): ¶0019–0023 on pp. 5–7, the section in Fig. 1 and the aberration plots in Figs. 4–6. Lengths are in millimetres as printed, without scaling. Paragraph 0018 defines the indices and Abbe numbers as d-line values.

Sigma's product page gives the specifications and the construction drawing. [Specifications](https://www.sigma-global.com/en/lenses/18_200_35_63/) · [Drawing](https://www.sigma-global.com/lenses/18_200_35_63_specification_01.jpg)

## Transcription Check

All 31 table rows, 17 index and Abbe-number pairs, the three rows of D5, D15 and D22, the printed back focuses and f-numbers, and the terms of both aspheres agree with the page images.

- S16 is the iris. The two resin layers are rows of their own, S6–S7 at the front of L4 and S27–S28 at the front of L14.
- The asphere equation in ¶0018 has the coefficient A directly under the root, 1 − A(y²/R²). The usual conic constant is therefore K = A − 1: 5.04 for S6 (A = 6.04) and −496.63 for S27 (A = −495.63). The spherical aberration at 191.41 mm confirms this reading. Fig. 6 shows about +0.135 mm for the d line at the edge of the aperture. K = A − 1 gives +0.134 mm, and K = A would give +0.080 mm.
- The nine catalog glasses match the printed indices to five decimal places. The largest difference in νd is 0.05, for FC5 (70.45 against 70.4).

## First-Order Check

| Quantity, wide / middle / tele             | Patent                 | Model                                      |
| ------------------------------------------ | ---------------------- | ------------------------------------------ |
| Focal length (mm)                          | 18.78 / 59.96 / 191.41 | 18.784 / 59.964 / 191.408                  |
| Back focus (mm)                            | 38.58 / 59.64 / 71.97  | 38.577 / 59.635 / 71.970                   |
| f-number                                   | 3.64 / 5.14 / 6.06     | 3.64 / 5.14 / 6.06                         |
| Half field (°)                             | 38.0 / 12.8 / 4.1      | 38.0 / 12.8 / 4.1 at 14.17 mm image height |
| Focal length of G2, G4 (mm)                | −11.39, 36.65          | −11.395, 36.650                            |
| Movement of G1, G2 (mm)                    | 51.84, 9.22            | 51.835, 9.217                              |
| Magnification of G2 at the long end        | 0.98                   | 0.977                                      |
| Magnification of G3 and G4 at the wide end | 1.18                   | 1.184                                      |

The image plane uses the printed back focus, which lies within 0.005 mm of the paraxial focus.

At the edge of the field the calculated sagittal and tangential image offsets are +0.12/−0.60, −0.04/−0.17 and +0.09/+0.42 mm at the three focal lengths, taken through the middle of the beam that the rims let through. Figs. 4–6 read about +0.10/−0.61, −0.04/−0.17 and +0.10/+0.45 mm. The C, d and g curves of spherical aberration follow the plots to about 0.03 mm.

## Values Not Printed in the Patent

- **Clear radii.** Read from the glass outlines in Fig. 1, scaled on 28 surface positions (0.043 mm RMS). One reading step is about 0.06 mm.
- **Surfaces that nearly meet.** The outlines of S8/S9, S12/S13, S20/S21 and S29/S30 meet near the rim, both in Fig. 1 and in Sigma's drawing. The curves would touch at 8.40, 7.98, 7.52 and 8.61 mm. S9, S12, S13, S20, S21 and S29 therefore end at 8.32, 7.9, 7.9, 7.44, 7.44 and 8.5 mm. The facing curves then take up at most 97.9% of the air space, so `checks.gapSagFrac` is 0.98. Flat lands at S8, S12, S13, S20, S21 and S29 carry the glass to its drawn edge.
- **Full-aperture beam.** The axial beam clears every rim. The closest place is S20 at 191.41 mm, which needs 7.29 mm of its 7.44 mm, at infinity and at 0.45 m.
- **Iris radius.** Calculated from the f-number at each zoom position. It is 6.83, 6.81 and 6.84 mm at the three printed positions. The position, 0.832 mm ahead of S17, is printed, and Sigma's drawing shows the iris in the same place.
- **Zoom positions.** Three of the 35 rows are printed: 18.78, 59.96 and 191.41 mm. The other 32 are calculated for a fixed image plane, with every group moving steadily toward the subject. Their f-numbers follow a smooth curve through the printed ones. The image stays within 0.005 mm of the plane at the rows and 0.023 mm between them.
- **Near focus.** The patent names G2 as the focusing group (claim 1) and prints no near spacings. The travel to 0.45 m is calculated: 0.71, 2.11 and 8.42 mm at the three printed focal lengths. The 0.45 m is measured from the image plane. Twenty-five focus positions keep the image within 0.020 mm of the plane at the zoom rows and 0.03 mm between them. No near position is marked as published.
- **Glass names.** HOYA equivalents chosen by index and Abbe number. The patent names no glasses. The two resin layers (1.51840 / 52.1) match no catalog glass.

## Product Identification

The link to Sigma's 18-200mm F3.5-6.3 DC of 2005 is strong.

- With Sigma's drawing scaled along the axis, 23 surface positions agree with Example 1 to 0.031 mm RMS and 0.083 mm at most. Five of the 23 are thin air spaces read as one line. The reading uncertainty is about 0.04 mm.
- Example 2 differs by 0.305 mm RMS and 0.546 mm at most, Example 3 by 0.665 and 1.669 mm. Example 3 also has a 1.81 mm space between L12 and L13 and a 1.00 mm thick L14. Example 1 has 0.15 and 2.85 mm, as drawn.
- Sigma marks L2 and L9 as SLD glass and L4 and L14 as aspherical. The example agrees on all four.
- Element count, field, closest focus and the 1:4.4 magnification agree with Sigma's specifications.
- Sigma's drawing shows some rims at other heights than Fig. 1: about 24.3–25.1 mm instead of 25.7 at S1–S3, 13.5 instead of 12.1 at S6–S7, 7.0 instead of 8.3 at S14–S15, 9.6 instead of 10.25 at S23–S24 and 10.65 instead of 9.85 at S30–S31. The model follows the patent figure.

The specifications come from Sigma: 15 elements in 13 groups, seven blades, f/22, 0.45 m, 1:4.4, 62 mm filter, and SA, EF, F, Pentax and Sony A mounts. The announcement of February 2005 names two SLD elements, two hybrid aspherical lenses and internal focusing. [Announcement](https://www.dpreview.com/?p=318664) The stabilised DC OS (2007, 18 elements in 13 groups) and II DC OS HSM (2011, 18 in 14) are different designs.

## Corrections, 2026-12-24

- **Zoom path.** The calculated path had 201 positions and let G2 move back by 0.94 mm between the printed ones. It now has 35, and every group moves steadily toward the subject.
- **Rims.** The clear radii had been estimated. They now follow Fig. 1. The earlier 7.23 and 7.22 mm at S20 and S21 cut into the full axial beam at the long end, which needs 7.29 and 7.28 mm.
- **Corner light.** With the new rims about 56, 64 and 63% of the beam the iris would admit at the corner passes at the three printed focal lengths. The estimated rims passed 36% at the wide end and 60% at the long end.
- **Near focus.** The model had stopped at infinity. The G2 travel to 0.45 m has been added as a calculated state.
- **Image circle.** A 28.4 mm diameter has been removed, because neither Sigma nor the patent publishes one. The field now follows the APS-C frame, 14.17 mm from centre to corner.
- **Names and labels.** The product name, the inventors, the glass labels, the element descriptions and Sigma's seven-blade diaphragm have been filled in.

No prescription value was changed. The table is reproduced as printed.

2026-12-24 final review:

- Iris radius given as 6.83, 6.81 and 6.84 mm at the printed focal lengths, in place of about 6.9 mm. The larger figure is where the outermost axial ray crosses the iris plane; the model sizes the iris from the paraxial beam.
- Image offsets at the edge of the field recalculated with the present clear radii. The largest change is in the tangential offset at 18.78 mm, −0.60 mm instead of −0.67 mm; Fig. 4 reads −0.61 mm.
- Sale dates of the Pentax and Konica Minolta versions added.
- The f-number list starts at the printed f/3.64 in place of the marketed f/3.5. The file no longer names one origin for every clear radius, because six of them stop just short of contact with a neighbour.

## Remaining Questions

- Sigma does not say which mount its 78.1 mm length applies to, so the patent's overall length has not been compared with it.
- The makers of the glasses and the resin are not known.
- The patent prints no near spacings, so the focus travel cannot be checked against Sigma's own beyond the published 0.45 m and 1:4.4.
- The Digital Camera Watch report of 23 March 2005 gave 2 April as the sale date for both the Sigma and Canon versions. Its report of 23 May moved the Sigma version to 27 May. Later reports set the Pentax version for 11 July and the Konica Minolta version for 27 November 2005. [March report](https://dc.watch.impress.co.jp/cda/lens/2005/03/23/1249.html) · [May report](https://dc.watch.impress.co.jp/cda/lens/2005/05/23/1584.html) · [July report](https://dc.watch.impress.co.jp/cda/lens/2005/07/07/1878.html) · [November report](https://dc.watch.impress.co.jp/cda/lens/2005/11/11/2682.html)

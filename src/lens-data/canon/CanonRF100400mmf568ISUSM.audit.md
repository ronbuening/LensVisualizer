# CANON RF 100-400mm f/5.6-8 IS USM — Audit Log

## Source

US 2022/0214530 A1, _Zoom Lens and Image Pickup Apparatus Having the Same_, application 17/567,279, was filed on 3 January 2022 and published on 7 July 2022. The inventors are Makoto Nakahara and Akira Mizuma, and the applicant is Canon Inc. (printed Canon Kabushiki Kaisha). It claims priority from JP 2021-001396 of 7 January 2021. Numerical Example 1 is on p. 6 of the text (¶¶0060–0064), Table 1 on pp. 9–10, the section in Fig. 1 and the aberration plots in Figs. 2A–2B. The text calls the lens Example 1, and ¶0056 states that the numerical examples correspond to the examples of the same number.

Related publications are the grant US 12,372,764 B2 of 29 July 2025, JP 2022-106422 A and its grant JP 7630997 B2. They were not compared with the application. [US publication](https://patents.google.com/patent/US20220214530A1/en) · [Japanese publication](https://patents.google.com/patent/JP2022106422A/en)

## Transcription Check

The radii, fixed thicknesses, d-line indices, Abbe numbers, conic constants, ten aspheric coefficients, the five variable distances at the three printed zoom positions, the focal lengths and the f-numbers agree with the page image of p. 6. Lengths are in millimetres as printed, without scaling.

The aspheric equation in ¶0058 uses $1 + k$ under the square root, and k is zero on both faces.

Paragraph 0050 says that the distance between the fourth and fifth units widens from wide to telephoto. The printed d17 narrows, from 18.95 to 2.07 mm. The printed focal lengths and overall lengths, and the movement of the fourth unit in Table 1 (−45.16 mm), agree with the narrowing distance, so the sentence is a slip and the table is used as printed.

## First-Order Check

| Quantity at infinity, wide / middle / tele | Patent                                    | Model                                     |
| ------------------------------------------ | ----------------------------------------- | ----------------------------------------- |
| Focal length (mm)                          | 100.31 / 200.00 / 388.00                  | 100.310 / 199.971 / 387.838               |
| Full aperture                              | f/5.77 / f/7.17 / f/8.24                  | f/5.77 / f/7.17 / f/8.24                  |
| Back focus (mm), patent; paraxial in model | 48.26 / 75.67 / 110.31                    | 48.258 / 75.665 / 110.243                 |
| Length, S1 to image (mm)                   | 182.61 / 225.42 / 258.53                  | 182.61 / 225.41 / 258.53                  |
| Unit focal lengths, G1 to G5 (mm)          | 192.87 / −59.32 / 107.44 / 58.11 / −50.03 | 192.88 / −59.32 / 107.42 / 58.11 / −50.03 |

The image plane stands at the printed back focus. It lies less than 0.01 mm behind the paraxial focus at the first two positions and 0.067 mm behind it at telephoto. The telephoto difference is within what the rounding of the printed prescription can cause at 388 mm.

The aberrations were compared with Figs. 2A and 2B. At 100.31 mm the d-line spherical aberration reaches −0.16 mm inside the aperture and returns to −0.03 mm at its edge. The g line runs from −0.13 to +0.30 mm. These values follow the plotted curves within about 0.02 mm. At 388 mm the d line ends at +0.05 mm at the edge and the g line at the same value, 0.03 to 0.04 mm short of the plot. Distortion at the 21.64 mm image height is +2.6% and +2.3%, as plotted.

## Values Not Printed in the Patent

- **Clear radii.** They are measured on Fig. 1, which was scaled from the printed spacings and curvatures, to about 0.1 mm: 24.17 mm at S1 and S2, 23.79 at S3 to S5, 11.68 at S6 to S8, 11.80 at S10 and S11, 10.43 at S12 to S15, 9.68 at S16 and S17 and 9.99 at S18 to S20. At infinity the on-axis beam clears every rim at all 33 zoom positions, by at least 0.5 mm. The chief ray reaches the 21.64 mm image height at each of them. In Canon's section the edges of most lenses are larger, by up to 1.1 mm.
- **Iris.** Its position, 0.6 mm ahead of S10, is printed. Its radius follows from the printed f-numbers: 10.74, 10.78 and 11.01 mm at the three positions. Fig. 1 draws an opening of about 10.8 mm.
- **Zoom positions.** The rows at 100.31, 200.00 and 388.00 mm are printed. The other 30 are calculated for a fixed image plane. G2 stays still, which ¶0050 requires and the printed rows show to 0.01 mm. The gaps d5 and d13 follow smooth curves in the logarithm of the focal length through the printed values. The gaps d8 and d17 are solved for focal length and focus. No unit reverses. Between the rows the paraxial focus stays within 0.019 mm of the offsets that the rows themselves carry, and the displayed focal length is within 0.09 mm of the traced value. The f-numbers between the printed positions are interpolated.
- **Focus.** ¶0050 names the fifth unit as the focusing unit, and Fig. 1 shows it moving toward the image. No example prints a near spacing. The travel is calculated by moving G5 alone to the closest distances that Canon gives: 3.36 mm for 1.2 m at 100.31 mm, 10.38 mm for 0.88 m at 200 mm and 20.22 mm for 1.05 m at 388 mm. Between these positions the closest distance is interpolated along the logarithm of the focal length. The paraxial focus stays within 0.02 mm of its position at infinity at the zoom rows, and within 0.036 mm between them near the closest distance. The near rows are not marked as published.
- **Near beam.** At 388 mm and 1.05 m the on-axis beam is 0.01 to 0.02 mm larger than the rims of L41. The rims were left as measured.
- **Glass names.** The nine catalog types match the printed values to within 0.00007 in nd and 0.15 in νd. The patent names no glass. Table 1 prints average Abbe numbers of 70.23 and 75.89 for the positive lenses of the third and first units, which fit the exact values of Ohara S-FSL5 (70.24) and S-FPL51 (81.55). For L51, Ohara S-NPH53 follows the g-line curve of Fig. 2B better than S-TIH53. On the axis the plot shows about +0.08 mm between the g and d lines, against 0.08 mm calculated with S-NPH53 and 0.04 mm with S-TIH53.
- **Resin.** The patent does not name the material of L42. Its specific gravity can be read from Table 1. Condition (10) is 1.01 for Example 5, whose fourth unit is one lens with the same nd and νd as L42. For Example 1 it is 1.74, the average of L41 and L42. A value of 1.01 means a plastic. Zeon E48R (nd 1.53117, νd 56.0) is a stand-in for its dispersion.

## Product Identification

The link to the production lens is strong. The section on Canon's museum page was compared with the wide position of all six examples, using one scale and one offset along the axis. The reading uncertainty is about 0.15 mm.

| Example | RMS difference (mm) | Largest difference (mm) | Elements / groups | Focal lengths (mm) |
| ------: | ------------------: | ----------------------: | ----------------: | -----------------: |
|       1 |               0.115 |                    0.25 |            11 / 8 |      100.31–388.00 |
|       2 |                0.91 |                     1.6 |            11 / 8 |      100.00–350.00 |
|       3 |                 9.1 |                      13 |            13 / 9 |       70.00–300.00 |
|       4 |                 3.2 |                     6.1 |            12 / 9 |      100.01–350.01 |
|       5 |                  20 |                      29 |            11 / 8 |      250.00–600.00 |
|       6 |                 8.7 |                      25 |            12 / 9 |      100.00–350.00 |

The curvatures of S1, S4 and S10 in the section also fit Example 1 and not Example 2. At the scale of Example 1 the drawn barrel is 164.3 mm long and 79.2 mm in diameter, against Canon's figures of about 164.7 and 79.5 mm. The UD mark falls on L13, the aspherical mark on L42 and the IS frame on L21 and L22. [Canon's page](https://global.canon/ja/c-museum/product/rf511.html) · [Canon's section](https://global.canon/ja/c-museum/wp-content/uploads/2022/09/rf511-lens-construction.png)

Canon's count of 12 elements in 9 groups includes a flat plate in the section, about 8.7 mm behind S20, about 1.3 mm thick and about 15 mm in radius. No example prints it. Examples 4 and 6 also have twelve elements in nine groups, but their extra lenses are curved and their surfaces do not fit the section.

The calculated magnification at the closest distances is 0.091× at 100.31 mm and 0.416× at 388 mm, against Canon's 0.09× at 100 mm and 0.41× at 400 mm. [Canon Asia specifications](https://asia.canon/en/consumer/rf100-400mm-f-5-6-8-is-usm/main/specification)

Canon gives the release as October 2021, nine diaphragm blades, a smallest aperture of f/32 at 100 mm and f/45 at 400 mm and a 67 mm filter. [Canon Camera Museum](https://global.canon/en/c-museum/product/rf511.html)

## Corrections, 2026-12-24

The prescription, the iris position and the image plane were already as printed and are unchanged. The earlier model differed as follows:

- **Rims.** The clear radii were estimates, up to 2.1 mm larger than the readings from Fig. 1. All are now the figure readings.
- **Zoom rows.** It had 201 zoom positions. The three printed rows and 30 calculated rows now hold the image plane to the tolerance stated above.
- **Focus.** It was limited to infinity. The calculated movement of G5 to Canon's closest distances has been added, with those distances recorded.
- **Aperture.** The smallest aperture was f/32 at every zoom position. It is now f/32 at the wide end and f/45 at telephoto, and the nine blades are recorded.
- **Field.** A limit on the traced field at the printed 12.17° was removed. The field now follows the printed image height.
- **Glass and elements.** The lenses had no glass types. They now carry catalog equivalents, the patent's own numbers (L11 to L52), their shapes, focal lengths, cemented pairs and the UD mark on L13.
- **Names.** The product name and the form of the patent number now follow the rest of the catalog.

2026-12-24 final review:

- The notes on L12 and L13 were corrected. L13 is slightly stronger than L12, and L12 is the member of higher dispersion in the pair, not a high-dispersion glass.
- The f-number list starts at the printed f/5.77 in place of the marketed f/5.6.

## Remaining Questions

- **Rear plate.** The glass, thickness and position of Canon's plate are not published. A plate of that thickness would move the focus by about 0.4 mm, and the patent does not say whether its back focus allows for one.
- **Zoom path.** The positions of the units between the printed rows are not known. The calculated path is one of many that satisfy the printed rows and the text.
- **Close focus.** The production travel of G5 is not published. The magnification is the only check on the calculated values.
- **Corner light.** Wide open, the beam to the corner fills 56%, 64% and 61% of the iris at the three printed positions, and between 56% and 71% over the zoom range. Canon's larger drawn edges would pass more. These values have not been compared with a published measurement.
- **Materials.** The glass suppliers and the resin of L42 are undocumented.

# FUJIFILM EBC FUJINON W 60mm f/4 (Fujifilm GS645S Professional Wide60) — Audit Log

## Source

[US 5,548,447](https://patents.google.com/patent/US5548447A/en), "Photographic Lens System", Nobuaki Toyama, Fuji Photo Optical Co., Ltd. Priority JP 6-059060 of March 29, 1994, filed March 28, 1995, granted August 20, 1996. The lens is Example 6: Table VI (columns 9 and 10), Figs. 11 and 12 (sheet 6), and Claim 8 (column 14), which prints the table a second time. The Japanese members are JP H07-270681 A (October 20, 1995) and [JP 3045634 B2](https://patents.google.com/patent/JP3045634B2/en) (May 29, 2000).

The patent prints f = 100.00, F = 4.00 and L = 109.63. Every length is multiplied by 0.6. Radii are rounded to four decimals.

## Transcription Check

The 14 radii, 13 spacings (two of them the zero spacings of the cemented faces), seven indices and seven Abbe numbers were compared with the page images of Table VI and Claim 8. After the scale factor, all agree with Claim 8. Table VI differs from Claim 8 only in the signs of R3, R11 and R13.

The file counts each cemented face once, as Fig. 11 does. Surface 2 is R2/R3 of the table, surfaces 3 to 10 are R4 to R11, surface 11 is R12/R13 and surface 12 is R14.

## First-Order Check

| Quantity                    |              Patent, f = 100 | Calculated, f = 100 |                             At 60 mm |
| --------------------------- | ---------------------------: | ------------------: | -----------------------------------: |
| Focal length                |                       100.00 |             100.049 |                            60.030 mm |
| Overall length to the image |                       109.63 |             109.671 |     65.778 mm (printed length × 0.6) |
| Last surface to the image   | 62.24 (length less spacings) |              62.281 | 37.344 mm used, 37.369 mm calculated |
| f-number                    |                         4.00 |                4.00 |                                 4.00 |
| f/f4                        |                         2.32 |               2.318 |                                    — |
| f/f5                        |                         0.96 |               0.963 |                                    — |
| f/f67                       |                        −0.93 |              −0.932 |                                    — |
| (R6 − R7)/(R6 + R7)         |                        −0.20 |              −0.205 |                                    — |
| (R10 − R11)/(R10 + R11)     |                         0.16 |               0.161 |                                    — |
| (R11 − R14)/(R11 + R14)     |                        −0.35 |              −0.351 |                                    — |

The image plane follows the printed length. It lies 0.025 mm in front of the calculated paraxial focus, which is table rounding and about 1.3 depths of focus (2λN²) at f/4.

Fig. 12 is reproduced at 30.4° and f = 100: sagittal focus +0.95 against about +0.9 plotted, tangential −0.60 against about −0.6, distortion −0.71% against about −0.63%. On the axis the traced curve reaches −0.26 near 0.7 of the aperture and +0.37 at its edge; the plot shows about −0.3 and +0.2.

A check of the surface geometry finds no edge-thickness or overlap error. All clear heights pass the f/4 axial beam, and the principal ray reaches the 34.85 mm half-diagonal of the 6 × 4.5 cm format at 30.3° without obstruction, at infinity and at 1 m. At that angle 49.5% of the full beam passes at f/4.

## Values Not Printed in the Patent

- **Iris:** 3.24 mm behind surface 7, midway in the 6.48 mm space. Fig. 11 draws the diaphragm at the middle of d8. Its radius, 5.565 mm, follows from f/4.
- **Clear heights:** read from the section in Fuji's brochure OP1-293E (December 1984), p. 2, with a reading error of about 0.05 mm. S1 and S2 10.2, S3 8.4, S4 6.8, S5 7.5, S6 and S7 7.1, S8 to S10 7.45, S11 and S12 11.0 mm.
- **Cemented faces:** each takes the taller edge of its pair. The brochure draws L2 at 9.0 mm and L6 at 9.25 mm, lower than L1 (10.2) and L7 (11.0).
- **Lands:** S3 carries a flat land from 8.4 to 9.0 mm and S10 one from 7.45 to 8.1 mm. The rounded or bevelled corners beyond them are not drawn.
- **S3 and S4:** the brochure draws L2 and L3 touching at a height of 6.9 to 7.0 mm. S4 stops at 6.8 mm, a small trim for clearance. The two curves then use 96.8% of the 1.374 mm axial gap, so `gapSagFrac` is 0.97; 0.96 fails the geometry check.
- **Fig. 11 as a cross-check:** it is drawn by hand, with elements 0.3 to 0.8 mm lower than the brochure's (L1 and L2 9.6, L3 6.9, L4 6.3, L5 6.7, L6 9.0, L7 10.3 mm).
- **Near focus:** the patent prints infinity only and names no focusing group. The rows for 2.76, 1.44 and 1.00 m are calculated on the assumption that the whole lens moves. The last gap is 37.344, 38.7101, 40.0887 and 41.4732 mm. Each row keeps the 0.025 mm offset of the infinity row. The largest focus error between rows is 0.016 mm, and the magnification at 1 m is −0.069. No row is marked as published.
- **Glass names:** the patent names none. Every printed pair matches its label's d-line catalogue row within 0.00002 in index and 0.08 in Abbe number, and none matches an e-line pair within that window. All seven pairs stand exactly in Sumita's catalogue: LaK14, SF15, LLF2, BaSF1, SK10, LF5 and BaF10. Rounded to one decimal, HOYA's Abbe numbers differ at L1 (55.46), L2 (30.05) and L6 (40.89), and Ohara's at L1, L2, L4 and L5. Schott's rows differ at least at L1 (55.41), L5 (1.62278 / 56.98) and L7 (47.11). The labels are K-LaK14 and SF15 (Sumita), S-TIL2 (Ohara, 1.54072 / 47.23), BAFD1 (HOYA), N-SK10 (Schott, 1.62278 / 56.98), LF5 (Schott, 1.58144 / 40.85) and BAF10 (HOYA). They supply dispersion curves and do not identify the glass maker.
- **Colour with these glasses:** Fig. 12 plots one line only, so the patent gives no colour curve for comparison. The labels were compared with the seven Sumita glasses instead. At 60 mm and infinity, the foci relative to the d line are:

| Line | Labels used | Seven Sumita glasses | Earlier labels |
| ---- | ----------: | -------------------: | -------------: |
| C    |   +0.074 mm |            +0.074 mm |      +0.081 mm |
| F    |   −0.069 mm |            −0.066 mm |      −0.072 mm |
| g    |   −0.017 mm |            −0.022 mm |      −0.004 mm |

## Product Identification

The link is strong by geometry. The axial positions of the 12 glass surfaces of each example were fitted to the brochure section with only scale and position free. Differences at 60 mm scale:

| Example |      rms |  Largest | Elements / groups |
| ------- | -------: | -------: | ----------------- |
| 1       |  0.77 mm |  1.83 mm | 7 / 6             |
| 2       |  0.79 mm |  2.00 mm | 7 / 6             |
| 3       |  0.63 mm |  1.25 mm | 7 / 6             |
| 4       |  0.79 mm |  2.07 mm | 7 / 6             |
| 5       |  1.12 mm |  2.16 mm | 7 / 6             |
| 6       | 0.043 mm | 0.075 mm | 7 / 5             |

With the full curves included, Example 6 agrees to 0.047 mm rms and the others to 0.57 to 1.00 mm. The drawing's vertical scale is 1.1% smaller than its axial scale.

No document connects the two by name. The patent mentions no camera, and its priority date is ten years after the camera: the patent was filed ten years after the camera and matches the section in Fuji's 1984 brochure. It is not evidence for the origin of the lens. A limited search found no earlier Fuji publication of this prescription.

The brochure and the owner's manual give EBC Fujinon W 60 mm f/4, seven elements in five components, 60°, 49 mm filters and focusing from 1 m; the brochure gives a 56 × 42.5 mm picture. The manual's depth-of-field table (p. 18) runs from f/4 to f/22. The page for the Fujifilm GA645 Professional 60mm f/4 uses Example 1 of the same patent, a different lens with seven elements in six groups.

## Corrections, 2026-12-24

- **Signs of three radii (`source.errata`).** Table VI prints R3 = +461.081, R11 = +22.676 and R13 = −1580.834. The file uses −461.081, −22.676 and +1580.834 (surfaces 2, 10 and 11, × 0.6). Evidence: Claim 8 prints these values; the text calls L2 and L6 biconcave and L7 biconvex and both pairs cemented; the stated focal length of 100.00 is reproduced (100.05). One wrong sign alone gives 81.68 (R3), 25.23 (R11) or 105.30 (R13); all three as printed give 25.90.
- **Full field.** Printed 68.8° in Table VI and Claim 8, applied 60.8°. Evidence: Fig. 12 is labelled 30.4°, and its astigmatism and distortion are reproduced at that angle; the description gives 59° to 60° and the Japanese patent 59° to 61° for all six examples; 60 mm × tan 30.4° is 35.2 mm, the half-diagonal of the 56 × 42.5 mm picture. The errata record covers surface values only, so this correction is recorded here, in the file header and in the analysis.
- **Clear heights.** The earlier values (11.93, 6.56, 9.08, 12.18 and 9.58 mm) were estimates, up to 4.7 mm from the brochure's section. They were replaced by the readings above.
- **Focus.** The earlier model had infinity focus only. The calculated near rows to 1 m were added.
- **Glass names and description.** Catalogue names were added for all seven elements, together with element roles and focal lengths, and the name, subtitle and specification lines were rewritten.
- 2026-12-24 rim, glass and data review:
  - Every rim and land was measured again in the brochure's section. The stored heights agree within 0.1 mm, and none was changed.
  - Four glass names were changed: L1 from LAC14 to K-LaK14, L2 from E-FD15 to SF15, L3 from E-FEL2 to S-TIL2 and L6 from E-FL5 to LF5. The new set is closer to the printed Abbe numbers and to the blue dispersion of the Sumita glasses that match the table exactly.
  - The corner light is now given as a share of the full beam at that angle.

## Remaining Questions

- Whether the whole lens of the GS645S moves in focusing is not confirmed by any source read.
- The number of diaphragm blades was not found.
- Sources disagree on the month of introduction in 1984: March (Photo Thinking) or October (Wikipedia).
- The patent does not say why Example 6 is included. It is the only example for which the patent does not claim conditions (7) and (8). Claim 1 also asks for a first element with a concave rear face, which its biconvex L1 does not have.
- Claim 1 prints the upper limit of condition (3) as 0.065; the front page and the description print 0.65. Example 6 (−0.93) meets either.

# SIGMA 150-600mm f/5-6.3 DG OS HSM | Contemporary — Audit Log

## Source

Noriyuki Ogasawara (小笠原 典行) and Kenta Fujita (藤田 健太) are the inventors of _Variable-magnification imaging optical system with image stabilization_ (防振機能を備えた変倍結像光学系). Sigma Corporation filed it on October 15, 2014 as application JP 2014-211101, and it was published on May 16, 2016. Numerical Example 2 (数値実施例2, pp. 17–18) prints the surface, zoom and group tables in millimetres. Fig. 11 and ¶0055–0062 give the layout and the zoom, stabilization and focus movements. The grant is JP 6492517 B2, issued April 3, 2019. [JP 2016-080825 A](https://patents.google.com/patent/JP2016080825A/en)

## Transcription Check

All 105 printed radii, thicknesses, d-line indices and Abbe numbers agree with the table, as do the 15 variable gaps at the three printed zoom positions. The grant prints the same numbers for Example 2. The dimensions are unscaled and every surface is spherical. The element shapes in ¶0057–0062 agree with the printed radii.

The application defines F3 and F4 as the height ratio of the paraxial marginal ray. Its formulas and tabulated values are that ratio less one, and the grant's claims say so. The model's values follow the formulas. The prescription is unaffected.

## First-Order Check

| Quantity                        | Patent wide / middle / telephoto | Model wide / middle / telephoto |
| ------------------------------- | -------------------------------- | ------------------------------- |
| Effective focal length, mm      | 154.67 / 270.00 / 578.86         | 154.66 / 269.98 / 578.80        |
| Wide-open f-number              | 5.15 / 5.77 / 6.50               | 5.15 / 5.77 / 6.50              |
| Back focus, mm                  | 54.8430 / 82.6900 / 107.4997     | 54.8372 / 82.6812 / 107.4816    |
| First vertex to image plane, mm | 298.9062 / 343.6742 / 379.0453   | 298.9062 / 343.6742 / 379.0453  |
| Half-field at 21.63 mm          | 7.79° / 4.48° / 2.09°            | 7.79° / 4.48° / 2.09°           |

The back-focus row compares the printed image gaps with the paraxial back focal distances. The printed gaps are kept and lie 0.006, 0.009 and 0.018 mm behind paraxial focus. The other examples have similar offsets. The total lengths use the printed image plane.

| Group focal length, mm | G1     | G2     | G2a     | G2b    | G3    | G4    | G5     |
| ---------------------- | ------ | ------ | ------- | ------ | ----- | ----- | ------ |
| Patent                 | 256.25 | −46.11 | −267.24 | −51.20 | 71.10 | 65.07 | −65.77 |
| Model                  | 256.25 | −46.11 | −267.24 | −51.20 | 71.10 | 65.07 | −65.77 |

The four condition values at ¶0129 (0.1627, 0.0629, 0.0872 and 0.7809) are reproduced to the last digit. Calculated d-, g- and C-line spherical aberration agrees with Figs. 12–14 within about 0.02 mm at 154.67 and 270.00 mm and 0.05 mm at 578.86 mm. Distortion at the edge is about +2.2% at each position, as plotted. Fig. 14 prints a half-field of 2.09° where half the table's 4.19° is 2.095°, a rounding difference.

The surface geometry clears at all 32 zoom positions. The wide-open axial beam and the principal ray at 21.63 mm image height clear every rim throughout the zoom, at infinity and at 2.80 m. Oblique marginal rays are partly vignetted.

## Values Not Printed in the Patent

- **Clear radii.** They are measured on Sigma's section, which is drawn to the same scale along and across the axis. The reading uncertainty is about 0.15 mm. Fig. 11 agrees within about 0.4 mm except at L1–L3 (46.1–46.5 mm in the figure against 44.9–45.9 mm), the rear of L12 (15.3 against 16.4 mm) and L18 (11.9 against 14.1 mm). Sigma's drawing is followed at all three. [Sigma construction drawing](https://www.sigma-global.com/lenses/c015_150_600_5_63_specification_01_2.jpg)
- **S12 and S13.** Both drawings show these facing surfaces nearly touching at a rim of about 14.4 mm. With the printed radii and spacing the curves would meet at about 14.06 mm. The clear radii are therefore 13.9 mm, with flat lands to 14.4 mm. The facing sags may use 98% of the axial gap (`gapSagFrac` 0.98) instead of the usual 90%, because a 90% limit would hold the rims to about 13.35 mm. The f/6.5 axial beam needs 13.31 mm.
- **Iris opening.** The patent places the iris at S25, 5.5139 mm behind S24. The paraxial radius implied by the printed f-numbers is 11.88, 11.86 and 11.84 mm at the three printed positions. Sigma's section shows about 12.0 mm.
- **Zoom positions.** Only 154.67, 270.00 and 578.86 mm are printed. At the 29 calculated positions G2 stays fixed, G1, G3 and G5 move linearly between the printed positions, and G4 is solved for infinity focus. The f-numbers there are calculated for a nearly constant iris. The largest paraxial departure from the image plane is 0.020 mm across the zoom. Only D25 reverses, as the printed rows require.
- **Close focus.** The patent prints none. Paragraph 0061 and Fig. 11 specify that all of G4 moves toward the subject. The near positions are calculated to Sigma's 2.80 m object-to-image distance at every zoom position, keeping each position's infinity offset. D25 closes and D30 opens by equal amounts. They are not marked as published states and carry no certified object distance.
- **Glass.** Hoya catalog equivalents cover all 20 elements. The largest differences from the printed values are 0.00001 in nd and 0.01 in νd. The catalog curves supply the color dispersion. The FLD and SLD marks at L19 and at L2, L3 and L11 come from Sigma's section.

## Product Identification

The link to the 150-600mm Contemporary is strong. After fitting scale and axial position, 30 vertex positions in Sigma's wide-position section lie 0.06 mm RMS from Example 2, with a maximum of 0.13 mm. The other examples compare as follows.

| Example | Construction      |                          RMS |     Worst |
| ------- | ----------------- | ---------------------------: | --------: |
| 2       | 20 elements in 14 |                      0.06 mm |   0.13 mm |
| 8       | 20 elements in 14 |                      0.52 mm |   0.85 mm |
| 4       | 20 elements in 14 |                      1.39 mm |   2.82 mm |
| 5       | 20 elements in 14 |                      1.89 mm |   3.66 mm |
| 3       | 20 elements in 15 |                      1.95 mm |   3.49 mm |
| 1       | 20 elements in 15 |                      2.01 mm |   3.60 mm |
| 6, 7    | 21 elements       | 0.52, 0.59 mm (S1–S25 alone) |         — |

Sigma lists 20 elements in 14 groups, one FLD and three SLD elements, nine rounded blades, f/22, 2.8 m, 1:4.9, a 95 mm filter, and Sigma SA, Canon EF and Nikon F mounts. Its section marks the FLD and SLD positions that the printed glass values indicate. The calculated magnification at 2.80 m is 0.2037×, or 1:4.91. [Sigma specifications](https://www.sigma-global.com/en/lenses/c015_150_600_5_63/)

Ogasawara, Fujita and other Sigma designers spoke in an interview published May 20, 2015. They describe the Contemporary's fourth group as the focusing group, its stabilizer in the second group and the added G2a. All three agree with the patent. [Digital Camera Watch interview](https://dc.watch.impress.co.jp/docs/news/interview_dcm/702149.html)

Release dates in Japan are March 19, 2015 for Canon and May 29, 2015 for Sigma and Nikon. [Canon release](https://dc.watch.impress.co.jp/docs/news/690431.html) · [Sigma and Nikon release](https://dc.watch.impress.co.jp/docs/news/703262.html)

The 150-600mm Sports has 24 elements in 16 groups and comes from a different application, JP 2015-203827 A.

## Corrections, 2026-12-24

- **Zoom positions.** An earlier version of the model held 254 calculated zoom positions beside the three printed ones. There are now 29, and the printed rows are unchanged.
- **Clear radii.** The earlier radii were estimates from Fig. 11, and 13.3 mm at L7 slightly trimmed the f/6.5 beam. The radii are now measured on Sigma's section.
- **Close focus.** The earlier model covered infinity only. Calculated positions to 2.80 m follow the patent's G4 movement. G4 travels 2.18, 4.42 and 14.92 mm at the three printed focal lengths, with magnifications of 0.057×, 0.096× and 0.204×. Twelve focus positions keep the paraxial image within 0.030 mm of the image plane over all zoom and focus settings. That figure includes the printed 0.018 mm offset at 578.86 mm.
- **Product link.** The earlier text called the example a related variant and Example 8 an equal alternative. Sigma's section separates the two clearly, and the link is now stated as strong.
- **Catalog data.** The patent's printed focal lengths and f-numbers are recorded separately from the marketed 150–600 mm at f/5–6.3. The printed 21.63 mm image height gives the 43.26 mm image circle. Sigma's page supplies the mounts, closest focus, blade count and smallest aperture.

2026-12-24 final review:

- The f-number list starts at the printed f/5.15 in place of the marketed f/5. The file no longer names one origin for every clear radius, because S12 and S13 are held clear of each other.

## Remaining Questions

- Sigma has not published the production radii, spacings, clear apertures or glass types.
- Sigma's focus travel and close-focus spacings are unpublished. Its 1:4.9 maximum magnification is the only available check on the calculated positions.
- Fig. 11 and Sigma's section differ on the rims of L12 and L18. The patent gives no numbers that would settle it.

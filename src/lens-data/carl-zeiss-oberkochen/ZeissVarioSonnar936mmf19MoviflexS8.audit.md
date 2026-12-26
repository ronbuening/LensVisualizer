# CARL ZEISS VARIO-SONNAR 9-36mm f/1.9 (Zeiss Ikon Moviflex S8) — Audit Log

## Source

- US 3,464,763 A, Johannes Berger, assigned to Carl Zeiss-Stiftung, doing business as Carl Zeiss. Filed 30 March 1966, patented 2 September 1969; priority Germany Z 11,452, 3 April 1965.
- Table: columns 1-2 (PDF p. 3), repeated in the claim (PDF p. 4). Focal lengths, group focal lengths and f/1.9: column 3. Fig. 1: section at f = 20.2 mm. Fig. 2: variable air spaces.
- The patent holds one numerical example and gives it no number.
- Family: DE 1 277 581 B (12 September 1968) and GB 1,076,789 A (19 July 1967).

## Transcription Check

All 24 radii, 23 spacings, 13 ne/νe pairs, 15 zoom spacings and the back focal length were read from both US tables on the page images. The data file matches the description's table throughout.

The two tables differ in one value: r1 is 112.200 mm in the description and 112.220 mm in the claim. The text of DE 1 277 581 B gives 112.200, which the file uses. The claim's value would shorten the focal length by 0.0005 mm at the wide end and 0.006 mm at the long end. The difference is recorded in `source.errata`.

The column heads read ne and νe. All 13 pairs match catalog glasses at the e line within 0.00007 in ne and 0.12 in νe.

## First-Order Check

Paraxial values at the e line, in millimetres.

| Quantity | Patent | Model |
| --- | ---: | ---: |
| Focal length, position 1 | 9.3 | 9.328 |
| Focal length, position 2 | 13.2 | 13.212 |
| Focal length, position 3 | 20.2 | 20.188 |
| Focal length, position 4 | 26.2 | 26.212 |
| Focal length, position 5 | 35.4 | 35.398 |
| Group A | 70.0 | 69.98 |
| Group B | −20.2 | −20.20 |
| Group C | −63.3 | −63.28 |
| Group D | 18.6 | 18.66 |
| Paraxial back focus | 15.2 (as s′) | 15.256 to 15.269 |
| f-number | 1.9 | 1.90 at every position |

The paraxial back focus is 0.056 to 0.069 mm longer than the printed 15.2 mm, just beyond the rounding of one decimal. No misprint explains it: many different one-digit changes in the table would remove the difference, so none can be singled out. Group D computes to 18.66 mm against the printed 18.6, also slightly beyond rounding and equally without one clear cause. At f/1.9, rays at 50 to 85% of the pupil radius cross the axis at 15.22 to 15.25 mm, which agrees with 15.2 as a rounded focus for the open lens. That reading is an inference. The image plane stays at the printed 15.2 mm.

## Values Not Printed in the Patent

- **Clear radii.** Read from Fig. 1 as the mean of the upper and lower edges, within about 0.1 mm. The figure is to scale: its 24 surface vertices agree with the table at f = 20.2 mm within 0.14 mm root mean square. It is drawn about 1.4 times life size. One radius is outside that accuracy: r7 is set to the edge of the lens, 11.7 mm, although the drawn face ends in a small bevel at about 11.3 mm. The difference changes no corner light at the printed zoom positions.
- **Flat rim on LX.** Fig. 1 ends the concave face r18 at about 4.4 mm and draws a flat rim from there to the edge of the lens at 5.5 mm. The model draws the same flat (`rimExtensionSd`). It passes no light and changes no ray.
- **Iris position.** The patent places the iris in d17 = 4.00 mm. Fig. 1 draws it 31% of the way from r17 to r18, giving 1.20 and 2.80 mm.
- **Iris radius.** 4.485 to 4.486 mm, from f/1.9 at each zoom position. Fig. 1 draws a half-opening of about 4.1 mm.
- **Zoom positions.** Rows at 11.17, 15.33, 17.65, 23.08, 29.11 and 32.17 mm are calculated and marked as unpublished. Their group B positions were chosen between the printed ones, and d13 is solved to hold the focus. The three variable spaces add up to 35.195 mm in every row, as they do in the printed rows. The focal length increases steadily through the range. Between rows, the computed focus leaves the straight line between its neighbors by at most 0.010 mm.
- **Glass names.** Catalog equivalents at the e line; the supplier is not known.
- **Close focus.** The maker's 4 ft is stored as 1.22 m in `catalog.closeFocusM.marketing`. No near state is modeled.

In the model, the surface geometry has no errors, the open aperture passes on axis at all 11 zoom positions, and the 3.6 mm image corner is reached at all 11. Between 43 and 54% of the full beam reaches that corner at the five positions checked across the range.

## Product Identification

Strong. The Zeiss Ikon-Voigtländer brochure "Moviflex S8" (order no. 3549, https://www.pacificrimcamera.com/rl/00463/00463.pdf, PDF p. 3) prints a section labeled "ZEISS VARIO-SONNAR f/1.9, 9-36 mm". Its 24 surface vertices were measured to about 0.15 mm and compared with the five printed zoom positions:

| Zoom position (mm) | Root-mean-square difference (mm) |
| --- | ---: |
| 9.3 | 0.19 |
| 13.2 to 35.4 | 3.7 to 11.6 |

The largest single difference at the wide end is 0.65 mm. It comes from the finder prism, drawn about 4.3 mm thick against the printed 5.0 mm, with a longer air space behind it.

The brochure also gives f/45 as the smallest aperture, 4 ft as the closest focus, B 56 filters and a finder prism ahead of the iris. The aperture list in the data file follows the camera's dial (PDF p. 7). The brochure does not cite the patent, and no published element count was found. The Filmkorn Super 8 database (https://www.filmkorn.org/super8data/database/cameras_list/cameras_zeiss/zeiss_moviflex_s8.htm) lists the camera as marketed in 1967. The brochure's imprint (PDF p. 12) carries the code 0667/30-2, which appears to mean June 1967 and would agree.

## Corrections, 2026-12-23

No value printed in the patent is changed. The first version of this file differed from the patent as follows:

- Its image plane stood at 15.238 mm, a calculated best focus at full aperture. The printed 15.2 mm replaces it.
- Its clear radii were estimates. Readings from Fig. 1 replace them.
- Its iris stood 1.0 mm behind the prism. Fig. 1 draws it 1.20 mm behind.
- Its zoom range had 129 rows, all but five of them calculated. Six calculated rows between the five printed ones are enough.

2026-12-24 review:

- Surface 18 gains the flat rim that Fig. 1 draws from 4.4 to 5.5 mm. The clear radius stays at 4.4 mm, and the light reaching the image corner is the same as before at every zoom position.
- The brochure's imprint code is added as supporting evidence for the year 1967.

## Remaining Questions

- The brochure's section draws most glass edges roughly 5 to 25% larger than Fig. 1, partly because it includes the mount seats. Edges of that size would pass 65 to 74% of the full beam to the image corner. The patent figure is kept because it belongs to the table.
- The focusing movement is not documented. The brochure's section draws a screw thread in the mount of the front group.
- No source for the number of iris blades was found.

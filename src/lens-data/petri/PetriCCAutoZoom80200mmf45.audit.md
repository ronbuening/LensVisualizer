# PETRI C.C. AUTO ZOOM 80-200mm f/4.5 — Audit Log

## Source

Petri's optical data sheet headed “f = 80 ~ 200 mm”. It is an undated sheet kept by a former Petri engineer and published on
the petri @ wiki archive ([page 308](https://w.atwiki.jp/petri/pages/308.html),
[sheet image](https://img.atwiki.jp/petri/attach/308/1707/img204.jpg)). Its columns are R, d, 有効径 (clear diameter),
外径 (glass diameter), 材質 (glass) and 備考 (remarks, with the zoom spacings). Dimensions are in millimeters and are used
unscaled. The issuer is recorded as Petri Camera Co., Inc., the English name engraved on Petri lens rings.

## Transcription Check

The 20 radii, 16 fixed spacings, nine variable spacings, 20 clear diameters, 11 glass diameters and 11 glass names agree with the
sheet.

| Surface |       R |   d | Clear Ø | Glass Ø | Glass |
| ------: | ------: | --: | ------: | ------: | ----- |
|       1 |  2244.0 | 7.0 |    58.0 |   59.95 | BaF8  |
|       2 |   −98.0 | 2.0 |    58.0 |    60.0 | SFS5  |
|       3 |  −600.0 | 0.1 |    57.5 |         |       |
|       4 |   118.3 | 6.5 |    57.0 |    59.0 | SSK9  |
|       5 | −1526.8 |  d5 |    56.5 |         |       |
|       6 |   123.6 | 1.5 |    36.8 |    38.4 | SK10  |
|       7 |    53.1 | 7.0 |    35.0 |         |       |
|       8 |  −98.38 | 1.3 |    33.4 |    35.0 | SK10  |
|       9 |    45.2 | 4.0 |    32.7 |         |       |
|      10 |   52.44 | 5.0 |    32.7 |    35.0 | SFS5  |
|      11 |  182.66 | d11 |    32.0 |         |       |
|      12 |   194.6 | 1.5 |    28.8 |    30.5 | SF15  |
|      13 |    60.5 | 4.8 |    28.8 |   30.45 | BaF8  |
|      14 | −192.76 | d14 |    28.8 |         |       |
|      15 |    32.7 | 7.1 |    28.8 |    30.5 | BaK4  |
|      16 |  1406.0 | 6.8 |    27.5 |         |       |
|      17 |  −107.7 | 2.2 |    24.2 |    25.7 | BaSF8 |
|      18 |  34.414 | 6.3 |    24.0 |         |       |
|      19 |    97.3 | 4.5 |    24.0 |    25.7 | SK12  |
|      20 | −62.453 |     |    24.0 |         |       |

- d18 is written “6 3”, with a space but no visible decimal point, and is read as 6.3. The printed iris distance of 137.147 mm confirms it:
  it is exactly 2.000 mm more than the sum of the spacings behind surface 15 and the back focus.
- The printed focal lengths and back focus were tested against every likely misreading of a single digit. Only 4.6 for d19
  and −1526.6 for r5 fit about as well, and both the sheet and the patent clearly print 4.5 and −1526.8.
- Patent JP S43-9276 B prints the same table with r7 = 55.1 and d18 = 6.5. Those two values give focal lengths of 80.2, 125.1 and
  193.4 mm, so the sheet's 53.1 and 6.3 are used.

## First-Order Check

| Quantity at infinity                 | Factory sheet |       Model |
| ------------------------------------ | ------------: | ----------: |
| Focal length, short end              |         80 mm |   80.000 mm |
| Focal length, middle                 |    126.492 mm |  126.492 mm |
| Focal length, long end               |      200.0 mm |  200.001 mm |
| Back focus, short end                |    108.247 mm |  108.247 mm |
| Back focus, middle                   |    108.247 mm |  108.247 mm |
| Back focus, long end                 |    108.247 mm |  108.248 mm |
| Last vertex to film                  |    108.247 mm |  108.247 mm |
| Iris to film                         |    137.147 mm |  137.147 mm |
| Second group's focal length (patent) |    −63.246 mm |  −63.245 mm |
| Aperture (patent)                    |         f/4.6 |       f/4.6 |
| Full field, short to long end        | 31°41′–12°12′ | 31.0°–12.2° |

The sheet's section shows the 126.492 mm position in solid line. The 20 vertices agree with the table to 0.15 mm RMS, with a largest
difference of 0.40 mm at surface 8. The axial and vertical scales of the drawing agree within about 2%.

At f/4.6 the edge of the axial beam lies 0.03 to 0.06 mm inside the printed clear radii of surfaces 14 to 17, 19 and 20.
An f/4.5 beam would be cut by surfaces 12, 14 to 17, 19 and 20.

The rims pass the full f/4.6 beam on the axis at all 21 zoom rows, and the chief ray reaches the corner of the 24 × 36 mm frame at each
of them. At 80, 126.492 and 200 mm, 49.1%, 43.3% and 40.7% of the beam passes there.

## Values Not Printed in the Factory Sheet

- **Glass values.** The sheet prints names only. The nd and νd values are those of Ohara's catalog, with those of Sumita's for SSK9,
  SF15 and BaSF8. SFS5 is matched to Ohara's PBH25 because the patent prints 1.7618 and 27 for it. The printed focal lengths and back
  focus confirm the indices but do not test the Abbe numbers. The patent's whole-number Abbe values agree with the catalog values
  without their decimals, except for SK10, where it prints 56 and Ohara's catalog gives 57.0.
- **Dispersion curves.** BaF8, SFS5, SF15 and BaSF8 follow the discontinued glasses BAM8, PBH25, SF15 and BASF8, because flints of 1964
  contained lead. The patent (pp. 3–4) prints the color coefficients ΣL (along the axis) and ΣT (sideways) for the g line against the d
  line, which tests the choice in the table below. The lead-free set has Hoya E-FD15 for SF15 and Ohara S-BAH28 for BaSF8. With the
  patent's own r7 and d18, ΣL would be 0.00258, 0.00160 and 0.00096, so the printed coefficients also belong to the sheet's values.

  | Coefficient           |    80 mm | 126.492 mm |   200 mm |
  | --------------------- | -------: | ---------: | -------: |
  | ΣL, patent            |  0.00178 |    0.00133 |  0.00024 |
  | ΣL, glasses used here |  0.00184 |    0.00095 |  0.00028 |
  | ΣL, lead-free set     |  0.00095 |    0.00039 | −0.00008 |
  | ΣT, patent            | −0.00016 |    0.00035 |  0.00022 |
  | ΣT, glasses used here | −0.00016 |    0.00026 |  0.00009 |
  | ΣT, lead-free set     | −0.00020 |    0.00021 |  0.00005 |

- **Design aperture.** The sheet states none. The patent prints 1:4.6. The paraxial iris radius is 14.305 mm at every zoom
  position, and a real marginal ray crosses the iris at 14.36 mm.
- **Iris in the drawing.** The section draws the iris about 0.9 mm ahead of surface 15. The printed dimension gives 2.000 mm and is used.
- **Zoom rows.** The rows at 80, 126.492 and 200 mm are printed. The 18 others are calculated with a fixed total air space of
  83.029 mm. The image stays within 0.019 mm of the film between rows.
- **Near settings.** The eight focus settings nearer than infinity, to 2.5 m, are calculated for a forward movement of the front
  group. The travel is 14.533 mm. The image stays within 0.016 mm of the film between settings. The accessory guide gives 8 ft, or
  2.44 m.
- **Outlines.** Each curve runs to half the printed glass diameter, as the section draws it, and the air-facing surfaces pass light only within
  half the printed clear diameter. No two curves touch at any zoom position. Away from the 0.1 mm vertex gap between surfaces 3
  and 4, the closest approach is 2.40 mm, between surfaces 11 and 12 at 200 mm.
- **Cemented faces.** Surfaces 2 and 13 open to the glass edge at Ø59.95 and Ø30.45. Their printed clear diameters are 58.0 and 28.8 mm.
- **Focal lengths.** The element focal lengths are calculated with each element in air.

## Product Identification

Petri's accessory guide lists an 80-200 mm f/4.5 zoom with automatic diaphragm, 11 elements, f/16, a field of 30°16′ to 12°20′, 8 ft, a
67 mm filter, 73 × 234 mm and 1300 g ([accessory guide, p. 9](https://cameramanuals.org/lenses/petri_accessories.pdf#page=9)). The zoom range
and the element count agree with the sheet. The same guide lists the 85-210 mm f/4.8 as a separate lens with 13 elements. The
identification is strong.

The [V6 manual](https://www.cameramanuals.org/petri_pdf/petri_v6.pdf#page=20), p. 18, the
[FT instruction book](https://www.cameramanuals.org/petri_pdf/petri_ft.pdf#page=11), section 9, and the
[FTE instruction book](https://www.cameramanuals.org/petri_pdf/petri_fte.pdf#page=35), p. 32, list the lens too. So does the
[American price list of 1971](https://www.pacificrimcamera.com/rl/02972/02972.pdf#page=2), p. 2. A
[photograph](https://img.atwiki.jp/petri/attach/162/627/cut.jpg) of a lens cut open on a Petri camera shows the same sequence of
elements.

JP S43-9276 B names 島田邦夫 as inventor and ペトリカメラ株式会社 as applicant. It was filed on 30 December 1964 and published on
16 April 1968. It is context for this page and not the source of the prescription.

## Corrections, 2026-12-25

- The iris stands at the printed 137.147 mm from the image, 2.000 mm ahead of surface 15. The first version estimated 0.75 mm.
- The clear radius of surface 6 is 18.4 mm, from the printed 36.8 mm. The first version had 17.9 mm.
- The indices are the five-decimal catalog values. The first version used the patent's four-decimal values, which move the image by
  0.025 to 0.046 mm.
- The zoom range has 21 rows in place of 201.
- Focus settings to 2.5 m are added and marked as calculated.
- The curves run to the glass edge, the printed clear diameters limit the light, and the two cemented faces are open.
- The issuer is given as Petri Camera Co., Inc.
- 2026-12-25 rim, glass and data review:
  - The three variable spacings had no display names, so the page did not list them. They are now D5, D11 and D14→STO. The last
    one ends at the iris and is 2 mm shorter than the sheet's d14.
  - The choice of leaded glasses is now explained and tested against the patent's color coefficients. No glass was changed.
  - The 1971 price list was added.
  - The distance between the axial beam and the clear radii is 0.03 to 0.06 mm. The earlier text said 0.05 mm at most.

## Remaining Questions

- No source consulted names the focusing group or gives the number of iris blades.
- The sheet's 31°41′ at the short end is 0.7° wider than the model's field and 1.4° wider than the accessory guide's. The reason is unknown.
- The date of the calculation is unknown.

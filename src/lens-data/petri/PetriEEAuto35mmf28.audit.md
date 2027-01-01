# PETRI EE AUTO 35mm f/2.8 — Audit Log

## Source

Petri's optical data sheet for three wide-angle lenses, middle table, headed “F No 2.8, f = 35 mm”. The sheet is
undated. A former Petri engineer kept it, and the petri @ wiki archive publishes it ([sheet
index](https://w.atwiki.jp/petri/pages/308.html) · [this
sheet](https://img.atwiki.jp/petri/attach/308/1708/img215.jpg)). Its columns are radius, spacing, clear diameter
(有効径), glass diameter (φ) and glass name (材質).

## Transcription Check

All eleven radii, ten spacings, eleven clear diameters, six glass diameters and six glass names were read from the
sheet and agree with the file. The handwritten sum of the spacings under the table, 43.267, equals the sum of the
values read.

## First-Order Check

| Quantity                       | Factory sheet |      Model |
| ------------------------------ | ------------: | ---------: |
| Focal length                   |     36.018 mm | 36.0184 mm |
| Back focus                     |     37.375 mm | 37.3751 mm |
| Front focus                    |      4.179 mm |  4.1793 mm |
| First to last glass vertex     |     43.267 mm |  43.267 mm |
| Aperture                       |         f/2.8 |      f/2.8 |

The image gap at infinity is the printed 37.375 mm. The first and last glass vertices, the element shapes and the
spacings also agree with the lens section drawn above the table, with an RMS difference of 0.11 mm and a largest
difference of 0.20 mm.

The model reaches the 24 × 36 mm corner (21.63 mm) at 31.3°. Of the beam that the iris admits, 99% passes on the axis,
61% at 20° and 27% at the corner. Distortion at the corner is −1.3%.

## Values Not Printed in the Factory Sheet

- **Glass constants:** nd and νd are Ohara's catalog values for the printed names, rounded to five and one decimals.
  The printed focal length, back focus and front focus confirm the indices. They do not test the Abbe numbers.
- **Dispersion:** the curves are those of the Ohara rows named in the data file. SF5 and LF6 use the discontinued leaded
  PBM25 and PBL26, because flints of that time contained lead. In the model the g-line focus lies 0.052 mm ahead of the
  d-line focus. With the lead-free S-TIM25 and S-TIL26 it would lie 0.033 mm ahead.
- **Iris position:** 3.1 mm behind surface 4 and 2.04 mm ahead of surface 5, inferred from the section redrawn from
  this sheet on [Marco Kröger's site](https://zeissikonveb.de/start/objektive/sonstige_objektive/retrofokus.html),
  section 2.18. The iris radius at f/2.8 is 6.81 mm, from the f-number.
- **Bevels:** the curves of surfaces 2 and 4 end at bevels on the sheet's section. Their end radii, 14.05 and 7.85 mm,
  are measured on that section to about 0.15 mm.
- **Surface 6:** at the full glass radius of 7.875 mm the curves of surfaces 6 and 7 would overlap by 0.04 mm. The
  curve of surface 6 stops at 7.35 mm and a flat land continues to 7.875 mm. This lies outside the printed clear
  radius of 6.4 mm.
- **Cemented face:** surface 8 opens to the glass edge at 7.85 mm, because a glass-to-glass face cannot stop light.
  The sheet prints a clear diameter of 13.4 mm there.
- **Focus travel:** calculated for movement of the whole lens to 0.6 m from object to film. The rear gap runs through
  37.375, 38.2076, 39.0531 and 39.9056 mm. The largest focus error between these settings is 0.011 mm.
- **Element focal lengths:** calculated for each element in air.

## Product Identification

The sheet names only the aperture and focal length. Petri's accessory guide, p. 9, lists the 35 mm f/2.8 Electric Eye
lens with six elements, f/16, 2 ft, a 52 mm filter, Ø60 × 51 mm and 170 g, beside an automatic 35 mm f/2.8 of Ø58 × 70
mm and 230 g ([accessory guide](https://cameramanuals.org/lenses/petri_accessories.pdf)). The two 35 mm designs on the
sheet differ by 18.2 mm in length from front vertex to film, against 19 mm between the two barrels. The link is
strong. The FTE instruction book, p. 32, also lists a 35 mm f/2.8 EE lens ([FTE
book](https://www.cameramanuals.org/petri_pdf/petri_fte.pdf)).

## Corrections, 2026-12-25

- The f-number of the iris is the printed 2.8. The first version used 2.71, chosen to make the traced axial beam
  f/2.8, and scaled the marked stops by the same amount.
- The printed glass diameters were added. The first version ended every element at its clear diameter.
- Glass constants now follow Ohara's catalog. The indices are unchanged, and two Abbe numbers move by 0.1.
- Calculated focusing to 0.6 m was added. The first version stayed at infinity.
- The cemented face now opens to the glass edge.
- 2026-12-25 rim, glass and data review:
  - LF6 takes the dispersion of Ohara's leaded PBL26 instead of the lead-free S-TIL26. nd and νd are unchanged, and the
    g-line focus moves by 0.001 mm.
  - All printed clear and glass diameters were read again. No diameter changed.

## Remaining Questions

- The sheet's clear diameters at surfaces 3 to 9 pass an axial beam of about f/2.9. They match an entrance pupil of
  12.4 to 12.5 mm, which is f/2.8 for the nominal 35 mm.
- The sheet prints a glass diameter of 15.75 mm for L6 but draws it about 17.9 mm wide. The printed value is used.
- No source gives the factory's iris position or describes the focusing movement.

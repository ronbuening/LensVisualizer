# PETRI C.C. AUTO 28mm f/3.5 — Audit Log

## Source

Petri's optical data sheet for three wide-angle lenses, right table, headed “F No 3.5, f = 28 mm”. The sheet is
undated. A former Petri engineer kept it, and the petri @ wiki archive publishes it ([sheet
index](https://w.atwiki.jp/petri/pages/308.html) · [this
sheet](https://img.atwiki.jp/petri/attach/308/1708/img215.jpg)). Its columns are radius, spacing, clear diameter
(有効径), glass diameter (φ) and glass name (材質).

## Transcription Check

All fourteen radii, thirteen spacings, fourteen clear diameters, seven glass diameters and seven glass names were read
from the sheet and agree with the file. The last radius is clearly written −78.58.

## First-Order Check

| Quantity                       | Factory sheet |       Model |
| ------------------------------ | ------------: | ----------: |
| Focal length                   |       28.8 mm |  28.7908 mm |
| Back focus                     |    38.3396 mm |  38.3273 mm |
| Front focus                    |   −10.5098 mm | −10.5168 mm |
| First to last glass vertex     |   not printed |    53.38 mm |
| Aperture                       |         f/3.5 |       f/3.5 |

The printed table and the printed results do not quite agree, and `source.errata` records this as unresolved. The
differences of about 0.01 mm lie within the rounding of the printed radii and spacings, so they prove nothing alone. With
R14 = −78.68 mm, however, the table gives 28.8000, 38.3396 and −10.5098 mm. No other single-digit change comes as close. This is
the only evidence for the change. JP S44-23393 B, a sibling design, has a last radius of −2.664 at unit focal length,
about −76.7 mm at this scale, and supports neither value. The printed −78.58 mm is kept.

The image gap at infinity is the printed 38.3396 mm, 0.012 mm behind the calculated focus. The lens section drawn
above the table agrees with the spacings, with an RMS difference of 0.17 mm and a largest difference of 0.34 mm.

The model reaches the 24 × 36 mm corner (21.63 mm) at 36.7°. The full f/3.5 beam passes on the axis, 80% at 20°, 65%
at 31° and 22% at the corner. Distortion is about −1.0% near 26° and +1.0% at the corner.

## Values Not Printed in the Factory Sheet

- **Glass constants:** nd and νd are Ohara's catalog values for the printed names, rounded to five and one decimals.
  The patent prints the same indices to four decimals and the same Abbe numbers as whole numbers. The sheet's printed
  results do not test the Abbe numbers.
- **Dispersion:** the curves are those of the Ohara rows named in the data file. SF5 uses the discontinued leaded PBM25,
  because flints of that time contained lead. In the model the g-line focus lies 0.096 mm ahead of the d-line focus.
  With the lead-free S-TIM25 it would lie 0.081 mm ahead.
- **Iris position:** 27.79 mm behind surface 4 and 0.95 mm ahead of surface 5, from Figure 2 of JP S44-23393 B. The
  spacings of that figure agree with the factory sheet to 0.12 mm RMS. The iris radius at f/3.5 is 5.95 mm, from the
  f-number.
- **Bevel:** the curve of surface 4 ends at a bevel on the sheet's section. Its end radius, 14.2 mm, is measured on
  that section to about 0.15 mm.
- **Focus travel:** calculated for movement of the whole lens to 0.6 m from object to film. The rear gap runs through
  38.3396, 39.1322 and 39.9423 mm. The largest focus error between these settings is 0.015 mm.
- **Element focal lengths:** calculated for each element in air.

## Product Identification

The sheet names only the aperture and focal length. Petri's accessory guide, p. 9, lists an automatic 28 mm f/3.5 with
seven elements, f/16, 75°23′, 2 ft, a 52 mm filter, Ø58 × 51 mm and 230 g
([accessory guide](https://cameramanuals.org/lenses/petri_accessories.pdf)). It states that all the lenses have Petri
bayonet-type mounts. The link is strong. JP S44-23393 B (applicant ペトリカメラ株式会社, inventor 島田邦夫) describes the
same layout of seven single elements with nearly the same proportions. It is context and not the source of the
prescription. Its last thickness, printed 0.054, does not reproduce its stated focal length and back focus. A value of
about 0.125 does.

## Corrections, 2026-12-25

- The f-number of the iris is the printed 3.5. The first version used 3.47, chosen to make the traced axial beam
  f/3.5, and scaled the marked stops by the same amount.
- The iris moved from 1.29 to 0.95 mm ahead of surface 5, the position drawn in the patent.
- The disagreement between the printed table and the printed results is now recorded as an unresolved erratum.
- The printed glass diameters were added. The first version ended every element at its clear diameter.
- Glass constants now follow Ohara's catalog. The indices are unchanged, and the Abbe numbers of three glasses move by
  0.1.
- Calculated focusing to 0.6 m was added. The first version stayed at infinity.
- 2026-12-25 rim, glass and data review:
  - The text now gives the distortion inside the field as well as at the corner, and the reason for the leaded SF5 curve.
  - All printed clear and glass diameters were read again. No diameter changed.

## Remaining Questions

- Whether R14 was meant to be −78.68 mm.
- Whether the Electric Eye version of the 28 mm f/3.5 uses the same optics.
- No source gives the factory's iris position or describes the focusing movement.

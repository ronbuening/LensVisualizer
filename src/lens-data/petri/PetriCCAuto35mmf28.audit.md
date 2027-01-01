# PETRI C.C. AUTO 35mm f/2.8 — Audit Log

## Source

Petri's optical data sheet for three wide-angle lenses, left table, headed “F No 2.8, f = 35 mm”. The sheet is
undated. A former Petri engineer kept it, and the petri @ wiki archive publishes it ([sheet
index](https://w.atwiki.jp/petri/pages/308.html) · [this
sheet](https://img.atwiki.jp/petri/attach/308/1708/img215.jpg)). Its columns are radius, spacing, clear diameter
(有効径), glass diameter (φ) and glass name (材質).

## Transcription Check

All eleven radii, ten spacings, eleven clear diameters, six glass diameters and six glass names were read from the
sheet and agree with the file. The last digit of the first radius, 73.746, is cramped against the table border. It has
the closed loop of a 6. A 5 would change the focal length by less than 0.0001 mm.

## First-Order Check

| Quantity                       | Factory sheet |       Model |
| ------------------------------ | ------------: | ----------: |
| Focal length                   |    35.8632 mm |  35.8600 mm |
| Back focus                     |    38.1484 mm |  38.1427 mm |
| Front focus                    |    −7.3318 mm |  −7.3318 mm |
| First to last glass vertex     |   not printed |  60.6985 mm |
| Aperture                       |         f/2.8 |       f/2.8 |

The differences lie within the largest effect that rounding of the printed values can have, 0.006 mm in focal length
and 0.017 mm in back focus. No change of a single digit closes them. A pencilled total under the spacings reads
60.7065, 0.008 mm more than the printed spacings add up to, and no single spacing raised by that amount closes them
either. The printed values are kept. The image gap at infinity is the printed 38.1484 mm, 0.006 mm behind the
calculated focus.

The lens section drawn above the table agrees with the spacings, with an RMS difference of 0.22 mm and a largest
difference of 0.41 mm.

The model reaches the 24 × 36 mm corner (21.63 mm) at 31.5°. The iris admits a beam that passes in full on the axis,
63% at 20° and 9% at the corner. Distortion at the corner is −1.4%.
The iris radius follows from the paraxial f/2.8, and the traced beam on the axis is about f/2.88. The printed diameters
would pass about f/2.83.

## Values Not Printed in the Factory Sheet

- **Glass constants:** nd and νd are Ohara's catalog values for the printed names, rounded to five and one decimals.
  The printed focal length, back focus and front focus support the indices. They do not test the Abbe numbers.
- **Dispersion:** the curves are those of the catalog rows named in the data file. F5 and SF2 use the leaded F5 of Schott
  and the discontinued leaded PBM22 of Ohara, because flints of that time contained lead. BaF10 uses Hoya's
  discontinued BAF10. In the model the g-line focus lies 0.154 mm ahead of the d-line focus. With Ohara's later S-TIM5,
  S-TIM22 and S-BAH10 it would lie 0.135 mm ahead.
- **Iris position:** 2.13 mm behind surface 6 and 2.03 mm ahead of surface 7, inferred from the section redrawn from
  this sheet on [Marco Kröger's site](https://zeissikonveb.de/start/objektive/sonstige_objektive/retrofokus.html),
  section 2.18. The iris radius at f/2.8 is 7.13 mm, from the f-number.
- **Bevels:** the curves of surfaces 2 and 6 end at bevels on the sheet's section. Their end radii, 17.5 and 8.1 mm,
  are measured on that section to about 0.15 mm.
- **Cemented face:** surface 10 opens to the glass edge at 8.475 mm, because a glass-to-glass face cannot stop light.
  The sheet prints a clear diameter of 14.4 mm there.
- **Focus travel:** calculated for movement of the whole lens to 0.6 m from object to film. The rear gap runs through
  38.1484, 38.9821, 39.829 and 40.6901 mm. The largest focus error between these settings is 0.012 mm.
- **Element focal lengths:** calculated for each element in air.

## Product Identification

The sheet names only the aperture and focal length. Petri's accessory guide, p. 9, lists the automatic 35 mm f/2.8
with six elements, f/22, 2 ft, a 52 mm filter, Ø58 × 70 mm and 230 g, beside an Electric Eye 35 mm f/2.8 of Ø60 × 51
mm and 170 g ([accessory guide](https://cameramanuals.org/lenses/petri_accessories.pdf)). The two 35 mm designs on the
sheet differ by 18.2 mm in length from front vertex to film, against 19 mm between the two barrels. The link is strong
for the 70 mm long automatic lens. It does not extend to later 35 mm lenses with the C.C. name. The guide states that
all the lenses have Petri bayonet-type mounts, and the [Science Museum
Group](https://collection.sciencemuseumgroup.org.uk/objects/co8208136/petri-cc-auto-lens-f35mm-f2-8) describes the
mount of its example as a breech-lock bayonet.

## Corrections, 2026-12-25

- The f-number of the iris is the printed 2.8. The first version used 2.72, chosen to make the traced axial beam
  f/2.8, and scaled the marked stops by the same amount.
- The printed glass diameters were added. The first version ended every element at its clear diameter.
- Glass constants now follow Ohara's catalog. The indices are unchanged, and three Abbe numbers move by 0.1 to 0.2.
- Calculated focusing to 0.6 m was added. The first version stayed at infinity.
- The cemented face now opens to the glass edge.
- 2026-12-25 rim, glass and data review:
  - F5 takes the dispersion of Schott's leaded F5 instead of Ohara's lead-free S-TIM5, and BaF10 that of Hoya's
    discontinued BAF10 instead of Ohara's S-BAH10. nd and νd are unchanged, and the g-line focus moves by 0.010 mm.
  - All printed clear and glass diameters were read again. No diameter changed.

## Remaining Questions

- The spacing behind the pencilled total of 60.7065 is unknown.
- No source gives the factory's iris position or describes the focusing movement.

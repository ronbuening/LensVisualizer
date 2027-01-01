# PETRI C.C. 1000mm f/8 — Audit Log

## Source

Petri's optical data sheet headed "F No 8, f = 1000 mm", right-hand table. It is an undated sheet kept by a former Petri
engineer and published on the petri @ wiki archive ([page](https://w.atwiki.jp/petri/pages/308.html),
[sheet](https://img.atwiki.jp/petri/attach/308/1709/img214.jpg)). The left-hand table is the 500 mm f/5.6. The columns are
R, d, 有効径 (clear diameter), φ (glass diameter) and 材質 (glass), followed by the focal length f, the back focus fB and
the front focus fF.

## Transcription Check

Four radii, five spacings, six clear diameters, three glass diameters, three glass names and three focal distances agree with
the sheet. The fourth spacing reads 65.05 mm. The third is written 18 37, without its point, where the first and fifth read 18.37.

R4 and R5 read 10858 and 13541 on the sheet, without a decimal point. The file uses 1085.8 and 1354.1 mm and records both as
corrected errata. Two kinds of evidence support this:

- **The sheet's own focal distances.** The restored values reproduce all three to the last digit. As printed, the focal length
  would be 905.810 mm, the back focus 773.299 mm and the front focus 842.718 mm. Restoring only R4 gives a focal length of
  1429.6 mm, and restoring only R5 gives 716.9 mm.
- **The other lens on the sheet.** The 500 mm f/5.6 has the same form, with R4 = 549.28 and R5 = 689.49 mm.

The drawn curves agree. Their depths at the glass edge measure about 1.4 mm at R4 and 1.2 mm at R5. The restored radii give
1.47 and 1.22 mm, and the radii without decimal points would give 0.15 and 0.12 mm.

The section on the sheet fits the table with a residual of 0.38 mm RMS and 0.63 mm at worst over the six vertices. Its
axial and radial scales agree within 2%. The three elements are drawn about 130, 113 and 117 mm high, against the printed
127.5, 112.9 and 114.8 mm. The printed diameters are used. No chamfer, flat or step is drawn.

## First-Order Check

| Quantity                             | Factory sheet |      Model |
| ------------------------------------ | ------------: | ---------: |
| Focal length                         |    999.982 mm | 999.982 mm |
| Back focus                           |    883.751 mm | 883.751 mm |
| Front focus                          |    917.053 mm | 917.053 mm |
| F-number                             |             8 |          8 |
| Field across the 24 × 36 mm diagonal |   not printed |      2°29′ |

The surfaces clear one another and every element keeps positive edge thickness. The printed 125.0 mm front opening passes the
full f/8 beam. The corner ray at 21.65 mm image height passes.

## Values Not Printed in the Factory Sheet

- **Glass values:** nd 1.51633 / νd 64.1 for BK7, from Ohara's catalog (S-BSL7), and nd 1.60342 / νd 38.0 for F5, from
  Schott's (F5). Schott's 1.5168 for BK7 misses the printed focal length by 2.27 mm.
- **Dispersion of F5:** Schott's F5 is a leaded flint, as F5 was when the lens was made. Ohara's lead-free S-TIM5 has the
  same nd and νd but a partial dispersion PgF of 0.5835 against 0.5795. The change leaves the C and F foci within 0.01 mm
  and moves the g focus from 0.73 to 0.57 mm behind the d focus. The sheet prints no color curves to test it.
- **Iris:** 300 mm in front of the film, an assumption. The photograph of the lens shows the aperture ring roughly 160 mm in
  front of the film, where an iris would cover only about 12 mm of image height. At least about 263 mm is needed to cover the
  frame. The corner transmission at f/8 is 48% here and 95% with the iris directly behind the third element. The real
  iris may open wider than the beam. The iris radius at f/8 is 18.75 mm.
- **Focus:** the travel is calculated for a whole-lens movement, which is read from the position of the distance ring on the
  barrel. It is 35.15 mm to 30.48 m from subject to film (100 ft), with a magnification of 1:28.4. Seven positions, infinity
  included, keep the image within 0.017 mm of the film.
- **Drawn outline:** the elements extend to half the printed glass diameter, 63.75, 56.45 and 57.4 mm, because the sheet draws
  the curves out to straight edges. Light passes only within half the printed clear diameters.
- **Element focal lengths** are calculated with each element in air.

## Product Identification

The sheet names no product. Petri's accessory guide, p. 9, lists a 1000 mm f/8 with a manual diaphragm, stops down to f/32, a
2°28′ field, a 100 ft minimum distance, three elements, a 44 mm filter, a size of 139 × 1048 mm and a weight of 8000 g
([accessory guide](https://cameramanuals.org/lenses/petri_accessories.pdf)). The Petri FT instruction book, p. 31, gives the
same optical data ([instruction book](https://www.pacificrimcamera.com/rl/03017/03017.pdf)). The link is strong.

The Petri FT EE instruction book calls the diaphragm "preset"
([instruction book](https://butkus.org/chinon/petri/petri_ftee/petri_ft_ee.pdf)), against "manual" in the two tables above.

The accessory guide states that all its lenses have the Petri bayonet-type mount. The 44 mm filter must sit behind the
glass, since the front element is 127.5 mm across. It is not modeled.

## Corrections, 2026-12-25

- The iris stands 300 mm in front of the film. The first version of the file placed it 1 mm behind the third element, which
  does not agree with the aperture ring far back on the barrel.
- The focus travel to 30.48 m is included. The first version held the lens at infinity.
- The restored decimal points of R4 and R5 are recorded as corrected errata. The first version used the same values without
  saying so in the file.
- The elements are drawn to the printed glass diameters, with the printed clear diameters as the light limit. The first
  version drew them only to the clear diameters.
- The glass values are assigned to catalog glasses. The indices are unchanged.
- 2026-12-25 rim, glass and data review:
  - F5 takes the dispersion of Schott's leaded F5 instead of Ohara's lead-free S-TIM5. nd and νd are unchanged.
  - The changing gap is named "Stop to image". It was named "BF", although the back focus is 883.751 mm.
  - A 125 mm opening quoted from a forum page was removed, because the page could not be opened to check it.
  - All printed clear and glass diameters were read again. No diameter changed.

## Remaining Questions

- The position and the full opening of the iris are not documented. The place of the aperture ring and the coverage of the
  frame do not agree for an iris directly under the ring.
- The thickness and position of the rear filter are not documented.
- The number of iris blades is not given in the Petri documents cited here.

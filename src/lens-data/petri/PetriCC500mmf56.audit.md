# PETRI C.C. 500mm f/5.6 — Audit Log

## Source

Petri's optical data sheet headed "F No 5.6, f = 500 mm", left-hand table. It is an undated sheet kept by a former Petri
engineer and published on the petri @ wiki archive ([page](https://w.atwiki.jp/petri/pages/308.html),
[sheet](https://img.atwiki.jp/petri/attach/308/1709/img214.jpg)). The right-hand table is the 1000 mm f/8. The columns are
R, d, 有効径 (clear diameter), φ (glass diameter) and 材質 (glass), followed by the focal length f, the back focus fB and
the front focus fF.

## Transcription Check

All six radii, five spacings, six clear diameters, three glass diameters, three glass names and three focal distances agree
with the sheet. The clear diameter of the first surface is faint and reads 88.4 mm.

The section on the sheet fits the table with a residual of 0.34 mm RMS and 0.54 mm at worst over the six vertices. Its
axial and radial scales agree within 0.4%. The three elements are drawn about 89, 83 and 85 mm high, against the printed
91.7, 81.6 and 82.4 mm. The printed diameters are used. No chamfer, flat or step is drawn. Two small red dots beside the
first element, one in front of it and one inside its outline, mark no spacing and are not used.

## First-Order Check

| Quantity                             | Factory sheet |      Model |
| ------------------------------------ | ------------: | ---------: |
| Focal length                         |     500.00 mm | 500.002 mm |
| Back focus                           |     440.78 mm | 440.780 mm |
| Front focus                          |     458.13 mm | 458.109 mm |
| F-number                             |           5.6 |        5.6 |
| Field across the 24 × 36 mm diagonal |   not printed |      4°57′ |

The 0.021 mm difference in the front focus is rounding: small changes of R2, R3 and two air spaces, all within their
printed precision, bring the three distances within 0.007 mm.

The surfaces clear one another and every element keeps positive edge thickness. The corner ray at 21.65 mm image height
passes. The printed clear diameters limit the axial beam to f/5.66, so 98.0% of the f/5.6 beam gets through. They are kept.

## Values Not Printed in the Factory Sheet

- **Glass values:** nd 1.51633 / νd 64.1 for BK7, from Ohara's catalog (S-BSL7), and nd 1.60342 / νd 38.0 for F5, from
  Schott's (F5). Schott's 1.5168 for BK7 misses the printed focal length by 1.12 mm.
- **Dispersion of F5:** Schott's F5 is a leaded flint, as F5 was when the lens was made. Ohara's lead-free S-TIM5 has the
  same nd and νd but a partial dispersion PgF of 0.5835 against 0.5795. The change leaves the C and F foci within 0.005 mm
  and moves the g focus from 0.23 to 0.15 mm behind the d focus. The sheet prints no color curves to test it.
- **Iris:** 180 mm in front of the film, an assumption. The photograph of the lens shows the aperture rings roughly 150 mm
  in front of the film. The iris must stand at least about 169 mm in front of it for the corner of the frame to be covered.
  The corner transmission at f/5.6 is 44% here and 92% with the iris directly behind the third element. The real iris may
  open wider than the beam. The iris radius at f/5.6 is 16.07 mm.
- **Focus:** the travel is calculated for a whole-lens movement, which is read from the position of the distance ring on the
  barrel. It is 37.98 mm to 7.62 m from subject to film (25 ft), with a magnification of 1:13.2. Ten positions, infinity
  included, keep the image within 0.018 mm of the film.
- **Drawn outline:** the elements extend to half the printed glass diameter, 45.85, 40.8 and 41.2 mm, because the sheet draws
  the curves out to straight edges. Light passes only within half the printed clear diameters.
- **Element focal lengths** are calculated with each element in air.

## Product Identification

The sheet names no product. The Petri FT instruction book, p. 31, lists a 500 mm f/5.6 with a preset diaphragm, stops down
to f/32, a 4°57′ field, a 25 ft minimum distance, three elements and a 44 mm filter
([instruction book](https://www.pacificrimcamera.com/rl/03017/03017.pdf)). The 1971 price list offers a 500 mm f/5.6
"Pre-Set" lens ([price list](https://www.pacificrimcamera.com/rl/02972/02972.pdf)), and the Petri FT EE instruction book
also names it ([instruction book](https://butkus.org/chinon/petri/petri_ftee/petri_ft_ee.pdf)). Petri's accessory guide
does not list it ([accessory guide](https://cameramanuals.org/lenses/petri_accessories.pdf), p. 9). The link is strong for
the lens type and its data. Whether the sheet is the production version is not established.

The 44 mm filter must sit behind the glass, since the front element is 91.7 mm across. It is not modeled.

## Corrections, 2026-12-25

- The iris stands 180 mm in front of the film. The first version of the file placed it 1 mm behind the third element, which
  does not agree with the aperture rings far back on the barrel.
- The focus travel to 7.62 m is included. The first version held the lens at infinity.
- The design f-number is the printed 5.6. The first version gave 5.656, the limit set by the front opening.
- The elements are drawn to the printed glass diameters, with the printed clear diameters as the light limit. The first
  version drew them only to the clear diameters.
- The glass values are assigned to catalog glasses. The indices are unchanged.
- 2026-12-25 rim, glass and data review:
  - F5 takes the dispersion of Schott's leaded F5 instead of Ohara's lead-free S-TIM5. nd and νd are unchanged.
  - The changing gap is named "Stop to image". It was named "BF", although the back focus is 440.78 mm.
  - All printed clear and glass diameters were read again. No diameter changed.

## Remaining Questions

- The position and the full opening of the iris are not documented.
- The thickness and position of the rear filter are not documented.
- The number of iris blades and the weight are not given in the Petri documents cited here.
- The sheet is undated, so a change between it and the production lens cannot be excluded.

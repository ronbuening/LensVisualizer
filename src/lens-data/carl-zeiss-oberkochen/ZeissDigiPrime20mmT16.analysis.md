# CARL ZEISS DIGIPRIME 20mm T1.6

## Patent Reference and Design Identification

**Patent:** US 2003/0189767 A1, _Objective and Family of Objectives_\
**Application Number:** 10/406,210\
**Filed:** 4 April 2003\
**Published:** 9 October 2003\
**Priority:** DE 102 15 434.1, 8 April 2002\
**Inventors:** Bertram Achtner, Jürgen Noffke, Dietmar Gängler, Elke Schmidt, Bo Möller\
**Assignee:** Carl-Zeiss-Stiftung\
**Example details:** Table 2, Fig. 5 and ¶0051–¶0052; group focal lengths in Table 7

The patent describes a series of six lenses with focal lengths of 5.20, 7.05, 10.01, 13.98, 20.10 and 39.84 mm for high-definition cameras that split the image into color channels with a prism. Zeiss's first six DigiPrimes had focal lengths of 5, 7, 10, 14, 20 and 40 mm. [A report of 27 August 2002](https://www.tvtechnology.com/news/band-pro-presents-digiprime-lenses) announced their first delivery for the IBC2002 show, less than five months after the German priority filing. Example 2 is the only 20 mm design in the patent. The front page names no assignee; the assignment to Carl-Zeiss-Stiftung was recorded on 9 June 2003, before publication.

Zeiss's own data (element and group counts, field angles, apertures) agree with the example for each of the six lenses. No Zeiss document names the patent, and only the 40 mm has a Zeiss section drawing to compare. For the 20 mm the link therefore rests on the specifications:

| Quantity                       | Zeiss, 20 mm DigiPrime | Example 2                  |
| ------------------------------ | ---------------------- | -------------------------- |
| Elements / groups              | 15 / 11                | 15 / 11                    |
| Focal length                   | 20 mm                  | 20.10 mm                   |
| Relative aperture              | Distagon 1.5           | not printed; Fig. 5: f/1.5 |
| Diagonal field, 2/3-inch frame | 30.8°                  | 30.7° traced               |
| Horizontal / vertical, 16:9    | 27.0° / 15.4°          | 26.9° / 15.3° traced       |
| Horizontal / vertical, 4:3     | 24.8° / 18.8°          | 24.8° / 18.7° traced       |
| Close focus                    | 0.5 m                  | 0.5 m, object to image     |

The counts, angles and close focus come from [Zeiss's DigiPrime and DigiZoom data sheet of September 2010](https://imagecraftproductions.com/wp-content/uploads/Carl_Zeiss_DigiPrime_and_DigiZoom.pdf), which also gives a length of 164 mm, a front diameter of 95 mm and a weight of 1350 g. An earlier DigiPrime data table lists the 20 mm as a "Distagon 1.5", and a photograph beside it shows "Distagon 1.5/20" on the front ring. Of the lenses in either table, only the 20 mm has 15 elements in 11 groups.

T1.6 in the product name is a transmission rating, which allows for light lost in the glass; the diagram and every calculation here use the geometric aperture, f/1.5.

## Optical Architecture

The lens is a retrofocus design (¶0030), the type Zeiss calls Distagon. All surfaces are spherical. The patent names three groups:

- **Front group, elements 1 to 5** (numeral 19 in the figures). Negative, f = −32.42 mm. It stays fixed.
- **Focus group, elements 6 to 9** (numeral 21). Positive, f = 70.71 mm. It moves along the axis.
- **Rear group, elements 10 to 15** (numeral 23). Positive, f = 37.61 mm. It stays fixed behind the iris and holds two cemented doublets followed by two single positive lenses.

A simple 20 mm lens forms its image about 20 mm behind itself. This one must leave room for the camera's prism, so its last face stands 57.4 mm from the image, or 40.4 mm when the glass is counted as air. The negative front group makes that possible by spreading the beam: at f/1.5 the edge of the axial beam enters 6.7 mm from the axis, stands at 12.5 mm at the iris and reaches 15.3 mm in the rear group before it converges.

The iris stands 109.70 mm from the image, the same distance as in the patent's 40 mm example. The patent describes one iris position for the whole series and rear groups of similar form, which saves tooling (¶0031, ¶0048). The rear group also places the exit pupil about 4.6 m from the image, so that the principal rays arrive almost square to the prism and the sensors across the whole picture. The patent asks for this telecentric path (¶0046); a likely reason is that the color-separating layers of a prism are sensitive to the angle of the light.

### Camera Prism

Two flat glass blocks, 33 mm and 13.2 mm thick and in contact, stand behind the last lens in Table 2. They belong to the camera, not to the lens: a three-sensor camera splits the light with a prism, and every ray crosses that much glass on its way to a sensor. The model traces the light through both blocks but does not draw them. The real prism folds the red and blue paths sideways; the straight block replaces those folded paths with one of the same length. The dimensions agree with the interface that [EBU Tech 3294](https://tech.ebu.ch/docs/tech/tech3294.pdf) (July 2002) records for 2/3-inch HDTV cameras: 33 mm of BaF52 prism glass and 13.2 mm of BK7 for filters and other elements.

The blocks matter to the correction. In a converging f/1.5 beam a flat 46.2 mm glass path moves the edge-of-aperture focus almost 1 mm behind the central focus (third-order calculation). The fifteen lens elements carry nearly the same amount of spherical aberration with the opposite sign, so at wide apertures the lens is only sharp with the camera's glass in place.

## Element-by-Element Analysis

Element numbers count from the front, as the patent counts them. Focal lengths are for each element by itself in air, and glass names are catalog matches.

### L1 — Biconvex Positive

nd = 1.69104, νd = 54.71. Glass: N-LAK9 (Schott). f = +160.24 mm.

The largest element, with a drawn diameter of 57 mm. It has little power, but off-axis rays cross it far from the axis, where it offsets most of the barrel distortion of the negative lenses behind it.

### L2 — Negative Meniscus

nd = 1.54817, νd = 45.85. Glass: S-TIL1 (Ohara). f = −83.31 mm.

L2 begins the retrofocus action. Its steep rear face, R = 25.667 mm, turns the axial beam from converging to diverging.

### L3 and L4 — Cemented Doublet C1

- **L3, Negative Meniscus.** nd = 1.48751, νd = 70.40. Glass: N-FK5 (Schott). f = −56.40 mm.
- **L4, Positive Meniscus.** nd = 1.80527, νd = 25.36. Glass: N-SF6 (Schott). f = +52.98 mm.

The powers nearly cancel, leaving f = −604.7 mm for the pair. Its work is color: the dense flint L4 is positive in a mostly negative group, and its lateral color runs against that of L2, L3 and L5.

### L5 — Negative Meniscus

nd = 1.80527, νd = 25.43. Glass: SF6 (Schott). f = −40.25 mm.

The strongest negative element of the front group. It is concave toward the subject and sends a clearly diverging beam across the air space where focusing takes place.

### L6 — Positive Meniscus

nd = 1.48751, νd = 70.40. Glass: N-FK5 (Schott). f = +210.40 mm.

A thick, weak positive lens at the front of the focus group. It slows the divergence of the beam and adds very little color.

### L7 and L8 — Cemented Doublet C2

- **L7, Biconvex Positive.** nd = 1.71304, νd = 53.83. Glass: N-LAK8 (Schott). f = +45.48 mm.
- **L8, Biconcave Negative.** nd = 1.67277, νd = 32.25. Glass: N-SF5 (Schott). f = −29.30 mm.

L8 is the strongest negative element of the whole lens, and the doublet as a pair is negative, f = −98.8 mm, inside a positive group.

### L9 — Biconvex Positive

nd = 1.78481, νd = 25.76. Glass: SF11 (Schott). f = +51.28 mm.

L9 brings the diverging beam almost to parallel before the iris. The rear face of L8 and the front face of L9 carry the two largest spherical-aberration contributions in the lens. They are of opposite sign and largely cancel across the 6.63 mm air space between them.

### L10 and L11 — Cemented Doublet C3

- **L10, Biconcave Negative.** nd = 1.69104, νd = 54.71. Glass: N-LAK9 (Schott). f = −56.94 mm.
- **L11, Biconvex Positive.** nd = 1.49702, νd = 81.54. Glass: S-FPL51 (Ohara). f = +59.12 mm.

The first of the patent's two composite lenses behind the iris. The pair has almost no net power, f = +1167 mm.

### L12 and L13 — Cemented Doublet C4

- **L12, Negative Meniscus.** nd = 1.74956, νd = 34.95. Glass: LAFN7 (Schott). f = −73.38 mm.
- **L13, Biconvex Positive.** nd = 1.49702, νd = 81.54. Glass: S-FPL51 (Ohara). f = +67.65 mm.

Also weak as a pair, f = +683 mm. The difference of almost 47 in Abbe number between its glasses makes it the main color corrector of the rear group, working against the two positive lenses that follow.

### L14 — Biconvex Positive

nd = 1.49702, νd = 81.54. Glass: S-FPL51 (Ohara). f = +83.23 mm.

### L15 — Positive Meniscus

nd = 1.51682, νd = 64.17. Glass: N-BK7 (Schott). f = +97.01 mm.

L14 and L15 are the two single positive lenses that the patent puts at the image end of every example (¶0009, ¶0031). Between them they supply most of the convergence toward the image, and their low-dispersion glasses keep the color of that power small.

## Glass Identification

| Glass match     | nd      | νd    | Elements      | Role                                      |
| --------------- | ------- | ----- | ------------- | ----------------------------------------- |
| S-FPL51 (Ohara) | 1.49702 | 81.54 | L11, L13, L14 | Positive elements of the rear group       |
| N-FK5 (Schott)  | 1.48751 | 70.40 | L3, L6        | Low-dispersion elements ahead of the iris |
| N-LAK9 (Schott) | 1.69104 | 54.71 | L1, L10       | Front element; negative half of C3        |
| N-LAK8 (Schott) | 1.71304 | 53.83 | L7            | Positive half of C2                       |
| N-BK7 (Schott)  | 1.51682 | 64.17 | L15, camera   | Last element; second block of the prism   |
| S-TIL1 (Ohara)  | 1.54817 | 45.85 | L2            | First negative element                    |
| BAF52 (Schott)  | 1.60863 | 46.44 | Camera        | First block of the prism                  |
| LAFN7 (Schott)  | 1.74956 | 34.95 | L12           | Negative half of C4                       |
| N-SF5 (Schott)  | 1.67277 | 32.25 | L8            | Negative half of C2                       |
| SF11 (Schott)   | 1.78481 | 25.76 | L9            | Rear of the focus group                   |
| SF6 (Schott)    | 1.80527 | 25.43 | L5            | Rear of the front group                   |
| N-SF6 (Schott)  | 1.80527 | 25.36 | L4            | Positive half of C1                       |

The patent prints indices and Abbe numbers but no glass names. Each printed index equals that of the glass named here at 587.0 nm, instead of the d line at 587.6 nm, to about 0.000005, and so lies 0.00002 to 0.00009 above the catalog nd. The Abbe numbers agree with the catalogs within 0.01. The one exception is L2: no available catalog curve has its Abbe number of 45.85, and S-TIL1, 0.07 lower, stands for it. The names identify matching catalog glasses, not proven suppliers. The first prism block, 1.60863 / 46.44, matches Schott's BAF52 in the same way, and EBU Tech 3294 names that glass for the prism.

The patent identifies one glass by type: index 1.49702 is "fluor crown which has an abnormal dispersion" (¶0065). Three of the four positive elements behind the iris use it: L11, L13 and L14, where the axial beam is widest.

## Focus Mechanism

The lens focuses internally. Elements 6 to 9 move toward the image as one unit; the front group, iris, rear group and overall length do not change. The patent names this group (surfaces 11 to 17) and a near limit of 0.5 m from object to image, which is also Zeiss's close focus, but it prints the infinity spacings only. The near positions below are calculated from the printed prescription so that each distance focuses on the printed image plane.

| Object to image    | Air behind L5 (mm) | Air behind L9 (mm) | Group travel (mm) | Magnification |
| ------------------ | -----------------: | -----------------: | ----------------: | ------------: |
| Infinity, printed  |              4.002 |             18.588 |                 — |             — |
| 1.28 m, calculated |              4.990 |             17.600 |              0.99 |        0.018× |
| 0.69 m, calculated |              5.995 |             16.595 |              1.99 |        0.036× |
| 0.50 m, calculated |              7.041 |             15.549 |              3.04 |        0.056× |

The focal length falls from 20.10 to 19.57 mm over this travel, so the picture widens slightly as the lens focuses closer.

## Conditional Expressions

The patent has no numbered inequalities. Its claims and description set the following numerical limits, compared here with values calculated for Example 2:

| Patent statement                                                             | Example 2         | Met               |
| ---------------------------------------------------------------------------- | ----------------- | ----------------- |
| Focal length of the lens group with the iris, 25 to 40 mm (claims 2, 10, 18) | 37.61 mm, printed | Yes               |
| TV distortion below 1 % (claims 4, 12, 20)                                   | below 0.01 %      | Yes               |
| Exit pupil more than 500 mm from the image (claims 5, 13, 21)                | about 4600 mm     | Yes               |
| Focal length within the 5 to 50 mm of the series (claims 6, 14, 22)          | 20.10 mm, printed | Yes               |
| A composite lens with abnormal-dispersion glass (claims 3, 11, 19)           | L11 and L13       | Yes               |
| Image-angle change with focus below 2 %, infinity to 0.5 m (¶0045)           | 2.7 %             | No, as calculated |

The TV distortion uses the patent's own formula for both the 4:3 and the 16:9 frame; ordinary distortion at the corner is −0.3 %. The last line depends on the calculated focus travel, since the patent prints no near spacings from which to check its figure.

## Values Not Printed in the Patent

- **Aperture.** The patent prints no f-number. f/1.5 follows from Zeiss's designation of the lens and from the axial rays drawn in Fig. 5. The iris radius for it is 12.55 mm. Because the iris passes a slightly narrower beam than simple theory gives, a traced edge ray corresponds to f/1.54.
- **Clear radii.** They are measured on Fig. 5, to about 0.25 mm, except that surface 19 is set 0.15 mm above the highest reading so that the f/1.5 axial beam passes. With them, about 77 % of the full aperture reaches the picture corner at f/1.5.
- **Image plane.** The printed position is kept. The calculated focus lies 0.012 mm behind it.

## Production Lens

The aperture ring of the 20 mm runs to [T16](https://www.cinelenswiki.com/lens:zeissdigiprime_20mm_t1.6), and the scale drawn in the patent's Fig. 2 for a lens of the series ends at the same mark. [ProVideo Coalition's review of the series](https://www.provideocoalition.com/zeiss-digiprime-lenses-are-these-lenses-right-for-you/) lists a nine-blade iris; the patent plans the same iris mechanism for every lens of the series, with only its largest and smallest opening adapted (¶0048). The lens has the B4 mount of 2/3-inch cameras.

## Sources

- Bertram Achtner and others, _Objective and Family of Objectives_, [US 2003/0189767 A1](https://patents.google.com/patent/US20030189767A1/en): Tables 2 and 7, Fig. 5, ¶0030–¶0052 and ¶0064–¶0065. The page also records the assignment to Carl-Zeiss-Stiftung. The application was granted as [US 7,016,120 B2](https://patents.google.com/patent/US7016120B2/en) on 21 March 2006.
- Carl Zeiss AG, _DigiPrime & DigiZoom Lenses_, data sheet, September 2010. [Copy at Imagecraft Productions](https://imagecraftproductions.com/wp-content/uploads/Carl_Zeiss_DigiPrime_and_DigiZoom.pdf)
- DigiPrime data table naming the lens types and geometric apertures, with product photographs, reproduced in Clément Melot, _L'optique_, 2005–2006, p. 50. [Copy](https://julie-allain.com/wp-content/uploads/2016/09/expose_optique.pdf)
- TV Technology, [report on the presentation of the first six DigiPrimes](https://www.tvtechnology.com/news/band-pro-presents-digiprime-lenses), 27 August 2002.
- European Broadcasting Union, [_Offsets in back focal distances for television cameras with CCD sensors_, Tech 3294](https://tech.ebu.ch/docs/tech/tech3294.pdf), July 2002, section 2.2.
- Cine Lens Wiki, [entry for the 20 mm DigiPrime](https://www.cinelenswiki.com/lens:zeissdigiprime_20mm_t1.6).
- ProVideo Coalition, [review of the DigiPrime series](https://www.provideocoalition.com/zeiss-digiprime-lenses-are-these-lenses-right-for-you/).

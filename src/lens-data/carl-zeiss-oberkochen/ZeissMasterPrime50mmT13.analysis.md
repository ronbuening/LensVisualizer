# CARL ZEISS MASTER PRIME 50mm T1.3

## Patent Reference and Design Identification

**Patent:** [US 2007/0236805 A1](https://patents.google.com/patent/US20070236805A1/en)\
**Application Number:** 11/714,524\
**Filed:** March 6, 2007 (priority September 7, 2004; international filing PCT/EP2005/009484, September 3, 2005)\
**Published:** October 11, 2007\
**Inventors:** Jürgen Klein, Jürgen Noffke, Dietmar Gängler\
**Assignee:** Carl Zeiss AG\
**Title:** Objective Lens\
**Example details:** Example 1: Fig. 1A (section), Fig. 1B and ¶0032 (table), ¶0057 (focus values), claims 4 and 5

The front page names no assignee. The inventors assigned the application to Carl Zeiss AG in June 2007, before it was
published [1].

The patent describes lenses whose angle of view stays nearly constant while they focus. Its four examples have focal
lengths of 49.99, 65.00, 74.98 and 99.80 mm. Example 1 has twelve elements in eleven air-spaced groups, one cemented pair
and one aspherical surface. The data file uses it at the printed scale, with one misprinted index corrected.

ARRI sells this lens as the ARRI/ZEISS Master Prime 50/T1.3; Zeiss developed it with ARRI and builds it [2]. No Zeiss
section drawing of the 50 mm was found, so the link rests on numbers, and those are strong:

1. **Entrance pupil.** Example 1 places it 136.2 mm in front of the image. ARRI's data page gives 136.1 mm [3].
2. **Field.** At ARRI's three diagonal field angles, 30.81°, 33.88° and 35.13°, the traced image diameters are 27.21, 30.00
   and 31.14 mm. ARRI prints 27.20, 30.00 and 31.14 mm [3].
3. **Close focus.** The patent's closest state has a magnification of 0.142, which this prescription reaches at 0.50 m. ARRI
   gives 0.50 m and 1:7.0 [3]. The 50 mm curve in Zeiss's own paper also ends near a magnification of 0.142 [4].
4. **Focusing.** Zeiss writes that the Master Primes from 40 mm up focus with two moving lens groups to suppress
   breathing [4]. That is the subject of the patent.
5. **Designer.** The 2012 Scientific and Engineering Award for the Master Primes credits Jürgen Noffke, the second
   inventor, with the optical design [5].

Three points stay open. No maker source gives an element count, so the 12/11 count is the patent's. Zeiss's paper describes
the front moving group as negative. That fits its 100 mm example, but the moving pair here is positive. The same paper plots a
pupil magnification of about 2.3 for the 50 mm lens, where Example 1 gives 2.1.

The [Master Prime 100mm T1.3](/lens/arri-zeiss-master-prime-100mm-t13) comes from Example 4 of the same patent.

## Optical Architecture

The patent divides the lens into four groups:

| Group | Surfaces | Elements            | Focal length | Motion in focusing                      |
| ----- | -------- | ------------------- | ------------ | --------------------------------------- |
| I     | 2–7      | L1, L2, L3          | −49.0 mm     | fixed                                   |
| II    | 8–11     | L4, L5              | +55.3 mm     | fixed                                   |
| III   | 12–14    | L6/L7, cemented     | +93.4 mm     | toward the subject                      |
| IV    | 15–25    | L8–L12 and the iris | +72.2 mm     | toward the subject, at a different rate |

Groups I and II form a reversed-telephoto front. The negative group spreads the axial beam from 41.7 mm in diameter at the
first surface to about 71 mm at L5, and the two large positives of group II turn it back. Behind them, groups III and IV
resemble a double-Gauss lens: a cemented positive pair and a negative meniscus ahead of the iris, a biconcave negative right
behind it, then three separate positives.

The elements behind the iris place the exit pupil 106 mm from the image, so chief rays reach the frame corner at about 7.4°. The
total length is 200.0 mm from the first surface to the image. ARRI's 153 mm barrel length and the 52 mm flange distance of the
PL mount add up to 205 mm [3, 6], which leaves room for the front ring.

Zeiss gives the geometric aperture of the whole series as f/1.2 [4]. The T1.3 in the name is a transmission rating, which
also counts the light lost in the glass and coatings; the model uses the geometric f/1.2.

## Element-by-Element Analysis

Focal lengths are for each element alone in air. The patent names no glass; the types given are catalog matches.

### L1: Biconcave negative

nd = 1.48751, νd = 70.40. Glass: N-FK5 (Schott). f = −87.3 mm.

L1 is fixed and does the first half of the beam expansion. Its strong rear surface (R = 50.119 mm) faces a 16.2 mm air space,
and its low dispersion limits the lateral colour that a front negative adds.

### L2: Positive meniscus, concave to the object

nd = 1.75528, νd = 27.58. Glass: SF4 (Schott). f = +209.4 mm.

L2 is a weak lens of very dispersive glass. A dispersive positive between two negatives compensates part of their colour while
costing little of their power.

### L3: Negative meniscus, concave to the object

nd = 1.65416, νd = 39.63. Glass: KZFSN5 (Schott). f = −87.8 mm.

L3 is as strong as L1 and completes group I. Its concave front (R = −52.708 mm) produces overcorrected spherical aberration,
which helps balance the positives behind it.

### L4: Biconvex positive

nd = 1.52857, νd = 76.97. Glass: PK51A (Schott). f = +101.6 mm.

This is the largest element, 77 mm across and 18 mm thick. Its rear surface (R = −60.43 mm) does nearly all of its work. The
patent prints its index as 1.52875, a misprint explained below.

### L5: Biconvex positive

nd = 1.49702, νd = 81.54. Glass: S-FPL51 (OHARA). f = +115.4 mm.

L5 sits 0.3 mm behind L4 and shares the job of converging the beam at its widest point. Both elements use very low-dispersion
glass because the axial beam is tallest here, where axial colour is most sensitive.

### L6 / L7: Cemented focusing pair

L6, biconvex positive: nd = 1.72005, νd = 43.69. Glass: S-LAM52 (OHARA). f = +50.7 mm.

L7, biconcave negative: nd = 1.65416, νd = 39.63. Glass: KZFSN5 (Schott). f = −91.4 mm.

The only cemented pair in the lens is the whole of group III, and it moves as a unit. L6 carries the most positive power of any
element. The two glasses have nearly the same dispersion, so the joint (surface 13) does little for colour. With an index step of
only 0.066 it is also a weak surface, more likely there for fine correction of spherical aberration and coma.

### L8: Negative meniscus with the aspherical surface

nd = 1.71743, νd = 29.62. Glass: N-SF1 (Schott). f = −68.9 mm.

L8 leads group IV, and its front face is the lens's only asphere. Surfaces 14 and 15 are nearly parallel (R = 103.66 and
92.49 mm) and stand 1 mm apart at infinity. The strong rear surface (R = 31.623 mm) opens toward the iris.

### L9: Biconcave negative

nd = 1.67276, νd = 32.21. Glass: SF5 (Schott). f = −36.6 mm.

L9 is the strongest element. It stands 7 mm behind the iris, with a deeply hollow front (R = −31.851 mm). Together with the rear
of L8 it forms the pair of concave surfaces around the iris that flattens the field in a double-Gauss lens. Its dispersive
glass balances the colour of the positives that follow.

### L10: Positive meniscus, concave to the object

nd = 1.74104, νd = 52.64. Glass: S-LAL61 (OHARA). f = +86.2 mm.

This is the first of three rear positives. High index at moderate dispersion keeps its curves shallow.

### L11: Biconvex positive

nd = 1.52857, νd = 76.97. Glass: PK51A (Schott). f = +104.0 mm.

L11 and L12 stand 0.2 mm from their neighbours and split the remaining power, so that no single surface bends the f/1.2 beam
sharply.

### L12: Biconvex positive

nd = 1.49702, νd = 81.54. Glass: S-FPL51 (OHARA). f = +78.0 mm.

L12 is the last element. It sends the beam across the 36.0 mm space to the image.

## Source Correction: The Index of L4

The patent prints the index of L4 as 1.52875. The data file uses 1.52857. With the printed value the prescription has a focal
length of 49.9926 mm and focuses 35.982 mm behind the last surface. The corrected value gives 49.9886 and 36.003 mm. The
patent itself states 49.989 mm (¶0057 and claim 5) and 36.004 mm (the last gap of the table).

The two values differ only in the order of their last two digits, and L11 is printed with 1.52857 and the same Abbe number,
76.97. The corrected index also follows the catalog curve of PK51A as closely as the other indices follow theirs (see Glass
Identification); the printed one is 0.0002 too high. The granted US 7,446,944 B2 [7] and the German original DE 10 2005 025
204 A1 repeat 1.52875, so the slip was in the application from the start. With the correction, the printed image plane
agrees with the paraxial focus to 0.001 mm.

## Glass Identification

The patent names no glass types; the names below are identified from the printed numbers. It states that nd and νd refer to
the helium d line, 587.56 nm (¶0033), but the printed indices are the catalog curves evaluated at 587.0 nm. Apart from the
misprinted index of L4, they agree with those curves to 0.000005, and the Abbe numbers agree with the catalogs to 0.01.

| Element | nd / νd printed                           | Catalog match   | Role                                      |
| ------- | ----------------------------------------- | --------------- | ----------------------------------------- |
| L1      | 1.48751 / 70.40                           | N-FK5 (Schott)  | low-dispersion front negative             |
| L2      | 1.75528 / 27.58                           | SF4 (Schott)    | dispersive positive in the negative group |
| L3, L7  | 1.65416 / 39.63                           | KZFSN5 (Schott) | short-flint negatives                     |
| L4      | 1.52875 / 76.97 (nd corrected to 1.52857) | PK51A (Schott)  | low-dispersion positive                   |
| L5, L12 | 1.49702 / 81.54                           | S-FPL51 (OHARA) | low-dispersion positives                  |
| L6      | 1.72005 / 43.69                           | S-LAM52 (OHARA) | high-index positive                       |
| L8      | 1.71743 / 29.62                           | N-SF1 (Schott)  | dispersive negative ahead of the iris     |
| L9      | 1.67276 / 32.21                           | SF5 (Schott)    | dispersive negative behind the iris       |
| L10     | 1.74104 / 52.64                           | S-LAL61 (OHARA) | high-index crown                          |
| L11     | 1.52857 / 76.97                           | PK51A (Schott)  | low-dispersion positive                   |

An agreement this close separates near relatives. The Abbe number of L3 and L7 is that of KZFSN5, not of OHARA's S-NBH5
(39.68). The Abbe number of L8 is that of the lead-free N-SF1; Example 3 prints the same index with 29.51, the value of the
older SF1. The model traces L8 with the Hikari J-SF1 curve, the nearest one available.

Four of the seven positive elements (L4, L5, L11 and L12) are fluor- or phosphate-crown types, and their partial dispersion
departs from the normal line. That of KZFSN5, a special short flint, departs in the other direction. ARRI's brochure says
that the Master Primes use glasses with anomalous partial dispersion, "like fluor crown" [8]. The patent does not discuss
colour, so the pairing with the dispersive L2, L8 and L9 is read from the glass values.

## Focus Mechanism

The cemented pair (group III) and the rear group (group IV) both move toward the subject, in separate guide grooves driven by one
common actuator (¶0028). Groups I and II stay fixed. The iris may move with group IV or stay with the housing (¶0026); in this model it
moves with group IV.

The patent prints a magnification and a focal length for three close settings, but no spacings. Those two numbers are enough
to calculate the two travels, because the total length is fixed. **All the near spacings in this model are calculated:**

| Printed magnification | Printed focal length | Calculated object distance | D11       | D14      | Last gap  |
| --------------------- | -------------------- | -------------------------- | --------- | -------- | --------- |
| 0                     | 49.989 mm            | infinity (printed gaps)    | 10.361 mm | 1.000 mm | 36.004 mm |
| 0.027                 | 49.615 mm            | 2.00 m                     | 8.755 mm  | 1.165 mm | 37.445 mm |
| 0.059                 | 49.147 mm            | 0.99 m                     | 6.856 mm  | 1.320 mm | 39.189 mm |
| 0.142                 | 47.834 mm            | 0.50 m                     | 1.998 mm  | 1.527 mm | 43.840 mm |

Distances are from the object to the image plane. Rounding in the printed values leaves about ±0.025 mm in each spacing. Four
more calculated positions, at 3.85, 1.31, 0.73 and 0.59 m, keep the image within 0.02 mm of the image plane between the
printed settings. At 0.5 m the pair has moved 8.36 mm and the rear group 7.84 mm.

The closest setting matches the lens as sold: ARRI and Zeiss both give 0.50 m, measured from the image plane [3, 9]. There
the rear of L11, not the iris, limits the axial beam, and the model's aperture falls to about f/1.35. That is a
loss of 0.35 stop; the curve in Zeiss's paper shows about 0.3 stop [4].

## Aspherical Surfaces

Surface 15, the front of L8, is the only aspherical surface. The patent prints four constants, A to D, and no conic constant.
They are read as the coefficients of an even power series added to a sphere (K = 0):

$$
z(h) = \frac{h^2/R}{1 + \sqrt{1 - h^2/R^2}} + A_4 h^4 + A_6 h^6 + A_8 h^8 + A_{10} h^{10}
$$

| Constant | Value          |
| -------- | -------------- |
| R        | 92.48961 mm    |
| A₄ (A)   | −1.132 × 10⁻⁶  |
| A₆ (B)   | 4.950 × 10⁻¹⁰  |
| A₈ (C)   | −1.325 × 10⁻¹³ |
| A₁₀ (D)  | 6.213 × 10⁻¹⁶  |

The surface is convex to the object and becomes flatter toward its edge: at the 22.5 mm rim it lies 0.21 mm ahead of the base
sphere. A flatter margin converges the outer rays less, which counters the undercorrected spherical aberration of the strong
positives in front of it. The surface is close to the iris, where the beams for all field angles largely overlap, so it acts on
all of them in much the same way.

A ray trace supports the reading. With the terms as above, the edge ray of the f/1.2 beam crosses the axis within 0.013 mm of
the paraxial focus. With a plain sphere it would cross 2.5 mm in front of it.

## Conditional Expressions

The patent gives one condition (¶0055–0056, claim 2), with a permitted deviation of less than 10 %:

$$
f'(e) = \frac{f(\infty)}{1 - f'(e)\,\beta(e)/A_{PF}}
$$

Here $f'(e)$ and $\beta(e)$ are the focal length and magnification at the object distance e, and $A_{PF}$ is the distance
from the exit pupil to the focal point. A lens that meets it exactly keeps the same object-side angle for a given image height at every
distance. The table prints β without its negative sign.

| β     | Printed f′ | Printed right-hand side | Printed deviation | Model f′  | Model deviation |
| ----- | ---------- | ----------------------- | ----------------- | --------- | --------------- |
| 0     | 49.989 mm  | 49.989 mm               | 0 %               | 49.989 mm | 0 %             |
| 0.027 | 49.615 mm  | 49.366 mm               | 0.503 %           | 49.615 mm | 0.50 %          |
| 0.059 | 49.147 mm  | 48.671 mm               | 0.978 %           | 49.147 mm | 1.00 %          |
| 0.142 | 47.834 mm  | 47.010 mm               | 1.753 %           | 47.834 mm | 1.75 %          |

The focal lengths agree because the spacings were calculated from them. The deviations are an independent check: they depend
on where the exit pupil lies at each setting, which was not used in the calculation.

## Production Lens Data

- **Release:** a rental catalog dates the set to 2005 [10]; no maker source with a date was found.
- **Aperture range:** T1.3 to T22 [3].
- **Iris:** ARRI says that each lens has "at least nine" leaves and that the opening stays round at every stop [8]. It gives no
  exact count, so the model states none.
- **Closest focus:** 0.50 m, magnification 1:7.0 [3].
- **Filter:** ARRI gives a 114 mm front diameter for the matte box and no filter thread [3].
- **Image circle:** 31.14 mm, the diagonal of the ANSI Super 35 frame [3].
- **Mount:** PL [3].

## Model Scope and Limitations

The patent prints no clear diameters. They were measured on Fig. 1A, which follows the table with an rms
error of 0.4 mm along the axis and includes the flat outer lands of L1, L2, L3, L7, L8 and L9. The figure shows a beam of about f/1.29. Three
curves (surfaces 14, 16 and 18) stop exactly at that beam, so they were opened by 1.4 to 1.6 mm to pass f/1.2; they
remain inside the drawn element edges. The iris diameter follows from f/1.2. With these diameters the lens covers the full
31.14 mm circle. At full aperture 46.5 % of the full beam at that field angle reaches the corner, by geometry alone.

## Sources

1. US 2007/0236805 A1, _Objective Lens_, with assignment record: https://patents.google.com/patent/US20070236805A1/en
2. ARRI, "Master Prime Lenses": https://arri.com/en/camera-systems/cine-lenses/master-prime-lenses
3. ARRI, "ARRI Master Prime Technical Data": https://www.arri.com/en/cine-lenses/arri-zeiss-fujinon-lenses/master-primes/master-primes/arri-master-prime-technical-data
4. V. Blahnik, "About the irradiance and apertures of camera lenses," Carl Zeiss, 2014, pp. 21–24 (Figs. 28 and 30): https://lenspire.zeiss.com/photo/app/uploads/2022/02/technical-article-about-the-irradiance-and-apertures-of-camera-lenses.pdf
5. ARRI, "Awards": https://www.arri.com/en/company/the-arri-philosophy/history/awards
6. ARRI, "Lens Mounts": https://www.arri.com/en/learn-help/arri-camera-technology/lens-mounts-and-lds-2
7. US 7,446,944 B2, _Objective Lens_: https://patents.google.com/patent/US7446944B2/en
8. ARRI, _Master Primes_ brochure, April 2011, p. 7: https://www.afcinema.com/IMG/pdf/c/2/5/brochure-arri-zeiss-master-prime-lenses.pdf
9. Zeiss, "ARRI/ZEISS Master Prime Lenses": https://www.zeiss.com/consumer-products/int/cinematography/master-prime-lenses.html
10. ShareGrid, "ARRI/Zeiss Master Prime": https://www.sharegrid.com/lens-sets/arri-zeiss-master-prime

# PANASONIC LEICA DG VARIO-SUMMILUX 25-50mm f/1.7 ASPH.

## Patent Reference and Design Identification

**Patent:** US 2022/0365327 A1, Zoom lens, imaging optical device, and digital apparatus\
**Inventors:** Hiroaki Tanaka (田中 宏明)\
**Applicant:** Konica Minolta, Inc.\
**Filed:** April 8, 2022, application 17/658,591\
**Priority:** May 12, 2021, JP 2021-080854\
**Published:** November 17, 2022\
**Example details:** Numerical Example 3, ¶0102–0109 and ¶0148. Figure 3 shows the section and Figure 9 the aberrations.

The patent describes six related zoom lenses. Example 3 runs from f = 33.6 to 64.1 mm for an image height of 14.2 mm, which is an APS-C size. Every length in this model is the printed value multiplied by 0.762, so that the image height becomes 10.82 mm, half the diagonal of the Four Thirds frame. The aspheric coefficients follow the same scale, with each printed $A_n$ divided by $0.762^{n-1}$. The model then covers f = 25.6 to 48.8 mm.

The patent names no product. The link to the LEICA DG VARIO-SUMMILUX 25-50mm f/1.7 is strong:

1. Panasonic lists 16 elements in 11 groups, with one aspherical lens, three ED lenses and one UHR (ultra high refractive index) lens. Example 3 has the same counts. [Panasonic specifications](https://help.na.panasonic.com/answers/features-and-specifications-lumix-lens-model-h-x2550)
2. Panasonic's section drawing marks the special lenses. The aspherical lens is L4a, the ED lenses are L4c, L4d and L4f, and the UHR lens is L2c. In Example 3 these are the element with two aspheric faces, the three low-dispersion elements and the only element with an index of 2.001. [Panasonic product page](https://panasonic.jp/dc/products/H-X2550.html)
3. All 27 lens surfaces in that drawing agree with the wide-angle setting of Example 3 to 0.033 mm RMS and 0.13 mm at most, over a length of 127 mm. The next best example, Example 6, differs by 0.78 mm RMS, and the other four by 0.9 to 2.6 mm.
4. The size of the drawing confirms the scale. Set against the 127.6 mm length of the lens, it gives a factor of 0.762.
5. Panasonic's angle of view is 47° to 24°. The model covers 47° to 25° across the frame diagonal.

The patent states f/2 at every zoom position, while the lens is sold as f/1.7. The model opens to f/2.

Panasonic's product page gives August 26, 2021 as the sale date, about three and a half months after the Japanese priority date.

## Optical Architecture

Six groups have the power sequence + − + + − +. The patent calls it an improvement on five-group zooms, which find it harder to keep the aberrations steady at a small f-number.

| Group | Elements | Focal length | Action |
| --- | --- | ---: | --- |
| G1 | L1a | +122.15 mm | Stays in place |
| G2 | L2a, L2b + L2c | −29.04 mm | Moves 26.1 mm toward the image from wide to tele |
| G3 | L3a + L3b | +103.57 mm | Moves 16.7 mm toward the image |
| G4 | L4a, iris, L4b + L4c, L4d, L4e + L4f | +31.03 mm | Moves 5.0 mm toward the object |
| G5 | L5a + L5b | −40.84 mm | Moves 2.9 mm toward the object, and focuses |
| G6 | L6a, L6b | +58.42 mm | Fixed |

G2 and G4 share the zoom action almost equally. The magnification of G2 changes from −0.34 to −0.49 and that of G4 from −0.20 to −0.29, a factor of about 1.43 each. G3 follows G2 at a changing distance, and G5 makes the small correction that remains.

The printed length from the first surface to the image is the same at all three settings, 144.25 mm at the size of this model. The first group therefore does not move, although ¶0102 lists it among the moving groups.

The patent prints the wide, middle and tele settings. Nine more are calculated so that the image stays on the sensor plane between them.

| f (mm) | G1–G2 | G2–G3 | G3–G4 | G4–G5 | G5–G6 | Source |
| ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 25.6 | 1.47 | 12.55 | 23.46 | 2.70 | 12.87 | printed |
| 35.0 | 16.27 | 7.30 | 12.70 | 4.04 | 12.72 | printed |
| 48.8 | 27.54 | 3.22 | 1.68 | 4.87 | 15.73 | printed |

## Element-by-Element Analysis

Focal lengths are for each element alone in air, at the size of this model. The remarks on aberrations are interpretation unless a paragraph is cited.

### L1a — Biconvex Positive

nd = 1.58913, νd = 61.25. Glass: BACD5 (HOYA catalog equivalent). f = +122.15 mm.

L1a is the whole first group. The patent prefers a single positive lens here to save weight, a point it makes for wide-angle zooms with large front lenses (¶0081–0082). Its rear face is almost flat.

### L2a — Negative Meniscus

nd = 1.80610, νd = 40.73. Glass: NBFD13 (HOYA catalog equivalent). f = −35.13 mm.

This strong negative lens opens the second group. Its front is almost flat and its rear is deep (R = 27.2 mm). The high index keeps the curves moderate for the power.

### L2b + L2c — Cemented Pair

L2b: nd = 1.68893, νd = 31.16. Glass: E-FD8 (HOYA catalog equivalent). f = −34.15 mm.\
L2c: nd = 2.00100, νd = 29.13. Glass: TAFD55 (HOYA catalog equivalent). f = +38.87 mm.

The two glasses have similar dispersion but differ by 0.31 in index. The step at the cemented face is there for aberration control and not mainly for color. According to ¶0059 it corrects coma at the wide end and spherical aberration at the long end. L2c is the lens that Panasonic marks as UHR.

### L3a + L3b — Cemented Pair

L3a: nd = 1.48749, νd = 70.44. Glass: FC5 (HOYA catalog equivalent). f = −86.43 mm.\
L3b: nd = 1.84666, νd = 23.78. Glass: FDS90 (HOYA catalog equivalent). f = +46.90 mm.

This weak positive pair is the third group. The low-dispersion glass is in the negative part and the dense flint in the positive part, the reverse of an ordinary positive achromat. The pair can offset color errors of the opposite sign from G2.

### L4a — Biconvex Positive (2× Asph)

nd = 1.58313, νd = 59.46. Glass: M-BACD12 (HOYA catalog equivalent). f = +81.96 mm.

L4a stands ahead of the iris at the front of the fourth group. The axial beam is wide here, so its two aspheric faces act mainly on spherical aberration. It is the only aspherical element.

### L4b + L4c — Cemented Pair

L4b: nd = 1.64769, νd = 33.84. Glass: E-FD2 (HOYA catalog equivalent). f = −38.65 mm.\
L4c: nd = 1.49700, νd = 81.61. Glass: FCD1 (HOYA catalog equivalent). f = +55.41 mm. ED element.

The pair follows the iris with a deep concave front face (R = −34.2 mm). L4c has the highest Abbe number in the lens.

### L4d — Biconvex Positive

nd = 1.59282, νd = 68.62. Glass: FCD515 (HOYA catalog equivalent). f = +56.37 mm. ED element.

A single positive lens between the two cemented pairs. It takes part of the convergence of the group and adds little color error.

### L4e + L4f — Cemented Pair

L4e: nd = 1.71736, νd = 29.50. Glass: E-FD1L (HOYA catalog equivalent). f = −51.36 mm.\
L4f: nd = 1.59282, νd = 68.62. Glass: FCD515 (HOYA catalog equivalent). f = +31.92 mm. ED element.

L4f is the strongest positive element of the fourth group and, at 9.0 mm, the thickest element in the lens. The flint L4e corrects its color across a strongly curved joint (R = 23.6 mm).

### L5a + L5b — Cemented Pair

L5a: nd = 1.84666, νd = 23.78. Glass: FDS90 (HOYA catalog equivalent). f = +94.51 mm.\
L5b: nd = 1.58144, νd = 40.89. Glass: E-FL5 (HOYA catalog equivalent). f = −28.30 mm.

This thin negative pair is the fifth group and the focusing group. The flint L5a offsets about half of the color error of L5b, which helps to keep color steady as the pair moves.

### L6a — Biconvex Positive

nd = 1.80610, νd = 40.73. Glass: NBFD13 (HOYA catalog equivalent). f = +23.39 mm.

L6a is the strongest element in the lens. It makes the light behind G5 converge more steeply toward the sensor. The patent asks the positive rear group to offset the changes that arise when G5 moves (¶0072).

### L6b — Biconcave Negative

nd = 1.65844, νd = 50.85. Glass: BACED5 (HOYA catalog equivalent). f = −33.21 mm.

The last lens offsets part of the power of L6a. A narrow air space, 1.57 mm on the axis, separates the two.

## Glass Identification

The patent prints an index and an Abbe number for each element and names no glass. All thirteen pairs match glasses in the HOYA catalog to 0.00001 in index and 0.01 in Abbe number. This does not establish the supplier.

| Catalog equivalent | nd | νd | Elements | Panasonic's marking |
| --- | ---: | ---: | --- | --- |
| BACD5 | 1.58913 | 61.25 | L1a | |
| NBFD13 | 1.80610 | 40.73 | L2a, L6a | |
| E-FD8 | 1.68893 | 31.16 | L2b | |
| TAFD55 | 2.00100 | 29.13 | L2c | UHR |
| FC5 | 1.48749 | 70.44 | L3a | |
| FDS90 | 1.84666 | 23.78 | L3b, L5a | |
| M-BACD12 | 1.58313 | 59.46 | L4a | Aspherical |
| E-FD2 | 1.64769 | 33.84 | L4b | |
| FCD1 | 1.49700 | 81.61 | L4c | ED |
| FCD515 | 1.59282 | 68.62 | L4d, L4f | ED |
| E-FD1L | 1.71736 | 29.50 | L4e | |
| E-FL5 | 1.58144 | 40.89 | L5b | |
| BACED5 | 1.65844 | 50.85 | L6b | |

The patent requires at least one positive lens in the fourth group with an Abbe number of 65 or more, because this group moves during zooming and would otherwise change the axial color error. Example 3 uses three such lenses. The partial dispersions are not printed. The model takes them from the catalog glasses. With these the axial focus of the C and g lines agrees with Figure 9 to about 0.01 mm at the three printed settings.

## Focus Mechanism

G5, the cemented L5a/L5b pair, moves toward the image to focus closer (¶0102). Panasonic describes the lens as an internal-focus design whose focusing frame is driven by a linear motor. [Panasonic product page](https://panasonic.jp/dc/products/H-X2550.html)

The patent prints spacings for infinity only. The near positions in the model are calculated for Panasonic's closest distances, 0.28 m at 25 mm and 0.31 m at 50 mm, measured from the subject to the image plane. Between the two ends the closest distance is assumed to change evenly with focal length.

| Setting | Closest distance | Calculated travel of G5 | Magnification |
| --- | ---: | ---: | ---: |
| Wide | 0.28 m | 2.83 mm | 0.15× |
| Middle | 0.292 m | 4.52 mm | 0.17× |
| Tele | 0.31 m | 7.28 mm | 0.20× |

Panasonic gives a maximum magnification of 0.21× at 50 mm, close to the calculated 0.20×.

## Aspherical Surfaces

Both faces of L4a, surfaces 11 and 12, are aspheric. The patent uses the usual equation, with $K = 0$ for a spherical base curve:

$$z = \frac{c h^2}{1 + \sqrt{1 - (1+K)c^2h^2}} + \sum A_j h^j$$

The table gives the coefficients as printed, at the patent's own size.

| Surface | K | A4 | A6 | A8 | A10 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 11 | 0 | −3.5961 × 10⁻⁶ | 2.9811 × 10⁻⁹ | −1.4360 × 10⁻¹² | −8.3685 × 10⁻¹⁶ |
| 12 | 0 | 2.2997 × 10⁻⁶ | 4.6753 × 10⁻⁹ | 0 | 0 |

Both faces become flatter toward the edge than their base spheres, by about 0.21 mm on the front and 0.28 mm on the rear at the clear edge of the model. The outer zones of L4a therefore refract less strongly, which reduces the spherical aberration of the positive fourth group.

## Conditional Expressions

Table 2 of the patent gives the values for each example, and the model reproduces those of Example 3.

| Condition | Subject | Example 3 |
| --- | --- | ---: |
| (1) νdp ≥ 65 | Low-dispersion positive lenses in G4 | 81.61, 68.62, 68.62 |
| (2) 1.19 ≤ f3/ft ≤ 4.15 | Power of G3 | 2.121 |
| (3) 0.51 ≤ f4/ft ≤ 1.50 | Power of G4 | 0.636 |
| (4) nd2p − nd2n ≥ 0.1 | Index step in the G2 pair | 0.312 |
| (5) 0.1 ≤ f4/f1 ≤ 0.4 | G4 against G1 | 0.254 |
| (6) −3.5 ≤ f5/f6 ≤ −0.5 | Focusing group against the rear group | −0.699 |
| (7) 1.5 ≤ f1/ft ≤ 10 | Power of G1 | 2.502 |

Here ft is the focal length at the long end.

## Model Scope and Limitations

The lens diameters are read from Figure 3, because the patent prints none. Two concave rear faces, on L2a and L5b, are left 0.5 mm and 0.8 mm larger in radius than the figure draws them, because the drawn curves would cut noticeably more light away from the axis. With these diameters the full Four Thirds frame is covered at every zoom setting. Corner illumination at f/2, before the natural falloff with angle, is 62 % at the wide end, 76 % at the middle setting and 66 % at the long end.

The distortion curves of Figure 9 reach about −3 % at the wide end and +1 % at the long end. The model gives −3.0 % and +1.0 % at the frame corner.

The nine intermediate zoom settings and all near focus positions are calculated and may differ from the movement in the production lens. The patent counts the back focus as a length in air and lists no cover glass, so the glass ahead of a camera's sensor is not part of the prescription.

## Sources

- [US 2022/0365327 A1](https://patents.google.com/patent/US20220365327A1/en), *Zoom lens, imaging optical device, and digital apparatus*, Hiroaki Tanaka, Konica Minolta, Inc., published November 17, 2022. The Japanese publication is [JP 2022-174852 A](https://patents.google.com/patent/JP2022174852A/ja), and the U.S. grant is [US 11,846,764 B2](https://patents.google.com/patent/US11846764B2/en).
- [Panasonic H-X2550 product page](https://panasonic.jp/dc/products/H-X2550.html) (Japanese): section drawing with marked special lenses, sale date, dimensions and focusing system.
- [Panasonic H-X2550 specifications](https://help.na.panasonic.com/answers/features-and-specifications-lumix-lens-model-h-x2550): construction, angle of view, closest distances, magnification, f/16 smallest aperture, nine diaphragm blades, dimensions, weight (about 654 g) and filter size (77 mm).

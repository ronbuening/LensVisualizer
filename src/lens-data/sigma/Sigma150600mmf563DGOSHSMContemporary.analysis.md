# SIGMA 150-600mm f/5-6.3 DG OS HSM | Contemporary

## Patent Reference and Design Identification

**Patent:** JP 2016-080825 A, _Variable-magnification imaging optical system with image stabilization_\
**Application Number:** JP 2014-211101\
**Inventors:** Noriyuki Ogasawara, Kenta Fujita\
**Assignee:** Sigma Corporation\
**Filed:** October 15, 2014\
**Published:** May 16, 2016\
**Example details:** 数値実施例2, pp. 17–18, Figs. 11–20 and ¶0055–0062

Numerical Example 2 is a strong match for the production lens. Four kinds of evidence support the link.

1. **Construction.** Sigma lists 20 elements in 14 groups with one FLD and three SLD elements, as in the example. The blue SLD elements in Sigma's section are L2, L3 and L11, the three elements with nd 1.49700 and νd 81.61. The yellow FLD element is L19, the one with nd 1.43700 and νd 95.10. [Sigma specifications](https://www.sigma-global.com/en/lenses/c015_150_600_5_63/) · [Sigma construction drawing](https://www.sigma-global.com/lenses/c015_150_600_5_63_specification_01_2.jpg)
2. **Dimensions.** After fitting the drawing's scale and axial position, 30 vertex positions in Sigma's section lie 0.06 mm RMS from the example's wide position, with a largest difference of 0.13 mm. That is close to the accuracy of the reading. Example 8 is the next closest at 0.52 mm RMS, followed by Example 4 at 1.39 mm and Example 5 at 1.89 mm. Examples 1 and 3 have 20 elements in 15 groups, and Examples 6 and 7 have 21 elements. [Patent](https://patents.google.com/patent/JP2016080825A/en)
3. **Focusing and stabilization.** In a May 2015 interview about Sigma's two 150–600 mm lenses, Sigma's designers, Ogasawara and Fujita among them, described a fourth group that focuses, a stabilizing unit in the second group and an added positive lens in front of that unit. All three are in the patent, which names the same two people as its inventors. [Digital Camera Watch interview](https://dc.watch.impress.co.jp/docs/news/interview_dcm/702149.html)
4. **Close focus.** Moving G4 alone to focus at Sigma's 2.8 m minimum gives a calculated magnification of 1:4.91 at the long end. Sigma states 1:4.9.

Sigma has not published the lens's radii, spacings or glass types, so the match rests on its drawing and specifications. The granted patent, JP 6492517 B2 (April 3, 2019), prints the same table for Example 2.

Sigma announced the lens on September 12, 2014. The Canon version went on sale in Japan on March 19, 2015, and the Sigma and Nikon versions followed on May 29, 2015. The marketed full-frame DSLR lens spans 150–600 mm at f/5–6.3, versus the patent's 154.67–578.86 mm at f/5.15–6.50. Sigma lists a 95 mm filter, a rounded nine-blade diaphragm, a smallest aperture of f/22, a closest focus of 2.8 m, and Sigma SA, Canon EF and Nikon F mounts. [Announcement](https://dc.watch.impress.co.jp/docs/news/666418.html) · [Canon release](https://dc.watch.impress.co.jp/docs/news/690431.html) · [Sigma and Nikon release](https://dc.watch.impress.co.jp/docs/news/703262.html) · [Sigma specifications](https://www.sigma-global.com/en/lenses/c015_150_600_5_63/)

The 150–600 mm Sports lens of the same range and speed is a separate design with 24 elements in 16 groups that focuses with its rearmost group. [Digital Camera Watch interview](https://dc.watch.impress.co.jp/docs/news/interview_dcm/702149.html)

## Optical Architecture

The design is a five-group telephoto zoom with positive, negative, positive, positive and negative power. All surfaces are spherical, and six cemented doublets account for the difference between 20 elements and 14 groups. At the long end the lens is 379.05 mm from the first vertex to the image, or 0.65 of its focal length. The patent aims for a ratio below 0.7 (¶0005).

| Group | Elements | Printed focal length (mm) | Function                                                        |
| ----- | -------- | ------------------------: | --------------------------------------------------------------- |
| G1    | L1–L3    |                   +256.25 | Positive front group                                            |
| G2    | L4–L9    |                    −46.11 | Negative group, fixed relative to the image                     |
| G2a   | L4–L6    |                   −267.24 | Weak negative subgroup that narrows the beam ahead of G2b       |
| G2b   | L7–L9    |                    −51.20 | Negative subgroup that shifts across the axis for stabilization |
| G3    | L10–L14  |                    +71.10 | Positive group carrying the iris                                |
| G4    | L15–L17  |                    +65.07 | Positive group that moves toward the subject to focus           |
| G5    | L18–L20  |                    −65.77 | Negative rear group that shortens the lens                      |

Zooming to the long end opens the space between G1 and G2, which is the main source of the focal-length change (¶0025). G2 stays fixed because it contains the stabilizer and its wiring (¶0043). The other four groups move toward the subject. The space behind the iris narrows and then widens again, so it is the only one that reverses. [Patent, Fig. 11 and p. 18](https://patents.google.com/patent/JP2016080825A/en)

| Movement from the wide end | 270.00 mm | 578.86 mm |
| -------------------------- | --------: | --------: |
| G1                         |  44.77 mm |  80.14 mm |
| G2                         |         0 |         0 |
| G3 and iris                |   4.87 mm |  27.00 mm |
| G4                         |  19.38 mm |  36.21 mm |
| G5                         |  27.85 mm |  52.66 mm |

The patent prints spacings at 154.67, 270.00 and 578.86 mm, focused at infinity. The model keeps those three positions as printed and adds 29 calculated ones between them. In the calculated positions G2 is fixed, G1, G3 and G5 move linearly between printed positions, and G4 is solved for focus. The paraxial image stays within about 0.02 mm of the image plane across the zoom. All dimensions are the patent's own millimetres, unscaled.

## Element-by-Element Analysis

The focal lengths below are for individual elements in air. The cemented components act as combined optical groups.

### L1–L2 — Cemented Doublet

The two elements nearly cancel each other. The doublet has a calculated focal length of about +6200 mm, so its work is correction rather than convergence.

- **L1, negative meniscus.** nd = 1.83481, νd = 42.72. Glass equivalent TAFD5F (Hoya). f = −236.81 mm.
- **L2, biconvex positive.** nd = 1.49700, νd = 81.61. Glass equivalent FCD1 (Hoya), SLD position. f = +228.97 mm.

### L3 — Plano-Convex Positive

nd = 1.49700, νd = 81.61. Glass equivalent FCD1 (Hoya), SLD position. f = +268.01 mm.

L3 supplies nearly all of G1's positive power. Its rear face, S5, is flat in the table and in Sigma's drawing.

### L4 — Positive Meniscus

nd = 1.71736, νd = 29.50. Glass equivalent E-FD1L (Hoya). f = +263.12 mm.

L4 is convex toward the subject and stands 22.69 mm ahead of the next element. It converges the beam so that the stabilizing elements behind it can be small and light (¶0039–0041). Fujita said that the extra group keeps the diameter of the stabilizing unit down and also reduces lateral color at the long end. [Digital Camera Watch interview](https://dc.watch.impress.co.jp/docs/news/interview_dcm/702149.html)

### L5–L6 — Cemented Doublet

This doublet has a calculated focal length of −118.48 mm. With the positive L4 in front, it gives G2a a telephoto-type power order.

- **L5, biconvex positive.** nd = 1.51742, νd = 52.15. Glass equivalent E-CF6 (Hoya). f = +160.26 mm.
- **L6, biconcave negative.** nd = 1.88300, νd = 40.80. Glass equivalent TAFD30 (Hoya). f = −67.58 mm.

### L7 — Biconcave Negative

nd = 1.69680, νd = 55.46. Glass equivalent LAC14 (Hoya). f = −96.73 mm.

L7 is the front element of the laterally moving G2b. The patent splits G2b's negative power between two elements to limit spherical aberration and coma (¶0136).

### L8–L9 — Cemented Doublet

The patent asks for at least one positive element in G2b so that the group is corrected for color and adds little lateral color as it shifts (¶0135). L9 is that element. The doublet has a calculated focal length of −111.60 mm.

- **L8, biconcave negative.** nd = 1.69680, νd = 55.46. Glass equivalent LAC14 (Hoya). f = −46.65 mm.
- **L9, biconvex positive.** nd = 1.80518, νd = 25.46. Glass equivalent FD60 (Hoya). f = +80.93 mm.

### L10 — Biconvex Positive

nd = 1.69680, νd = 55.46. Glass equivalent LAC14 (Hoya). f = +78.83 mm.

L10 begins to converge the beam that leaves G2. The patent divides G3's strong positive power among several elements to limit spherical aberration (¶0131).

### L11–L12 — Cemented Doublet

The cemented surface between these elements diverges the beam. The patent uses that surface to correct the spherical aberration of G3 (¶0131). The large difference in Abbe number also corrects color.

- **L11, biconvex positive.** nd = 1.49700, νd = 81.61. Glass equivalent FCD1 (Hoya), SLD position. f = +62.41 mm.
- **L12, biconcave negative.** nd = 1.90043, νd = 37.37. Glass equivalent TAFD37 (Hoya). f = −51.49 mm.

### L13 — Positive Meniscus

nd = 1.58144, νd = 40.89. Glass equivalent E-FL5 (Hoya). f = +89.02 mm.

L13 is convex toward the subject and adds converging power ahead of the iris.

### L14 — Negative Meniscus

nd = 1.88100, νd = 40.14. Glass equivalent TAFD33 (Hoya). f = −108.41 mm.

L14 is the last element before the iris, which lies 5.51 mm behind it and travels with G3. The beam leaves G3 close to parallel, so changing the space between G3 and G4 affects astigmatism much more than spherical aberration (¶0028).

### L15–L16 — Cemented Doublet

This doublet supplies half of the focusing group's power, with a calculated focal length of +128.51 mm.

- **L15, biconvex positive.** nd = 1.65844, νd = 50.85. Glass equivalent BACED5 (Hoya). f = +44.92 mm.
- **L16, negative meniscus.** nd = 1.95375, νd = 32.32. Glass equivalent TAFD45 (Hoya). f = −69.01 mm.

### L17 — Positive Meniscus

nd = 1.58913, νd = 61.25. Glass equivalent BACD5 (Hoya). f = +130.77 mm.

L17 supplies the other half. The patent places positive elements at both ends of G4 so that its power is nearly symmetrical, which reduces the coma caused by a tilted group (¶0132).

### L18 — Negative Meniscus

nd = 1.91082, νd = 35.25. Glass equivalent TAFD35 (Hoya). f = −59.70 mm.

L18 is convex toward the subject and supplies the negative power of G5. The strong rear negative group shortens the lens and magnifies the image movement produced by G4 (¶0045).

### L19–L20 — Cemented Doublet

The two elements almost cancel, with a calculated combined focal length of about +796 mm. The large difference in Abbe number makes the pair a color corrector near the image.

- **L19, biconcave negative.** nd = 1.43700, νd = 95.10. Glass equivalent FCD100 (Hoya), FLD position. f = −50.69 mm.
- **L20, biconvex positive.** nd = 1.64769, νd = 33.84. Glass equivalent E-FD2 (Hoya). f = +47.94 mm.

## Glass Identification

The patent gives d-line index and Abbe number and names no glass maker. Every pair matches a Hoya catalog glass within 0.00001 in nd and 0.01 in νd, and the model uses those glasses for color. The match does not show who supplied the production glass. Calculated C- and g-line spherical aberration follows the curves in Figs. 12–14 within about 0.02 mm at 154.67 and 270.00 mm and 0.05 mm at 578.86 mm, which supports the choice.

| Hoya equivalent | Printed nd | Printed νd | Elements    |
| --------------- | ---------: | ---------: | ----------- |
| TAFD5F          |    1.83481 |      42.72 | L1          |
| FCD1            |    1.49700 |      81.61 | L2, L3, L11 |
| E-FD1L          |    1.71736 |      29.50 | L4          |
| E-CF6           |    1.51742 |      52.15 | L5          |
| TAFD30          |    1.88300 |      40.80 | L6          |
| LAC14           |    1.69680 |      55.46 | L7, L8, L10 |
| FD60            |    1.80518 |      25.46 | L9          |
| TAFD37          |    1.90043 |      37.37 | L12         |
| E-FL5           |    1.58144 |      40.89 | L13         |
| TAFD33          |    1.88100 |      40.14 | L14         |
| BACED5          |    1.65844 |      50.85 | L15         |
| TAFD45          |    1.95375 |      32.32 | L16         |
| BACD5           |    1.58913 |      61.25 | L17         |
| TAFD35          |    1.91082 |      35.25 | L18         |
| FCD100          |    1.43700 |      95.10 | L19         |
| E-FD2           |    1.64769 |      33.84 | L20         |

The two largest low-dispersion elements are SLD glass in G1, where the beam is widest at the long end. The single FLD element is a small one near the rear. [Sigma construction drawing](https://www.sigma-global.com/lenses/c015_150_600_5_63_specification_01_2.jpg)

## Focus Mechanism

G4 moves as a whole toward the subject for closer focus (¶0061). Everything else stays in place, so the lens does not change length. Sigma describes the same second-to-last group as the focusing group and drives it with a Hyper Sonic Motor. [Digital Camera Watch interview](https://dc.watch.impress.co.jp/docs/news/interview_dcm/702149.html) · [Sigma specifications](https://www.sigma-global.com/en/lenses/c015_150_600_5_63/)

The patent prints no close-focus spacings. The model's near positions are calculated to Sigma's 2.8 m minimum, measured from the image plane, by moving G4 until the image returns to its place. The space behind the iris closes by the amount that the space ahead of G5 opens.

| Printed focal length | G4 travel at 2.8 m | Calculated magnification | Calculated focal length at 2.8 m |
| -------------------: | -----------------: | -----------------------: | -------------------------------: |
|            154.67 mm |            2.18 mm |                   0.057× |                           144 mm |
|            270.00 mm |            4.42 mm |                   0.096× |                           230 mm |
|            578.86 mm |           14.92 mm |                   0.204× |                           341 mm |

The calculated 0.204× at the long end is 1:4.91, against Sigma's 1:4.9. Focusing also shortens the focal length, most strongly at the long end. At 578.86 mm and 2.8 m, 10.04 mm remains between the iris and G4. Ogasawara named this space as a constraint on the design, because the focusing group approaches G3 at close range. [Digital Camera Watch interview](https://dc.watch.impress.co.jp/docs/news/interview_dcm/702149.html)

MTF is unavailable away from infinity because the patent gives no close-focus data.

## Image Stabilization

G2b shifts at right angles to the axis while G2a stays centered (¶0058). Using only the rear part of G2 keeps the moving elements small, and the patent recommends no more than three elements there (¶0134). Figures 18–20 show the transverse aberrations with 0.3° of correction at the three printed focal lengths. A first-order calculation gives the shifts needed for 0.3° as about 0.46, 0.63 and 0.90 mm. The patent does not print these figures. The diagram here shows G2b centered.

## Conditional Expressions

Example 2 satisfies the patent's four conditions (¶0016–0018). The printed values are in the table at ¶0129, and the model reproduces all four to the last printed digit. Conditions (1)–(3) are evaluated at the long end. [Patent, p. 27](https://patents.google.com/patent/JP2016080825A/en)

| No. | Printed condition                            | Printed Example 2 value | Purpose                                                          |
| --- | -------------------------------------------- | ----------------------: | ---------------------------------------------------------------- |
| (1) | $F_3 < 0.25$                                 |                  0.1627 | Limits the coma caused by a decentered G3                        |
| (2) | $F_4 < 0.25$                                 |                  0.0629 | Limits the coma caused by a decentered G4                        |
| (3) | $\sqrt{F_3^2 + F_4^2}/2 < 0.15$              |                  0.0872 | Limits the combined effect when both groups are decentered       |
| (4) | $0.70 < \lvert LT_{2a}/f_{2a} \rvert < 0.85$ |                  0.7809 | Balances short length and small beam against sensitivity to tilt |

$F_3$ and $F_4$ measure how much the height of the paraxial marginal ray changes between the front and rear surfaces of G3 and G4. They are the front-to-rear height ratio less one, taken as a positive number. $LT_{2a}$ is the distance from the front surface of G2a to its rear focal point, and $f_{2a}$ is its focal length. The example also meets the narrowest ranges the patent prefers: below 0.20 for (1) and (2), below 0.13 for (3) and between 0.72 and 0.82 for (4) (¶0038, ¶0042).

## Clear Apertures and Field

The patent prints no clear apertures. The model's clear radii are measured on Sigma's section, where L1 is 45.9 mm in radius. Fig. 11 agrees within about 0.4 mm except at three places: L1–L3 (46.1–46.5 mm in the figure against 44.9–45.9 mm), L12 (15.3 against 16.4 mm) and L18 (11.9 against 14.1 mm). S12 and S13, the facing surfaces of L7 and L8, nearly touch at their rims in both drawings. Their curved faces are kept to 13.9 mm with flat edges out to the drawn 14.4 mm.

The iris position is printed, 5.51 mm behind L14. The three printed f-numbers imply nearly the same iris radius, about 11.86 mm, and Sigma's section shows about 12.0 mm.

The patent's 21.63 mm image height corresponds to a 43.26 mm circle, which covers the full frame. The printed full angles are 15.58°, 8.96° and 4.19°. Sigma lists 16.4–4.1° for the marketed range. The wide-open axial beam and the principal ray to the corner clear every surface throughout the zoom, at infinity and at 2.8 m. In the corner at infinity, the rims pass about 55%, 56% and 53% of the wide-open pupil area at the three printed focal lengths. At 2.8 m the figures are about 59%, 68% and 76%.

## Sources

- [JP 2016-080825 A](https://patents.google.com/patent/JP2016080825A/en), Numerical Example 2, pp. 10–11 and 17–18, Figs. 11–20, and the condition table on p. 27.
- [Sigma 150-600mm F5-6.3 DG OS HSM | Contemporary specifications](https://www.sigma-global.com/en/lenses/c015_150_600_5_63/) and [construction drawing](https://www.sigma-global.com/lenses/c015_150_600_5_63_specification_01_2.jpg).
- [Digital Camera Watch, announcement, September 12, 2014](https://dc.watch.impress.co.jp/docs/news/666418.html).
- [Digital Camera Watch, Canon release date, February 27, 2015](https://dc.watch.impress.co.jp/docs/news/690431.html).
- [Digital Camera Watch, Sigma and Nikon release date, May 22, 2015](https://dc.watch.impress.co.jp/docs/news/703262.html).
- [Digital Camera Watch, interview with the developers of the two 150–600 mm lenses, May 20, 2015](https://dc.watch.impress.co.jp/docs/news/interview_dcm/702149.html).

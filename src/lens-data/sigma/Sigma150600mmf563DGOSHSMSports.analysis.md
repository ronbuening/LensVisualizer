# SIGMA 150-600mm f/5-6.3 DG OS HSM | Sports

## Patent Reference and Design Identification

**Patent:** JP 2015-203827 A, _Variable-magnification imaging optical system with image stabilization_\
**Application Number:** JP 2014-084179\
**Inventor:** Noriyuki Ogasawara\
**Assignee:** Sigma Corporation\
**Filed:** April 16, 2014\
**Published:** November 16, 2015\
**Example details:** 数値実施例1, pp. 14–16, Fig. 1 and ¶0068–0074

Numerical Example 1 is the closest published design. Its 24 elements in 16 air-separated groups, two FLD and three SLD positions, and iris size agree with Sigma's section. Across 40 refracting vertices, the axial difference is 0.20 mm RMS after fitting the drawing's scale and axial position. The largest difference is 0.58 mm at L1. Sigma draws an L1–L2 air gap of about 3.3 mm against 4.02 mm in the patent and L2 radii of about +285 and −431 mm against +358.89 and −355.78 mm. None of the six examples gives the front-group geometry in Sigma's drawing. Sigma's section therefore differs from every published example. [Patent](https://patents.google.com/patent/JP2015203827A/en) · [Sigma Lens Catalogue, Spring 2022, p. 27](https://www.sigma-global.com/en/support/download/SIGMA_LensCatalogue_22Spring_EN.pdf#page=27)

Example 2 is the closest alternative at 0.38 mm RMS. Example 6 differs by 3.87 mm RMS at its wide end and by about 1 mm at its best interpolated zoom position. Examples 3–5 each contain 20 elements. Sigma's separate 150–600 mm Contemporary lens has 20 elements in 14 groups. [Patent](https://patents.google.com/patent/JP2015203827A/en) · [Sigma Contemporary specifications](https://www.sigma-global.com/en/lenses/c015_150_600_5_63/)

Sigma announced the S014 Sports lens on September 12, 2014, and sales in Japan began on October 24, 2014. The marketed full-frame DSLR lens spans 150–600 mm at f/5–6.3, versus the patent's 154.59–583.65 mm at f/5.06–6.49. Sigma lists a 105 mm filter, a rounded nine-blade diaphragm through f/22, and Sigma SA, Canon EF and Nikon F mounts. [Sigma announcement retrospective](https://www.sigma-global.com/en/our-community/sein/ohsone/60-600mm-dg-os-hsm-sports/) · [Digital Camera Watch, announcement and linked release notice](https://dc.watch.impress.co.jp/docs/news/666418.html) · [Sigma Sports specifications](https://www.sigma-global.com/en/lenses/s014_150_600_5_63/)

## Optical Architecture

The design is a five-group telephoto zoom with a positive front group. The five groups have positive, negative, positive, positive and negative power. G3–G5 make up the combined positive rear assembly Gr. All surfaces are spherical. Six cemented doublets and one cemented triplet account for the eight shared interfaces in the 24-element section. The transition from wide to telephoto opens the G1–G2 space by 90.47 mm and closes the spaces between G2 and G3, the iris and G4, and G4 and G5. G2 stays axially fixed relative to the image, which the patent recommends because it simplifies the stabilizer's wiring and the zoom mechanism. The other groups move toward the object as focal length increases. [Patent, Fig. 1 and pp. 15–16](https://patents.google.com/patent/JP2015203827A/en)

| Group | Elements | Printed focal length (mm) | Function                                                        |
| ----- | -------- | ------------------------: | --------------------------------------------------------------- |
| G1    | L1–L3    |                   +292.39 | Positive front group with three air-spaced elements             |
| G2    | L4–L7    |                    −45.68 | Axially fixed negative group                                    |
| G2a   | L4       |                   −386.20 | Negative singlet in front of G2b                                |
| G2b   | L5–L7    |                    −53.05 | Negative subgroup that shifts across the axis for stabilization |
| G3    | L8–L16   |                    +68.63 | Positive relay carrying the iris                                |
| G4    | L17–L19  |                    +46.12 | Positive relay behind the iris                                  |
| G5    | L20–L24  |                    −63.18 | Negative rear group used for internal focusing                  |

The model uses the three printed infinity rows at 154.59, 269.96 and 583.65 mm. The 35 intermediate rows hold G2 fixed, move G1, G3 and G4 linearly between the printed positions, and solve G5 for infinity focus. At infinity the paraxial image stays within 0.02 mm of the image plane across the zoom. The optical prescription uses the printed millimetres at their original scale. Finite focus uses calculated G5 positions. [Patent, pp. 14–16](https://patents.google.com/patent/JP2015203827A/en)

## Element-by-Element Analysis

The focal lengths below are for individual elements in air. The cemented components act as combined optical groups.

### L1 — Negative Meniscus

nd = 1.80611, νd = 40.73. Glass equivalent NBFD13 (Hoya). f = −421.28 mm.

This negative meniscus is convex toward the object. It shares spherical aberration correction with L2, and the patent identifies their relative decentering as a source of coma (¶0030, ¶0042).

### L2 — Biconvex Positive

nd = 1.43700, νd = 95.10. Glass equivalent FCD100 (Hoya), FLD position. f = +410.39 mm.

This biconvex element supplies the first positive power in G1. Its weaker power relative to L3 limits the spherical aberration load on the L1–L2 pair (¶0052–0053).

### L3 — Positive Meniscus

nd = 1.43700, νd = 95.10. Glass equivalent FCD100 (Hoya), FLD position. f = +305.13 mm.

This positive meniscus carries the larger share of positive power in G1. It is convex toward the object and is air-spaced from L2 by 0.15 mm.

### L4 — Biconcave Negative

nd = 1.48749, νd = 70.44. Glass equivalent FC5 (Hoya). f = −386.20 mm.

L4 is the weak negative singlet in G2a. It precedes the narrower bundle through G2b.

### L5 — Biconcave Negative

nd = 1.69680, νd = 55.46. Glass equivalent LAC14 (Hoya). f = −79.94 mm.

L5 is the front singlet of the laterally moving G2b. Its negative power is followed by another negative component, the L6–L7 doublet (¶0071).

### L6–L7 — Cemented Doublet

A negative doublet in the stabilizing subgroup. The low-Abbe positive L7 offsets the dispersion of L6 while the pair retains negative power. The patent calls for chromatic correction within G2b to limit lateral color as the subgroup shifts (¶0066).

- **L6, biconcave negative.** nd = 1.69680, νd = 55.46. Glass equivalent LAC14 (Hoya). f = −50.51 mm.
- **L7, biconvex positive.** nd = 1.84666, νd = 23.78. Glass equivalent FDS90 (Hoya). f = +73.87 mm.

### L8 — Biconvex Positive

nd = 1.80610, νd = 33.27. Glass equivalent NBFD15 (Hoya). f = +89.64 mm.

L8 is the biconvex entrance element of the positive relay in front of the iris.

### L9 — Positive Meniscus

nd = 1.58913, νd = 61.25. Glass equivalent BACD5 (Hoya). f = +123.65 mm.

This positive meniscus is convex toward the object and adds power ahead of the low-dispersion triplet.

### L10–L12 — Cemented Triplet

Two low-dispersion positive elements surround a high-index negative center. The opposing powers and dispersion contrast provide chromatic correction within the positive relay.

- **L10, biconvex positive.** nd = 1.49700, νd = 81.61. Glass equivalent FCD1 (Hoya), SLD position. f = +66.88 mm.
- **L11, biconcave negative.** nd = 1.80610, νd = 33.27. Glass equivalent NBFD15 (Hoya). f = −75.70 mm.
- **L12, biconvex positive.** nd = 1.49700, νd = 81.61. Glass equivalent FCD1 (Hoya), SLD position. f = +169.02 mm.

### L13–L14 — Cemented Doublet

The doublet immediately behind the triplet combines a lower-index positive element with a high-index negative element.

- **L13, biconvex positive.** nd = 1.58144, νd = 40.89. Glass equivalent E-FL5 (Hoya). f = +56.89 mm.
- **L14, biconcave negative.** nd = 1.91082, νd = 35.25. Glass equivalent TAFD35 (Hoya). f = −30.89 mm.

### L15–L16 — Cemented Doublet

The last cemented pair before the iris places the highest-index glass in the design on its negative side.

- **L15, biconcave negative.** nd = 2.00100, νd = 29.13. Glass equivalent TAFD55 (Hoya). f = −45.59 mm.
- **L16, biconvex positive.** nd = 1.62004, νd = 36.30. Glass equivalent E-F2 (Hoya). f = +104.14 mm.

### L17 — Biconvex Positive

nd = 1.64769, νd = 33.84. Glass equivalent E-FD2 (Hoya). f = +53.04 mm.

This biconvex singlet begins the second positive relay, immediately behind the variable iris gap.

### L18–L19 — Cemented Doublet

G4's positive doublet combines a low-dispersion positive element with a high-index negative partner.

- **L18, biconvex positive.** nd = 1.48749, νd = 70.44. Glass equivalent FC5 (Hoya). f = +46.81 mm.
- **L19, biconcave negative.** nd = 1.95375, νd = 32.32. Glass equivalent TAFD45 (Hoya). f = −50.22 mm.

### L20 — Negative Meniscus

nd = 1.84666, νd = 23.78. Glass equivalent FDS90 (Hoya). f = −47.60 mm.

This negative meniscus is convex toward the object and supplies the main negative power in the rear focusing group.

### L21–L22 — Cemented Doublet

The first G5 doublet combines a low-Abbe positive element with a higher-Abbe negative partner.

- **L21, biconvex positive.** nd = 1.69895, νd = 30.05. Glass equivalent E-FD15 (Hoya). f = +67.18 mm.
- **L22, biconcave negative.** nd = 1.72916, νd = 54.67. Glass equivalent TAC8 (Hoya). f = −65.84 mm.

### L23–L24 — Cemented Doublet

The rear doublet combines a low-dispersion negative element with a positive rear element. It moves with the rest of G5.

- **L23, biconcave negative.** nd = 1.49700, νd = 81.61. Glass equivalent FCD1 (Hoya), SLD position. f = −34.56 mm.
- **L24, biconvex positive.** nd = 1.72342, νd = 37.99. Glass equivalent BAFD8 (Hoya). f = +32.27 mm.

## Glass Identification

All 24 elements use d-line index and Abbe-number pairs from the patent. The model's Hoya catalog equivalents supply the wavelength dependence, with production glass suppliers and melts unconfirmed. In G1, the FLD-marked L2 and L3 combine strong positive power with νd = 95.10. The SLD-marked L10 and L12 surround the negative center of the G3 triplet. The third SLD position is the negative L23 in the rear focusing group, cemented to L24. G2b is corrected for color on its own, which limits lateral color during stabilization. [Patent, ¶0066, ¶0111 and p. 15](https://patents.google.com/patent/JP2015203827A/en) · [Sigma construction drawing](https://www.sigma-global.com/lenses/s014_150_600_5_63_specification_01_01.jpg)

| Hoya equivalent | Printed nd | Printed νd | Elements      |
| --------------- | ---------: | ---------: | ------------- |
| NBFD13          |    1.80611 |      40.73 | L1            |
| FCD100          |    1.43700 |      95.10 | L2, L3        |
| FC5             |    1.48749 |      70.44 | L4, L18       |
| LAC14           |    1.69680 |      55.46 | L5, L6        |
| FDS90           |    1.84666 |      23.78 | L7, L20       |
| NBFD15          |    1.80610 |      33.27 | L8, L11       |
| BACD5           |    1.58913 |      61.25 | L9            |
| FCD1            |    1.49700 |      81.61 | L10, L12, L23 |
| E-FL5           |    1.58144 |      40.89 | L13           |
| TAFD35          |    1.91082 |      35.25 | L14           |
| TAFD55          |    2.00100 |      29.13 | L15           |
| E-F2            |    1.62004 |      36.30 | L16           |
| E-FD2           |    1.64769 |      33.84 | L17           |
| TAFD45          |    1.95375 |      32.32 | L19           |
| E-FD15          |    1.69895 |      30.05 | L21           |
| TAC8            |    1.72916 |      54.67 | L22           |
| BAFD8           |    1.72342 |      37.99 | L24           |

## Focus Mechanism

Sigma's catalogue lists the production lens with rear focusing and a Hyper Sonic Motor. The patent prints infinity spacings and specifies that G5 moves toward the image for closer focus. The model calculates the near positions and travel at each zoom setting using Sigma's 2.60 m minimum, measured from the image plane. The gap in front of G5 grows by the same amount that the gap behind it shrinks. The iris and the other groups stay in place during focusing, and the calculation preserves each zoom row's infinity focus offset. [Patent, ¶0074](https://patents.google.com/patent/JP2015203827A/en) · [Sigma Sports specifications](https://www.sigma-global.com/en/lenses/s014_150_600_5_63/?tab=specification) · [Sigma Lens Catalogue, p. 27](https://www.sigma-global.com/en/support/download/SIGMA_LensCatalogue_22Spring_EN.pdf#page=27)

| Printed focal length | G5 travel at 2.60 m | Calculated magnification |
| --------------------: | ------------------: | ------------------------: |
|             154.59 mm |             2.39 mm |                    0.060× |
|             269.96 mm |             5.28 mm |                    0.100× |
|             583.65 mm |            16.52 mm |                    0.199× |

The calculated telephoto magnification is close to Sigma's stated maximum of 1:5 (0.200×). MTF is unavailable away from infinity because the patent gives no finite conjugates. [Sigma Sports specifications](https://www.sigma-global.com/en/lenses/s014_150_600_5_63/?tab=specification)

## Image Stabilization

G2b shifts perpendicular to the optical axis while G2a stays centered. Figure 4 shows lateral-aberration plots for G2b shifts of 0.44 mm wide, 0.59 mm at 269.96 mm and 0.90 mm at telephoto. These are the plotted patent states. The diagram here shows G2b centered. The published amendment to ¶0032 places G2b on the image side of G2a, as shown in Fig. 1. [Patent, ¶0071 and Fig. 4](https://patents.google.com/patent/JP2015203827A/en) · [Published amendment](https://patents.google.com/patent/JP2015203827A5/en)

## Conditional Expressions

Numerical Example 1 satisfies all three inequalities. The patent defines the conditions in ¶0019–0020 and gives the example's values in ¶0125 on p. 24. [Patent](https://patents.google.com/patent/JP2015203827A/en)

| No. | Printed condition                         | Printed Example 1 value | Purpose                                                                  |
| --- | ----------------------------------------- | ----------------------: | ------------------------------------------------------------------------ |
| (1) | $2.40 < (1/R_{g21} - 1/f_{g1})f_t < 4.25$ |                    3.01 | Limits sensitivity to relative decentering of L1 and L2                  |
| (2) | $-0.95 < \beta_{2b} < -0.65$              |                  −0.776 | Balances beam diameter through G2b against the required stabilizer shift |
| (3) | $0.95 < f_{p1}/f_{p2} < 1.55$             |                   1.345 | Distributes positive power between L2 and L3                             |

$R_{g21}$ is the front radius of L2, $f_{g1}$ is the focal length of L1, and $f_t$ is the whole lens's focal length at telephoto and infinity. $\beta_{2b}$ is the magnification of G2b at the same setting. $f_{p1}$ and $f_{p2}$ are the focal lengths of L2 and L3.

## Clear Apertures and Field

The first surface is 49.0 mm in clear radius. The clear radii and flat lands follow Sigma's construction drawing, with Fig. 1 guiding the smaller rims in the front and at L4 and L8. The drawing is compressed by about 1% across the axis, and the radii are corrected for it. The iris lies 2.00 mm behind S27, as printed. The three printed f-numbers imply a paraxial clear iris radius of about 10.34 mm, close to the 10.5 mm radius drawn by Sigma. Sigma draws the iris about 1 mm farther behind S27 than the patent places it. The patent's 21.63 mm image height corresponds to a 43.26 mm field, within 0.01 mm of the full-frame diagonal. The axial beam and the corner chief ray both clear the lens throughout the zoom at infinity. At 2.60 m, both also clear at all zoom positions. At the patent's 21.63 mm image height the rims pass about 48%, 50% and 58% of the wide-open pupil area at the three printed focal lengths at 2.60 m, and about 45%, 45% and 44% at infinity. [Patent, pp. 15–16 and Fig. 1](https://patents.google.com/patent/JP2015203827A/en) · [Sigma Lens Catalogue, p. 27](https://www.sigma-global.com/en/support/download/SIGMA_LensCatalogue_22Spring_EN.pdf#page=27)

## Sources

- [JP 2015-203827 A](https://patents.google.com/patent/JP2015203827A/en), Numerical Example 1, pp. 14–16, and the condition table on p. 24.
- [JP 2015-203827 A5](https://patents.google.com/patent/JP2015203827A5/en), amendment to ¶0032, June 1, 2017.
- [Sigma Sports specifications](https://www.sigma-global.com/en/lenses/s014_150_600_5_63/) and [Sigma construction drawing](https://www.sigma-global.com/lenses/s014_150_600_5_63_specification_01_01.jpg).
- [Sigma Lens Catalogue, Spring 2022, p. 27](https://www.sigma-global.com/en/support/download/SIGMA_LensCatalogue_22Spring_EN.pdf#page=27), Sports optical section and specifications.
- [Sigma Contemporary specifications](https://www.sigma-global.com/en/lenses/c015_150_600_5_63/).
- [Sigma's Photokina retrospective](https://www.sigma-global.com/en/our-community/sein/ohsone/60-600mm-dg-os-hsm-sports/) and [Digital Camera Watch's announcement report and linked release notice](https://dc.watch.impress.co.jp/docs/news/666418.html).

# SIGMA 20-200mm f/3.5-6.3 DG | Contemporary

## Patent Reference and Design Identification

**Patent:** CN 123176998 A\
**Inventor:** Jumpei Nakamoto (仲本純平)\
**Assignee:** Sigma Corporation\
**Application Number:** CN 202511395312.1\
**Filed:** 28 September 2025\
**Published:** 27 November 2026\
**Priority:** JP 2025-087100, 26 May 2025\
**Title:** High-ratio zoom lens (高倍率变焦镜头)\
**Example details:** 数值实施例1, Fig. 1 and pp. 16–19. Dimensions are reproduced in millimetres.

Numerical Example 1 matches Sigma's wide-end construction drawing to 0.012 mm RMS over 32 glass-surface vertices, with a maximum difference of 0.031 mm. Examples 2–7 differ by 1.71–4.81 mm RMS. The pattern of four cemented pairs, the positions of the four double-sided aspheres and the four low-dispersion elements all agree with the drawing. The close spacing match and the common construction strongly link Example 1 to the production lens. [Patent, Fig. 1](https://eureka.patsnap.com/patent/CN123176998A) · [Sigma construction drawing](https://www.sigma-global.com/lenses/c025_20_200_35_63_specification_01_01.png)

Sigma announced a 25 September 2025 launch for the C025 Contemporary in L-Mount and Sony E-mount. It lists 18 elements in 14 groups, a 72 mm filter thread, nine rounded diaphragm blades and minimum apertures of f/22 at wide and f/40 at tele. The patent gives 20.39–193.91 mm and f/3.58–6.52 at infinity. Sigma specifies 20–200 mm and f/3.5–6.3. [Sigma specifications](https://www.sigma-global.com/en/lenses/c025_20_200_35_63/) · [Sigma launch notice](https://www.sigma-global.com/en/news/2025/09/09/011130)

## Optical Architecture

The 18 elements occupy 14 air-separated components in seven moving groups. In the patent's notation, positive G1 is followed by the strongly negative G2, the positive middle assembly GM (G3–G5), the negative focus group G6 and the weakly negative rear group G7. All six inter-group gaps change as the lens zooms, and G7 moves relative to the image plane. From wide to tele, the gaps after G1, G4 and G6 open, while the gaps after G2 and G3 close. The variable back-focus gap grows as G7 moves toward the object. The iris moves with G3 and sits 0.9 mm ahead of S14. [Patent, claim 1, Fig. 1 and pp. 17–19](https://eureka.patsnap.com/patent/CN123176998A)

| Group | Elements | Printed focal length (mm) | Construction                                      |
| ----- | -------- | ------------------------: | ------------------------------------------------- |
| G1    | L1–L3    |                    117.53 | Cemented L1/L2 followed by a positive meniscus    |
| G2    | L4–L7    |                    −16.47 | Two negative singlets followed by cemented L6/L7  |
| G3    | L8–L9    |                    122.33 | Iris followed by two air-spaced singlets          |
| G4    | L10–L12  |                     25.38 | Double-sided asphere followed by cemented L11/L12 |
| G5    | L13–L14  |                    337.93 | Closely spaced negative and positive singlets     |
| G6    | L15–L16  |                    −33.82 | Moving focus doublet                              |
| G7    | L17–L18  |                   −189.81 | Two singlets ahead of the variable back-focus gap |

| Printed station            |   Wide | Middle |   Tele |
| -------------------------- | -----: | -----: | -----: |
| Focal length (mm)          |  20.39 |  69.43 | 193.91 |
| Infinity f-number          |   3.58 |   5.77 |   6.52 |
| Full diagonal field        | 98.75° | 33.03° | 12.14° |
| Image height (mm)          |  21.63 |  21.63 |  21.63 |
| First vertex to image (mm) | 133.00 | 168.43 | 203.11 |

The printed image height is the full-frame half-diagonal at the table's precision. Only the three tabulated focal lengths have printed spacings. Between those stations, the model uses straight group travel as a starting point and adjusts G6 to keep the infinity image at the fixed plane. The straight lines in Fig. 1 connect the tabulated positions. The patent leaves the shape of the travel between them open in ¶0051. The printed aperture and modelled pupil give iris semi-diameters of about 6.74, 7.82 and 9.50 mm.

## Element-by-Element Analysis

The focal lengths below describe individual elements in air. Group power also depends on the neighbouring surfaces and the spaces between them.

### L1 — Negative meniscus

$n_d$ = 1.90366, $\nu_d$ = 31.32, Hoya TAFD25 catalog match, $f$ = −215.41 mm.

This high-index, relatively dispersive front element pairs with the very low-dispersion L2 in a weak positive doublet.

### L2 — Positive meniscus

$n_d$ = 1.43700, $\nu_d$ = 95.10, Hoya FCD100 catalog match, $f$ = 167.07 mm.

L2 supplies the positive power of the first pair. Its Abbe number of 95.10 gives a large dispersion contrast with L1.

### L3 — Positive meniscus

$n_d$ = 1.59282, $\nu_d$ = 68.62, Hoya FCD515 catalog match, $f$ = 137.15 mm.

This air-spaced meniscus supplies most of the net power of G1. It uses the same index and Abbe number as L7.

### L4 — Negative meniscus

$n_d$ = 2.05090, $\nu_d$ = 26.94, Hoya TAFD65 catalog match, $f$ = −19.70 mm.

The high-index meniscus supplies the strongest negative element power in G2.

### L5 — Biconcave asphere

$n_d$ = 1.77377, $\nu_d$ = 47.17, Hoya M-TAF401 catalog match, $f$ = −38.64 mm.

The biconcave singlet adds negative power after L4. Both faces depart from their spherical bases.

### L6 — Biconvex positive

$n_d$ = 1.85478, $\nu_d$ = 24.80, Ohara S-NBH56 catalog match, $f$ = 23.58 mm.

The dense positive flint balances the negative L7 across their cemented interface. The pair is positive in air.

### L7 — Biconcave negative

$n_d$ = 1.59282, $\nu_d$ = 68.62, Hoya FCD515 catalog match, $f$ = −38.95 mm.

This low-dispersion concave element closes G2 and faces the variable gap to the iris.

### L8 — Biconvex positive

$n_d$ = 1.63980, $\nu_d$ = 34.46, Ohara S-TIM27 catalog match, $f$ = 26.28 mm.

This positive element collects the beam just after the diaphragm and provides most of the positive power in G3.

### L9 — Negative meniscus asphere

$n_d$ = 1.77377, $\nu_d$ = 47.17, Hoya M-TAF401 catalog match, $f$ = −30.88 mm.

The negative meniscus offsets part of L8’s power. Both aspheres act in the narrow beam beside the diaphragm.

### L10 — Biconvex asphere

$n_d$ = 1.59201, $\nu_d$ = 67.02, Hoya M-PCD51 catalog match, $f$ = 37.11 mm.

The positive, double-sided asphere begins the strongly positive G4.

### L11 — Negative meniscus

$n_d$ = 1.90366, $\nu_d$ = 31.32, Hoya TAFD25 catalog match, $f$ = −31.17 mm.

The negative flint forms the front face of a positive cemented pair.

### L12 — Biconvex positive

$n_d$ = 1.55397, $\nu_d$ = 71.76, Hoya FCD500 catalog match, $f$ = 21.80 mm.

The low-dispersion positive element supplies the positive power of that pair.

### L13 — Biconcave negative

$n_d$ = 1.95375, $\nu_d$ = 32.32, Hoya TAFD45 catalog match, $f$ = −35.51 mm.

The negative high-index singlet sits 0.15 mm in front of L14 at the vertices.

### L14 — Biconvex asphere

$n_d$ = 1.58313, $\nu_d$ = 59.46, Hoya M-BACD12 catalog match, $f$ = 33.26 mm.

This double-sided positive asphere leaves G5 weakly positive as a whole.

### L15 — Biconvex positive

$n_d$ = 1.80809, $\nu_d$ = 22.76, Hoya FD225 catalog match, $f$ = 35.26 mm.

The compact focus doublet begins with a high-dispersion biconvex element.

### L16 — Biconcave negative

$n_d$ = 1.80420, $\nu_d$ = 46.50, Hoya TAF3 catalog match, $f$ = −16.69 mm.

The negative member dominates the doublet’s power. Both elements move together when focusing.

### L17 — Biconvex positive

$n_d$ = 1.58144, $\nu_d$ = 40.89, Hoya E-FL5 catalog match, $f$ = 31.91 mm.

The positive rear singlet works with L18 in a weakly negative group whose spacing to the sensor changes with zoom.

### L18 — Biconcave negative

$n_d$ = 1.95375, $\nu_d$ = 32.32, Hoya TAFD45 catalog match, $f$ = −26.31 mm.

The patent associates the negative rear element with suppression of barrel distortion at wide and with smaller rear lens diameters. [Patent, ¶0048–0049](https://eureka.patsnap.com/patent/CN123176998A)

## Glass Identification

The surface table prints helium-d refractive indices and Abbe numbers. Catalog curves supply the wavelength dependence at matching coordinates. Sigma's drawing marks L2 as FLD and L3, L7 and L12 as SLD. Those markings identify the low-dispersion positions in the construction, while the production glass grades and suppliers remain unspecified. The example gives no element-specific partial-dispersion ratios. L2 pairs a low-dispersion positive element with a higher-dispersion negative element near the front. L7 brings the same index and Abbe number as L3 into the negative zoom group, where its role is reversed. In G4, L12 again pairs a low-dispersion positive element with a denser negative one. [Patent, pp. 16–17](https://eureka.patsnap.com/patent/CN123176998A) · [Sigma construction drawing](https://www.sigma-global.com/lenses/c025_20_200_35_63_specification_01_01.png)

| Catalog equivalent | Vendor | Printed nd | Printed νd | Elements           |
| ------------------ | ------ | ---------: | ---------: | ------------------ |
| TAFD25             | Hoya   |    1.90366 |      31.32 | L1, L11            |
| FCD100             | Hoya   |    1.43700 |      95.10 | L2 (FLD)           |
| FCD515             | Hoya   |    1.59282 |      68.62 | L3 (SLD), L7 (SLD) |
| TAFD65             | Hoya   |    2.05090 |      26.94 | L4                 |
| M-TAF401           | Hoya   |    1.77377 |      47.17 | L5, L9             |
| S-NBH56            | Ohara  |    1.85478 |      24.80 | L6                 |
| S-TIM27            | Ohara  |    1.63980 |      34.46 | L8                 |
| M-PCD51            | Hoya   |    1.59201 |      67.02 | L10                |
| FCD500             | Hoya   |    1.55397 |      71.76 | L12 (SLD)          |
| TAFD45             | Hoya   |    1.95375 |      32.32 | L13, L18           |
| M-BACD12           | Hoya   |    1.58313 |      59.46 | L14                |
| FD225              | Hoya   |    1.80809 |      22.76 | L15                |
| TAF3               | Hoya   |    1.80420 |      46.50 | L16                |
| E-FL5              | Hoya   |    1.58144 |      40.89 | L17                |

## Focus Mechanism

At each of the three printed focal lengths, the patent gives infinity and one finite-object setting. In Example 1 only G6 moves to focus. Sigma specifies an HLA linear motor for the production lens's autofocus. G6 travels toward the image by approximately 1.21 mm at wide, 5.17 mm in the middle and 5.29 mm at tele, increasing $d_{26}$ and decreasing $d_{29}$. The object distance $d_0$ starts at the first glass vertex. [Patent, Fig. 1 and p. 19](https://eureka.patsnap.com/patent/CN123176998A) · [Sigma specifications](https://www.sigma-global.com/en/lenses/c025_20_200_35_63/)

| Printed zoom (mm) | $d_{26}$, infinity → near (mm) | $d_{29}$, infinity → near (mm) | Printed near $d_0$ (mm) | Object to image (m) | Magnification |
| ----------------: | -----------------------------: | -----------------------------: | ----------------------: | ------------------: | ------------: |
|             20.39 |                3.4697 → 4.6769 |                6.8754 → 5.6682 |                114.3094 |               0.247 |       −0.145× |
|             69.43 |                2.6093 → 7.7826 |               12.5131 → 7.3398 |                 65.8783 |               0.234 |       −0.497× |
|            193.91 |                2.9923 → 8.2779 |               12.8140 → 7.5285 |                592.4334 |               0.796 |       −0.248× |

Sigma specifies 0.25 m at wide, 0.65 m at tele and 0.165 m at 28 mm, with 1:2 maximum magnification from 28 to 85 mm. The patent model reaches 0.497× at 69.43 mm, within 0.003× of Sigma's figure. At tele, the patent's near setting is 0.796 m from object to image. [Sigma specifications](https://www.sigma-global.com/en/lenses/c025_20_200_35_63/)

Between the printed endpoints, G6 travel is calculated. The focus control scales with inverse object-to-image distance. At each zoom position, G6 is solved against the plane interpolated between the paraxial images of the infinity and near endpoints. The small axial offsets of the printed endpoints are carried into this calculation. Across the zoom and focus ranges the paraxial image stays within 0.049 mm of the model's image plane.

## Aspherical Surfaces

Both surfaces of L5 (S8A/S9A), L9 (S16A/S17A), L10 (S18A/S19A) and L14 (S25A/S26A) are aspherical. The patent uses a conic with zero $K$ on all eight surfaces, then adds even-order departures. L5 carries terms through $A_{14}$, L9 through $A_{20}$, the two faces of L10 through $A_{10}$ and $A_{14}$ respectively, and those of L14 through $A_{14}$ and $A_{16}$. The negative aspheres lie in G2 and near the iris in G3, while the positive aspheres lie in G4 and G5. [Patent, ¶0134–0135 and pp. 17–18](https://eureka.patsnap.com/patent/CN123176998A)

| Term     |          S8A |          S9A |         S16A |         S17A |         S18A |         S19A |         S25A |         S26A |
| -------- | -----------: | -----------: | -----------: | -----------: | -----------: | -----------: | -----------: | -----------: |
| $A_{4}$  | -4.72551e-05 | -4.80143e-05 |  2.74249e-05 |  2.19779e-05 |  5.41377e-06 |  1.76422e-05 | -1.36141e-06 |  1.76428e-05 |
| $A_{6}$  |  7.49568e-07 |  7.76792e-07 | -1.83434e-07 | -2.16338e-07 | -4.83930e-08 | -6.22177e-08 | -5.27467e-08 | -6.33833e-09 |
| $A_{8}$  | -7.65577e-09 | -8.28398e-09 |  3.00535e-09 |  3.91996e-09 |  4.61040e-10 |  3.83103e-10 |  5.33594e-10 | -2.98612e-10 |
| $A_{10}$ |  4.87933e-11 |  5.50805e-11 | -2.15226e-12 | -4.18274e-11 | -1.69116e-12 |  3.39242e-13 |  3.65997e-12 |  1.37937e-11 |
| $A_{12}$ | -1.73179e-13 | -2.02494e-13 | -6.93435e-13 |  1.77162e-13 |            0 | -1.55738e-14 | -5.20798e-14 | -1.22102e-13 |
| $A_{14}$ |  2.48408e-16 |  2.95598e-16 |  1.11248e-14 |  6.23141e-16 |            0 |  3.75605e-17 |  1.23282e-16 |  3.46656e-16 |
| $A_{16}$ |            0 |            0 | -7.89646e-17 | -9.00899e-18 |            0 |            0 |            0 | -2.57161e-19 |
| $A_{18}$ |            0 |            0 |  2.69239e-19 |  3.02221e-20 |            0 |            0 |            0 |            0 |
| $A_{20}$ |            0 |            0 | -3.56197e-22 | -3.23106e-23 |            0 |            0 |            0 |            0 |

Relative to the spherical base, the leading terms shift both faces of L5 toward the object and those of L9 and L10 toward the image. L14 has opposite leading signs on its two faces. Higher powers reshape those departures at larger ray heights.

## Conditional Expressions

The EX1 column in ¶0149 gives the values below. Example 1 satisfies conditions (1)–(8), including the narrower bounds in claim 10. Entry (8)′ applies to the object-side focus group in examples with two focus groups. The EX1 entry is blank because G6 alone focuses. [Patent, claims 1–3, 6 and 10, and p. 39](https://eureka.patsnap.com/patent/CN123176998A)

| Condition                                                       | Required value                                                          | Claim 10 range (exclusive) | Example 1 |
| --------------------------------------------------------------- | ----------------------------------------------------------------------- | -------------------------- | --------: |
| (1) Zoom ratio                                                  | $4.0 < f_T/f_W$                                                         | above 7.0                  |      9.51 |
| (2) Wide half-field                                             | $30° < \omega_W$                                                        | above 45°                  |     49.4° |
| (3) Wide back focus over image height                           | $0.2 < bf_W/Y_W < 2.0$                                                  | 0.4–1.4                    |      0.76 |
| (4) G1 to G2 power balance                                      | $4.0 < -f_1/f_2 < 30.0$                                                 | 7.0–10.0                   |      7.14 |
| (5) Wide entrance-pupil distance over track                     | $0.05 < ENP_W/TL_W < 0.40$                                              | 0.15–0.20                  |     0.172 |
| (6) Fractional track increase                                   | $0.2 < (TL_T-TL_W)/TL_W < 5.0$                                          | 0.4–0.7                    |      0.53 |
| (7) Weakest to strongest subgroup focal length in GM            | $1.5 < f_{M\max}/f_{M\min} < 400.0$                                     | 3.0–25.0                   |     13.32 |
| (8) Tele focus sensitivity                                      | $2.0 < \left\lvert(1-\beta_{fcT}^{2})\beta_{rT}^{2}\right\rvert < 20.0$ | 7.0–12.0                   |      9.72 |
| (8)′ Object-side focus sensitivity in a two-focus-group example | $2.0 < \left\lvert(1-\beta_{fcT}^{2})\beta_{rT}^{2}\right\rvert < 20.0$ | —                          |         — |

Here $ENP_W$ is the wide-end distance from the first surface to the entrance pupil. $TL_W$ and $TL_T$ are the overall wide and tele lengths at infinity. $\beta_{fcT}$ and $\beta_{rT}$ are the transverse magnifications of the focus group and the optics behind it at tele and infinity.

## Model Scope

Most clear radii follow the ends of the optical curves in Sigma's drawing. S1 is 26.1 mm and S2/S3 are 24.9 mm, between the readings from Sigma's drawing and Fig. 1. Those rims pass more of the oblique beam at intermediate focal lengths. S4 and S5 also lie between the drawings to pass the corner rays that reach L3. At close focus, the front rims block the full-frame corner chief ray at eight zoom positions from 23.52 to 38.40 mm. The axial beam clears the rims. Small reductions at S7/S8 and S15/S16 leave air between the rims where the drawing shows near contact. The model uses flat lands at the outer edge of several faces. The iris size is calculated from the design f-number.

Finite-focus MTF is limited to the three printed near settings.

## Sources

- Jumpei Nakamoto, _High-ratio zoom lens_, CN 123176998 A, Fig. 1, ¶0134–0141 and ¶0148–0149. [Patent publication record](https://eureka.patsnap.com/patent/CN123176998A)
- Sigma Corporation, _20–200mm F3.5–6.3 DG | Contemporary_. [Specifications](https://www.sigma-global.com/en/lenses/c025_20_200_35_63/) · [Construction drawing](https://www.sigma-global.com/lenses/c025_20_200_35_63_specification_01_01.png)
- Sigma Corporation, _Launch schedule of Sigma 20–200mm F3.5–6.3 DG | Contemporary_, 9 September 2025. [Launch notice](https://www.sigma-global.com/en/news/2025/09/09/011130)

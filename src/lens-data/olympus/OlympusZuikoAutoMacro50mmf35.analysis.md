# OLYMPUS ZUIKO AUTO-MACRO 50mm f/3.5

## Patent Reference and Design Identification

**Patent:** US 3,884,557 A, _Macrolens_\
**Application Number:** 337,135\
**Priority:** March 2, 1972 (Japan 47-21678)\
**Filed:** March 1, 1973\
**Granted:** May 20, 1975\
**Inventor:** Sumio Nakamura\
**Assignee:** Olympus Optical Co., Ltd.\
**Example details:** columns 4–5, claims 1 and 3, Figs. 1–7; printed values used without scaling

The patent prints two embodiments of one five-element macro lens. Both are designed for a magnification of 0.1×. Embodiment 1 is the only one with a second, floated set of spacings, for 0.2×. [Patent](https://patents.google.com/patent/US3884557A/en)

The evidence that this is the design of Olympus's 50 mm f/3.5 macro is strong:

1. **Construction.** Olympus lists 5 elements in 4 groups. Its section drawing shows the patent's order: a front meniscus, a cemented pair, the iris, a thin meniscus and a rear positive element. (Olympus lens catalog, 1973, p. 34)
2. **Section drawing.** Seven surface positions measured on that drawing fit Embodiment 1 to 0.10 mm RMS, with a largest difference of 0.15 mm.
3. **Distance scale.** Olympus's 1977 macro manual tabulates the distance from film to subject at each engraved ratio. The unscaled patent lens reproduces those distances within 1 mm, as shown under Focus Mechanism. [Manual table, reproduced by Alan Wood](https://alanwood.net/olympus/macro-lens-50-35.html)
4. **Floating element.** Olympus describes an automatic correction group that compensates for close-distance aberrations, and calls it the first built into a macro lens. The patent couples one component to the advance of the whole lens for the same purpose. (Olympus lens catalog, 1973, p. 34)
5. **Design magnification.** Alan Wood gives ×0.1 as the magnification for which the production lens was optimized, which is the patent's figure. [Alan Wood](https://alanwood.net/olympus/macro-lens-50-35.html)

The drawing cannot separate the two embodiments. Embodiment 2 also fits to 0.10 mm RMS, with a largest difference of 0.18 mm, and the positions can only be read to about 0.11 mm. Embodiment 1 is used because only it prints the floated state. No Olympus document consulted names the patent, so small production changes cannot be ruled out.

Sources disagree on the year of introduction. Alan Wood gives 1972, and Phillip Reeve gives 1973. The lens stops down to f/22, focuses to 0.23 m and reaches 1:2, covering 48 × 72 mm. It takes 49 mm filters and weighs 200 g. The Olympus documents consulted do not give a blade count, and Wood and Reeve both give six. The single-coated and later multicoated versions share the same optics. (Olympus lens catalog, 1973, p. 34; Olympus sales information sheet, 1978) · [Alan Wood](https://alanwood.net/olympus/macro-lens-50-35.html) · [Phillip Reeve](https://phillipreeve.net/blog/review-olympus-om-zuiko-auto-macro-50mm-13-5/)

## Optical Architecture

The patent starts from the Biometar type, chosen because it allows a larger aperture than a Tessar and holds its resolution across the whole field at the design magnification. Its weakness is close range, where astigmatism and coma spoil the edge of the picture. The patent answers this by floating one element. (Patent, columns 1–2)

| Component | Elements | Focal length (mm) | Function                                      |
| --------- | -------- | ----------------: | --------------------------------------------- |
| I         | L1       |            +66.01 | Front positive meniscus                       |
| II        | L2–L3    |            −80.64 | Cemented meniscus that balances L1            |
| III       | L4       |            −61.23 | Floating negative meniscus behind the iris    |
| IV        | L5       |            +30.33 | Rear positive meniscus, the main power source |

Components I and II together have a focal length of 138.96 mm, 2.7 times that of the whole lens. Rays from an axial point are therefore close to parallel where they cross the iris space, and L4 can move there with little effect on the center of the picture. L4 and L5 together have a focal length of +48.8 mm. (Patent, column 3)

The whole lens is 26.24 mm long from first to last vertex at every focus position, because L4 only shifts within that length.

The patent gives a focal length of 51.78 mm at 0.1×, and Olympus sold the lens as 50 mm. The patent prints no f-number. Its spherical aberration plots end at an object-side numerical aperture of 0.013 at 0.1× and 0.0236 for the floated 0.2× state. At f/3.5 the model gives 0.0131 and 0.0240.

## Element-by-Element Analysis

The patent counts components, so its "third lens" is L4 here and its "fourth lens" is L5.

### L1 — Positive Meniscus, convex to the object

nd = 1.72000, νd = 43.70. Glass: S-LAM52 equivalent (Ohara). f = +66.01 mm.

L1 begins the convergence. Both faces curve around the iris, which limits the astigmatism and coma they add for off-axis beams.

### L2 and L3 — Cemented Negative Meniscus

L2: nd = 1.67003, νd = 47.25. Glass: S-BAH10 equivalent (Ohara). f = +26.14 mm.\
L3: nd = 1.67270, νd = 32.10. Glass: PBM25 equivalent (Ohara). f = −16.71 mm.

The two indices differ by only 0.0027, so the cemented face hardly bends d-line light. It works almost entirely on color, through the difference of 15 in Abbe number. L3's strongly curved rear face faces the iris and gives the pair its negative power, which offsets most of L1's.

### L4 — Negative Meniscus, concave to the object

nd = 1.76182, νd = 26.55. Glass: S-TIH14 equivalent (Ohara). f = −61.23 mm.

L4 is the floating element. Its radii of −10.177 and −13.869 mm make it a thin, nearly concentric shell with its hollow side toward the iris. The patent gives it an important role in correcting astigmatism and the asymmetry of coma, and asks for a glass of high index and high dispersion. (Patent, column 3)

### L5 — Positive Meniscus, concave to the object

nd = 1.67000, νd = 57.33. Glass: S-LAL52 equivalent (Ohara). f = +30.33 mm.

L5 supplies most of the convergence. Its high Abbe number keeps the color it adds small, and L4's high dispersion offsets it.

## Glass Identification

The patent prints an index and Abbe number for each element but no glass names. Its plots name the d line, and all five pairs match catalog values at that line within 0.00001 in nd and 0.04 in νd. The names below are present-day or later Ohara equivalents. Olympus's actual suppliers are not documented.

| Element | Catalog glass |      nd |    νd | Role                               |
| ------- | ------------- | ------: | ----: | ---------------------------------- |
| L1      | Ohara S-LAM52 | 1.72000 | 43.70 | Dense lanthanum positive           |
| L2      | Ohara S-BAH10 | 1.67003 | 47.25 | Positive member of the pair        |
| L3      | Ohara PBM25   | 1.67270 | 32.10 | Flint member of the pair           |
| L4      | Ohara S-TIH14 | 1.76182 | 26.55 | High-dispersion floating meniscus  |
| L5      | Ohara S-LAL52 | 1.67000 | 57.33 | Low-dispersion rear positive glass |

L3 has two exact matches, the older PBM25 and the later S-TIM25, which differ in the violet. The patent's color curves at 0.1× favor PBM25. On the axis, relative to the d line, Fig. 2a shows focus shifts of about +0.06 mm at C, −0.02 mm at F and +0.05 mm at g. With PBM25 the model gives +0.06, −0.03 and +0.05 mm. With S-TIM25 the g-line shift rises to +0.07 mm.

## Focus Mechanism

The whole lens moves toward the subject. L4 moves the same way and slightly farther, so the space between the iris and L4 shrinks and the space between L4 and L5 grows.

The real lens focuses to infinity. The patent prints no infinity state, only 0.1× and 0.2×, so this page starts at the patent's 0.1×, 0.62 m from subject to film. It ends at the production lens's 1:2, which the patent does not print either.

The object and image distances of the two printed states are solved from the prescription at the printed magnifications. The positions between them, and all those from 0.2× to 0.5×, are calculated. The two printed states imply that L4 gains 0.0242 mm on the rest of the lens for each millimeter of extension, and the model applies that constant rate throughout. The patent says that L4 is mechanically connected to the advance of the lens, and Olympus lists a straight helicoid, but neither states the rate. (Patent, column 2; Olympus lens catalog, 1973, p. 34)

| State | Source     | Extension from 0.1× (mm) | Iris space d5 (mm) | L4–L5 space d7 (mm) | Focal length (mm) | Object to image (m) |
| ----- | ---------- | -----------------------: | -----------------: | ------------------: | ----------------: | ------------------: |
| 0.1×  | Printed    |                        0 |             10.900 |               0.200 |             51.78 |               0.621 |
| 0.2×  | Printed    |                     5.17 |             10.775 |               0.325 |            51.688 |               0.367 |
| 0.5×  | Calculated |                    20.57 |             10.403 |               0.697 |             51.41 |               0.226 |

Olympus's 1977 distance table offers a check on this range. [Manual table, reproduced by Alan Wood](https://alanwood.net/olympus/macro-lens-50-35.html)

| Engraved ratio | Film to subject, Olympus (mm) | Film to subject, model (mm) |
| -------------- | ----------------------------: | --------------------------: |
| 1:10           |                           622 |                       621.1 |
| 1:8            |                           519 |                       518.6 |
| 1:5            |                           367 |                       366.7 |
| 1:4            |                           317 |                       317.3 |
| 1:3            |                           270 |                       269.6 |
| 1:2.5          |                           247 |                       246.9 |
| 1:2            |                           226 |                       225.9 |

The manual's 1:7 and 1:6 rows look out of step by 6 to 7 mm. They agree within 0.1 mm if the manual's rounded magnifications of 0.14 and 0.17 were used to calculate them. At 1:2 the model would give 227.6 mm if L4 did not float at all, and 227.2 mm if it stopped at its 0.2× position. The table therefore favors a float that continues to 1:2, although it is only printed to the nearest millimeter.

## Effect of the Floating Element

The patent plots 0.2× with and without the float (Figs. 4 and 6). At an image height of 21.63 mm, the corner of the 24 × 36 mm frame, the meridional focus lies about 0.34 mm in front of the image plane with L4 fixed and about 0.21 mm with L4 floated. The model gives the same two figures. The patent concludes that floating corrects astigmatism well, and that its effect on resolution grows toward the edge of the field. (Patent, column 5)

The price is paid on the axis. At the calculated 1:2 end, the model's meridional focus error at the corner is 0.43 mm, against 1.03 mm without the float. Its spherical aberration at the edge of the full aperture reaches −0.60 mm, against +0.09 mm without the float. These figures depend on the assumed rate of the float.

## Conditional Expressions

The patent sets four conditions. It does not tabulate the results, so the values below are calculated from the printed data of Embodiment 1, which satisfies all four. (Patent, columns 2–3)

| Condition               | Meaning                                                            | Embodiment 1                |
| ----------------------- | ------------------------------------------------------------------ | --------------------------- |
| (1) \|δK₂\| ≤ 0.065 / f | Color balance of the cemented pair, with δK₂ = 1/(f₂ν₂) + 1/(f₃ν₃) | δK₂ = −0.0546 / f           |
| (2) 33 ≥ ν₄             | High dispersion in L4                                              | 26.55                       |
| (3) −0.14f ≥ r₆ ≥ −0.3f | Curvature of L4's front face                                       | r₆ = −10.177 mm, or −0.197f |
| (4) f₁₂₃ ≥ 2f           | Weak power ahead of the iris                                       | f₁₂₃ = 138.96 mm, or 2.68f  |

The patent also calls it desirable for the indices of the cemented pair to differ by no more than 0.01 and the Abbe numbers by at least 15. Embodiment 1 gives 0.0027 and 15.15.

## Model Scope

The iris and all clear radii are measured on Fig. 1, since the patent prints none. The iris stands 5.36 mm behind L3, and its size follows from f/3.5. The facing surfaces of L3 and L4 end at 5.95 and 5.70 mm, where the figure draws flat lands out to 8.1 and 7.55 mm. Olympus's drawing ends L3's rear curve nearer 7 mm. The patent's coma plots support the smaller figure, because with it the off-axis beam at 0.1× is as wide as the plots show, within about 0.04 of the pupil radius.

The model covers 0.1× to 0.5×. Infinity and the distances beyond 0.62 m, which the real lens also reaches, are left out because the patent gives no spacings for them.

Wide open at 0.1×, about 70% of the corner beam passes the rims, and the light to the corner is limited mainly by L3's rear face and L4's front face. The factory clear diameters are not published.

The model represents the lens alone, without the 25 mm extension tube that takes the production lens to life size.

## Sources

- Sumio Nakamura, _Macrolens_, US 3,884,557 A, Embodiment 1, Figs. 1–7. [Publication](https://patents.google.com/patent/US3884557A/en)
- Olympus Optical Co., Ltd., OM System Zuiko lens catalog, 1973, p. 34, "Zuiko Macro 50mm F3.5": section drawing, construction, aperture range, focus, weight and helicoid.
- Olympus Optical Co., Ltd., OM System sales information sheet OMIF-0178T, 1978, "Zuiko Macro 50mm F3.5": filter size, engraved apertures and ratios.
- Alan Wood, _Zuiko Auto-Macro 50 mm f/3.5_: dates, blades, optimum magnification, and Olympus's 1977 distance table. [Page](https://alanwood.net/olympus/macro-lens-50-35.html)
- Phillip Reeve, _Review: Olympus OM Zuiko Auto-Macro 50mm 1:3.5_: release year, blades and versions. [Review](https://phillipreeve.net/blog/review-olympus-om-zuiko-auto-macro-50mm-13-5/)

# PENTAX SMC F 70-210mm f/4-5.6

## Patent Reference and Design Identification

**Patent:** US 4,871,241 A\
**Application Number:** US 153,700\
**Priority:** February 6, 1987, Japan 62-26788\
**Filed:** February 8, 1988\
**Granted:** October 3, 1989\
**Inventor:** Hirofumi Matsuo\
**Assignee:** Asahi Kogaku Kogyo Co., Ltd.\
**Title:** Compact Zoom Lens System\
**Example details:** table in columns 5–6, repeated in claim 2; section in Fig. 1, aberration plots in Figs. 2–4; millimeters, not scaled

Example 1 is the probable design of the smc PENTAX-F Zoom 70-210mm f/4-5.6, an autofocus K-mount zoom for 35 mm film. Pentax does not name the patent, so the link rests on these comparisons:

1. **Construction.** Pentax's lens manual lists 9 groups and 13 elements [1]. Example 1 has the same count, with four cemented pairs.
2. **Angle of view.** Pentax gives 34.5° to 11.8°. The patent's half angles of 17.1° and 5.9° give 34.2° to 11.8°.
3. **Length.** Pentax gives 98.5 mm without the mount. At the wide end the front surface of Example 1 stands 97.0 mm ahead of the lens mount.
4. **Magnification.** Pentax gives 0.25x at 1.1 m. Example 1 reaches 0.250x at that distance when its front group focuses. The patent names no focusing group and the front group is inferred from this figure, so this is not independent evidence.
5. **Section drawing.** A published section of the lens [2] shows the wide and long ends. Example 1 fits its surface positions to 0.12 mm RMS, with a largest difference of 0.27 mm.
6. **Date.** The Japanese application was filed in February 1987. Pentax's manual carries a 1987 copyright, and a lens database gives 1987 as the first year of production [2].

The section drawing is weaker evidence than its close fit suggests. The page that shows it names no source, and the drawing may itself have been made from the patent. The link is therefore called probable, not confirmed.

All four examples in the patent have 13 elements in 9 groups and nearly the same zoom range, so the count alone cannot choose between them. The section can:

| Example | RMS difference from the section | Largest difference |
| ------- | ------------------------------: | -----------------: |
| 1       |                         0.12 mm |            0.27 mm |
| 3       |                         0.55 mm |            1.04 mm |
| 2       |                         1.00 mm |            3.09 mm |
| 4       |                         1.19 mm |            3.17 mm |

### Production Lens

| Property              | Production lens         | Example 1       |
| --------------------- | ----------------------- | --------------- |
| Focal length          | 70–210 mm [1]           | 72.30–203.49 mm |
| Maximum aperture      | f/4–5.6 [1]             | f/3.9–5.7       |
| Smallest aperture     | f/32–45 [1]             | not stated      |
| Closest focus         | 1.1 m [1]               | infinity only   |
| Largest magnification | 0.25x [1]               | not stated      |
| Filter thread         | 49 mm [1]               | not stated      |
| Size and weight       | 71 × 98.5 mm, 555 g [1] | not stated      |
| Diaphragm blades      | 9 [2]                   | not stated      |
| Production years      | 1987–1991 [2]           | not stated      |

The blade count and the production years come from the lens database, not from Pentax.

## Optical Architecture

The lens has three groups with positive, negative and positive power. The patent contrasts this layout with the older four-group zoom, which keeps its length fixed while zooming. Here all three groups move and the lens grows toward the long end, so it can be short when it is set to 70 mm. G2 and G3 share the zoom action almost equally: from wide to long, the magnification of G2 rises 1.74 times and that of G3 1.62 times.

| Group | Elements                     | Focal length | Task                                                                       |
| ----- | ---------------------------- | -----------: | -------------------------------------------------------------------------- |
| G1    | L1, L2, L3                   |    +100.8 mm | Collects the light. Moves forward in zooming, and for focus in this model. |
| G2    | L4 + L5, L6 + L7             |     −30.1 mm | Diverges the light. Moves in zooming.                                      |
| G3    | L8, L9 + L10, L11, L12 + L13 |     +33.2 mm | Forms the image. Moves in zooming.                                         |

The patent splits G3 into three parts. The front part, L8 to L10, has a focal length of +47.9 mm. The middle part is L11 alone, at +54.1 mm. The rear part is the doublet L12 + L13, at −41.2 mm. Placing negative power behind the positive parts pulls the image forward and shortens the lens.

At the long end the distance from the front surface to the image is 174.9 mm, or 0.86 times the focal length.

### Zoom Movement

|                         |      Wide |    Middle |      Long |
| ----------------------- | --------: | --------: | --------: |
| Focal length            |  72.30 mm | 135.00 mm | 203.49 mm |
| Aperture                |     f/3.9 |     f/4.7 |     f/5.7 |
| Space between G1 and G2 |   2.00 mm |  20.86 mm |  26.67 mm |
| Space between G2 and G3 |  21.39 mm |   8.92 mm |   0.69 mm |
| Back focus              |  39.88 mm |  51.88 mm |  68.36 mm |
| Front surface to image  | 142.43 mm | 160.82 mm | 174.88 mm |

These three positions are printed in the patent. From wide to long, G1 moves forward by 32.5 mm and G3 by 28.5 mm. G2 first moves back slightly and then forward, ending 7.8 mm ahead of its starting point.

The 14 positions between the printed ones are calculated. The back focus follows a smooth curve through the three printed values, and the two group spaces are then solved for the focal length with the image plane fixed. The image stays within 0.02 mm of that plane across the range. The true path of Pentax's zoom cams is not published.

## Element-by-Element Analysis

The focal lengths below are for each element alone in air. The glass names are catalog equivalents of the printed index and Abbe number. The patent names no supplier.

### L1 — Positive Meniscus

nd = 1.48749, νd = 70.2. Glass: S-FSL5 (OHARA equivalent). f = +177.2 mm.

L1 is the first converging element of G1. Its rear surface is almost flat. Sharing the group's power between L1 and L3 keeps the curves of both moderate, and the low dispersion of the glass limits the color that G1 creates.

### L2 — Negative Meniscus

nd = 1.80518, νd = 25.4. Glass: S-TIH6 (OHARA equivalent). f = −185.1 mm.

L2 is the only negative element in G1. Its high dispersion balances the color of the two positives, so it needs only weak power. It is separated from L3 by a thin air space of 0.15 mm. The two facing surfaces have nearly equal curves and are drawn touching at the rim.

### L3 — Biconvex Positive

nd = 1.49700, νd = 81.6. Glass: S-FPL51 (OHARA equivalent), ED class. f = +101.6 mm.

L3 is the strongest element of G1. The patent says that one or both positives of this group can use a glass of extraordinary partial dispersion, as its examples do, to reduce lateral color further. It does not name the element. L3 has the index and Abbe number of an ED glass, so it is taken to be that element. Pentax's manual prints "ED" after the names of other lenses but not after this one, so the lens is not described as an ED lens here.

### L4 and L5 — Cemented Negative Doublet

- **L4, Biconcave Negative.** nd = 1.77250, νd = 49.6. Glass: S-LAH66 (OHARA equivalent). f = −39.3 mm.
- **L5, Positive Meniscus.** nd = 1.80518, νd = 25.4. Glass: S-TIH6 (OHARA equivalent). f = +105.2 mm.

The pair has a focal length of −61.5 mm and supplies about half of the negative power of G2. L5 corrects the color of L4.

### L6 and L7 — Cemented Negative Doublet

- **L6, Biconcave Negative.** nd = 1.74320, νd = 49.3. Glass: S-LAM60 (OHARA equivalent). f = −26.4 mm.
- **L7, Positive Meniscus.** nd = 1.80518, νd = 25.4. Glass: S-TIH6 (OHARA equivalent). f = +45.7 mm.

This pair has a focal length of −62.6 mm, close to that of the first. L6 has the strongest power of any element in the lens. The patent uses two doublets where a conventional zoom group has three elements. It says that three elements leave spherical aberration in short-wavelength light overcorrected at the wide end and undercorrected at the long end. The curved joints at surfaces 8 and 11 are there to balance that error through the zoom range.

### L8 — Biconvex Positive

nd = 1.74320, νd = 49.3. Glass: S-LAM60 (OHARA equivalent). f = +57.8 mm.

L8 receives the diverging light from G2 and begins to converge it. Most of its power is on the rear surface.

### L9 and L10 — Cemented Positive Doublet

- **L9, Biconvex Positive.** nd = 1.48749, νd = 70.2. Glass: S-FSL5 (OHARA equivalent). f = +35.6 mm.
- **L10, Biconcave Negative.** nd = 1.80518, νd = 25.4. Glass: S-TIH6 (OHARA equivalent). f = −35.4 mm.

The two powers almost cancel, which leaves the doublet at +451 mm. It adds little convergence. Its strongly curved joint, between glasses that differ widely in index and dispersion, corrects spherical aberration and color for G3.

### L11 — Biconvex Positive

nd = 1.64769, νd = 33.8. Glass: SF2 (Schott equivalent). f = +54.1 mm.

L11 stands alone between two long air spaces of about 17 mm each. The patent sets limits for both. If L11 sits too close to the front part, spherical aberration is undercorrected. If it sits too far back, spherical aberration is overcorrected and the rear doublet cannot compensate without disturbing lateral color.

### L12 and L13 — Cemented Negative Meniscus

- **L12, Biconcave Negative.** nd = 1.78590, νd = 44.2. Glass: S-LAH51 (OHARA equivalent). f = −27.1 mm.
- **L13, Biconvex Positive.** nd = 1.59270, νd = 35.3. Glass: S-FTM16 (OHARA equivalent). f = +85.6 mm.

The front surface has a radius of 23 mm, the shortest in the lens, and is hollow toward the subject. The doublet has a focal length of −41.2 mm. It shortens the back focus and corrects the lateral color left by the elements ahead of it.

## Glass Selection

The patent prints d-line index and Abbe number for each element.

| Equivalent glass |      nd |   νd | Used in         | Use                                      |
| ---------------- | ------: | ---: | --------------- | ---------------------------------------- |
| S-FSL5 (OHARA)   | 1.48749 | 70.2 | L1, L9          | Low-dispersion positives                 |
| S-FPL51 (OHARA)  | 1.49700 | 81.6 | L3              | ED-class positive of G1                  |
| S-TIH6 (OHARA)   | 1.80518 | 25.4 | L2, L5, L7, L10 | High-dispersion partner in G1, G2 and G3 |
| S-LAH66 (OHARA)  | 1.77250 | 49.6 | L4              | High-index negative                      |
| S-LAM60 (OHARA)  | 1.74320 | 49.3 | L6, L8          | High-index negative and positive         |
| SF2 (Schott)     | 1.64769 | 33.8 | L11             | Middle positive of G3                    |
| S-LAH51 (OHARA)  | 1.78590 | 44.2 | L12             | Rear negative                            |
| S-FTM16 (OHARA)  | 1.59270 | 35.3 | L13             | Rear positive                            |

The color plots in Figs. 2–4 were used to choose between catalog glasses with the same index and Abbe number. With the glasses above, the C-line focus on the axis agrees with the plots to 0.015 mm at all three positions. The g-line focus agrees to 0.02 mm at the wide end and 0.05 mm in the middle. At the long end it lies 0.41 mm behind the d-line focus, against 0.49 mm in the plot. The equivalents therefore describe the color well, but they do not prove which melts Pentax used.

## Conditional Expressions

The patent gives eight numbered conditions and prints the values for each example. All are recalculated here from the printed surfaces and agree with the printed figures. In the table, fS is the focal length at the wide end, and fIII1 and fIII2 are the focal lengths of the front and middle parts of G3.

| Condition                   | Limits       | Example 1 |
| --------------------------- | ------------ | --------: |
| (1) fI / fS                 | 1.3 to 1.5   |     1.394 |
| (2) \|fII\| / fS            | 0.37 to 0.45 |     0.417 |
| (3) fIII / fS               | 0.4 to 0.5   |     0.459 |
| (4) (ν1 + ν3) / 2           | above 70     |      75.9 |
| (4) ν2                      | below 40     |      25.4 |
| (5) (n4 + n5 + n6 + n7) / 4 | above 1.73   |     1.782 |
| (6) r8 / fS                 | 0.4 to 0.7   |     0.531 |
| (6) r11 / fS                | 0.4 to 0.6   |     0.450 |
| (7) fIII / fIII1            | 0.6 to 0.8   |     0.692 |
| (7) fIII / fIII2            | 0.5 to 0.7   |     0.613 |
| (8) d17 / fS                | 0.1 to 0.35  |     0.236 |
| (8) d19 / fS                | 0.1 to 0.35  |     0.239 |

Conditions (1) to (3) set the balance between a short lens and strong surfaces. Condition (4) controls lateral color at the long end. Condition (5) calls for high-index glass in G2, and condition (6) shapes its two cemented joints. Conditions (7) and (8) set the powers and spacing inside G3.

## Focus Mechanism

The patent prints spacings for infinity only and does not say which group focuses. The near positions in this model are calculated.

Each possible focusing group was tested at Pentax's closest distance of 1.1 m, measured from subject to film, at the long end:

| Group that moves    | Magnification at 1.1 m |
| ------------------- | ---------------------: |
| G1                  |                 0.250x |
| G2                  |                 0.145x |
| G3                  |                 0.157x |
| Whole lens          |                 0.418x |
| Pentax's manual [1] |                  0.25x |

Only G1 gives Pentax's figure, so the model focuses with G1. G2 would also need 3.2 mm of forward movement at the wide end, where the space ahead of it is only 2.0 mm.

|                                     |     Wide |   Middle |     Long |
| ----------------------------------- | -------: | -------: | -------: |
| Space between G1 and G2 at infinity |  2.00 mm | 20.86 mm | 26.67 mm |
| Same space at 1.1 m                 | 14.01 mm | 33.14 mm | 39.17 mm |
| Movement of G1                      | 12.01 mm | 12.28 mm | 12.50 mm |
| Magnification at 1.1 m              |   0.086x |   0.163x |   0.250x |

The required movement differs by 0.5 mm between the ends of the zoom range. A front group with a simple focusing thread would not hold focus exactly while zooming. Pentax's manual warns users of its F-series zooms that focus may shift slightly when the zoom ring is turned, and tells them to check focus again [1].

The movement of G1 also shortens the focal length. At the long end it falls from 203.5 mm at infinity to about 155 mm at 1.1 m.

## Aspherical Surfaces

None. All 22 surfaces are spherical.

## Iris and Clear Apertures

The patent neither draws nor mentions a diaphragm. The iris is placed 2.0 mm behind surface 17, where the published section draws it at both ends of the zoom range. It moves with G3. The patent's astigmatism plots support this position: the middle of the beam, as limited by the lens edges, follows the plotted curves to 0.009 mm RMS. The plots alone would allow any position from about 1 to 8.5 mm behind that surface.

The clear radii are measured from Fig. 1, which shows the lens at the wide end. They agree with the published section within 0.4 mm. Fig. 1 draws surfaces 4 and 5 meeting at the rim, and also surfaces 9 and 10. Surfaces 9 and 10 are set to 11.95 mm so that the glass nearly touches there without overlapping. Beyond that, flat lands carry both faces out to the square edges the figure draws, at 12.7 and 12.8 mm.

With these radii the lens edges leave the stated aperture free at every zoom position, and the full 35 mm frame is covered. Wide open, the extreme corner receives about 71% of the light beam at the wide end, 74% in the middle and 76% at the long end. These figures count only the light cut off by the lens edges.

## Model Scope and Limitations

- The link to the production lens is probable. The factory prescription is not published.
- Radii, spacings, glass values, three zoom positions and the back focus are printed. The intermediate zoom positions, the near-focus positions, the iris position and the clear radii are not.
- The patent's range is 72.30 to 203.49 mm at f/3.9 to f/5.7. It is kept as printed and is not stretched to the marked 70–210 mm and f/4–5.6.
- Calculated and printed values agree closely. The focal lengths are 72.304, 134.979 and 203.527 mm, and the back focus is within 0.009 mm of the printed value at all three positions.

## Sources

1. Asahi Optical, _SMC Pentax-F Interchangeable Lenses_, instruction manual, copyright 1987, pp. 14, 19, 24 and 25: https://allphotolenses.com/public/files/pdfs/2d81179e3709a8c6779400d2b56e44e6.pdf
2. All Photo Lenses, "SMC Pentax-F ZOOM 70-210 mm f/4-5.6", with production years, blade count and an uncredited section drawing: https://allphotolenses.com/lenses/item/c_374.html
3. US 4,871,241 A, _Compact Zoom Lens System_, Asahi Kogaku Kogyo, October 3, 1989: https://patents.google.com/patent/US4871241A/en

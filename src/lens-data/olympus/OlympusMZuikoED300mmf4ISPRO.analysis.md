# OLYMPUS M.ZUIKO DIGITAL ED 300mm f/4 IS PRO

## Patent Reference and Design Identification

**Patent:** US 10,107,992 B2\
**Inventors:** Yasuji Ogata, Akiko Naito, Kento Hara\
**Assignee:** Olympus Corporation\
**Title:** Telephoto Lens and Image Pickup Apparatus Using the Same\
**Application Number:** 14/842,247\
**Filed:** 1 September 2015. The earliest of five Japanese priority applications, JP 2014-212600, dates from 17 October 2014.\
**Granted:** 23 October 2018. The application was published as US 2016/0109690 A1 on 21 April 2016.\
**Example details:** surface table in columns 26–27, section in Fig. 2B, aberration plots in Figs. 5E–5H, condition values in columns 29–30.

Olympus announced this lens in Japan on 6 January 2016, and Digital Camera Watch gave 26 February 2016 as the planned on-sale date. It is a 300 mm f/4 for Micro Four Thirds with 17 elements in 10 groups. The maker counts three Super ED elements, three HR (high refractive index) elements and one E-HR (extra-high refractive index) element. [Digital Camera Watch, announcement](https://dc.watch.impress.co.jp/docs/news/737678.html) · [Digital Camera Watch, interview](https://dc.watch.impress.co.jp/docs/news/interview_dcm/744033.html) · [OM SYSTEM specifications](https://jp.omsystem.com/product/lens/single/pro/300_4ispro/spec.html)

The patent prints six telephoto designs. Example 4 is a strong match for the production lens:

1. **Construction.** Example 4 has 17 elements in 10 groups with seven cemented pairs, as the maker's section shows. Examples 2 and 5 have 18 elements and Example 6 has 19. Only Examples 1 and 3 share the count.
2. **Section drawing.** With one scale and one offset, 27 surface vertices of Example 4 fall on Olympus's section with an RMS error of 0.15 mm and a worst error of 0.29 mm. Example 3 gives 0.43 mm and Example 1 gives 1.03 mm.
3. **Special glass.** The three elements marked Super ED are L3, L4 and L10, and these are the three elements printed with the lowest dispersion, νd 94.93. The three marked HR are L11, L15 and L17, all printed at nd 1.92286.
4. **Barrel size.** At the scale of Example 4, the barrel in the drawing measures about 280 mm to the mount and 92 mm across. The maker gives 280 mm with the hood extended and 92.5 mm.
5. **Close focus.** The patent's near state is at 1.4 m, and the prescription gives 0.237× there. The maker gives 1.4 m and 0.24×.
6. **People.** In the launch interview, 原 健人 (Hara) of Olympus's optical design department answers the questions about the optics. The patent names Kento Hara as an inventor.

[OM SYSTEM feature page with the section drawing](https://jp.omsystem.com/product/lens/single/pro/300_4ispro/feature.html) · [Patent](https://patents.google.com/patent/US10107992B2/en)

Two differences remain, so the example should not be read as the exact factory prescription:

- The maker marks L12 as the E-HR element. Example 4 prints an ordinary index of 1.618 for it.
- Some faces are drawn with a weaker curve than the table gives. The rear of L5 is drawn at a radius of about 273 mm against 220.1 mm, the front of L13 at about 46 mm against 35.6 mm and its rear at about 58 mm against 47.7 mm. The rear of L15 is drawn with a stronger one, about 64 mm against 79.5 mm. At the rims used here, these differences change the depth of a face by 0.35 mm at most.

The maker's section also draws most of the glass larger than the patent figure does, by about 2.5 mm in radius at L5 and up to 3 mm at L17. The rims here follow the patent figure.

The prescription is used at the patent's own size. It has a focal length of 291.00 mm at f/4.08 and covers 4.27° across an image circle of 21.64 mm. The 300 mm and f/4 in the name are the marketed values. The maker's 4.1° angle of view is what a true 300 mm lens gives on the same image circle.

Olympus lists nine blades with a circular opening, apertures from f/4 to f/22, a 77 mm filter thread and a 1.4 m closest focus. [OM SYSTEM specifications](https://jp.omsystem.com/product/lens/single/pro/300_4ispro/spec.html)

## Optical Architecture

This is a five-group telephoto with the power order positive, negative, positive, negative, positive. The front vertex stands 244.0 mm ahead of the image, 0.84 times the focal length. All surfaces are spherical.

| Group | Elements | Focal length | Task                                                               |
| ----- | -------- | -----------: | ------------------------------------------------------------------ |
| G1    | L1–L7    |    +127.5 mm | Fixed. Converges the beam and carries most of the color correction |
| G2    | L8–L9    |     −47.3 mm | Moves for focus                                                    |
| G3    | L10      |     +58.0 mm | Fixed. Converges the beam onto G4                                  |
| G4    | L11–L13  |     −18.3 mm | Moves sideways for stabilization                                   |
| G5    | L14–L17  |     +30.5 mm | Fixed. Forms the image                                             |

The patent divides G1 into three sub-units. SU1 is the front singlet L1. A 46 mm air space follows, and the beam narrows across it to about three quarters of its entrance height. SU2 is the pair of cemented doublets L2–L3 and L4–L5. It has almost no net power of its own and corrects the spherical aberration and color of L1. SU3 is the doublet L6–L7, which converges the beam again and works on the remaining secondary spectrum. (Columns 3–7.)

The patent keeps SU1 to one or two single lenses to save weight and cost, and the interview gives weight and balance as the reasons for the single front element. A singlet keeps the front of the lens light, where a cemented group would add weight. [Digital Camera Watch, interview](https://dc.watch.impress.co.jp/docs/news/interview_dcm/744033.html)

The iris stands between G1 and G2. The patent prefers this place because the iris can stay fixed, its mechanism is simple and the lens stays slim. By the time the beam reaches G2 it has narrowed to 27% of its entrance height. That ratio is the patent's condition 17, and it is the reason the focusing and stabilizing groups can be small.

## Element-by-Element Analysis

### L1 · Positive Meniscus, convex to the object

nd = 1.48749, νd = 70.23. Glass: S-FSL5 (OHARA). f = +222.99 mm.

L1 is by far the largest element, with a clear radius of 36.6 mm. It does one job: it starts the convergence so that everything behind the long air space can be smaller. Its own focal length is 0.77 times that of the whole lens. The patent keeps this power moderate because a stronger front unit would add high-order spherical aberration.

### L2 and L3 · First Cemented Doublet

- **L2, negative meniscus:** nd = 1.73400, νd = 51.47. Glass: S-LAL59 (OHARA). f = −123.84 mm.
- **L3, positive meniscus:** nd = 1.43875, νd = 94.93. Glass: S-FPL53 (OHARA). f = +129.59 mm. Super ED element.

The two powers nearly cancel, and the doublet as a whole has a focal length of about −2,000 mm. Its value lies in the cemented face between them. An index step of 0.295 at a strong curve corrects spherical aberration, and the very low dispersion of L3 corrects color. The patent asks for a low-dispersion glass with anomalous dispersion in this position (condition 15A).

### L4 and L5 · Second Cemented Doublet

- **L4, biconvex positive:** nd = 1.43875, νd = 94.93. Glass: S-FPL53 (OHARA). f = +97.51 mm. Super ED element.
- **L5, biconcave negative:** nd = 1.80610, νd = 40.92. Glass: S-LAH53 (OHARA). f = −99.49 mm.

This doublet reverses the order, positive first, and again has little net power, with a focal length of about +1,290 mm. The index step at the cemented face is larger still, 0.367. The patent asks for the same kind of anomalous low-dispersion glass in L4 (condition 16A). The rear of L5 is the face that differs most from Olympus's drawing in radius.

### L6 and L7 · Third Cemented Doublet

- **L6, negative meniscus:** nd = 1.73400, νd = 51.47. Glass: S-LAL59 (OHARA). f = −111.24 mm.
- **L7, biconvex positive:** nd = 1.54814, νd = 45.79. Glass: S-TIL1 (OHARA). f = +67.26 mm.

This is the first doublet with real power, +175.4 mm. The positive element here has a lower Abbe number than the negative one, the opposite of the usual achromat. The patent explains the choice. A more dispersive glass also has a larger partial dispersion, which lets this doublet correct the secondary spectrum that SU1 and SU2 leave (condition 4).

### L8 and L9 · Focusing Doublet

- **L8, biconvex positive:** nd = 1.80810, νd = 22.76. Glass: S-NPH1 (OHARA). f = +107.81 mm.
- **L9, biconcave negative:** nd = 1.71300, νd = 53.87. Glass: S-LAL8 (OHARA). f = −32.75 mm.

The pair forms the whole second group, with a focal length of −47.34 mm. It is only 2.9 mm thick on the axis and 21 mm across. The strongly dispersive L8 corrects the color of L9, so that color changes little as the pair moves.

### L10 · Biconvex Positive

nd = 1.43875, νd = 94.93. Glass: S-FPL53 (OHARA). f = +57.99 mm. Super ED element.

L10 is the third group by itself. It converges the beam onto the stabilizing group so that G4 can be small. With a glass of such low dispersion, one element can do this without a partner to correct its color.

### L11, L12 and L13 · Stabilizing Group

- **L11, biconvex positive:** nd = 1.92286, νd = 20.88. Glass: E-FDS1 (HOYA). f = +51.61 mm. HR element.
- **L12, biconcave negative:** nd = 1.61800, νd = 63.40. Glass: PCD4 (HOYA). f = −26.46 mm. Marked E-HR by the maker.
- **L13, biconcave negative:** nd = 1.69680, νd = 55.53. Glass: S-LAL14 (OHARA). f = −29.12 mm.

G4 has the shortest focal length of the five groups, −18.32 mm. L11 and L12 form a cemented achromat, and L13 shares the negative power. The two hollow faces between L12 and L13 meet at the edge in the patent's figure. They end at a clear radius of 10.2 mm here, where they fill 98% of the 3.96 mm air space.

L12 is the unresolved element. The maker's drawing gives it the E-HR color, but 1.618 is the lowest index in this group. The production lens may use a different glass there.

### L14 and L15 · First Rear Doublet

- **L14, biconvex positive:** nd = 1.74951, νd = 35.33. Glass: S-NBH51 (OHARA). f = +23.01 mm.
- **L15, negative meniscus:** nd = 1.92286, νd = 20.88. Glass: E-FDS1 (HOYA). f = −36.69 mm. HR element.

L14 is the strongest positive element. L15 has a very high partial dispersion, which the patent uses to correct lateral color at the blue end of the spectrum (condition 8).

### L16 and L17 · Second Rear Doublet

- **L16, biconvex positive:** nd = 1.59551, νd = 39.24. Glass: S-TIM8 (OHARA). f = +32.23 mm.
- **L17, negative meniscus:** nd = 1.92286, νd = 20.88. Glass: E-FDS1 (HOYA). f = −75.58 mm. HR element.

The second doublet repeats the pattern of the first. The patent uses two positive elements in this group because that helps correct coma and chromatic aberration. Both doublets put the positive element first, which keeps the off-axis rays close to square on the cemented faces.

## Glass Identification and Selection

The patent prints d-line indices and Abbe numbers without glass names. Each pair matches a catalog glass within 0.00001 in index and 0.02 in Abbe number. The names describe glasses with the printed values, and the patent does not say who supplied them.

| Glass           | nd / νd         | Elements      | Role                                  |
| --------------- | --------------- | ------------- | ------------------------------------- |
| S-FPL53 (OHARA) | 1.43875 / 94.93 | L3, L4, L10   | Super ED positives                    |
| E-FDS1 (HOYA)   | 1.92286 / 20.88 | L11, L15, L17 | HR elements with very high dispersion |
| S-LAL59 (OHARA) | 1.73400 / 51.47 | L2, L6        | Negative halves of two front doublets |
| S-FSL5 (OHARA)  | 1.48749 / 70.23 | L1            | Light front crown                     |
| S-LAH53 (OHARA) | 1.80610 / 40.92 | L5            | High-index partner of L4              |
| S-TIL1 (OHARA)  | 1.54814 / 45.79 | L7            | Dispersive positive ahead of the iris |
| S-NPH1 (OHARA)  | 1.80810 / 22.76 | L8            | Corrects the color of L9              |
| S-LAL8 (OHARA)  | 1.71300 / 53.87 | L9            | Focusing negative                     |
| PCD4 (HOYA)     | 1.61800 / 63.40 | L12           | Stabilizing negative                  |
| S-LAL14 (OHARA) | 1.69680 / 55.53 | L13           | Stabilizing negative                  |
| S-NBH51 (OHARA) | 1.74951 / 35.33 | L14           | Strong rear positive                  |
| S-TIM8 (OHARA)  | 1.59551 / 39.24 | L16           | Rear positive                         |

The patent's own numbers support two of these choices. It prints a partial dispersion ratio θgF of 0.639 for the negative elements of the rear group, and E-FDS1 has 0.6390. The aberration plots support the whole set. Figs. 5E and 5H plot three lines, and the key beside Fig. 4 gives them as 587.56 nm (d), 656.27 nm (C) and 435.84 nm (g). The table compares the plotted C and g curves with the values calculated from the catalog glasses.

| Distance from the d-line                        | C, plotted | C, calculated | g, plotted | g, calculated |
| ----------------------------------------------- | ---------: | ------------: | ---------: | ------------: |
| Focus near the axis (Fig. 5E)                   |   0.034 mm |      0.035 mm |   0.020 mm |      0.021 mm |
| Focus at full aperture (Fig. 5E)                |   0.049 mm |      0.050 mm |   0.038 mm |      0.039 mm |
| Image height, largest value (Fig. 5H)           | −0.0011 mm |    −0.0011 mm |  0.0021 mm |     0.0022 mm |
| Image height at the edge of the field (Fig. 5H) | −0.0005 mm |    −0.0005 mm |       0 mm |          0 mm |

## Focus Mechanism

Only the second group moves. The cemented pair L8–L9 travels 16.84 mm toward the image between infinity and 1.4 m, always in the same direction. The barrel keeps its length.

| Spacing          |  Infinity |     1.4 m |
| ---------------- | --------: | --------: |
| Iris to L8 (d12) | 20.300 mm | 37.137 mm |
| L9 to L10 (d15)  | 23.990 mm |  7.153 mm |
| Sum              | 44.290 mm | 44.290 mm |

The patent prints these two columns. It does not say where the 1.4 m is measured from, but the printed spacings focus at 1,400.07 mm from the image plane, which settles the question. The magnification is 0.237×, and the focal length shortens to 234.7 mm.

The 15 positions between the two printed ones are calculated. Each keeps the image on the fixed image plane, and between positions the image stays within 0.02 mm of it. A straight line between the two printed columns would put the image as much as 4.6 mm off that plane at the marked distances.

The interview adds that the group sits behind the iris to keep it small, that its negative lens is ground very thin at the center, and that a stepping motor with a lead screw drives it. [Digital Camera Watch, interview](https://dc.watch.impress.co.jp/docs/news/interview_dcm/744033.html)

## Chromatic Correction Strategy

A 291 mm lens magnifies the color error of its front group, so most of the correction happens there. The scheme has three steps:

1. **Low dispersion where the beam is wide.** L3 and L4 carry the positive power of SU2 in glass with νd 94.93. The patent asks for anomalous dispersion in both, so that the correction reaches the secondary spectrum as well as the primary color.
2. **A dispersive positive ahead of the iris.** L7 removes part of the secondary spectrum left by the front elements.
3. **Dispersive negatives near the image.** L15 and L17 correct lateral color. The beam is thin there, so they do this with little effect on axial color.

The maker describes the parts the same way. The Super ED glass reduces axial color fringing, and the HR elements mainly correct lateral color. [Digital Camera Watch, interview](https://dc.watch.impress.co.jp/docs/news/interview_dcm/744033.html)

## Image Stabilization

The patent moves the whole fourth group, L11 to L13, at right angles to the optical axis (column 22). The strong rear group behind it multiplies the effect of the shift, so a small movement of G4 is enough. The patent prints no shift distance or corrected angle for this example, and the model leaves the group centered.

The maker rates the lens stabilizer at four stops, and at six stops when it works together with the stabilizer of a compatible body. [OM SYSTEM specifications](https://jp.omsystem.com/product/lens/single/pro/300_4ispro/spec.html)

## Conditional Expressions

The patent lists 20 numbered conditions and prints the values for each example. Example 4 meets all of them. Conditions 15 and 16 appear in several versions with the same limits and the same value.

| No. | Condition                                         | Example 4 | What it limits                     |
| --- | ------------------------------------------------- | --------: | ---------------------------------- |
| 1   | 0.4 < d(SU1 to SU2) / d(G1) < 0.8                 |     0.483 | Air space behind the front element |
| 2   | 0.4 < f(SU1) / f < 1.0                            |     0.766 | Power of L1                        |
| 3   | 4 < f(SU1) / air space < 15                       |     4.850 | Beam height at SU2                 |
| 4   | 16 < lowest νd of a positive lens in SU3 < 55     |     45.79 | Secondary spectrum (L7)            |
| 5   | 0.35 < f(SU3) / f < 1                             |     0.603 | Power of L6–L7                     |
| 6   | 0.42 < d(G1) / total length < 0.52                |     0.480 | Length of the first group          |
| 7   | 1 < d(L1 to iris) / d(G1) < 1.2                   |     1.030 | Iris directly behind G1            |
| 8   | 0.60 < lowest θgF of a negative lens in G5 < 0.68 |     0.639 | Blue lateral color (L15, L17)      |
| 9   | 0.05 ≤ f(G5) / f ≤ 0.15                           |     0.105 | Power of the rear group            |
| 10  | 0.65 < total length / f < 0.95                    |     0.838 | Telephoto ratio                    |
| 11  | 0.4 < f(G1) / f < 0.5                             |     0.438 | Power of the first group           |
| 12  | −0.25 < f(G2) / f < −0.1                          |    −0.163 | Focus travel                       |
| 13  | 0.1 < f(G3) / f < 0.3                             |     0.199 | Beam size at G4                    |
| 14  | −0.1 < f(G4) / f < −0.03                          |    −0.063 | Stabilizer sensitivity             |
| 15  | 85 < νd of L3 < 100                               |     94.93 | Color of the first doublet         |
| 16  | 70 < νd of L4 < 100                               |     94.93 | Color of the second doublet        |
| 17  | 0.2 < axial ray height at G2 / at L1 < 0.32       |     0.271 | Size of the focusing group         |
| 18  | 0.55 < axial ray height at SU2 / at L1 < 0.85     |     0.749 | Size of the doublets               |
| 19  | 75 < lowest νd of a positive lens in SU2 < 100    |     94.93 | Anomalous glass in L3 and L4       |
| 20  | 0.42 < d(SU1 to SU2) / d(SU1 to SU3) < 0.75       |     0.483 | Position of the doublets           |

Conditions 1 and 20 have the same printed value for every example. The text defines condition 20 with the distance from L1 to the front of SU3, which gives 0.527 for Example 4. The printed 0.483 divides by the length of the first group, as condition 1 does. Both values lie inside the limits.

## What Is Printed and What Is Calculated

- **Printed:** every radius, thickness, index and Abbe number, the iris position, the spacings at infinity and 1.4 m, and the 0.80 mm gap in front of the image.
- **Read from Fig. 2B:** the clear radii, to about 0.15 mm. The patent gives none in numbers.
- **Calculated:** the iris radius of 15.22 mm, which follows from f/4.08, and the 15 focus positions between the printed ones. Fig. 2B draws the iris opening at about 15.05 mm.
- **Inferred:** the 4 mm plate behind the lens stands for the camera's filters and cover glass. The patent describes such a plate in general terms but does not name it in the table. It is traced but not drawn.

With these radii, about 85% of the full beam for that angle reaches the corner of the picture at f/4.08 and infinity. The natural falloff toward the corner comes on top of this.

## Sources

- Yasuji Ogata, Akiko Naito and Kento Hara, _Telephoto Lens and Image Pickup Apparatus Using the Same_, US 10,107,992 B2, Example 4. [Patent](https://patents.google.com/patent/US10107992B2/en)
- OM SYSTEM, _M.ZUIKO DIGITAL ED 300mm F4.0 IS PRO_, specifications: construction, angle of view, blades, smallest aperture, filter, closest focus, magnification and stabilizer ratings. [Japanese product page](https://jp.omsystem.com/product/lens/single/pro/300_4ispro/spec.html)
- OM SYSTEM, _M.ZUIKO DIGITAL ED 300mm F4.0 IS PRO_, features and section drawing with the Super ED, HR and E-HR elements marked. [Japanese product page](https://jp.omsystem.com/product/lens/single/pro/300_4ispro/feature.html)
- Digital Camera Watch, announcement of the lens, 6 January 2016. [Article in Japanese](https://dc.watch.impress.co.jp/docs/news/737678.html)
- Digital Camera Watch, interview with the lens's developers, 19 February 2016: planned on-sale date, front singlet, special glass, focusing group. [Article in Japanese](https://dc.watch.impress.co.jp/docs/news/interview_dcm/744033.html)

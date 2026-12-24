# SAMSUNG 50-200mm f/4-5.6 ED OIS

## Patent Reference and Design Identification

**Patent:** US 2011/0157719 A1\
**Application Number:** 12/942,231\
**Title:** Zoom Lens and Photographing Apparatus Having the Same\
**Inventor:** Shuji Yoneyama\
**Assignee:** Samsung Electronics Co., Ltd.\
**Filed:** November 9, 2010, with Korean priority 10-2009-0131207 of December 24, 2009\
**Published:** June 30, 2011\
**Example details:** Fourth Embodiment, ¶0068–0071 and the design, zoom and near-distance tables on p. 5; Figures 7 and 8A–8C

The link between Embodiment 4 and Samsung's NX telephoto zoom is strong.

1. **Drawing.** The [section drawing published for version II](https://allphotolenses.com/public/files/optical/6f6f013262b7f97293501825ca92e5f5.jpg) of the lens shows the same 17 elements and the same iris position. Compared at 31 lens vertices and the iris, with one scale for the whole drawing, Embodiment 4 lies 0.21 mm RMS from it. Embodiment 3, the next closest, lies 0.49 mm away. The small drawing can be read to about 0.3 mm.
2. **ED elements.** Samsung lists two low-dispersion elements. The drawing shades two, and they are L3 and L9, the only two elements for which Embodiment 4 prints νd 81.6.
3. **Construction.** Embodiment 4 has 17 elements in 13 groups, as Samsung states. [Samsung service manual, p. 1-1](https://nxfiles.ydns.eu/files/Lens/Service-Manual/XL1014__LENS_ENG_121015_50-200mm.pdf)
4. **Mechanism.** The service manual shows separate barrels for the patent's subgroups. The barrel named 2-1 belongs to the stabilization module, and the barrel named 4-2 rides on the autofocus guide shafts. The patent shifts G21 against image blur and moves G42 to focus. [Service manual, pp. 3-3 and 3-5](https://nxfiles.ydns.eu/files/Lens/Service-Manual/XL1014__LENS_ENG_121015_50-200mm.pdf)
5. **Close focus and field.** The patent's near states lie 0.98 m from object to image, and the longest one gives 0.200×. Samsung lists 0.98 m and about 0.2×. The model's full field at the wide end is 31.4°, the figure Samsung gives.

Samsung introduced the lens with the NX10 camera in January 2010. [Digital Camera Watch, January 8, 2010](https://dc.watch.impress.co.jp/docs/news/341285.html) The first version, [OIS II](https://www.lenstip.com/1038-Samsung_NX_50-200_mm_f_4-5.6_ED_OIS_II-lens_specifications.html) and [OIS III](https://doc.moyo.ua/464685_1572276434.pdf) carry the same published optical figures.

The production lens takes 52 mm filters. Its seven-blade diaphragm has a circular opening and closes to f/22, and the closest focus is 0.98 m. The patent design runs from 51.9 to 193.2 mm and from f/4.12 to f/5.77, against the marked 50–200 mm and f/4–5.6. [Samsung service manual, p. 1-1](https://nxfiles.ydns.eu/files/Lens/Service-Manual/XL1014__LENS_ENG_121015_50-200mm.pdf)

## Optical Architecture

The lens is a positive–negative–positive zoom with a nearly afocal fourth group. All surfaces are spherical.

| Group | Elements | Focal length (mm) | Movement from wide to tele |
| :---- | :------- | ----------------: | :------------------------- |
| G1    | L1–L3    |           +134.65 | 56.5 mm toward the object  |
| G2    | L4–L7    |            −28.47 | fixed                      |
| G3    | L8–L11   |            +33.76 | 20.3 mm toward the object  |
| G4    | L12–L17  |      about +2,060 | 20.3 mm toward the object  |

G2 supplies the strong negative power that changes the magnification, and it does not move. ¶0053 gives the reason: the group carries the stabilization mechanism, which is heavy and needs wiring. Zooming toward tele draws G1 forward and brings G3 up behind G2. The iris sits 2.74 mm behind G3 and travels with it. G4 covers almost the same distance as G3, but the air between them is not constant. It narrows from 8.63 mm at the wide end to 6.98 mm at 80 mm and widens again to 8.67 mm at tele.

The patent divides G2 and G4 further. G21 (L4, L5) and G22 (L6, L7) are both negative, at −59.24 and −62.05 mm. G41 (L12, L13) is positive at +50.88 mm, G42 (L14, L15) negative at −47.04 mm, and G43 (L16, L17) has almost no power. The positive and negative parts of G4 nearly cancel, which leaves G42 strong enough to focus with a short movement.

A 2.8 mm filter plate, marked P in Figure 7, stands in front of the image plane. It belongs to the camera side of the design. The model traces it and does not count it among the 17 elements.

## Element-by-Element Analysis

Focal lengths are those of each element alone in air. The patent prints the indices and Abbe numbers and names no glass; the names below are HOYA catalog glasses with the same values.

### L1–L2 — Cemented Doublet C1

L1, negative meniscus: nd = 1.80518, νd = 25.5. Glass: FD60 (HOYA equivalent). f = −328.93 mm.\
L2, biconvex positive: nd = 1.48749, νd = 70.4. Glass: FC5 (HOYA equivalent). f = +189.61 mm.

The pair has a focal length of +444.2 mm, so it adds little power. Its main contribution is the dispersion of the dense flint L1, which offsets the colour of the two positive elements behind it. That matters most at the long end, where the front group sets the size of the colour error.

### L3 — Positive Meniscus, ED

nd = 1.49700, νd = 81.6. Glass: FCD1 (HOYA equivalent) — ED. f = +193.72 mm.

L3 carries most of the power of G1. With its very low dispersion it does so while adding little colour of its own.

### L4 — Biconcave Negative

nd = 1.83481, νd = 42.7. Glass: TAFD5G (HOYA equivalent). f = −27.34 mm.

L4 is the strongest negative element in G2. Nearly all its power is on the rear face, whose radius is 25.9 mm.

### L5 — Positive Meniscus

nd = 1.84666, νd = 23.8. Glass: FDS90 (HOYA equivalent). f = +51.85 mm.

L5 follows L4 across a narrow, nearly parallel air gap and offsets part of its power and colour. ¶0052 explains the arrangement: an air space between the two lenses helps to correct aberrations, and the negative lens stands in front so that it need not be made stronger. Two single lenses also keep the stabilizing group light.

### L6–L7 — Cemented Doublet C2

L6, biconcave negative: nd = 1.88300, νd = 40.8. Glass: TAFD30 (HOYA equivalent). f = −30.85 mm.\
L7, biconvex positive: nd = 1.84666, νd = 23.8. Glass: FDS90 (HOYA equivalent). f = +62.20 mm.

The doublet forms G22, at −62.05 mm. The two indices are close and the dispersions are far apart, so the cemented face acts mainly on colour.

### L8 — Biconvex Positive

nd = 1.83400, νd = 37.3. Glass: NBFD10 (HOYA equivalent). f = +42.40 mm.

L8 receives the diverging beam from G2 and begins to converge it. The high index keeps its curves shallow.

### L9 — Positive Meniscus, ED

nd = 1.49700, νd = 81.6. Glass: FCD1 (HOYA equivalent) — ED. f = +61.17 mm.

The second ED element stands 0.1 mm behind L8 and shares the positive power of G3 with it.

### L10–L11 — Cemented Doublet C3

L10, biconvex positive: nd = 1.48749, νd = 70.4. Glass: FC5 (HOYA equivalent). f = +33.48 mm.\
L11, biconcave negative: nd = 1.84666, νd = 23.8. Glass: FDS90 (HOYA equivalent). f = −18.66 mm.

The doublet is negative overall, at −49.20 mm. It corrects the colour and spherical aberration that L8 and L9 introduce. Its strongly curved rear face stands just ahead of the iris.

### L12–L13 — Cemented Doublet C4

L12, biconvex positive: nd = 1.74950, νd = 35.0. Glass: E-LAF7 (HOYA equivalent). f = +15.41 mm.\
L13, negative meniscus: nd = 1.83400, νd = 37.3. Glass: NBFD10 (HOYA equivalent). f = −22.19 mm.

This is G41, the positive front part of G4. The two Abbe numbers are nearly equal, so the 12.33 mm cemented face does little for colour. It works on the monochromatic aberrations through the index step of 0.08.

### L14 — Positive Meniscus

nd = 1.69895, νd = 30.1. Glass: E-FD15 (HOYA equivalent). f = +64.77 mm.

L14 is the positive half of the focusing group. Its higher dispersion offsets the colour of L15.

### L15 — Negative Meniscus

nd = 1.83481, νd = 42.7. Glass: TAFD5G (HOYA equivalent). f = −26.70 mm.

L15 supplies the power of the focusing group. ¶0042 explains the pairing: one positive and one negative lens keep chromatic aberration, spherical aberration and coma corrected while the group moves.

### L16 — Negative Meniscus

nd = 1.61800, νd = 63.4. Glass: PCD4 (HOYA equivalent). f = −53.43 mm.

L16 presents a deep concave face to the front. It stands well behind the iris, where it acts chiefly on the oblique beams.

### L17 — Biconvex Positive

nd = 1.80610, νd = 33.3. Glass: NBFD15 (HOYA equivalent). f = +58.46 mm.

L17 almost cancels the power of L16. Together they form G43, whose focal length is about −1,250 mm.

## Glass Identification and Selection

Figures 8A–8C plot the reference curves at 587.56 nm, so the printed indices are d-line values. All 17 pairs match HOYA catalog glasses to the printed precision. The match fixes a dispersion curve for each element. It does not show which supplier Samsung used.

| Elements    | HOYA catalog glass |      nd |   νd |
| :---------- | :----------------- | ------: | ---: |
| L1          | FD60               | 1.80518 | 25.5 |
| L2, L10     | FC5                | 1.48749 | 70.4 |
| L3, L9      | FCD1 (ED)          | 1.49700 | 81.6 |
| L4, L15     | TAFD5G             | 1.83481 | 42.7 |
| L5, L7, L11 | FDS90              | 1.84666 | 23.8 |
| L6          | TAFD30             | 1.88300 | 40.8 |
| L8, L13     | NBFD10             | 1.83400 | 37.3 |
| L12         | E-LAF7             | 1.74950 | 35.0 |
| L14         | E-FD15             | 1.69895 | 30.1 |
| L16         | PCD4               | 1.61800 | 63.4 |
| L17         | NBFD15             | 1.80610 | 33.3 |

The two ED elements stand in the two positive groups, G1 and G3, and each group pairs its low-dispersion positive elements with one dense flint. The patent does not use the term ED. The designation comes from Samsung's specification and the shaded section drawing.

## Focus Mechanism

Focusing is internal. Only G42 moves, toward the image, while G41 and G43 stay still, so the length of G4 does not change. ¶0041–0042 give the purpose: a light two-element group needs only a small drive, and the fixed groups on either side keep it clear of the zoom mechanism. Samsung's parts list shows a stepping motor in this barrel. [Service manual, p. 3-5](https://nxfiles.ydns.eu/files/Lens/Service-Manual/XL1014__LENS_ENG_121015_50-200mm.pdf)

The patent prints infinity and one near distance at three zoom positions.

| Value                         |            Wide |          Middle |           Tele |
| :---------------------------- | --------------: | --------------: | -------------: |
| Focal length at infinity (mm) |          51.909 |          80.123 |        193.211 |
| D23, infinity → near (mm)     |   1.696 → 3.063 |   1.696 → 4.248 | 1.696 → 12.983 |
| D27, infinity → near (mm)     | 14.826 → 13.459 | 14.826 → 12.273 | 14.826 → 3.538 |
| G42 travel (mm)               |           1.367 |           2.552 |         11.287 |
| Object to first surface (mm)  |         855.513 |         832.081 |        798.982 |
| Object to image (mm)          |           980.0 |           980.0 |          980.0 |
| Printed magnification         |          0.058× |          0.089× |         0.200× |

At the near distance the traced focal length falls from 51.9, 80.1 and 193.1 mm to 49.3, 72.3 and 125.8 mm.

The model has 20 zoom positions with 11 focus settings each. Three zoom positions, and the near setting at each of them, are printed. The rest are calculated. Between the printed positions G2 stays fixed, D31 follows a smooth curve through its three printed values, and D5 is set to hold the focus. The focus settings are calculated to hold the image on the same plane. Without them the image would drift by up to 1.7 mm at tele, halfway through the focus travel. The calculated positions describe one possible motion and do not record Samsung's own cams.

## Image Stabilization

¶0050 allows three choices for correcting image blur: shift G21, shift G22, or shift the whole of G2, each across the optical axis. ¶0051 prefers G21. It is small and light, and it stands far from G42, so the stabilizing and focusing drives have room. Samsung's service manual places the 2-1 lens barrel in the optical stabilization module. [Service manual, p. 3-3](https://nxfiles.ydns.eu/files/Lens/Service-Manual/XL1014__LENS_ENG_121015_50-200mm.pdf) The patent prints no shift distance for this embodiment, and the model keeps G21 centred.

## Conditional Expressions

The patent sets three conditions (¶0043–0049) and tabulates the values of each embodiment (¶0072). The traced design reproduces all three values for Embodiment 4.

| Expression | Condition               | Printed value | Traced value | Purpose                                      |
| :--------- | :---------------------- | ------------: | -----------: | :------------------------------------------- |
| 1          | −1.5 < f4-2 / fW < −0.2 |        −0.906 |       −0.906 | Balances focus travel against aberrations    |
| 2          | 0.3 < L4g / fW < 0.9    |         0.579 |        0.579 | Leaves room in G4 for focusing without bulk  |
| 3          | 0.4 < f1 / fT < 0.9     |         0.697 |        0.697 | Balances spherical aberration against length |

Here f4-2 is the focal length of G42, L4g the length of G4 on the axis, f1 the focal length of G1, and fW and fT the focal lengths at the wide and tele ends. Claim 3 prints the lower limit of Expression 1 without its minus sign. ¶0010 and ¶0043 print −1.5.

## Apertures, Field and Model Limits

The patent prints no clear diameters. The rims are read from Figure 7, whose heights are drawn about 10% larger than its lengths; the lens curves, the iris and the marked image height fix the height scale. The front group is 20.3 mm in semi-diameter, G2 about 10 mm, G3 9.2–11.2 mm, G41 and G42 7.8 mm and G43 10.9–11.5 mm.

Figure 7 ends five of the concave curves (surfaces 7, 10, 19, 26 and 28) inside the rim and finishes them with a flat edge. Taken literally, the edges at surfaces 7, 10 and 19 would block part of the axial beam at tele and miss the printed f/5.77. Those at surfaces 26 and 28 would spare the axial beam but take light from the corner at the wide end, about 18 and 5 percentage points. The model therefore continues all five curves to the drawn rim, so their clear radii are larger than the figure shows. At full aperture the corner of the 14.24 mm image height then receives about 67, 79 and 56% of the axial beam's cross-section at the three printed positions.

The 28.48 mm image circle is twice the 14.24 mm image height of Figures 8A and 8B. The traced distortion at that height is −2.5% at wide, −0.3% at the middle position and +1.0% at tele, in agreement with the plots.

## Sources

- [US 2011/0157719 A1](https://patents.google.com/patent/US20110157719A1/en), _Zoom Lens and Photographing Apparatus Having the Same_: ¶0010–0012, ¶0038–0054 and ¶0068–0072, claims 3 and 11, Figures 7 and 8A–8C. Granted as US 8,238,036 B2 on August 7, 2012.
- [Samsung, _NX Lens XL1014/XL1014i Service Manual_](https://nxfiles.ydns.eu/files/Lens/Service-Manual/XL1014__LENS_ENG_121015_50-200mm.pdf): specifications (p. 1-1) and exploded views (pp. 3-3 to 3-5).
- [Samsung, user manual for the 50-200mm F4-5.6 ED OIS III](https://doc.moyo.ua/464685_1572276434.pdf): specifications of version III.
- [AllPhotoLenses, Samsung NX 50-200 mm f/4-5.6 ED OIS II](https://allphotolenses.com/lenses/item/c_2471.html): specifications of version II and its [section drawing](https://allphotolenses.com/public/files/optical/6f6f013262b7f97293501825ca92e5f5.jpg).
- [LensTip, Samsung NX 50-200 mm f/4-5.6 ED OIS II](https://www.lenstip.com/1038-Samsung_NX_50-200_mm_f_4-5.6_ED_OIS_II-lens_specifications.html): specifications of version II.
- [Digital Camera Watch, January 8, 2010](https://dc.watch.impress.co.jp/docs/news/341285.html): introduction of the lens with the NX10.

# CARL ZEISS DIGIPRIME 40mm T1.6

## Patent Reference and Design Identification

**Patent:** US 2003/0189767 A1, _Objective and Family of Objectives_\
**Application Number:** 10/406,210\
**Priority:** April 8, 2002 (Germany 102 15 434.1)\
**Filed:** April 4, 2003\
**Published:** October 9, 2003\
**Inventors:** Bertram Achtner, Jürgen Noffke, Dietmar Gängler, Elke Schmidt, Bo Möller\
**Assignee:** Carl-Zeiss-Stiftung\
**Example details:** Table 1, Table 7, Fig. 4 and ¶0049–0050; printed values used without scaling

The patent describes a series of six lenses for high-definition television cameras, with focal lengths of 39.84, 20.10, 13.98, 10.01, 7.05 and 5.20 mm. Example 1 is the longest. The front page names no assignee. An assignment to Carl-Zeiss-Stiftung was recorded on June 9, 2003, before the application was published. [Patent](https://patents.google.com/patent/US20030189767A1/en) · [Granted member with assignment record](https://patents.google.com/patent/US7016120B2/en)

The link to the 40 mm DigiPrime is strong and direct:

1. **Zeiss's section drawing.** A Zeiss paper by V. Blahnik prints a section captioned "DigiPrime Distagon T1.6/40mm". All 26 lens vertices measured on it fit Table 1 to 0.093 mm RMS. The largest difference is 0.20 mm, about the limit of the drawing's resolution. The other five examples miss it by 3.3 mm RMS or more. (Blahnik, p. 24, Fig. 33)
2. **Construction.** Zeiss lists 14 elements in 12 groups. Example 1 has the same count, and none of the other five does. (Zeiss DigiPrime flyer, 2010)
3. **Field angles.** The model reproduces Zeiss's five field angles within 0.12°, as shown below.
4. **Focus limit.** Zeiss and the patent both give 0.5 m. (Zeiss DigiPrime flyer, 2010; patent ¶0045)
5. **Timing and series.** The first DigiPrime set, announced on August 27, 2002, held a 5, 7, 10, 14, 20 and 40 mm lens. These are the patent's six focal lengths after rounding, and the announcement came less than five months after the priority date. [TV Technology](https://www.tvtechnology.com/news/band-pro-presents-digiprime-lenses)

| Field on the 2/3-inch sensor | Zeiss |  Model |
| ---------------------------- | ----: | -----: |
| 4:3, horizontal              | 12.6° | 12.62° |
| 4:3, vertical                |  9.6° |  9.48° |
| 16:9, horizontal             | 13.8° | 13.75° |
| 16:9, vertical               |  7.8° |  7.75° |
| Diagonal                     | 15.8° | 15.75° |

Zeiss's element and group counts, field angles and apertures agree with the matching example for all six lenses. Only the 40 mm has a Zeiss section drawing to compare. No Zeiss document consulted names the patent.

### Production Lens

The first deliveries were planned for September 13, 2002, at the IBC trade show. Zeiss's 2010 flyer gives a length of 164 mm, a front diameter of 95 mm, a weight of 1,440 g and a focus rotation of 312°, for cameras with the B4 mount. [ProVideo Coalition's review of the series](https://www.provideocoalition.com/zeiss-digiprime-lenses-are-these-lenses-right-for-you/) lists a nine-blade iris. The sources consulted give no filter thread. The aperture ring runs to [T16](https://www.cinelenswiki.com/lens:zeissdigiprime_40mm_t1.6), and the scale drawn in the patent's Fig. 2 for a lens of the series ends at the same mark. (Zeiss DigiPrime flyer, 2010; period DigiPrime table) · [TV Technology](https://www.tvtechnology.com/equipment/zeiss-delivers-new-digiprime-lenses)

The T1.6 in the name is a transmission value. The page uses the geometric f/1.5, because the period table lists the lens as "Distagon 1.5".

## Optical Architecture

This is a retrofocus lens of 14 elements in 12 groups, with spherical surfaces throughout. The last lens surface stands 57.80 mm from the image, 1.45 times the focal length. The patent explains why all six designs need this space: a three-sensor camera splits the light into color channels with a prism behind the lens. (Patent ¶0030)

| Group             | Elements | Focal length (mm) | Function                                   |
| ----------------- | -------- | ----------------: | ------------------------------------------ |
| Front, fixed      | L1–L4    |           −40.205 | Negative power that creates the long space |
| Focus             | L5–L6    |          +131.447 | Moves toward the image for near subjects   |
| Rear, before iris | L7–L8    |           +41.905 | Collects the diverging beam for the iris   |
| Rear, after iris  | L9–L14   |           +36.380 | Forms the image through the camera prism   |

The patent's Fig. 4 draws L7 to L14 as one rear group around the iris. Table 7 prints 36.380 mm for that group, which is the power of the elements behind the iris alone. All eight together have a focal length of +71.98 mm.

The rear part follows a pattern shared by the series: two cemented pairs behind the iris, then two single positive elements ahead of the prism. The iris stands 109.70 mm from the image in Example 1 and in Example 2. The patent makes this a rule for the whole series, so that all six lenses can use the same iris. It credits their equal barrel length to the internal focusing. (Patent ¶0012–0014, ¶0030–0031, ¶0048)

The exit pupil lies about 960 mm from the image, so the principal rays reach the prism almost parallel to the axis. Blahnik's paper explains that a three-sensor camera requires this, because slanted beams would shift the three color images against each other. (Blahnik, p. 24)

## Camera Prism

The patent's table continues past the lens with two touching blocks of glass, 33.0 and 13.2 mm thick, which it calls the prism arrangement of the camera. The model traces rays through both blocks but does not draw them, and they are not counted as lens elements. In the camera, the prism folds the light into three paths, one for each color sensor. The straight blocks replace those folded paths with a single path of the same glass thickness. (Patent ¶0030, ¶0050)

The blocks agree with the camera interface that [EBU Tech 3294](https://tech.ebu.ch/docs/tech/tech3294.pdf) (July 2002) records for 2/3-inch HDTV cameras: 33 mm of BaF52 prism glass, and 13.2 mm of BK7 for filters and other elements.

The prism belongs to the correction of the lens. A converging f/1.5 beam that crosses 46.2 mm of glass gains spherical aberration and color, and the lens is designed with the opposite amounts. Without the blocks the image would be neither sharp nor in the right place.

## Element-by-Element Analysis

### L1 — Biconvex Positive

nd = 1.55235, νd = 63.46. Glass: N-PSK3 equivalent (Schott). f = +117.68 mm.

L1 is much the largest element, with a clear diameter of 62.4 mm. It starts to converge the entering beam, so the negative elements behind it can be small. Its nearly flat rear face adds strong pincushion distortion, which the front face of L4 largely offsets.

### L2 — Negative Meniscus, convex to the object

nd = 1.84676, νd = 23.83. Glass: SF57 equivalent (Schott). f = −201.00 mm.

L2 is a thick shell of dense flint with two strongly curved faces. Their effects on the axial beam nearly cancel, so the element has little net power. Zeiss's drawing ends the curve of the rear face at 14.7 mm and continues it as a flat ring out to the edge of the element.

### L3 — Negative Meniscus, convex to the object

nd = 1.62299, νd = 58.02. Glass: N-SK15 equivalent (Schott). f = −79.35 mm.

This thin meniscus carries part of the front group's negative power. In Zeiss's drawing the curve of its rear face ends at 13.2 mm, and a narrow flat ring continues to the edge.

### L4 — Biconcave Negative

nd = 1.74402, νd = 44.85. Glass: N-LAF2 equivalent (Schott). f = −26.79 mm.

L4 is the strongest element of the lens and the main source of the front group's negative power. The beam reaches it almost parallel to the axis and leaves it strongly diverging. Its rear face makes the largest single correction of spherical aberration in the lens, and its negative power helps to flatten the field.

### L5 — Plano-Convex Positive

nd = 1.49702, νd = 81.54. Glass: S-FPL51 equivalent (Ohara), fluor crown. f = +83.03 mm.

L5 supplies the positive power of the focus group. The patent calls this glass a fluor crown with abnormal dispersion and uses it four times in Example 1. (Patent ¶0065)

### L6 — Negative Meniscus, convex to the object

nd = 1.74956, νd = 34.82. Glass: N-LAF7 equivalent (Schott). f = −217.06 mm.

L6 is a weak partner for L5. Its higher dispersion offsets the axial color of L5, so the group adds very little color at infinity focus.

### L7 — Biconvex Positive

nd = 1.49702, νd = 81.54. Glass: S-FPL51 equivalent (Ohara), fluor crown. f = +64.46 mm.

The diverging beam has widened to about 29 mm at L7, which begins to converge it. The low dispersion of the glass keeps the added color small.

### L8 — Positive Meniscus, convex to the object

nd = 1.80819, νd = 22.76. Glass: S-NPH1 equivalent (Ohara). f = +140.41 mm.

L8 is a second thick dense-flint meniscus, directly ahead of the iris. It is unusual as a positive element made of a very dispersive glass. The two cemented pairs behind the iris remove its color together with that of L13 and L14. The drawing ends the curve of its rear face at 14.85 mm and continues it as a flat ring.

### L9 and L10 — First Cemented Pair

L9: nd = 1.74956, νd = 35.28. Glass: S-LAM7 equivalent (Ohara). f = −27.94 mm.\
L10: nd = 1.49702, νd = 81.54. Glass: S-FPL51 equivalent (Ohara), fluor crown. f = +47.67 mm.

The pair has a focal length of −81.75 mm. The cemented face combines a large index step with a large difference in dispersion, and it corrects both spherical aberration and color.

### L11 and L12 — Second Cemented Pair

L11: nd = 1.72053, νd = 34.71. Glass: S-NBH8 equivalent (Ohara). f = −47.55 mm.\
L12: nd = 1.49702, νd = 81.54. Glass: S-FPL51 equivalent (Ohara), fluor crown. f = +49.41 mm.

The two powers almost cancel, which leaves a focal length of about +2,740 mm. The pair acts as a corrector: its cemented face takes out more axial color than any other surface behind the iris. The patent credits the use of at least two cemented pairs in this group with reducing the color errors. (Patent ¶0008)

### L13 — Biconvex Positive

nd = 1.60314, νd = 60.64. Glass: S-BSM14 equivalent (Ohara). f = +113.16 mm.

### L14 — Biconvex Positive

nd = 1.76206, νd = 40.10. Glass: S-LAM55 equivalent (Ohara). f = +53.74 mm.

L13 and L14 are the two single positive elements that every example places ahead of the prism. Together they have a focal length of +37.23 mm, close to that of the whole lens, and they form the converging beam that enters the camera. (Patent ¶0009, ¶0031)

## Glass Identification

The patent prints an index and an Abbe number for each element but no glass names, apart from calling the 1.49702 glass fluor crown. Each printed index is 0.00002 to 0.00010 above the catalog nd of a known glass. It equals that glass's index at 587.0 nm, slightly short of the d line at 587.6 nm, to about 0.000005, and the printed Abbe number agrees with the catalog within 0.01. This holds for all 14 elements and for both blocks of the prism. The names below are catalog equivalents. Zeiss's actual suppliers are not documented.

| Elements         | Printed nd | Printed νd | Catalog glass | Catalog nd | Catalog νd |
| ---------------- | ---------: | ---------: | ------------- | ---------: | ---------: |
| L1               |    1.55235 |      63.46 | Schott N-PSK3 |    1.55232 |      63.46 |
| L2               |    1.84676 |      23.83 | Schott SF57   |    1.84666 |      23.83 |
| L3               |    1.62299 |      58.02 | Schott N-SK15 |    1.62296 |      58.02 |
| L4               |    1.74402 |      44.85 | Schott N-LAF2 |    1.74397 |      44.85 |
| L5, L7, L10, L12 |    1.49702 |      81.54 | Ohara S-FPL51 |    1.49700 |      81.55 |
| L6               |    1.74956 |      34.82 | Schott N-LAF7 |    1.74950 |      34.82 |
| L8               |    1.80819 |      22.76 | Ohara S-NPH1  |    1.80810 |      22.76 |
| L9               |    1.74956 |      35.28 | Ohara S-LAM7  |    1.74950 |      35.28 |
| L11              |    1.72053 |      34.71 | Ohara S-NBH8  |    1.72047 |      34.71 |
| L13              |    1.60314 |      60.64 | Ohara S-BSM14 |    1.60311 |      60.64 |
| L14              |    1.76206 |      40.10 | Ohara S-LAM55 |    1.76200 |      40.10 |
| Prism, 13.2 mm   |    1.51682 |      64.17 | Schott N-BK7  |    1.51680 |      64.17 |
| Prism, 33.0 mm   |    1.60863 |      46.44 | Schott BAF52  |    1.60859 |      46.44 |

One color curve is taken from a close relative. The model traces [SF57](https://us.shop.schott.com/advanced-optics/en/Optical-Glass/SF57/c/glass-SF57) with the curve of Ohara's S-TIH53, which has the same nd and an Abbe number 0.05 lower. The substitution moves the g-line focus by less than 0.001 mm.

With these glasses, the axial focus moves by +0.011 mm at the C line, +0.001 mm at F and +0.018 mm at g, measured from the d line. These shifts are calculated, since the patent prints no color plots.

## Focus Mechanism

Focusing is internal. L5 and L6 move together toward the image, and the front group, the iris and the rear group stay fixed, so the barrel keeps its length. (Patent ¶0030, ¶0050)

The patent names the moving group and the near limit of 0.5 m from object to image, but it prints the spacings at infinity only. The near positions below are calculated for a sharp image on the fixed image plane.

| Object to image | Source     | Group travel (mm) | D9 (mm) | D13 (mm) | Magnification |
| --------------- | ---------- | ----------------: | ------: | -------: | ------------: |
| Infinity        | Printed    |                 0 |   3.410 |    9.954 |             0 |
| 1.25 m          | Calculated |             3.218 |   6.628 |    6.736 |        0.034× |
| 0.714 m         | Calculated |             5.795 |   9.205 |    4.159 |        0.064× |
| 0.5 m           | Calculated |             8.536 |  11.946 |    1.418 |        0.098× |

Zeiss's data consulted give no magnification to compare. Between these positions the calculated focus stays within 0.013 mm of the image plane. The image angle changes by about 1% from infinity to 0.5 m.

## Conditional Expressions

The patent states no table of conditions. Its claims and description set the limits below, and the values are calculated from Example 1.

| Limit                                       | Where stated        | Example 1 |
| ------------------------------------------- | ------------------- | --------: |
| Focal length of the iris group, 25 to 40 mm | Claims 2, 10 and 18 | 36.380 mm |
| TV distortion below 1%                      | Claims 4, 12 and 20 |     0.03% |
| Exit pupil more than 500 mm from the image  | Claims 5, 13 and 21 |    963 mm |
| Focal lengths of the series, 5 to 50 mm     | Claims 6, 14 and 22 |  39.84 mm |
| Same distance from iris to image            | Claim 25, ¶0048     | 109.70 mm |
| Change of image angle in focusing below 2%  | ¶0045               |  about 1% |

One sentence of the patent asks for an exit pupil less than 500 mm away (¶0016). The claims and ¶0046 require more than 500 mm, and Example 1 agrees with them.

## Model Scope

The clear radii are measured on Zeiss's section drawing to about 0.15 mm, since the patent prints none. The patent's own Fig. 4 draws all fourteen elements about 1 mm larger. Zeiss's drawing marks the iris 102.2 mm behind the first lens surface, and the patent's table puts it at 102.12 mm.

The iris radius of 12.23 mm follows from f/1.5. Because of aberrations between the iris and the front of the lens, the axial beam is slightly narrower than that and passes at about f/1.55. In the corner of the sensor, the rims pass about 78% of the full beam for that field angle. This figure is geometric and does not include the natural falloff of light with field angle.

Blahnik's caption states that the glass blocks of the camera have an optical path of more than 82 mm. The two blocks in Table 1 give 73.1 mm, or 84.7 mm with the air around them. The caption also puts the last lens element more than 55 mm from the sensors, which agrees with the model's 57.80 mm. (Blahnik, p. 24)

## Sources

- Bertram Achtner, Jürgen Noffke, Dietmar Gängler, Elke Schmidt and Bo Möller, _Objective and Family of Objectives_, US 2003/0189767 A1, Example 1. [Publication](https://patents.google.com/patent/US20030189767A1/en)
- US 7,016,120 B2, the granted member of the same family: assignment record and dates. [Publication](https://patents.google.com/patent/US7016120B2/en)
- V. Blahnik, _About the Irradiance and Apertures of Camera Lenses_, Carl Zeiss, p. 24, Fig. 33: section drawing of the 40 mm lens and its camera prism. [PDF](https://lenspire.zeiss.com/photo/app/uploads/2022/02/technical-article-about-the-irradiance-and-apertures-of-camera-lenses.pdf)
- Carl Zeiss AG, _DigiPrime & DigiZoom Lenses_, flyer dated 09/10, p. 2: construction, field angles, close focus, dimensions and weight. [PDF](https://imagecraftproductions.com/wp-content/uploads/Carl_Zeiss_DigiPrime_and_DigiZoom.pdf)
- Period table of the DigiPrime lenses, reproduced in Clément Melot, _L'optique_, 2005–2006, p. 50: "Distagon 1.5", T1.6 and photographs. [PDF](https://julie-allain.com/wp-content/uploads/2016/09/expose_optique.pdf)
- TV Technology, _Band Pro Presents DigiPrime Lenses_, August 27, 2002, and _Zeiss Delivers New DigiPrime Lenses_, August 29, 2002. [Announcement](https://www.tvtechnology.com/news/band-pro-presents-digiprime-lenses) · [Delivery](https://www.tvtechnology.com/equipment/zeiss-delivers-new-digiprime-lenses)
- European Broadcasting Union, _Offsets in Back Focal Distances for Television Cameras with CCD Sensors_, Tech 3294, July 2002, section 2.2. [PDF](https://tech.ebu.ch/docs/tech/tech3294.pdf)
- Schott optical glass data. [SF57](https://us.shop.schott.com/advanced-optics/en/Optical-Glass/SF57/c/glass-SF57) · [N-LAF7](https://refractiveindex.info/?shelf=specs&book=SCHOTT-optical&page=N-LAF7) · [N-SK15](https://refractiveindex.info/?shelf=specs&book=SCHOTT-optical&page=N-SK15)

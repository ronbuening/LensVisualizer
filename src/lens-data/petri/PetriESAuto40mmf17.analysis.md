# PETRI C.C. 40mm f/1.7 (Petri ES Auto)

## Source Reference and Design Identification

**Source:** Petri's optical data sheet headed "F No 1.7, f = 40 mm", the right of three lenses on one page.\
**Manufacturer:** Petri Camera Co., Inc. (ペトリカメラ株式会社).\
**Source dated:** Undated.\
**Published:** petri @ wiki archive, [page 308](https://w.atwiki.jp/petri/pages/308.html), [sheet image](https://img.atwiki.jp/petri/attach/308/1706/img205.jpg).

This is an undated sheet kept by a former Petri engineer and published on the petri @ wiki archive. It gives a drawing of
the lens and a table of radii, spacings, clear diameters, glass diameters and glass names, followed by the focal length,
back focus and front focus.

The sheet names neither the lens nor a camera. The Petri ES Auto instruction book identifies them:

1. It specifies a "40mm, f/1.7 C.C. Petri" semi-wide-angle lens of six elements in four groups, as on the sheet.
2. Its lens section on page 12 shows the same sequence of a front meniscus, two cemented doublets around the iris and a
   biconvex rear element.
3. It gives a 57°06′ angle of view for the 24 × 36 mm frame. The factory data give 57.3° across the diagonal.

The link between the sheet and the camera is strong.
[ES Auto instruction book, pp. 4 and 12](https://www.cameramanuals.org/petri_pdf/petri_es_auto.pdf).

The ES Auto is a 35 mm rangefinder camera of [1974](https://www.collectorsweekly.com/stories/115688-petri-es-auto-1974)
with a Seiko ESF electronic shutter and automatic exposure. The same account describes a second version of the camera with a
38 mm f/2.7 lens, which is a different design.

## Optical Architecture

Six spherical elements in four groups form a double-Gauss lens. Two cemented doublets turn their concave faces toward the
iris, and a single positive element stands outside each of them.

| Part of the lens              | Elements | Focal length |
| ----------------------------- | -------- | -----------: |
| Front element                 | L1       |    +48.09 mm |
| Doublet ahead of the iris, C1 | L2, L3   |    −87.70 mm |
| Doublet behind the iris, C2   | L4, L5   |   −243.34 mm |
| Rear element                  | L6       |    +40.13 mm |

The three elements ahead of the iris have a combined focal length of +66.90 mm and the three behind it +39.08 mm. Both
doublets are negative as units, so the outer elements carry the positive power. The deep concave faces of surfaces 5 and
6, with radii of 9.80 and 12.24 mm, supply the negative power that flattens the field.

The focal length is 40.03 mm. The glass measures 30.99 mm from the first vertex to the last, and the film lies 22.58 mm behind the
last vertex. The camera has no reflex mirror, so the back focus can be shorter than the focal length. The calculated
distortion is −1.2% at the corner of the frame.

## Element-by-Element Analysis

The focal lengths describe each element in air.

| Element | Form              | Focal length | Optical role                                                    |
| ------- | ----------------- | -----------: | --------------------------------------------------------------- |
| L1      | Positive meniscus |    +48.09 mm | Front collector.                                                |
| L2      | Positive meniscus |    +22.32 mm | Strong lanthanum crown of the front doublet.                    |
| L3      | Negative meniscus |    −15.05 mm | Thin flint with the concave face ahead of the iris.             |
| L4      | Negative meniscus |    −24.40 mm | Thin flint with the concave face behind the iris.               |
| L5      | Positive meniscus |    +32.15 mm | Lanthanum crown of the rear doublet.                            |
| L6      | Biconvex positive |    +40.13 mm | Rear element, the strongest positive unit outside the doublets. |

## Glass Identification and Selection

The sheet gives glass names without indices. The values below come from Ohara's catalog, with Sumita's for BaSF8 and SF15.
The printed focal length and back focus confirm them.

| Element | Sheet glass |      nd |   νd | Dispersion          |
| ------- | ----------- | ------: | ---: | ------------------- |
| L1      | BaSF8       | 1.72342 | 38.0 | Sumita BASF8 curve  |
| L2      | LaK10       | 1.72000 | 50.2 | Ohara S-LAL10 curve |
| L3      | SF15        | 1.69895 | 30.0 | Sumita SF15 curve   |
| L4      | F2          | 1.62004 | 36.3 | Schott F2 curve     |
| L5      | LaK14       | 1.69680 | 55.5 | Ohara S-LAL14 curve |
| L6      | LaK08       | 1.69350 | 50.8 | Ohara S-LAL58 curve |

BaSF8, SF15 and F2 use the dispersion curves of discontinued leaded glasses, because glasses of these types contained lead
when the lens was designed. The lead-free glasses that replaced them have nearly the same index and Abbe number but spread
blue light more. In this lens the choice hardly matters. BaSF8 sits in a converging element, SF15 and F2 in diverging
ones, and their changes cancel: with the lead-free glasses the calculated focus for violet-blue light (the g line,
435.8 nm) would move by less than 0.001 mm.

LaK08, with a leading zero, is a different glass from LaK8, whose index is 1.713. Only the index 1.6935 gives the printed focal
length. Three of the four positive elements are lanthanum crowns with indices near 1.70. The high index gives them their power
with weaker curves than an ordinary crown would need. In each doublet a flint of lower Abbe number is cemented to the
lanthanum crown to correct color.

## Focus Mechanism

The sheet gives the infinity setting only. The instruction book describes a helical focusing movement from 3 feet (0.8 m) to
infinity, coupled to the rangefinder. A Petri camera plan of 25 January 1969 for a lens of this type, 40 mm f/1.7 with six
elements in four groups, calls for a straight-moving helicoid (ヘリコイド直進式) from infinity to 0.8 m. The model
therefore moves the whole lens with fixed internal spacings.

| Distance from the film | Last vertex to film | Movement |
| ---------------------- | ------------------: | -------: |
| Infinity               |           22.584 mm |     0 mm |
| 1.53 m                 |           23.686 mm |  1.10 mm |
| 0.8 m                  |           24.789 mm |  2.20 mm |

The two near settings are calculated. The magnification at 0.8 m is 0.055.

## Stop, Field and Clear Apertures

The sheet prints no iris. A small red mark at the left edge of the table shows the 10.55 mm gap between surfaces 5 and
6. The small lens section in the instruction book draws the iris in that gap, about 5.7 mm behind surface 5. The model
uses 5.69 mm. This position is inferred from a sketch whose surfaces lie up to 1 mm from their true positions. Placing
the iris anywhere from 5.0 to 6.2 mm behind surface 5 changes the share of light at the corner by no more than 0.3
percentage points.

The clear radii at the air-facing surfaces are half the printed clear diameters. Cemented faces open to the glass edge,
since a glass-to-glass face cannot stop light. The outlines run to the printed glass diameters. The printed clear diameters of
surfaces 3 and 6 are slightly smaller than an f/1.7 beam needs, so the full beam on the axis corresponds to f/1.74.

The corner of the frame is reached at 28.7° off the axis. At the widest aperture about 74% of a full f/1.7 beam passes at 11.5°, 55% at
20° and 17% at the corner. The guide-number ring in the instruction book carries f-numbers from 1.7 to 16. The camera takes
52 mm screw-in filters and a 54 mm slip-on hood.
[ES Auto instruction book, pp. 5, 28 and 30](https://www.cameramanuals.org/petri_pdf/petri_es_auto.pdf).

## Sources

- Petri Camera Co., Inc., optical data sheet for the 21 mm f/4, 50 mm f/4 macro and 40 mm f/1.7 lenses, undated.
  [petri @ wiki archive, page 308](https://w.atwiki.jp/petri/pages/308.html) ·
  [sheet image](https://img.atwiki.jp/petri/attach/308/1706/img205.jpg).
- Petri Camera Co., Inc., [_Petri ES Auto_ instruction book](https://www.cameramanuals.org/petri_pdf/petri_es_auto.pdf),
  specifications (p. 4), scales (p. 5), lens section (p. 12), hood (p. 28) and filters (p. 30).
- Petri, plan for a 35 mm lens-shutter camera with coupled exposure meter (35ミリレンズシャッター付露出計連動カメラ性能表(案)), 25 January 1969, from the papers on the petri @ wiki archive.
- [_Petri ES Auto, 1974_](https://www.collectorsweekly.com/stories/115688-petri-es-auto-1974), Collectors Weekly.

# CARL ZEISS JENA PRAKTICAR 50mm f/1.4 (second version)

## Source Reference and Design Identification

**Source:** Carl Zeiss Jena, _Optik-Daten_ für Sach-Nr. 55 04 41:007.25, Prakticar 1.4/50 (Variante 23), sheet 1.\
**Manufacturer:** VEB Carl Zeiss Jena.\
**Source dated:** calculation of 1 June 1982, with ink additions dated 1982 to 1984.\
**Designers:** Günther Benedix and Utz Schneider.\
**Use:** Prakticar 1.4/50 for the Praktica B bayonet, 24 × 36 mm.

The sheet names the lens directly, so the link between prescription and product is strong. It is the second of two optical
designs sold as Prakticar 1.4/50. Marco Kröger, who published the sheet from Benedix's papers, states that variant 23 went
into the second version in exactly this form. The factory's section drawing of the lens, headed "Ausführung ab 9/84"
(version from September 1984), confirms it independently. With one common scale, its thirteen drawn lens vertices agree with
the sheet to 0.10 mm RMS, and its drawn radii are within about 6% of the sheet's. The patent example that represents the
first version on this site misses the same drawing by 0.20 mm RMS.
[Prakticar history, data sheet and section](https://zeissikonveb.de/start/objektive/normalobjektive/prakticar-1-4.html).

The first version was calculated on 20 March 1978 and has [its own page](/lens/zeiss-planar-50f14-praktica); its glasses,
radii and spacings are different. Its two rear lenses of dense crown SSK11 contained thorium, which is hazardous to work and
turns yellow with age, and it was expensive to make. Benedix and Schneider were asked for a cheaper lens without that glass,
and Benedix recalled that it took 23 variants to reach it. Kröger puts production at about 12,500 lenses for the first
version and just under 14,000 for the second.
[Prakticar history](https://zeissikonveb.de/start/objektive/normalobjektive/prakticar-1-4.html).

The changeover date is less clear. Thiele's production list, as Kröger reproduces it, gives the new calculation from the
April 1984 batch onward. Kröger concludes from surviving lenses that the new optics were already fitted in the batch of late
1982, before the new barrel of September 1984.

## Optical Architecture

Seven spherical elements form a double-Gauss lens in six groups. Three single menisci stand ahead of the iris, all convex
toward the subject. Behind it come a cemented doublet, a positive meniscus and a weak biconvex lens. The front half has a
focal length of +163.6 mm and the rear half +40.4 mm, so most of the converging power lies behind the iris.

Splitting the front doublet of the classic double-Gauss into two separate lenses leaves a thin, strongly curved air space
between elements 2 and 3. Two almost equal radii bound element 2 (24.235 and 24.415 mm), which makes it a lens of nearly even
thickness with little power of its own. Kröger traces that idea to the first version.

The sheet gives a 48.55 mm length from the first to the last glass vertex and a 46° full field.

## Element-by-Element Analysis

The sheet prints a focal length for every element, and the model reproduces all seven to the second decimal. The values are
for each element in air at the e line.

| Element | Form               | Focal length | Optical role                                                              |
| ------- | ------------------ | -----------: | ------------------------------------------------------------------------- |
| L1      | Positive meniscus  |    +72.51 mm | Strong front collector with most of the positive power of the front.      |
| L2      | Positive meniscus  |   +389.39 mm | Nearly powerless meniscus that bends the converging beam gradually.       |
| L3      | Negative meniscus  |    −62.95 mm | Dense flint; its deep rear face diverges the beam into the central space. |
| L4      | Biconcave negative |    −21.19 mm | Strongest element; its deep front face mirrors the rear face of L3.       |
| L5      | Biconvex positive  |    +34.71 mm | Thick crown partner of L4, with nearly all its power in the rear face.    |
| L6      | Positive meniscus  |    +54.82 mm | Strongest separate positive element behind the iris.                      |
| L7      | Biconvex positive  |   +100.45 mm | Weak rear collector that shares the last convergence with L6.             |

The cemented pair C1 (L4 and L5) has a focal length of −86.96 mm, also as printed. The two deep concave faces on either side
of the iris, at S6 and S7, supply the negative power that flattens the field. The cemented face has a radius of 3418 mm and
is flat for practical purposes. It adds almost no power, so its work is color correction.

## Glass Identification and Selection

The sheet lists catalog values at the green mercury e line (546.1 nm), and the model keeps them as ne and νe. The second
version uses no glass above ne 1.735, where the patent example used for the first version goes up to 1.776.

| Element | Jena glass   |      ne |    νe | Dispersion in the model                     |
| ------- | ------------ | ------: | ----: | ------------------------------------------- |
| L1      | LaK74 (SK22) | 1.68101 | 54.74 | Schott LAKL12 curve (1.68084 / 54.69)       |
| L2      | BaF10        | 1.67341 | 46.89 | Hoya BAF10 catalog curve (1.67340 / 46.90)  |
| L3      | SF10         | 1.73430 | 28.12 | Schott SF10 catalog curve (1.73430 / 28.19) |
| L4      | SF1          | 1.72311 | 29.29 | Schott SF1 catalog curve (1.72310 / 29.29)  |
| L5, L6  | LaK75        | 1.69649 | 53.29 | Hoya LAC13 curve (1.69660 / 53.12)          |
| L7      | BaF10        | 1.67341 | 46.89 | Hoya BAF10 catalog curve (1.67340 / 46.90)  |

BaF10, SF10 and SF1 match catalog glasses of the same name. SF10 and SF1 are lead glasses, as Jena's were. Today's lead-free
versions have the same index and Abbe number but spread violet light more, so the model uses the older leaded ones. For LaK74
and LaK75 the model keeps the sheet's index and takes only the change of index with wavelength from the closest available
glass, so the color of those three elements is an approximation.

With these curves the violet g-line focus on the axis lies 0.07 mm behind the e-line focus. The aberration chart in the
designers' patent draws it about 0.06 mm behind at this focal length. Lead-free SF10 and SF1 would put it 0.09 mm behind.

Ink notes on the sheet allow three newer melts as alternatives: LaK74n, LaK75n and BaF10n. That matters for the lens's
reputation as thorium-free. According to Kröger, LaK75 is the later name of the older SSK10, which contains a little thorium,
while LaK75n contains none. Either may be fitted, which would explain why some lenses of the second version have yellowed.
[Glass history](https://zeissikonveb.de/start/objektive/normalobjektive/prakticar-1-4.html).

## Focus Mechanism

The factory sheet gives the infinity setting only. The section drawing shows the front and rear lens cells as one numbered
part, so the model moves the whole lens as a unit and changes only the distance to the film. This movement is calculated and
does not come from the sheet.

| Setting            | Last vertex to film | Magnification |
| ------------------ | ------------------: | ------------: |
| Infinity (printed) |            37.93 mm |             0 |
| 0.4 m (calculated) |            46.90 mm |        −0.17× |

The 0.4 m close distance, measured from the film, comes from secondary sources:
[Kröger's article](https://zeissikonveb.de/start/objektive/normalobjektive/prakticar-1-4.html) and the
[Camera-wiki table](https://camera-wiki.org/wiki/Prakticar), which lists 0.36 m for the first version. The five settings
between infinity and 0.4 m are also calculated.

## Image Plane, Stop and Clear Apertures

The sheet prints two distances from the last lens to the film. The model uses the paraxial one, 37.93 mm, and calculates
37.933 mm. The other, 37.85 mm, is the averaged setting the designers chose for the finished lens. The reason is spherical
aberration: rays through the middle zones of the aperture come to focus 0.12 mm closer to the lens than the paraxial rays,
and rays at the edge focus 0.06 mm farther away. The averaged setting favors the middle zones, so sharpness on the axis
rises quickly on closing the aperture by one stop.
[Kröger on the two settings](https://zeissikonveb.de/start/objektive/normalobjektive/prakticar-1-4.html).

The lens is marked f/1.4, but the sheet calculates it as 1:1.45. The iris sits 9.44 mm behind L3 and 7.03 mm ahead of L4, as
printed. Its printed opening at full aperture is 23.01 mm, and a real ray at the edge of the printed 35.80 mm entrance pupil
reaches exactly that height. The aperture ring in Kröger's photograph of the lens ends at f/16, although the sheet's list of
iris openings continues to f/22.

The clear openings are the sheet's own. From the rear face of L2 to L6 they are less than a tenth of a millimeter wider than
the axial beam, and they strongly limit the light toward the corners. At full aperture about 27% of the beam reaches the corner of the 24 × 36 mm
frame, which agrees with Kröger's own calculation of roughly 26%. Barrel distortion in the corner is 1.7%.

## Relation to the Patent

Benedix and Schneider filed the design as DD 214 946 A1 on 2 May 1983. Its single example has the same seven index and Abbe
pairs, but rounded and slightly different dimensions. Scaled to 52.05 mm, it fits the factory section to 0.13 mm RMS, against
0.10 mm for the sheet. The patent prints the first air space as 0.033 times the focal length. The sheet's 0.13 mm
corresponds to 0.0025, and only a value of about that size restores the patent's stated focal length. The factory sheet is
the source of the prescription used here.

## Sources

- VEB Carl Zeiss Jena, _Optik-Daten_ für Sach-Nr. 55 04 41:007.25, Prakticar 1.4/50 (Variante 23), calculation of 1 June 1982.
  Reproduced with the factory section drawing in
  [Marco Kröger, _Prakticar 1,4/50_](https://zeissikonveb.de/start/objektive/normalobjektive/prakticar-1-4.html).
- Günther Benedix and Utz Schneider, DD 214 946 A1, _Siebenlinsiges, lichtstarkes Fotoobjektiv_, filed 2 May 1983, published
  24 October 1984 ([Google Patents](https://patents.google.com/patent/DD214946A1/de)).
- Camera-wiki, [_Prakticar_](https://camera-wiki.org/wiki/Prakticar), table of the Carl Zeiss Jena lenses (close distance,
  iris blades, smallest aperture).

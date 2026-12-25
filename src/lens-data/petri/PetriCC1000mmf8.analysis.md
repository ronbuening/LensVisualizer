# PETRI C.C. 1000mm f/8

## Source Reference and Design Identification

**Source:** Petri's optical data sheet headed "F No 8, f = 1000 mm", right-hand table of a sheet with two lenses.\
**Manufacturer:** Petri Camera Co., Inc.\
**Source dated:** undated.\
**Use:** interchangeable lens for Petri single-lens reflex cameras, 24 × 36 mm.

The numbers come from an undated sheet kept by a former Petri engineer and published on the petri @ wiki archive
([page](https://w.atwiki.jp/petri/pages/308.html), [sheet](https://img.atwiki.jp/petri/attach/308/1709/img214.jpg)). It
prints the radii, spacings, clear diameters, glass diameters and glass names, with a drawn section, the focal length, the
back focus and the front focus. The left-hand table of the same sheet is the 500 mm f/5.6.

The sheet names no product, but the link to the Petri 1000 mm f/8 is strong:

1. Petri's accessory guide and the Petri FT instruction book both list a 1000 mm f/8 with three elements, stops down to
   f/32, a 2°28′ field and a 100 ft minimum distance. It is the only 1000 mm lens in either table.
   [Accessory guide, p. 9](https://cameramanuals.org/lenses/petri_accessories.pdf) ·
   [Petri FT instruction book, p. 31](https://www.pacificrimcamera.com/rl/03017/03017.pdf).
2. The sheet's lens has three elements and works at f/8. Its field across the diagonal of the 24 × 36 mm frame is 2°29′.
3. The size fits. The accessory guide gives a barrel 139 mm across and 1048 mm long, and a weight of 8 kg. The front glass
   on the sheet is 127.5 mm across. The front vertex stands 1080.2 mm in front of the film, or 1036.7 mm in front of the
   lens mount with the 43.5 mm flange distance of Petri cameras.
   [Flange distance](https://japb.net/theory/lensmounts/petri-ft/).

## Optical Architecture

The lens is a triplet: two biconvex crowns with a biconcave flint between them, all separated by wide air gaps. The six
surfaces are spherical and nothing is cemented. The three elements occupy the first 196 mm, and the remaining 884 mm to
the film is empty barrel. The layout follows the 500 mm f/5.6 on the same sheet with radii about twice as long, but it is
a separate calculation, with a thicker flint for its size.

The front vertex stands 1080.2 mm in front of the film, which is longer than the focal length. The design is therefore a
long-focus lens rather than a telephoto in the optical sense, where a negative rear group shortens the lens.

## Element-by-Element Analysis

The focal lengths describe each element in air.

| Element | Form               | Focal length | Optical role                                              |
| ------- | ------------------ | -----------: | --------------------------------------------------------- |
| L1      | Biconvex positive  |   +689.20 mm | Gathers the beam. Its 125 mm opening sets f/8.            |
| L2      | Biconcave negative |   −537.85 mm | Offsets the color and spherical aberration of the crowns. |
| L3      | Biconvex positive  |   +756.73 mm | Brings the beam behind the flint to focus.                |

The two surfaces that face each other across the second air gap, R4 and R5, are only weakly curved. R1, R3 and R6 carry
most of the power. Spherical aberration at the d line is small: rays across the opening come to focus within 0.11 mm of
the paraxial focus.

## Two Radii Without Decimal Points

The sheet reads 10858 for R4 and 13541 for R5, with no decimal point. The correct values are 1085.8 and 1354.1 mm:

| Quantity     | Printed on the sheet | R4 1085.8, R5 1354.1 | R4 10858, R5 13541 |
| ------------ | -------------------: | -------------------: | -----------------: |
| Focal length |           999.982 mm |           999.982 mm |         905.810 mm |
| Back focus   |           883.751 mm |           883.751 mm |         773.299 mm |
| Front focus  |           917.053 mm |           917.053 mm |         842.718 mm |

Restoring only one of the two points does not work either. The 500 mm lens on the same sheet has 549.28 and 689.49 mm at
these surfaces, about half as long, and the curves drawn for the 1000 mm lens fit the restored values.

## Glass Identification and Selection

The sheet names the glasses BK7, F5 and BK7 without indices. The values used here come from the catalogs of Ohara for BK7
and Schott for F5. With these indices the model gives the printed focal length, back focus and front focus to the last
digit.

| Element | Name on the sheet | Catalog row |      nd |   νd |
| ------- | ----------------- | ------------- | ------: | ---: |
| L1, L3  | BK7               | Ohara S-BSL7  | 1.51633 | 64.1 |
| L2      | F5                | Schott F5     | 1.60342 | 38.0 |

The 1.5168 of Schott's BK7 gives a focal length of 997.71 mm. The sheet does not name the glass maker, and other catalogs
hold rows with the same indices.

Schott's F5 is a leaded flint, the kind of glass the name F5 stood for when Petri made this lens. Today's lead-free
glasses with the same nd and νd, such as Ohara's S-TIM5, treat violet light differently, so the leaded glass gives the
better picture of the color correction. The sheet prints no color curves that could test this choice.

BK7 and F5 are ordinary, inexpensive glasses, and the color correction shows it at this focal length. Calculated with the
two catalog glasses, red light at the C line focuses 0.84 mm behind yellow light at the d line, blue light at the F line
0.38 mm in front of it, and violet light at the g line 0.57 mm behind it.

## Focus Mechanism

The factory sheet gives only the infinity setting. A photograph of the lens on a camera shows the distance ring close to
the mount, with the aperture ring and the long barrel in front of it, so the model moves the whole lens forward. This is
read from the position of the ring; the documents cited here do not describe the movement.
[Lens page with photographs, petri @ wiki](https://w.atwiki.jp/petri/pages/196.html).

The travel is calculated for the 100 ft (30.48 m) minimum distance in Petri's documents. None of the near positions is
printed.

| Setting             |  Infinity |   30.48 m |
| ------------------- | --------: | --------: |
| Rear vertex to film | 883.75 mm | 918.90 mm |
| Extension           |         0 |  35.15 mm |
| Magnification       |         0 |    1:28.4 |

The 500 mm f/5.6 needs almost the same travel, 38.0 mm, for its 25 ft minimum distance.

## Stop, Field and Clear Apertures

The sheet shows no iris. The photograph places the aperture ring on the narrow rear part of the barrel, roughly 160 mm in
front of the film. An iris at that point would leave the corners of the frame dark, because the front elements would cut
off their light. The model puts the iris 300 mm in front of the film. This is an assumption: at least about 263 mm is
needed to cover the whole frame.

The light at the edge of the picture depends on this choice. At f/8 the model passes 48% of the beam at the corner, and
would pass 95% with the iris directly behind the third element. The real iris may also open wider than the f/8 beam, which
would brighten the corners.

The clear radii are half the printed clear diameters. The sheet draws each curve out to the glass edge, so the elements are
drawn to the printed glass diameters of 127.5, 112.9 and 114.8 mm.

Petri's tables list a 44 mm filter. That is far smaller than the front element, so the filter must sit behind the glass. Its
position and thickness are not known, and the model leaves it out.

## Sources

- Petri optical data sheet, "F No 8, f = 1000 mm", undated, published on the petri @ wiki archive:
  [page](https://w.atwiki.jp/petri/pages/308.html), [sheet](https://img.atwiki.jp/petri/attach/308/1709/img214.jpg).
- [Petri accessory guide](https://cameramanuals.org/lenses/petri_accessories.pdf), p. 9, "Petri's Complete Lens System".
- [Petri FT instruction book](https://www.pacificrimcamera.com/rl/03017/03017.pdf), p. 31, table of interchangeable lenses.
- [Petri 1000 mm f/8 page](https://w.atwiki.jp/petri/pages/196.html), petri @ wiki, photographs of the lens.
- [Petri FT lens mount](https://japb.net/theory/lensmounts/petri-ft/), flange distance.

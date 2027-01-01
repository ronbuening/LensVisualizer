# PETRI C.C. AUTO 21mm f/4 — Audit Log

## Source

Petri's optical data sheet headed "F No 4.0, f = 21 mm", the left of three lenses on one page. It is an undated sheet
kept by a former Petri engineer and published on the petri @ wiki archive
([page 308](https://w.atwiki.jp/petri/pages/308.html), [sheet image](https://img.atwiki.jp/petri/attach/308/1706/img205.jpg)).
Its columns are R, d, 有効径 (clear diameter), φ (glass diameter) and 材質 (glass). Dimensions are in millimeters and
are used unscaled.

## Transcription Check

The 15 radii, 14 spacings, 15 clear diameters, nine glass diameters and nine glass names agree with the sheet.

| Surface |       R |    d | Clear Ø | Glass Ø | Glass |
| ------: | ------: | ---: | ------: | ------: | ----- |
|       1 |   52.69 | 11.0 |    58.5 |    60.0 | SK18  |
|       2 |       ∞ |  1.5 |    56.0 |   59.95 | SF8   |
|       3 |   160.5 |  0.1 |    51.0 |         |       |
|       4 |   25.57 |  2.0 |    32.0 |    34.0 | SK18  |
|       5 |   14.03 |  5.0 |    23.5 |         |       |
|       6 |   39.92 |  1.5 |    23.5 |   24.13 | SK18  |
|       7 |   10.12 |  6.9 |    16.5 |         |       |
|       8 |  43.732 |  5.0 |    14.0 |    15.0 | SK18  |
|       9 |    14.6 |  7.9 |    11.0 |   14.95 | SF15  |
|      10 |  −50.76 |  3.3 |     8.2 |         |       |
|      11 |  −49.15 |  1.5 |     8.5 |   13.95 | SF1   |
|      12 |   10.11 | 7.27 |     8.5 |    14.0 | SK10  |
|      13 |  −20.54 |  0.6 |    12.8 |         |       |
|      14 |  −155.8 | 3.12 |    14.6 |    17.0 | BK7   |
|      15 | −20.737 |      |    15.8 |         |       |

The last digit of R9 is written with an almost closed loop and could be read as an 8. The printed focal data settle it.

| Quantity     | Printed | With R9 = 14.6 | With R9 = 14.8 |
| ------------ | ------: | -------------: | -------------: |
| Focal length |   21.60 |        21.6007 |        21.6138 |
| Back focus   |  37.099 |        37.0994 |        37.1478 |
| Front focus  | −19.388 |       −19.3875 |       −19.3839 |

Two rows confirm each other independently. With R5 = 14.03, d5 = 5.0 and R6 = 39.92, surfaces 5 and 6 meet within 0.003 mm at a
diameter of 24.13 mm, the glass diameter printed for element 4.

## First-Order Check

| Quantity at infinity       | Factory sheet |      Model |
| -------------------------- | ------------: | ---------: |
| Focal length               |      21.60 mm |  21.601 mm |
| Back focus                 |     37.099 mm |  37.099 mm |
| Front focus                |    −19.388 mm | −19.388 mm |
| Last vertex to film        |     37.099 mm |  37.099 mm |
| First to last glass vertex |      56.69 mm |   56.69 mm |
| Aperture                   |           f/4 |        f/4 |

The film plane lies 0.0004 mm ahead of the calculated paraxial focus. The spacings add to 56.69 mm. A redrawing of this lens
in a [history of retrofocus lenses](https://zeissikonveb.de/start/objektive/sonstige_objektive/retrofokus.html) labels
the length 55.69 mm, although its own drawing measures 56.69 mm.

The sheet's section agrees with the table to 0.20 mm RMS over the axial positions of the surfaces, with a largest
difference of 0.37 mm. Its axial and vertical scales agree within about 1%.

## Values Not Printed in the Factory Sheet

- **Glass values.** The sheet prints names only. The nd and νd values are those of Ohara's catalog, and of
  Sumita's for SF15. The three printed focal values confirm the indices. They do not test the Abbe numbers. The index of SF8
  has little effect on them, and a change of 0.0005 would still agree within 0.002 mm.
- **Dispersion curves.** SF8, SF1 and SF15 use the curves of the discontinued leaded glasses PBM28, PBH1 and SF15. With
  these the calculated g-line focus lies 0.067 mm ahead of the d-line focus. The lead-free rows S-TIM28, S-TIH1 and
  S-TIM35 would put it 0.047 mm ahead. The sheet prints no color data that could test the choice.
- **Iris position.** The iris stands 1.5 mm behind surface 10 and 1.8 mm ahead of surface 11. A small red mark at the left edge
  of the table marks this 3.3 mm gap. The centers of the oblique beams passed by the printed clear diameters, from 5° to
  the corner, cross the axis 0.8 to 1.9 mm behind surface 10. The redrawing named above draws the iris 1.0 mm behind it.
- **Iris radius.** The paraxial radius at f/4 is 4.048 mm. A real marginal ray for f/4 crosses the iris at 4.130 mm.
- **Cemented faces.** Surfaces 2, 9 and 12 open to the glass edge at Ø59.95, Ø14.95 and Ø13.95. Their printed clear
  diameters are 56.0, 11.0 and 8.5 mm.
- **Outlines.** The air-facing curves run out to half the printed glass diameters. Surfaces 3, 10 and 11 end at small
  chamfers, at Ø58.2, Ø13.0 and Ø12.0 on the sheet's section. Surface 7 ends at Ø18.2, where a cone runs out to Ø24.13.
  The diagram joins those ends to the next edge with one straight line. The clear radii do not depend on these outlines.
- **Elements 3 and 4.** Surfaces 5 and 6 touch at Ø24.13, as the sheet draws them. The sheet carries surface 5 a little
  farther and starts the flat land there, at Ø25.3 by its axial position and about Ø25.6 by its height. The model starts
  it at Ø25.2, which keeps the slope of the rim within the usual limit, and runs it out to Ø34. The edge of element 3 is
  then 3.4 mm thick, against about 3.6 mm drawn. By calculation the curves cross by 0.002 mm at Ø24.13, so surface 6 ends at
  Ø24.12. The curves fill 99.9% of the gap at that height, and the clearance limit is 1. The clear radius of surface 5
  is half the printed 23.5 mm.
- **Smallest stop.** The aperture scale ends at f/16 by default. No Petri document consulted gives the lens's smallest stop.

The rims pass the full f/4 beam on the axis. The chief ray reaches 21.65 mm image height at 45.0°, and 21.7% of the
f/4 beam passes there.

## Product Identification

The sheet names only the aperture and focal length. The FTE instruction book lists a 21 mm f/4.0 wide angle with
automatic diaphragm among the normal lenses, meaning those not coupled to the automatic exposure system. It gives the
camera's mount as the Petri bayonet, the maker's own breech-lock fitting. No other Petri 21 mm lens appears in that list.
The identification is strong.
[FTE instruction book, pp. 2 and 31–32](https://www.cameramanuals.org/petri_pdf/petri_fte.pdf).
Petri's accessory guide does not list a 21 mm lens.
[Accessory guide, p. 9](https://cameramanuals.org/lenses/petri_accessories.pdf).
The design department's schedule of 21 December 1967 enters a "21A F=4" with its design finished on 20 November. Its
later dates for that lens, the glass on 30 March and the other parts on 5 April 1968, are plans.
[Schedule](https://img.atwiki.jp/petri/attach/296/1633/img172.jpg).

The issuer is given in the English form engraved on Petri lens rings, Petri Camera Co., Inc.

## Corrections, 2026-12-25

- The design aperture is the sheet's f/4. The first version entered f/3.92 to obtain an iris radius of 4.13 mm.
- The three cemented faces open to the glass edge. The first version limited them to the printed clear diameters, and
  surface 12 then held the axial beam to f/4.04.
- The outlines follow the printed glass diameters. The first version drew each element only to its clear diameter.
- The Abbe numbers follow Ohara's catalog. The first version used Sumita's, which differ by 0.1. The indices are unchanged.
- 2026-12-25 rim, glass and data review:
  - The concave face of element 3 runs to Ø25.2 before its flat land, as the sheet draws it. It had stopped at the printed
    clear diameter of 23.5 mm, which left the edge of the element 1.9 mm thick. Surface 6 went from Ø24.13 to Ø24.12
    and the clearance limit from 0.92 to 1. The printed clear diameters, and so the light at every field, are unchanged.
  - The centers of the oblique beams lie 0.8 to 1.9 mm behind surface 10. The text had 1.1 to 1.9 mm.
  - The reason for the leaded flint curves and the 1967 schedule are stated.

## Remaining Questions

The instruction book gives no element count, closest distance, smallest stop, filter size or series name for this lens.
No document showing the C.C. Auto engraving on the 21 mm was consulted.
The date of the calculation, the focusing movement and the exact iris position remain unknown.

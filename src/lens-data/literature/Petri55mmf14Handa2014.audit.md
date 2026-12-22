# PETRI 55mm f/1.4 (Handa 2014) — Audit Log

## Source

The “55mm F1.4” table appears on pages 3–4 of the saved copy of _レンズ計算で見るペトリのレンズ_, last updated
9 December 2014. The unnamed editor transcribed the prescription from data supplied by former Petri engineer
Yoshiro Handa (半田善朗) and chose the diameters for the diagrams. [Petri lens table][table]

## Transcription Check

The page images agree with all twelve glass-surface radii, axial spacings, glass names, the 9.76 mm and 8.0 mm
spacings on either side of the stop, and the listed back focus. Dimensions are reproduced in millimetres. Table row
6 is the stop, marked STO in the model, so subsequent glass surfaces are numbered one lower than the table rows.

## First-Order Check

| Quantity at infinity             |    Source table |               Model |
| -------------------------------- | --------------: | ------------------: |
| Focal length                     | 55 mm (heading) | 56.609 mm effective |
| Aperture                         |           f/1.4 |              f/1.40 |
| First to last glass vertex       | 56.190 mm (sum) |           56.190 mm |
| Back focus                       |      37.9738 mm | 37.9713 mm paraxial |
| Last glass vertex to image plane |      37.9738 mm |          37.9738 mm |

The listed image plane lies 0.0025 mm behind the paraxial focus. Infinity is the sole authored focus state.

## Values Not Printed in the Source Table

The d-line indices and Abbe numbers come from Sumita catalog data for the listed glasses. Sumita BASF8, SF15 and
LAKN12 and Schott SF2 resolve to catalog curves. On L2 and L7 the Hoya LAC13 curve approximates LAK13. Its Abbe
number is 53.34 versus 53.4 and its relative partial dispersion PgF is 0.5457 versus 0.5505. L6 retains the
LAKN10 index and Abbe number and has no matched catalog curve.

The clear semi-diameters in surface order are 20.5, 20.5, 18.6, 18.6, 13.3, 12.8, 16.1, 16.1, 16.7, 16.7, 18.0,
and 18.0 mm. They come from the FA-1 booklet section, with a reading uncertainty of about 0.15 mm. The greatest
semi-diameter belongs to the front element. The concave surfaces adjacent to the stop were measured at the ends
of their drawn curves. The geometry check found no surface errors, and the aperture check found no rim limit at
the stated f-number. [FA-1 booklet section][booklet]

The model keeps the listed iris plane 27.82 mm behind the first vertex. The drawn blades sit about 2 mm farther
back. The paraxial stop radius for f/1.4 is 12.98 mm, and the exact axial ray for that f-number reaches the stop
at 12.59 mm. The f-stop list extends to f/16, as in Petri’s depth-of-field table. [FA-1 depth-of-field table][stops]

At a 21.63 mm image height, the axial marginal ray and the corner chief ray clear every rim. The outermost rays
of the corner bundle are vignetted, with about 24% geometric pupil transmission at f/1.4. A 35 mm frame check
reaches the full corner and finds no undersized image circle.

## Product Identification

The glass vertices agree with the FA-1 booklet section to 0.11 mm RMS and 0.24 mm maximum. The section shows the
same five groups, including the two cemented pairs. The source table names the design only “55mm F1.4.” The drawing
establishes a close geometric match while the version identity remains open. [FA-1 booklet section][booklet] ·
[Petri lens table][table]

## Corrections, 2026-12-22

The prescription follows the table without numerical corrections. The catalog displays the source’s nominal
55 mm as the design value. The visible entry describes the seven-element double Gauss and marks its five optical
groups and both cemented pairs. Each element carries its calculated thick-lens focal length in air and a description
of its optical role.

## Remaining Questions

- The reading “Yoshiro” for 善朗 remains unconfirmed.
- Which production version the table describes, and whether the 1967 C.C. Auto and the later EE lens for the FA-1
  share this prescription, remain unresolved.
- The design year remains unknown.

[table]: https://w.atwiki.jp/petri/pages/243.html
[booklet]: https://www.cameramanuals.org/petri_pdf/petri_fa-1-booklet.pdf#page=3
[stops]: https://www.cameramanuals.org/petri_pdf/petri_fa-1.pdf#page=23

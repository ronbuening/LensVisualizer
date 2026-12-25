# PETRI C.C. 200mm f/3.5 PRESET — Audit Log

## Source

Petri's optical data sheet, right half, headed “F No 3.5, f = 200 mm”. It is an undated sheet kept by a former Petri
engineer and published on the petri @ wiki archive ([archive page](https://w.atwiki.jp/petri/pages/308.html),
[sheet](https://img.atwiki.jp/petri/attach/308/1698/img213.jpg)). The left half describes the 135 mm f/2.8. The columns are
radius (R), spacing (d), clear diameter (有効径), glass diameter (φ) and glass name (材質). Below the table stand the focal
length f, the back focus fB and the front focus fF.

## Transcription Check

All nine radii, eight spacings, nine clear diameters, five glass diameters and five glass names agree with the sheet.
Every digit is legible, and no radius carries a minus sign.

The sheet's section draws S9 convex toward the image, but the table prints 340.69 without a sign. The positive value
gives the printed focal length, back focus and front focus. A negative one gives a focal length of 139.10 mm, so the
drawing is a slip and the model follows the table.

As a check on the reading, each digit of the radii and spacings was replaced in turn by every other digit. No
substitute gives the three printed values below more than marginally better than the printed table. The best one, 134.68
at S8, contradicts a clearly written 7.

The distances between the vertices on the sheet's section agree with the printed spacings to 0.23 mm, with a
root-mean-square difference of 0.12 mm.

## First-Order Check

| Quantity                                | Factory sheet |       Model |
| --------------------------------------- | ------------: | ----------: |
| Focal length                            |   200.3443 mm | 200.3442 mm |
| Back focus                              |    99.3033 mm |  99.3033 mm |
| Front focus, ahead of the first surface |   210.3208 mm | 210.3191 mm |
| Last vertex to film                     |    99.3033 mm |  99.3033 mm |
| First to last glass vertex              |     89.882 mm |   89.882 mm |

The front focus differs by 0.0017 mm. The 135 mm lens on the same sheet shows nearly the same difference, 0.0019 mm. The
focal length and back focus agree in both, so the difference points to the sheet's own calculation of the front focus
and not to a wrong entry in the table.

The rims pass f/3.60 on the axis. The clear diameter of S1 sets this limit, 55.6 mm against the 57.2 mm that f/3.5
needs. The printed diameters at S2, S3 and S9 also lie slightly inside the f/3.5 beam, by 0.1 to 0.6 mm in radius. The
corner of the 24 × 36 mm frame is reached at 6.15° with a clear chief ray. Geometric transmission at f/3.5 is 95.7% on
the axis, 76.1% at 3.1° and 53.8% at the corner.

## Values Not Printed in the Factory Sheet

- **Indices and Abbe numbers.** The sheet gives glass names only. The nd and νd values are those of Ohara's glasses
  of the same types (S-BAL35, PBH1, S-BAH27 and PBH4). The printed focal length and back focus confirm the indices.
  Sumita's catalog has the same indices, so the supplier stays open. The Abbe numbers are not tested by the sheet.
- **Dispersion curves.** SF1, BaSF7 and SF4 use the discontinued glasses PBH1 (Ohara), BASF7 (Sumita, νd 41.1) and PBH4
  (Ohara), because flints of that time contained lead. The g-line focus of the model lies 0.157 mm ahead of the d-line
  focus. With Ohara's lead-free S-TIH1, S-BAH27 and S-TIH4 it would lie 0.108 mm ahead.
- **Iris position.** The sheet draws no iris. It stands 8 mm behind S6 and 37.954 mm ahead of S7. The rim of element 3
  reaches 5.7 mm behind the vertex of S6, so the iris is clear of the glass. The photographs in Petri's FT book show the
  aperture rings beside the front elements, which favors the front of the 45.954 mm air space. With the iris in the
  middle or 3 mm ahead of S7, the corner transmission is 54.0% or 54.3%.
- **Iris radius.** 17.90 mm at f/3.5, derived from the f-number.
- **Rims.** The air-facing surfaces stop light at half the printed clear diameters and are drawn to half the printed
  glass diameters, because the sheet's section carries each curve to the glass edge. S6 is the exception. The section ends
  it at a diameter of 40.0 mm, where a 45° chamfer about 1.5 mm deep leads to the 43.0 mm glass diameter. The diagram
  joins the rims of element 3 with one straight edge.
- **Cemented face.** The sheet prints a clear diameter of 29.2 mm at S8. The model opens this face to the 31.95 mm glass
  edge, because a glass-to-glass face cannot stop light. The printed value would not change the transmission.
- **Focus.** The sheet gives the infinity setting only. `focus.closeFocusM` is 10¹⁵ m, which stands for infinity.

## Product Identification

The sheet names the lens by focal length and aperture only. Petri's V6 manual lists a 135 mm f/2.8 and a 200 mm f/3.5
with preset diaphragm (p. 18), the two lenses on this sheet. The FT instruction book lists both again. A photograph of the
lens shows the engraving “petri 1:3.5 f=200mm”, a separate preset ring and stops to f/22.
[Petri V6 manual, p. 18](https://www.cameramanuals.org/petri_pdf/petri_v6.pdf#page=20) ·
[Petri FT instruction book, section 9](https://www.cameramanuals.org/petri_pdf/petri_ft.pdf#page=11) ·
[photograph](https://img.atwiki.jp/petri/attach/173/690/DSC04106.jpg).

Two f/4 lenses are different products. The V3 manual lists a 200 mm f/4 preset lens (p. 19). The accessory guide lists an
automatic 200 mm f/4, whose own Petri sheet ([sheet](https://img.atwiki.jp/petri/attach/308/1699/img212.jpg)) gives a
focal length of 195.083 mm and other radii.
[Petri V3 manual, p. 19](https://www.cameramanuals.org/petri_pdf/petri_v3_flex.pdf#page=20) ·
[Petri accessory guide, lens table](https://cameramanuals.org/lenses/petri_accessories.pdf#page=9).

The company name “Petri Camera Co., Inc.” is the one engraved on Petri lens rings. The V6 manual prints “Petri Camera
Company, Inc.”

## Corrections, 2026-12-25

- The product name, key and element descriptions follow the site's form. Element types follow the radius signs. L4 is a
  positive meniscus of very low power (+1244 mm).
- The iris moved from the middle of the 45.954 mm air space to its front, for the reason given above.
- The design f-number is the printed 3.5, in place of a calculated 3.471, and the aperture scale runs to f/22 instead of
  holding one stop.
- The air-facing surfaces are drawn to the glass diameters with the printed clear diameters as light limits. The
  cemented face opens to the glass edge.
- The glass values and names refer to Ohara's catalog. νd is 61.1 for SK5 instead of 61.2, and 41.2 for BaSF7
  instead of 41.1. The indices are unchanged.
- 2026-12-25 rim, glass and data review:
  - SF4 takes the dispersion of Ohara's leaded PBH4 instead of the lead-free S-TIH4, and BaSF7 that of Sumita's
    discontinued BASF7 instead of Ohara's S-BAH27. nd and νd are unchanged, and the g-line focus moves by 0.009 mm.
  - The front face of element 2 is described as nearly aplanatic. The axial beam meets it at up to 18.5°, not almost at
    right angles.
  - All printed clear and glass diameters were read again. No diameter changed.

## Remaining Questions

The iris position, the moving group and the closest focusing distance are not stated in the sheet or in the Petri
manuals cited here. The sheet has no date, no glass supplier and no field angle.

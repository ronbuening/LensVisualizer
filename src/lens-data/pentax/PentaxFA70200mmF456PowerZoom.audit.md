# PENTAX SMC FA 70-200mm f/4-5.6 POWER ZOOM — Audit Log

## Source

US 5,061,053 A, _Telephoto zoom lens system_, granted on 29 October 1991. Jun Hirakawa is the inventor. The cover prints the assignee as Asahi Kogaku Kogyo K.K., given here in the site's usual form, Asahi Kogaku Kogyo Co., Ltd. The application, 363,656, was filed on 8 June 1989 and claims priority from JP 63-140799 of 8 June 1988. Example 1 is in columns 4–5, with its section and zoom paths in Fig. 1 and its aberration plots in Figs. 2A–2C. Related publications are JP H01-310322 A, JP 2691563 B2 and DE 3918632 A1. They were not compared with the US text. [US 5,061,053 A](https://patents.google.com/patent/US5061053A/en)

## Transcription Check

All 18 radii, the 15 fixed thicknesses and air spaces, the 10 pairs of d-line index and Abbe number, and the three printed rows of focal length, f-number, half-angle, D4, D9 and back focus agree with the page images. Lengths are in millimetres as printed, without scaling. The printed D9 values of 23.68, 10.97 and 3.00 mm are divided at the iris into 22.43, 9.72 and 1.75 mm ahead of it and 1.25 mm behind it.

No error was found in Example 1. In Example 2, which is not used here, R8 is printed as 52.519 without the minus sign that its lens needs.

## First-Order Check

| Quantity at infinity, wide / middle / tele | Patent                  | Model                      |
| ------------------------------------------ | ----------------------- | -------------------------- |
| Focal length (mm)                          | 72.00 / 135.01 / 195.00 | 71.986 / 135.020 / 194.988 |
| Full aperture                              | f/4.1 / f/4.8 / f/5.6   | f/4.1 / f/4.8 / f/5.6      |
| Back focus (mm), patent; paraxial in model | 39.85 / 52.14 / 65.88   | 39.843 / 52.147 / 65.869   |
| Half-angle at the 35 mm frame corner       | 17.2° / 8.9° / 6.2°     | 17.2° / 8.9° / 6.2°        |
| Distortion at that angle                   | −2.8% / +2.4% / +2.1%   | −2.8% / +1.9% / +2.0%      |
| Condition (2), gap change over f_II        | 0.918                   | 0.918                      |
| Condition (3), r2/r3                       | 0.959                   | 0.959                      |
| Condition (4), r3/f_I                      | 0.372                   | 0.372                      |
| Condition (5), average index of group II   | 1.733                   | 1.733                      |
| Condition (7), f_IIIa/f_III                | 1.187                   | 1.187                      |

The patent's distortion values are read from Figs. 2A–2C. The calculated spherical aberration follows the same plots. The image plane stands at the printed back focus, within 0.011 mm of the paraxial focus. The surface geometry shows no edge-thickness or overlap errors at any zoom or focus position.

## Values Not Printed in the Patent

- **Clear radii.** They are measured on Fig. 1, the wide-angle section, scaled from the printed axial distances. The drawn edges are 21.43 mm at L1, 21.02 mm at L2, 10.93 mm at L3, 11.39 mm at L4, 11.44 mm at L5, 12.66 mm at L6, 12.63 mm at L7 and L8, 13.60 mm at L9 and 14.09 mm at L10. The model rounds these values, and each is uncertain by about 0.25 mm. L3 (10.9 mm) and the cemented pair L4–L5 (11.45 mm) have square edges, as drawn. The facing corners of L3 and L4 almost meet in the figure. At the edge of L3 the two faces fill 90.8% of the axial air space and leave 0.21 mm, so the permitted share is raised to 0.91 (`checks.gapSagFrac`). S9 is rounded up to 11.5 mm, because the full-aperture beam at 195 mm needs 11.46 mm there.
- **Iris.** The patent neither tabulates nor draws it. The published section shows it 1.25 mm ahead of S10 with an opening radius of about 11.9 mm at the wide end. The model uses that position, which is an inference, and moves the iris with group III. The astigmatism plots agree with a stop just ahead of S10. The radius follows from the printed f-numbers and is 12.05, 11.86 and 11.67 mm at the three printed positions. The f-numbers of the calculated positions follow from an opening that changes evenly between those values.
- **Zoom positions.** The rows at 72, 135.01 and 195 mm are printed. The other 12 are calculated for a fixed film plane. Group I advances evenly, as the straight arrow in Fig. 1 shows. The back focus is a quadratic function of that advance through its three printed values, and D4 and D9 are solved for focus. No gap reverses. Group II moves about 1 mm toward the film and then returns. The printed rows show the same: group II is 0.42 mm nearer the film at 135 mm than at 72 mm. At infinity the paraxial focus stays within 0.025 mm of the film plane at and between the rows, and the focal length interpolated between rows is within 0.09 mm of the traced value.
- **Focus.** The patent names group I as the focusing group (col. 1 and claim 1) and prints no near spacings. The near rows are calculated for a subject 1.1 m from the film by moving group I alone. The travel is 14.69 mm at 72 mm, 15.08 mm at 135 mm and 15.32 mm at 195 mm. Over the whole zoom and focus range the paraxial focus stays within 0.041 mm of the film plane.
- **Glass names.** The patent names no glass. The five Ohara types match the printed values to within 0.00001 in nd and 0.07 in νd. The C-line and g-line curves calculated with them were compared with the plots in Figs. 2A–2C. They agree to within about 0.1 mm at 72 and 195 mm, and to about 0.15 mm at the edge of the pupil at 135 mm. Older dense flints with the same nd and νd change the g-line curves by at most 0.04 mm, which the plots cannot separate.

## Product Identification

The link to the production lens is probable, and Example 1 is the closest published design. Pentax's manual lists the SMC Pentax-FA Zoom 70-200mm f/4-5.6 with 10 elements in 8 groups, an angle of view of 34.5–12.5°, a minimum distance of 1.1 m, a magnification of 0.25×, a smallest aperture of f/32–45, a size of 73 × 116.5 mm, a weight of 465 g and a 49 mm filter. [Pentax manual, pp. 34–35](https://allphotolenses.com/public/files/pdfs/3ee0d46a6dba0477fce85c4aff2e2b16.pdf) Example 1 has the same count, an angle of view of 34.4–12.4° and a calculated magnification of 0.248× at 1.1 m. At the wide end its front vertex stands 114.0 mm ahead of the K mount's flange, which fits a barrel of 116.5 mm.

No section drawing by Pentax was found. The only one is an uncredited drawing on the lens's page at All About Photographic Lenses. It is not a copy of a patent figure. [Drawing](https://allphotolenses.com/lenses/item/c_2005.html) It was compared with all five examples at the surface vertices, using one scale and one axial offset. The reading uncertainty is about 0.16 mm.

| Example | RMS, S1–S18 (mm) | Largest difference (mm) | RMS, S1–S14 only (mm) | Cemented pairs as drawn |
| ------: | ---------------: | ----------------------: | --------------------: | ----------------------- |
|       1 |             0.98 |                    2.55 |                  0.22 | yes                     |
|       2 |             3.76 |                    7.75 |                  1.03 | no                      |
|       3 |             1.66 |                    4.78 |                  1.34 | no                      |
|       4 |             2.68 |                    6.88 |                  0.44 | yes                     |
|       5 |             1.16 |                    2.81 |                  0.35 | yes                     |

The drawing departs from Example 1 at the rear. Fitted on S1 to S14, it puts L9 2.6 to 3.1 mm further back and L10 0.9 to 1.1 mm further forward. Both exceed the reading uncertainty, so the production lens probably has a different rear unit. The drawn curvatures do not separate Examples 1 and 5. The drawing's vertical scale is about 7% larger than its axial scale, so it was not used for the clear radii.

A Wikipedia article on Jun Hirakawa links the FA 70-200mm f/4-5.6 to this patent but gives no further evidence. [Jun Hirakawa](https://en.wikipedia.org/wiki/Jun_Hirakawa)

The year 1991 and the nine diaphragm blades come from one reference that is not by Pentax. The manual gives neither. [All About Photographic Lenses](https://allphotolenses.com/lenses/item/c_2005.html)

## Corrections, 2026-12-24

The prescription and the image plane were already as printed and are unchanged. The earlier model differed as follows:

- **Rims.** The radii were estimates. Those of L9 and L10 were 13.0 mm, 0.6 to 1.1 mm smaller than drawn, and those of L1 and L2 were 22.0 mm, 0.6 to 1.0 mm larger. All are now taken from Fig. 1.
- **Iris.** It stood 1.5 mm ahead of S10. It is now 1.25 mm ahead, where the published section shows it.
- **Zoom rows.** It had 201 positions. The three printed rows and 12 calculated ones are enough to hold focus.
- **Focus.** It was limited to infinity. The calculated travel of group I to 1.1 m has been added.
- **Aperture.** The smallest aperture was f/22 at every zoom position. It is now f/32 at the wide end and f/45 at telephoto, as Pentax states, and the nine blades are given.
- **Glass.** The elements had no catalog equivalents. All five glasses now have one.
- **Image circle.** A diameter of 43.26 mm was stated as if published. The patent prints no image height, so the value was removed and the 35 mm frame sets the field.
- **Source.** The inventor was missing and has been added.
- **Names.** The product name, element descriptions and brackets are now in plain form.

2026-12-24 rim and glass review:

- **S6 and S7.** S6 rises from 10.75 to 10.9 mm and S7 from 10.95 to 11.45 mm, their drawn edges. L3 and L4 are drawn with square edges, and the smaller radii gave L4 a slanted edge that the figure does not show. The permitted share of the air space between them rises from the default 0.90 to 0.91. The corner light is unchanged at 65%, 68% and 76%.
- **Source of the clear radii.** All of them are readings of Fig. 1 except S9, which stays at 11.5 mm, 0.06 mm above its drawn edge, because the 195 mm beam needs 11.46 mm.
- **Other rims.** A second measurement of Fig. 1 agrees with the remaining radii to 0.1 mm.
- **Glass.** The labels are unchanged. With the present dense flint the paraxial g-line shifts are +0.01, +0.06 and +0.18 mm at the three printed positions. With the older PBH6 they are −0.01, +0.04 and +0.14 mm. Figs. 2A–2C show about +0.01, +0.04 and +0.17 mm.

## Remaining Questions

- **Rear unit.** The positions of L9 and L10 in the production lens are unknown. A section drawing by Pentax would settle how close Example 1 is.
- **Iris position.** It rests on the uncredited drawing alone, apart from the general support of the astigmatism plots.
- **Mid-zoom distortion.** Fig. 2B shows about +2.4% at 8.9°, and the printed table gives +1.9%. The cause was not found.
- **Zoom path.** The true positions of the groups between the printed rows are not known.
- **Corner light.** The estimated geometric transmission at the corner is about 65% at 72 mm, 68% at 135 mm and 76% at 195 mm. These values have not been compared with a published measurement.
- **Production data.** The glass suppliers are undocumented.

# PENTAX SMC DA 18-135mm f/3.5-5.6 ED AL [IF] DC WR — Audit Log

## Source

US 2012/0002298 A1, _High zoom-ratio zoom lens system_, published on 5 January 2012. Koji Kato is the inventor and Hoya Corporation the assignee. It was filed on 28 June 2011 as application 13/170,612 and claims priority from JP 2010-151280 of 1 July 2010. Embodiment 6 is given in Tables 21–24 on p. 10 of the text, with Table 29 on p. 11 listing the values of the conditions. Figs. 31–33 show the telephoto end, Figs. 34–36 the wide end and Fig. 43 the zoom paths. [US 2012/0002298 A1](https://patents.google.com/patent/US20120002298A1/en)

## Transcription Check

All 25 radii, the fixed thicknesses and air spaces, the 14 d-line index and Abbe-number pairs, the seven aspheric coefficients and the three rows of f, f-number, D5, D14, D21 and back focus agree with the page images of Tables 21–23. Lengths are in millimetres as printed, without scaling.

The aspheric formula in ¶0102 runs two terms together and prints them as "A6y⁸". The definitions in ¶0104 and the headings of Table 23 give A6 as the sixth-order and A8 as the eighth-order coefficient, and the model uses them that way. With these terms, the chief ray at each printed half-angle reaches the printed 14.24 mm image height.

The conic constant is zero on both aspheres, so its convention makes no difference.

## First-Order Check

| Quantity at infinity, wide / middle / tele | Patent                               | Model                                    |
| ------------------------------------------ | ------------------------------------ | ---------------------------------------- |
| Focal length (mm)                          | 18.60 / 70.08 / 131.83               | 18.599 / 70.082 / 131.821                |
| Full aperture                              | f/3.60 / f/5.20 / f/5.81             | f/3.60 / f/5.20 / f/5.81                 |
| Back focus (mm), patent; paraxial in model | 36.82 / 60.709 / 69.652              | 36.820 / 60.704 / 69.641                 |
| Length, S1 to image (mm)                   | 116.95 / 153.43 / 168.45             | 116.954 / 153.429 / 168.450              |
| Half-angle at 14.24 mm image height        | 38.35° / 11.16° / 6.01°              | 38.34° / 11.15° / 6.01°                  |
| G1 / G2 / G3 / G4 focal length (mm)        | 81.918 / −12.392 / 43.682 / 45.748   | 81.917 / −12.392 / 43.682 / 45.748       |
| Conditions (1) / (2) / (3) / (4) / (5)     | 0.95 / −3.82 / 59.84 / 0.22 / −0.651 | 0.955 / −3.824 / 59.841 / 0.219 / −0.651 |

The image plane stands at the printed back focus. The largest distance from the paraxial focus at a printed position is 0.011 mm, at telephoto. The surface geometry shows no edge-thickness or overlap errors at any zoom or focus position.

## Values Not Printed in the Patent

- **Clear radii.** Those of G1, G3 and G4 are measured on Fig. 34, the wide-angle section, which was scaled along and across the axis from the prescription. The outline agrees with the prescription to 0.04 mm RMS. Fig. 31, the telephoto section, gives radii up to 0.24 mm larger. In G2 the drawn edges are 11.48 mm at S6A and S7, 8.27 mm at S9 and S10, 7.87 mm at S11 and S12, and 7.65 mm at S13 and S14. The curve at S8 ends at 8.47 mm, and the figure continues it with a flat edge to 11.48 mm, which the model draws as an opaque land. The model widens these radii to 11.55, 8.35, 8.03, 7.8 and 8.7 mm, for the reason given next.
- **Edges of G2.** Figs. 33 and 36 plot the lateral aberration at image heights of 7.90, 11.85 and 14.24 mm, telephoto and wide. Every curve fills the full width of its plot. Traced over the whole iris, the d-line curve at 14.24 mm and 18.6 mm would reach −0.35 mm, but the plot ends at −0.03 mm. The plots therefore cover only the beam that the lens passes, stretched to full width about its center. The two ends of each curve were found by fitting its shape:

| Position, image height | Beam in Figs. 33 and 36 | Drawn edges | Model |
| --- | ---: | ---: | ---: |
| 18.60 mm, 7.90 mm | −1.00 to +0.85 | −1.00 to +0.86 | −1.00 to +0.86 |
| 18.60 mm, 11.85 mm | −0.81 to +0.63 | −0.76 to +0.70 | −0.81 to +0.70 |
| 18.60 mm, 14.24 mm | −0.50 to +0.56 | −0.37 to +0.55 | −0.49 to +0.55 |
| 131.83 mm, 7.90 mm | −1.00 to +0.96 | −1.00 to +0.96 | −1.00 to +0.96 |
| 131.83 mm, 11.85 mm | −0.60 to +0.90 | −0.61 to +0.91 | −0.61 to +0.91 |
| 131.83 mm, 14.24 mm | −0.35 to +0.86 | −0.34 to +0.87 | −0.34 to +0.87 |

The ends are fractions of the iris radius, good to about 0.02. The drawn edges fail at two lower ends at the wide setting. Both of those rays cross S11 at 8.02 to 8.04 mm, and one of them needs 8.70 mm at S8. The model uses the smallest radii that let them pass. The upper end at 11.85 mm remains 0.07 too far out, and no edge that explains it was found.
- **Iris.** Table 21 places it 0.7 mm ahead of S16, and ¶0067 states that it moves with G3. Its radius is not printed. The three printed f-numbers need real-ray radii of 6.686, 6.683 and 6.683 mm, so the model keeps one opening at all zoom positions. The model sets it to 6.62 mm by paraxial calculation, 1% below those values. The f-numbers between the printed positions follow from that opening.
- **Zoom positions.** The rows at 18.60, 70.08 and 131.83 mm are printed. The other 23 are calculated for a fixed image plane. The position of G2 and the G3–G4 gap follow smooth curves in the logarithm of the focal length through their printed values, and G1 and G4 are solved for focal length and focus. At infinity the paraxial focus stays within 0.018 mm of the image plane at and between the rows. The focal length interpolated between rows is within 0.1 mm of the traced value.
- **Group paths.** The patent says that every group moves monotonically toward the subject from wide to telephoto (¶0068), and Fig. 43 draws a plain arrow for each. The printed rows agree: from 18.60 to 70.08 and then to 131.83 mm, G1 advances 36.48 and 15.02 mm, G2 6.18 and 3.71 mm, G3 with the iris 18.93 and 8.40 mm, and G4 23.89 and 8.94 mm. In the calculated rows no group reverses, and the G3–G4 gap closes steadily.
- **Focus.** The patent names G2 as the focusing group and its direction (¶0074) but prints no near spacings. The near rows are calculated for a subject 0.4 m from the image plane by moving G2 alone. The travel is 0.90 mm at 18.60 mm, 2.96 mm at 70.08 mm and 5.83 mm at 131.83 mm. Over the whole zoom and focus range the paraxial focus stays within 0.023 mm of the image plane, and within 0.020 mm of the small offset that the printed back focus values themselves carry.
- **Glass names.** The seven Ohara types and Hoya BSC7 and FC5 match the printed values to within 0.00001 in nd and 0.06 in νd. The patent names no glass. Hoya lists types with the same values for six of the seven, so the choice rests on the g-line curves of Figs. 32A and 35A. With the Ohara types the calculated spherical aberration at the g line differs from the plots by 0.004 mm RMS at both telephoto and wide. With the Hoya types it differs by 0.038 mm at telephoto and 0.013 mm at wide. The resin has no catalog equivalent. The ED designation of L41 comes from Pentax's drawing.

## Product Identification

The link to the production lens is probable. Pentax's specification of 13 elements in 11 groups, one ED element, one hybrid aspherical element and one glass-molded aspherical element agrees with Embodiment 6, as do the positions of these elements in its section drawing. [Pentax product page](https://www.ricoh-imaging.co.jp/english/products/lens/k/standard/smcpentax-da18-135/)

The drawing was compared with all seven embodiments at 25 surface vertices, using one scale and one axial offset. The reading uncertainty is about 0.05 mm.

| Embodiment | RMS difference (mm) | Largest difference (mm) | Telephoto focal length (mm) |
| ---------: | ------------------: | ----------------------: | --------------------------: |
|          1 |               0.522 |                    1.18 |                      131.23 |
|          2 |               0.250 |                    0.55 |                      131.27 |
|          3 |               0.165 |                    0.46 |                      131.33 |
|          4 |               0.237 |                    0.60 |                      130.98 |
|          5 |               0.543 |                    1.56 |                      131.05 |
|          6 |               0.190 |                    0.33 |                      131.83 |
|          7 |               0.360 |                    0.93 |                      134.90 |

Embodiments 3 and 6 have the same element count and the same ED and aspherical positions, and the drawing cannot separate them. It matches neither exactly. The front of L32 is drawn with a radius of about 29 mm, against 25.5 mm in Embodiment 3 and 22.6 mm in Embodiment 6. The front of L41 is drawn at about 18 mm, against 19.9 and 20.5 mm. The production prescription probably differs from both. Embodiment 6 is used because its focal lengths and angle of view (131.83 mm, 76.7–12.0°) are nearer the marketed values (135 mm, 76–11.9°) than those of Embodiment 3 (131.33 mm, 76.9–12.1°).

Pentax gives the diaphragm as rounded with seven blades, the smallest aperture as F22–38, the filter as 62 mm, the closest focus as 0.4 m and the maximum magnification as 0.24×. The calculated magnification at 131.83 mm and 0.4 m is 0.238×. The lens was announced on 21 September 2010 for sale from mid-November. [English announcement](https://www.ricoh-imaging.co.jp/english/news/2010/201020.html) · [Japanese announcement](https://www.ricoh-imaging.co.jp/japan/news/2010/201020.html)

## Corrections, 2026-12-23

The prescription and the image plane were already as printed and are unchanged. The earlier model differed as follows:

- **Source.** It cited the later grant, US 8,514,496 B2, and its later assignee. The tables were read from the 2012 application, so the application and Hoya Corporation are now given.
- **Rims.** The radii were estimates. The radius at S8 was 11.2 mm, although Fig. 34 ends the curve at 8.47 mm. All radii were first set to the figure; those of G2 were widened later (below).
- **Zoom rows.** It had 65 positions, and its calculated G3–G4 gap reversed direction twice. The present 26 rows open or close each gap steadily and move every group only toward the subject.
- **Focus.** It was limited to infinity. The calculated movement of G2 to 0.4 m has been added.
- **Aperture.** The smallest aperture was f/22 at every zoom position. It is now f/22 at the wide end and f/38 at telephoto, as Pentax states, and the diaphragm is marked as rounded.
- **Names.** The product name, element descriptions and glass labels are now in plain form, with the resin layer counted as part of L21.
- 2026-12-24 review:
  - **Glass equivalents.** L11 and L23 changed from Hoya FDS90 to Ohara S-TIH53, L13 and L24 from TAF1 to S-LAH66, L21 and L22 from TAFD5F to S-LAH55, L33 from BAFD7 to S-BAH27, L41 from FCD1 to S-FPL51, and L43 from M-BACD5N to L-BAL35. Both sets match the printed nd and νd, but only the Ohara set follows the g-line curves in the patent's plots.
  - **Edges of G2.** S6A to S14 are 0.07 to 0.23 mm larger than drawn, because the lateral aberration plots show a wider beam at the wide end than the drawn edges pass. Light in the corner rises from 47% to 54% at 18.6 mm and from 59% to 62% at 20.2 mm. From 21.9 mm upward it is unchanged. The clear radii now rest on two kinds of evidence, the section and the plots, so `source.sdSource` is no longer declared.

## Remaining Questions

- **Front rim.** Fig. 34 gives a radius of 24.91 mm, and Pentax's drawing puts the outer edge of this element at about 25.6 mm. The figure reading was kept. It passes the corner chief ray at every zoom position.
- **Corner light.** The estimated geometric transmission at the corner is 54% at 18.6 mm, 58% at 70 mm and 61% at 131.8 mm, and between 48% and 62% at the calculated positions. These values have not been compared with a published measurement.
- **Zoom path.** The true positions of the groups between the printed rows are not known. The calculated path is one of many that satisfy the printed rows and the patent's text.
- **Close focus.** Neither the patent nor Pentax's pages give the travel of G2, so the calculated values cannot be checked beyond the 0.24× magnification.
- **Grant.** The prescription tables of US 8,514,496 B2, granted on 20 August 2013, were not compared with those of the application.
- **Production data.** The glass suppliers and the resin are undocumented.

# SONY E 10-18mm f/4 OSS — Audit Log

## Source

WO 2014/007298 A1, _Zoom Lens_ (ズームレンズ), by Dayong Li (李 大勇) and Naoki Miyagawa (宮川 直己) for Tamron Co., Ltd. and Sony Corporation. Priority July 3, 2012 (JP 2012-149558), filed July 3, 2013, published January 9, 2014. Example 2 (実施例2) is in ¶0061–0075, printed pp. 14–18 (PDF pp. 15–19), with the section in Fig. 3 (PDF p. 40) and the aberrations in Fig. 4 (PDF p. 41). The dimensions are used without scaling. [Patent record](https://patents.google.com/patent/WO2014007298A1/en)

The optical section and the positions of the aspherical and Super ED elements come from Sony's α lens brochure, Fall 2012, p. 64. Specifications come from Sony's [specification page](https://www.sony.jp/ichigan/products/SEL1018/spec.html), [product page](https://www.sony.jp/ichigan/products/SEL1018/) and [lens page](https://www.sony.jp/ichigan/lens/e/SEL1018/). The release date is in Sony's [announcement of October 30, 2012](https://www.sony.jp/CorporateCruise/Press/201210/12-1030/). The first announcement date, September 12, 2012, is from [DXOMARK](https://www.dxomark.com/Lenses/Sony/Sony-E-10-18mm-F4-mounted-on-Sony-NEX-7---Specifications__736).

## Transcription Check

All 99 printed values of Example 2 were compared with the page images: radii, thicknesses, eleven index and Abbe pairs, five conic constants with their polynomial terms, and the four changing spaces at three zoom positions. They agree with the file apart from the two deliberate differences below, the telephoto D(13) and the form of the conic constant.

## First-Order Check

| Quantity                             | Patent, wide / middle / tele | Model, wide / middle / tele |
| ------------------------------------ | ---------------------------- | --------------------------- |
| Focal length (mm)                    | 10.30 / 12.51 / 17.52        | 10.300 / 12.510 / 17.516    |
| Aperture                             | f/4.10 at all three          | f/4.10 at all three         |
| Back focus (mm)                      | 17.1566 / 19.4914 / 24.4295  | 17.1565 / 19.4916 / 24.4296 |
| Half-field to 14.175 mm image height | 55.05° / 48.75° / 38.28°     | 55.0° / 48.7° / 38.2°       |
| G1 focal length (mm)                 | −18.448                      | −18.448                     |
| G3 focal length (mm)                 | 17.663                       | 17.663                      |
| G4 focal length (mm)                 | −18.226                      | −18.226                     |
| G2 and G3 together (mm)              | 13.590 / — / 13.502          | 13.590 / 13.568 / 13.502    |

The model back focus is the paraxial focus behind S20, in air. The printed back focus is used as the image plane, with the cover plate converted to its equivalent in air, and the difference is at most 0.0002 mm. The printed half-fields belong to the patent's own image height, which it does not state.

A check of the surface geometry finds no edge or overlap error. No rim limits the axial f/4.1 beam at any of the eleven zoom rows, and the chief ray reaches the APS-C corner at all of them. The rims pass 75% of the corner beam at the wide end, 96% at 12.51 mm and 87% at telephoto.

At f/4.1, with the cover plate, the marginal ray focuses 0.017 and 0.013 mm short of the paraxial focus at the wide and middle positions and 0.002 mm beyond it at telephoto, in agreement with Fig. 4. At the wide end the C′ (643.8 nm) and g foci lie 0.026 and 0.055 mm behind the reference focus, against about 0.03 and 0.05 mm for the C and g curves in Fig. 4.

## Values Not Printed in the Patent

- **Index line.** The column is headed nd and ¶0120 names the d line. Ten of the eleven indices equal HOYA catalog values at the e line to five decimals, with the printed Abbe number, and none equals one at the d line. Example 3 prints the same eleven Abbe numbers with d-line indices. Every element is therefore marked as e-line. The ten glass labels each resolve to the named HOYA row. The resin matches no catalog row and stays unmatched.
- **Clear radii.** Read from the ends of the curved faces in Sony's section, to about 0.1 mm. S7 is drawn to 9.8 mm and kept at 10.0 mm; at 9.9 mm the light at 52° falls by more than 3 points at the wide end. The flat rims drawn outside S2, S7, S8, S14A, S15A, S16, S19A and S20A are modelled. The rear flats of L2, L5 and L8 lie outside a cemented joint and cannot be, so these elements taper there. The hidden joint S4 takes the 10.7 mm radius of S5A. S2 is 12.7 mm, where it meets the flat rear edge of L1. L1 and L2 nearly touch there, so `checks.gapSagFrac` is 0.97. The usual limit of 0.90 would cut S2 to 12.4 mm and the wide corner beam to 57%.
- **Iris.** The position is printed (S10). The radius is calculated for f/4.1: 4.31, 4.61 and 5.25 mm at the printed positions.
- **Zoom rows.** Three rows are printed. Eight are calculated, with G2 and G4 moving together as in the printed rows. Between rows the paraxial image stays within 0.014 mm of the image plane at infinity and 0.015 mm at 0.25 m.
- **Focus.** No near spacing is printed. ¶0066 says that G3 moves toward the subject. The travel to 0.25 m is calculated: 0.12, 0.16 and 0.24 mm, giving 0.059×, 0.070× and 0.096×. These states are not marked as published.

- **Cover plate.** The data table and Fig. 3 show no plate in front of the image. The model adds one, for these reasons:
  - Without it the meridional field curve lies 0.15 to 0.3 mm too far toward the lens at full field in all three states of Fig. 4. With about 2 mm of plane glass the curves agree with the figure.
  - With the plate the half-fields to 14.175 mm are 55.01°, 48.70° and 38.23°, against the printed 55.05°, 48.75° and 38.28°. Without it they are 54.93°, 48.64° and 38.19°.
  - Sony prints such a plate for the E 50mm f/1.8: 2.0 mm, nd 1.5168, νd 64.2 ([JP 2012-242690 A](https://patents.google.com/patent/JP2012242690A/en), Example 2, surfaces 19–20). The model uses these values.
  - [Sony's MTF chart](https://www.sony.co.uk/electronics/camera-lenses/sel1018) agrees. At full aperture, 10 and 30 lp/mm and six image heights from 0 to 14.2 mm, the model with the plate differs from it by 0.07 RMS at 10 mm and 0.03 at 18 mm. Without the plate the differences are 0.12 and 0.04. The resin was given nd 1.5361 for this comparison, which corresponds to its printed e-line index. One focus plane per zoom position was chosen for the closest match. The chart did not set the thickness.
  - The printed back focus is kept as the equivalent in air, so S20 stands 2.0/1.51872 + 1.0 mm nearer to the plate than the printed value. The 1.0 mm behind the plate is arbitrary and has no optical effect.

## Product Identification

Strong. With one scale and one axial offset, 18 vertices of Example 2 agree with Sony's section to 0.055 mm RMS and 0.16 mm at worst, at the front of L8. The other examples give 0.93 (Example 1), 0.31 (Example 3), 0.42 (Example 4) and 1.11 mm (Example 5). With the group spacings left free, Example 2 gives 0.052 mm and Example 3 gives 0.121 mm. Element and group counts, cemented pairs, the three aspherical elements and the Super ED element agree with Sony's drawing and specifications.

L9 carries an inferred special-dispersion mark because Sony colours that element as Super ED glass. The patent does not name it as such.

## Corrections, 2026-12-23

- **Telephoto D(13).** Printed 4.6373 mm, applied 4.8373 mm. The printed value gives a focal length of 17.500 mm, 13.444 mm for G2 and G3 together, an image 0.017 mm behind the printed plane, and D(13) + D(15) = 6.879 mm. The applied value gives 17.516 mm, 13.502 mm, 0.0001 mm and 7.079 mm. The patent states 17.52 mm and 13.502 mm, and the other two rows both sum to 7.079 mm. Fig. 4 shows the axial focus on the image plane. `source.errata` has no form for one value of a zoom row, so the change is recorded here, in the file header and in the analysis. The earlier file kept the printed value.
- **Conic constant.** The file stores the printed K minus 1, so S5A holds −0.2453 for the printed 0.7547 and the other four faces hold zero for the printed 1.0000. Read as the usual constant, the printed numbers would give marginal errors of −1.24, −1.80 and −3.91 mm, which Fig. 4 rules out. The equation in ¶0122 is misprinted; it does contain (1 + k), which taken literally points to the rejected reading, but Fig. 4 excludes that.
- **Index line.** The earlier file treated the indices as d-line values.
- **Rims.** The earlier clear radii were estimates. They now follow Sony's section.
- **Zoom rows.** The earlier file had 257 closely spaced rows. Eleven now cover the range, of which three are printed.
- **Focus.** The earlier file held infinity only. The calculated travel of G3 to 0.25 m is added.
- **Inventors and image circle.** The two inventors were missing and are added. An image circle of 28.4 mm had no source and is left out, so the APS-C diagonal applies.
- **Condition (2).** The patent prints −1.0319 for F_F / F_I. The printed focal lengths give −0.969, and −1.0319 is the inverse ratio. Both satisfy the condition. No data value depends on it.
- 2026-12-24 review:
  - **Clear radii.** The ends of the curved faces were read again from the line art of Sony's section. S1 changes from 17.3 to 17.5 mm (drawn 17.5), S7 from 10.3 to 10.0 (drawn 9.8), S8 from 5.3 to 5.1 (drawn 5.0), S16 from 7.6 to 7.4 (drawn 7.4) and S19A from 7.1 to 7.35 (drawn 7.35). The other radii agree with the drawing to about 0.1 mm.
  - **Flat rims.** The flats Sony draws outside the curved faces are added: S2 to 17.5 mm, S7 to 11.0, S8 to 5.8, S14A and S15A to 8.0, S16 to 8.8, S19A and S20A to 8.5.
  - **Corner light.** Unchanged at 77% at the wide end, 98% to 96% at 12.51 mm and 90% to 87% at telephoto. The largest loss at any zoom row is 2.8 points at infinity and 2.9 points at 0.25 m. The drawn 9.8 mm at S7 and 5.0 mm at S8 would cost up to 5.6 points.
  - **Cover plate.** A 2.0 mm sensor cover plate is added in front of the image. Light in the corner at the wide end changes from 77% to 75%, because the image height is reached at a slightly larger angle. At the other positions it stays within half a point.

## Remaining Questions

- The production prescription, finished clear diameters and glass suppliers are not published. The 0.16 mm difference at the front of L8 may be a production change or a drawing tolerance.
- The resin of the L2 layer is not identified, so its dispersion is estimated from the printed Abbe number.
- The patent does not state its image height, the shift distance of L4 or any near spacing.
- The cover plate is inferred. Its true thickness, glass and position in the design are not published.

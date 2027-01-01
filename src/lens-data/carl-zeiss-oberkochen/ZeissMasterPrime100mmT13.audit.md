# CARL ZEISS MASTER PRIME 100mm T1.3 — Audit Log

## Source

[US 2007/0236805 A1](https://patents.google.com/patent/US20070236805A1/en), "Objective Lens", Juergen Klein, Juergen Noffke and Dietmar Gaengler (printed without umlauts), published October 11, 2007. It continues PCT/EP2005/009484 of September 3, 2005. Priority: DE 10 2004 043 611.8 and DE 20 2004 020 515.7 of September 7, 2004 and DE 10 2005 025 204.4 of May 25, 2005. The lens is Example 4: ¶0048 to ¶0054 and ¶0060, Figs. 4A and 4B, Claims 10 and 11. No scaling.

The German publication [DE 10 2005 025 204 A1](https://patents.google.com/patent/DE102005025204A1/en) gives the inventors as Jürgen Klein, Jürgen Noffke and Dietmar Gängler and names Carl Zeiss AG.

The U.S. front page names no assignee. The assignment of this application from the three inventors to Carl Zeiss AG is dated June 5 to 18, 2007 and was recorded on June 28, 2007 (reel 019491, frame 0593), before publication. [Assignment record under US 7,446,944 B2](https://patents.google.com/patent/US7446944B2/en).

## Transcription Check

The table is printed four times: in Fig. 4B, after ¶0054 and in Claims 10 and 11. All 23 radii (the iris plane included), 23 distances, 12 index and Abbe-number pairs and 6 aspheric constants agree with the page images, and the four copies agree with each other. Surface 1, a plane at zero distance in front of the lens, is left out, and surface 25 is the image.

## First-Order Check

| Quantity                   |                              Patent |                              Model |
| -------------------------- | ----------------------------------: | ---------------------------------: |
| Focal length, infinity     | 99.80 mm (table), 99.797 mm (¶0060) |                          99.795 mm |
| Last surface to the image  |                           40.123 mm | 40.123 mm used, 40.122 mm paraxial |
| First surface to the image |                    201.373 mm (sum) |                         201.373 mm |
| Focal length at 0.019×     |                           98.880 mm |                          98.880 mm |
| Focal length at 0.062×     |                           97.122 mm |                          97.122 mm |
| Focal length at 0.114×     |                           95.399 mm |                          95.399 mm |
| f-number                   |                         Not printed |                             f/1.24 |

Spherical aberration of the f/1.24 edge ray is +0.004 mm along the axis. It stays within 0.02 mm at smaller apertures and grows to +0.10 mm at f/1.20. Without the aspheric terms it would be +9.2 mm at f/1.24, which confirms that the constants A to F belong to h⁴ to h¹⁴ on a spherical base. The patent prints no equation, only "series constants" in the notation of Code V (¶0032), so `source.omissions` records the reading.

A check of the surface geometry finds no edge-thickness or overlap error. The ray-traced f/1.24 axial beam passes every surface. The principal ray reaches the 15.57 mm corner of the image circle at 8.89° without obstruction. At that angle 37% of the full beam passes, by geometry alone.

## Values Not Printed in the Patent

- **Near focus:** the rows for 5.33, 1.71 and 0.99 m are calculated. For each printed pair of magnification and focal length, the movements of groups III and IV are solved with L12 and the image plane fixed: 2.340 / 3.511, 7.577 / 10.994 and 13.951 / 19.377 mm toward the subject. The row for 1.25 m (10.631 / 15.128 mm) uses a focal length interpolated between the printed ones. The image stays within 0.012 mm of its infinity position at and between the rows. The object distances are calculated as well, so no row is marked as published.
- **Fixed last element:** the table ends the rear focusing group at surface 22, and Zeiss's drawing leaves L12 in place. ¶0049, ¶0052 and Fig. 4A count L12 as part of group IV. The model follows the table and the drawing.
- **Iris motion:** the iris moves with the rear group, as drawn. ¶0048 allows this or a fixed iris.
- **f-number:** 1.24, from the beam and iris drawn in Zeiss's section. Zeiss's paper gives 1.2 for the series (p. 24), which is the same value rounded. The beam in the patent's Fig. 4A is about f/1.30. The first-order iris radius for f/1.24 is 20.83 mm and the ray-traced one 20.52 mm; the drawn iris measures 20.6 to 20.7 mm. The model opens to 20.83 mm, so the rims take about 3% of the widest axial beam.
- **Clear heights:** measured on the infinity section of Fig. 31 in Zeiss's paper, with a reading error of about 0.2 mm. In order from S2: 44.7, 43.9, 43.6, 43.6, 40.4, 40.4, 38.4, 36.5, 32.5, 32.5, 26.2, 21.2, iris, 19.7, 24.5, 24.5, 24.9, 24.9, 22.6, 22.6, 21.5, 19.4 and 19.4 mm. S3, S9, S13 and S15 carry the flat rims of the drawing, out to 44.7, 38.4, 26.2 and 23.4 mm. Fig. 4A of the patent agrees within about 1 mm. Both drawings show L7 and L11 with straight edges about 1 mm lower than those of L8 and L10. The model has one height for each cemented face and gives it the taller edge, so L7 and L11 are drawn with a slight taper.
- **Glass names:** identified from the printed numbers; the patent names no glass. The printed indices are not the d-line values it claims (¶0033) but the catalog curves evaluated at 587.0 nm, to 0.000005, and the printed Abbe numbers agree with the catalogs to 0.01. The largest index difference is 0.000004. L3 is the one exception in Abbe number: its index is that of S-FPL53, but 94.99 is printed and the catalog gives 94.95. No glass in the catalogs checked meets both limits. The curves at 587.0 nm are:

  | Elements | Label           | Printed nd / νd | Curve at 587.0 nm | Catalog νd |
  | -------- | --------------- | --------------: | ----------------: | ---------: |
  | L1       | S-TIL2 (OHARA)  | 1.54075 / 47.23 |          1.540753 |     47.227 |
  | L2       | S-PHM52 (OHARA) | 1.61803 / 63.33 |          1.618028 |     63.334 |
  | L3       | S-FPL53 (OHARA) | 1.43876 / 94.99 |          1.438764 |     94.946 |
  | L4       | S-TIH6 (OHARA)  | 1.80527 / 25.42 |          1.805270 |     25.425 |
  | L5       | S-LAM54 (OHARA) | 1.75704 / 47.82 |          1.757044 |     47.823 |
  | L6, L7   | KZFSN4 (Schott) | 1.61344 / 44.29 |          1.613441 |     44.295 |
  | L8, L9   | S-LAL9 (OHARA)  | 1.69104 / 54.82 |          1.691038 |     54.823 |
  | L10      | S-PHM53 (OHARA) | 1.60303 / 65.44 |          1.603028 |     65.444 |
  | L11      | KZFSN5 (Schott) | 1.65416 / 39.63 |          1.654164 |     39.627 |
  | L12      | S-FPL51 (OHARA) | 1.49702 / 81.54 |          1.497017 |     81.546 |

- **Partial dispersion of L3 and L12:** 0.0503 and 0.0308 above the Schott normal line, from the catalog curves of S-FPL53 and S-FPL51.
- **Field:** the diagonal angle of 17.79° and the image circle of 31.14 mm are ARRI's figures. The brochure states that the lenses are designed for this image diameter.
- **Sensor glass:** no filter or cover plate is printed, and the lens comes to focus on its own image plane.

## Product Identification

The link is strong. Fig. 31 of [Zeiss's 2014 paper](https://lenspire.zeiss.com/photo/app/uploads/2022/02/technical-article-about-the-irradiance-and-apertures-of-camera-lenses.pdf) is labeled as the ARRI/ZEISS Master Prime 100 and shows it at magnifications of 0 and −0.112. The axial positions of the glass surfaces of each example were fitted to the infinity section with only scale and position free:

| Example | Focal length |     rms |  Largest |
| ------- | -----------: | ------: | -------: |
| 1       |     49.99 mm | 3.67 mm |  9.95 mm |
| 2       |     65.00 mm | 3.81 mm | 11.92 mm |
| 3       |     74.98 mm | 3.53 mm | 12.06 mm |
| 4       |     99.80 mm | 0.16 mm |  0.51 mm |

The drawing can be read to 0.1 to 0.2 mm. The largest differences of Example 4 come from pairs of lines that nearly touch.

On the near section the front group has moved 14.12 mm and the rear group 19.24 mm, each with a scatter of about 0.1 mm. The calculation gives 13.70 and 19.07 mm at that magnification. The calculated near section fits the drawn one to 0.20 mm rms. Table 4 of the paper gives the f-number ratio at seven magnifications from 0.010 to 0.112, ending at 1.28. The calculated ratios agree within 0.01 up to 0.071 and give 1.26 at 0.112. These seven magnifications fall at 10.1, 5.1, 4.1, 3.0, 2.0, 1.5 and 1.0 m in the model.

| Quantity                        |     ARRI |    Model |
| ------------------------------- | -------: | -------: |
| Image height at half of 15.56°  | 13.60 mm | 13.60 mm |
| Image height at half of 17.14°  | 15.00 mm | 15.00 mm |
| Image height at half of 17.79°  | 15.57 mm | 15.57 mm |
| Entrance pupil before the image |  57.2 mm | 57.28 mm |
| Object distance at 1:8.9        |   1.00 m |   1.00 m |

The angles come from [ARRI's brochure K5.40462.0](https://www.afcinema.com/IMG/pdf/c/2/5/brochure-arri-zeiss-master-prime-lenses.pdf) of April 2011, the entrance pupil from [ARRI's data page](https://www.arri.com/en/cine-lenses/arri-zeiss-fujinon-lenses/master-primes/master-primes/arri-master-prime-technical-data). The brochure prints 109.3 mm for the entrance pupil. For most lenses of the series it gives values about 52 mm larger than the data page, so it appears to count from another plane. The data page repeats the Normal 35 angles in its DIN Super 35 column for this lens; the brochure has 17.14° there.

[ARRI](https://www.arri.com/en/camera-systems/cine-lenses/master-prime-lenses) says that ARRI and Zeiss developed the lenses together, that Zeiss makes them and that ARRI alone sells them. ARRI's [awards page](https://www.arri.com/en/company/the-arri-philosophy/history/awards) credits Jürgen Noffke, one of the inventors, with the optical design. Neither company publishes an element count.

## Corrections, 2026-12-24

- **Focus.** The earlier model had infinity focus only. The four calculated near rows were added.
- **Clear heights and iris.** The earlier heights were estimates for an f/1.2 iris of 21.53 mm radius. They were replaced by the readings above and the measured f/1.24.
- **Glass names.** The twelve elements were listed as unidentified. Each now has its catalog name, and L3 and L12 are marked as glasses with anomalous partial dispersion.
- **Name.** The word "Sonnar" was removed. Neither ARRI's pages nor Zeiss's paper use it for this lens.
- **Text.** The key, subtitle, specification lines, element roles and group labels were rewritten.

No printed value of the prescription was changed.

2026-12-24 rim, glass and data review:

- **Rims.** All heights and flat rims were measured again on Fig. 31 and agree within 0.3 mm. None changed.
- **Glass.** L6 and L7 went from S-NBM51 (OHARA) to KZFSN4 (Schott), and L11 from S-NBH5 (OHARA) to KZFSN5 (Schott). All are exact matches. The focus shift between 436 and 656 nm was calculated again: at most 0.07 mm.
- **Data.** The unstated aspheric equation was recorded in `source.omissions`.
- **Text.** The spherical aberration at f/1.20 is 0.10 mm, not 0.11 mm.

## Remaining Questions

- The patent does not print the exit-pupil distance used in its condition (¶0055). Its table gives deviations of 0.231, 0.950 and 2.238%; the model gives 0.15, 0.46 and 0.73% with the iris moving as drawn. The reason for the difference is not known. All values are far below the 10% limit.
- Zeiss's paper plots a pupil magnification of about 1.85 for the 100 mm lens at infinity (Fig. 30), and its Table 4 implies a value between 1.72 and 2.04. The model gives 1.68. The reason is not known.
- ARRI's brochure says that each iris has at least nine leaves. No source gives the exact number for this lens, so no blade count is recorded.
- The year 2005 is that of the series, from two secondary sources. No maker document with a release date for the 100 mm was found.
- Zeiss's section shows a thin rectangle that ends at the image plane, for the Master Prime and the Ultra Prime alike. The paper does not explain it, and the patent lists no plate.
- The table under ¶0060 heads its first column "Lens Group" and numbers the rows I to IV. The rows are four focus settings, not groups.

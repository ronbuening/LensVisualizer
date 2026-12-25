# PENTAX HD DA\* 16-50mm f/2.8 ED PLM AW

## Patent Reference and Design Identification

**Patent:** JP 2021-192088 A, _Zoom Lens, Lens Barrel, Interchangeable Lens and Image Pickup Device_\
**Inventors:** Takahiro Nakayama and Tomoya Koga\
**Assignee:** Ricoh Co., Ltd.\
**Application Number:** 特願2020-120379 (P2020-120379)\
**Filed:** July 14, 2020, with priority of June 5, 2020\
**Published:** December 16, 2021\
**Example details:** 数値実施例1, Tables 1–5, Fig. 1 and Figs. 11–13

Numerical Example 1 is a strong match for the PLM lens. Ricoh announced it on July 15, 2021, and it went on sale in Japan on August 27, 2021. Ricoh's development interview identifies Nakayama as the optical designer. The PLM lens is the successor to the smc DA\* 16–50 mm SDM introduced in 2007 and has a redesigned optical system. [Ricoh's announcement](https://news.ricoh-imaging.co.jp/rim_info/2021/20210715_021094.html) · [Ricoh's Japanese store listing](https://ricohimagingstore.com/Form/Product/ProductDetail.aspx?pid=S0028030&shop=0) · [Development story](https://www.ricoh-imaging.co.jp/english/products/star_lens/special/sp_da16-50/interview/) · [Pentax's 2007 release](https://www.imaging-resource.com/news/pentax-delivers-two-digital-sdm-zoom-lenses/)

1. The drawing agrees with the example's 16 glass elements in 10 air-separated components, including the six cemented glass pairs. The paired resin layers belong to their glass substrates in that count. [Ricoh's construction drawing](https://www.ricoh-imaging.co.jp/english/products/star_lens/special/sp_da16-50/img/a5_img_01.jpg)
2. The marked elements agree in position. L21 and L23 carry the first two aspheres, L41 and L63 are ED aspheres, L62 is ED glass, and L42 is anomalous-dispersion glass. The drawing highlights the same G3 focusing doublet as the patent. [Ricoh's construction drawing](https://www.ricoh-imaging.co.jp/english/products/star_lens/special/sp_da16-50/img/a5_img_01.jpg)
3. Across 23 wide-end surface vertices, the drawing differs by 0.17 mm RMS from Example 1, 0.37 mm from Example 2 and 0.94 mm from Example 3. The drawing shows the last element about 0.7 mm thicker than Example 1's 7.65 mm (Examples 2 and 3 give 8.14 mm). Excluding the last vertex, the RMS differences are 0.07, 0.31 and 0.94 mm. Examples 4–10 have different element or component counts.

## Optical Architecture

The six moving groups have powers positive, negative, negative, positive, negative and positive. The front three groups form a negative section at the wide end. G2 contains both hybrid aspheres, and G3 combines zoom movement with internal focusing. The stop moves with G4, 1.40 mm ahead of L41. The negative G5 doublet moves relative to G4 and G6 as the lens zooms, giving the rear section another degree of freedom to control spherical aberration and field curvature (¶0016, ¶0020).

The patent gives three infinity spacings, including the rear-vertex-to-image distances. The 30 calculated positions between them follow quadratic curves for D2, D4, D5 and back focus, and a monotonic curve for total track. G2 and G3 shift together to hold paraxial focus. The largest paraxial departure from the image plane between stations is 0.0113 mm. The patent gives no clear diameters. The semi-diameters follow Fig. 1, with small reductions where neighboring profiles nearly meet. The curve of S8 ends at 13.8 mm, and a flat land continues out to L21's 18.2 mm rim. The iris radius is calculated to reach the printed f/2.9 throughout the range.

| Infinity position                               |      Wide |    Middle | Telephoto |
| ----------------------------------------------- | --------: | --------: | --------: |
| Patent focal length                             |   16.5 mm |   28.0 mm |   48.6 mm |
| Traced focal length                             | 16.455 mm | 28.012 mm | 48.578 mm |
| Printed back focus                              | 39.247 mm | 50.002 mm | 61.927 mm |
| Diagonal half-field at the modeled APS-C corner |     41.9° |     26.9° |     16.0° |

The patent gives a maximum image height of 14.24 mm. Ricoh rates the KAF4-mount APS-C lens at 16–50 mm with a constant f/2.8 maximum aperture, an f/22 minimum aperture and a diagonal angle of view of 83°–31.5°. It uses a nine-blade electromagnetic diaphragm and takes a 77 mm filter. Ricoh describes a rounded opening through f/5.6 at 16 mm and through f/8 at 50 mm. [Ricoh's specifications](https://www.ricoh-imaging.co.jp/english/products/lens/k/standard/hdpentax-da-16-50/index.html)

## Element-by-Element Analysis

The focal lengths below are the individual elements' paraxial focal lengths in air. Cemented members and the thin resin layers act with their neighbors in the assembled lens.

| Group | Element         | Form                            | Focal length | Optical role                                                       |
| ----- | --------------- | ------------------------------- | -----------: | ------------------------------------------------------------------ |
| G1    | L11             | Negative meniscus               |   −227.41 mm | High-dispersion front member of the cemented pair.                 |
| G1    | L12             | Positive meniscus               |   +283.92 mm | Lower-dispersion positive partner of L11.                          |
| G1    | L13             | Positive meniscus               |   +125.26 mm | Positive singlet completing G1.                                    |
| G2    | L21 front resin | Bonded aspheric layer           |   −290.32 mm | Forms the object-side asphere of the negative hybrid lens.         |
| G2    | L21             | Negative meniscus               |    −27.47 mm | Supplies most of the hybrid's negative power.                      |
| G2    | L22             | Biconcave negative              |    −35.88 mm | Negative front member of the second G2 component.                  |
| G2    | L23             | Biconvex positive               |    +38.27 mm | Cemented to L22 and carries the rear resin layer.                  |
| G2    | L23 rear resin  | Bonded aspheric layer           |  +1150.95 mm | Forms the image-side asphere of the second hybrid.                 |
| G3    | L31             | Biconcave negative              |    −22.66 mm | Stronger of the two elements in the net-negative focusing doublet. |
| G3    | L32             | Biconvex positive               |    +36.24 mm | Dense flint positive partner in the focusing doublet.              |
| G4    | L41             | Biconvex positive, two aspheres |    +51.32 mm | ED asphere directly behind the diaphragm.                          |
| G4    | L42             | Biconvex positive               |    +39.61 mm | Anomalous-dispersion positive member of the G4 doublet.            |
| G4    | L43             | Negative meniscus               |   −113.24 mm | Dense flint partner of L42.                                        |
| G5    | L51             | Biconcave negative              |    −23.73 mm | Negative front member of the moving G5 doublet.                    |
| G5    | L52             | Positive meniscus               |    +38.12 mm | High-index positive partner of L51.                                |
| G6    | L61             | Negative meniscus               |    −37.49 mm | High-index negative member of the rear doublet.                    |
| G6    | L62             | Positive meniscus               |    +47.03 mm | Low-dispersion positive partner of L61.                            |
| G6    | L63             | Biconvex positive, two aspheres |    +41.12 mm | Final ED asphere ahead of the image space.                         |

## Glass Identification and Selection

Table 1 names the glasses and gives helium d-line indices and Abbe numbers. The nominal catalog dispersions approximate the spectral behavior of the named glasses. The two resin layers use the patent's index and Abbe number and have no identified catalog equivalent.

| Material      | Maker       |   $n_d$ | $\nu_d$ | Elements               |
| ------------- | ----------- | ------: | ------: | ---------------------- |
| S-NPH5        | Ohara       | 1.85896 |   22.73 | L11                    |
| S-LAL61       | Ohara       | 1.74100 |   52.64 | L12                    |
| S-LAL59       | Ohara       | 1.73400 |   51.47 | L13, L31               |
| Optical resin | Unspecified | 1.52970 |   42.70 | L21 front and L23 rear |
| S-LAH65VS     | Ohara       | 1.80400 |   46.53 | L21, L22               |
| S-NBH53V      | Ohara       | 1.73800 |   32.33 | L23                    |
| NBFD30        | Hoya        | 1.85883 |   30.00 | L32                    |
| S-FPL51       | Ohara       | 1.49700 |   81.54 | L41, L63               |
| S-FPM2        | Ohara       | 1.59522 |   67.73 | L42                    |
| S-TIH53W      | Ohara       | 1.84666 |   23.78 | L43                    |
| S-LAM66       | Ohara       | 1.80100 |   34.97 | L51                    |
| E-FDS1-W      | Hoya        | 1.92286 |   20.88 | L52                    |
| TAFD55        | Hoya        | 2.00100 |   29.13 | L61                    |
| FCD1          | Hoya        | 1.49700 |   81.61 | L62                    |

The patent sets a lower bound of 26 on the Abbe number of a positive element in G2 or G3. L23 and L32 meet it at 32.33 and 30.00. In the rear section, L42 pairs a higher-Abbe positive glass with the strong dispersion of L43, while L62 pairs an ED crown with the high-index L61. The ED and anomalous-dispersion designations follow Ricoh's marked positions. [Ricoh's construction drawing](https://www.ricoh-imaging.co.jp/english/products/star_lens/special/sp_da16-50/img/a5_img_01.jpg)

## Focus Mechanism

The negative G3 doublet alone moves toward the object when focusing closer at a fixed zoom position (¶0032). This keeps the moving focus assembly small and light. The patent prints only infinity spacings. The model calculates G3's travel to Ricoh's 0.30 m minimum focus, with the other groups and the image plane fixed. It is 3.07 mm at wide and 4.83 mm at telephoto. The calculated magnification at 0.30 m is 0.240× at telephoto, matching Ricoh's 0.24× maximum. Ricoh identifies a pulse motor as the drive. [Ricoh's specifications](https://www.ricoh-imaging.co.jp/english/products/lens/k/standard/hdpentax-da-16-50/index.html) · [Ricoh's development story](https://www.ricoh-imaging.co.jp/english/products/star_lens/special/sp_da16-50/interview/)

## Aspherical Surfaces

The six aspheres belong to four physical elements. L21 carries a 0.10 mm bonded resin layer on its front face, and L23 carries a 0.12 mm layer on its rear face. Both faces of L41 and L63 are glass aspheres. The resin boundaries and their distinct indices are included in the optical prescription.

The patent uses the standard conic sag with $K=0$ at all six surfaces, plus the even polynomial terms below in millimetre units (¶0095 and Table 2). The leading fourth-order term adds sag at S6A, S12A and S29A and subtracts it at S17A, S18A and S28A, relative to the spherical base. The higher orders determine how that departure changes toward the edge.

| Surface | Element         |          A4 |          A6 |           A8 |          A10 |
| ------- | --------------- | ----------: | ----------: | -----------: | -----------: |
| 6A      | L21 front resin |  1.55019e−5 | −2.22450e−8 |  2.51370e−11 |  1.87942e−15 |
| 12A     | L23 rear resin  |  3.29948e−6 | −4.54242e−9 | −6.26158e−11 |  3.89206e−13 |
| 17A     | L41 front       | −9.95529e−6 | −2.30967e−9 | −2.60998e−11 |  9.49283e−14 |
| 18A     | L41 rear        | −1.02858e−6 | −2.30427e−9 | −3.63509e−11 |  9.32441e−14 |
| 28A     | L63 front       | −3.22716e−6 |  5.53584e−9 | −3.85931e−11 |  8.74751e−14 |
| 29A     | L63 rear        |  1.10134e−6 | −1.08719e−8 |  2.37398e−12 | −1.65988e−13 |

## Conditional Expressions

The 21 conditions constrain glass selection, group powers and spacing, back focus, and focus sensitivity. The positive elements $G_p$ are L23 in G2 and L32 in the G3 focusing doublet, whose negative member is L31, and the negative group $G_N$ is G5 in the rear assembly G4–G6. [Patent, ¶0036–¶0094 and Table 5](https://patents.google.com/patent/JP2021192088A/en)

| Condition                             | Required value | Example value                |
| ------------------------------------- | -------------- | ---------------------------- |
| (1) $\nu_{d,Gp}$                      | Above 26       | 32.32 (L23), 30.00 (L32)     |
| (2) $N_{d,3p}$                        | Above 1.8      | 1.85883                      |
| (3) $N_{d,Gp}$                        | Above 1.65     | 1.73800 (L23), 1.85883 (L32) |
| (4) $f_2/f_3$                         | 0.1–1.0        | 0.44                         |
| (5) $R_{3gf}/R_{2gl}$                 | 0.1–10.0       | 0.76                         |
| (6) $N_{dp}/N_{dn}$                   | 1–1.5          | 1.07                         |
| (7) Mean G3 index $N_{3a}$            | Above 1.7      | 1.796                        |
| (8) $\lvert f_N/f_{rm} \rvert$        | 0.5–2.5        | 1.53                         |
| (9) $D_1/D_2$ (G1 and G2 thicknesses) | 0.6–1.0        | 0.78                         |
| (10) $f_1/f_{23t}$                    | −20 to −6      | −9.47                        |
| (11) $D_{(2R-3F)T}/D_{(2F-3R)T}$      | 0.20–0.60      | 0.281                        |
| (12) $\lvert f_3/f_{fw} \rvert$       | 2.0–5.0        | 3.27                         |
| (13) $\lvert f_3/f_{ft} \rvert$       | 1.0–4.0        | 2.38                         |
| (14) $B_{fw}/Y_a$                     | 1.5–4.0        | 2.76                         |
| (15) $B_{fw}/f_w$                     | 1.5–4.0        | 2.39                         |
| (16) $f_4/f_6$                        | 0.3–0.9        | 0.544                        |
| (17) $\nu_{3n}/\nu_{3p}$              | 1.4–3.0        | 1.72                         |
| (18) $f_1/f_w$                        | 2.5–6.0        | 3.60                         |
| (19) $f_{rw}/Y_a$                     | 2.0–3.5        | 2.78                         |
| (20) $M_1/f_1$                        | 0.2–0.6        | 0.24                         |
| (21) $(1-M_t^2)M_{Rt}^2$              | 1.00–8.00      | 2.545                        |

Table 5 prints the values above and gives strict bounds. Recalculation gives 32.33 for L23 in (1), as listed in Table 1, and 0.282 for the telephoto G2–G3 spacing ratio in (11). In (18), dividing G1's 142.64 mm focal length by the whole lens's 16.455 mm wide-end focal length gives 8.67, above the upper bound of 6.0. The printed 3.60 matches the ratio obtained using the rear assembly's 39.58 mm wide-end focal length as the denominator. The other recalculated values agree at the printed precision, and only (18) falls outside its stated bounds.

## Sources

- [JP 2021-192088 A, Numerical Example 1 and Figures 1 and 11–13](https://patents.google.com/patent/JP2021192088A/en)
- [Ricoh's technical specifications for the HD DA\* 16–50 mm PLM AW](https://www.ricoh-imaging.co.jp/english/products/lens/k/standard/hdpentax-da-16-50/index.html)
- [Ricoh's annotated optical section](https://www.ricoh-imaging.co.jp/english/products/star_lens/special/sp_da16-50/img/a5_img_01.jpg)
- [Ricoh's development interview with Takahiro Nakayama](https://www.ricoh-imaging.co.jp/english/products/star_lens/special/sp_da16-50/interview/)
- [Ricoh's July 2021 launch announcement](https://news.ricoh-imaging.co.jp/rim_info/2021/20210715_021094.html)
- [Ricoh's Japanese store listing with the August 2021 on-sale date](https://ricohimagingstore.com/Form/Product/ProductDetail.aspx?pid=S0028030&shop=0)
- [Pentax's 2007 announcement of the SDM lens, reproduced by Imaging Resource](https://www.imaging-resource.com/news/pentax-delivers-two-digital-sdm-zoom-lenses/)

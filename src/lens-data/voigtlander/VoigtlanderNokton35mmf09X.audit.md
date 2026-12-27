# VOIGTLÄNDER NOKTON 35mm f/0.9 Aspherical X-Mount — Audit Log

## Source

[JP 2024-098672 A](https://patents.google.com/patent/JP2024098672A/en), Yuki Shibata, Cosina Co., Ltd., filed 11 January 2023 and published 24 July 2024. Example 1 uses Tables 1–2 on p. 8, Equation 1 and Table 3 on p. 9, and Figs. 1–2 on p. 17. Paragraphs 0048–0049 give f/0.92 and the 587.56 nm reference wavelength.

The production comparison uses [Cosina’s specifications](https://www.cosina.co.jp/voigtlander/en/x-mount/nokton-35mm-f0-9-aspherical/), the [Japanese release listing](https://www.cosina.co.jp/voigtlander/x-mount/nokton-35mm-f0-9-aspherical/) and the [optical section](https://www.cosina.co.jp/wp/wp-content/uploads/2023/07/X-35_09_LDe-lkuyq.svg).

## Transcription Check

Table 1 lists 18 refracting surfaces and two diaphragm planes. All radii, axial spacings, ten d-line indices and ten Abbe numbers agree with the table. The two cemented interfaces are surfaces 10 and 17. Table 2 gives three zero conic constants and eleven nonzero coefficients across 2A, 19A and 20A. Equation 1 uses a spherical base at K = 0. Table 2 leaves A10 and A12 blank for surfaces 19 and 20. The model treats those four entries as zero.

STO1 is a fixed diaphragm in the front tangent plane (¶0033). Its opening is unspecified, so the model clips rays at the curved face 2A and applies no separate limit in the tangent plane.

STO2 is the aperture stop between surfaces 7 and 9. The 8.52 mm gap before it and the 6.12 mm gap after it reproduce Table 1. The final 14.88 mm is air.

Paragraph 0038 calls L5 and L6 menisci. The positive front radii and negative rear radii in Table 1 give two biconvex singlets, as drawn in Fig. 1.

Claim 7 and ¶0020 reverse the BF/f inequality in ¶0046 and ¶0057. Table 3 gives 0.41, satisfying BF/f < 0.5.

## First-Order Check

| Quantity | Patent | Reconstruction |
| --- | ---: | ---: |
| Effective focal length | 36.05 mm | 36.03898 mm |
| Open f-number | 0.92 | 0.920 |
| Back focus | 14.88 mm | 14.87908 mm |
| First vertex to image | 75.62 mm | 75.62 mm |
| Half-field at 14.20 mm | 21.90° | 21.903° |
| G1 focal length | 184.27 mm | 184.343 mm |
| G2 focal length | 29.45 mm | 29.445 mm |
| First vertex to iris, l1 | 21.17 mm | 21.16 mm |
| Iris to image, l2 | 54.44 mm | 54.46 mm |
| Hf at 2A | 19.50 mm | 19.476 mm |
| Hr at 12 | 18.10 mm | 18.071 mm |
| Hr/Hf | 0.93 | 0.928 |
| BF/f | 0.41 | 0.413 |
| l1/l2 | 0.39 | 0.389 |

The printed image plane lies 0.00092 mm behind the paraxial focus. One depth of focus at f/0.92 is 0.000995 mm at the d line. The model retains the printed gap. The two lengths in Table 3 sum to 75.61 mm. Summing the individual spacings in Table 1 gives the printed total of 75.62 mm.

The axial marginal ray focuses 0.01646 mm behind the image plane. At 21.90° the chief ray lands at 14.19754 mm, giving −2.002% distortion. These are real-ray results at the printed plane.

## Values Not Printed in the Patent

The iris radius of 14.27425 mm follows from the design f-number. The paraxial entrance radius of 19.586 mm maps to 14.351 mm at the stop in a real-ray trace. The actual iris admits an axial marginal ray at 19.476 mm. Both heights clear the glass.

Table 1 lists Hf and Hr under effective radius. Paragraph 0045 defines them as maximum axial ray heights. The clear radii come from the curve ends in Cosina’s section. The 60.74 mm vertex span sets the scale at 5.54676 drawing units per millimeter. Each radius is half the distance between corresponding upper and lower ends. The smaller member sets the shared radius at each cemented interface.

| Surface | Clear radius (mm) | Outer edge of flat land (mm) |
| --- | ---: | ---: |
| 2A | 21.10 | — |
| 3 | 19.17 | 21.10 |
| 4 | 19.96 | — |
| 5 | 17.91 | 19.96 |
| 6 | 18.54 | — |
| 7 | 14.63 | 18.54 |
| 9 | 14.67 | 18.24 |
| 10 | 18.24 | — |
| 11 | 19.00 | — |
| 12 | 19.59 | — |
| 13 | 19.59 | — |
| 14 | 18.36 | — |
| 15 | 18.36 | — |
| 16 | 16.38 | — |
| 17 | 15.11 | — |
| 18 | 10.94 | 15.11 |
| 19A | 11.92 | — |
| 20A | 10.75 | 11.92 |

The section agrees with Fig. 1 in the order and bending of the elements and both cemented interfaces. Fig. 1 and Table 1 locate the iris. Cosina’s section omits it. Cosina’s outline extends beyond the axial beam, particularly at the front. The six flat lands extend the glass outside the curved faces.

All surfaces pass the geometry check. No rim limits the axial aperture. The chief ray reaches the APS-C corner at 14.175 mm and the full 14.20 mm height in Fig. 2. Both extreme meridional rays are vignetted at the corner. At 14.20 mm image height, 994 of 3,228 iris samples reach the image, giving 30.79% geometric transmission and 22.73% relative illumination.

S-LAH93 (Ohara), J-SF11 (Hikari), J-LASF08A (Hikari), J-SF8 (Hikari) and L-TIM28 (Ohara) each match the index and Abbe number at the precision of Table 1. The individual focal lengths use the thick-lens formula in air.

Fig. 2 plots longitudinal focus at infinity. The comparison uses the same fraction of each wavelength’s entrance pupil and measures focus relative to the d line. Across the readable strokes, the RMS differences from the plotted C−d and g−d separations are about 1.75 and 1.71 µm. Replacing only J-SF8 (Hikari) with E-FD8 (Hoya) gives 1.78 and 1.81 µm. These differences between glasses are smaller than the line width, so the plot cannot identify the supplier.

## Product Identification

Example 1 is the closest published design. The association with Cosina’s Fujifilm X-mount lens is strong. The ten elements in eight assemblies, two cemented pairs, front ground asphere, rear asphere and 43.8° field agree with the maker’s specifications and drawing.

For each example, the comparison allows a single axial drawing scale and origin. The errors below measure the distances between corresponding refracting vertices. The two strokes at each cemented joint are averaged.

| Example | Vertices compared | RMS error (mm) | Largest error (mm) |
| --- | ---: | ---: | ---: |
| 1 | 18 | 0.36 | 0.75 |
| 2 | 16 | 1.04 | 3.12 |
| 3 | 18 | 0.64 | 1.51 |

Example 2 lacks the second positive singlet ahead of the stop. Example 3 ends with a biconvex element at the vertices. Example 1 has the negative rear meniscus visible in the production section.

Cosina released the lens on 23 August 2023 with a 35 mm focal length, f/0.9 maximum aperture, 12 blades, f/22 minimum aperture and 62 mm filter thread. The lens weighs 492 g. Its manual floating focus reaches 0.35 m at 1:7.1. The patent gives only the infinity prescription.

## Corrections, 2026-12-26

The first version omitted all ten Abbe numbers. Table 1 supplies 35.04 for L1 and L2, 25.64 for L3 and L4f, 40.69 for L4r through L7f, 31.16 for L7r and 31.02 for L8.

The design focal length was listed as the calculated 36.03898 mm. The design specification now gives the printed 36.05 mm. The first version also listed only the open aperture. Cosina specifies the full range through f/22.

The first rim estimates omitted the six flat lands. The curve ends and outer edges are recorded separately, with the common curved extent used at each cemented interface.

Rim, glass and data review:

- Shortened all ten glass labels and checked the color shifts against Fig. 2.
- Clarified that the patent locates the iris and added Cosina’s stated weight of 492 g.

## Remaining Questions

The production radii, actual clear openings and glass suppliers remain unknown. The 1.68893 / 31.16 pair has several catalog matches. The patent gives no near spacings or identification of the moving groups.

At the printed half-field of 21.90°, the calculated sagittal and tangential focus offsets depend on the reference ray. At the midpoint of the transmitted entrance interval they are +0.004 and −0.029 mm. Around the chief ray they are −0.020 and −0.006 mm, closer to the approximately −0.02 and 0 mm read from Fig. 2. The patent leaves the sampling convention open.

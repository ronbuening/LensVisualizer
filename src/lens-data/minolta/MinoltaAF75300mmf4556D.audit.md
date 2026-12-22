# MINOLTA AF 75-300mm f/4.5-5.6 (D) — Audit Log

## Source

US 5,633,759 A, _Zoom Lens System_, names Hideki Nagata, Soh Ohzawa, Hiroyuki Matsumoto and Masakuni Tai as inventors and Minolta Camera Co., Ltd. as assignee. It claims Japanese priority of September 20, 1994, was filed September 15, 1995 and granted May 27, 1997. Embodiment 6 is given in Table 6 (PDF pp. 22–23), with a wide-end section in Figure 6. Table 7 gives wide back focus, Figures 22–24 show aberrations at the three zoom positions, and Figure 27 shows transverse chromatic aberration. The dimensions are in millimetres. JP H08-086962 A prints the same prescription as Example 1. [US grant](https://patents.google.com/patent/US5633759A/en) · [Japanese publication](https://patents.google.com/patent/JPH0886962A/en)

## Transcription Check

All 23 radii, 19 fixed spacings, 13 index and Abbe-number pairs, and the three sets of variable spacings agree with Table 6. The printed d9 is the sum of the air spacing before the inferred iris and the 3 mm from the iris to r10. The cemented interfaces are r4, r11 and r16. At r15 the print gives an infinite radius and the index of L9. The model uses that plane glass face even though the description calls L9 a negative meniscus. Later in the same description, L12 is called biconvex, consistent with the shallow convex r20 and the convex r21 in the table.

## First-Order Check

| Quantity at infinity       | Patent (wide / middle / tele)     | Model (wide / middle / tele)      |
| -------------------------- | --------------------------------- | --------------------------------- |
| Effective focal length     | 76.9 / 154.4 / 292.5 mm           | 76.904 / 154.378 / 292.522 mm     |
| Full aperture              | f/4.60 / f/5.87 / f/5.87          | f/4.60 / f/5.87 / f/5.87          |
| Back focal distance        | 39.032 mm at wide (Table 7)       | 39.032 / 67.299 / 96.026 mm       |
| First to last glass vertex | 125.425 mm at all three positions | 125.425 mm at all three positions |

All 31 infinity positions clear the axial beam at full aperture and pass the chief ray to the 21.65 mm format corner. The surface edges have positive thickness and the adjacent surfaces do not intersect. The estimated geometric pupil transmission at the corner is 46% at wide, 72% at middle and 44% at tele. Some lower marginal rays at the long end are unavailable at the corner.

## Values Not Printed in the Patent

- **Clear radii.** The wide-end rims were read from Figure 6 using the horizontal span from r1 to r23. The curvature at r4 gives a vertical scale within 1.5% of the axial scale. The estimated rim uncertainty is about 0.15 mm. The clear radii in the model run from 10.5 to 25.1 mm. The wider outer edges of the maker drawings include bevels and are not used as clear radii.
- **Diaphragm.** Neither the patent section nor the two maker drawings shows an iris. Placing it 3 mm ahead of r10 gives paraxial radii of 9.15, 8.77 and 9.24 mm at the printed apertures. This position gives less variation in the calculated opening than a stop behind r12 and better overall agreement with the astigmatism plots. Figure 24B alone favors the position behind r12.
- **Zoom.** Table 6 prints the glass spacings at 76.9, 154.4 and 292.5 mm. The model calculates the middle and telephoto image gaps paraxially. Of the 31 zoom positions, 28 are calculated by moving Gr1, Gr2 and Gr4 proportionally between the printed positions and solving Gr3 for the film plane. The paraxial image is within 0.001 mm of the specified plane at the stations and within 0.02 mm between them.
- **Focus.** The patent prints no finite conjugate or focusing travel. All positions model infinity. The specified 1.5 m closest focus and 0.25× magnification describe the production lens. [Konica Minolta Dynax system brochure](https://manuals.plus/m/0f787f46173e5bf5054780a0b6ec1b48ca90ccbb487b8d0693637a75834948ec)
- **Glass.** Hoya FC5, BAFD8, TAF1, LAC14, E-F8 and E-C3 supply dispersion curves for matching index and Abbe pairs. The 1.75000/25.14 pair at L5, L9 and L12 uses the dispersion of Hoya FF8 (1.75211/25.05) with the printed d-line values retained. Against Figures 22A–24A, the calculated axial C and g focus shifts agree to about 0.05 mm.

## Product Identification

Embodiment 6 agrees closely with the wide-end construction drawings. The surface vertices differ by 0.33 mm RMS from the Minolta section and 0.32 mm RMS from Sony’s. The other five embodiments differ by more than 6 mm RMS on both sections even when only the best ordered matches are considered. The drawings show the 13/10 construction and three cemented pairs. Using the patent dimensions without scaling gives about 123 mm from the front of the barrel to the flange in both drawings, close to the manufacturers’ 122 mm specification. [Konica Minolta Dynax 5D brochure, PDF p. 21](https://www.konicaminoltasupport.com/fileadmin/camera_minolta/brochure/camera/DYNAX5D_CATALOGO_ES.pdf#page=21) · [Sony construction drawing, PDF p. 6](https://www.sony.com/articleimage/servlet/servlet.FileDownload?file=0155F000007IGCAQA4#page=6) · [Sony specifications](https://www.sony.jp/ichigan/products/archive/SAL75300/spec.html)

## Corrections, 2026-12-22

- The glass prescription in Table 6 is reproduced as printed. The biconvex label for L12 follows the two finite curvatures in the table.
- The production aperture scale starts at the marked f/4.5, and its upper f-number is the f/38 telephoto minimum. The design aperture follows Table 6. The seven blades are modeled with rounded edges, as the Minolta brochure specifies a circular iris. [Konica Minolta Dynax system brochure](https://manuals.plus/m/0f787f46173e5bf5054780a0b6ec1b48ca90ccbb487b8d0693637a75834948ec) · [Hohner, (D)](https://mhohner.de/sony-minolta/onelens/af75-300f45d)

## Remaining Questions

- The production iris location and movement are undocumented in the available sections.
- The Minolta construction crop has no identifying title or date.
- The factory clear apertures and production glass suppliers are unknown. The three 1.75000/25.14 elements still lack an exact catalog glass.

# CANON NEW FD 20-35mm f/3.5 L — Audit Log

## Source

US 4,477,153 A, _Ultrawide Angle Zoom Objective_, by Shigeyuki Suda and Keiji Ikemori, assigned to Canon Kabushiki Kaisha. Canon filed it on 6 May 1982 as application 375,667, with Japanese priority 56-76301 of 20 May 1981, and it was granted on 16 October 1984. The prescription is Embodiment 1 in columns 5 and 6 (PDF p. 12). Figure 2 (PDF p. 2) shows the section at the wide end, and Figures 9a1 to 9c3 (PDF p. 5) plot the aberrations. Lengths are in millimetres and no scale factor is applied. The Japanese counterparts, JP S57-190917 A and JP S61-51771 B2, have not been read. [Publication record](https://patents.google.com/patent/US4477153A/en)

## Transcription Check

All 71 printed values of Embodiment 1 agree with the page: 22 radii with their signs, 20 fixed thicknesses and air spaces, 11 index and Abbe-number pairs, four aspheric terms and the three separations l1. The asphere has a spherical base, K = 0. The model splits D10, 2.00 mm, at the iris.

The spectral line of N and ν is not named. All ten different pairs reproduce catalog d-line values within 0.000003 in index and 0.14 in Abbe number.

Equation (1), column 4, prints the second term of the asphere as B²H⁴. The model uses BH⁴ with the printed B:

- Equation (2), Ψ = 8(N′ − N)B·fw³, is linear in B.
- With the printed B it gives Ψ = 0.275, inside condition (iv), 0.2 to 0.35.
- At 20.5 mm and 46.5° the trace gives −4.0% distortion with BH⁴ and −21% with B²H⁴. Figure 9a3 plots about −4.3%.

The slip is in the equation. No coefficient was changed, so there is no value to list as a corrected misprint.

## First-Order Check

| Quantity                             | Patent, wide / middle / tele | Model, wide / middle / tele |
| ------------------------------------ | ---------------------------- | --------------------------- |
| Focal length (mm)                    | 20.5 / 27 / 34.5             | 20.491 / 26.989 / 34.485    |
| Full aperture                        | f/3.5                        | f/3.50 at all 11 zoom rows  |
| Focal length of group I (mm)         | −33.67                       | −33.652                     |
| Focal length of group II (mm)        | 35.71                        | 35.713                      |
| Plotted half-field                   | 46.5° / 38.7° / 32.1°        | Same angles traced          |
| Paraxial back focus from R22 (mm)    | Not printed                  | 36.419 / 43.314 / 51.270    |
| Front vertex to film (mm)            | Not printed                  | 124.62 / 117.39 / 115.67    |
| Distortion at the plotted half-field | about −4.3% at the wide end  | −4.0% / −1.8% / −0.9%       |

The plotted curves and the traced ones agree in shape. Two differences remain at 20.5 mm. The largest distortion is plotted at about −4.7% and calculated at −4.2%, both near 43°. At 46.5° the sagittal image surface is plotted at about +0.48 mm and calculated at +0.27 mm. Their cause is not known. Figure 10, for Embodiment 2, shows the same excess in distortion.

A trace reaches the frame corner, 21.63 mm, at half-angles of 47.7°, 39.2° and 32.3°. The geometric light transmission there is 43%, 75% and 71% at full aperture. Every clear radius passes the full axial beam at all 11 zoom rows, and the corner principal ray passes at each of them.

## Values Not Printed in the Patent

- **Clear radii.** Measured on Figure 2, whose vertices fit Embodiment 1 to 0.15 mm RMS. Readings of the upper and lower edges mostly differ by 0.2 to 0.5 mm, so each radius is uncertain by about 0.3 mm. R2, R3 and R4 stop inside their drawn ends for the reasons given below, so the file does not state a single origin for all the clear radii. R1 to R22 in millimetres: 25.8, 18.2, 17.35, 18.0, 17.1, 17.1, 14.5, 14.5 / 9.5, 9.5, 9.4, 9.4, 8.3, 8.3, 9.9, 9.9, 10.6, 8.8, 11.1, 11.1, 12.1, 12.1.
- **L1 and L2.** The figure draws the tapered edge of L2 against the rear of L1, with R3 ending at 17.6 to 18.1 mm and R4 at 18.4 to 18.8 mm. The printed R2 and R3 spheres meet at 17.51 mm. R3 therefore ends at 17.35 mm, 0.25 mm clear of R2, and R4 at 18.0 mm, with 0.20 mm between the edge of L2 and R2. The sag of the two faces fills 97.2% of the axial air space, so the permitted share is raised to 0.98 (`checks.gapSagFrac`).
- **Lands.** The curve of R2 is drawn to about 18.3 to 19.1 mm. It ends at 18.2 mm in the model, the steepest rim slope the model allows, and a flat land continues to the drawn edge at 25.8 mm. R18 ends at 8.8 mm (about 8.7 mm drawn), with a flat land to 10.6 mm.
- **Iris.** Figure 2 draws it 1.5 mm behind R10. The paraxial radius for f/3.5 is 6.95, 7.68 and 8.51 mm at the three printed focal lengths. The patent prints no opening.
- **Film plane.** The patent prints no back focus. The distance from R22 to the film is the paraxial image distance for an object at infinity.
- **Zoom rows.** Rows 20.5, 27 and 34.5 mm are printed. The eight others are calculated: l1 sets the focal length and the film distance holds the image. The largest distance between image and film, at or between rows, is 0.0195 mm, near 33.7 mm. The interpolated focal-length scale is within 0.018 mm of the calculated focal length.
- **Focus.** The patent does not mention focusing. No near state is given, and `focus.closeFocusM` is 10¹⁵ m, which stands for infinity.
- **Glass names.** Ohara equivalents. LAH66, PBH6, LAH53 and PBH53 are older, discontinued Ohara glasses, which suit a design filed in 1981 and 1982. The other six names are later glasses with the same index and Abbe number, because the site's glass catalog does not hold the older versions. PBH53 (νd 23.89) is closer to the printed 23.9 than S-TIH53 (23.78). The patent plots no color curves.

## Product Identification

The link to the New FD 20–35 mm f/3.5 L of April 1984 is strong for the design that Embodiments 1 and 2 share, and probable for Embodiment 1 itself. The construction (11 elements in 11 groups), the aspherical first surface, the aperture, the two-group zoom and the range agree with Canon's data. [Canon Camera Museum](https://global.canon/en/c-museum/product/nfd236.html)

All five embodiments were compared with the cutaway in Canon's L-series brochure, with one scale, one position and l1 at the long end. Nineteen positions were read, each to about 0.3 mm. [Brochure, p. 7](https://www.pacificrimcamera.com/rl/00339/00339.pdf)

| Embodiment | RMS (mm) | Largest (mm) | Where                    |
| ---------- | -------: | -----------: | ------------------------ |
| 1          |     0.17 |         0.42 | R9                       |
| 2          |     0.20 |         0.48 | R9                       |
| 3          |     0.54 |         1.69 | R15, behind the L7 space |
| 4          |     0.58 |         1.83 | R15, behind the L7 space |
| 5          |     0.62 |         1.84 | R15, behind the L7 space |

The difference between Embodiments 1 and 2 is smaller than the reading error, so the cutaway does not separate them. Embodiment 1 is used because its fit is marginally better. Its largest departures are R9, drawn 0.42 mm further forward, and the L10–L11 gap, drawn 0.32 mm further forward. All others are 0.22 mm or less. The comparison covers positions along the axis. Heights on the cutaway were judged by eye only.

Canon's data for the lens: 0.5 m and 0.083×, six blades, f/22, 72 mm filter. The brochure gives 94° to 63° on the diagonal, 0.05× at 20 mm and 0.08× at 35 mm.

## Corrections, 2026-12-24

- The clear radii were estimates. They are now measured on Figure 2, and they change by up to 2.7 mm. The largest changes are R3 and R4 from 20 to 17.35 and 18.0 mm, R19 from 8.8 to 11.1 mm, R2 from 16.8 to 18.2 mm, and L7 from 9.5 to 8.3 mm.
- The iris stood 1.2 mm behind R10. It is now 1.5 mm behind R10, as drawn.
- The 198 calculated zoom rows are reduced to eight. The three printed rows are unchanged.
- The fixed 94° limit on the field is removed. The model reaches the frame corner at every zoom row.
- The 43.26 mm image circle is removed. The patent prints half-angles and no image height.
- L10 is a positive meniscus. Both of its radii are negative.
- The glasses, which had no names, now carry catalog equivalents.
- The lens now carries its product name. The minimum distance of 0.5 m, the smallest aperture of f/22 and the six blades come from the Canon Camera Museum.

No radius, spacing, index, Abbe number or aspheric coefficient was changed.

2026-12-24 final review:

- The file no longer states that every clear radius was measured on the figure (`source.sdSource`). R3 and R4 are held clear of L1, and R2 stops at the steepest rim slope the model allows. The clear radii themselves are unchanged.
- Canon's product announcement of 5 April 1984 was read and added as a source. It confirms the element and group count, the aspherical front element, f/22, 0.5 m, 0.083× and the 72 mm filter.

## Remaining Questions

- Whether the production lens uses Embodiment 1, Embodiment 2 or an unpublished variant. No Canon prescription is known, and no larger section drawing was found.
- The size, position and travel of Canon's movable flare stopper. It is left out, so the corner light of the production lens may differ from the model.
- Which group focuses and how the floating mechanism moves.
- The cause of the small differences between the plotted and the calculated distortion and sagittal curves at the wide end.

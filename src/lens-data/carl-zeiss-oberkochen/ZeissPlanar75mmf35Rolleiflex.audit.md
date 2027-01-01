# CARL ZEISS PLANAR 75mm f/3.5 (Rolleiflex) — Audit Log

## Source

[US 2,748,656 A](https://patents.google.com/patent/US2748656A/en), *Four Component Gauss Type Photographic Objective*, Johannes Berger and Günther Lange. The grant names Carl Zeiss, Heidenheim (Brenz), as assignee. The catalog lists the firm under Carl-Zeiss-Stiftung. German priority February 12, 1954. Filed January 24, 1955, granted June 5, 1956.

Example I appears in column 2 and again in claim 4. Fig. 1 on the first drawing sheet shows the section. The patent uses f = 1. All printed lengths are scaled ×75 to give a design focal length of 75 mm.

## Transcription Check

The two tables agree on all nine radii, five glass thicknesses, three air spaces and five pairs of d-line indices and Abbe numbers. The model reproduces them at the printed precision. In particular, the thin third element has thickness 0.01335f and the cemented interface has radius +4.73807f. The two outer air spaces are each 0.00134f (0.1005 mm).

The central air space is 0.18428f (13.821 mm). The two intervals around the iris sum to that value. The back focus printed below the table is 0.7599f (56.9925 mm). The nine surface powers calculated from the indices and radii differ from claim 4 by less than 0.000001/f each.

## First-Order Check

| Quantity | Patent at 75 mm | Model |
| --- | ---: | ---: |
| Effective focal length | 75 mm | 75.0011 mm |
| Maximum aperture | f/3.5 | f/3.500 |
| Back focus | 56.9925 mm | 56.9891 mm paraxial |
| First to last vertex | 31.24875 mm from the intervals | 31.24875 mm |
| First vertex to film | 88.24125 mm from the intervals | 88.24125 mm |
| Half field | 28° | 27.73° at the 39.60 mm corner |

The printed film plane lies 0.00339 mm behind the paraxial focus. At f/3.5 the d-line depth of focus, $2\lambda N^2$, is 0.0144 mm. The discrepancy is 0.24 depths, so the model retains the printed spacing.

At 251 evenly spaced focus positions, the axial marginal ray clears all nine glass rims by at least 0.47 mm and the chief ray to the 6×6 corner by at least 3.10 mm. At infinity the chief ray at 28° reaches 40.054 mm. At the corner, the transmitted bundle fills 39.0% of the open iris and relative illumination is 23.8%.

## Values Not Printed in the Patent

The clear radii come from Fig. 1 and the right-hand section on page 4 of [H. H. Nasse, *Das Planar*](https://lenspire.zeiss.com/photo/app/uploads/2018/11/Nasse_Objektivnamen_Planar.pdf#page=4). In Fig. 1 the nine vertex positions give an axial scale of 43.0 divisions per millimeter at 600 dpi. Fitting the spherical arcs separately gives 42.5 radially. Half the distance between opposite edges gives the radius. The estimated reading uncertainty is ±0.2 mm at the square edges and ±0.3 mm where the curves meet the flats. On the smaller Zeiss section, a fit along the arcs gives about 6.65 axial and 6.8 radial divisions per millimeter, with about ±0.35 mm uncertainty in the radii. The last column gives the model radius minus the Fig. 1 reading.

| Surface or edge | Fig. 1 (mm) | Zeiss (mm) | Model (mm) | Difference (mm) |
| --- | ---: | ---: | ---: | ---: |
| 1–2 | 12.65 | 12.85 | 12.7 | +0.05 |
| 3 and outer edge of 4 | 10.40 | 10.62 | 10.5 | +0.10 |
| 4, end of curve | 8.86 | 9.37 | 8.9 | +0.04 |
| 5, end of curve | 7.75 | 8.31 | 8.0 | +0.25 |
| Outer edge of 5 and cemented face 6 | 11.32 | 10.00 | 11.2 | −0.12 |
| 7 | 11.32 | 11.31 | 11.2 | −0.12 |
| 8–9 | 13.41 | 13.15 | 13.3 | −0.11 |

The Zeiss section shows a sloping shoulder between the end of the cemented face and the wider rear face. Averaging the two drawings at the cement seam would put the rim inside the rear edge shown in both. Fig. 1 shows a square edge across the pair. A common 11.2 mm radius is the smallest tenth of a millimeter within reading uncertainty of that edge. The other three groups also have square edges. Neither drawing establishes a further bevel or flat on the clear surfaces.

The flat lands at surfaces 4 and 5 extend to 10.5 and 11.2 mm respectively. The drawings place the iris about 15.0 and 16.4 mm behind the front vertex. Their midpoint gives 15.7 mm, leaving 7.08625 mm before the iris and 6.73475 mm after it. The entrance pupil radius is 10.7144 mm at f/3.5. Paraxial propagation to the iris gives a physical radius of 7.9485 mm.

The [Rolleiflex 3.5 manual](https://www.notice-facile.com/en/manual/1439674/rolleiflex-3-5) gives a nearest distance of 35½ inches from the film. For each finite position the object-to-film distance is 901.7 mm divided by the focus setting. The calculation translates the entire lens and retains the infinity offset from paraxial focus.

| Focus setting | Object to film (mm) | Rear gap (mm) | Image minus film (mm) |
| ---: | ---: | ---: | ---: |
| 0 | Infinity | 56.9925 | −0.00339 |
| 0.230 | 3920.43 | 58.4835 | −0.00341 |
| 0.444 | 2030.86 | 59.9819 | −0.00342 |
| 0.643 | 1402.33 | 61.4866 | −0.00343 |
| 0.828 | 1089.01 | 62.9968 | −0.00339 |
| 1 | 901.70 | 64.5125 | −0.00342 |

All five finite positions are calculated. The largest interpolation error relative to the infinity offset is 0.0144 mm. At the nearest setting the lens travels 7.5200 mm and the magnification is −0.1003.

The dispersion curves in order are N-SK16 (Schott), SF11 (Schott), SF4 (Schott), N-LAF2 (Schott) and SF11 (Schott). Their respective partial dispersion ratios $P_{g,F}$ are 0.5412, 0.6147, 0.6036, 0.5656 and 0.6147. For L4 the catalog gives 1.74397 and 44.85 against 1.74400 and 44.7 in the patent. The model uses the printed glass constants and anchors each dispersion curve at the printed d-line index.

## Product Identification

Example I is a **probable match** for the first five-element Rolleiflex 3.5 E or 3.5 C Planar. The [production register](https://tlr.rolleigraphy.eu/sn75.php) dates the first version to 1956. The manual gives 75 mm, f/3.5 to f/22, a 56° diagonal field and Bay II accessories. Zeiss shows the same four groups and the same rear cemented pair for the 6×6 Planar 3.5/75.

For the design comparison, a single axial scale and origin were fitted to nine directly read vertices of the Zeiss section for each example. The radial scale came from the changes in surface depth measured from those vertices at seven heights where the curves were visible. For Example I these readings give scales of 6.70 and 6.72, close to the independent arc fit used for the rims. The comparison uses the glass boundaries, excluding the surrounding metal.

| Design | First to last vertex (mm) | Axial RMS (mm) | Largest difference (mm) | Radial to axial scale |
| --- | ---: | ---: | ---: | ---: |
| US 2,748,656 A, Example I | 31.25 | 0.15 | 0.21 | 1.003 |
| US 2,748,656 A, Example II | 35.33 | 0.23 | 0.39 | 1.046 |
| DE 1,092,228 B, Example I | 39.85 | 0.51 | 1.05 | 1.103 |

Example II shares the f/3.5 aperture and 56° field. Examples III and IV specify f/2.8. The nearly equal scales and smaller vertex differences favor Example I. Zeiss gives no patent attribution for the drawing.

## Corrections, 2026-12-26

The first version used Example I of DE 1,092,228 B. That design has a longer glass span and requires about 10% unequal enlargement to match the Zeiss section. The prescription now follows US 2,748,656 A, Example I, including its printed back focus. The rim estimates, iris location and calculated focus travel follow the US design.

Rim, glass and data review:

- Extended the flat on surface 5 and the edges of surfaces 6 and 7 from 10.7 to 11.2 mm to follow Fig. 1. At infinity the corner bundle fills 39.0% of the open iris, up from 35.2%. No sampled field lost light at any of the six focus settings.

## Remaining Questions

A measurement of the production lens from the first to the last glass vertex could distinguish the 31.25 mm design from the 35.33 and 39.85 mm alternatives. The actual clear diameters, iris position and glass melts remain uncertain. The drawings differ by about 1.3 mm at the cement seam but agree to within 0.1 mm at the rear face of the doublet.

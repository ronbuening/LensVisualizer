# ISCO TELE-ISCARON 180mm f/2.8 — Audit Log

## Source

[US 2,910,914 A](https://patents.google.com/patent/US2910914A/en), Rudolf Solisch for Isco Optische Werke GmbH, granted November 3, 1959. The sole figure is on page 1. Page 2 gives the prescription in column 2 and repeats it in the claim. All printed lengths are scaled by ×1.8 from f = 100.

## Transcription Check

Both tables agree on eight radii, seven internal distances and five index and Abbe number pairs. The first table gives the axial sum of 58.2. The preceding text gives f/2.8 and back focus 41.15.

| Quantity | Patent order, in source units | Model, in mm |
| --- | --- | --- |
| R1–R4 | +66.06, +683.64, +35.00, +76.42 | +118.908, +1230.552, +63.000, +137.556 |
| R5–R8 | −206.64, +23.66, +71.09, ∞ | −371.952, +42.588, +127.962, plane |
| d1–d4 | 3.6, 0.1, 9.1, 14.8 | 6.48, 0.18, 16.38, 26.64 |
| d5–d7 | 2.3, 24.6, 3.7 | 4.14, 44.28, 6.66 |

The text in column 1 gives 0.1 as the upper limit for the L2–L3 index difference. Column 2 repeats it as 1.0. Both tables give 0.07727, consistent with the stated approximation of 0.08.

## First-Order Check

| Quantity | Printed at model scale | Calculated |
| --- | ---: | ---: |
| Effective focal length | 180 mm | 179.69977 mm |
| Full aperture | f/2.8 | f/2.800 |
| First to last vertex | 104.76 mm | 104.76 mm |
| Back focus | 74.07 mm | 73.91151 mm |
| First vertex to image | 178.83 mm | 178.6715 mm |

The printed image plane lies 0.15849 mm behind paraxial focus, or 17.2 depths of focus at the d line. Ten depths span 0.09213 mm. At full aperture the real-ray axial MTF optimum lies 0.591 mm toward the lens from the printed plane at the reference wavelength and 0.634 mm toward the lens with photopic weighting. Both shifts exceed the limit.

The surface geometry passes at all ten settings. The iris limits the axial beam at f/2.800. The image circle covers 100% of the required 43.3 mm diagonal. The chief ray reaches the 21.633 mm corner at every setting, with no axial or chief-ray clipping. At infinity and 6.8° off axis, 2,358 of 3,228 samples across the iris reach the image, or 73.05%.

## Values Not Printed in the Patent

The first-to-last vertex span of 104.76 mm sets the scale of the patent drawing. Averaging the upper and lower rim heights gives the following clear semi-diameters. An independent scale from the curved profiles differs by about 1.6%. The estimated uncertainty is 0.6–0.9 mm.

| Surfaces | Clear semi-diameters (mm) | Drawing evidence |
| --- | --- | --- |
| 1–2 | 33.2, 33.2 | Common rim of the front singlet |
| 3–5 | 31.3, 31.3, 31.3 | Common rim of the cemented triplet |
| 6 | 19.1 | End of the spherical face at the bevel |
| 7–8 | 22.3, 22.3 | Common rim of the rear singlet |

The model uses a flat opaque land from 19.1 to 31.3 mm at surface 6. The catalogue shows a wider curved face, about 26 mm in radius at its edge. The patent figure supplies all eight clear radii.

The diaphragm falls about 52.3% of the way from surface 6 to surface 7 in the drawing. This divides the printed gap into 23.15 and 21.13 mm. An entrance pupil radius of 32.089 mm gives a physical iris radius of 16.0676 mm for f/2.8.

The printed nd and ν pairs resolve to Sumita SK5, Hoya BACD13, Sumita KF3, Hoya E-FD1L and Ohara S-TIM35 in order. All five match at the printed precision on the d line. These are catalogue equivalents.

The nine finite gaps are calculated for unit focusing. At slider position t the object-to-film distance is 1,800/t mm. The calculation subtracts the current total track to find the object distance from surface 1, then solves the last air gap for paraxial focus. The closest setting gives 96.6522 mm and −0.1265×. The patent supplies zero finite conjugates.

| t | 0 | 0.135 | 0.264 | 0.386 | 0.501 | 0.612 | 0.716 | 0.816 | 0.91 | 1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Gap (mm) | 73.9115 | 76.4006 | 78.9134 | 81.4240 | 83.9228 | 86.4698 | 88.9897 | 91.5478 | 94.0864 | 96.6522 |
| Plane minus focus (µm) | −0.007 | +0.037 | −0.019 | +0.021 | −0.006 | +0.010 | +0.034 | +0.015 | −0.045 | +0.039 |

The largest absolute residual at a keyframe is 0.000045 mm at t = 0.91. Across 10,001 equally spaced positions the largest interpolation residual is 0.01740 mm at t = 0.557.

## Product Identification

The link is strong. [ISCO’s catalogue, page 6](https://www.pacificrimcamera.com/rl/01544/01544.pdf#page=6), lists a five-element 180 mm f/2.8 with a preset diaphragm, 13.6° field, f/22 minimum aperture and 5.9 ft closest focus. Its section agrees with the three groups and the cemented L2–L4 triplet. Fitting one axial scale and origin to the eight vertices gives 0.47 mm RMS difference, with a maximum of 0.95 mm at surface 6. The line width is about 1 mm. The 0.18 mm air space between L1 and L2 falls below that resolution.

[Photobutmore](https://photobutmore.de/exakta/isco/) documents the Exakta versions and [M42 Lens Database](https://m42lens.com/m42-lens-database/1113-isco-gottingen-tele-iscaron-180mm-f-2-8-22-v1) documents the M42 version. [Marco Cavina](https://www.nocsensei.com/camera/tecnica/marco-cavina/marcocavina/leitz-tele-elmarit-visoflex-180mm-28/) dates the ISCO assembly to 1957 and describes its later use in the Leitz Tele-Elmarit 180mm f/2.8 for Visoflex.

## Corrections, 2026-12-26

The first version used the printed 74.07 mm back focus and carried its 0.15849 mm residual through the finite settings. The two tables agree, and no single transcription change accounts for both the stated focal length and back focus. The infinity gap was re-solved to 73.9115 mm and the nine finite gaps recalculated to 1.8 m. Travel changed from 22.7706 to 22.7407 mm. The effective focal length changed by 0 mm.

The first version also used the catalogue angle as a fixed field limit. The model now derives coverage from the full-frame format and the traced rays.

## Remaining Questions

The original glass suppliers, the exact iris station and the production clear radius at surface 6 remain unknown. The two drawings differ at the bevel, and neither identifies a separate opaque ring. The catalogue leaves the reference plane for the 5.9 ft distance unspecified. The calculation assumes the film plane and whole-lens travel.

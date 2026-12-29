# NIKON AF ZOOM-NIKKOR 35-70mm f/3.3-4.5 — Audit Log

## Source

Kiyoshi Hayashi and Yutaka Iizuka's _Zoom lens comprising two groups of lenses_ was filed by Nippon Kogaku K.K. on September 18, 1985 as US application 777,222 and published as US 4,770,509 on September 13, 1988. It claims Japanese priority from September 28 and December 27, 1984. The Fourth Embodiment is in Table 4 (PDF p. 8) and claim 6 (PDF p. 10). Figure 2 is on PDF p. 2. [US 4,770,509](https://patents.google.com/patent/US4770509A/en)

Nikon's _AF Zoom-Nikkor 35–70mm f/3.3–4.5, Disassembling / Assembling / Adjustment_, JAA72703-R.3271.A, gives the production specifications and assembly section. [Specifications, p. 11](https://www.manualslib.com/manual/4169814/Nikon-Af-Zoom-Nikkor.html?page=11) · [Assembly drawing, p. 14](https://www.manualslib.com/manual/4169814/Nikon-Af-Zoom-Nikkor.html?page=14)

## Transcription Check

Table 4 and claim 6 agree on all 15 radii with their signs, all spacings and the eight index and Abbe pairs at the 587.6 nm d line. The model uses the printed scale in millimetres. Figure 2 labels the only cemented component L5. Its interface is surface 10 and its two members span surfaces 9–11.

The three printed zoom rows are 36.0, 50.0 and 68.0 mm. At those settings the group gap is 23.536, 9.925 and 0.660 mm. Subtracting the first-to-last vertex spans from the printed total lengths gives the three image gaps. The estimated diaphragm splits the printed 3.100 mm gap after surface 11 into 1.900 and 1.200 mm.

## First-Order Check

| Infinity quantity                             | Patent or value implied by Table 4, wide / middle / tele | Model, wide / middle / tele   |
| --------------------------------------------- | -------------------------------------------------------- | ----------------------------- |
| Effective focal length                        | 36.0 / 50.0 / 68.0 mm                                    | 35.999 / 49.998 / 67.997 mm   |
| Wide-open f-number                            | f/3.3 at wide, f/4.6 at tele                             | f/3.30 / f/3.86 / f/4.60      |
| Total length                                  | 101.983 / 98.172 / 101.507 mm                            | 101.983 / 98.172 / 101.507 mm |
| Image gap from surface 15                     | 45.447 / 55.247 / 67.847 mm from total length            | 45.447 / 55.247 / 67.847 mm   |
| Paraxial back focal distance                  | —                                                        | 45.446 / 55.245 / 67.844 mm   |
| Image plane behind paraxial focus             | —                                                        | 0.8 / 1.7 / 2.6 µm            |
| Chief-ray half-field at 21.63 mm image height | —                                                        | 32.0° / 23.5° / 17.5°         |

All 65 stations clear the on-axis beam and the chief ray at the full-frame corner, and the surface geometry clears at each station. The outer rays of the corner bundle are partly vignetted near the wide end. The estimated fractions of the corner pupil transmitted at full aperture are 67.8%, 92.3% and 96.9% at the three printed stations.

## Values Not Printed in the Patent

- The 62 additional zoom stations use linear increments of the group gap between the three tabulated settings. At those additional stations the image gap is calculated for paraxial focus. The largest sampled image-plane error between stations is 4.1 µm near 67.62 mm.
- The iris is estimated to lie 1.9 mm behind surface 11, consistent with its position behind the cemented doublet in Nikon's drawing. Intermediate f-numbers come from the paraxial pupil change for a single iris opening, with a gradual correction to meet the two published endpoint f-numbers. The resulting paraxial stop radii at the printed stations are 7.38, 7.46 and 7.51 mm. [Nikon service drawing](https://www.manualslib.com/manual/4169814/Nikon-Af-Zoom-Nikkor.html?page=14)
- The clear semi-diameters in millimetres, in order from surface 1 to 15, are 17.50, 14.85, 13.00, 14.60, 14.00, 14.00, 10.30, 10.30, 9.90, 9.75, 9.60, 8.50, 8.40, 8.25 and 8.25. The scale of Figure 2 comes from the 56.536 mm wide-end vertex span. L1's concave rear face ends at 14.85 mm. Its flat land continues to the 17.50 mm edge measured in Figure 2. Nikon's drawing shows the same step at about 16.7 mm. Figure 2 puts the front rim of L2 at about 13.3 mm, where its spherical face would reach L1. Nikon's service drawing also runs L2's front face to L1's rear face. S3 ends at 13.00 mm, just inside the drawn contact, using a 95% gap allowance (`checks.gapSagFrac` of 0.95). [Patent, Fig. 2](https://patents.google.com/patent/US4770509A/en) · [Nikon service drawing, p. 14](https://www.manualslib.com/manual/4169814/Nikon-Af-Zoom-Nikkor.html?page=14)
- The patent gives only infinity spacings. The model represents infinity with a focus distance of 10¹⁵ m. Nikon specifies 0.5 m for normal focus, and JAPB lists a 0.35 m minimum focusing distance, inside the macro range. Nikon measures focus distances from the focal plane. [Nikon focus-distance convention](https://onlinemanual.nikonimglib.com/faq/en/shooting_issues/af_target_not_in_focus.html) · [Nikon service manual, p. 11](https://www.manualslib.com/manual/4169814/Nikon-Af-Zoom-Nikkor.html?page=11) · [JAPB specifications](https://japb.net/gear/gear-review-index/ds_nikkor-af-35-70f33-45/)
- Catalog equivalents supply dispersion curves. The patent specifies no line-by-line dispersion for these glasses and the model retains all eight printed pairs.

## Product Identification

The 1989 N assembly drawing identifies the same eight elements, seven air-separated components, cemented doublet and iris position as the Embodiment 4 model. The service back-focus distances of 45.41 and 67.81 mm are each 0.037 mm shorter than the corresponding distances implied by Table 4. Embodiment 1 has one fewer element, while the differences at the zoom ends are +0.35/+2.13 mm for Embodiment 2 and +0.21/−0.66 mm for Embodiment 3. Embodiments 5–7 have different profiles and a constant f/3.55. The shapes, stop location and matched rear-group travel make the identification strong. [Nikon service drawing](https://www.manualslib.com/manual/4169814/Nikon-Af-Zoom-Nikkor.html?page=14) · [Patent](https://patents.google.com/patent/US4770509A/en)

Nikon credits Hayashi with the original AF lens sold with the F-501/N2020 in 1986. The 1989 revision has a different barrel, and a comparison of the two AF versions documents their common optical design. [Nikon, Tale 63](https://imaging.nikon.com/imaging/information/story/0063/index.html) · [Richard Haw, AF (N) repair](https://richardhaw.com/2021/03/01/repair-zoom-nikkor-35-70mm-f-3-3-4-5-af-n/)

## Corrections, 2026-12-10

- Figure 2 supplies the clear radii in place of the earlier estimates, with S3 held inside the drawn contact to leave clearance. The tracing field covers the full 35 mm frame.
- The zoom follows the printed infinity prescription at three stations and uses 62 calculated stations between them. The f/4 estimate at 50 mm gives way to f/3.86 from the pupil calculation, with f/3.3 and f/4.6 at the ends as printed.
- The name identifies the production lens shared by the original AF and N barrels. Product specifications record Nikon F, 35 mm full frame and a 0.5 m normal near limit. The aperture presets follow Nikon's marked f/3.3, 5.6, 8, 11, 16 and 22 scale. The seven-blade count comes from JAPB. [Nikon service manual, p. 11](https://www.manualslib.com/manual/4169814/Nikon-Af-Zoom-Nikkor.html?page=11) · [JAPB specifications](https://japb.net/gear/gear-review-index/ds_nikkor-af-35-70f33-45/)
- Catalog glass equivalents supply dispersion curves while retaining the patent pairs. The listed catalog pairs differ from the patent in nd and νd by −0.00001/−0.01 for Hikari J-LAK10 (L1 and L2), 0.00000/−0.11 for Hikari E-LAF11 (L3), 0.000001/−0.0004 for Ohara S-BSM16 (L4), −0.000003/+0.011 for Ohara S-LAL7 (L5a), 0.00000/+0.10 for Sumita BASF4 (L5b), 0.00000/−0.02 for Hoya E-FD10 (L6) and 0.00000/−0.05 for Hoya E-F2 (L7). The BASF4 dispersion curve gives a νd difference of +0.13.

The three printed stations give effective focal lengths of 35.999, 49.998 and 67.997 mm at f/3.30, f/3.86 and f/4.60. Paraxial back focus from surface 15 is 45.446, 55.245 and 67.844 mm.

2026-12-11 rim review:

- Figure 2 on PDF p. 2 was read again at 600 dpi. The 56.536 mm span from surface 1 to surface 15 sets its scale, and the spans of the front and rear groups alone agree with it within about 3%. The drawn arcs are flatter than their printed radii, so they cannot confirm the scale across the axis. The incoming axial rays are drawn 5.7 mm from the axis at this scale, against a 5.45 mm entrance-pupil radius at f/3.3, an agreement within about 4%.
- S2: a flat land was added from the 14.85 mm clear edge out to 17.5 mm, level with S1 and the edge height Figure 2 draws (Nikon's drawing gives about 16.7 mm). Figure 2 ends L1's concave rear face about 14.7 mm above the axis and 15.0 mm below it, then draws a stroke square to the axis out to the flat edge at 17.45 and 17.6 mm. Nikon's drawing shows the same step, with the curve ending at about 85% of the edge height. The two rims were previously joined by a sloping line, which gave L1 a pointed edge.
- The land lies outside the clear aperture and blocks no ray that passed before. Corner illumination at full aperture is 67.8%, 92.3% and 96.9% at 36, 50 and 68 mm before and after, and no field changes at any of the 65 zoom positions. The half-field stays 32.6° and the aperture f/3.3 at the wide end. The full axial beam passes at every zoom position, and the corner chief ray reaches 21.63 mm at each.
- No clear radius changed. Figure 2 gives L2 at 14.4–14.8 mm, L3 at 13.9–14.1, L4 at 10.1–10.4, the front and rear members of L5 at 9.8–9.95 and 9.5–9.7, L6 at 8.3–8.6 and L7 at about 8.1 mm, all within about 0.15 mm of the values in use. The cemented face at 9.75 mm splits the small step drawn between the two members of L5. The front corner of L2 is drawn resting on L1's rear face above the 13.3 mm contact height. A land on S3 would cross L1, so S3 keeps 13.0 mm and its sloping join to S4.
- Nikon's drawing places all fifteen vertices within about 0.15 mm of the wide-end prescription, and its arcs follow the printed radii closely. At that scale its front group is about 4–5% smaller than Figure 2: L1's edge at 16.7 mm, L1's rear curve and L2 at 14.1 mm, and L3 at 13.7 mm. Its rear group agrees within about 4%. Where the two drawings differ, the heights follow the patent figure.
- The model sets the land at the printed sag of L1's rear face at 14.85 mm. Figure 2, whose rear curve is drawn flatter, places the land about 1.1–1.7 mm further forward. Nikon's drawing runs L2's front face straight up to its rim and ends L1's rear curve against that corner, about 2.5 mm further forward than the model. Following Nikon here would mean ending S2 near 13 mm, below the curve Figure 2 draws, so the patent figure governs.

2026-12-11 diagram review:

- Figure 2 names L1–L7 and places one bracket labelled L5 over the cemented pair. The diagram replaces the running numbers 1–8 with these designations and adds the suffixes a and b to distinguish the front and rear members of L5. The element titles run from Element 1 to Element 8. The cemented bracket and the doublet name now read L5, as in Figure 2. The old name, D1, resembled both the D6 spacing label and the patent's D1, the length of the front group.
- Figure 2 was measured again at 600 dpi, with the slight tilt of its axis line taken into account and the scale set by the 56.536 mm span from surface 1 to surface 15. Upper and lower edge heights are as follows: L1 at 17.4 and 17.7 mm; the end of L1's rear curve at 14.6 and 14.9; L2's flat edge at 14.4 and 14.9; L3 at 13.9 and 14.1; L4 at 10.2 and 10.4; L5's front member at 9.8 and 9.9 and its rear member at 9.6 and 9.5; L6 at 8.3 and 8.6; and L7 at 8.2 on both sides. Each average lies within about 1% of the radius in use, so no clear radius changed. The drawing puts L2's front corner against L1's rear face at about 13.5–13.9 mm. The printed curves meet at 13.3 mm, so S3 keeps 13.0 mm.
- The S2 land lies outside the clear aperture. Compared with the rims before the 2026-12-11 changes, it costs no light at any field at all 65 zoom positions or at each eighth of the zoom range. The worst loss is 0.0 points, and corner illumination remains 67.8%, 92.3% and 96.9% at 36, 50 and 68 mm. Figure 2 draws the step, so the land stays. No face is below its earlier radius.
- The zoom control runs from 36 mm on the left to 68 mm on the right. G2 moves steadily 22.40 mm toward the object. G1 moves 3.81 mm toward the film up to 50 mm, where the lens is shortest, then 3.34 mm back toward the object by 68 mm, as the printed total lengths of 101.983, 98.172 and 101.507 mm require. The group gap matches the printed 23.536, 9.925 and 0.660 mm at the three printed settings. The 62 intermediate settings follow those directions on either side of 50 mm. The largest paraxial image-plane error at the quarter points between adjacent settings is 0.00405 mm. No focus movement is shown.
- All eight glass labels match the printed index and Abbe pairs within catalog precision and use catalog dispersion curves, so no element has a constant index. Hoya's discontinued BAFD4 has the same index as L5b's Sumita BASF4 and an Abbe number of 38.31, so that label identifies the glass type, not the supplier. Nikon's section shows the same eight shapes, the cemented pair and the iris behind it.

## Remaining Questions

The factory clear diameters, physical iris offset and finite-focus spacings are unconfirmed. Estimated corner transmission depends on the drawn rims and iris position. Figure 2 and Nikon's drawing differ on where L1's rear curve meets L2, so the axial position of L1's rear land is approximate. The glass catalog matches do not establish the production suppliers or melts. The patent prints no aberration curves, so the colour correction given by the catalog dispersion curves cannot be checked against the design.

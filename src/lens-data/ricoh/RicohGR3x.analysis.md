# Ricoh GR IIIx 26.1mm f/2.8

## Patent Reference

**Patent:** US 2022/0026670 A1, *Imaging Lens, Camera, and Portable Information Terminal Apparatus*

**Inventor / Applicant:** Kazuyasu Ohashi (Chiba, Japan)

**Assignee:** Ricoh Co., Ltd. (assignment recorded before publication)

**Priority:** March 7, 2019 (JP 2019-041727)

**Published:** January 27, 2022

US 2022/0026670 A1, Kazuyasu Ohashi, Ricoh, Example 3. Table 3 and the asphere data are on PDF page 32 (printed page 7); Figure 3 is PDF page 4. The numerical design is 26.05 mm, f/2.87, with half-field 28.3°. The retail lens name and 26.1 mm f/2.8 marking are distinct from these source values.

## Architecture

Seven glass elements form five air-separated components. The patent groups these into four functional groups: front cemented doublet I; two singlets II; rear cemented doublet III; rear negative singlet IV. The stop is surface 8, represented by STO, with 1.20 mm gaps on each side. This is a fixed-focal-length model, with no zoom control.

## Element by element

| Element | nd / vd | Calculated isolated focal length (mm) | Description |
|---|---|---|---|
| L1 | 1.854 / 40.38 | 15.86 | Positive front element of cemented doublet D1; published front asphere |
| L2 | 1.7888 / 28.43 | -13.48 | Negative rear element of cemented doublet D1 |
| L3 | 1.6398 / 34.47 | -25.89 | Negative singlet in group II |
| L4 | 1.883 / 40.76 | 17.23 | Positive singlet in group II, before the stop |
| L5 | 1.755 / 52.32 | 9.12 | Positive front element of cemented doublet D2; patent glass-name row conflicts with its nd/vd |
| L6 | 1.53172 / 48.84 | -13.4 | Negative rear element of cemented doublet D2 |
| L7 | 1.9027 / 31 | -64.86 | Negative singlet forming group IV; rear asphere published, front asphere coefficients missing |

The individual focal lengths are paraxial thick-lens calculations from the rounded radii, thickness and index, rather than a published single-element focal-length table. The existing values agree to their two-decimal precision.

## Glass

The patent explicitly names OHARA L-LAH85V, S-NBH58, S-TIM27, S-LAH58, S-TIL6 and L-LAH86 for elements 1, 2, 3, 4, 6 and 7. These are source-listed optical materials; they do not establish actual production-lens suppliers or molding processes.

Element 5 is an exception: its row duplicates S-LAH58 and Pg,F=0.5667 despite publishing nd=1.75500 and vd=52.32, incompatible with that name. The numerical nd/vd pair is retained, with J-LASKH2 as a compatible catalog counterpart, not an asserted historical identity. The former TaC6 identity/chemistry claim is removed. No partial-dispersion override is inferred for this conflicting row.

| Element | Source Pg,F | Stored dPgF (rounded) |
|---|---|---|
| 1 | 0.5688 | −0.00708 |
| 2 | 0.6009 | +0.00492 |
| 3 | 0.5922 | +0.00638 |
| 4 | 0.5667 | −0.00854 |
| 6 | 0.5631 | +0.00145 |
| 7 | 0.5943 | +0.00264 |

These runtime values already matched Pg,F − (0.6438 − 0.001682 vd) and are retained. The earlier audit log incorrectly transcribed 0.6002 and 0.5602 for elements 2 and 6; original-page review confirms 0.6009 and 0.5631. No APD badges are asserted.

## Focus

The patent has no numerical finite-focus schedule for this example. The viewer's unit-focus motion and 0.20 m image-to-object endpoint are reconstructed assumptions. All seven elements and the stop translate together; no internal gaps change.

The source filter (surfaces 14–15: 1.40 mm, nd 1.51633, νd 64.14, S-BSL7 class) is modeled in `rearPlates`: every analysis traces it, but the diagram does not draw it. The last lens surface keeps the printed 14.378 mm gap to the filter, followed by the plate and 0.70 mm of air to the image. Paraxially this equals an air-equivalent rear spacing of 14.378 + 1.40/1.51633 + 0.70 = 16.0012818714 mm. The table leaves the post-filter gap d15 blank: the retained 0.70 mm is inferred, not a transcribed value. Independent paraxial infinity focus predicts an air-equivalent BF=16.001310496 mm, agreeing within 0.000029 mm; the reconstructed physical track 32.938 mm (lens span plus 14.378 + 1.40 + 0.70) also agrees with the rounded source L/f=1.264. The former model incorrectly used the filter's full physical thickness, BF=16.478 mm.

Solving the rounded lens matrix for the assumed 0.20 m image-to-object distance gives an air-equivalent near BF=20.8564680966 mm (physical gap to the filter 19.2331862252 mm), extension 4.8551862252 mm. This replaces the former thin-lens estimate BF=20.38 mm. The aperture slider begins at the source f/2.87 rather than the retail f/2.8.

## Aspheres

The source equation in paragraph 134 uses the standard (1+K) convention. Published S1 and S13 coefficients are retained exactly, including K=0 for both. Source S12 carries an asphere star but has no coefficient block in Example 3. Its zero-coefficient spherical fallback remains explicitly unresolved. The header distinguishes two modeled aspheres from this missing source prescription; the star is not evidence that an all-zero polynomial is the true shape. No molding-process inference can supply the missing coefficients.

The U.S. table runs the S2 surface number and radius together as “0 224.908”. [Japanese patent JP 7243304 B2](https://patents.google.com/patent/JP7243304B2/ja), Example 3, Table 3, separates them and confirms a radius of 24.908 mm. That table also marks S12 aspherical and supplies coefficients only for S1 and S13.

## Semi-diameter notes

Figure 3 and [Ricoh’s GR IIIx section](https://www.ricoh-imaging.co.jp/english/products/gr-3/feature/img/fea01_art1_03.png) show two stepped doublets, two smaller singlets before the stop and a taller rear meniscus. The patent provides no clear diameters. The model estimates rim heights from Figure 3 at about 24.8 native pixels per millimetre. Each cemented pair shares a single junction radius, so the larger blank’s overhang is approximate.

A literal fit of the drawn curves would make adjacent elements intersect. The first doublet ends in a flat shoulder at S3. A short modeled flat at S4 preserves the height of the next element while allowing clearance. At the rear, S11 ends at 4.85 mm to clear the spherical approximation of S12. The final meniscus extends to 5.9 mm on both faces. The absence of S12 coefficients particularly limits confidence in the gap and off-axis illumination.

## Sources

- Local original patents/US20220026670A1.pdf: Table 3, paragraphs 196–222, Figure 3 and equation paragraph 134.
- [US 2022/0026670 A1 patent record](https://patents.google.com/patent/US20220026670A1/en).
- Local glass catalog for the explicitly qualified J-LASKH2 counterpart.

# PENTAX SMC F 35-80mm f/4-5.6 — Audit Log

## Source

Jun Hirakawa's _Two-Group Zoom Lens_, US 5,546,232 A, was filed on 13 June 1994 and granted on 13 August 1996. It claims priority from Japanese application 5-141961 of 14 June 1993. The front page names the assignee as Asahi Kogaku Kogyo Kabushiki Kaisha, recorded here as Asahi Kogaku Kogyo Co., Ltd. Example 3 is the third embodiment, in Table 3 (columns 5 and 6). Figure 9 shows the section and Figures 10 to 12 the aberrations. No published Japanese counterpart was found. [Patent record](https://patents.google.com/patent/US5546232A/en)

Two Pentax documents describe the product. The Japanese catalog _デジタル／35ミリ一眼レフ用レンズ_, dated July 2006, has the section of the A 35–80mm f/4–5.6 on PDF page 9 and its specifications on PDF page 10. The _35mm Interchangeable Lenses Operating Manual_ lists the A and F versions on printed pages 42 and 43. [Manual, PDF page 44](https://allphotolenses.com/public/files/pdfs/42752d9911da625cbe22dd3361c6f3b1.pdf#page=44)

## Transcription Check

The 13 radii and their signs, the 11 fixed thicknesses and air spaces, the 1.20 mm from the diaphragm to surface 7, the seven index and Abbe-number pairs, the three values of d6 and the three back focuses agree with the page image of Table 3. The dimensions are unscaled. The certificate of correction changes only a missing "<" in claim 8.

The table does not name the spectral line of its indices. The d line is assumed, since the aberration plots use d, g and C. All seven pairs match catalog d-line values within 0.000003 in index and 0.04 in Abbe number.

| Catalog equivalent | Element | Catalog nd |    νd |
| ------------------ | ------- | ---------: | ----: |
| S-LAH66 (OHARA)    | L1      |   1.772499 | 49.60 |
| S-LAH53 (OHARA)    | L2      |   1.806098 | 40.93 |
| S-TIH6 (OHARA)     | L3      |   1.805181 | 25.43 |
| S-LAL14 (OHARA)    | L4      |   1.696797 | 55.53 |
| S-BSL7 (OHARA)     | L5      |   1.516330 | 64.14 |
| S-LAH60 (OHARA)    | L6      |   1.834000 | 37.16 |
| S-BAM3 (OHARA)     | L7      |   1.582673 | 46.42 |

The names are equivalents. The patent names no glass maker, and the trace uses the printed indices.

## First-Order Check

| Quantity                               |   Wide | Middle |   Tele |
| -------------------------------------- | -----: | -----: | -----: |
| Printed focal length (mm)              |  35.96 |  50.00 |  75.00 |
| Calculated focal length (mm)           | 35.952 | 49.991 | 74.959 |
| Printed back focus, used in the model  |  42.60 |  52.50 |  70.13 |
| Calculated paraxial back focus (mm)    | 42.594 | 52.493 | 70.098 |
| Printed f-number, used in the model    |    3.9 |    4.6 |    5.9 |
| Printed half angle                     |  32.1° |  23.4° |  15.9° |
| Traced half angle at 21.63 mm          |  32.1° |  23.4° |  15.9° |
| Distortion at the printed angle, model |  −4.2% |  +0.2% |  +1.4% |
| Distortion, Figures 10 to 12           |  −4.1% |  +0.3% |  +1.4% |

The two groups have calculated focal lengths of −49.065 and +34.596 mm, against the printed −49.063 and 34.598 mm.

- **f-number at 50 mm.** Table 3 prints 4.6, and Figure 11 is headed 4.9, the value of Examples 1 and 2. The table is followed: the full-aperture ray in Figure 11 crosses the axis within about 0.03 mm of the d-line focus, and the model gives +0.05 mm at f/4.6 and −0.10 mm at f/4.9.
- **Condition (c).** Table 4 prints 0.817 for Example 3. The printed spacings give (27.99 + 1.20) / 35.96 = 0.812. The same sum reproduces the printed 0.825 and 0.828 of Examples 1 and 2, so 0.817 is taken as a slip. It does not affect the model. The other three printed values, 0.31767, −1.246 and 0.095, are reproduced.

The color curves agree with Figures 10 to 12 as well. Distances are measured on the axis from the d-line focus.

| Focus shift on the axis (mm) |  Wide | Middle |  Tele |
| ---------------------------- | ----: | -----: | ----: |
| g line, figures              | −0.17 |  −0.11 | +0.14 |
| g line, model                | −0.19 |  −0.11 | +0.15 |
| C line, figures              | +0.14 |  +0.14 | +0.06 |
| C line, model                | +0.12 |  +0.12 | +0.08 |

The older OHARA glass PBH6 has the same printed values as S-TIH6. It would give −0.18, −0.10 and +0.17 mm for the g line. That is further from Figure 12 at the long end, so S-TIH6 is kept for L3.

## Values Not Printed in the Patent

- **Zoom positions.** Three of the 18 positions are printed. The other 15 are calculated from spacings of d6 between the printed values. Their back focus is the paraxial value plus the small offset of the printed ones, which is 0.006, 0.007 and 0.032 mm. Between positions the image moves by at most 0.018 mm, and the focal-length reading is within 0.025 mm.
- **Diaphragm radius.** The position is printed. The radius follows from the f-number and is 8.01, 7.97 and 7.85 mm at the three printed positions.
- **Clear radii.** They are measured on Pentax's section of the A version, with a reading error of about 0.03 mm, and set up to 0.07 mm inside the drawn edge. No section of the F version was found. Figure 9 of the patent is drawn less exactly, with lens diameters 4 to 12% smaller, and is not used.
- **Contact of L1 and L2.** Pentax draws the rear edge of L1 touching the front of L2. The curve of surface 2 ends at 12.57 mm on the drawing, and a flat continues to 13.05 mm. The model uses 12.5 and 13.0 mm. At the outer end of the flat the two faces take up 97.7% of the 6.51 mm air space and leave 0.15 mm. The permitted share is raised to 0.98 for this reason. A radius of 12.1 mm without the flat would pass the usual limit of 0.9 but would lower the corner light at the wide end from 62% to 56%.
- **Rear face of L6.** The drawn curve ends at 6.5 mm in a flat that runs out to about 7.4 mm. The model has the same flat.

At every zoom position the diaphragm limits the axial beam, and the ray through its center reaches the 21.63 mm frame corner. The share of the full beam that reaches the corner, wide open, is 62% at the wide end, 84% at 50 mm and 88% at the long end.

## Product Identification

The design is strongly linked to the PENTAX-A 35–80mm f/4–5.6. Pentax's section was compared with all three examples, with one scale for the whole drawing and the space between the two groups left free. The accuracy of a reading is about 0.02 mm.

| Example | RMS difference of the vertices (mm) | Largest (mm) | RMS difference of the curves (mm) |
| ------- | ----------------------------------: | -----------: | --------------------------------: |
| 1       |                                0.63 |         1.22 |                              0.66 |
| 2       |                                1.05 |         2.97 |                              1.05 |
| 3       |                                0.03 |         0.05 |                              0.03 |

The drawing shows the lens at a middle zoom setting. The space between the groups corresponds to about 49 mm, where the lens is shortest.

The F version is probable. Pentax's manual prints the same count, angle of view, closest focus, smallest aperture, size, weight and filter for both versions. No section of the F version was found. The manual lists the A version as f/4.5–5.6 and the F version as f/4–5.6. The 2006 catalog and Ricoh's page give f/4–5.6 for the A version. Cine Lens Wiki says that the two share one optical formula. [Ricoh Imaging](https://www.ricoh-imaging.co.jp/japan/products/filmcamera/lens/index35_others.html) · [Cine Lens Wiki](https://cinelenswiki.com/lens:pen-asmc35-80mmf4-5.6)

No Pentax document read here gives a blade count. Three secondary sources agree on six: Playing With Lenses and Blue Moon Camera for the F version, and Cine Lens Wiki for the A version. The model uses six. [Playing With Lenses](http://playingwithlenses.blogspot.com/2019/09/a-sleeper-lens-smc-pentax-f-f4-56-35.html) · [Blue Moon Camera](https://bluemooncamera.com/shop/product/MAK0821%7C3823153/pentax-3580mm-f45.6-smc-pkf-lens)

## Corrections, 2026-12-24

- The printed prescription needed no correction. The printed back focuses are used as they stand.
- The clear radii were estimates. They now follow Pentax's section. Surface 2 goes from 12.0 to 12.6 mm, surface 6 from 12.0 to 11.4 mm and surface 11 from 8.4 to 6.5 mm with a flat out to 7.4 mm. The others change by 0.1 mm or less.
- The zoom path used 201 positions. It now uses 18, and the image stays within 0.02 mm of the film apart from the offsets of the printed back focuses.
- An image-circle diameter of 43.26 mm was listed without a source. It is removed.
- Pentax's closest focus of 0.4 m, the element types, focal lengths and roles, the glass names, and the group and doublet marks are added.
- The name, subtitle and specification lines now use the product name and the patent's figures.
- 2026-12-24 rim and glass review:
  - Every lens edge was measured again on Pentax's section. The vertical and horizontal scales agree within 0.5%, and the 13 curves follow the drawing to 0.03 mm.
  - Surface 2 goes from 12.6 to 12.5 mm and gains the drawn flat, out to 13.0 mm. The permitted share of the air space falls from 0.99 to 0.98. The light at the corner does not change: 62%, 84% and 88%.
  - The other edges are within 0.1 mm of the new readings and stay as they were.
  - The glass names stay. The seven OHARA glasses follow the g and C curves of Figures 10 to 12 to 0.02 mm RMS. A set with the older lead glass PBH6 for L3 gives 0.024 mm and a set of HOYA glasses 0.025 mm.
- 2026-12-24 final review:
  - Six diaphragm blades are added. The earlier note said that no readable source gives a count for the F version, but two do.

## Remaining Questions

- A section drawing of the F version would confirm or refute the link to that lens.
- The release year of the F version is open. Playing With Lenses gives 1994 and Blue Moon Camera the late 1980s, before the patent's priority date of June 1993. No Pentax document with the year was found.
- The patent prints no close-focus spacings and does not say which group focuses, so the approach to 0.4 m is not modeled.

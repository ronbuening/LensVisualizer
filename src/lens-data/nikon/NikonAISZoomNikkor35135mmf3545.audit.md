# NIKON AI-S ZOOM-NIKKOR 35-135mm f/3.5-4.5 — Audit Log

## Source

Kiyotaka Inadome (稲留清隆), _Zoom Lens_ (ズームレンズ), JP S61-169808 A, Nippon Kogaku K.K. Application S60-9656 was filed on January 22, 1985 and published on July 31, 1986, with 19 pages and four examples. Example 1 (第1実施例) is on p. 5: Table 1 for the prescription and the five zoom settings, Table 2 for the near-focus movements. Figures 4A and 4B on p. 12 show the section and the zoom paths, Figure 5 the aberrations at infinity, and Figures 6 and 7 on p. 13 those at about 1.5 m. The patent record lists no US member and no later grant. [Patent record](https://patents.google.com/patent/JPS61169808A/en)

The product data come from Nippon Kogaku's instruction manual for the Zoom-Nikkor 35-135mm f/3.5-4.5: the section on p. 2, the aperture diagram on p. 12 and the specifications on p. 14. [Manual](https://allphotolenses.com/public/files/pdfs/16171bcddf86f69221353d311d2c1839.pdf)

The spelling Inadome follows the catalog's other lenses by this inventor. The patent record transliterates the name as Inatome.

## Transcription Check

All 29 radii with their signs, 25 fixed spacings, 15 index and Abbe-number pairs, the five focal lengths and 20 variable spacings of Table 1, and the movements and magnifications of Table 2 agree with the page image. No value was corrected and no misprint affects the prescription. The text names the d line at 587.6 nm.

Small differences within the patent do not touch the model. Figure 5 labels the ends f/3.6 and f/4.6 where Table 1 prints 3.57 and 4.60, and it shortens 130.95 mm to 130.9. Figure 6 prints the magnification at 105 mm as "−.0.81", where Table 2 and Figure 7 give −0.081.

## First-Order Check

| Setting (mm)                              |   35.7 |   50.0 |   70.0 |   105.0 |  130.95 |
| ----------------------------------------- | -----: | -----: | -----: | ------: | ------: |
| Calculated focal length (mm)              | 35.701 | 50.003 | 70.003 | 105.003 | 130.958 |
| Patent f-number                           |   3.57 |    3.8 |    4.0 |     4.3 |    4.60 |
| Printed back focus (mm)                   | 53.150 | 60.146 | 66.521 |  72.699 |  75.009 |
| Calculated paraxial back focus (mm)       | 53.154 | 60.150 | 66.525 |  72.704 |  75.015 |
| First vertex to film (mm)                 | 147.49 | 154.49 | 160.87 |  167.04 |  169.35 |
| Half-angle at 21.6 mm image height        |  32.3° |  22.9° |  16.6° |   11.2° |    9.0° |
| Printed magnification, near               | 0.0275 | 0.0386 | 0.0540 |  0.0810 |  0.1010 |
| Calculated magnification, near            | 0.0271 | 0.0384 | 0.0539 |  0.0809 |  0.1010 |
| Calculated subject-to-image distance (mm) | 1533.7 | 1524.8 | 1527.1 |  1534.2 |  1536.4 |

The printed back focus is used as the image plane. It lies 0.004 to 0.006 mm short of paraxial focus. The calculated focal length of G4 is 75.905 mm against the printed F_R of 75.9018 mm, and its magnification at infinity repeats all five printed values of β_R to four decimals.

At all 21 zoom positions the axial beam reaches the stated f-number and the chief ray reaches the 21.6 mm image height. The surfaces show no overlap or edge-thickness error. Wide open, the beam to the corner fills 34, 63, 64, 64 and 69 % of the iris at the five printed settings.

## Values Not Printed in the Patent

- **Iris.** No diaphragm is drawn in Figure 4A or in Nikon's section. It is placed 1.0 mm ahead of r16 and moves with G3. The astigmatism curves of Figures 5 and 7 are reproduced best from that position at all five settings. D15 is stored as the printed value less 1.0 mm. The opening is calculated from the f-number, with a radius of 9.34 mm at the wide end, 9.39 mm at 70 mm and 8.85 mm at the tele end.
- **F-numbers.** Table 1 prints 3.57 and 4.60 for the ends. The values at 50, 70 and 105 mm are from Figure 5, and those between are interpolated.
- **Zoom positions.** Five of the 21 positions are printed. At the other 16, D21 and the back focus follow smooth curves through the printed values and D15 is solved for focus. G1, G3 and G4 always move toward the subject and G2 toward the image, as in Figure 4B.
- **Focus positions.** The near state is printed at the five printed zoom settings. It is interpolated at the other 16. Five positions between infinity and the near state are calculated at every setting: the G1 travel is solved, and the joint shift of G1 to G3 grows in proportion to it. The image stays within 0.02 mm of the fixed plane at and between all positions.
- **Near distance.** The text says about 1.5 m from subject to image plane. The printed spacings focus at 1.525 to 1.536 m, and `focus.closeFocusM` carries those distances. A subject at exactly 1.5 m would be out of focus by 0.03 mm at the wide end and 0.38 mm at the tele end. The printed distance is therefore not certified as a finite conjugate.
- **Clear radii.** All are measured on the section in Nikon's manual, less half the drawn line width. Figure 4A of the patent agrees within about 0.7 mm; the largest differences are at r22, r23, r28 and r29.
- **Flat lands.** Nikon draws r7, r12 and r25 ending in flat rings, at outer radii of 13.4, 11.8 and 11.2 mm. The r7 curve is drawn to 10.4 mm and is held to 10.2 mm for clearance.
- **Rim clearance.** The r7 land stands 0.14 mm from the edge of L5, across a 4.5 mm axial space. Nikon draws the two parts touching. `checks.gapSagFrac` is 0.97 for that reason.
- **Image circle.** The 43.2 mm diameter is twice the 21.6 mm image height printed on Figures 5 to 7.

## Product Identification

The link to the AI-S lens is strong. With one scale and one offset, 25 vertices of Example 1 at 35.7 mm lie on Nikon's section with an RMS difference of 0.10 mm and a largest difference of 0.25 mm. The best fit of Examples 2, 3 and 4 at any setting is 3.4 mm or more. The surface contours of Example 1 agree with the drawing within 0.12 mm RMS. No other example has 15 elements in 14 groups.

The manual also agrees with the patent on f/3.8 at 50 mm, f/4 at 70 mm and a normal closest distance of 1.5 m. Its picture angle of 62° to 18° compares with a calculated 64.6° to 18.0° at 21.6 mm image height.

The autofocus 35-135mm f/3.5-4.5 of 1986 is listed with 15 elements in 12 groups and is not described by this page. [Autofocus version](https://allphotolenses.com/lenses/item/c_1171.html)

The patent names its inventor only. Nikon's lens history credits Tomowaki Takahashi with developing 35-135mm and 35-200mm lenses and does not say which version, so the page names no designer for the lens. [Nikon, Tale 71](https://imaging.nikon.com/imaging/information/story/0071/index.html)

## Corrections, 2026-12-24

- The near-focus states of Table 2 were missing and the lens was modeled at infinity only. They are entered for all five printed settings.
- The 201 zoom positions were reduced to 21: the five printed ones and 16 calculated ones.
- Estimated clear radii were replaced by radii measured on Nikon's section, with the three flat lands it shows.
- The name now follows the catalog's form, and the marketed values, blade count and closest focus are recorded. The aperture scale starts at the marked f/3.5.
- The elements had no glass types. They now carry catalog names within 0.0001 in index and 0.15 in Abbe number. Two near types lie outside those limits and are not used: S-TIL6 for L14 (Abbe number 0.26 low) and S-LAH66 for L3 (index 0.00029 low). L4 and L5 have no catalog row.

| Elements | Catalog equivalent | Δnd (×10⁻⁶) |   Δνd |
| -------- | ------------------ | ----------: | ----: |
| L1, L8   | S-TIH6             |          +1 | +0.03 |
| L2       | S-BSM16            |          +1 | −0.11 |
| L6       | J-SFH2             |           0 | +0.08 |
| L7       | TAF4               |         +27 | −0.01 |
| L9, L10  | KF3                |          −3 |  0.00 |
| L11, L13 | J-LAFH3            |           0 | +0.09 |
| L12      | E-BAF8             |           0 | −0.06 |
| L14      | PBL6Y              |          −3 | −0.15 |
| L15      | FK3                |           0 | −0.03 |

Differences are catalog minus patent. No radius, spacing, index or Abbe number changed.

2026-12-24 final review:

- The f-number list starts at the printed f/3.57 in place of the marked f/3.5.

## Remaining Questions

- The year of introduction is not settled. One database gives 1984 and another history points to 1985. No dated Nikon document was found. [Lens record](https://allphotolenses.com/lenses/item/c_1570.html) · [Van Dijk's zoom history](https://nicovandijk.net/standardzoom.htm)
- The blade count of seven rests on two secondary listings, which may share a source. No Nikon document states it, and the shape of the blades is not described. [Lens record](https://allphotolenses.com/lenses/item/c_1570.html) · [CineLensWiki](https://www.cinelenswiki.com/lens:nikonnikkorai-s35-135mmf_3.5-4.5)
- The true iris position is not published.
- The group movements of the 0.4 m macro setting at 135 mm are not published.
- The glasses of L3, L4 and L5 are unidentified. The patent plots no chromatic aberration to test the others.

# SIGMA 50-200mm f/4-5.6 DC OS HSM — Audit Log

## Source

JP 5562552 B2, インナーフォーカスタイプの防振レンズ, by Yukihiro Yamamoto (山本 幸広) and Shizuka Yoshino (吉野 静香) for Sigma Corporation (株式会社シグマ). Application JP 2008-332703 was filed on December 26, 2008 and published as JP 2010-152247 A on July 8, 2010. The patent was registered on June 20, 2014 and the grant gazette issued on July 30, 2014. Example 1 (実施例1) is described in ¶0026–0037, tabulated in Table 1 on p. 7 and drawn in Fig. 1. Figs. 2–6 are its aberration plots. The values are used at the printed size, in millimetres. [Grant](https://patents.google.com/patent/JP5562552B2/en) · [Application](https://patents.google.com/patent/JP2010152247A/en)

## Transcription Check

- All 25 surface rows of Table 1 agree with the page image of the grant: radii, thicknesses, indices and Abbe numbers, with the iris at surface 11.
- The infinity gaps d2, d5, d10 and d18 and the near gaps d2 and d5 agree at 51.59, 99.94 and 194.18 mm.
- Surface 16 (L9) has no index or Abbe number in the application. The grant prints 1.4875 and 70.4412, underlined as an amendment. These are the printed values of the publication cited here, so no erratum is recorded.
- The glass columns are d-line values. ¶0035 gives the wavelength as "587.56 mm", a slip for nm. The list of symbols in ¶0083 has 587.6 nm.
- ¶0034 says a 3.00 mm shift of G2 corrects 0.62° at the wide end and 0.39° at the long end. The formula in ¶0033 gives those angles for 0.30 mm, the shift used in Figs. 5 and 6. This does not affect the model.

## First-Order Check

| Quantity                       | Patent wide / middle / tele | Model wide / middle / tele  |
| ------------------------------ | --------------------------- | --------------------------- |
| Focal length, mm               | 51.59 / 99.94 / 194.18      | 51.589 / 99.951 / 194.196   |
| f-number                       | 4.12 / 4.89 / 5.72          | 4.12 / 4.89 / 5.72          |
| Full angle at 14.5 mm          | 32.16° / 16.23° / 8.35°     | 32.1° / 16.2° / 8.3°        |
| Back focus, mm                 | not printed                 | 39.552 / 51.454 / 63.222    |
| First surface to image, mm     | not printed                 | 142.002 / 155.339 / 165.314 |
| Condition (1), size of f2/fW   | 0.42                        | 0.419                       |
| Condition (2), f1/R2           | −0.81                       | −0.805                      |
| Condition (3), size of f1/f2   | 3.71                        | 3.707                       |
| Stabilization ratio, wide/tele | 1.87 / 4.44                 | 1.87 / 4.44                 |

Calculated distortion at the 14.5 mm image height is −2.2%, +2.0% and +2.4%, in line with Figs. 2–4. Calculated d-, g- and C-line spherical aberration follows the plotted curves within about 0.01 mm at all three positions. The agreement of the focal lengths, conditions and stabilization ratios supports the glass printed for L9.

The axial beam reaches the stated f-number at all 20 zoom positions. The chief ray reaches the 14.5 mm image height at every position. There are no overlaps or edge-thickness errors.

## Values Not Printed in the Patent

- **Image plane.** The table prints the symbol FB without a value. The model uses the paraxial focus at each zoom position.
- **Zoom positions.** Three of the 20 are printed. In the other 17, the position of G2 and the G3–G4 gap follow smooth curves through the printed values, and the positions of G1 and G3 are solved for the stated focal length and a fixed image plane. Between rows the image stays within 0.018 mm of the plane at infinity and 0.020 mm over the focus range. Their f-numbers follow from one nearly constant iris.
- **Focus rows.** The nearest row is printed at the three printed zoom positions. The rows between infinity and the near state are calculated, as are all the focus rows at the 17 calculated zoom positions, which use the same 9.08 mm of travel.
- **Near distances.** The printed near rows carry no subject distance of their own. They focus at 0.977, 0.990 and 1.000 m from the image plane, 835 mm ahead of the first surface in each case. ¶0035 refers them to 1100 mm at the long end. No reading of that distance fits the printed rows, so it is not recorded as their source distance.
- **Iris radius.** The f-numbers give 9.145, 9.152 and 9.136 mm at the printed positions.
- **Clear radii.** All are read from Fig. 1, scaled on the length from surface 1 to surface 25, with a reading uncertainty of about 0.09 mm.

  | Surfaces | Read from Fig. 1, mm          | Clear radius, mm | Flat to, mm |
  | -------- | ----------------------------- | ---------------: | ----------: |
  | S1, S2   | 22.4                          |             22.4 |           — |
  | S3–S5    | 19.8                          |             19.8 |           — |
  | S6, S7   | 10.9                          |             10.9 |           — |
  | S8       | curve ends near 8.9, rim 10.9 |             8.75 |        10.9 |
  | S9       | curve ends near 8.9, rim 9.8  |             8.75 |        9.75 |
  | S10      | 9.8                           |             9.75 |           — |
  | S12–S15  | 10.7                          |             10.7 |           — |
  | S16–S18  | 10.4                          |            10.35 |           — |
  | S19, S20 | 9.2                           |             9.15 |           — |
  | S21      | 8.7                           |              8.7 |           — |
  | S22, S23 | curves end near 8.0, rim 8.7  |             7.88 |         8.7 |
  | S24, S25 | 8.7                           |              8.7 |           — |

  Fig. 1 draws the facing curves of S8/S9 and S22/S23 until they touch. The clear radii stop just before contact, and the allowance for the two curves is 97% of the axial gap instead of the usual 90%. The f/5.72 axial beam at the long end needs 8.59 mm at S8, which a 90% allowance would cut.

- **Image circle.** 29 mm is twice the 14.5 mm image height printed on Figs. 2–4.
- **Dispersion.** HOYA catalog equivalents supply the curves. All eight glasses match the printed index within 0.00004 and the printed Abbe number within 0.001. The C- and g-line curves in Figs. 2–4 support the set.

## Product Identification

The link is probable. Example 1 is the closest published design, and no example is Sigma's section exactly. The comparison uses the section in Sigma's October 2010 catalogue, p. 8, whose vertices can be read to about 0.02 mm. The figures below are after fitting the drawing's scale, which comes out at 30% of actual size for Example 1. [Catalogue](https://allphotolenses.com/public/files/pdfs/0b84667c48297ed9054005190a6be9ac.pdf) · [Section on Sigma's site](https://www.sigma-global.com/lenses/50_200_4_56_specification_01.jpg)

| Example | Vertex RMS / worst, mm | Construction | Low-dispersion elements | Iris radius, mm |
| ------- | ---------------------- | ------------ | ----------------------- | --------------- |
| 1       | 0.34 / 1.34            | 14 / 10      | L3                      | 9.14–9.15       |
| 2       | 0.22 / 0.47            | 14 / 10      | none                    | 9.20–9.22       |
| 3       | 0.61 / 1.43            | 14 / 10      | L3                      | 8.87–8.90       |
| 4       | not compared           | 13 / 9       | two                     | —               |
| 5       | 0.99 / 2.93            | 14 / 10      | two                     | —               |

Sigma draws 14 elements in 10 groups, marks L3 as SLD, and shows an iris opening of 9.14 mm radius. Example 1 agrees on all three and is the closest in curvature. Example 2 fits the vertex positions slightly better, but it has no low-dispersion glass and its surface 10 curves the opposite way.

Sigma's section and Example 1 differ most at L10, drawn 1.0 mm thick against 2.52 mm. The G3–G4 gap is correspondingly larger in the drawing, 11.7 mm against 10.18 mm, so G4 stands in the same place. With the drawing taken at exactly 30%, Examples 1 and 2 are level at 0.34 and 0.36 mm RMS, and Example 1 falls to 0.20 mm without the rear face of L10. Fig. 1 of the patent also draws the thick L10, so its thickness is not a misprint. The section also gives about −104 mm at S13, +124 mm at S15 and +112 mm at S22, against −194.1, +335.3 and +142.9 mm.

Sigma's specifications supply the mounts, 14/10 construction, 1.1 m minimum focus, 1:4.5 magnification, 55 mm filter, eight blades and f/22. [English page](https://www.sigma-global.com/en/lenses/50_200_4_56/) · [Japanese page](https://www.sigma-global.com/jp/lenses/50_200_4_56) · [Announcement, March 3, 2009](https://www.photographyblog.com/news/sigma_50-200mm_f4-5.6_dc_os_hsm) · [Canon version on sale May 30, 2009](https://dc.watch.impress.co.jp/cda/lens/2009/05/15/10829.html) · [Nikon, Sony and Pentax versions on sale by July 14, 2009, Sigma version due July 31](https://dc.watch.impress.co.jp/docs/news/302129.html)

## Corrections, 2026-12-24

- The radii, spacings and glass values were already exact and did not change.
- The clear radii had been estimated from Sigma's drawing and the surface geometry. They now follow Fig. 1, with flats at S8, S9, S22 and S23.
- The printed near spacings had been left out. They are now included at all three printed zoom positions.
- The zoom range had 201 positions, 198 of them calculated. It now has 20, with the three printed rows kept exactly.
- The image circle is 29 mm, from the 14.5 mm image height on the patent's plots.
- The name, element forms, roles, focal lengths, cemented pairs, group labels, authors, mounts, diaphragm blades and smallest aperture were completed from the patent and Sigma's specifications.

2026-12-24 final review:

- The height that the f/5.72 axial beam needs at S8 is 8.59 mm, not 8.53 mm. The clear radius of 8.75 mm is unchanged.
- Sale dates for the Nikon, Sony, Pentax and Sigma mounts were added, along with a 2009 review and the 2010 specification table on the stabilizer question.
- The calculated color curves were compared with Figs. 2–4 at all three zoom positions.
- The f-number list starts at the printed f/4.12 in place of the marketed f/4. The file no longer names one origin for every clear radius, because those of S8/S9 and S22/S23 stop just short of contact.

## Remaining Questions

- The production prescription is not published. Its L10 thickness and several radii differ from Example 1.
- The near spacings of Example 1 focus at 1.000 m at the long end, while Examples 2–5 focus at 1.100 m as ¶0035 states. With exactly 1 mm less travel, Example 1 would focus at 1.099 m. The near values of d2 and d5 are consistent with each other at every zoom position, so the printed values are kept.
- Sources disagree about the stabilizer. Sigma's 2009 announcement and a [July 2009 review](https://dc.watch.impress.co.jp/docs/review/lens_review/301356.html) describe it for the Sony and Pentax versions, and the October 2010 catalogue (p. 26) does not mark either as lacking it. Sigma's Japanese product page excludes Sony, and the English page excludes both.
- Sigma does not say whether the diaphragm opening is rounded.
- The count of one SLD element comes from Sigma's drawing. The specifications mention SLD glass without a number.

# CARL ZEISS MASTER PRIME 50mm T1.3 — Audit Log

## Source

- US 2007/0236805 A1, _Objective Lens_, Example 1. Published 11 October 2007; filed 6 March 2007 as application 11/714,524;
  priorities DE 10 2004 043 611.8 and DE 20 2004 020 515.7 (7 September 2004) and DE 10 2005 025 204.4 (25 May 2005).
- Inventors on the front page: Juergen Klein, Juergen Noffke, Dietmar Gaengler. The German publication spells them Jürgen
  Klein, Jürgen Noffke and Dietmar Gängler, the form used here.
- The front page names no assignee. The inventors' assignment to Carl Zeiss AG is dated 5 to 18 June 2007 and was
  recorded on 28 June 2007 (reel/frame 019491/0593), for the same application and before publication:
  https://patents.google.com/patent/US20070236805A1/en
- The table is printed four times: Fig. 1B, ¶0032, claim 4 and claim 5. Magnification and focal length for focusing are in
  ¶0057 and claim 5.

## Transcription Check

All 24 surface rows (S2 to S25) and the four asphere constants, 100 values in all, were compared with the page images. One
differs on purpose: nd after S8, printed 1.52875 and corrected to 1.52857 (see below). The zero-thickness reference plane S1
and the image plane S26 are not surfaces and are left out. S17 is the iris: the patent's "Aperture Stop Area: 17" is its
surface number. ¶0033 states the helium d line (587.56 nm) for nd and νd. The patent prints neither an equation nor a conic
constant for S15, only "series constants" in the notation of Code V (¶0032). They are read as even powers added to a sphere
(K = 0), which `source.omissions` records. The reading holds: the f/1.2 edge ray crosses the axis 0.013 mm from the paraxial
focus, against −2.5 mm without the four terms.

## First-Order Check

| Quantity                                                   | Patent                      | Model                                    |
| ---------------------------------------------------------- | --------------------------- | ---------------------------------------- |
| Focal length                                               | 49.99 / 49.989 mm           | 49.989 mm                                |
| Paraxial back focus                                        | 36.004 mm (last gap)        | 36.003 mm                                |
| First surface to image                                     | 200.045 mm (sum)            | 200.045 mm                               |
| Focal length at β = 0.027 / 0.059 / 0.142                  | 49.615 / 49.147 / 47.834 mm | 49.615 / 49.147 / 47.834 mm (solved for) |
| Deviation from the patent's condition at the same settings | 0.503 / 0.978 / 1.753 %     | 0.50 / 1.00 / 1.75 %                     |
| f-number                                                   | not printed                 | f/1.200                                  |

The image plane is the printed 36.004 mm last gap. It agrees with the paraxial focus to 0.001 mm.

**Index after S8 (corrected).** All copies of the table print 1.52875; the file carries 1.52857.

| nd after S8          | Focal length               | Paraxial back focus |
| -------------------- | -------------------------- | ------------------- |
| 1.52875 (printed)    | 49.9926 mm                 | 35.982 mm           |
| 1.52857 (applied)    | 49.9886 mm                 | 36.003 mm           |
| stated by the patent | 49.989 mm (¶0057, claim 5) | 36.004 mm (table)   |

The two values differ by a swap of the last two digits. S22 prints 1.52857 with the same Abbe number, 76.97. The glass data point
the same way: all other printed indices equal the catalog curves at 587.0 nm to 0.000005 (see Glass labels), where PK51A has
1.528574. The applied value fits that; the printed one is 0.000176 too high. This supports the correction, but it is not evidence
of the kind the errata rule asks for. US 7,446,944 B2 and DE 10 2005 025 204 A1 repeat 1.52875. The entry in
`source.errata` is `corrected`.

## Values Not Printed in the Patent

**Focus rows (calculated).** The patent names the moving groups (S12 to S14 and S15 to S25) and prints three pairs of
magnification and focal length, but no spacings. With the total length fixed, each pair fixes the two travels.

| Slider | Magnification | Object to image | D11    | D14   | Last gap | Basis                       |
| ------ | ------------- | --------------- | ------ | ----- | -------- | --------------------------- |
| 0      | 0             | infinity        | 10.361 | 1.000 | 36.004   | printed                     |
| 0.1299 | 0.0135        | 3851 mm         | 9.558  | 1.086 | 36.721   | between printed pairs       |
| 0.2502 | 0.0270        | 1998 mm         | 8.755  | 1.165 | 37.445   | printed pair 0.027 / 49.615 |
| 0.3818 | 0.0430        | 1309 mm         | 7.805  | 1.248 | 38.312   | between printed pairs       |
| 0.5029 | 0.0590        | 994 mm          | 6.856  | 1.320 | 39.189   | printed pair 0.059 / 49.147 |
| 0.6831 | 0.0855        | 732 mm          | 5.293  | 1.416 | 40.656   | between printed pairs       |
| 0.8475 | 0.1130        | 590 mm          | 3.681  | 1.485 | 42.199   | between printed pairs       |
| 1      | 0.1420        | 499.9 mm        | 1.998  | 1.527 | 43.840   | printed pair 0.142 / 47.834 |

- The three gaps add up to 47.365 mm in every row, and no gap reverses.
- Every row focuses on the image plane within 0.001 mm at its own distance. Between rows the worst image shift is 0.0194 mm.
  With fewer rows it exceeds 0.02 mm: 0.023 mm between infinity and the first printed pair alone.
- The focal lengths of the four rows between printed pairs lie on a cubic through the four printed settings.
- Rounding of the printed magnification and focal length leaves about ±0.025 mm in each gap.
- No row is marked as published and none carries a certified object distance.

**f-number and iris.** f/1.2 is Zeiss's geometric value for the Master Prime series (Blahnik 2014, p. 24: "Ko=1.2"). The iris
radius that gives it is 17.73 mm. Fig. 1A draws 16.7 mm, which matches its beam of about f/1.29. The iris position is the
patent's S17; it moves with group IV, one of the two options of ¶0026.

**Clear radii.** Measured on Fig. 1A (sheet 1). The figure's vertices fit the table with an rms error of 0.42 mm and a worst
error of 1.31 mm, at the image plane; its vertical scale is known to about 1.5 %.

| Surface | Clear radius | Outer land | Basis                                                     |
| ------- | ------------ | ---------- | --------------------------------------------------------- |
| 2       | 34.7         |            | element edge                                              |
| 3       | 30.6         | 34.7       | end of the drawn curve / element edge                     |
| 4       | 29.5         | 32.7       | end of the drawn curve / element edge                     |
| 5       | 32.7         |            | element edge                                              |
| 6       | 30.8         | 36.0       | end of the drawn curve / element edge                     |
| 7       | 36.0         |            | element edge                                              |
| 8, 9    | 38.6         |            | element edge                                              |
| 10, 11  | 36.9         |            | element edge                                              |
| 12      | 30.3         |            | element edge                                              |
| 13      | 28.1         |            | edge of L7, the smaller member of the pair                |
| 14      | 23.2         | 28.1       | drawn curve ends at 21.6; opened to the f/1.2 beam (23.1) |
| 15      | 22.5         |            | element edge                                              |
| 16      | 18.9         | 22.5       | drawn curve ends at 17.5; opened to the f/1.2 beam (18.8) |
| 18      | 17.3         | 18.2       | drawn curve ends at 15.7; opened to the f/1.2 beam (17.2) |
| 19      | 18.2         |            | element edge                                              |
| 20, 21  | 19.5         |            | element edge                                              |
| 22, 23  | 19.8         |            | element edge                                              |
| 24, 25  | 19.6         |            | element edge                                              |

The drawn curves of S14, S16 and S18 end exactly on the drawn f/1.29 marginal ray, so they show that beam and not a mechanical
limit. The three opened values stay inside the drawn element edges. Because they are not figure readings, `source.sdSource` is
left out. The figure ends S19 and S20 on the same ray, with short flats outside it. Those flats lie within 0.25 mm of the
curves, so the model carries both curves to the element edge. At the cemented joint the figure steps from the edge of L6
(30.3 mm) to that of L7 (28.1 mm); the model has one height for the joint and draws a bevel on L6 there.

Results at infinity: f/1.200 on axis; no edge-thickness, overlap or rim error; the 15.57 mm image corner (17.565°) is reached
with a clear chief ray; 46.5 % of the full beam at that angle passes, by geometry alone. At 0.5 m the rear of L11 (S23) limits
the axial beam to about f/1.35. No rim was enlarged for it.

**Glass labels.** The patent names no glass; the labels are identifications from the printed numbers. The printed indices are not
the d-line values the patent claims (¶0033) but the catalog curves evaluated at 587.0 nm, to 0.000005, and the printed Abbe numbers
agree with the catalogs to 0.01. All nine different pairs, the corrected L4 included, meet both limits:

| Elements | Label                                      | Printed nd / νd                | Catalog curve at 587.0 nm | Catalog nd / νd at the d line |
| -------- | ------------------------------------------ | ------------------------------ | ------------------------- | ----------------------------- |
| L1       | N-FK5 (Schott)                             | 1.48751 / 70.40                | 1.487510                  | 1.48749 / 70.41               |
| L2       | SF4 (Schott)                               | 1.75528 / 27.58                | 1.755279                  | 1.75520 / 27.58               |
| L3, L7   | KZFSN5 (Schott)                            | 1.65416 / 39.63                | 1.654164                  | 1.65412 / 39.63               |
| L4, L11  | PK51A (Schott)                             | 1.52857 / 76.97 (L4 corrected) | 1.528574                  | 1.52855 / 76.98               |
| L5, L12  | S-FPL51 (OHARA)                            | 1.49702 / 81.54                | 1.497017                  | 1.49700 / 81.55               |
| L6       | S-LAM52 (OHARA)                            | 1.72005 / 43.69                | 1.720047                  | 1.72000 / 43.69               |
| L8       | N-SF1 (Schott), traced with J-SF1 (HIKARI) | 1.71743 / 29.62                | 1.717429                  | 1.71736 / 29.62               |
| L9       | SF5 (Schott)                               | 1.67276 / 32.21                | 1.672757                  | 1.67270 / 32.21               |
| L10      | S-LAL61 (OHARA)                            | 1.74104 / 52.64                | 1.741040                  | 1.74100 / 52.64               |

- L8: the row gives Schott's N-SF1 (relative partial dispersion Pg,F 0.6037). The site has no separate N-SF1 curve and would
  substitute the older SF1 (29.51, 0.598). HIKARI's J-SF1 (29.57, 0.604) is the closest curve it has. The true curve would move
  the g-line focus by 0.002 mm.
- L3 and L7: OHARA's S-NBH5 has nearly the same index at 587.0 nm, but its Abbe number is 39.68.
- L4, L5, L11 and L12 are marked as inferred anomalous-dispersion glasses. Their `dPgF` values, 0.0258 for PK51A and 0.0308 for
  S-FPL51, are the catalog curves' departures from the Schott normal line.

## Product Identification

Strong, by data. The lens is the ARRI/ZEISS Master Prime 50/T1.3.

- Entrance pupil: 136.2 mm ahead of the image in the model, 136.1 mm in ARRI's technical data. For Examples 2 and 4 the values
  are 107.4 and 57.3 mm, against ARRI's 107.3 mm (65 mm lens) and 57.2 mm (100 mm lens).
- ARRI's April 2011 brochure prints 188.2, 159.4 and 109.3 mm for the same three lenses. Each is 52 mm more than the later data
  page, which is the flange distance of the PL mount, so the brochure appears to use another reference plane.
- Image diameters at ARRI's diagonal angles 30.81°, 33.88° and 35.13°: 27.21, 30.00 and 31.14 mm, against 27.20, 30.00 and
  31.14 mm.
- Closest state: magnification 0.142 at 0.50 m, against ARRI's 1:7.0 at 0.50 m. The 50 mm curve in Zeiss's Fig. 28 ends at about
  the same magnification and shows a loss of about 0.31 stop there; the model gives 0.35.
- ARRI's awards page credits Jürgen Noffke, an inventor here, with the optical design of the Master Primes.
- Zeiss's page calls the focusing system "patented Dual Floating Elements technology" and does not use the word Planar.
- No Zeiss or ARRI section of the 50 mm was found, and no maker source gives its element count. The 12/11 count is the patent's.

Not in agreement: Zeiss's paper (p. 23) describes the front moving group of the Master Primes as negative. Group III is negative
in Example 4 (−189 mm) and positive in Example 1 (+93 mm). Fig. 30 of the paper plots a pupil magnification of about 2.3 for the
50 mm lens; Example 1 gives 2.12.

## Corrections, 2026-12-24

Changes from the first version of this file. All its optical values were the printed ones.

- **Name and key.** "ARRI/ZEISS Planar …" became "CARL ZEISS MASTER PRIME 50mm T1.3"; no Zeiss or ARRI page uses the word Planar.
- **Source fields.** Publication number written as US 2007/0236805 A1; the inventors' names carry their umlauts; the evidence for
  the assignee was added.
- **Index after S8.** 1.52875 became 1.52857. Maintainer ruling, 2026-12-24: apply 1.52857. Only the printed focal length and back
  focus speak for it inside the source; the ruling covers this lens only.
- **Image plane.** Kept at the printed 36.004 mm, which now agrees with the paraxial focus.
- **Clear radii.** Estimated radii, mostly equal on both faces of an element, were replaced by readings of Fig. 1A, with the flat lands
  the figure draws. The largest changes are S3 (35.5 to 30.6 mm), S6 (37 to 30.8 mm), S14 (28.5 to 23.2 mm) and S16 (23 to
  18.9 mm).
- **Focus.** The file held only the infinity state; seven calculated near rows were added.
- **Glass.** Unidentified glasses received catalog labels as listed above.
- **Annotations.** Group brackets I to IV, the cemented pair C1, element focal lengths, roles and the marked minimum focus of
  0.5 m were added.

2026-12-24 rim, glass and data review:

- **Rims.** All rims and flats were measured again on Fig. 1A and agree within the reading error. No rim changed.
- **Glass.** L3 and L7 went from S-NBH5 (OHARA) to KZFSN5 (Schott), an exact match. L8 is now named N-SF1 (Schott) instead of
  "N-SF1 class"; its dispersion curve did not change.
- **Data.** The unstated aspheric equation was recorded in `source.omissions`, and `dPgF` was added for L4, L5, L11 and L12.
- **Text.** The iris drawn in Fig. 1A measures 16.7 mm, not 16.1 mm. The corner light is a share of the full beam at that field
  angle, not of the axial beam.

## Remaining Questions

- Was the production lens built to Example 1 exactly? A Zeiss section of the 50 mm would show it.
- Iris leaves: ARRI's brochure says "at least nine" (p. 7). No exact number was found, so none is given.
- Release date: a rental catalog says 2005; no maker source with a date was found.
- Front filter thread: ARRI's data page lists none.

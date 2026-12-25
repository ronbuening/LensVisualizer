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

All 24 surface rows (S2 to S25) and the four asphere constants, 100 values in all, agree with the page images. The
zero-thickness reference plane S1 and the image plane S26 are not surfaces and are left out. S17 is the iris: the patent's
"Aperture Stop Area: 17" is its surface number. ¶0033 states the helium d line (587.56 nm) for nd and νd. No conic constant is
printed for S15, so K = 0.

## First-Order Check

| Quantity | Patent | Model |
| --- | --- | --- |
| Focal length | 49.99 / 49.989 mm | 49.993 mm |
| Paraxial back focus | 36.004 mm (last gap) | 35.982 mm |
| First surface to image | 200.045 mm (sum) | 200.045 mm |
| Focal length at β = 0.027 / 0.059 / 0.142 | 49.615 / 49.147 / 47.834 mm | 49.615 / 49.147 / 47.834 mm (solved for) |
| Deviation from the patent's condition at the same settings | 0.503 / 0.978 / 1.753 % | 0.50 / 0.99 / 1.75 % |
| f-number | not printed | f/1.200 |

The image plane stays at the printed 36.004 mm, 0.022 mm behind the paraxial focus. That is 12.7 depths of focus (2λN²) at
f/1.2, beyond the 10 the site treats as consistent. The real-ray axial best focus lies at the same place as the paraxial one
(0.023 mm ahead of the plane), so the offset is not a deliberate best-focus setting. See the next paragraph for its likely cause.

**Index after S8 (unresolved).** All copies of the table print 1.52875. That value gives f = 49.9926 mm and a back focus of
35.982 mm, against 49.989 and 36.004 mm printed. The value 1.52857, printed at S22 with the same Abbe number (76.97), would give
49.9886 and 36.003 mm. It would also sit 0.00002 above the catalog index of PK51A, in line with the other printed indices, which
are 0.00002 to 0.00008 above their catalog values; 1.52875 is 0.0002 above. The site's rule for a correction asks for two
independent kinds of evidence inside the source or its family. Here only the stated focal length and back focus qualify, and
US 7,446,944 B2 and DE 10 2005 025 204 A1 repeat 1.52875. The printed value therefore stays, with an `unresolved` entry in
`source.errata`.

## Values Not Printed in the Patent

**Focus rows (calculated).** The patent names the moving groups (S12 to S14 and S15 to S25) and prints three pairs of
magnification and focal length, but no spacings. With the total length fixed, each pair fixes the two travels.

| Slider | Magnification | Object to image | D11 | D14 | Last gap | Basis |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | infinity | 10.361 | 1.000 | 36.004 | printed |
| 0.1299 | 0.0135 | 3848 mm | 9.555 | 1.085 | 36.725 | between printed pairs |
| 0.2501 | 0.0270 | 1999 mm | 8.751 | 1.162 | 37.452 | printed pair 0.027 / 49.615 |
| 0.3818 | 0.0430 | 1309 mm | 7.800 | 1.245 | 38.320 | between printed pairs |
| 0.5029 | 0.0590 | 994 mm | 6.852 | 1.318 | 39.195 | printed pair 0.059 / 49.147 |
| 0.6830 | 0.0855 | 732 mm | 5.290 | 1.415 | 40.660 | between printed pairs |
| 0.8474 | 0.1130 | 590 mm | 3.679 | 1.486 | 42.200 | between printed pairs |
| 1 | 0.1420 | 499.9 mm | 1.994 | 1.526 | 43.845 | printed pair 0.142 / 47.834 |

- The three gaps add up to 47.365 mm in every row, and no gap reverses.
- Every near row carries the infinity row's 0.022 mm offset. The worst image shift relative to it is 0.0195 mm, anywhere between
  two rows. With fewer rows it exceeds 0.02 mm (0.023, 0.029 and 0.169 mm in the three intervals between the printed pairs).
- The focal lengths of the four rows between printed pairs lie on a cubic through the four printed settings.
- Because of the offset, the distance shown beside the focus slider is slightly shorter than the table's: 3.73, 1.97, 0.988 and
  0.499 m at magnifications 0.0135, 0.027, 0.059 and 0.142.
- Rounding of the printed magnification and focal length leaves about ±0.025 mm in each gap.
- No row is marked as published and none carries a certified object distance.

**f-number and iris.** f/1.2 is Zeiss's geometric value for the Master Prime series (Blahnik 2014, p. 24: "Ko=1.2"). The iris
radius that gives it is 17.73 mm. Fig. 1A draws 16.1 mm, which matches its beam of about f/1.29. The iris position is the
patent's S17; it moves with group IV, one of the two options of ¶0026.

**Clear radii.** Measured on Fig. 1A (sheet 1). The figure's vertices fit the table with an rms error of 0.42 mm and a worst
error of 1.31 mm, at the image plane; its vertical scale is known to about 1.5 %.

| Surface | Clear radius | Outer land | Basis |
| --- | --- | --- | --- |
| 2 | 34.7 | | element edge |
| 3 | 30.6 | 34.7 | end of the drawn curve / element edge |
| 4 | 29.5 | 32.7 | end of the drawn curve / element edge |
| 5 | 32.7 | | element edge |
| 6 | 30.8 | 36.0 | end of the drawn curve / element edge |
| 7 | 36.0 | | element edge |
| 8, 9 | 38.6 | | element edge |
| 10, 11 | 36.9 | | element edge |
| 12 | 30.3 | | element edge |
| 13 | 28.1 | | edge of L7, the smaller member of the pair |
| 14 | 23.2 | 28.1 | drawn curve ends at 21.6; opened to the f/1.2 beam (23.1) |
| 15 | 22.5 | | element edge |
| 16 | 18.9 | 22.5 | drawn curve ends at 17.5; opened to the f/1.2 beam (18.8) |
| 18 | 17.3 | 18.2 | drawn curve ends at 15.7; opened to the f/1.2 beam (17.2) |
| 19 | 18.2 | | element edge |
| 20, 21 | 19.5 | | element edge |
| 22, 23 | 19.8 | | element edge |
| 24, 25 | 19.6 | | element edge |

The drawn curves of S14, S16 and S18 end exactly on the drawn f/1.29 marginal ray, so they show that beam and not a mechanical
limit. The three opened values stay inside the drawn element edges. Because they are not figure readings, `source.sdSource` is
left out.

Results at infinity: f/1.200 on axis; no edge-thickness, overlap or rim error; the 15.57 mm image corner (17.565°) is reached
with a clear chief ray; the geometric light at the corner is 46.5 % of the axial value. At 0.5 m the rear of L11 (S23) limits
the axial beam to about f/1.35. No rim was enlarged for it.

**Glass labels.** The patent names no glass. Catalog rows and differences (printed minus catalog):

| Elements | Label | Δnd | Δνd |
| --- | --- | --- | --- |
| L1 | N-FK5 (Schott) | +0.00002 | −0.01 |
| L2 | SF4 (Schott) | +0.00008 | 0.00 |
| L3, L7 | S-NBH5 (OHARA) | +0.00005 | −0.05 |
| L4 | PK51A class (Schott) | +0.00020 | −0.01 |
| L5, L12 | S-FPL51 (OHARA) | +0.00002 | −0.01 |
| L6 | S-LAM52 (OHARA) | +0.00005 | 0.00 |
| L8 | N-SF1 class, traced with J-SF1 (Hikari) | +0.00007 | +0.05 |
| L9 | SF5 (Schott) | +0.00006 | 0.00 |
| L10 | S-LAL61 (OHARA) | +0.00004 | 0.00 |
| L11 | PK51A (Schott) | +0.00002 | −0.01 |

- L4 is a class label because the printed index misses the only near row by 0.0002.
- L8: Schott's data sheet gives N-SF1 as 1.71736 / 29.62, with a relative partial dispersion Pg,F of 0.6037. The site has no
  separate N-SF1 row and would substitute the older SF1 (29.51, 0.598). Hikari's J-SF1 (29.57, 0.604) is the closer curve.
- L3 and L7: Schott's N-KZFS5 (39.70) is nearly as close as S-NBH5 (39.68).
- L4, L5, L11 and L12 are marked as inferred anomalous-dispersion glasses from their catalog data.

## Product Identification

Strong, by data. The lens is the ARRI/ZEISS Master Prime 50/T1.3.

- Entrance pupil: 136.2 mm ahead of the image in the model, 136.1 mm in ARRI's technical data. For Examples 2 and 4 the values
  are 107.4 and 57.3 mm, against ARRI's 107.3 mm (65 mm lens) and 57.2 mm (100 mm lens).
- ARRI's April 2011 brochure prints 188.2, 159.4 and 109.3 mm for the same three lenses. Each is 52 mm more than the later data
  page, which is the flange distance of the PL mount, so the brochure appears to use another reference plane.
- Image diameters at ARRI's diagonal angles 30.81°, 33.88° and 35.13°: 27.22, 30.01 and 31.15 mm, against 27.20, 30.00 and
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

Changes from the first version of this file. No printed optical value differed from the patent.

- **Name and key.** "ARRI/ZEISS Planar …" became "CARL ZEISS MASTER PRIME 50mm T1.3"; no Zeiss or ARRI page uses the word Planar.
- **Source fields.** Publication number written as US 2007/0236805 A1; the inventors' names carry their umlauts; the evidence for
  the assignee was added.
- **Index after S8.** Kept as printed; the contradiction with the printed focal length and back focus is now recorded.
- **Image plane.** Kept at the printed 36.004 mm.
- **Clear radii.** Estimated radii, mostly equal on both faces of an element, were replaced by readings of Fig. 1A, with the flat lands
  the figure draws. The largest changes are S3 (35.5 to 30.6 mm), S6 (37 to 30.8 mm), S14 (28.5 to 23.2 mm) and S16 (23 to
  18.9 mm).
- **Focus.** The file held only the infinity state; seven calculated near rows were added.
- **Glass.** Unidentified glasses received catalog labels as listed above.
- **Annotations.** Group brackets I to IV, the cemented pair C1, element focal lengths, roles and the marked minimum focus of
  0.5 m were added.

## Remaining Questions

- Is 1.52875 at S8 a transposition of 1.52857? A second kind of evidence, such as another publication of the application with
  the corrected value, would settle it and move the paraxial focus onto the image plane.
- Was the production lens built to Example 1 exactly? A Zeiss section of the 50 mm would show it.
- Iris leaves: ARRI's brochure says "at least nine" (p. 7). No exact number was found, so none is given.
- Release date: a rental catalog says 2005; no maker source with a date was found.
- Front filter thread: ARRI's data page lists none.

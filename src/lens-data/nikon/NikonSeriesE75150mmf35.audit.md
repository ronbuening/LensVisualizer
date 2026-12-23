# Nikon Series E 75–150mm f/3.5 — consolidated audit

## Historical audits prior to 2026-10-30

The controlling source is US 4,398,807 A, sole unnumbered embodiment, Figure 1 (PDF page 2), numerical table (page 11) and repeated claim. Independent source extraction and actual-file reconciliation established the 12-element/9-group, four-component model. No national-family values were substituted. Detailed frozen review transcripts remain in git history.

All source infinity radii, indices, fixed thicknesses and three variable-gap rows are retained. Computed EFL is 75.0235/106.1059/150.0865 mm against 75.024/106.106/150.086. The single printed Bf = 40.165 mm leaves approximately +0.0005/+0.0118/+0.0327 mm residuals. Source rounding is a possible explanation, not an established correction; the printed image gap is retained.

The patent gives source infinity fields 16.6°/11.5°/8.0° and close-plot image heights 0/15.1/21.6 mm, with magnifications −0.104/−0.147/−0.208. These close heights are not infinity field angles. Nikon's marketed field 31°40′–17° differs from the source full fields 33.2°–16.0°; exact factory field agreement is unconfirmed.

The stop is inferred 1 mm before r14, using the production section; splitting d13 preserves its total. The production section also depicts an unmodeled fixed flare stop about 20 mm behind L10. Actual factory iris, clear apertures, spectral melts and serial-specific prescription remain unconfirmed.

Only G1 moves at close focus. The compact reconstructed solution for a 1 m object-to-film distance extends it about 14.7 mm and agrees with the rounded source magnifications; the other mathematical root near 722.5 mm is physically incompatible with the package. The patent prints no finite-focus spacings. Seven solved intermediate zoom stations reduce linear-interpolation image error from about 1.46 to 0.09 mm. These controls are reconstructions, not a recovered factory cam law.

Earlier 12.59 mm S8/S9 rims clipped the tele axial annulus. The October 14 source-rim review raised both to 13.1 mm and retained a measured 3.708313 mm intrusion into their 3.8 mm gap, with 0.091687 mm physical clearance and authored gapSagFrac = 0.978. This supersedes the earlier limited f/3.645 model. The first singlet increased to 25.5 mm, G3 to 14.2 mm, L11 to 14.2 mm and the last element to 16 mm. Group/bracket and close-motion wording was synchronized.

All 12 elements resolve to coordinate-compatible catalog curves in six coordinate families: N-SK16, E-FD4, SF56A, N-BK7, LAFN7 and F1. Source nd/νd are retained; these are qualified spectral proxies, not historical supplier/melt identities or evidence of APD. Published source pairs do not establish full secondary spectrum. Explained outer-field cap misses remain lost rays, and sampled pupil fractions are not photometric throughput.

## 2026-10-30 — Original patent shape and glass review

Read the original local `patents/US4398807A.pdf`, SHA-256 `e1452d23d9c8891a7f265aabc95646a273db2bfc25fcfee2384dab40d052b97b`, directly. Figure 1 was inspected at its native 300 ppi, rotated into optical order; the page-11 table and repeated claim confirm all 12 nd/νd pairs. Explicit d-line annotations were added. All 12 existing coefficient-backed proxies and source coordinates remain unchanged; no C/F/g anchors or partial ratios are supplied by the source.

S8 retains its 13.1 mm curved cap with a flat land to 14.2 mm. S9 retains its 13.1 mm cap with a small land to 13.4 mm. These reproduce the independently visible flat ends while preserving both clear caps and the 3.8 mm source gap. Source-scale S14–S17 rims around 14.2 mm slightly exceed the unchanged intrusion allowance across S15/S16 (0.978 mm permitted in the 1 mm gap); common 14.1 mm continuous rims replace the 14.0/13.5/13.5/13.5 mm stepped estimate.

The S18 concave front has a clear flat-ended wing. The native upper/lower joins give q approximately 0.876, with about ±0.006 from one-pixel endpoint bands; drawing asymmetry is separate from this pixel band. Even a 4.60 mm inferred cut (cap 12.6537 mm, q 0.8911) blocks the modeled beam. The adopted 5.05 mm depth moves the cut outward to cap 13.17224 mm, q 0.92762, while retaining the 14.2 mm body. It is a drawing inference, so no numeric-source exemption is used. The full beam guard after every other rim change reaches 13.10311 mm at zoom 0.75, focus 0.4, field 6.7272°, leaving 0.06913 mm against the required 0.05 mm margin, with no untraced fields.

The source R/d, authored gap reserve, stop station, reconstructed focus/zoom controls and f/3.5 aperture law are unchanged. Canonical/surface, image-circle, format-corner and nominal-aperture checks pass. All nine actual SVG states are finite with zero hidden trim. Field-edge clipping and factory-motion/throughput uncertainty remain qualified.

## 2026-12-22 — Behind L10, defer

US 4,398,807 A, Sole example. The [production
section](https://imaging.nikon.com/imaging/information/story/0042/) suggests a second diaphragm behind L10.
The recorded 728–1068 px interval represents 42 mm. The x≈891 mark and tips about 303/458 suggest a 20 + 22 mm
split and roughly 9.7 mm radius. At 90% field the wide/tele lower 30 lp/mm changes .311/.317 → .473/.524 at
9.7 and .412/.421 at 10.3. Both clear the sampled axis. A dimensioned drawing or independent illumination
measurement is needed to confirm that the strokes define the clear opening.

The wide-end 9.7 mm trial at infinity changes the 21.63 mm corner pupil fraction from 0.451 to 0.323 and
relative illumination from 0.426 to 0.307. These are wide-open sensitivities. The positions come from the
existing transcription or section readings. No fresh scan measurement was available.

## 2026-12-22 — Behind L10 source check

[US 4,398,807 A](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4398807), Fig. 1 and Nikon
Tale 42, production cross section. About 9.6 mm on the production drawing. The second pair of strokes is about
20.1 mm behind S17 in the constant 42 mm rear gap. On Nikon’s 1240 px section S17–18 spans x=728–1068. At
x=891 the y=303–458 tips imply 9.57 mm. Allow ±0.4 mm plus unknown schematic error. The patent drawing shows
no matching edge in D17. The production section alone cannot establish an exact bore for the patent model.

The [production drawing](https://imaging.nikon.com/imaging/information/story/0042/img/img1.jpg) and patent
show the same long rear interval. The patent shows the working iris between R13 and R14.

## 2026-12-23 — Second stop behind L10, adopted

Add an `airAperture` 20.15 mm behind r17 with a 9.6 mm radius. Two sources that do not mention each other agree on it.

**Production section.** Nikon Tale 42 draws two pairs of strokes. On the archived
[1240 px drawing](https://imaging.nikon.com/imaging/information/story/0042/img/img1.jpg) r17 and r18 stand at
x = 728.0 and 1067.7, which scales the 42.0 mm space to 8.09 px/mm. The iris strokes end 13.58 mm from the axis
against the model's 13.61 mm at f/3.5, so strokes in this drawing mark true openings. The second pair stands at
x = 891, 20.15 mm behind r17, and ends 9.56 mm from the axis (±0.1 mm for the stroke ends).

**Patent ray fans.** [US 4,398,807 A](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4398807),
Figs. 2A–4B, plots lateral aberration in three zoom states at infinity and close range. The table lists no second
stop. The lower ends, as fractions of the iris radius, are:

| State | Y = 21.6 mm | Y = 15.1 mm |
|---|---:|---:|
| Infinity W / M / T | 0.401 / 0.431 / 0.423 | 0.578 / 0.604 / 0.613 |
| Close W / M / T | 0.408 / 0.415 / 0.446 | 0.592 / 0.650 / 0.647 |

They barely change with zoom, as expected for a limit in the fixed rear group. Traced without rims, the six infinity
ends come closest together 19.4 mm behind r17 (18.3–20.8 mm, 5–95%) at 9.61 mm. At Nikon's 20.15 mm they average
9.69 mm. The six close-range ends, traced from the finite object, cross that plane at 9.58–10.11 mm (mean 9.85 mm). Those states use
solved spacings, so they carry less weight.

The model misses the 24 ends by 0.195 of the iris radius (RMS) without the stop and by 0.038 with it. At 9.6 mm the f/3.5 axial beam still
passes in every state tested. Close tele already loses axial light at other rims, by the same amount as before. Vertices, iris, image plane and
drawing paths are unchanged.

No manufacturer chart exists for this lens. As sensitivity only, 30 lp/mm S/T at 90% field and infinity changes
.311/.326 → .485/.537 at 75 mm and .370/.317 → .541/.530 at 150 mm, and corner illumination changes .428 → .304 and
.456 → .336.

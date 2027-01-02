# Pentax-M 120mm f/2.8 reconstruction audit

## Historical audits prior to 2026-11-09

Undated package sessions, US 4,134,645 A Example 1, scale ×1.2 on every radius and axial distance. The association with
the Pentax-M 120mm f/2.8 is probable, not confirmed. Rims (22 mm front, 11.5 mm rear) were read from Fig. 1 and the stop
was inferred, first 5 mm behind S6 (moved on 2026-11-09, below). EFL 119.081454 mm at f/2.8 over ±10.2°. The printed
back focus left a −0.374685 mm paraxial offset, kept at that time. Nine stop and rim variants were tried: the three
with +5 % rims failed the default gap-sag rule, and none was adopted. The integration run passed.

[Detailed sessions before condensing](https://github.com/ronbuening/LensVisualizer/blob/66ab2cefff80d786c3c8808ef633102e2b2430ac/src/lens-data/pentax/PentaxM120mmf28.audit.md#L3-L52)

## 2026-11-09 — Deployment validation

Independent check against US 4,134,645 (page 6 table and the claim 1 copy): 10 R, 9 d, 5 n/ν and the back focus
equal the patent ×1.2 exactly. The printed table traces to f = 99.23 and back focus 35.21 at F = 100 against the
stated 100 and 35.52; F1.2.3 reproduces (77.97) but F1.2.3.4 does not (52.54 vs 52.73). A search of single-digit
and transposition changes isolates r8 = 53.39 for the printed 53.93, which reproduces f, back focus and F1.2.3.4;
Examples 2 and 3 reproduce their own stated values. The claims, GB 1584416, DE 2738365 and the Japanese original
JP S53-27421 A (J-PlatPat; its 1979 amendment changes only the claims) all print 53.93, so the evidence is one
kind and the value stays as printed under an `unresolved` erratum. Front page: Asahi Kogaku Kogyo, inventors
Sugiyama, Kubota, Adachi. Attribution: the LX manual lists the M 120mm f/2.8 as 5 elements / 5 groups, 21°, 1.2 m;
Examples 2 and 3 scale to the M 135mm and M 150mm. No maker section drawing exists.

Deployment change: `source.errata` (unresolved) and header note added; `focalLengthMm.design` → 120, the stated
design focal length at the file's scale.

Open: wording (closed by the cleanup pass below); the stop position is inferred.

## 2026-11-09 — Cleanup and wording pass

Data file: header rewritten in plain technical English with every fact kept (source pages, scale, printed versus
traced values, erratum, image plane, stop, rims, glass reading, focus). Subtitle → "US 4,134,645 A, Example 1 —
probable match to the 1977 production lens", the form of the Example 2 and 3 siblings. Specs → 5 ELEMENTS / 5
GROUPS, DESIGN f = 120 mm, DESIGN F/2.8, ALL SPHERICAL, PATENT f = 100 SCALED × 1.2 (was a reconstruction tag).
`catalog.closeFocusM.marketing` 1.2 added from the Pentax LX manual lens table; `focus.closeFocusM` 1.2 → 1e15 with
a plain description, since the patent prints the infinity state only and names no focusing group. `aperture.blades`
8 added (Cine Lens Wiki and a retail listing). Group labels Front / Rear. The erratum note now states the traced
F1.2.3.4 (52.54) beside f and back focus; status unchanged (`unresolved`).

Glass: four of the five n/ν rows equal catalog d-line rows within |Δn| ≤ 6e-5, |Δν| ≤ 0.15 and none equals an e-line
row, so the table is read as d-line and the five `indexReferenceNote` entries were removed. Relabels (exact rows,
checked with trylabel): L2 and L4 Unmatched → S-TIH6 (OHARA, 1.805181 / 25.425); L3 Unmatched → S-BAL50 (OHARA,
1.559625 / 61.173); L5 Unmatched → S-LAH53 (OHARA, 1.806098 / 40.926). L1 (1.51821 / 65.0) stays Unmatched: its exact
match, OHARA BSL22, is not in this branch's glass catalog (it is added on ronbuening/AddLens261113 with the M 135mm),
and HOYA PC2 misses by Δν 0.16. Roles written for all five elements. No `apd`: Pentax publishes no special-dispersion
element for this lens.

Analysis: metadata block completed (application, filing, priority, title); product paragraph (1977, LX manual
specifications, eight blades, K-series predecessor at five elements in four groups); attribution list including
Examples 2 and 3 as the M 135mm f/3.5 and M 150mm f/3.5; the seven conditions with Example 1's values; element
sections rewritten from the patent text; glass table; the erratum explained plainly with the r8 = 53.39 search and
why the printed value is kept; stop and rim table; first-order table. Removed: package hashes, sensitivity runs, MTF
grid and convergence counts, gate and test status, and the stale "pending" status section.

Engine numbers before and after (identical): EFL 119.0815 mm, FOPEN 2.800, half-field 10.2°, stop radius 17.1879 mm,
paraxial back focus 42.2493 mm, final gap 42.624 mm; only `closeFocusM` changed (1.2 → 1e15). Vignetting at f/2.8:
97.0 % at 5.1°, 71.1 % at 10.2°; edge 85.2 % at f/4, 97.6 % at f/5.6, 100 % from f/8.

Open: the r8 erratum (a correction would need a second evidence kind); the stop position is inferred (PhotonsToPhotos
puts it 20.6 mm behind S6 rather than 5 mm); relabel L1 to BSL22 once that catalog row reaches this branch (closed below). The f/2.8
real marginal ray meets the inferred stop at 19.08 mm against the 17.19 mm paraxial stop radius (the front group is
strongly over-corrected), so the real-ray on-axis aperture at that stop is about f/3.05; this follows the shared
paraxial F/N stop rule and was not changed.

## 2026-11-09 — Semi-diameter pass against the patent figure

Source: US 4,134,645, page 2 (sheet 1), Fig. 1, the section of Example 1, read at its native 300 dpi raster. The
dash-dot axis is skewed by about 0.9° (row 1395.5 at x 730 falling to 1383.5 at x 1515), so each rim is taken as half
of the element's drawn top-to-bottom extent rather than measured from the axis line.

Scale: vertex crossings read beside the axis at r1 853, r2 895.5, r3 935, r4 and r5 950, r6 1019, r7 1348, r8 1376,
r9 1430.5 and r10 1447.5 px. r1 to r10 is 594.5 px for 53.46 patent units, 11.12 px per unit; a least-squares fit
over all ten crossings gives 11.26 (residuals under 4.5 px except 9.1 px at r1). The spans r1 to r6 (10.63) and r6 to
r10 (11.32) show the front group drawn slightly compressed. At the file's ×1.2 this is 0.1079 mm/px (0.1065 by the
fit).

| Element | Drawn half-height (px) | Figure sd (mm) | Stored sd (mm) | Figure / stored |
|---|---|---|---|---|
| L1 (S1, S2) | 202.9 | 21.9 (21.6) | 22 | 1.00 (0.98) |
| L2 (S3, S4) | 203.2 | 21.9 (21.6) | 22 | 1.00 (0.98) |
| L3 (S5, S6) | 201.3 | 21.7 (21.4) | 22 | 0.99 (0.97) |
| L4 (S7, S8) | 105.5 | 11.4 (11.2) | 11.5 | 0.99 (0.98) |
| L5 (S9, S10) | 106.0 | 11.4 (11.3) | 11.5 | 0.99 (0.98) |

Fig. 1 draws every element with a flat cap at one height for both faces, as the file has. The two directions agree at
the rims: at the stored values the edge thicknesses are 4.78 mm (L2) and 2.64 mm (L4) against about 4.7 and 2.7 mm
across the drawn caps net of line width, and the rim gaps L1 to L2 (0.64 mm) and L4 to L5 (1.96 mm) against about 0.8
and 2.1 mm. The figure draws the strongly curved faces R1 and R5 flatter than the printed radii, a schematic
simplification that does not move the rim heights. An overlay of the model outline on Fig. 1 at the fitted scale
matches all five silhouettes.

Decision: every rim is within 3 % of the figure, inside measurement noise, so no value changed; the stop was outside
this pass. Clearance with the unchanged rims: the surface validator passes; the aperture audit finds f/2.8 with no rim
limit; the image-circle floor reports nothing undersized; the traced corner chief ray reaches 21.65 mm at 10.2°; the
real-ray trace at 21.6 mm image height shows no axial clip or chief-ray block, with the smallest axial margins 0.74 mm
at S1 (21.26 of 22 mm) and 1.29 mm at S7. Corner illumination at f/2.8 is 97.0 % at 5.1°, 89.8 % at 6.8°, 81.3 % at
8.5° and 71.1 % at 10.2°, identical to the starting rims. Engine half-field 10.2° and f/2.8, unchanged.

Maker drawing: none exists (see the deployment validation above); the LX manual lists five elements in five groups and
Pentax publishes no aspherical or special-dispersion element for this lens. The page at infinity, the only state the
patent prints, shows the three tall front elements and the half-height rear pair as Fig. 1 does.

## 2026-11-09 — Glass coverage

The OHARA BSL22 row (the same row ronbuening/AddLens261113 adds for the M 135mm) is now in this branch's catalog, so L1
is relabelled `BSL22 (OHARA catalog equivalent; production supplier unspecified)`, confirmed with trylabel (catalog
1.518206 / 65.04). All five elements now trace on OHARA catalog dispersion.

## 2026-11-09 — Second review: diagram, labels and movement

Compared the live page (infinity, the focus slider's far end, the focus-movement overlay, the L1 and L5 inspectors)
with Fig. 1 and the Fig. 2 plots, at the scale proved in the semi-diameter pass (11.12 px per patent unit from the
vertex crossings, confirmed vertically by the drawn edge thicknesses of L2 and L4). The model outline over Fig. 1
matches all five silhouettes in the drawn order: three equal front elements, the rear pair about half as tall, every
element square-cut. No rim changed. There are no lands and no face is below its baseline; the worst loss against the
baseline rims is 0.0 points (corner 71.1 % at 10.2°). Engine half-field 10.2° and f/2.8, unchanged.

Labels: L1 to L5 are the patent's own designations (claim 1); the types agree with the signs of R; the roles are true.
There are no doublets, aspheres or `apd` tags (neither the patent nor Pentax names a special glass). The patent names
no groups; Front (S1 to S6) and Rear (S7 to S10) bracket its closely spaced first three lenses and the remote fourth
and fifth. The stop sits in d6 between L3 and L4. Movement: static infinity model; the focus overlay reports no group
movement and the slider's far end changes nothing. After today's L1 relabel, the header and analysis now say all five
n/ν pairs equal catalog d-line rows, and the analysis limitation about L1's printed pair is replaced by the g-line
comparison below.

Colour (Fig. 2, d and g lines at 600 dpi, read against the drawn reference line; the scan is rotated about 0.9°): the
g-line paraxial focus is plotted at +0.159 to +0.161 at F = 100 against the model's +0.156, and the g-line zonal
values agree within about 0.006 from 0.12 to 0.99 of the pupil (+0.115 against +0.120 at full aperture). The d-line
spherical aberration is plotted up to about 0.02 more negative than the model traces (−0.075, −0.094 and −0.086 at
0.99, 0.71 and 0.52 of the pupil against −0.054, −0.080 and −0.066). The r8 = 53.39 reading traces −0.068, −0.086
and −0.071 there, closer in d, but puts the g line 0.012 to 0.018 too far out, so the plots do not settle the
erratum. Every glass label resolves (Δnd ≤ 5e-6, Δνd ≤ 0.04); no relabel proposed.

Distortion: Fig. 2 plots +0.92 % at 10.1° and about +0.44 % at 7.4°; the model traces +0.87 % at 10.2° and +0.52 %
at 7.65°, and the edge value hardly depends on the stop position (0.85 to 0.90 % for stops 4 to 24 units behind r6).

Astigmatism: Fig. 2 plots ΔS −0.198 and ΔM −0.146 at 10.2°, about −0.13 to −0.145 for both at 7.65° and −0.066 at
5.1° (F = 100). A Coddington trace along the real chief ray with the modeled stop (4.17 units, 5 mm, behind r6) gives
ΔS −0.167 but ΔM +0.301 at 10.2°: the meridional field turns back at the edge, unlike the patent. With the stop 16 to
18 units behind r6 the trace follows the plot within about 0.02 at every field; at 17.17 units (20.608 mm, the
PhotonsToPhotos position) it gives ΔM −0.066, −0.117, −0.152 and ΔS −0.068, −0.140, −0.214 at 5.1°, 7.65° and 10.2°.
A scratch copy with the stop there passes the surface validator, clips no beam at the 21.6 mm corner, has a 13.64 mm
stop radius and transmits 72.8 % at 10.2° (71.1 % now). The stop position was outside this pass.

Assignees: "Asahi Kogaku Kogyo Co., Ltd." matches the front page (Asahi Kogaku Kogyo Kabushiki Kaisha) and the
catalog's other 32 uses; no variant.

Open: move the stop to about 20.6 mm behind S6 (d6 split 20.608 + 14.000), on the evidence of the patent's own
astigmatism plot; owner decision. (Closed: applied the same day on the coordinator's decision, below.)

Stop moved: S6 `d` 5 → 20.608 and STO `d` 29.608 → 14.000 (d6 stays 34.608 mm, so the image plane stays at
106.776 mm); nothing else changed and the stop radius follows the F/N rule. Coddington trace, model against Fig. 2 at
F = 100: ΔS −0.068, −0.140, −0.214 against about −0.066, −0.145, −0.198 plotted, and ΔM −0.066, −0.117, −0.152
against about −0.066, −0.13, −0.146, at 5.1°, 7.65° and 10.2° (at the old stop: ΔS −0.086, −0.156, −0.167 and ΔM
−0.105, −0.081, +0.301). Engine before and after: EFL 119.0815 mm, paraxial back focus 42.2493 mm, half-field 10.2°
and f/2.8 unchanged; stop radius 17.188 → 13.641 mm; engine entrance-pupil offset from the stop −1.19 → +13.30 mm.
The real f/2.8 marginal ray now passes the paraxial stop radius at an entrance height of 20.04 mm, a real on-axis
f-number of about f/2.97 (f/3.05 at the old stop). Surface validator OK; aperture audit f/2.8 with no rim limit;
image circle 0 undersized; corner coverage 100 % (10.2° reaches 21.65 mm); the real-ray trace at 21.6 mm shows no
axial clip or chief-ray block. Corner transmission at f/2.8: 97.8 % at 5.1°, 91.4 % at 6.8°, 83.0 % at 8.5° and
72.8 % at 10.2° (97.0, 89.8, 81.3 and 71.1 % at the old stop), 99.6 % at the edge at f/4; rims unchanged, worst loss
against the baseline rims 0.0 points.

## 2026-12-24 — r8 corrected to 53.39; printed back focus restored

Source: US 4,134,645 A, Example 1 table (PDF p. 6) and Fig. 2 (PDF p. 2). The maintainer ruled that r8 = 53.93 is a
transposition of 53.39, although claim 1, GB 1584416, DE 2738365 and JP S53-27421 A repeat it. This replaces two entries
of the same day: a back-focus re-solve (42.624 → 42.249315 mm) and the note that queued the ruling
([both entries](https://github.com/ronbuening/LensVisualizer/blob/c7214908ad561b7ad8c6f4a300c4da20830b073a/src/lens-data/pentax/PentaxM120mmf28.audit.md#L165-L192)).

| At F = 100 | Stated or plotted | r8 53.93 (printed) | r8 53.39 |
| --- | --- | --- | --- |
| f | 100 | 99.23 | 99.98 |
| Back focus | 35.52 | 35.21 | 35.51 |
| F1.2.3.4 | 52.73 | 52.54 | 52.73 |
| Petzval sum | 0.170 | 0.179 | 0.170 |
| d line from the printed plane: axis, 0.52, 0.71, 0.99 of the pupil | 0, −0.086, −0.094, −0.075 | −0.312, −0.379, −0.392, −0.366 | −0.008, −0.078, −0.094, −0.074 |
| g line from the printed plane: axis, 0.99 of the pupil | +0.160, +0.120 | −0.156, −0.191 | +0.169, +0.122 |

Evidence kinds: `source-summary` and `aberration-figure`. The 2026-11-09 colour note found the g line 0.012 to 0.018 too
far out with 53.39. It measured each reading from its own d-line paraxial focus. Fig. 2 is drawn from the image plane,
and measured from there 53.39 fits both lines within 0.01 while 53.93 misses both by about 0.3.

| Field | Before | After | Justification |
| --- | --- | --- | --- |
| S8 `R` | 64.716 | 64.068 | 53.39 × 1.2; `source.errata`, corrected |
| S10 `d` (back focus) | 42.249315 | 42.624 | Printed 35.52 × 1.2 restored |
| L4 `focalLengthMm` | 99.992 | 101.212 | Follows R8 |

- EFL 119.081 → 119.980 mm. Infinity offset −0.009 mm (1.0 depth), so no re-solve is needed. Real-ray best focus lies
  −0.098 mm from the plane.
- Stop radius 13.641 → 13.744 mm. Astigmatism at 5.1°, 7.65° and 10.2°: ΔS −0.074, −0.145, −0.216 and ΔM −0.073,
  −0.124, −0.159, still following Fig. 2. Edge distortion +0.91 % against +0.92 % plotted.
- Transmission at f/2.8: 97 % at 5.1° and 72 % at the field edge (98 % and 72 % before). No semi-diameter changed.
  Surface, aperture, image-circle and field-coverage audits pass.

## 2026-12-31 - Production reference check

US 4,134,645, Example 1, Fig. 1 at infinity. The bottom section on printed p. 17 identifies the 120/2.8 without the M designation carried by the adjacent 85 and 100. Its large gap lies ahead of a thick concave-backed block, and the rear pair meets at an internal interface. It cannot certify the M version with three large singles before the long gap and two separated small menisci behind it.

[Source](https://allphotolenses.com/public/files/pdfs/115628ebbd0fc71e9ac76c52cfd565c0.pdf#page=18)

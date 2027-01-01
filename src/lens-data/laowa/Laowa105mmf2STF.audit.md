# Audit Log — Laowa 105mm f/2 Smooth Trans Focus (STF)

Patent: CN 104991330 B, Example 1.

## Controlling earlier findings, consolidated 2026-10-30

- The selected table is PDF pp. 5–6, Figure 1 p. 9. Its 22 rows, 11 elements/8 groups, literal R/d/nd/νd and infinity/0.15× D11/D22 states remain unchanged. S4/S5 repeat R400.1135 across d4=0; keep both rows. EFL from the literal table is 102.270950 mm versus printed102.2630 mm; no fitting is justified.
- ST1 is the fixed blocking plane; ST2 is the adjustable modeled stop. Figure ST1 opening~13.2 mm would clip the F/2.05 axial beam (height14.15 mm), so ST1 retains14.5 mm. Model STO is derived from designF/2.05. These are inferred radii, not published apertures.
- Source focus rows: D11 13.5722/7.0000 mm, D22 39.6422/55.5496 mm. Close state is0.15× at calculated0.855 m; interpolation is not additional patent data. Both groups travel objectward, Gr2 farther.
- Source ¶0034 and attenuation definition give neutral-gray negative L8 (“A”), d-line intensityT=0.5^(D/2), modeled α=ln2/2 per mm. Applied over actual L8 path length, with no spectral absorption, coating, pupil-integratedT-stop or chemistry claim. “A” stays inspector-only because the diagram uses that mark for aspheres; source has no aspheres.
- Production correlation is construction-based. The maker section shares11/8 and absorbing-element order but refines its plane outer faces; no maker-confirmed prescription is asserted. Maker Low Dispersion swatches on L4/L9 do not justify APD. L5’s inferred assignment remains a qualified class inference; patent supplies no anomalous-material evidence.
- Native Figure1 scale is11.823 px/mm from S1–S22 85.4684 mm; independent front/rear spans agree within1%. Stroke~3 px (±0.25 mm). Old continuous rim review retained L1 27, L2/L3outer25.2, L4 21.5, L5/L6outer20, L7 14.6, L8/L9 14, L10 12, L11 16.5 mm. S6 curve20.5 mm satisfies tight S6/S7 default gap rule (limit20.53 mm); S11 curve15.6 mm avoids an unsupported pointed rear tip. No gap waiver.
- The older renderer could not draw flat annuli; that limitation is superseded by the review below. L8 absorption is not a recovered production material or physical T-stop.

## 2026-10-30 — Fresh F-mount optical rims, concave ends and glass

Source: original `patents/CN 104991330 B.pdf`, PDF pp.4–6 (attenuation, definitions and every table row), p.9 Figure 1, at native resolution and 600 dpi. No reliance on earlier Z review.

| Surface | Before         | Accepted                        | Evidence/disposition                                                                                                                                                                                                                      |
| ------- | -------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S 2     | sd 27, uncut   | sd 27 + inferred depth 5.0 mm   | Short rear flat land independently visible. Measured plane~4.47 mm; spherical radius 24.5 mm fails full modeled beams reaching 25.748 mm. Adopt 5.0 mm, radius 25.915748/q 0.959843, to preserve beam clearance. Adopted is not measured. |
| S 6     | clear 20.5     | clear 20.5 + outer 25.2         | Figure flat annulus from curve 19.7–20.7 to 25.2; no clear-aperture enlargement.                                                                                                                                                          |
| S 8     | sd 21.5, uncut | sd 21.5 + inferred depth 3.4 mm | Measured plane~3.34 mm, rounded 3.4; radius 20.277834/q 0.943155, outer 21.5.                                                                                                                                                             |
| S 11    | clear 15.6     | clear 15.6 + outer 20           | Figure plane 4.74–4.78 mm gives sphere cap 15.56–15.63 mm; restore square blank, retain clear cap.                                                                                                                                        |

All other convex/concave and compound rims retained after inspection. Neither inferred depth has `rimCutDepthSource`. S 6/S 11 already smaller clear caps remain optical limits; independently drawn lands are opaque. No opaque cemented interface land, resin wing or hidden clipping.

Fresh glass: every one of 11 table nd/νd pairs checked; d-line is explicit¶0040. Six retain compatible coefficient models (L 1,L 2,L 4,L 6,L 7,L 10); five remain qualified unresolved coordinates (L 3,L 5,L 8,L 9,L 11). Current resolver suggestions forL 3/L 9 are coordinate-compatible models only, not source identity; retained unresolved labels do not claim historical supplier or melt. No nC/nF/ng, PgF/theta or source Sellmeier coefficients; no per-lens catalog spectral copies added. Existing inferredL 5 APD remains explicitly unproved by the patent.

Verification: canonical ingestion/build, surface validation, image-circle and aperture/field probes; actual `computeElementShapes` SVG inspected at focus/zoom 0/.5/1, finite paths, zero hidden trim. Full shared inferred-cut guard passes after all rim edits. Independent dense probe:21 focus×1 zoom,41 grid,0.5°field,240490 rays; S 2 refinedreach 25.7478 with requiredmargin 0.0777 vs cut 25.9157, S 8 reach 19.9250 +margin 0.0608 vs cut 20.2778; zero clipped or within-margin rays. Common-field 16×16 stop lattice comparison at 3 focus×5 field fractions:2560 retained,0 lost,0 gained (sample counts, not flux). R/d/aspheres/stop/aperture/focus controls/tolerances unchanged. S 2 retains a wider conservative curve than the literal schematic plane, an explicit source/model limit.

## 2026-10-31 — Scoped positive catalog-source follow-up

Reuse the completed Oct 30 source-shape and full inferred-cut review above with its actual date. Narrow original material/reference check: exact `patents/CN104991330B.pdf`, Example 1 PDF page 5/printed 3 ¶0040 d-line definition and S16 L9 pair 1.67128/56.37; page 6/printed 4 S21 L11 pair 1.81538/36.87. The native 2481×3509/300 ppi pages were read directly. No source individual C/F/g, partial-dispersion or APD designation is printed for these media. L8 remains a separate neutral-gray absorber; ¶0019 page 4 defines d 587.56 nm transmission. Ordinary H-K3 is rejected as its proxy because coordinate agreement does not establish neutral-gray material behavior; no absorption change is made.

New positive rows: [SUMITA official AGF](https://www.sumita-opt.co.jp/en/download/), header 2026/08/21, legacy LAKN4 formula 1 row 11050, λ in µm/range 0.27–2.0; [retained official HOYA20260707 AGF](https://www.hoya-opticalworld.com/common/agf/HOYA20260707_include_obsolete.agf), M-NBFD82 formula 1 row 14755, range 0.25–1.55 µm. Both literal six-coefficient polynomials pass unchanged catalog consistency guards. No catalog-derived per-lens line/partial override is added. Current HOYA network download remains unavailable; retained primary bytes are identified in the coordinator manifest.

L9→LAKN4 evaluated residuals are nd −0.00027578/νd +0.907085, PgF 0.543427. It improves both source-coordinate residuals over existing J-LAK02/S-LAL52, but the remaining Abbe gap makes it explicitly approximate. L11→M-NBFD82 residuals are −0.00063943/+0.157807, PgF 0.581593; the 700-entry existing-catalog scan finds no compatible alternative. Neither source supplies PgF, so no partial residual or historical chemistry is proved. L3/L5 remain unresolved ordinary coordinates; L8 remains unresolved absorbing material.

Only two glass-label strings change in the prescription. All source pairs, numeric spectral fields, APD/absorption metadata, geometry, cuts/shoulders, stops and controls remain identical. Eight elements now use seven qualified catalog curves; the earlier six-element/five-curve disposition above is historical. This changes estimated dispersion only for L9/L11 and adds no complete source/shape review count or production claim.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “0.15倍” → `"0.15"` | CN 104991330 B, Example 1 (PDF p. 6) | 720.81 mm, first-surface | in focus 0.14998; at the declared distance 0.14998; −0.00 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-31 - Production reference check

CN 104991330 B, Example 1, Fig. 1 at infinity. In the overlay the dark absorber sits between the two stop marks. The prior maker reading indicates a different outer profile on this block. Keep the repeated S4/S5 vertex and the printed absorber geometry through the 0.15× station.

[Source](https://www.venuslens.net/product/laowa-105mm-f2/)

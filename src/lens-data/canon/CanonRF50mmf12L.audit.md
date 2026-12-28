# Audit Log - Canon RF 50mm f/1.2 L USM

Patent: US 2019/0265441 A1, Numerical Data 2 (Katayose / Canon)
Catalog version: fd7376b

## 2026-05-04 - Glass relabel + retained-data audit

### Source Note

- The user-provided PDF was `US20190278068A1.pdf`, which is US 2019/0278068 A1 for a Canon zoom-lens family and does not contain the RF 50mm f/1.2 Numerical Data 2 prescription.
- The RF 50mm f/1.2 data file cites US 2019/0265441 A1. This audit used the USPTO PDF for US 2019/0265441 A1 and the Google Patents HTML text for the searchable Numerical Data 2 tables.

### Phase 1 - Glass corrections

| Element / surface  | Field   | Before            | After                                                          | Justification                                                                                                                                                             |
| ------------------ | ------- | ----------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G2 / surface 2     | `glass` | `S-TIM25 (OHARA)` | `S-TIM28 (OHARA)`                                              | Patent row 2 lists nd=1.68893, vd=31.07. The catalog S-TIM28 entry round-trips this pair; S-TIM25 is nd=1.67270.                                                          |
| G5 / surface 8     | `glass` | `S-TIM22 (OHARA)` | `666356 — dense flint (nd=1.66565, νd=35.64)`                  | Patent row 8 lists nd=1.66565, vd=35.64. No current catalog entry matches; code-based label prevents a false S-TIM22 Sellmeier match and preserves a future upgrade path. |
| G6 / surface 9     | `glass` | `S-LAH79 (OHARA)` | `954323 — ultra-high-index dense flint (nd=1.95375, νd=32.32)` | Patent row 9 lists nd=1.95375, vd=32.32. No current catalog entry matches; S-LAH79 is nd=2.00330.                                                                         |
| G8 / surface 13    | `glass` | `S-NBH55 (OHARA)` | `738323 — niobium dense flint (nd=1.73800, νd=32.26)`          | Patent row 13 lists nd=1.73800, vd=32.26. No current catalog entry matches; S-NBH55 is nd=1.80000.                                                                        |
| G9 / surface 15    | `glass` | `S-LAL14 (OHARA)` | `764485 — lanthanum crown (nd=1.76385, νd=48.51)`              | Patent row 15 lists nd=1.76385, vd=48.51. No current catalog entry matches; S-LAL14 is nd=1.69680.                                                                        |
| G10 / surface 16   | `glass` | `S-TIM22 (OHARA)` | `666356 — dense flint (nd=1.66565, νd=35.64)`                  | Patent row 16 repeats the same nd/vd pair as G5; same code-based fallback rationale.                                                                                      |
| G11 / surface 18\* | `glass` | `S-LAH89 (OHARA)` | `S-LAH58 / TAFD30 class (883408)`                              | Patent row 18 lists nd=1.88300, vd=40.80. Catalog S-LAH58/TAFD30 entries match this 883408 glass class; S-LAH89 is nd=1.85150.                                            |
| G12 / surface 20   | `glass` | `S-LAH89 (OHARA)` | `S-LAH58 / TAFD30 class (883408)`                              | Patent row 20 repeats nd=1.88300, vd=40.80; same relabel as G11.                                                                                                          |
| G14 / surface 23   | `glass` | `S-TIM35 (OHARA)` | `S-NBH52 (OHARA)`                                              | Patent row 23 lists nd=1.67300, vd=38.15. Catalog S-NBH52 round-trips this pair; S-TIM35 is nd=1.69895.                                                                   |

### Phase 2 - Retained-information audit

- Confirmed all surface `R`, `d`, `nd`, and `vd` values against US 2019/0265441 A1 Numerical Data 2 rows 1-25.
- Confirmed variable spacing `d19`: 1.95 mm at infinity and 16.11 mm at closest distance.
- Confirmed patent-stated design values: EFL 51.10 mm, F-number 1.25, half field 22.95 degrees, image height 21.64 mm, total lens length 111.01 mm, and BF 14.60 mm.
- Confirmed group focal lengths LF=198.77 mm and LR=44.87 mm, unit focal lengths L1=61.31 mm and L2=586.40 mm, and all single-lens focal lengths already stored in the data file.
- Confirmed aspherical surfaces 1, 18, and 25 use K=0 and the stored A4-A12 coefficients match the patent table.
- Semi-diameters remain project-estimated layout values; the patent table does not publish effective diameters for this application text.

### Phase 3 - Spectral / metadata enrichment

- This pass did not add spectral fields from the application text; a later 2026-05-19 follow-up added patent-family `dPgF` values from the corresponding granted patent.
- Existing metadata already records patent year, design focal length/aperture, element count, group count, maker, and focus description.

### Phase 4 - Analysis sync

- Updated the element-by-element glass names for G2, G5, G6, G8, G9, G10, G11, G12, and G14 to match the audited data labels.
- Updated the D4 and G11 prose so it no longer names false S-TIM22 or S-LAH89 glasses.

## 2026-05-19 - Partial-dispersion enrichment and code search

### Phase 1 - Glass corrections

| Element / surface | Field   | Before                                        | After    | Justification                                                                                                                                                                                                                                               |
| ----------------- | ------- | --------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G5 / surface 8    | `glass` | `666356 — dense flint (nd=1.66565, νd=35.64)` | retained | Local US 2019/0265441 A1 and granted-family US 10,838,201 B2 Numerical Data 2 both list nd=1.66565, vd=35.64. Searches for code 666356 and the exact nd/vd pair did not find a public manufacturer or refractiveindex.info catalog entry with coefficients. |
| G10 / surface 16  | `glass` | `666356 — dense flint (nd=1.66565, νd=35.64)` | retained | Numerical Data 2 repeats the same nd/vd pair as G5; the code-based label preserves the future upgrade path.                                                                                                                                                 |

### Phase 2 - Retained-information audit

- Rechecked Numerical Data 2 rows 1-25 in the local PDF against the data file. Stored `R`, `d`, `nd`, variable gap `d19`, and aspherical coefficients remain consistent with the patent table.

### Phase 3 - Spectral / metadata enrichment

- Added patent-family `dPgF` values from the granted US 10,838,201 B2 Numerical Data 2 `ΔθgF` column to G1-G15.
- Most catalog-resolved glasses still use Sellmeier data first; the new fields chiefly improve unresolved or future fallback paths, especially G5/G10's 666356 glass.

### Phase 4 - Analysis sync

- Added ΔθgF details for G5, G7, and G10 in the element narrative.
- Added a glass-selection note explaining that patent-family ΔθgF values are now stored as `dPgF`.

### Report status

- The unresolved 666356 rows remain in `six-digit-glass-codes-missing-sellmeier.generated.md` because no coefficient-backed public catalog match was found.

## 2026-05-31 - Catalog-mismatch second-batch recheck

Reviewed the local untracked file `patents/US20190265441A1.pdf`, Numerical Data 2.

| Element / surface | Field   | Before            | After            | Justification                                                                                                                                  |
| ----------------- | ------- | ----------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| G4 / surface 6    | `glass` | `S-TIL27 (OHARA)` | `S-NBH5 (OHARA)` | Numerical Data 2 row 6 lists nd=1.65412 and vd=39.68. S-NBH5 round-trips this pair in the current catalog; S-TIL27 resolves to a different nd. |

Figure / SD check:

- Rendered Figure 3 from the local PDF, page 4. Figure 3 is the matching Example 2 cross-section.
- The patent text does not publish effective diameters. The stored SD profile visually matches the f/1.2 figure envelope, with the largest front elements, a narrowed stop-adjacent front group, and a broad rear group. No SD edits were made.

## 2026-07-30 - Unsafe named-token cleanup

- Replaced G3's unsupported `S-NPH7 (OHARA)` label with coefficient-backed OHARA `S-LAH99`, catalog code 001291.
- S-LAH99 reproduces the patent's 2.00100 / 29.13 coordinate, and its published PgF=0.5997 agrees with the patent-derived PgF=0.5998 from ΔθgF=+0.0050. The same-coordinate HOYA TAFD55 row has PgF=0.5986.
- The patent still does not identify the production supplier, so the data calls S-LAH99 a catalog equivalent. No prescription geometry changed.

## 2026-07-30 - H-ZBaF4 compatibility review

- Compared G5/G10 code `666356` (`1.66565 / 35.64`, patent-family `ΔθgF = -0.0018`) with the newly sourced CDGM H-ZBaF4 row, code `664355` (`1.664260 / 35.48`, `ΔPgF = +0.0042`).
- The code, d-line index, and partial dispersion all differ; the partial-dispersion sign conflict rules out H-ZBaF4 as a safe catalog equivalent.
- Retained the code-only annotations and patent `dPgF` fallback for both elements.

## 2026-08-18 — H-ZBaF4 coefficient assignment with patent partial dispersion

- Visually rechecked `patents/US20190265441A1.pdf`, PDF page 17, Numerical Data 2. G5 and G10 remain patent code `666356`, `nd = 1.66565`, `νd = 35.64`, `ΔθgF = -0.0018`.
- CDGM H-ZBaF4 is within the runtime coordinate window (`Δnd = -0.00139`, `Δνd = -0.16`). Its catalog PgF differs from the patent normal-line PgF by about `+0.00745`, so the patent-authored `dPgF` remains authoritative at the g line.
- Relabeled G5/G10 as H-ZBaF4 catalog equivalents for coefficient-backed interpolation at the remaining wavelengths. The production supplier remains unspecified and no prescription geometry changed.

## 2026-09-23 — First-added diagram audit, lens 93

Source: local `patents/US20190265441A1.pdf` (300 dpi image scan). Numerical Data 2 on PDF pp. 16–17, the example list
in ¶0026 and ¶0030–0031, and FIG. 3 on p. 4 (axis horizontal, object on the left).

### Retained after re-reading the source

- Example 2 is still the right example. It is the only one with β = −0.19 at the closest distance, and it has
  15 elements in 9 groups with three aspheric lenses (G1, G11, G15), matching the production lens.
- All 25 rows of `R`, `d`, `nd` and `νd` match the printed table. The stop is row 11. The three aspheres (1, 18 and 25)
  use K in the standard `(1 + K)` form with K = 0, and A4–A12 match, including signs and exponents. d19 is 1.95 mm at
  infinity and 16.11 mm at the closest distance. Paraxial EFL is 51.0998 mm, BF 14.600 mm and TL 111.010 mm, against
  the patent's 51.10, 14.60 and 111.01. Defocus is 0.0000 mm. All 15 stored element focal lengths equal the thick-lens
  values.
- The patent lists no filter or cover plate, and its BF is already air-equivalent. So 14.60 mm is stored directly as
  the last gap.
- `closeFocusM` stays at 0.4. With d19 = 16.11 mm the model focuses 274.8 mm in front of surface 1, which is
  400.0 mm from object to image, with β = −0.1925. The production MFD is 0.40 m. The patent publishes only two focus
  states, so no `focusPositions` keyframes are needed. ¶0031 and FIG. 3 move L1 (G1–G11 and the stop) toward the
  object while L2 (G12–G15) stays fixed.
- The patent, authors and assignee fields are unchanged.
- FIG. 3 scale is 0.0753 mm/px, taken from the 96.41 mm span between the S1 and S25 vertices (1280 px). Rims read from
  the figure are: G1/G2 21.5, G3 20.0, G4 18.4, G5/G6 16.6, G7/G8 16.8, G9/G10 17.2, G11 18.7, G12/G13 20.0 and
  G14/G15 19.2 mm. So the figure draws rims only about 1 mm outside the f/1.25 axial beam. The stored rims are up to
  about 23 % larger (S1 25.5, S19 23.0, S16/S17 20.5), which is under the 25 % threshold for changing a value from a
  figure, so they were kept.
- Glass pairs for G1–G5, G7 and G10–G15 are unchanged and match the catalog (glass check OK-compatible). The G7
  S-FPL51 `apd: "inferred"` flag stays, because the patent never calls it ED/UD glass.

### Changes

| Surface / field                | Before                                                                                                        | After                                  | Evidence                                                                                                                                                                                                                                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `nominalFno`, `fstopSeries[0]` | 1.2 / 1.2                                                                                                     | 1.25 / 1.25                            | The patent's FNo is 1.25, and f/1.2 is not reachable. The engine's stop radius is now 15.44 mm. `maxFstop` stays at the default 16, which is the production minimum aperture.                                                                                                                                       |
| S7 `sd`                        | 15.4                                                                                                          | 16.0                                   | This clipped the f/1.25 axial beam, which needs 15.61 mm. FIG. 3 (600 dpi zoom) shows G4's rear face meeting G5's front face at about 16.3 mm, and by calculation the surfaces touch at 16.23 mm.                                                                                                                   |
| `gapSagFrac`                   | default 0.90                                                                                                  | 0.97                                   | At S7 = 16.0 the combined sag in the 7.45 mm gap is 7.21 mm, leaving 0.24 mm of real clearance. At the default 0.90, even the 15.61 mm beam fails the check.                                                                                                                                                        |
| S25A `sd`                      | 21.5                                                                                                          | 17.1                                   | The old value was 5 mm past the asphere's sag extremum at 16.3 mm. The corner chief ray (Y = 21.64 mm) crosses this surface at 16.18 mm at infinity and 16.86 mm at closest focus, so the rim sits just past the extremum. That extremum is a gentle inflection: the sag changes by 0.004 mm and the slope is 0.6°. |
| S24 `sd`                       | 21.5                                                                                                          | 19.2                                   | This keeps G15 consistent with its new rear rim and matches FIG. 3's G14/G15 rim (255 px).                                                                                                                                                                                                                          |
| `varLabels`                    | `["19", "BF"]`                                                                                                | `["19", "D19"]`                        | The patent calls this gap d19. BF is the fixed 14.60 mm last gap.                                                                                                                                                                                                                                                   |
| `groups`                       | FRONT (LF) 1A–10, REAR (LR) 12–25A                                                                            | L1 (FOCUS) 1A–19, L2 (FIXED) 20–25A    | The movement overlay uses these annotations. With LF/LR it showed LR moving about 7 mm. Now it shows L1 moving 14.16 mm toward the object and L2 fixed, as FIG. 3 does. LF/LR is still described in the analysis.                                                                                                   |
| G6 `glass`                     | `954323 — ultra-high-index dense flint …`                                                                     | `S-LAH98 (OHARA catalog equivalent …)` | Row 9 is 1.95375 / 32.32. The catalog S-LAH98 value is 1.95375 / 32.32, so the exact OHARA match is used instead of J-LASFH21.                                                                                                                                                                                      |
| G8 `glass`                     | `738323 — niobium dense flint …`                                                                              | `S-NBH53 (OHARA catalog equivalent …)` | Row 13 is 1.73800 / 32.26. S-NBH53 matches exactly.                                                                                                                                                                                                                                                                 |
| G9 `glass`                     | `764485 — lanthanum crown …`                                                                                  | `S-LAH96 (OHARA catalog equivalent …)` | Row 15 is 1.76385 / 48.51. S-LAH96 is 1.76385 / 48.49 (Δνd 0.02).                                                                                                                                                                                                                                                   |
| G3 `apd`                       | `"inferred"`                                                                                                  | `false`                                | ΔθgF +0.0050 is ordinary for a dense lanthanum flint. G2 (+0.0092) is already `false`. `dPgF` is unchanged.                                                                                                                                                                                                         |
| Header, analysis               | "OCR-corrupted" patent radii; 25\* departure "+293 µm at 16.5 mm"; "Claim 8"; G1/G3/G4 SD prose; quoted ¶0062 | Rewritten                              | The printed table is correct; only machine-text copies misread r14–r18. 25\* is +344 µm at 17.1 mm. Focus mode is cited to ¶0030–0031. S1 departure at FIG. 3's 21.5 mm rim is about −370 µm.                                                                                                                       |

### Checks on the result

- The surface validator reports no errors, and the image-circle audit finds no undersized surfaces. A real-ray trace
  at f/1.25 (Y = 21.64 mm, ω = 23.05° against the patent's 22.95°) shows no axial clipping and no chief-ray blocking,
  at infinity or at closest focus. The engine now reports FOPEN 1.25 and a half-field of 23.4° (was 25.3°); the field
  limit is S25A.
- Live check (headless local renders compared against production): the page shows F/1.25, a D19 gap readout of
  1.95/16.11 and L1/L2 labels. At closest focus L1 extends while L2 stays in place, and the movement overlay reports
  a maximum travel of 14.16 mm. G3 no longer uses the APD fill. Off-axis rays were not checked because they need an
  interactive click.

### Open limitations

- The patent publishes no effective diameters. Every rim except S7, S24 and S25A is an estimate that is fuller than
  FIG. 3 by up to about 23 %.
- S25A is set 0.8 mm past its sag extremum so that the corner chief ray is not blocked.
- G5/G10 (666356) still use H-ZBaF4 as a nearest-coordinate equivalent, with the patent `dPgF` authoritative.

## 2026-09-23 — Review follow-up, G11 and G12 rims

Raised in PR review: G11 and the front of G12 drew visibly taller than their neighbours and than FIG. 3.

| Surface          | Before | After | Evidence                                                                                                                                       |
| ---------------- | ------ | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| S18A (G11 front) | 21.5   | 18.7  | FIG. 3 at 300 dpi (0.0753 mm/px from the 1280 px S1–S25 vertex span) draws G11 with a flat cylindrical edge at 248 px = 18.7 mm on both faces. |
| S19 (G11 rear)   | 23.0   | 18.7  | Same flat edge; the old value was 23 % over the figure and left G11 with a thin pointed rim.                                                   |
| S20 (G12 front)  | 22.5   | 20.0  | FIG. 3 draws G12 and G13 on one flat rim at 265 px = 20.0 mm, matching the stored S21.                                                         |

The f/1.25 axial marginal ray needs 16.58 / 16.73 / 14.20 mm at S18A / S19 / S20, and the corner chief ray needs
at most 10.55 / 12.30 / 15.54 mm (the S20 value is at closest focus). Neither clips or blocks at infinity or at
0.40 m. With the other stored rims, unvignetted off-axis bundles had reached about 21 mm at G11. That was only possible because the front-group rims are
themselves fuller than FIG. 3 (G1 stored 25.5 mm against ≈21.6 mm drawn); the smaller G11 now does part of that
vignetting, as the figure implies. The viewer's half-field stays 23.4° (limited by S25A). The asphere departure at
the new S18A rim is −215 µm. Surface validator and image-circle floor pass.

## 2026-09-23 — Review follow-up, full resize to FIG. 3

At the reviewer's request, every rim now follows FIG. 3 rather than keeping earlier estimates that were up to about
23 % fuller. Measured on the lower silhouette at 300 dpi (0.07532 mm/px; the computed vertex positions of all 25
surfaces land on the figure's axis crossings within a pixel). FIG. 3 draws each element or doublet with a flat edge.

| Surfaces                  | Before             | After              | Figure                                                                                    |
| ------------------------- | ------------------ | ------------------ | ----------------------------------------------------------------------------------------- |
| S1A / S2 / S3 (G1/G2)     | 25.5 / 25.0 / 23.0 | 21.3 / 21.3 / 21.3 | 283 px flat                                                                               |
| S4 / S5 (G3)              | 21.0 / 20.5        | 19.9 / 19.9        | 264 px flat                                                                               |
| S6 (G4 front)             | 19.0               | 18.5               | 245 px flange                                                                             |
| S7 (G4 rear)              | 16.0               | 16.0               | optical zone ≈16.6 mm; the 7.45 mm gap to S8 limits it (16.3 fails the validator)         |
| S8 / S9 / S10 (G5/G6)     | 16.5 / 16.5 / 16.0 | 16.6 / 16.6 / 16.6 | 220 px flat                                                                               |
| S12 / S13 / S14 (G7/G8)   | 17.5 / 18.5 / 18.5 | 16.8 / 16.8 / 16.8 | 223 px flat                                                                               |
| S15 / S16 / S17 (G9/G10)  | 19.0 / 20.5 / 20.5 | 17.2 / 17.2 / 17.2 | 228 px flat                                                                               |
| S18A / S19 (G11)          | 18.7 / 18.7        | unchanged          | 248 px flat                                                                               |
| S20 / S21 / S22 (G12/G13) | 20.0 / 20.0 / 19.5 | 19.8 / 19.8 / 19.8 | 263 px flat                                                                               |
| S23 (G14 front)           | 17.1               | 17.5               | drawn 19.1 mm flange; the 7.14 mm gap to S22 closes near 18 mm (18.0 fails the validator) |
| S24 / S25A (G14/G15)      | 19.2 / 17.1        | 19.1 / 19.1        | 254 px flat                                                                               |

S25A: the sag has a shallow extremum near 16.3 mm; out to the drawn 19.1 mm rim the slope stays under 3° and the
departure is +570 µm, so the figure's rim is kept. G1's departure at the new 21.3 mm rim is −354 µm.

Checks on the result: the exact trace at f/1.25 and Y = 21.64 mm shows no axial clipping and no chief-ray blocking at
infinity or at 0.40 m (axial needs ≤ 20.44 mm at S1A and ≤ 16.73 mm after the stop; the chief ray needs at most
16.86 mm, at S25A at closest focus). Surface validator and image-circle floor pass. The engine's paraxial
half-field estimate rises to 25.8° (limited by S25A and S23), and the viewer's analysis field is capped at the
full-frame diagonal, so drawn off-axis rays still end at the 21.64 mm corner. This supersedes the S20 = 20.0 mm
value from the previous follow-up.

## 2026-10-30 — Scoped original-source, spectral-provenance and runtime reopening

Preserve the September 23 prescription/shape conclusions and every earlier actual date. Reopen for unsupported active dispersion provenance, material/process claims and the missing square-end representations. No whole prior audit date is replaced.

- Exact selected original: `patents/US20190265441A1.pdf`, SHA-256 `de71ca5b26d4dd09dcae9f6cfa42ee509dfc6db2fa2d360d17520355428d9d57`. Numerical Data 2, paragraph 0072, PDF pp. 16–17 / printed pp. 6–7; Fig. 3, PDF p. 4 / sheet 3; Figs. 4A/4B, PDF p. 5. Paragraph 0026 / PDF p. 12 links the example. The original Fig. 3 raster is 2560×3300 at about 300 ppi; 1280 pixels span 96.41 mm, about 0.0753 mm/pixel. Adopted schematic height uncertainty is ±0.4 mm. Native crops and actual SVGs were inspected; historical 600 dpi views were 2× upsampling.
- All 25 source R/d rows, 15 nd/vd pairs, three complete K=0 A4–A12 aspheres, six bonds and source d19=1.95/16.11 mm match. Every optical/control number is retained. No plate or extra layer is dimensioned; paragraph 0070 defines air-equivalent BF. The example label now matches Numerical Data 2; focal metadata 51.10 mm was already literal.
- Paragraph 0068 / PDF p. 15 explicitly defines d-reference for all media. All 15 compatible curves retain their selected names as qualified proxies, without supplier, melt, chemistry or manufacturing claims. G5/G10 H-ZBaF4 is a nearest-coordinate proxy (Δnd −0.00139, Δvd −0.16). G7 APD stays inferred. Unsupported fluorophosphate, ground and molded source-position claims are removed or qualified.
- Removed 15 active dPgF values unsupported by the selected original, without calling them catalog copies or disproven family data. The May 19 record attributes them to absent US 10,838,201 B2. Every legacy number and that attribution remain in the analysis as unverified, inactive provenance. The August 18 attribution to an A1 PDF p. 17 ΔθgF column is superseded: direct inspection shows none. No other publication was substituted; the missing grant is a supplemental-source limitation.
- Rejected both native shoulder trials. S7 outer 18.5 over clear 16.0 mm intrudes 7.304 mm into a 7.450 mm gap, above the unchanged 0.97 allowance of 7.226 mm. S23 outer 19.1 over clear 17.5 intrudes 7.473 mm into 7.140 mm, above the 6.926 mm allowance and physically overlapping. No new shoulder, enlarged cap, bonded land or cut is adopted. Retain tapered ends and the existing 0.97 guard; do not fit R/d, aspheres or stop.
- Surface, image-circle, source-station aperture and field audits pass. Current iris is 15.228704085 mm; exact infinity working f-number is 1.268472. Historical 15.44 mm runtime prose is superseded. The source 22.95° chief reaches 21.529047 mm, separately from the runtime 21.65 mm format-corner chief.
- The 21-state current-iris collimated sweep uses 12,159 rays per version: all 4,053 axial samples and all 63 chiefs clear, with identical before/after d-line outcomes. This is a control sweep, not a source finite-conjugate check. A separate 20-state Gaussian finite supplement uses 11,580 rays: 3,716/3,860 axial samples and all 60 chiefs clear, with zero failed or unaimed rays. At focus 0.75–1.00, 24 outer samples clip S17; closest bundles are 169/159/100 at axial/half/corner field. At f/1.4, all 3,860 finite axial samples and all 60 chiefs clear. The working sweep has 225 traced and six S17-vignetted results out of 231 calls, identical before/after.
- The published close gap gives 399.995752 mm object-to-image distance and β=−0.192508. Intermediate controls remain illustrative: halfway gives 658.360293 mm versus an 800 mm label, with worst sampled relative difference −32.121879%. No control is retuned. All 315 paths across 21 focus states are finite, closed and connected, with zero hidden trim. Nine-view before/after SVGs are byte-identical. Source fidelity, runtime sampling and production correlation remain separate conclusions.

## 2026-10-31 — Scoped known-d Inspector-label correction

Preserve Sept 23 completed shape review, Oct 30 scoped original-source/spectral reopening and every earlier actual date. Direct exact `patents/US20190265441A1.pdf`, Numerical Data 2 ¶0072/PDF pp. 16–17 and ¶0068/p. 15/printed p. 5: every material’s index/Abbe reference is explicitly d. The selected application publishes no numerical C/F/g or partial ratio. Fig. 3 p. 4/sheet 3 and source pages are native 2560×3300/300 ppi; 170 dpi reading renders are not new resolution. All 15 bodies/six bonds and absence of a source-dimensioned plate remain unchanged.

Remove only the 15 exact positive source-citation `indexReferenceNote` values, preserving explicit d and relocating citation text to the header/analysis. No genuine reference uncertainty/precision or legacy-family provenance note is removed. This fixes the known-d Inspector display from n(source)/ν(source) to nd/νd. All 15 source pairs, curve identities and every C/d/F/g channel are identical; APD/spectral/source fields, R/d/rims/aspheres/stops/focus controls remain exact. Nine prepared-layout and SVG/diagnostic parity samples add no new clearance claim. Existing full-iris finite S17 loss, shoulder guards, focus-label discrepancy and absent-grant limitations remain. No complete review increment follows.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “image pickup magnification is -0.19” → `"0.19"` | US 2019/0265441 A1, Numerical Data 2 (PDF p. 17) | 274.83 mm, first-surface | in focus 0.19251; at the declared distance 0.19250; −0.06 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-23 — S1A effective radius on G1

Model `clearSd: 20.75` at the curved front face of G1. Keep the 21.3 mm drawing radius from
Fig. 3 of [US 2019/0265441 A1](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20190265441#page=4).
The opening travels with L1 as d19 grows from 1.95 to 16.11 mm. The prescription adds no
separate diaphragm or air gap.

The archived scan of [JP 2020-038295 A](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=JP002020038295A),
Numerical Example 2, ¶0102, printed pp. 17–18, lists D = 41.50 mm on row 1* (R = 80.110 mm,
d = 9.67 mm). The 25 rows, 15 glass coordinates, three aspheres and focus gaps match US
Numerical Data 2. Table 1 on p. 25 repeats the 41.50 mm maximum. Although ¶0099 on p. 15
uses half-width language, treating the entries as radii would put spherical S7 and S13 beyond
their curvature radii (31.43 > 24.508 and 30.40 > 20.985 mm). Interpret the column as full
widths and halve the S1A entry. The definition allows a ray footprint. A dimensioned G1 cell
drawing or a calibrated measurement through the front opening would establish the actual
production edge. The figure alone has about ±0.4 mm uncertainty on the glass outline.

### Ray and chart checks

The primary iris, entrance pupil, image plane, vertices and 21 drawing paths matched at
21 focus positions. At f/1.25, 1,025 of 1,025 aimed d-line axial radial samples pass at
infinity before and after the change. At the 0.4 m endpoint (274.83 mm from S1A), 1,008
pass in both cases. S17 already clips the other 17. At f/1.4 all pass at both endpoints.
At 560 nm the chief rays clear at 0, 25, 50, 75, 90 and 100% field at both endpoints.
At 21.63 mm image height, transmitted samples out of 7,232 iris cells fall from 1,976 to
1,856 at infinity and from 2,590 to 2,442 at close focus. Modeled relative illumination at
the infinity corner falls from 20.90% to 19.64%.

The radius comes from the table. As a separate check, compare exact photopic diffraction
at infinity and f/1.25 with the archived [Canon chart](https://personal.canon.jp/-/media/Project/Canon/CanonJP/Personal/product/camera/rf/rf50-f12l/spec/spec-mtf.png).
Mean absolute errors weight 21 heights from 0 to 21.63 mm equally at 10 and 30 lp/mm.
The weaker value is the minimum of sagittal and tangential MTF at each height and frequency.
Both models select the same axial optimum, −13.592 µm relative to the design plane.
Each run holds its plane across the field. All fields converged on a 128-wide pupil grid.

| Image plane | Opening | Full field | Off axis | 80–100% field | Sagittal | Tangential | Weaker |
|---|---|---:|---:|---:|---:|---:|---:|
| Design | Before | 0.01750 | 0.01723 | 0.02184 | 0.01967 | 0.01534 | 0.01957 |
| Design | S1A | 0.01611 | 0.01577 | 0.02345 | 0.01641 | 0.01581 | 0.01639 |
| Best axial | Before | 0.02581 | 0.02542 | 0.03810 | 0.02748 | 0.02415 | 0.02798 |
| Best axial | S1A | 0.02400 | 0.02352 | 0.03498 | 0.02228 | 0.02572 | 0.02256 |

Tangential error rises on both planes. Allowing ±2 vertical pixels per shared chart reading
puts the design-plane change in full-field error between −0.00276 and +0.00012. Canon’s
focus criterion is unknown. The chart supplies no 45 lp/mm or close-focus comparison.

**S19 remains deferred.** Row 19 gives D = 35.90 mm, but a separate rear opening on G11
is unverified. Adding a 17.95 mm limit to S1A worsens design-plane error to 0.01820 while
reducing best-axial error to 0.02332. Seek a dimensioned G11 retainer or calibrated pupil
images that distinguish the two faces. Keep S19 at `sd: 18.7` with no independent limit.

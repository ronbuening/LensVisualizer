# Audit Log — Olympus M.Zuiko Digital ED 12-40 mm f/2.8 PRO

Patent: US 2014/0139720 A1, Example 5 (Numerical Example 5, ¶0259; cross-section FIGS. 5A-5C)
Catalog version: ab3a508

## 2026-05-11 — Patent audit, glass relabel, and SD refinement

### Phase 1 — Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L2 / S2 | `glass` | `TAC4 class (HOYA) — lanthanum crown (697/555)` | `S-LAL14 (OHARA) — lanthanum crown (697555)` | Patent ¶0259 row 2 gives nd=1.69680, vd=55.53; catalog S-LAL14/code 697555 round-trips to the stored constants. |
| L3 / S4 | `glass` | `Lanthanum class (743/493), moldable` | `S-LAM60 (OHARA) — lanthanum (743493)` | Patent ¶0259 row 4 gives nd=1.74320, vd=49.29; catalog S-LAM60/code 743493 matches the stored nd and nominal Abbe code. |
| L6 / S9 | `glass` | `S-LAM66 (OHARA) / TAF1 class (HOYA) — (773/496)` | `S-LAH66 (OHARA) — high-index lanthanum (773496)` | Patent ¶0259 row 9 gives nd=1.77250, vd=49.60; the old label resolved to S-LAM66 (nd=1.801), while S-LAH66/code 773496 matches. |
| L9 / S16 | `glass` | `TAFD30 class (HOYA) — dense flint (805/254)` | `S-TIH6 (OHARA) / SF6 (Schott) — dense flint (805254)` | Patent ¶0259 row 16 gives nd=1.80518, vd=25.42; the old label resolved to TAFD30 (nd=1.883), while S-TIH6/SF6 code 805254 matches. |
| L11 / S19 | `glass` | `LAH class (806/409), likely moldable` | `S-LAH53 (OHARA) — high-index lanthanum (806409)` | Patent ¶0259 row 19 gives nd=1.80610, vd=40.88; catalog S-LAH53/code 806409 matches the stored nd and nominal Abbe code. |
| L12 / S20 | `glass` | `Extreme dense flint (946/180), TAFD45 class (HOYA)` | `946180 — extreme high-dispersion dense flint (patent nd=1.94595, νd=17.98)` | Patent ¶0259 row 20 gives nd=1.94595, vd=17.98. No current catalog entry matches; the code-based label avoids the false TAFD45 match. |
| L13 / S22 | `glass` | `Ultra-high-index dense flint (2001/255)` | `TAFD40 (HOYA) — ultra-high-index dense flint (001255)` | Patent ¶0259 row 22 gives nd=2.00069, vd=25.46; catalog TAFD40/code 001255 matches. |

### Phase 2 — Retained-information audit

- Surface radii, axial spacings, refractive indices, Abbe numbers, zoom gaps, focus gaps, and focal-length rows were rechecked against Patent ¶0259 Example 5.
- The cover glass remains intentionally excluded: patent S24 d=12.5585, S25 cover d=4.000 at nd=1.51633, and S26 d=0.800 are folded to the stored air-equivalent BFD of approximately 15.997 mm.
- Aspherical coefficients for S4, S5, S12, S13, S18, and S19 match the patent's Example 5 aspherical table.
- Patent Example 5 lists no numerical semi-diameters. SDs were refined against FIG. 5B while retaining validator geometry limits:

| Surface | `sd` before | `sd` after | Justification |
|---|---:|---:|---|
| 1 | 29.5 | 26.0 | Reduces G1 from the mechanical/filter-thread cap toward the FIG. 5B clear-aperture silhouette. |
| 2 | 29.5 | 26.0 | Keeps the G1 cemented junction matched to S1. |
| 3 | 26.0 | 24.2 | Preserves the slight rear taper drawn on the G1 doublet. |
| 4A | 18.0 | 18.5 | Opens the DSA front outline toward FIG. 5 while staying below the rim-slope limit. |
| 5A | 9.5 | 9.6 | Uses the remaining safe clearance before the tight S5→S6 air-gap limit. |
| 8 | 8.0 | 8.3 | Uses the remaining safe clearance before the tight S8→S9 air-gap limit. |
| 9 | 13.0 | 12.8 | Softens L6's height so the rear of G2 does not dominate the FIG. 5B group outline. |
| 10 | 13.5 | 12.8 | Keeps L6 front/rear SDs visually balanced. |
| 12A | 12.5 | 11.5 | Shrinks the first G3 element to match the smaller FIG. 5B L7 silhouette. |
| 13A | 13.0 | 11.5 | Keeps L7 front/rear SDs matched. |
| 14 | 13.0 | 12.2 | Differentiates L8 from the larger rear G3 cemented pair while retaining edge clearance. |
| 15 | 12.7 | 12.2 | Keeps L8 front/rear SDs matched and safely below the L8 edge-thickness limit. |
| 19A | 8.5 | 10.2 | Opens the focus group toward the visibly taller FIG. 5B G4 outline. |
| 20 | 8.5 | 10.2 | Keeps the cemented G4 junction matched to S19. |
| 21 | 8.0 | 10.0 | Opens the G4 rear while preserving G4→G5 clearance at close-focus wide. |
| 22 | 11.0 | 13.2 | Enlarges the stationary rear doublet to match FIG. 5B proportions. |
| 23 | 11.0 | 13.2 | Keeps the G5 cemented junction matched to S22/S24. |
| 24 | 12.0 | 13.2 | Enlarges the rear surface outline while preserving positive L14 edge thickness. |

### Phase 3 — Spectral / metadata enrichment

- The patent provides nd/vd values only; no dPgF or C/F/g-line indices are listed for Example 5.
- Relabeling L2, L3, L6, L9, L11, and L13 to catalog-resolved glass entries upgrades those elements from plain Abbe/descriptive labels to catalog Sellmeier dispersion where a reliable match exists.
- L12 remains code-based and unresolved by design, so it continues to use the patent nd/vd Abbe approximation until a 946180 catalog entry is added.

### Phase 4 — Analysis sync

- Updated `OlympusMZuiko1240mmf28PRO.analysis.md` element narratives and glass table for the relabeled glasses above.
- Removed the unsupported TAFD45 attribution for L12 and described it as an unmatched 946180 dense flint.
- Updated the source list to reflect the OHARA/HOYA catalog labels now used by the data file.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Example 5 (¶0259) on PDF page 39 (printed page 13) at 160 dpi: surface 24 d = 12.5585; surfaces 25–26 are the
  cover glass C (¶0199, PDF page 33), 4.000 mm, nd 1.51633, νd 64.14; 26 → image is 0.800 mm. FB (in air) prints
  15.996 / 15.997 / 15.997, so the gaps are zoom-fixed. Surface 24 now stores 12.5585 mm with `rearPlates` C
  (S-BSL7, exact 1.51633 / 64.14 OHARA match) and gapAfter 0.800 mm.
- Paraxial check against the previous data: EFL identical at all three zoom stations; defocus changes by 0.00055 mm at
  every station and focus keyframe (the old 15.997 rounded up the exact 15.99645 fold). Physical track grows by
  1.3615 mm; `closeFocusM` 0.2 is the manufacturer MFD and is unchanged.

## 2026-09-23 — Variable-gap label corrected

- `varLabels` named the G4–G5 gap (surface 21, d21) "BF". That gap is the focus-compensating space between G4 and the
  stationary G5, not the back focus, so the slider readout is now labelled "D21", matching the patent and the analysis
  focus table. The back focus (d24 to cover glass C, then 0.8 mm) is fixed and has no slider.

## 2026-09-24 — Semi-diameters raised to the traced format corner

Example 5 (¶0259, printed p. 13 = PDF p. 39) prints IH = 10.820 mm at all three zoom positions and 2ω = 88.92° at
the wide end (¶0251 defines IH as the image height and ω as the half angle of view), so the design covers the Four
Thirds corner (10.82 mm). The L3 rims — 4A at 11.0 mm (the 2026-05-11 pass set 18.5 mm; a later unlogged SD tweak cut
it to 11.0) and 5A at 9.6 mm — clipped the real chief ray (solved through the stop centre) at wide from 38.4°, leaving
the analysis field at 82% of the corner (8.86 mm). The traced wide corner chief ray (44.46°, the patent ω) needs
4A ≥ 13.66 mm and 5A ≥ 9.61 mm; the standard and tele stations already reached the corner. 4A takes floor + ~0.5 mm.
5A is capped at 9.65 mm: 9.67 mm fails the 5A→6 cross-gap sag check (6.61 mm against 6.599 mm allowed, at every zoom
position), the same air-gap limit the header already names as binding. L3 is a strong negative meniscus
(R 159.57 / 12.84), so 5A was not scaled with 4A. No figure measurement was used.

| Surface | Before | After | Justification |
|---|---|---|---|
| 4A | 11.0 | 14.2 | wide corner chief ray 13.66 mm + clearance |
| 5A | 9.6 | 9.65 | wide corner chief ray 9.61 mm; capped by the 5A→6 cross-gap check (9.66 mm is the last accepted value) |

The validator accepts the new values, and the surface probe finds no turnover on 4A out to 17.0 mm or on 5A out to
11.6 mm. The traced field at wide now reaches 44.46° and 10.82 mm, 100% of the corner (it was 38.4° / 8.86 mm, 82%),
with every rim clear (5A by 0.035 mm); the standard and tele stations stay at 100%. The image-circle floor still
reports nothing undersized. The new rim departures (4A 0.908 mm at 14.2 mm, 5A −8.2 µm at 9.65 mm) are not quoted in
the analysis, which is unchanged.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.2 → 0.25 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 25.0 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: printed close rows focus at 0.25 m; 0.2 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.2 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-11-14 — Published finite conjugates

Patent: US 2014/0139720 A1, Example 5.

| State (zoom/keyframe) | Field | Before | After | Paraxial offset (mm) | Offset (depths of focus) | Other reference (depths) | Verdict |
|---|---|---|---|---|---|---|---|
| 0/1 | `focus.conjugates` | absent | 250 mm, `image-plane` | -0.000539023 | -0.055001 | -36.306255 | consistent |
| 1/1 | `focus.conjugates` | absent | 250 mm, `image-plane` | -0.001319455 | -0.133898 | -116.299522 | consistent |
| 2/1 | `focus.conjugates` | absent | 250 mm, `image-plane` | -0.001296877 | -0.130716 | -361.013134 | consistent |

Source: US 2014/0139720 A1, Example 5, paragraph 0252 (PDF p. 35) and Focus data (PDF p. 39, printed p. 13): object to image distance 0.25 meter.

Distance-reference basis: `patent-defined`. The patent states: “the distance from the object point to the image point (i.e. object to image distance) is 0.25 meter.”

- State 0/1: D3=0.8433, D10=19.7674, D21=4.1419, D18=2.4446 mm. d18 infinity + 0.557 mm; d21 infinity - 0.557 mm, using the printed G4 imageward movement; zoom-only gaps unchanged.
- State 1/1: D3=3.1723, D10=6.3586, D21=8.1832, D18=9.8217 mm. d18 infinity + 1.565 mm; d21 infinity - 1.565 mm, using the printed G4 imageward movement; zoom-only gaps unchanged.
- State 2/1: D3=26.5044, D10=1.0555, D21=7.3242, D18=17.5045 mm. d18 infinity + 4.431 mm; d21 infinity - 4.431 mm, using the printed G4 imageward movement; zoom-only gaps unchanged.

Residuals retain the authored prescription and image plane. Every declared state already has its published-focus flag.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-31 — Production section

US20140139720 A1 Example 5 Fig. 5A–C. Original 12–40 PRO section is consistent with the intermediate panel, with conspicuous front meniscus separated from a stepped DSA/ED block, pink element beyond the stop gap, reduced green focus cell and larger rear pair. Preserve the patent 250 mm close station.

[Olympus lens guide, PDF p. 12](https://storage.googleapis.com/m.storage.refocus.store/manuals/olympus/olympus-12mm-f2-ed-msc-mzuiko-lens.pdf#page=12) · [Olympus lens catalog, PDF p. 9](https://m.media-amazon.com/images/I/C1JlWGLSzmS.pdf#page=9)

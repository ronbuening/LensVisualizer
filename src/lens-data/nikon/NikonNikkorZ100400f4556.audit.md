# Audit Log - NIKON NIKKOR Z 100-400mm f/4.5-5.6 VR S

Patent: JP2022-92388A, Example 1 (Numerical Example 1), Table 1.

## 2026-05-02 - Patent prescription and glass relabel audit

### Phase 1 - Glass corrections

The patent lists d-line refractive indices only; vd values remain catalog/code inferences. Exact catalog relabels were used where the stored nd/vd pair round-trips to the current Sellmeier catalog. Otherwise, a six-digit nd/vd code annotation preserves the inferred glass without resolving to an incorrect catalog entry.

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L6 / 10 | `glass` | `S-LAL18 (OHARA)` | `720502 - lanthanum crown (nd=1.720467, vd~50.2)` | Patent Table 1 row 10 gives nd=1.720467; S-LAL18 catalog nd=1.729157, so the old label resolved to the wrong glass. |
| L9 / 14 | `glass` | `S-LAH65V (OHARA)` | `855399 - high-index lanthanum (nd=1.854505, vd~39.9)` | Patent Table 1 row 14 gives nd=1.854505; S-LAH65V catalog nd=1.803999. |
| L10 / 16 | `glass` | `S-LAM60 (OHARA) \u2020` | `S-LAH97 (OHARA)` | Patent Table 1 row 16 gives nd=1.755000; current S-LAH97 catalog entry matches nd=1.755000 and vd=52.32. |
| L15 / 27 | `glass` | `S-LAH51 (OHARA)` | `S-NPH1 (OHARA)` | Patent Table 1 row 27 gives nd=1.808090; current S-NPH1 catalog entry matches nd=1.808095 and vd=22.76. |
| L16 / 29 | `glass` | `S-NPH2 (OHARA)` | `001255 - ultra-high-index dense flint (nd=2.00069, vd~25.5)` | Patent Table 1 row 29 gives nd=2.000690; S-NPH2 catalog nd=1.92286, so the old label resolved incorrectly. |
| L17 / 31 | `glass` | `S-BSM14 (OHARA)` | `553555 - borosilicate crown (nd=1.552981, vd~55.5)` | Patent Table 1 row 31 gives nd=1.552981; S-BSM14 catalog nd=1.603112. |
| L19 / 34 | `glass` | `S-PHM52 (OHARA)` | `603564 - medium crown (nd=1.60342, vd~56.4)` | Patent Table 1 row 34 gives nd=1.603420; S-PHM52 catalog nd=1.618000. |
| L20 / 36 | `glass` | `S-LAH58 (OHARA) \u2020` | `850323 - high-index lanthanum (nd=1.85026, vd~32.3)` | Patent Table 1 row 36 gives nd=1.850260; S-LAH58 catalog nd=1.882997. |
| L21 / 37 | `glass` | `S-LAM54 (OHARA)` | `S-LAL18 (OHARA)` | Patent Table 1 row 37 gives nd=1.729160; current S-LAL18 catalog entry matches nd=1.729157 and vd=54.68. |
| L22 / 39 | `glass` | `S-BSM71 (OHARA) \u2020` | `S-NBH5 (OHARA)` | Patent Table 1 row 39 gives nd=1.654115; current S-NBH5 catalog entry matches nd=1.654115 and vd=39.68. |
| L23 / 41 | `glass` | `S-LAH97 (OHARA)` | `903354 - ultra-high-index lanthanum (nd=1.90265, vd~35.4)` | Patent Table 1 row 41 gives nd=1.902650; current S-LAH97 catalog nd=1.755000, so the old label resolved incorrectly. |
| L25 / 45 | `glass` | `S-LAH63 (OHARA) \u2020` | `738493 - lanthanum crown (nd=1.738, vd~49.3)` | Patent Table 1 row 45 gives nd=1.738000; S-LAH63 catalog nd=1.804398. |

### Phase 2 - Retained-information audit

- Surfaces 1-48 were checked against JP2022-92388A Table 1; stored `R`, `d`, `nd`, and cemented/air `elemId` assignments match the patent table, with variable gaps represented by the corresponding `var` entries.
- Table 1 provides no semi-diameters; existing `sd` values remain geometric estimates as documented in the file header.
- `zoomPositions`, `focalLengthDesign`, `apertureDesign`, group focal lengths, and variable gaps match Table 1. The data file stores each `var` entry as `[wide, tele]` rows with `[infinity, close]` pairs, matching the renderer convention.
- Example 1 has no aspherical coefficient table; `asph: {}` remains correct.

### Phase 3 - Spectral / metadata enrichment

- No patent spectral line-index, vd, or partial-dispersion data was available to add.
- Existing top-level metadata already covered patent year, design focal lengths, design aperture, element/group counts, maker, and focus description.
- Regenerated catalog mismatch reports after relabeling; the lens no longer appears in `agent_docs/generated/catalog-mismatches.generated.md`.

### Phase 4 - Analysis sync

- Updated `NikonNikkorZ100400f4556.analysis.md` to replace stale S-FPL53 ED labels with S-FPL51.
- Updated the standard-glass table for L4, L6, L9, L10, L14-L17, L19-L23, and L25 so the prose matches the audited data file.
- Corrected the companion data-file reference in the analysis header.

## 2026-05-19 — Six-digit glass-code backfill review

Reviewed `patents/JP2022092388A.pdf`, Example 1 / Table 1. The remaining code-only rows checked in this pass were L9 / S14 (`855399`, nd=1.854505), L17 / S31 (`553555`, nd=1.552981), L19 / S34 (`603564`, nd=1.603420), L23 / S41 (`903354`, nd=1.902650), and L25 / S45 (`738493`, nd=1.738000).

Catalog-search disposition:

- Searched public Hikari/Nikon, OHARA, HOYA, SCHOTT, and refractiveindex.info-backed catalog data for each six-digit code and nd pair.
- No coefficient-backed exact matches were found for `855399`, `553555`, `603564`, `903354`, or `738493`.
- Existing labels were kept unresolved but reworded to say no exact public catalog match while preserving unbroken codes.

Changes made:

- Reworded the five unresolved labels in `NikonNikkorZ100400f4556.data.ts`.
- Updated `NikonNikkorZ100400f4556.analysis.md` to use the same “no exact public catalog match” disposition.

## 2026-05-31 - Catalog-mismatch second-batch recheck

Reviewed the local untracked file `patents/JP2022092388A.pdf`, Example 1 / Table 1.

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L8 / S13 | `glass` | `S-LAM3 (OHARA)` | `741526 - lanthanum crown...` | Table 1 row 13 gives nd=1.741000, but this patent table provides no vd column. The stored vd=52.6 is an inference, and no exact public catalog match was found, so the row is kept code-only instead of resolving to S-LAM3. |
| L18 / S32 | `glass` | `S-LAH99 (OHARA)` | `S-LAH98 (OHARA)` | Table 1 row 32 gives nd=1.953750. The stored inferred vd=32.3 round-trips to the current S-LAH98 / 954323 catalog entry; S-LAH99 resolves to nd=2.00100. |

Figure / SD check:

- Rendered Figure 1 from the local PDF, page 26. Figure 1 shows the wide and tele Example 1 sections.
- The patent does not publish semi-diameters. The stored SD profile visually follows the figure envelope: large front G1/G2 diameters, a narrower G3/G4 stop region, and a larger rear relay/cover-glass section. No SD edits were made.

## 2026-08-18 — Current-catalog equivalent backfill

- Re-rendered Example 1 / Table 1 from `patents/JP2022092388A.pdf`; rows 14, 31, and 41 confirm
  `nd = 1.854505`, `1.552981`, and `1.902650`, respectively. The table does not publish Abbe numbers.
- Assigned coefficient-backed optical equivalents that now exist in the runtime catalog: L9 uses L-LAH85V
  (catalog residuals `Δnd = -0.000510`, `Δνd = +0.478`), L17 uses J-KZFH4
  (`Δnd = +0.000001`, `Δνd = -0.430`), and L23 uses J-LASFH9
  (`Δnd = 0.000000`, `Δνd = +0.325`).
- The patent codes remain in each label and the production supplier remains unspecified. L19 (`603564`) and L25
  (`738493`) remain unresolved because the current catalog does not provide comparably strong equivalents.

## 2026-09-09 — First-added audit, lens36

Table1 pp14–15 and Figures1–2 p26 at600dpi reviewed. Removed filterelement26/source47–48; BF29.62→30.6748523207mm includes1.6/1.5168 equivalentair. Retained all source R/d/nd and four endpoint gapsets. Corrected D42 labelBF→D42, sourcezoomlabels103.09/388.17mm, sourceapertures4.58/5.76 (figuretele5.75 discrepancyrecorded), nearlabel0.75→0.98m from sourceD0+track. Corrected G6teletravelclaim0.4→30.999mm (relativeD38change0.382mm). All vdremaininferred; removed unsupportedED/SuperED/APD/chemistryclaims and qualifiedcataloglabels; L19/L25remainunresolved. Restored smallerrearopticalrimsS31–33=13.2,S34–35=13,S36–42=11.2mm, otherSDretained. Wrong-rotation screen andVRbracketover-read discarded. Surface/imagecircle and9-state nohidden-trimprobe pass. Productionbaseline inspected; localwide/tele∞/near plusmidzoom/midfocus, f32 andfocus/zoom motionchartscomplete. Three regressiontests pass. EFL103.08/91.84mm wide and388.15/158.38mm tele; mid161.89mm; midfocusmotion20.35mm, zoommotion50.00mm, f32stop4.60mm. Batch31–40gatespending.

Added the explicitly inferred zoom iris schedule from source station f-numbers; focus retains the current zoom iris. This corrects fixed-iris telephoto aperture mismatch without claiming a source physical-stop schedule. Regression verification passes.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Re-read Table 1 (PDF pp. 14–15, rows 46–48): surface 46 d = 29.620, filter FL surfaces 47–48 t = 1.600 mm,
  nd = 1.516800, surface 48 d = 0.000, fixed at every zoom/focus state. Surface 46 now stores the physical 29.62 mm and
  `rearPlates` holds FL with `gapAfterMm: 0`, replacing the folded 30.6748523207 mm.
- Table 1 prints nd only (no Abbe column for any surface), so the plate's νd = 64.1 is inferred as J-BK7A (Hikari,
  catalog 1.51680 / 64.13), matching how every element's νd is inferred; `resolveCompatibleGlass` accepts the label.
- Paraxial check against the previous data: EFL and defocus identical at wide/tele infinity and close focus (worst
  |Δ| 5e-15). Physical track grows by 0.545 mm (1.6 × (1 − 1/1.5168)) and now matches the 284.590 mm mechanical sum
  at tele; the rounded 0.98 m close-focus distance is unchanged.

## 2026-10-27 — Rim-cut figure review

Figure 1(a) (PDF p. 26, native 410 ppi raster) was read element by element for flat lands square to the axis at the
rims of concave faces, the shape `rimCutDepthMm` draws.

| Surface | Figure land (cap end ÷ element edge) | Cut depth | Cut radius | sd | Largest stated axial ray |
|---|---|---|---|---|---|
| 7 (L4 rear, R 57.457) | 0.963 | 7.23 mm | 27.90 mm | 29.0 | 22.86 mm |
| 12 (L7 rear, R 47.996) | 0.87 | 4.37 mm | 20.01 mm | 23.0 | 14.72 mm |

- Every other concave face (8, 13, 16, 24, 27, 30, 38, 41, 44) runs to its element edge in the figure; no cut.
- No cap reaches the stop plane at any zoom or focus state (surface 25 clears it by 2.72 mm, surface 27 by 10.69 mm).
- Both stations still trace the stated f/4.58 and f/5.76. Each cut clears every traced ray of the wide-open beams by
  its margin and clips none of them (beam rule below).

The beam rule (`validateRimCutBeams`) asks an inferred cut to clear the furthest traced ray of the wide-open beams by
the larger of 0.05 mm and 0.3 % of its radius, at every field, zoom and focus state, traced through the lens without
its inferred cuts. The beams are traced on the paraxial stops of #933 (EPD = F/N) with the rule's current search,
which follows each beam to the field where it vanishes, seeds from the stop and refines near cuts on the full
measurement. Both cuts pass at their figure positions:

- Surface 7: cut radius 27.9026 mm. The beams reach 25.1755 mm there (zoomT 0.15, focusT 0.6, 9.73°), a clearance
  of 2.7271 mm against a 0.0837 mm margin, 2.6434 mm spare.
- Surface 12: cut radius 20.0097 mm. The beams reach 17.7714 mm there (103.09 mm, focusT 0.75, 13.94°), a clearance
  of 2.2383 mm against a 0.0600 mm margin, 2.1783 mm spare.

Figure scale and land length: Figure 1(a) draws the wide end at infinity. Its S1–S46 vertex span is 1113 native px
for 203.369 mm, 5.473 px per lens mm. One native pixel at the cap end and at the edge moves q by ±(1 + q) / (edge px).

- 7: q 0.963 at a 158.7 px edge (29.0 mm), range 0.951–0.975. Land 1.0974 mm, over the 0.1 mm minimum.
- 12: q 0.87 at a 125.9 px edge (23.0 mm), range 0.855–0.885. Land 2.9903 mm, over the 0.1 mm minimum.


## 2026-10-29 — Rim-extension recheck

Re-read local `patents/JP2022092388A.pdf`, Figure 1(a), Example 1 wide/infinity, PDF p. 26, at 600 dpi,
rotated object-left. The published vertex span gives 5.473 native px/mm (1113 px / 203.369 mm). All
25 drawn glass elements, their shared boundaries and both halves were checked for a cap ending in an axial-normal
land. Faces 7 and 12 already carry the two resolved concave lands; the remaining curves run into their outer
edges. Small differences among estimated partner radii alone do not establish a land. No further extension or
cut is supported, and no clear aperture was widened to equalize element heights.

No prescription or drawing parameter changed. `audit:surface` passes, including the retained inferred-cut beam
rule; `audit:image-circle` reports 0 undersized / 0 skipped.


## 2026-10-29 — Glass-only reinspection

Re-read `patents/JP2022092388A.pdf`, Example 1 / Table 1, PDF pp. 14–15, including ¶0102's
explicit d-line (587.6 nm) convention. All 25 physical lens elements and the FL plate retain the printed nd.
The table contains no νd or partial-dispersion column: every retained νd is still a catalog/code inference,
not a new patent confirmation. No source C/F/g indices or APD measurements were manufactured.

| Media | Fresh verdict |
|---|---|
| L1–L18, L20–L24; FL | Printed nd retained; coordinate-compatible catalog spectral proxies retained (23/25 lens media plus FL) |
| L19 / source 34 | nd 1.603420 confirmed; inferred νd 56.4 and unresolved `603564` retained |
| L25 / source 45 | nd 1.738000 confirmed; inferred νd 49.3 and unresolved `738493` retained |

The two unresolved ordinary glasses have no coordinate-compatible row in the current catalog; similar nd alone
cannot justify changing νd or assigning a supplier. Existing ED/APD cautions and proxy wording remain accurate.
No lens-data or analysis correction was required.

Verification: `assertCatalogConsistent()` and fresh per-element `resolveCompatibleGlass` / compatibility checks pass.
The existing dispersion and glass-resolution-parity suites pass (2 files, 93 tests).

## 2026-11-14 — Published finite-conjugate certification

Patent: JP 2022-092388 A, Example 1.

| Zoom / keyframe | Field | Before | After | Source and paraxial residual |
|---|---|---|---|---|
| 0 / 1 | `focus.conjugates` | absent | 745.5 mm, `first-surface` | Example 1, Table 1 near wide/tele gaps (PDF p. 15), Figure 2(b)/(d), PDF p. 26; D0 = 745.5 mm. Image minus authored plane: -0.00938466497 mm (-0.378420464 diffraction depths); other reference: 187.887222 depths; consistent. |
| 1 / 1 | `focus.conjugates` | absent | 695.5 mm, `first-surface` | Example 1, Table 1 near wide/tele gaps (PDF p. 15), Figure 2(b)/(d), PDF p. 26; D0 = 695.5 mm. Image minus authored plane: -0.110699743 mm (-2.63505029 diffraction depths); other reference: 580.247451 depths; consistent. |

Reference basis: audit-resolved. The patent prints the distance without explicitly defining its reference; the first-surface interpretation is consistent and the image-plane interpretation is rejected by the conjugate audit.

The source gap columns match the authored keyframes. The declarations preserve all optical surfaces, gaps, rear plates and the authored image plane.

## 2026-12-31 - Design aperture at infinity

[JP 2022-092388 A](https://patents.google.com/patent/JP2022092388A/en), Example 1, Figure 2(a) and Table 1 (PDF p. 26).

Figure 2(a) gives the wide aperture of f/4.58. Table 1 (PDF p. 14) gives f/5.76 at the long end. The catalog had used that telephoto value for the wide-end comparison with the f/4.5 marking. Both modeled apertures and the optical prescription are unchanged. Axial trace at full aperture in station order gives f/4.580 (STO), f/5.760 (STO).

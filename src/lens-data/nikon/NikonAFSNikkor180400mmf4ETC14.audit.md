# Nikon AF-S NIKKOR 180-400mm f/4E TC1.4 FL ED VR — Patent Audit

**Audit date:** 2026-08-03  
**Patent:** WO 2019/131993 A1  
**Embodiment:** Second embodiment, Example 1  
**Figures:** Figure 7 (TC out) and Figure 9 (TC in)  
**Data files:** `NikonAFSNikkor180400mmf4ETC14.data.ts` and `NikonAFSNikkor180400mmf4ETC14TCIn.data.ts`

## Source and identity

Example 1 was checked against Tables 8–11 and the corresponding patent cross-sections. The TC-out file is the
published master-lens prescription; the hidden TC-in file uses Table 10's inserted eight-element converter and keeps
surfaces 1–45 identical as directed by the patent. The visible display name was corrected from `f/4 E` to Nikon's
official `f/4E` styling, and the hidden configuration follows the same styling.

## Semi-diameter audit

The patent does not tabulate clear apertures. Figure 7 (PDF page 88) and Figure 9 (PDF page 90) were rotated into the
optical-axis orientation and screened with the automated figure audit, then the affected rear groups were confirmed
on 300 dpi renders. Whole-figure median figure/data ratios were 1.081 for Figure 7 and 1.058 for Figure 9; dense
leaders contaminate much of the middle train, so only clean, repeatable deviations beyond the normal drawing-noise
window were changed.

| Configuration | Surfaces | Optical section | Before (mm) | After (mm) |
|---|---|---|---|---|
| TC out | 47 / 48 / 49 | L49 + L410 rear relay pair | 17.0 / 17.0 / 17.0 | 13.0 / 13.0 / 13.0 |
| TC in | 56 / 57 / 58 | Converter Lx7 + Lx8 cemented pair | 10.6 / 10.3 / 10.1 | 12.8 / 12.6 / 12.5 |
| TC in | 59 / 60 / 61 | L49 + L410 rear relay pair | 17.0 / 17.0 / 17.0 | 13.0 / 13.0 / 13.0 |

The two independent figures put the shared L49/L410 rim at 12.88–12.94 mm, so 13.0 mm replaces the oversized
17.0 mm envelope in both states. Figure 9 shows the final converter doublet near a 13 mm envelope. A larger
14.0 / 13.8 / 13.5 mm trial was rejected because Lx7 would have −0.801 mm edge thickness; the retained
12.8 / 12.6 / 12.5 mm envelope passes the full validator. The physical stop semi-diameter and all figure readings
inside the audit noise window were retained.

Both configurations report zero image-circle-floor failures after the changes.

## Glass audit

The patent publishes d-line index and Abbe number rather than production melt suppliers. Five named Hikari classes
in the prescription lacked catalog curves even though exact first-party data was available: J-SK12, J-LAK14,
J-LAK18, J-LASF016, and J-LASFH24. Their vendor power-series rows and six-digit codes were transcribed from the
Nikon/Hikari 2023-09-01 optical-glass workbook, expanding the catalog from 457 to 462 entries.

TC-out strict and trusted catalog coverage rises from 14/27 to 19/27 elements. TC-in rises from 19/35 to 25/35
because J-LAK18 occurs in the master lens and again in converter element Lx8. L17 and L21 were also corrected from
`catalog unresolved` wording to the already resolver-backed J-BK7 and HOYA TAFD33 equivalents; those label fixes do
not change the coverage count. The remaining code-only classes have no verified, tolerance-safe coefficient row and
remain explicitly unresolved.

The new J-LASFH24 row also resolves the previously reviewed `902253` element in the NIKKOR Z DX 50-250mm, raising
that lens from 15/16 to 16/16 strict and trusted coverage. Regenerated global coverage is 4993/5672 strict and
5004/5672 trusted, with zero catalog-coordinate mismatches.

## Retained sources

- WO 2019/131993 A1, Example 1, Tables 8–11, Figures 7–10.
- Nikon Imaging, official AF-S NIKKOR 180-400mm f/4E TC1.4 FL ED VR specifications.
- Nikon/Hikari Optical Glass Data workbook, 2023-09-01.

## 2026-08-07 — Remaining six-digit-code disposition audit

Visually rechecked Example 1, Tables 8 and 10 in local `patents/WO2019131993A1.pdf`, then cross-matched the patent coordinates against the official OHARA 2026-07-01, HOYA 2026-07-07, and HIKARI catalog files. No row below has a candidate inside both runtime tolerances (`Δnd ≤ 0.0001`, `Δνd ≤ 0.15`), so the code-based fallbacks remain intentional rather than unreviewed opportunities.

| Code | Patent coordinate | Disposition |
|---|---:|---|
| 804238 | 1.80379 / 23.82 | No tolerance-safe official catalog row |
| 815233 | 1.81511 / 23.33 | No tolerance-safe official catalog row |
| 633315 | 1.63288 / 31.50 | No tolerance-safe official catalog row |
| 726548 | 1.72567 / 54.80 | No tolerance-safe official catalog row |
| 690570 | 1.68991 / 56.97 | No tolerance-safe official catalog row |
| 819287 | 1.81945 / 28.67 | No tolerance-safe official catalog row |
| 806418 | 1.80592 / 41.79 | No tolerance-safe official catalog row |
| 627376 | 1.62730 / 37.62 | No tolerance-safe official catalog row |
| 786406 | 1.78605 / 40.63 | No tolerance-safe official catalog row; TC-engaged variant only |

The visible and TC-engaged prescriptions retain their authored labels and patent coordinates. No geometry or optical constants changed.

## 2026-09-24 — Optical filters FL1 and FL2 at their printed positions

- ¶0254 (PDF p. 57) places optical filter FL1 inside G4D between the L49+L410 pair and L411, and FL2 between G4 and the
  image plane. Table 8 (PDF pp. 59–62) prints FL1 at surfaces 50–51 (1.500 mm, 1.51680 / 63.88) with 6.500 mm of air
  either side, and FL2 at surfaces 57–58 (2.000 mm, same glass) after 10.827 mm + a same-index dummy plane + 40.582 mm,
  followed by 0.114 mm to the image.
- Nikon's user's manual says a filter must be inserted in the slip-in holder (40.5 mm NC filter supplied). FL1 is the
  slip-in position ahead of the last lens elements, so it is now two flat surfaces plus a drawn `Plane-Parallel Plate`
  (sd 15.5 mm, never tighter than its neighbours L410 13.0 / L411 15.5), not counted in elementCount; L411/L412 ids move
  to 27/28. FL2 is `rearPlates` (J-BK7 catalog equivalent) with surface 55 storing 51.409 mm to it.
- EFL and paraxial defocus are identical at every zoom station and focus keyframe. Physical track grows by 1.192511 mm to
  392.285 / 392.285 / 392.284 mm, the sums of the printed spacings. Recomputed Dc/Σ4 = 41.203 / 117.219 = 0.351505
  (patent 0.352; the old folded value was 0.353044). The 2.0 m close solve now images at 2.001193 m physical, with
  unchanged magnifications.

## 2026-10-08 - dPgF moved to the engine's normal line

- Read local `patents/WO2019131993A1.pdf` (image-only scan, 96 pages; printed page = PDF page − 2). ¶0155–0158
  (PDF p. 32) define θgF ≡ (ng − nF)/(nF − nC) and the patent's deviation from its own normal line,
  ΔθgF = θgF − (0.648327 − 0.0018024·νd), for condition (2-11); ¶0162 (PDF p. 33) repeats the same formula for
  condition (2-12).
- Table 8 (PDF pp. 59–62) has columns m, r, d, nd, νd only; the patent prints no θgF column. The only
  partial-dispersion figures for Example 1 are the Table 11 deviations (PDF pp. 65–66, values on p. 66):
  ΔθgF1 = 0.0649, 0.0391 (the two G1A positives listed from the object side per ¶0268, so L11 and L12) and
  ΔθgF2 = 0.0649 (L11).
- The file had copied those two deviations straight into `dPgF`. The engine rebuilds ng from `dPgF` against
  0.6438 − 0.001682·νd, so each value is now the θgF recovered from the patent's deviation
  (θgF = ΔθgF + 0.648327 − 0.0018024·νd) minus the engine's line at the element's stored νd. The two lines differ by
  0.004527 − 0.0001204·νd.

| Element | νd | Patent ΔθgF (Table 11) | Recovered θgF | Stored before | Stored after |
|---|---:|---:|---:|---:|---:|
| L11 | 95.23 | +0.0649 | 0.541584 | +0.0649 | +0.057961 |
| L12 | 82.57 | +0.0391 | 0.538603 | +0.0391 | +0.033686 |

- Converting the stored values back to the patent's line returns 0.0649 and 0.0391, so the condition (2-11) and (2-12)
  rows in the analysis are unchanged and stay labelled as the patent's ΔθgF.
- L12's recovered θgF (0.5386) matches the Hikari J-FKH1 catalog figure (0.5386, engine-line +0.033679). L11's
  recovered θgF (0.5416) sits 0.0029 above the repository's CaF2 curve (0.5387); the patent's printed deviation decides
  and nothing was fitted to the catalog.
- Left: nothing in this file. No other element carries `dPgF` and none was added; no element is e-line referenced and
  none authors nC/nF/ng. The TC-engaged file is a separate data file with its own audit log and was not edited in this
  pass.
- nd, νd, glass labels, `apd` tags and surfaces are untouched. The two `apdNote` strings now quote the patent's
  deviation on the patent's line, the recovered θgF and the runtime value; a header note in the data file names both
  lines; the analysis now labels 0.0649 and 0.0391 as the patent's ΔθgF and states what the file stores.

## 2026-10-29 — Fresh F-mount source, rim, and glass reinspection

- Directly inspected original image-based `patents/WO2019131993A1.pdf`: second-embodiment Example 1 Fig. 7 on PDF p. 88 at 600 dpi (front and complete segmented section crops); Table 8 on pp. 59–62, Table 11 on p. 66, and partial-dispersion definitions on pp. 32–33. Every convex/concave face and cemented boundary was checked. No resolved air-facing concave-end land justifies a new cut or height extension; existing clear caps remain. L14/L15 and the rear compound diameter steps cannot be replicated by adding an air-facing feature at their cemented interfaces. No optical geometry or gap-sag constraint is changed.
- Freshly checked all **27 powered-element nd/vd pairs**, plus drawn FL1 and rear FL2 independently. Source d-line convention is explicit on p. 59. All coordinates are retained. Actual Table 11 deviations +0.0649 (L11) and +0.0391 (L12) use `θgF − (0.648327 − 0.0018024νd)`; recovered ratios converted to engine `0.6438 − 0.001682νd` reproduce stored `dPgF` +0.057961/+0.033686 after rounding. Those source-backed APD constraints remain; no unsourced line indices or extra anomaly overrides are added.
- Current compatible curves cover 19/27 powered elements, plus FL1 and FL2 separately (20/28 drawn media). L23, L43, L44, L45, L47, L48, L49, and L410 remain unresolved at source coordinates. Catalog names and FL1/FL2 are explicitly qualified as current proxies with production supplier unasserted; public analysis now gives actual current coverage. The reconstructed 2 m focus and physical filter spacings retain their existing qualifications.
- Full current catalog inspection found no strict coordinate match for the unresolved media. L23/L49/L410 have only looser nonidentical candidates (e.g. L49 LAH53 differs by about 0.000178 in index and −0.8415 in Abbe number), so no source coordinate or unresolved label is changed merely to force coverage.
- Actual verification: focused surface audit passes; image-circle audit checks all three candidates with zero undersized/skipped. Native SVG output was inspected at nine focus/zoom states per lens (27 total), with zero renderer trims. Current resolver/catalog consistency passes; the shared dispersion and partial-dispersion suites pass 93 tests. No clear-cap change required an aperture recalibration.

## 2026-12-22 — Multiple including S56, retain

WO 2019/131993 A1, Table 8. Table 8 describes the converter-out configuration. The omitted same-index rows,
including S56 before FL2, have no identified stop edges. Probe the internal spaces and the final air interval
separately. Preserve FL2.

Wide-open exact traces on a 24 × 24 pupil grid. Loss is the largest extra rejection among passing
off-axis cells at either illustrative radius. The existing transcription supplies no measured openings.

| Test location | Peak axial / all rays, mm | Trial radii, mm | Extra loss, % |
| --- | ---: | ---: | ---: |
| 50% of gap after S9 | 30.50 / 32.62 | 31.42 / 32.94 | 13.6 / 0.0 |
| 50% of gap after S15 | 20.60 / 20.60 | 21.22 / 22.25 | 0.0 / 0.0 |
| 50% of gap after S28 | 17.86 / 17.90 | 18.40 / 19.29 | 0.0 / 0.0 |
| 50% of gap after S39 | 16.19 / 16.19 | 16.68 / 17.49 | 0.0 / 0.0 |
| 50% of gap after S45 | 14.60 / 14.60 | 15.04 / 15.77 | 0.0 / 0.0 |
| 50% of gap after S55 | 3.33 / 17.15 | 17.21 / 18.04 | 0.0 / 0.0 |

## 2026-12-24 — Published zoom stations

- Source read: `patents/WO2019131993A1.pdf`, Table 8, PDF pages 59 and 62.
- The source tabulates all three infinity states. The focal lengths match (183.6 / 300 / 392 mm).
- The zoom gap after S23 matches the print at every station.
- The spacings are in Table 9. The gap after S15 is D1 (2.000 / 26.918 / 35.309 mm) plus a constant 0.100 mm, and the
  gap after S28 is D3 (9.648 / 8.208 / 17.235 mm) plus a constant 2.600 mm.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

# Audit Log - Canon RF 28-70mm f/2L USM

Patent: JP 2020-118807 A, Example A

## 2026-05-19 - Glass relabel + catalog additions

### Phase 1 - Glass corrections

| Element / surface | Field   | Before            | After                           | Justification                                                                      |
| ----------------- | ------- | ----------------- | ------------------------------- | ---------------------------------------------------------------------------------- |
| L4 / S6A          | `glass` | `S-LAM54 (OHARA)` | `769493 - MC-TAF101-100 (HOYA)` | Patent nd/vd is 1.76902 / 49.3; refractiveindex.info/HOYA gives exact code 769493. |
| L8 / S12          | `glass` | `S-LAH60 (OHARA)` | `TAFD30 (HOYA)`                 | Patent nd/vd is 1.88300 / 40.8; TAFD30 is exact.                                   |
| L11 / S19         | `glass` | `S-NBH8 (OHARA)`  | `S-NBH53V (OHARA)`              | Patent nd/vd is 1.73800 / 32.3; S-NBH53V is catalog-consistent.                    |
| L16 / S27         | `glass` | `S-NBH56 (OHARA)` | `NBFD15 (HOYA)`                 | Patent nd/vd is 1.80610 / 33.3; refractiveindex.info/HOYA gives exact code 806333. |
| L17 / S29A        | `glass` | `S-LAH66 (OHARA)` | `L-LAH85V (OHARA)`              | Patent nd/vd is 1.85400 / 40.4; Ohara L-LAH85V is exact via refractiveindex.info.  |
| L19 / S32         | `glass` | `S-NPH2 (OHARA)`  | `TAFD55 (HOYA)`                 | Patent nd/vd is 2.00100 / 29.1; TAFD55 is exact.                                   |

### Phase 2 - Retained-information audit

- Spot-checked flagged rows against Example A; stored nd/vd values match the patent table.
- No radius, spacing, zoom, or asphere edits were needed in this scoped glass pass.

### Phase 3 - Spectral / metadata enrichment

- Added `MC-TAF101-100`, `NBFD15`, and `L-LAH85V` catalog entries so patent-code rows resolve via catalog data.

### Phase 4 - Analysis sync

- Updated the companion analysis glass table, asphere notes, and element narratives for the relabeled elements.

## 2026-05-31 — M-TAFD305 catalog side-effect cleanup

### Context

- The Sigma patent audit added coefficient-backed HOYA `M-TAFD305` to the glass catalog.
- This Canon L5 row is 764/485 and resolves exactly to OHARA `S-LAH96`; it is not the modern HOYA 851/401 `M-TAFD305` row.

### Glass corrections

| Element / surface | Before             | After                     | Disposition                                      |
| ----------------- | ------------------ | ------------------------- | ------------------------------------------------ |
| L5 / S8           | `M-TAFD305 (HOYA)` | `S-LAH96 (OHARA, 764485)` | Exact catalog match for nd = 1.76385, vd = 48.5. |

### Analysis sync

- Updated the glass summary, D2 discussion, and correction note to use `S-LAH96`.

## 2026-07-29 - Remaining catalog-mismatch audit

- Rechecked JP 2020-118807 A Example A surface 9: `R=26.487`, `d=8.15`, `nd=1.85478`, and `νd=24.8` match the data file.
- Relabeled L6 from `S-NPH5` to OHARA `S-NBH56`, the exact 855248 row. Removed the former unsupported phosphate/APD wording because the patent publishes no partial-dispersion value for this element.
- Synchronized the glass table and D2 narrative. No prescription geometry changed.

## 2026-09-23 — First-added diagram audit, lens 72

### Source and scope

- Local PDF `patents/JP2020118807A.pdf` (JP 2020-118807 A, Canon Inc., inventor 木村 公平 / Kohei Kimura, filed
  2019-01-22, published 2020-08-06). Pages used: 1 (front page), 16 (asphere formula, start of Example A), 17–18
  (Example A surface, asphere, general and zoom-group data), 29 (Fig. 1 wide-angle section with movement arrows; Fig. 2
  aberrations). Text layer is the clean JPO layer; every row was confirmed on the rendered pages.
- Example A of the main optical system is stored. It matches the production RF 28-70mm F2 L USM: 19 elements / 13
  groups, 4 aspherical elements with 5 aspherical surfaces (S6, S13, S18, S30, S31), one νd 94.7 and two νd 81.5
  elements, f = 28.90–67.90 mm, FNO 2.06 constant, Y = 21.64 mm.

### Re-verified and retained

- All 34 surface rows (R, d, nd, νd), the stop at S14, the AP flare-cut plane S22 (d = −2.59 mm, folded into d 21), and
  all five asphere coefficient sets match the patent. The printed formula uses the standard (1 + K) conic with an A2
  term; every K = 0 and no A2 is listed, so there is no K/κ ambiguity and the surfaces are spherical-base polynomials.
- Zoom gaps d 5 / d 13 / d 21 match the patent table at all three stations (d 21 stored as patent − 2.59).
- Computed EFL 28.898 / 50.009 / 67.921 mm against the patent's 28.90 / 50.00 / 67.90 mm. Group focal lengths agree with
  the published +104.99 / −19.17 / +47.05 / +44.67 mm.
- Patent metadata (number, kind code, author, assignee, year), element count, group count, mount and format ids are
  correct. All 19 glass labels resolve to exact catalog matches for the patent nd/νd pairs.
- Element `type` strings agree with the R signs except L17 (below).

### Changes

| Item                           | Before                                              | After                                                                                 | Evidence                                                                                                                                                                                                                   |
| ------------------------------ | --------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rear gap (var "34", was "33")  | 19.71 / 28.93 / 34.37 (physical CG + d 36 added)    | 19.04 / 28.26 / 33.70                                                                 | Repo convention folds the CG as t/n: d 34 + 1.96/1.51633 + 2.75. Paraxial defocus drops from +0.66 mm to −0.01 / −0.02 / −0.03 mm; lens length now 157.50 / 170.59 / 179.04 against the patent's 157.51 / 170.61 / 179.07. |
| Surface labels after the AP    | "22"–"33", "29A", "30A" (patent − 1)                | "23"–"34", "30A", "31A"                                                               | Patent numbering; the analysis already cited S30/S31 for L17. `var`, `varLabels`, `groups`, `doublets` and `asph` keys follow.                                                                                             |
| `nominalFno`                   | 2.0                                                 | 2.06                                                                                  | Patent FNO 2.06 at all stations.                                                                                                                                                                                           |
| Aperture model                 | fixed iris                                          | `zoomApertureModel: "from-nominal-fno"`                                               | The stop moves with G3 and FNO is constant, so the iris must change; no iris diameters are published. Inferred iris radii 13.55 / 15.55 / 16.91 mm.                                                                        |
| `fstopSeries` / `maxFstop`     | [2, …, 22] / default 16                             | [2.06, 2.8, …, 22] / 22                                                               | Series starts at the reachable nominal f-number; production minimum aperture f/22.                                                                                                                                         |
| STO sd                         | 16.0                                                | 17.0                                                                                  | Tele f/2.06 real-ray iris radius is 16.9 mm; 16.0 was undersized.                                                                                                                                                          |
| S15 / S16 sd                   | 17.0 / 18.0                                         | 18.9 / 18.9                                                                           | Were CLIPS-AXIAL (tele axial beam 18.16 / 18.26 mm); Fig. 1 shows L9 at 18.9 mm.                                                                                                                                           |
| S1 / S2 sd                     | 44.5 / 44.0                                         | 39.3 / 36.1                                                                           | Fig. 1: front doublet rim 39.2 mm, cemented junction 36.1 mm (S2 was 22 % over the figure; S1 moved with it for a coherent L1). Wide chief ray at S1 is 35.5–36.2 mm.                                                      |
| S7 sd                          | 18.5                                                | 16.0                                                                                  | Fig. 1 reads 15.1 mm (stored was 23 % over). Set 0.9 mm above the figure so the engine's paraxial wide half-field stays at 37.1° (15.1 would cut it to 35.5°, below the patent's 36.82°).                                  |
| S20 sd                         | 19.2                                                | 15.9                                                                                  | Fig. 1 D4 junction 15.9 mm (−17 %); tele axial beam is 15.68 mm.                                                                                                                                                           |
| L13 S23 / S24 sd               | 19.2 / 20.0                                         | 16.9 / 16.9                                                                           | Fig. 1 rim 16.9 mm (−14 % / −18 %).                                                                                                                                                                                        |
| L14 S25 / S26 sd               | 20.0 / 18.45                                        | 16.5 / 16.5                                                                           | Fig. 1 rim 16.5 mm (−21 % / −12 %).                                                                                                                                                                                        |
| D5 S27 / S28 / S29 sd          | 18.6 / 17.8 / 17.2                                  | 15.5 / 15.5 / 13.8                                                                    | Fig. 1 outer rim 15.5 mm, S29 edge 13.8 mm (−20 % / −15 % / −25 %).                                                                                                                                                        |
| D6 S32 / S33 / S34 sd          | 18.6 / 19.8 / 20.8                                  | 15.4 / 18.4 / 18.4                                                                    | Fig. 1: S32 edge 14.8 mm (−26 %), L19 rim 18.4 mm. S32 set 0.6 mm above the figure to keep the paraxial half-field above 36.82°.                                                                                           |
| Element `fl`                   | thin-lens values (e.g. L3 121.5, L7 71.5, L10 35.8) | thick-lens values from the prescription (L3 117.3, L7 66.1, L10 37.0; all 19 updated) | Paraxial thick-lens trace of each element.                                                                                                                                                                                 |
| L17 `type`                     | Neg. Meniscus (2× Asph)                             | Biconcave Neg. (2× Asph)                                                              | R1 = −1000, R2 = +119.129: both surfaces concave.                                                                                                                                                                          |
| `apd` L12 / L13 / L15          | "patent"                                            | "inferred"                                                                            | The patent never labels any element UD or anomalous; the class is inferred from the catalog glass.                                                                                                                         |
| `apd` L19                      | "inferred" ("heavy phosphate flint")                | false                                                                                 | TAFD55 is a lanthanum dense flint; catalog θgF 0.5986 sits only ≈ +0.004 above the normal line.                                                                                                                            |
| Focus description / G3 naming  | "Inner focusing via Group 3 (probable)"             | Focusing group not identified in the patent                                           | Claim 16 and ¶0039 mention the main system's focusing lens only generically; the former "paragraph 16" citation was claim 16 and did not identify G3.                                                                      |
| Header / analysis group motion | "G1 fixed; all groups move rearward"                | G1 +21.6 mm, G2 ≈ −4 mm (slight reversal), G3 +9.6 mm, G4 +14.7 mm toward the object  | Derived from the gap table with the image fixed; matches the Fig. 1 arrows (L1, L3, L4 toward the object, L2 toward the image).                                                                                            |

Figure method: Fig. 1 (axis vertical, object at the bottom) profiled at 400 dpi (native raster); scale 8.70 px/mm from
the S1–S34 wide-angle vertex spacing (138.46 mm = 1205 px), confirmed by the drawn axial beam at SP (13.8 mm against a
13.5 mm traced iris) and by the vertex crossings of every surface. Rims were read on the left side, inside the group
brackets; S6, S8–S13, S17–S19, S21, S30–S31 and S3–S5 lie within ~15 % of the figure and were kept.

Analysis sync: rewrote §2.2 (zoom motion with derived group travel), §2.3 (focus group unknown), §8.2–8.5 (air-equivalent
cover glass, figure-based semi-diameters, inferred iris schedule, focus limitation); corrected L3's glass (S-LAH66, not
S-LAH55V), S-FSL5 described as a fluor crown, every element/doublet focal length, L17's shape, L17 rim departures,
the AP position ("near the primary image plane" was wrong), and the last-surface-to-sensor distance (≈20–34 mm).

### Checks on the result

- Surface validator: no validation errors. Image-circle floor: 0 undersized.
- Real-ray trace at f/2.06: no CLIPS-AXIAL or BLOCKS-CHIEF at any station; the 21.64 mm image height is reached at
  ω = 37.37° / 23.03° / 17.28° (patent paraxial ω 36.82° / 23.40° / 17.67°; the differences are the −1.3 % wide and
  +3 % tele distortion). Corner bundles at wide are strongly vignetted at G1 and G4, consistent with the patent figure.
- Engine: FOPEN 2.06 at every station, iris radii 13.55 / 15.55 / 16.91 mm, wide half-field 37.07°.
- Glass check: 19 / 19 exact catalog matches.
- Live local page: wide, mid and tele diagrams render with the front doublet in proportion to the rear groups, as in
  Fig. 1; the zoom-motion overlay shows G1 advancing 21.5 mm, G2 retreating slightly and G3/G4 advancing. The
  off-axis ray toggle was not exercised (headless screenshots cannot click).

### Open limitations

- No close-focus data in the patent; the focus slider stays disabled and the focusing group is unknown.
- Semi-diameters are figure measurements (about ±0.3 mm) or earlier ray-trace estimates; the patent lists none.
- The iris schedule is inferred from the nominal f-number, not published.

## 2026-09-23 — Cover glass modeled as `rearPlates`

- Replaced the air-equivalent fold with the patent's physical rear stack: D34 = 15.00 / 24.22 / 29.66 mm (Example A
  table), then `rearPlates` CG 1.96 mm, nd 1.51633, νd 64.1 (S-BSL7 class), and d 36 = 2.75 mm. The plate is traced by
  every analysis and hidden from the diagram and element lists.
- Paraxial check against the previous data: EFL identical; defocus changes by +0.0026 mm at every station, which is the
  rounding in the old stored 19.04 / 28.26 / 33.70 mm (exact fold 19.0426 / 28.2626 / 33.7026 mm). Physical track grows
  by 1.96 × (1 − 1/1.51633) = 0.667 mm plus that rounding.

## 2026-10-30 — Native cap/shoulder follow-up and complete medium qualification

Preserved completed 2026-09-23 original shape/glass/physical-CG coverage and the actual 2026-05-19/05-31/07-29 material dates. Reopened reproducible cap/shoulder defects and prior paraxial-estimator allowances against the same `patents/JP2020118807A.pdf`, Example A main optical system (not converter Examples 1–5). Direct original source: definitions at ¶0090, PDF p. 15, equation at ¶0094–0096, p. 16, source rows/aspheres/general data pp. 16–18, Fig. 1/Fig. 2, p. 29. All 36 original planes accounted for: 33 authored rows, physical CG 35–36 via rearPlates, mechanical AP 22 omitted with its −2.59 gap folded into D21. Every source R/d, five aspheres, source station and disabled-focus control stays unchanged.

| Inferred clear cap | Before mm | Adopted mm |
| ------------------ | --------: | ---------: |
| 3                  |        38 |       39.3 |
| 4                  |        32 |       33.4 |
| 5                  |      30.8 |       33.4 |
| 6A                 |      22.8 |         21 |
| 7                  |        16 |       15.1 |
| 9                  |      16.1 |      15.15 |
| 10                 |      16.5 |      15.15 |
| 11                 |      16.7 |      15.75 |
| 12                 |     16.25 |      14.25 |
| 13A                |      16.8 |      15.75 |
| 19                 |        19 |       17.5 |
| 21                 |      18.8 |       17.5 |
| 32                 |      15.4 |       14.8 |

Free-end shoulders: S7 clear 15.1/outer 21.0, S29 clear 13.8/outer 15.5, S32 clear 14.8/outer 18.4. These resolve native free-air steps; no bonded interface land or disconnected wing is invented. S7/S32 no longer retain the old paraxial-estimator allowances; actual source-height chiefs still clear. Fig. 1 is 1182×1796 at native 400 ppi; about 1205 px / 138.46 mm gives 8.70 px/mm, practical ±0.6 mm uncertainty. Vector-table renders 180 dpi are reading aids, not higher native figure resolution. Excluded rays, leaders, brackets and mechanical stop/image-plane ink. Small ambiguous caps remain retained.

Rejected drawing-height L17 clear 15.5/15.5 trial: S29–S30A intrusion 4.209 exceeds physical 3.840 and guard 3.456; S31A–S32 intrusion 3.253 exceeds guard 3.078 in physical 3.420 mm. Keep prior L17 clear 13.7/14.5 with its contour constraint. No unsupported aspheric shoulder is added. Rejected S8 clear 15.15 trial: S7 land 8.962 exceeds guard 8.604 in physical 9.560; keep 14.8 within native uncertainty. All guards and source R/d remain unchanged. Unequal curved bonded caps do not reproduce every flat blank margin; no opaque interfaces/equal-height blocks are introduced.

All 20 media checked (19 drawn elements plus physical CG): explicit d reference at 587.56 nm, F 486.13/C 656.27/g 435.84. Every numerical pair and all 20 compatible curves are unchanged and publicly qualified as proxies; supplier/melt/chemistry/process unspecified. No source individual line indices/partials or active overrides exist; zero numeric override removal. APD stays inferred, not patent-designated. CG remains 1.96 mm at 1.51633/64.1 with post-air 2.75 and physical pre-gaps 15/24.22/29.66. Its unreported aperture remains generated non-clipping; no production plate-edge claim. AP flare vignetting is unmodeled.

The native Eq. 1 raster prints numerator 1/R without H², plus A2H². No selected coefficient list on pp. 17–18 publishes A2, and prose defines A4 onward. Retain the existing standard H²/R base and absent-A2-as-zero convention; source dimensions, zero vertex displacement and independently matching group powers support that qualified interpretation. No nonzero A2, R/K/coefficient correction or optical fit is made. The printed-equation issue is separately recorded in source.errata, superseding the old literal-standard-equation claim without re-dating its history.

Surface/image-circle checks pass; 65/65 infinity aperture/field checks pass. Geometry-identical clone difference 0; all 1,365 contour states have 19 connected/closed/finite paths, zero renderer trim. Actual final SVGs compared with native Fig. 1; physical CG traced/hidden. Focus 0→1 has zero position/iris change, so no actual finite-focus coverage is claimed. Current iris 13.202218/14.889121/15.968497 gives paraxial F2.06; real collimated 2.110866/2.144038/2.166898 is distinct from old nominal-input stop heights 13.545413/15.554651/16.905398.

Collimated 65 × 3 × 97 grid: 18,915 rays, axial/chief clear, 2,779 ordinary clips, 659 bounded cap misses (609 first/50 next), zero seed/unexplained/unaimed failures. Source 21.64 endpoint grid: 873 rays, axial/chief clear, 131 clips, 28 bounded misses (24 first/four next). Worst illustrative post-CG infinity residual −0.451194 mm at zoom 0.265625 retained. Source fidelity, sampled runtime and production correlation remain separate; L17/bonded-margin, AP/CG-aperture, finite-focus and material limitations are public in the [analysis](CanonRF2870mmf2L.analysis.md).

## 2026-12-22 — S22, defer

JP 2020-118807 A, Example A. AP is a flare diaphragm. The recorded Figure 1 tips at 450 and 702–703 px about
576 at 8.70 px/mm support 14.5 ± 0.6 mm at wide. The −2.59 mm interval puts it beyond the S23 vertex, so only
the air crossings count. At 90% field, lower 30 lp/mm rises .489 → .548 at wide and .472 → .507 at 50 mm. At
tele the same mask rejects 24/448 axial cells. Holding the original +51.681 µm focus gives .573 → .673 there,
versus .677 after refocusing. A 15.1 mm opening clears the sampled tele axis. Require a tele dimension or
mechanical schedule before applying the wide estimate.

The wide-end 14.5 mm trial at infinity changes the 21.63 mm corner pupil fraction from 0.445 to 0.413 and
relative illumination from 0.304 to 0.284. These are wide-open sensitivities. The positions come from the
existing transcription or section readings. No fresh scan measurement was available.

## 2026-12-22 — S22 source check

[JP 2020-118807 A](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=JP002020118807A), Fig. 1
and Example A (printed pp. 17, 29). AP about 14.5 mm at wide. D22 is −2.59 mm. AP follows S23 on L4, crossing
the vertex but clear of the tip of the glass. In a 420 px wide crop the opposed tips are about 174 px apart.
The S23–34 span is 223 px for 37.13 mm. Allow ±0.6 mm and unknown zoom variation. The 14.5 mm trial rejects 24
of 448 axial cells at tele. A single wide section cannot establish the schedule.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP2020118807A.pdf`, Example A, PDF page 18.
- The source tabulates all three infinity states. The focal lengths match (28.9 / 50 / 67.9 mm).
- The zoom gaps after S5, S13A and S34 match the print at every station.
- The gap after S21 is the printed spacing less a constant 2.590 mm.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

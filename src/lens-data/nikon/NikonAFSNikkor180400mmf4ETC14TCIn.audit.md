# Audit Log — Nikon AF-S NIKKOR 180-400mm f/4E TC1.4 FL ED VR, TC Engaged

Patent: WO 2019/131993 A1, Example 1, Table 10

## 2026-08-07 — Remaining six-digit-code disposition audit

Visually rechecked Table 10 in local `patents/WO2019131993A1.pdf`, then cross-matched the patent coordinates against the official OHARA 2026-07-01, HOYA 2026-07-07, and HIKARI catalog files. No row below has a candidate inside both runtime tolerances (`Δnd ≤ 0.0001`, `Δνd ≤ 0.15`), so the code-based fallbacks remain intentional rather than unreviewed opportunities.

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

The TC-engaged prescription retains its authored labels and patent coordinates. No geometry or optical constants changed. The shared base-design audit records the same review for the native optical path.

## 2026-08-21 — Hikari catalog follow-up

- Added Hikari's first-party J-LASFH6 curve, allowing the existing explicit J-LASFH6 element to resolve by name.
- Code-only `806333` resolution continues to prefer the established NBFD15 row; no prescription coordinate changed.

## 2026-09-24 — Optical filters FL1 and FL2 at their printed positions

- Table 10 (PDF pp. 63–64) prints FL1 at surfaces 62–63 (1.500 mm, 1.51680 / 63.88, 6.500 mm of air either side) and FL2
  at surfaces 69–70 (2.000 mm) after 10.827 mm + a same-index dummy plane + 40.582 mm, then 0.100 mm to the image.
- FL1 is now drawn as a `Plane-Parallel Plate` (sd 15.5 mm, not counted in elementCount; L411/L412 ids move to 35/36) and
  FL2 is `rearPlates` with surface 67 storing 51.409 mm to it, matching the converter-out file and Nikon's
  filter-must-be-inserted slip-in holder instruction.
- EFL and paraxial defocus are identical at every zoom station and focus keyframe. Physical track grows by 1.192511 mm to
  392.272 / 392.272 / 392.271 mm; the close keyframes image at 2.001193 m physical with unchanged magnifications.

## 2026-10-08 - dPgF moved to the engine's normal line

- Read local `patents/WO2019131993A1.pdf` (image-only scan, 96 pages; printed page = PDF page − 2). The patent defines
  its deviation as ΔθgF = θgF − (0.648327 − 0.0018024·νd), with θgF = (ng − nF)/(nF − nC): ¶0155–0158 and ¶0162 for
  conditions (2-11) and (2-12) on PDF pp. 32–33, and the same formula for the first embodiment in ¶0067–0070 and ¶0074
  on PDF pp. 17–18.
- The lens tables print only nd and νd (Table 8, PDF pp. 59–62, for surfaces 1–45; Table 10, PDF pp. 63–64). No θgF
  column exists. The only partial-dispersion figures are the Table 11 deviations on PDF pp. 65–66:
  ΔθgF1 = 0.0649, 0.0391 (the two G1A positives, object side first, so L11 and L12) and ΔθgF2 = 0.0649 (L11).
- Both stored `dPgF` values were those deviations copied straight into the field. The engine rebuilds ng from `dPgF`
  against 0.6438 − 0.001682·νd, so each value is now the θgF recovered from the patent's deviation
  (θgF = ΔθgF + 0.648327 − 0.0018024·νd) minus the engine's line at the element's stored νd. The two lines differ by
  0.004527 − 0.0001204·νd.

| Element | νd | Patent ΔθgF (Table 11) | Recovered θgF | Stored before | Stored after |
|---|---:|---:|---:|---:|---:|
| L11 | 95.23 | +0.0649 | 0.541584 | +0.0649 | +0.057961 |
| L12 | 82.57 | +0.0391 | 0.538603 | +0.0391 | +0.033686 |

- L12's recovered θgF (0.5386) equals the Hikari J-FKH1 catalog figure, which confirms the reading of the patent's line.
  L11's recovered θgF (0.5416) is 0.0029 above the repository's CaF2 curve (0.5387); the patent's printed deviation
  decides and the value was not fitted to the catalog.
- Left: nothing. No other element carries `dPgF` and none was added; no element is e-line referenced and none authors
  nC/nF/ng.
- nd, νd, glass labels, `apd` tags and surfaces are untouched. The two `apdNote` strings now quote the patent's
  deviation on the patent's line, the recovered θgF and the runtime value, and a header note in the data file names both
  lines. This variant has no analysis note of its own; the shared `NikonAFSNikkor180400mmf4ETC14.analysis.md` belongs to
  the converter-out file and was not edited here.

## 2026-10-29 — Fresh F-mount source, rim, and glass reinspection

- Directly inspected original image-based `patents/WO2019131993A1.pdf`: Fig. 9 on PDF p. 90 at 600 dpi (front and complete segmented crops), common Table 8 on pp. 59–62 and TC-in Table 10 on pp. 63–64. Table 10 explicitly reuses source surfaces 1–45; its eight converter media and renumbered rear group were checked independently. Every convex/concave face, including the converter cemented boundaries, was inspected. No independently resolved air-facing land supports an additional concave cut or extension; the visible compound-interface steps require a cemented-interface feature and are left unchanged. Existing clear apertures, source R/d, zoom/focus, and gap-sag settings are retained.
- Freshly checked **35 powered-element nd/vd pairs**, separately from drawn FL1 and rear FL2, under the source d-line convention. Table 11 p. 66 and definitions pp. 32–33 confirm the same L11/L12 deviation conversion as TC-out: engine `dPgF` +0.057961/+0.033686 stays. No source C/F/g table exists, so none is invented; no additional APD identity is inferred.
- Current compatible curves cover 26/35 powered elements, plus each filter plate separately (27/36 drawn media). The shared unresolved coordinates L23, L43, L44, L45, L47, L48, L49, L410 and converter Lx2 remain at source coordinates without forced identities. Catalog/plate labels now explicitly remain qualified spectral proxies; common public analysis records both configurations' coverage. The patent's 8/4 converter versus marketed 8/5 group distinction, reconstructed focus, and physical filters are preserved.
- Full current catalog inspection found no strict coordinate match for the unresolved media. L23/L49/L410 have only looser nonidentical candidates (e.g. L49 LAH53 differs by about 0.000178 in index and −0.8415 in Abbe number), so no source coordinate or unresolved label is changed merely to force coverage.
- Actual verification: focused surface audit passes; image-circle audit checks all three candidates with zero undersized/skipped. Native SVG output was inspected at nine focus/zoom states per lens (27 total), with zero renderer trims. Current resolver/catalog consistency passes; the shared dispersion and partial-dispersion suites pass 93 tests. No clear-cap change required an aperture recalibration.

## 2026-11-03 — Image-plane consistency (re-solve)

Source: `patents/WO2019131993A1.pdf`, Table 10 on PDF pp. 63–64 and Table 8 on pp. 59–61, checked visually. Every
R, d, nd and νd, FL1, FL2 and d70 = 0.100 match. The printed group focal lengths reproduce (Gx −231.726 against
−231.698, 4D 1095.693 against 1095.700) and the printed TL 392.268 equals the spacing sum. The Table 10 summary does
not reproduce: f = 257.052 / 420.020 / 548.825 is exactly 1.40006 × Table 8's f, while the prescription gives
258.113 / 421.911 / 551.584 (converter magnification 1.408), and Bf 52.827 is printed constant over zoom although the
paraxial value is 53.281 / 53.324 / 53.379. The converter-out file reproduces Table 8's zoom-varying Bf to 0.001 mm. No
single Gx value fixes both f and a constant Bf. The real-ray axial best focus (+0.427 / +0.495 / +0.506 mm) tracks the
paraxial offset, so the plane is not a best-focus plane.

| Field | Before | After | Justification |
| --- | --- | --- | --- |
| S67 `d` (to FL2) | 51.409 | 51.911458 | One back-focus value for all stations, minimax in depths; the infinity G1B gaps are shared with the TC-out file (`opticalConfigurationParity.test.ts`) |
| Gap 9 close, wide / mid / tele | 27.108738 / 26.975463 / 26.942994 | 26.881632 / 26.904851 / 26.911234 | G1B re-solved for 2.000 m object-to-image after carrying the S67 change |
| Gap 13 close, wide / mid / tele | 7.290262 / 7.423537 / 7.456006 | 7.517368 / 7.494149 / 7.487766 | Same solve; the G1B gap sum stays 34.399 mm |

- Residual at infinity: +0.453602 / +0.496756 / +0.551451 mm (11.7 / 12.8 / 14.2 depths) → −0.048856 / −0.005702 /
  +0.048993 mm (1.3 / 0.1 / 1.3 depths). Infinity G1B gaps unchanged.
- G1B close travel 20.124738 / 19.991463 / 19.958994 → 19.897632 / 19.920851 / 19.927234 mm.
- Physical track 392.272 → 392.774 mm. EFL unchanged (258.113 / 421.911 / 551.584 mm).
- Close focus: close rows now image at 2.000 m physical (were 2.001193 m, solved on the air-equivalent track);
  `closeFocusM` stays 2.

Follow-ups: the shared analysis `NikonAFSNikkor180400mmf4ETC14.analysis.md` (converter-out stem) still quotes the old
TC-in G1B travel table, the 2.001193 m close distance and the 51.409 mm spacing; update it with this re-solve.

## 2026-12-22 — Multiple including S68, retain

WO 2019/131993 A1, Table 10. Table 10 describes the converter-in configuration. Test its own ray envelopes
including the S68 interval before FL2. The changed beam cannot supply an aperture size for the converter-out
state.

Wide-open exact traces on a 24 × 24 pupil grid. Loss is the largest extra rejection among passing
off-axis cells at either illustrative radius. The existing transcription supplies no measured openings.

| Test location | Peak axial / all rays, mm | Trial radii, mm | Extra loss, % |
| --- | ---: | ---: | ---: |
| 50% of gap after S9 | 30.50 / 32.58 | 31.42 / 32.94 | 4.9 / 0.0 |
| 50% of gap after S15 | 20.60 / 20.68 | 21.22 / 22.25 | 0.0 / 0.0 |
| 50% of gap after S28 | 17.86 / 17.90 | 18.40 / 19.29 | 0.0 / 0.0 |
| 50% of gap after S39 | 16.19 / 16.24 | 16.68 / 17.49 | 0.0 / 0.0 |
| 50% of gap after S45 | 16.17 / 16.27 | 16.65 / 17.46 | 0.0 / 0.0 |
| 50% of gap after S67 | 2.40 / 16.92 | 15.89 / 16.66 | 35.1 / 5.3 |

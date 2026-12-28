# Audit Log — Tamron SP 150-600mm f/5-6.3 Di VC USD (A011)

Patent: US 10,545,321 B2, Example 4, Figure 13

## 2026-08-17 — Patent-figure, display-name, movement, and glass review

### Semi-diameters

- Figure 13 was rendered from the local patent at high resolution and compared by relative group height.
- L18-L20 were materially smaller than the clearly drawn final group. Their envelopes were enlarged from 10.2 / 10.7 / 11.0-11.2 mm to 14.0 / 14.5 / 15.0 mm.
- The revised profile passes the full edge-thickness, rim-slope, sag-intrusion, SD-ratio, and image-circle checks.

| Element | Surfaces |         Before |   After | Evidence                      |
| ------- | -------- | -------------: | ------: | ----------------------------- |
| L18     | 37-38    |        10.2 mm | 14.0 mm | Figure 13 final-group profile |
| L19     | 39       |        10.7 mm | 14.5 mm | Figure 13 final-group profile |
| L20     | 40, 42   | 11.0 / 11.2 mm | 15.0 mm | Figure 13 final-group profile |

### Display name and glass

- Verified the displayed name against Tamron's official `SP 150-600mm F/5-6.3 Di VC USD` product designation.
- All 20 physical glasses resolve to coordinate-compatible Sellmeier curves.
- L2, L3, and L9 now expose Tamron's three-LD production correlation as inferred diagram tags without asserting a supplier or patent line-index values.

### Movement and diagram labels

- Recomputed all published infinity and close-focus states. G4 alone moves objectward for closer focus, while the five-group zoom retains the patent's wide-middle-tele order.
- Replaced long sign/focus prose with the patent's concise `G1`-`G5` labels.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Example 4 Table 10 (continued) and Table 11 on PDF page 31 (printed page 16) at 160 dpi: D42 = 51.0000 /
  77.8106 / 97.8880 mm (not changed by Table 12 focusing); unlabeled plate s43–44, 2.0000 mm, nd 1.51680, νd 64.20;
  s44 → image 1.0000 mm. These reproduce the legacy air-equivalent 53.3186 / 80.1292 / 100.2066 exactly.
- Surface `42` now stores the patent D42 at every zoom/focus state, with one unlabeled `rearPlates` entry (N-BK7 class,
  `resolveCompatibleGlass` compatible; the lens's elements keep vendor-neutral classes) and gapAfter 1.000 mm. The
  `42` var label is now `D42`.
- Paraxial check against the previous data: EFL and defocus identical at all six states (worst difference 3e-14 mm).
  Physical track grows by 0.681435 mm to 300.7199 / 347.9843 / 379.1601 mm, matching the raw patent track; the
  existing `closeFocusM: 2.7` is unchanged.

## 2026-10-30 — Fresh original-source shape and glass review

- Exact original US10545321B2 Example4 Fig13/PDF15 native300dpi and600dpi, Table10all44rows/20physicalglass+seveninterlayers+rearplate, Tables11–12zoom/finite PDF31, d587.6nm definitionPDF27 freshly viewed. Everyface/cementboundary reviewed. Source all20pairs and plate1.51680/64.20 exact;20glasscurves+platecurve compatible proxies. Seven1.56732/42.84 thininterlayers remain collapsed only by preexisting normalizedmodel, not asserted absent or chemicallyidentified. Source prints no extraindices/θ; three inferredLDtags remain qualified.
- New S38rearconcave trim depth3.36 on retainedouter14mm givescap12.747062/q.91050/land1.252938. Native Fig13firstlast≈3990px600dpi/246.7199mm=16.17px/mm,native8.09px/mm. AtL18 endpoint nativecap/edge≈90/99pixels,q≈.90909,one-pixelrange±.01928. Retainedouter14 is conservative existingmodel height versusdrawn≈12.2; adopted qretains source endpoint proportion, not a claim of sourceclearaperture dimensions. Otherweakfewpixel ends/cementinterfaces are not extra land evidence; no speculative cuts there.
- Full collimated guard0errors/untraced, reach11.778249+.05margin<12.747062. Supplemental exact sourceTable12firstsurface d02399.28/2352.02/2320.84 atkey1 also0errors; rejected diagnosticdeeper2.55/cap11.197 fails reach11.7837+.05 and is notadopted. Allpublishedfocusgapshandling retained with normalizedmedia limitations; no new certificate/flag/tolerance.
  -144405same collimated samples:125353retained,0lost,0gained,19052bothblocked; countsnotflux. SourcefocusisPUBLISHED; interlayer normalization EFL/FNOresiduals remain explicit, notretuned.
- Four focused audits pass:0 surface errors/undersized apertures,9/9 stations≥99% field corner and within3% FNO, no rim/iris/trace failures.27 actual SVG zoom/focus states viewed with0trim and connected compounds.94 shared dispersion/resolver/partial-line tests pass. Source R/d/asphere coefficients/nd/vd/stop/zoom/focus/normalization/tolerances invariant. No live/shared engine/catalog/report/test changes.

## 2026-11-14 — Published finite-conjugate certification

| Zoom / keyframe | Field | Before | After | Source and conjugate residual |
| --- | --- | --- | --- | --- |
| 0 / 1 | `focus.conjugates` | No entry | 2399.28 mm, `first-surface` | D(0) = 2399.28 (mm); Embodiment 4, Table 12, f = 152.1633 column; D(0)/D(29)/D(36) rows; PDF p. 31. Paraxial image minus authored plane +0.211220404 mm (+7.016331 diffraction depths); other reference +45.403613 depths; `consistent`, reference discriminated. Basis: patent-defined. |
| 1 / 1 | `focus.conjugates` | No entry | 2352.02 mm, `first-surface` | D(0) = 2352.02 (mm); Embodiment 4, Table 12, f = 297.4851 column; D(0)/D(29)/D(36) rows; PDF p. 31. Paraxial image minus authored plane +0.142778509 mm (+3.195173 diffraction depths); other reference +107.149400 depths; `consistent`, reference discriminated. Basis: patent-defined. |
| 2 / 1 | `focus.conjugates` | No entry | 2320.84 mm, `first-surface` | D(0) = 2320.84 (mm); Embodiment 4, Table 12, f = 582.5200 column; D(0)/D(29)/D(36) rows; PDF p. 31. Paraxial image minus authored plane +0.245571887 mm (+3.815815 diffraction depths); other reference +258.070552 depths; `consistent`, reference discriminated. Basis: patent-defined. |

“the distance D (0) from the front surface of the first lens piece to the object.”

## 2026-12-22 — S36, retain

US 10,545,321 B2, Example 4. S36 is a zero-power reference. At the tested S35 vertex no finite-radius air
crossing was found. Other missing row numbers include bonded contacts, which cannot accept an air diaphragm.

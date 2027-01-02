# Patent figure and glass audit

## 2026-10-02 UTC

Source: local `patents/US_4437733_A.pdf, PDF page 2 Fig. 1`. The original PDF was preserved and is excluded from the commit. Figures were reviewed at page scale and, for changed rims, at 600 dpi. Optical curve endpoints were distinguished from rays, leaders, group brackets and mechanical outlines.

### Semi-diameters

| Surface | Before (mm) | After (mm) | Evidence / constraint |
| --- | --- | --- | --- |
| 6 | 10.5 | 12.0 | Front rim enlarged toward the Fig. 1 second-group profile. |
| 7 | 9.5 | 12.0 | Rear rim enlarged to match the singlet’s optical extent; neighboring doublet rims retained. |

Published r1–r3 effective diameter 53.5 mm was retained. RIM screening was contaminated by ray/leader ink and a nonuniform axial mapping; changes use optical-rim proportions anchored to the published front aperture. A candidate enlargement of the neighboring r8–r10 doublet to 10.2/10.2/10.4 mm failed r7–r8 gap clearance; its original 9.5/9.5/9.8 mm rims were retained. Other rims were retained for ray clearance.

### Glass and display metadata

L3 uses M-NBF1 as a qualified compatible proxy (Δnd −0.001130, Δνd −0.07); L8 (1.74000 / 44.9) remains unmatched. Final compatible catalog coverage: **14/15 visible glass bodies**. Curves are spectral proxies, not evidence of production supplier, melt identity or APO performance. Patent indices and Abbe values were preserved; no measured line indices were invented and no compatibility tolerance was relaxed.

Display names were reviewed against the documented product correlations. Schneider maker/assignee spelling was normalized to the established catalog convention; COOLPIX capitalization was aligned. Marketing focal lengths remain distinct from source/model design focal lengths.

### Retained limits

The source/analysis notes retain static-focus, rounded-prescription and pupil-coverage limits. Production-format metadata is a nominal frame reference and does not establish full-field coverage. The S-100 pickup-tube size remains source-unresolved; Nikon’s tape-width specifications cannot establish its image format.

### Diagram and travel review

Fig. 1 confirms the L1/L4/L7/L9 cemented-component labels and the separate half-prism P. The published zoom gaps are ordered wide → intermediate → tele; G2 moves imageward while G3 reverses around the intermediate station. The local viewer reproduces that ordering. No numerical finite-focus motion is published, so focus stays disabled. The one unmatched 1.74000/44.9 glass remains unresolved; no current or obsolete vendor curve passed both guards.

## 2026-10-17 — V2 source-stated design focal length

Source: US 4,437,733, First Embodiment, PDF p. 13. Applied the approved focal-length metadata proposal.

| Field | Before | After |
|---|---|---|
| `catalog.focalLengthMm.design` | `[11.735474, 66.962358]` | `[11.5, 69]` |

Retained all station labels, marketing values, prescription geometry and image distances. The former design values were rounded or full-precision computed EFLs; the catalog field now records the source-stated endpoints.

The approved proposal independently reproduced infinity EFLs of 11.735474477 / 28.031359056 / 66.962358248 mm; those traced results remain documented separately. Both endpoint comparisons in the historical zoom-metadata check now have zero difference. This is a metadata correction, not a source-prescription correction.

Added an `unresolved` `source.errata` entry, a header disclosure, and a Section G queue row. US 4,437,733, First Embodiment, PDF p. 13, states FW/FM/FT = 11.5/28.0/69.0 mm. The modeled prescription traces to 11.735474/28.031359/66.962358 mm with the separately documented middle D12 = 5.99 mm correction. The endpoint discrepancy is unaffected by that correction; its cause is unresolved. Printed focal-length metadata is retained.

## 2026-11-03 — Image-plane consistency (re-solve)

US 4,437,733 First Embodiment (PDF p. 13, image-only scan, viewed rendered) prints Bf = 16.54 mm, and every R, d and
index in the file matches it (apart from the documented middle D12 5.99 mm correction). The rounded prescription's
paraxial back focus from r26 is 16.638774 / 16.637279 / 16.628655 mm at W/M/T. The near-constant shortfall sits in
the fixed G4–prism–G5 relay. Printed group focal lengths f1–f5 (63.3/−15.0/−40.5/24.8/34.3) reproduce as
63.33/−15.02/−40.55/24.88/34.29 mm. No single G4 value gives both f4 = 24.80 and Bf = 16.54, so no misprint is isolated.
This is a source-rounding / internal inconsistency, re-solved under LENS_DATA_SPEC Image-Plane Consistency. The zoom
models no focus travel and its back focus is one fixed value, so one value is solved, at the middle station.

| Field | Before | After | Justification |
| --- | --- | --- | --- |
| r26 `d` (Bf) | 16.54 | 16.637279 | Middle-station paraxial back focus; one value serves all stations |

- Residual (paraxial focus − plane): W +0.098774 → +0.001495 mm (58.4 → 0.9 depths), M +0.097279 → 0 mm
  (57.5 → 0), T +0.088655 → −0.008624 mm (52.4 → 5.1 depths).
- EFL unchanged (11.735474 / 28.031359 / 66.962358 mm). Track 152.53/152.53/152.54 → 152.627/152.627/152.637 mm.
  There is no focus travel; `closeFocusM` stays 0.93 m (patent prose, datum unspecified).
- Real-ray axial best focus before the change: +0.039 / +0.016 / +0.121 mm, not a consistent best-focus plane.
- The `unresolved` errata entry stays; it covers the 11.5/69.0 mm endpoint EFLs, not the back focus.
- Aperture, image-circle, field-coverage and surface-probe audits are unchanged.

Follow-ups: the endpoint focal-length discrepancy remains queued in Section G.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US_4437733_A.pdf`, Embodiment 1, PDF page 13.
- The source tabulates all three infinity states. The focal lengths match (11.5 / 28 / 69 mm).
- The zoom gaps after S5 and S10 match the print at every station.
- The gap after S12 is the printed d12 at wide and tele. The source prints 6.99 mm at 28 mm; the file uses 5.99 mm,
  the correction its header documents. 28 mm is still a tabulated state, with that one value corrected.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Axial aperture

[US 4,437,733, Embodiment 1](https://patents.google.com/patent/US4437733A/en).
Only the 69 mm station flags, f/1.267 at S4 against f/1.2.
The modeled S1–3 radii of 26.75 mm use the published 53.5 mm effective diameter.
Clearing the requested beam needs about 26.78 mm at S1 as well as changes farther back.
The shortfall is small enough that source rounding and the inferred iris plane matter.
A larger blank would not justify increasing a specified clear diameter.

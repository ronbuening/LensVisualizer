# Audit Log - Olympus G.Zuiko Auto-S 55mm f/1.2

Patent: US 3,743,387

## 2026-06-24 - Olympus patent glass-code audit

### Patent evidence

- Reviewed local patent file `patents/US3743387.pdf`.
- The patent confirms the existing R/d/nd/vd prescription and the data-file note about the d12 discrepancy.
- The patent does not publish clear-aperture semi-diameters; retained inferred SDs were left unchanged.

### Glass corrections

| Element / surface | Before | After | Disposition |
|---|---|---|---|
| L3 / S5 | `NbF/SF (dense flint family)` | `762271 - NbF/SF dense flint family (patent nd=1.7618, vd=27.1; no exact public catalog match)` | Same optical family, normalized to the project six-digit code label convention. |
| L5 / S9 | `LaK (lanthanum crown family)` | `755524 - LaK lanthanum crown family (patent nd=1.7550, vd=52.4; no exact public catalog match)` | Same optical family, normalized to the project six-digit code label convention. |

### APD, high-index, and SD review

- No APD status changes: the patent gives ordinary nd/vd values only.
- The dense/high-index fast-normal roles are unchanged; the pass only avoids overstating catalog certainty for L3 and L5.
- No SD change: current inferred semi-diameters preserve the patent layout proportions.

### Analysis sync

- Updated the glass table rows for L3 and L5.

## 2026-07-30 - SUMITA K-LaSKn1 coefficient recovery

- SUMITA's discontinued-inclusive all-glass catalog publishes K-LaSKn1 at code `755524`, nd = 1.75500, νd = 52.4.
- Relabeled L5 / S9 from a code-only family annotation to an exact coefficient-backed catalog equivalent while leaving the production supplier unspecified.
- The patent prescription and inferred semi-diameters remain unchanged.

## 2026-08-07 — PBH25 catalog recovery

- Visually rechecked local `patents/US3743387.pdf`; the third element remains `1.7618 / 27.1`, code 762271.
- OHARA's 2026-07-01 discontinued catalog row PBH25 is `1.761797 / 27.107724` and carries the same 762271 code.
- Relabeled L3 as a PBH25 catalog equivalent while leaving Olympus's production supplier unspecified. No geometry changed.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design` = 1.2: `patents/US3743387.pdf` PDF p4, col. 3, lines 12–15, "the relative aperture F is 1:1.2" for the sole example (f = 1). Stop `nominalFNumber` 1.2 is not faster.

## 2026-12-31 — Cross-section and traced aperture

US 3,743,387, PDF p. 2, Fig. 1 in `patents/US3743387.pdf`. The axial fit is approximately 2.313 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates.

The two stop-side lenses taper strongly. Surface 6 stays at 14.5 mm. The front face of the same lens and the rear train must be taller to transmit the axial beam. The earlier attribution of axial clipping to the production design was unsupported.

The centered, wide-open infinity trace changed from f/1.498 to f/1.199. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.

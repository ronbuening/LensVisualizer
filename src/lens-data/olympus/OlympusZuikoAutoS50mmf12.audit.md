# Audit Log — Olympus Zuiko Auto-S 50mm f/1.2

Patent: US 4,099,843, Example 6

## 2026-05-20 — Glass relabel follow-up

### Patent evidence

- Reviewed local patent file `patents/US4099843.pdf`.
- Example 6 rows confirmed L2 nd = 1.83400, vd = 37.19 and L4b nd = 1.67790, vd = 55.33.

### Glass corrections

| Element / surface | Before | After | Disposition |
|---|---|---|---|
| L2 / S3 | `S-LAH65 (OHARA) / TAFD25 (HOYA)` | `S-LAH60 (OHARA)` | Public OHARA catalog match for the patent nd/vd pair. |
| L4b / S8 | `E-CF6 (HOYA)` | `LAC12 (HOYA)` | Public HOYA catalog match for the patent nd/vd pair. |

### Analysis sync

- Updated the L4b glass table and summary prose.

## 2026-06-24 - Olympus patent glass-code audit

### Patent evidence

- Reviewed local patent file `patents/US4099843.pdf`.
- Example 6 confirms the existing R/d/nd/vd prescription. The patent does not publish clear-aperture semi-diameters.
- The retained stop placement, focus approximation, surface geometry, and inferred SDs were left unchanged.

### Glass corrections

| Element / surface | Before | After | Disposition |
|---|---|---|---|
| L3 / S5 | `S-TIF8 (OHARA) / TIF6 (HOYA)` | `S-TIH10 (OHARA, 728285) / TIF6 class (HOYA)` | Public coefficient-backed OHARA catalog row matches the patent nd/vd pair better than the prior label. |

### APD, high-index, and SD review

- No APD status changes: the patent does not identify anomalous partial dispersion glass for Example 6.
- The high-index/fast-normal correction roles are unchanged; this pass only relabels L3 within the titanium high-index flint family.
- No SD change: the current inferred semi-diameters preserve the patent Fig. 1 proportions and the patent omits numerical clear apertures.

### Analysis sync

- Updated the glass summary row for L3.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.45 → 0.492 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 9.4 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: derived unit-focus travel; 0.45 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.45 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design` = 1.2: `patents/US4099843.pdf` PDF p10, col. 7, line ~10, Embodiment 6 header "f = 100, F 1.2, f_B = 74.62". Stop `nominalFNumber` 1.2 is not faster.
- `catalog.focalLengthMm.design` = 50: the same header states f = 100, multiplied by the documented ×0.500 scale (r₁ 82.171 → 41.086 confirms it).

## 2026-12-31 — Rear group semi-diameters

US 4,099,843 Fig. 1 (PDF p. 2) shows the penultimate singlet extending above and below both neighbors.
On a 750 px high overlay its rim is about 205 px from the axis, versus 174–184 px for the modeled faces
at roughly 11 px/mm. The figure illustrates the family and does not specify clear diameters for Embodiment 6.
Use a conservative 17.5 mm for S10 and S11 (formerly 16 and 17 mm), inside the drawn outline.

At infinity the sampled wide-open axial pupil fraction rises from 0.753 to 0.768. Clipping remains.
The corner stays at 0.171. The drawing gives no reason to enlarge the neighboring doublet to reach f/1.2.

Canonical validation and rim checks passed. Photopic diffraction MTF converged before and after at
0, 50, 85 and 100% field with the full and half stop radii at this position.

## 2026-12-31 — Production section

[OM production section archived by eSIF](https://esif.world-traveller.org/om-sif/lensgroup/images/50mmf12_diagram.jpg).
US 4,099,843, Embodiment 6, Family Fig. 1 at infinity. Three front singles, opposed recesses, curved cement line behind the iris and tall penultimate lens agree. S8 limits the f/1.2 trace to f/1.395. The section shows mechanical steps and cannot establish a larger cemented opening.

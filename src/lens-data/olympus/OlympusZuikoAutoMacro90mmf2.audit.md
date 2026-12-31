# Audit Log — Olympus Zuiko Auto-Macro 90mm f/2

Patent: US 4,792,219, Embodiment 3

## 2026-05-20 — Glass relabel follow-up

### Patent evidence

- Reviewed local patent file `patents/US4792219.pdf`.
- Embodiment 3 row confirmed L9 / surface 17 nd = 1.65160, vd = 58.52.

### Glass corrections

| Element / surface | Before | After | Disposition |
|---|---|---|---|
| L9 / S17 | `BSC7 (HOYA)` | `S-LAL7 (OHARA)` | Public OHARA catalog row matches the patent nd/vd pair. |

### Analysis sync

- Updated the L9 element paragraph and glass table.

## 2026-06-24 - Olympus patent glass-code audit

### Patent evidence

- Reviewed local patent file `patents/US4792219.pdf`.
- Embodiment 3 lists the full R/d/nd/vd prescription for L1-L9, but does not publish clear-aperture semi-diameters.
- The retained surface geometry, stop placement, focus spacings, and inferred SDs were left unchanged.

### Glass corrections

| Element / surface | Before | After | Disposition |
|---|---|---|---|
| L1 / S1 | `TAC4 (HOYA)` | `S-LAL14 (OHARA) / TAC4 class (HOYA, 697555)` | Public coefficient-backed catalog row matches the patent nd/vd pair. |
| L2 / S3 | `TACL1 (HOYA)` | `N-LAK8 (Schott) / TACL1 class (HOYA, 713538)` | Public coefficient-backed catalog row matches the patent nd/vd pair. |
| L3 / S5 | `FD4 (HOYA)` | `S-TIH3 (OHARA) / FD4 class (HOYA, 740283)` | Public coefficient-backed catalog row matches the patent nd/vd pair. |
| L4 / S8 | `BACL1 (HOYA)` | `S-TIL26 (OHARA) / BACL1 class (HOYA, 567428)` | Public coefficient-backed catalog row matches the patent nd/vd pair. |
| L5 / S10 | `LAF7 (HOYA)` | `744447 - LAF7-class lanthanum flint (HOYA; no exact public catalog match)` | Code-labeled because no exact public Sellmeier/catalog match was found. |
| L6 / S12 | `TAFL3 (HOYA)` | `773497 - TAFL3-class lanthanum crown (HOYA; no exact public catalog match)` | Code-labeled because nearby catalog rows differ in Abbe value. |
| L7 / S14 | `CFKL2 (HOYA)` | `S-NSL36 (OHARA) / CFKL2 class (HOYA, 517524)` | Public coefficient-backed catalog row matches the patent nd/vd pair. |
| L8 / S16 | `FD5 (HOYA)` | `S-TIM35 (OHARA) / FD5 class (HOYA, 699301)` | Public coefficient-backed catalog row matches the patent nd/vd pair. |

### APD, high-index, and SD review

- No APD status changes: the patent does not identify anomalous partial dispersion glass for this example.
- L6 remains the highest-index element and the condition-(10) high-index crown; the analysis wording now uses the code label instead of forcing a modern catalog equivalent.
- No SD change: existing inferred semi-diameters remain rational for the patent Fig. 1 proportions and the patent does not provide a numerical clear-aperture table.

### Analysis sync

- Updated the L1-L8 element descriptions and the glass summary table to match the data-file labels.

## 2026-07-30 - `773497` catalog-equivalent review

- Rechecked L6 at the patent coordinate `nd = 1.77250`, `vd = 49.7`.
- Schott N-LAF34 (`1.77250 / 49.62`, code `773496`) retains the exact index and differs by only `-0.08` in Abbe
  number, within the runtime safety window.
- Relabeled L6 as an N-LAF34 catalog equivalent while leaving the production supplier unidentified. Synchronized
  the analysis; no prescription, focus, aperture, APD, or semi-diameter values changed.

## 2026-07-30 - Patent 744447 catalog-equivalent recovery

- Rechecked L5 against the patent row `nd = 1.74400`, `vd = 44.73`.
- OHARA S-LAM2 (`1.743997 / 44.79`) reproduces the index and differs by only `+0.06` in Abbe number.
- Relabeled L5 as the coefficient-backed S-LAM2 optical equivalent while leaving the production supplier
  unspecified. No prescription, focus, aperture, APD, or semi-diameter values changed.

## 2026-11-10 — Metadata fill

- `catalog.focalLengthMm.design` = 90: `patents/US4792219.pdf` PDF p16, col. 9, line ~41, Embodiment 3 footer "f = 100, F/2.06, 2ω = 27°", multiplied by the documented ×0.9 scale (r₁ 58.7838 → 52.9054 confirms it). Removed the now-stale "focalLengthDesign omitted" comment beside the field. `catalog.fNumber.design` 2.06 was already present and matches the same footer.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-31 — Design aperture at infinity

[US 4,792,219](https://patents.google.com/patent/US4792219A/en), Embodiment 3 (PDF p. 16), gives f/2.06. Scaling the prescription by 0.9 preserves this ratio. The stop now uses f/2.06 in place of the marketed f/2. S5 still limits the axial trace to f/2.11, within 3% of the design. No rim or spacing changed.

## 2026-12-31 — Production section

[OM production section archived by eSIF](https://esif.world-traveller.org/om-sif/lensgroup/images/90mmf2_diagram.jpg).
US 4,792,219, Embodiment 3, Family Fig. 1 at infinity. The broad, declining front trio and six separated rear lenses agree, including the thicker biconvex final lens. The production diagram gives no focus setting or ideal field guarantee.

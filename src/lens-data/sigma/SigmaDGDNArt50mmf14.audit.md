# Audit Log - SIGMA 50mm F1.4 DG DN Art

Patent: JP 2023-183894 A, Example 1

## 2026-05-19 - Glass relabel + catalog-backed patent codes

### Phase 1 - Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L1 / S1 | `glass` | `S-NPH53 (OHARA)` | `E-FDS1 (HOYA)` | Patent nd/vd is 1.92286 / 20.88; exact catalog match is HOYA E-FDS1. |
| L2 / S3 | `glass` | `S-TIL25 (OHARA)` | `E-CF6 (HOYA)` | Patent nd/vd is 1.51742 / 52.15; refractiveindex.info/HOYA data gives exact E-CF6. |
| L5 / S9 | `glass` | `K-VC89 (Sumita) / FCD515 class` | `FCD515 (HOYA)` | Patent nd/vd is 1.59282 / 68.62; FCD515 is the exact SLD catalog match. |
| L6 / S10 | `glass` | `S-TIH11 (OHARA)` | `E-FD15 (HOYA)` | Patent nd/vd is 1.69895 / 30.05; E-FD15 is exact. |
| L11 / S20 | `glass` | `TAFD65 (Hoya)` | `TAFD55 (HOYA)` | Patent nd/vd is 2.00100 / 29.13; TAFD55 is exact. |
| L13 / S23 | `glass` | `S-TIM22 (OHARA)` | `S-TIM2 (OHARA)` | Patent nd/vd is 1.62004 / 36.30; S-TIM2 is the catalog-consistent target. |

### Phase 2 - Retained-information audit

- Spot-checked flagged rows against the patent prescription table; stored nd/vd values match Example 1.
- No radius, spacing, or asphere edits were needed in this scoped glass pass.

### Phase 3 - Spectral / metadata enrichment

- Added catalog entry `E-CF6` from refractiveindex.info's HOYA Zemax source so S3 resolves via Sellmeier/polynomial data instead of Abbe fallback.

### Phase 4 - Analysis sync

- Updated the companion analysis glass names and reference list for L1, L2, L5, L6, L11, and L13.

## 2026-06-23 - Sigma-folder patent glass sweep

### Phase 1 - Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L4 / S7A | `glass` | `Aspherical mold glass (764/491)` | `764491 — aspherical mold glass (no exact public catalog match; patent nd=1.76450, νd=49.10)` | Patent Example 1 stores nd/vd = 1.76450 / 49.10. No exact public catalog entry was found, so the unbroken six-digit token preserves a future auto-upgrade path. |
| L9 / S15 | `glass` | `Lanthanum crown (755/523)` | `J-LASKH2 (Hikari, 755523 lanthanum crown)` | Patent nd/vd = 1.75500 / 52.32; generated six-digit report resolves the row to Hikari J-LASKH2. |
| L12 / S21 | `glass` | `Ultra-dispersive flint (946/180)` | `FDS18 (HOYA, ultra-dispersive flint)` | Patent nd/vd = 1.94595 / 17.98; HOYA FDS18 is the catalog-backed match. |

### Phase 2 - Retained-information audit

- Re-checked the text-extracted JP 2023-183894 A Example 1 prescription; surface radii, spacings, focus variables, and asphere coefficients were retained.
- The patent does not publish clear apertures, so existing semi-diameter estimates remain unchanged.

### Phase 3 - Spectral / metadata enrichment

- No APD flag changes were made. L12 is an ultra-dispersive high-index flint by nd/vd, but the patent pass did not provide anomalous partial-dispersion data requiring an `apd` annotation.
- L4 remains a deliberate Abbe fallback until a coefficient-backed 764491 catalog entry is available.

### Phase 4 - Analysis sync

- Updated the companion analysis prose and glass table for L4, L9, and L12.

## 2026-06-23 - Semi-diameter raw-geometry audit

### SD correction

| Surface | Before | After | Justification |
|---|---:|---:|---|
| S9 | 22.5 | 22.2 | Raw extended edge check showed L5 S9/S10 self-crossing by 0.222 mm at the larger authored endpoint. |

### Notes

- JP 2023-183894 A Example 1 does not publish a clear-aperture / effective-radius table.
- Temporary Sigma SD audit after the edit reported 0/27 Sigma files with raw SD/render issues.

## 2026-08-07 — L-LAH91 catalog recovery

- Visually rechecked Example 1 in local `patents/JP2023183894A.pdf`; L4 remains `1.76450 / 49.10`.
- OHARA's 2026-07-01 catalog publishes low-softening L-LAH91 at the same coordinate with vendor Sellmeier coefficients.
- Relabeled L4 as an L-LAH91 catalog equivalent while leaving Sigma's production supplier unspecified. No geometry changed.

## 2026-12-31 — Cross-section and traced aperture

Compared JP2023183894A, Fig. 1 (PDF p. 34, about 1,905 pixels across 107.85 mm of glass and air) with [Sigma’s production section](https://www.sigma-global.com/lenses/a023_50_14_specification_01.png). Scaled the outer heights from the section. The rims are estimates, rounded to 0.1 mm.

Retained the 18.3 mm clear radii at S4 and S5 and the 14 mm clear radii at S24 and S25. Continuing the powered profiles to the edges would overlap the facing glass by about 1.1 and 1.6 mm respectively. The full untrimmed beams reach beyond those radii, so the four flats are explicit lands. S16A runs to 16 mm with a flat to 17.8 mm. The infinity trace retains f/1.45 and the full corner chief ray.

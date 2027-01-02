# Audit Log - Carl Zeiss Planar T* 50mm f/1.4

Patent: US 3,874,771, Example 5  
Catalog version: local working tree, 2026-06-25

## 2026-07-06 - Mount metadata review

- Added `lensMounts: ["contax-yashica"]` and `imageFormat: "135-full-frame"`.
- Source review confirms the Planar T* 1.4/50 as part of the Yashica/Kyocera-era Contax/Yashica 35 mm SLR lens line.

### Sources

- US 3,874,771, Behrens and Glatzel / Carl Zeiss, Example 5.
- Contax system overview, Contax/Yashica 35 mm SLR mount and lens list, https://en.wikipedia.org/wiki/Contax
- Yashica history overview for the Carl Zeiss / Yashica Contax RTS collaboration and common C/Y bayonet, https://en.wikipedia.org/wiki/Yashica

## 2026-06-25 - APD, high-index, and semi-diameter audit

### Phase 1 - Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| All elements | `glass`, `nd`, `vd` | Existing Schott historical labels and patent constants | Retained | US 3,874,771 Example 5 lists d-line index and Abbe number only. The stored values match the patent table after the documented x50 scaling; the generated glass reports still lack coefficient-backed matches for the historical labels, so no relabel was defensible. |

### Phase 2 - Retained-information audit

- Rechecked Table 5 radii, thicknesses, and glass constants against the data file after x50 scaling; no prescription edits were needed.
- Confirmed the patent does not list clear apertures or surface semi-diameters. The stored SDs remain inferred from the f/1.4 marginal ray, mechanical clearance, and the documented `sd/|R|` constraint at surface 6.
- The midpoint stop placement remains an inference from the central air space and patent figure; the patent does not give an exact axial iris position.

### Phase 3 - Spectral / metadata enrichment

- `apd: false` remains appropriate for all elements. The patent provides no partial-dispersion columns or anomalous-dispersion claims for Example 5.
- High-index status is already represented by the LaK/LaF/SF glass labels and element roles. There is no separate high-index schema field to add.

## 2026-08-18 - Example 5 coefficient backfill

- Visually rechecked Table 5 on rendered page 6 of `patents/US3874771.pdf`; it confirms the seven stored d-line
  index/Abbe coordinates and provides no partial-dispersion column.
- The expanded catalog now supports LAF3, N-LAF21, J-SF8, SF10, and N-LAF2 optical equivalents for all seven
  elements. Historical LaF 21, SF 10, and LaF 2 family continuity is retained where applicable, but the production
  supplier remains unspecified.
- This supersedes the 2026-06-25 no-relabel disposition because the required coefficient-backed entries were not
  yet available then. No prescription value or geometry changed.

## 2026-11-10 — Metadata fill

- `catalog.focalLengthMm.design: 50` from US 3,874,771 PDF p. 6, col. 7, the foot of Table 5 (Example 5):
  "F = 1.00000" (also PDF p. 5, col. 5, lines 41–43: "In all examples, the equivalent focal length of the total
  objective is F = 1.0000"), times the file's documented ×50 scale (header "NOTE ON SCALING"; R1 0.88904 → 44.452).
- `catalog.fNumber.design: 1.4` from PDF p. 5, col. 5, lines 31–36: examples 4 and 5 "have a relative aperture of
  f/1.4". The stop's `nominalFNumber` 1.4 matches it. No optical value changed.

## 2026-12-24 — L2, L4, L5 and L6 glass labels

- L2, L5 and L6, printed 1.78831 / 47.37 (d-line): now LAFN21, a discontinued Schott glass at 1.78831 / 47.47 (Δnd 0.00000, Δνd +0.10). The N-LAF21 row
  used before missed by −0.00031 / +0.12.
- L4, printed 1.72830 / 28.68: now SF53, a discontinued Schott glass at 1.72830 / 28.69 (Δnd 0.00000, Δνd +0.01). The SF10 row used before missed by
  −0.00005 / −0.27, and its P_g,F is 0.6046 against 0.6016 for SF53.
- Paraxial colour from the d focus moves from C +0.048, F −0.011, g +0.081 mm to C +0.052, F −0.024, g +0.052 mm. For the f/1.4 marginal ray, g moves from
  +0.208 to +0.158 mm.
- The patent's only drawings are FIGS. 1 and 2, both lens sections. It has no aberration figures, so there is no plot to compare.

## 2026-12-31 — Aperture and the C/Y section

[US 3,874,771](https://patents.google.com/patent/US3874771A/en), Figs. 1 and 2, shows
separated rear faces where Table 5 and the
[C/Y Planar sheet, p. 1](https://allphotolenses.com/public/files/pdfs/1cb080bea67679130a7d8278138f283f.pdf#page=1)
have a cemented pair. At infinity the modeled iris edge admits a launch radius of 18.3367 mm
with rim checks off. It needs 15.119 mm at S5 and 14.582, 14.902, 15.384 and 15.570 mm at
S8 through S11. Scaling the production section by its vertex length suggests about 14.6 mm
at the doublet and 14.9 mm at the following singlet. The trial using those estimates still
clips at S11 at f/1.450. Neither drawing supports expanding all those openings to pass the
ray. Retain the S8 limitation and the published f/1.4.

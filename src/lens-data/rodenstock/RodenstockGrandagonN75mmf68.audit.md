# Audit Log — RODENSTOCK GRANDAGON-N 75mm f/6.8

Patent: DE 26 35 415 B1 / DT 26 35 415 B1, Example 1

## 2026-06-29 — e-line glass-label cleanup

### Phase 1 — Glass Corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L1 / S1 | `glass` | `K5 / N-K5 class (Schott; stored patent n_e)` | `Unmatched (K5/N-K5-class crown; DE2635415 lists n_e=1.5246, v_e=59.22)` | Local `patents/DE_2635415_B1.pdf`, page 2, claim/example 1 table lists `n_e/ν_e`; keep off d-line catalog resolver. |
| L2 / S3 | `glass` | `SF10 class (Schott legacy; stored patent n_e)` | `Unmatched (legacy dense flint; DE2635415 lists n_e=1.7343, v_e=28.47)` | The current Schott/Hoya d-line SF10-family rows do not round-trip the stored e-line index; this was the first mismatch row. |
| L3 / S4 | `glass` | `BaF8 / J-BAF8 class (stored patent n_e)` | `Unmatched (BaF8/J-BAF8-class glass; DE2635415 lists n_e=1.6269, v_e=46.71)` | Patent publishes e-line values only; class comparison retained in analysis. |
| L4 / S6 | `glass` | `BaSF4 class (Schott/Sumita equivalent; stored patent n_e)` | `Unmatched (BaSF4-class glass; DE2635415 lists n_e=1.6541, v_e=38.86)` | Patent publishes e-line values only; no melt-identical d-line catalog assertion is safe. |
| L5 / S7 | `glass` | `SF18 / S-TIH18 class (stored patent n_e)` | `Unmatched (legacy dense flint; DE2635415 lists n_e=1.7273, v_e=29.02)` | The current S-TIH18 d-line row does not round-trip the stored e-line index; this was the second mismatch row. |
| L6 / S9 | `glass` | `K5 / N-K5 class (Schott; stored patent n_e)` | `Unmatched (K5/N-K5-class crown; DE2635415 lists n_e=1.5246, v_e=59.22)` | Same patent e-line row as L1. |

### Phase 2 — Retained-Information Audit

- Re-rendered and visually checked `patents/DE_2635415_B1.pdf`; page 2 confirms Example 1 radii, spacings, `n_e`, and `ν_e` values used by the data file.
- No radius, spacing, semi-diameter, focal-length, or focus-gap changes were made in this pass.

### Phase 4 — Analysis Sync

- Updated the companion analysis so all six element descriptions and the glass-identification table distinguish patent e-line class comparisons from d-line catalog identities.

## 2026-07-30 - Reference-line metadata

- Added `indexReference: "e"` to all six elements because the stored `nd` / `vd` slots preserve patent
  `ne` / `νe` values.
- The runtime and generated reports now reject d-line catalog substitution structurally rather than relying on annotation wording.
- No source values or prescription geometry changed.

## 2026-08-21 — Near/close glass-candidate review

- Rechecked DE 26 35 415 B1 on its authored e-line reference and assigned K5 ×2, E-BAF8, and S-TIH18 as
  supplier-neutral spectral proxies for L1/L6, L3, and L5.
- The runtime evaluates the catalog curves at C′/e/F′ for this prescription; L2's other legacy dense-flint row
  remains unresolved because several catalog curves fit it.

## 2026-12-24 — L2 and L4 glass labels

- L2 (printed nₑ 1.7343, νₑ 28.47) now names the discontinued Schott SF53 and L4 (1.6541 / 38.86) the discontinued
  Schott BaSF10. Both rows were added to the catalog today and reproduce the pairs: SF53 to 0.000002 and 0.004, BaSF10
  to 0.000002 and 0.006. Both elements were `Unmatched` and traced from the Abbe number.
- Other catalog curves fit L2: Hoya FDS2 equally (+0.00000 / −0.02, P_g,F 0.6015 against 0.6016), and at the same index
  but 0.24–0.38 low in νₑ Schott SF10, Ohara S-TIH10, Hikari J-SF10, Hoya E-FD10 and CDGM H-ZF4A. SF53 was chosen for
  the closest Abbe number and its maker family. For L4 the next curve is Hoya BAFD10 (−0.00002 / +0.21).
- Axial colour against e: g moves from +0.086 to +0.115 mm near the axis and from +1.051 to +1.095 mm at full pupil; C′
  and F′ move by 0.011 mm or less.
- The patent's only figure is the section drawing, so there is no plot to check against. The labels are catalog
  equivalents; the production supplier is not established.

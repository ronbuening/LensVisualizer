# Audit Log — Leica Macro-Elmarit-R 60mm f/2.8

Patent: US 3,552,833, sole numerical prescription / claim table

## 2026-06-24 — Folder audit

- Rechecked local `patents/US3552833.pdf` OCR for the sole prescription and claim table.
- Confirmed the patent uses e-line constants and retains the existing d3 correction documented in the analysis.
- Updated L4 from `Unmatched dense flint (...)` to explicit `Unmatched (...)` wording. L2 and L4 remain unresolved e-line glasses, not d-line six-digit code candidates.
- Rechecked APD/high-index status: no partial-dispersion data or APO claim are present, so all elements remain non-APD. L1 and L4 retain high-index/high-dispersion roles supported by the e-line constants.
- No patent clear-aperture or semi-diameter table was found. Current SDs remain inferred from f/2.8 marginal rays, the patent ±18° design half-field, stop placement, and thin rear air-gap constraints.

## 2026-07-29 - Remaining e-line mismatch disposition

- Rechecked the sole prescription in local `patents/US3552833.pdf`; R, d, ne, and νe remain unchanged.
- S1 `LAF2 / S-LAM2 class` -> explicit unmatched LAF2-class e-line glass at 1.74795 / 44.50.
- S4 `E-FD5 / S-TIM25 class` -> explicit unmatched dense-flint e-line glass at 1.67764 / 32.00.
- The d-line catalog names remain comparisons only. Synchronized the element descriptions and glass table.

## 2026-07-30 - Reference-line metadata

- Added `indexReference: "e"` to all six elements because the stored `nd` / `vd` slots preserve patent
  `ne` / `νe` values.
- The runtime and generated reports now reject d-line catalog substitution structurally rather than relying on annotation wording.
- No source values or prescription geometry changed.

## 2026-12-24 — L1 and L3 glass labels

- L1 (printed nₑ 1.74795, νₑ 44.5) now names Schott N-LAF2: Δnₑ −0.00004, Δνₑ +0.07. L3 (1.67764 / 32.0) names Schott SF5:
  −0.000001 and −0.03. Both were `Unmatched` only to keep d-line rows off e-line values.
- Other catalog curves fit the same pairs: Ohara S-LAM2, Hikari J-LAF2, CDGM H-LaF3B and Hoya LAF2 for L1; Schott N-SF5,
  Hoya E-FD5, CDGM H-ZF2 and Ohara PBM25 and S-TIM25 for L3. N-LAF2 and SF5 were chosen for their maker family.
- Axial colour against e: g moves from +0.061 to +0.075 mm near the axis and from +0.040 to +0.056 mm at full pupil; C′ does
  not move and F′ moves by 0.005 mm or less.
- The patent's only figure is the section drawing, so there is no plot to check against. The labels are catalog
  equivalents; the production suppliers are not established.

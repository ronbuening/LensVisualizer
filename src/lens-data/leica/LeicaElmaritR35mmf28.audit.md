# Audit Log — Leica Elmarit-R 35mm f/2.8

Patent: FR 1 471 493, single numerical prescription

## 2026-06-24 — Folder audit

- Rendered local image-only `patents/FR_1471493_A.pdf` and checked the table and optical-section drawing pages.
- Retained the current e-line prescription and glass labels. The patent table visibly publishes `n_e` and `ν_e`, not d-line constants.
- Rechecked APD/high-index status: no partial-dispersion data or APO claim are present, so all elements remain non-APD. The high-index barium/dense-flint roles remain family-level inferences from the patent constants.
- The drawing supports the existing large negative front element, compact rear cluster, and narrow stop-region throat. No clear-aperture or semi-diameter table is published, so current SDs remain drawing/ray estimates.

## 2026-07-29 - E-line catalog-mismatch disposition

- Rechecked the single prescription in local `patents/FR_1471493_A.pdf`; R, d, ne, and νe remain unchanged.
- S6 `SK16 / N-SK16 class` -> explicit unmatched SK16-class e-line crown at 1.62410 / 60.10.
- S10 `BaF13-class` -> explicit unmatched BaF13-class e-line barium flint at 1.67340 / 46.90.
- Modern d-line catalog rows remain family comparisons only; the companion analysis now states that distinction.

## 2026-07-30 - Reference-line metadata

- Added `indexReference: "e"` to all seven elements because the stored `nd` / `vd` slots preserve patent
  `ne` / `νe` values.
- The runtime and generated reports now reject d-line catalog substitution structurally rather than relying on annotation wording.
- No source values or prescription geometry changed.

## 2026-08-21 — Near/close glass-candidate review

- Evaluated FR 1,471,493's L2 coordinate on the patent's e line and assigned J-BASF6 as a supplier-neutral
  BaSF6-class spectral proxy.
- L3, L6, and L7 remain unresolved because their historical e-line families are not unique catalog identities.

## 2026-12-24 — L3, L6 and L7 glass labels

All three were `Unmatched` and traced from the Abbe number. Residuals are catalog minus printed at the e line.

- L3 (1.6299 / 38.8): Hoya BAFD1, −0.00004 / +0.01. CDGM H-BaF8 (−0.00006 / −0.01) and Ohara BAM21 (−0.00006 / +0.14) also
  fit. BAFD1 was chosen for the closest index.
- L6 (1.6734 / 46.9): Hoya BAF10, 0.00000 / 0.00. CDGM H-ZBaF52, Ohara S-BAH10, Hikari J-BAF10 and Schott N-BAF10 also fit,
  within 0.07 in νₑ. BAF10 was chosen for the closest Abbe number.
- L7 (1.6940 / 54.6): Schott N-LAK9, +0.00001 / −0.12. Ohara S-LAL9 (−0.01), Hikari J-LAK9 (+0.11) and Sumita K-LaK9 (−0.10)
  also fit. N-LAK9 was chosen for its maker family.
- For each element the fitting curves agree within about 0.003 in P_g,F. The labels are catalog equivalents and do not
  settle the supplier, which was the 2026-08-21 reservation.
- Axial colour against e: C′ moves from +0.094 to +0.104 mm and g from −0.067 to −0.054 mm near the axis; at full pupil g
  goes from +0.248 to +0.268 mm.
- The patent's only figure is the section drawing, so there is no plot to check against.

## 2026-12-31 — Factory drawing for the early Elmarit-R

[Leitz, p. 8, upper left](https://www.pacificrimcamera.com/rl/01076/01076.pdf#page=10)
explicitly lists seven elements in five members for 11 201. Its small section beside the 11 201
barrel confirms the single tall front meniscus, large air gap, thick cemented component and smaller
near-stop elements of FR 1 471 493. The large drawing at upper right belongs to the PA-Curtagon.
The [1983 Leitz list, p. 6](https://www.summilux.net/documents/ObjectifsLeicaR_1983.pdf#page=6)
gives seven elements in six groups for a different order number, 11 231. No air gap added. Retain
the patent rims and the two cemented junctions.

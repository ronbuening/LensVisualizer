# Audit Log - Leica Summicron-R 50mm f/2

Patent: US 4,123,144, Example 8

## 2026-05-31 - Catalog-mismatch review

### Phase 1 - Glass corrections

| Element / surface | Before | After | Justification |
|---|---|---|---|
| L1 / S1 | `SF10 (Schott; patent ne/ve values stored as nd/vd)` | `Unmatched (Schott SF10 e-line constants...)` | Patent Example 8 gives ne=1.73430, ve=28.19. The Schott catalog entry is d-line SF10 (nd=1.72825), so resolver use would apply the wrong reference-line constants. |
| L3 / S4 | `SF11 (Schott; patent ne/ve values stored as nd/vd)` | `Unmatched (Schott SF11 e-line constants...)` | Patent Example 8 gives ne=1.79190, ve=25.55. Public SF11 d-line nd=1.78472, causing the generated mismatch. |
| L4 / S7 | `SF2 (Schott; patent ne/ve values stored as nd/vd)` | `Unmatched (Schott SF2 e-line constants...)` | This row was just under the generated mismatch threshold, but it has the same e-line/d-line convention issue. Marking it unmatched prevents a silent d-line Sellmeier application to e-line patent data. |

No new catalog entries were added. The issue is reference-line convention, not missing Sellmeier data for SF10/SF11/SF2.

### Phase 2 - Retained-information audit

- Patent Example 8 table confirms the e-line constants used in the data file.
- Patent Fig. 2 was checked against the stored SD profile. The patent omits clear apertures; the data-file estimates preserve the visible tall front meniscus, smaller stop, and slightly re-expanding rear pair.

### Phase 4 - Analysis sync

- Added an analysis note that the e-line Schott rows are resolver-unmatched solely to avoid applying d-line catalog constants.

## 2026-06-24 - Folder audit recheck

- Rechecked local `patents/US4123144.pdf` OCR for Example 8.
- Retained the e-line-vs-d-line `Unmatched (...)` labels for SF10/SF11/SF2-class rows. This remains a reference-line protection issue, not a missing transcription.
- Rechecked APD/high-index status: the patent gives no partial-dispersion data, so all elements remain non-APD. The high-index flint and lanthanum-flint roles remain supported by the patent e-line constants.
- No patent clear-aperture or semi-diameter table was found. Current SDs remain estimates checked against the patent Fig. 2 proportions.

## 2026-07-30 - Reference-line metadata

- Added `indexReference: "e"` to all six elements because the stored `nd` / `vd` slots preserve patent
  `ne` / `νe` values.
- The runtime and generated reports now reject d-line catalog substitution structurally rather than relying on annotation wording.
- No source values or prescription geometry changed.

## 2026-08-11 — Phase 94 native e-line recovery

- Re-rendered patent PDF page 10 and confirmed Example 8's SF10-like `1.73430 / 28.19`, SF11-like
  `1.79190 / 25.55`, and SF2-like `1.65222 / 33.60` rows.
- With `indexReference: "e"` now enforcing C′/e/F′ compatibility, the existing SF10, SF11, and SF2 catalog curves
  reproduce those pairs essentially exactly and no longer need the old explicit-unmatched workaround.
- Upgraded L1, L3, and L4 from Abbe approximations to full curves, raising strict coverage from 0/6 to 3/6. L2 and
  the two N-LAF21-class rows remain unresolved because their exact catalog identities are not established.

## 2026-08-21 — Near/close glass-candidate review

- Evaluated US 4,123,144's L2 coordinate on the patent's e line and assigned J-BASF6 as a supplier-neutral
  ZBaF17/BaSF6-class spectral proxy.
- The two LaF21-class elements remain unresolved because their e-line coordinate does not identify one supplier curve.

## 2026-12-24 — L5 and L6 glass labels

- L5 and L6 (printed nₑ 1.79227, νₑ 47.15) now name the discontinued Schott LaFN21, whose row was added to the catalog
  today: Δnₑ −0.00001, Δνₑ +0.08. Both were `Unmatched` and traced from the Abbe number.
- Other catalog curves fit the same pair: Sumita K-LaSFn16 (−0.00001 / +0.02), and within 0.0003 in index Ohara
  S-LAH64, Hikari J-LASF014, Schott N-LAF21 and Hoya TAF4. All lie within 0.0022 in P_g,F. LaFN21 was chosen for its
  maker family, since L1, L3 and L4 match Schott glasses. The label is a catalog equivalent and does not settle the
  supplier, which was the 2026-08-21 reservation.
- Axial colour against e moves by at most 0.027 mm: g goes from −0.010 to +0.009 mm near the axis and from +0.170 to
  +0.197 mm at full pupil; C′ and F′ move by 0.009 mm or less.
- The patent's Figs. 3–11 draw one line only (sagittal and tangential fans, a single curve on the axis), so they do not
  test colour.

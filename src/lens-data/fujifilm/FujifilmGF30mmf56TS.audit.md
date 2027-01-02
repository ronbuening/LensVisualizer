# Audit Log — FUJIFILM FUJINON GF30mmF5.6 T/S

Patent: WO 2024/195273 A1, Example 4 (Tables 10-12)

## 2026-05-19 — Six-digit Sellmeier source recheck

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L11 / S1-S2 | `glass` | `Unmatched moldable glass (585/587; patent-listed)` | `585587 — moldable aspherical glass (patent-listed; no exact public catalog match)` | Example 4 Table 10 lists surface 1 with nd=1.58480, vd=58.71, θgF=0.54116. No coefficient-backed public catalog match was found, so the unbroken six-digit code is retained for future resolver backfill. |
| L25 / S20-S21 | `glass` | `Unmatched moldable glass (585/587; patent-listed)` | `585587 — moldable aspherical glass (patent-listed; no exact public catalog match)` | Example 4 Table 10 lists surface 20 with the same nd=1.58480, vd=58.71, θgF=0.54116. Same disposition as L11. |
| L31 / S24-S25 | `glass` | `Unmatched moldable glass (585/587; patent-listed)` | `585587 — moldable aspherical glass (patent-listed; no exact public catalog match)` | Example 4 Table 10 lists surface 24 with the same nd=1.58480, vd=58.71, θgF=0.54116. Same disposition as L11. |

### Notes

- The local WO PDF is image-only; the Example 4 table was cross-checked against the searchable US family publication text surfaced by Justia.
- Updated [FujifilmGF30mmf56TS.analysis.md](FujifilmGF30mmf56TS.analysis.md) to use the unbroken 585587 code label consistently.
- Batch verification is recorded in [six-digit-glass-codes-missing-sellmeier-reviewed.md](../../../reports/data/six-digit-glass-codes-missing-sellmeier-reviewed.md).

## 2026-06-25 — Patent partial-dispersion and APD status recheck

Reviewed Example 4 Table 10 against the authored element metadata. Table 10 lists θgF for every glass row, but that does not mean every listed element should show the APD badge in the inspector. The data file now transcribes the patent partial-dispersion information as structured `dPgF` values using the project normal-line formula `ΔPgF = θgF - (0.6438 - 0.001682 * νd)`.

| Element(s) | Field | Before | After | Justification |
|---|---|---|---|---|
| L11-L33 | `dPgF` | omitted | patent-derived values from −0.00831 to +0.04980 | Table 10 publishes θgF for each material row; structured `dPgF` preserves that patent information for the chromatic fallback path, especially for unresolved code-only glasses such as 585587. |
| L13, L24, L26 | `apd` / `apdNote` | ED/Super ED rows flagged, no numeric ΔPgF in note | retained `apd: "patent"` and added ΔPgF notes | The two ED glasses are ΔPgF ≈ +0.031 and the Super ED glass is ΔPgF ≈ +0.0498, matching their role in Fujifilm's ED/Super ED count. |
| L15 | `apd` / `apdNote` | `apd: "patent"` from θgF row | retained `apd: "patent"` with ΔPgF ≈ +0.01642 | The dense flint's positive deviation is materially above the ordinary rows and supports the high-θgF chromatic-partner role in D1. |
| L14, L16, L17, L21, L22, L23, L32, L33 | `apd` / `apdNote` | `apd: "patent"` from θgF row | `apd: false`; ordinary θgF prose note removed | Their deviations are modest (about −0.0083 to +0.0053), so the patent θgF values are retained in `dPgF` without displaying them as APD special-glass rows. |

Notes:

- No radius, spacing, focus, surface-order, or glass-name changes were made.
- No semi-diameter edits were made. The existing `sd` values still follow the patent ED/2 values, except surfaces 7 and 25A where the file header documents the small render-clearance trims.

## 2026-08-18 — K-CSK120(M) coefficient backfill

- Visually rechecked local `patents/WO2024195273A1.pdf`, PDF page 53, Example 4 / Table 10. Surfaces 1, 20, and 24 repeat `nd = 1.58480`, `νd = 58.71`, and `θgF = 0.54116`.
- Added Sumita K-CSK120(M) from the first-party 2025-11-07 all-glass AGF. Its coefficient curve evaluates to `1.584438 / 59.119 / 0.541114`, and the source identifies the molding-state variant.
- Relabeled L11, L25, and L31 to `K-CSK120-M` as catalog equivalents while retaining patent code `585587`, the patent-authored `dPgF`, and the unspecified production supplier. No prescription geometry changed.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “横倍率 −0.2081” → `"0.2081"` | WO 2024/195273 A1, Example 4 (PDF p. 53) | 137.03 mm, first-surface | in focus 0.20816; at the declared distance 0.20815; −0.00 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-31 — Cross-section and rim check

Example 4, page 125. S1A–2A span about 17 px / 3.31 mm. Lands at S2A, S4 and S20A. WO2024195273A1. The Fujifilm GF 30mm TS diagram confirms the two front shoulders and the step on the negative asphere in G2. Stop each cap at its effective radius and carry the flats to the opposite rims of 24.2475, 17.045 and 11.143 mm. Keep the smaller steps at shared glass interfaces continuous. Sampled MTF and relative illumination were identical at full and half pupil radius.

[Manufacturer section](https://fujifilm-x.b-cdn.net/wp-content/uploads/2023/09/wfqs_GF30mmF5.6_lens_configuration_jp.png?height=320&width=380)

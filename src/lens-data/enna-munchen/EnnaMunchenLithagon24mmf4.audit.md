# Audit Log - ENNA MÜNCHEN LITHAGON 24mm f/4

Patent: DE 1 228 820 B, sole claimed prescription

## 2026-07-30 - Glass-code source review

### Patent verification

- Rendered and visually reviewed page 1 of local `patents/DE_1228820_B.pdf`.
- The sole claim table prints L4 at `nd = 1.51895`, `vd = 57.3`, confirming the stored prescription coordinate.
- The patent supplies no glassmaker, glass name, secondary line index, or partial-dispersion value.

### Catalog disposition

- Rechecked the current and discontinued-inclusive first-party OHARA, HOYA, and SUMITA coefficient catalogs.
- OHARA NSL2/S-NSL2, OHARA NSL3/S-NSL3, HOYA E-C3, and SUMITA K3 provide nearby crown curves, but the patent has no independent spectral or supplier evidence that selects one.
- Replaced the unsupported `K4-class` attribution with explicit `Unmatched 519573 crown glass` wording. L4 intentionally remains on its patent-coordinate Abbe fallback.

### Report correction

- Corrected the generated-report patent parser to retain spaces inside legacy publication numbers. `DE 1 228 820 B` now resolves to `patents/DE_1228820_B.pdf` instead of colliding with an unrelated filename containing the single digit previously parsed from the subtitle.

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/DE_1228820_B.pdf`. The patent publishes the f = 100 prescription, f/4 relative aperture, 85 degree field, and drawing sheet, but no clear-aperture or semi-diameter table.
- The drawing shows the F section as the largest part, with L1 slightly broader than L2, the positive M singlet moderately smaller, and the rear H section as a compact group. L4/L5 are small stop-adjacent positive elements, L6 is the taller dense-flint negative, and L7 is a thin final positive element rather than a large rear collector.
- Stored SDs follow that silhouette: 15.0 / 14.05 mm for the front negative pair, 11.0 mm for the median singlet, roughly 7.8-7.95 mm through the main rear section, and 6.45 mm for the thin final member.
- No SD values changed. Current values remain inferred from the patent figure, f/4 entrance-pupil geometry, rendered edge thickness, cross-gap sag limits, and same-element diameter constraints.

## 2026-08-18 — L4 J-K3 coefficient assignment

- Visually rechecked `patents/DE_1228820_B.pdf`, PDF page 1. L4 remains `nd = 1.519573`, `νd = 59.4`.
- Hikari J-K3 is within the runtime catalog-equivalent window (`Δnd = -0.000720`, `Δνd = +1.52`).
- Relabeled L4 as a J-K3 optical equivalent while leaving the production supplier unspecified. No prescription geometry changed.

## 2026-12-24 — L4 glass label

- Printed pair 1.51895 / 57.3. L4 now takes the curve of the discontinued SCHOTT K4 (1.51895 / 57.40; Δnd 0.0000, Δνd +0.10), for which no coefficients were available in the earlier entries, in place of Hikari J-K3, which missed by −0.0007 in nd and +1.52 in νd. The trace keeps the printed nd; only the dispersion curve changes.
- On axis at infinity, relative to the d focus, g moves from −0.152 to −0.178 mm, F from −0.134 to −0.148 mm and C from +0.098 to +0.104 mm.
- The only drawing (PDF page 2) is the lens section. The patent has no aberration figure, so there is no colour check.

## 2027-01-01 — Production section and aperture review

DE 1228820 sole infinity. The Exakta 24/4 listed at 198 g, 52 mm filter and 7/7 uses seven blades according to both registers. The two entries could share data. Do not transfer observations from the 24/3.5 or later Macro-Ennalyt.

Record 7 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[thelensdb.com](https://thelensdb.com/lenses/enna-munchen-lithagon-24mm-f4-1960) · [lens-database.com](https://lens-database.com/lens/107009-enna-munchen-lithagon-24mm-f4)

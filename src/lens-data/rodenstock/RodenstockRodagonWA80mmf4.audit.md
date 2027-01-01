# Audit Log - RODENSTOCK RODAGON-WA 80mm f/4

Patent: DE 2818435 B1, sole worked example.

## 2026-06-25 - SD silhouette and APD classification pass

### Semi-diameter review

- Rechecked the rendered section against the patent drawing sheet in `patents/DE_2818435_B1.pdf`.
- Retuned the estimated semi-diameters so the outer cemented doublets, stop-adjacent singlets, and rear doublet shoulders better match the patent figure while preserving validation-safe cross-gap clearances. The final clear-aperture estimates are mirror-paired around the stop where the Rodagon-WA section supports quasi-symmetry.
- The aperture-stop semi-diameter was left at the computed f/4 physical value; only glass clear-aperture estimates were adjusted.

### Glass classification

| Element | Before | After | Justification |
|---|---|---|---|
| L1 | `apd: "inferred"` | `apd: false` | N-LAK9 dPgF/line-index metadata is catalog-derived; the patent does not claim an APD role. |
| L2 | `apd: "inferred"` | `apd: false` | N-KZFS4 is a plausible Schott-class short flint, but the patent table does not publish partial-dispersion data or an APO/APD condition. |
| L3 | `apd: "inferred"` | `apd: false` | N-SK16 is ordinary dense crown metadata here. |
| L4 | `apd: "inferred"` | `apd: false` | Same N-SK16 reasoning as L3. |
| L5 | `apd: "inferred"` | `apd: false` | Same N-KZFS4 reasoning as L2. |
| L6 | `apd: "inferred"` | `apd: false` | Same N-SK16 reasoning as L3. |

The structured `dPgF`, `nC`, `nF`, and `ng` values remain in the data file to preserve chromatic interpolation quality. The change only removes misleading APD badges from the UI.

## 2026-12-31 — Cross-section and traced aperture

DE 2818435 B1, PDF p. 3, optical section in `patents/DE_2818435_B1.pdf`. The axial fit is approximately 8.765 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates.

The two faces flanking the stop were below the axial requirement. [Rodenstock Enlarging Lenses, p. 8](https://www.photocornucopia.com/archive/62/Rodenstock%20Enlarging%20Lenses.pdf#page=8) confirms the two outer doublets and the smaller stepped blanks facing the stop. The patent section spans about 547 pixels over 36.44 mm between outer vertices in the enlarged crop. The modeled outer radii are about 15.1 and 13.7 mm. Lands approximate the short bevels. The facing surfaces at S3–4 and S7–8 retain a small clearance instead of drawing literal contact.

The centered, wide-open infinity trace changed from f/4.218 to f/4.000. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.

# Audit Log — Nikon W-Nikkor 35mm f/1.8

Patent: US 2,896,506, Claim 3

## 2026-06-19 — Local patent and figure review

- Local patent source: `patents/US2896506.pdf` (untracked local file).
- Rendered page images and `pdftotext -layout` output were checked for Claim 3 and the patent figure.

### Prescription and layout

- Claim 3 was matched against the data file after scaling the patent's normalized `f = 1` prescription by 35x: radii, thicknesses, spacings, `nd`, and `vd` agree with the printed table.
- The patent places the diaphragm in the `r5`-`r6` air space but does not publish the exact axial split. The data file keeps the printed total spacing by inserting `STO` at the midpoint.
- The patent figure supports the five-component layout: front positive singlet, cemented positive/negative pair, central negative meniscus behind the stop, rear positive singlet, and rear positive/negative cemented pair.

### Semi-diameters

- The patent does not publish clear semi-diameters.
- The authored SDs follow the patent figure's compact stop region and larger front/rear component envelopes. They pass rim, edge-thickness, SD-ratio, and cross-gap clearance checks after 35x scaling.

### Glass disposition

- Stored `nd`/`vd` values match Claim 3.
- Current Nikon J-series matches were retained for L1, L4, L5, L6, and L7 where the class assignment is defensible.
- L2 (`662/577`) and L3 (`621/380`) remain intentionally unmatched vintage glasses because no exact coefficient-backed current catalog match was verified.

## 2026-08-21 — HOYA F9 legacy-curve recovery

- Visually rechecked local `patents/US2896506.pdf`, PDF page 3, claim 3. L3 is printed at `nd = 1.6206`, `νd = 38.0`; the table defines these as d-line coordinates and does not name a supplier.
- Added HOYA F9 from the first-party 2026-07-07 obsolete-inclusive OpticStudio catalog. Its polynomial evaluates to `1.620446 / 38.090`, within `Δnd = -0.000154` and `Δνd = +0.090` of the patent row.
- Relabeled L3 as an F9 legacy catalog equivalent while retaining the patent coordinates and leaving the production supplier unspecified. L2 remains unresolved; no geometry changed.

## 2026-12-31 — Inferred rim heights

Compared US 2,896,506, PDF p. 1 in `patents/US2896506.pdf`, with the Sole example model. The outline fit is approximately 4.17 px/mm at a page length of 870 pixels. The cemented front pair narrows toward the stop. Only its seam needs more height.

The wide-open axial ray sets the minimum clear radii in millimeters — S4 from 7.6 to 8.2. These values are inferred. The centered infinity trace changed from f/1.909 to f/1.800. The chief ray reached 100.00% of the format corner before and 100.00% after. Canonical validation passed without hidden trim. The patent does not establish the exact bevel dimensions.

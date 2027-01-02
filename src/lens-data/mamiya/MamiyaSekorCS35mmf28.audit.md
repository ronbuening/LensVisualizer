# Audit Log - Mamiya-Sekor CS 35mm f/2.8

Patent: JP 1978-066222 A, Example 1
Catalog version: local working tree, 2026-08-07

## 2026-08-07 - Glass classification and Sellmeier audit

### Catalog-equivalent review

| Element | Patent coordinates | Disposition | Reasoning |
|---|---:|---|---|
| G1, G3 | 1.48749 / 70.1 | S-FSL5 catalog equivalent | Existing catalog entry reproduces `nd` and differs by only about +0.14 in `vd`; used as a dispersion model without asserting the production supplier |
| G2 | 1.69480 / 55.5 | Retained unmatched | No public coefficient-backed entry closely reproduces both coordinates; the nearest common lanthanum-crown family is about +0.002 in `nd` |
| G4 | 1.75520 / 27.5 | Retained 755275 dense-flint class | Existing code resolution supplies trusted Sellmeier data; vendor identity remains ambiguous between close public entries |
| G5 | 1.74400 / 44.8 | Retained 744448 lanthanum-flint class | Existing code resolution supplies trusted Sellmeier data; the patent does not identify a production melt |
| G6 | 1.71300 / 53.9 | Retained 713539 lanthanum-crown class | Existing code resolution supplies trusted Sellmeier data; vendor identity remains ambiguous between close public entries |

### Coverage result

- Strict and trusted Sellmeier coverage increased from 3/6 to 5/6 elements after assigning the existing S-FSL5 catalog equivalent to G1 and G3.
- No new catalog entry was added. G2 lacks a source-backed public identity and coefficients, so creating an entry would encode unsupported dispersion data.
- The other three catalog-resolved classes remain vendor-neutral because the numerical match does not establish Mamiya's production supplier.

### Diagram and source review

- No matching local patent PDF is present in `patents/`, so the project's patent-figure audit procedure blocks a direct semi-diameter revision for this lens. The current image-circle audit reports zero undersized surfaces.
- Reviewed all six surface-derived element types, air-spaced group boundaries, and rounded Abbe badges; they agree with the stored prescription.
- Shortened the crowded functional captions from `FRONT G1–G2`, `MIDDLE G3–G4`, and `REAR G5–G6` to `G1–G2`, `G3–G4`, and `G5–G6` without changing their physical spans.
- The production display name `MAMIYA-SEKOR CS 35mm f/2.8` remains correct.

## 2026-12-31 — Manufacturer and patent sections

[Mamiya’s CS chart, printed p. 27](https://cameramanuals.org/mamiya_pdf/mamiya_nc_1000s-german.pdf#page=29) and JP S53-66222 A, Fig. 1 (PDF p. 3) show the front meniscus with a flat shoulder and a nearly level run of smaller rims. The patent drawing is schematic. The second element spans about 181 native pixels for 10.9837 mm (16.5 px/mm), while the whole stack is stretched around the iris. Use the local scale for the 229 px front and 154 px smaller blanks. Retain the published axial gaps.

S2 ends at about 169/229 = 0.738 ± 0.008 of the front radius, allowing one pixel per endpoint. A direct cut there would clip the uncut beam at 11.376 mm. A 5.95 mm depth ends the cap at 11.480 mm, retaining a 2.42 mm land to 13.9 mm. The G4 rear bevel is diagonal. Preserve the 6.55 and 7.25 mm clear radii facing across the tight G4–G5 gap. The resulting tapers approximate the drawn edge.

All authored zoom stations pass the axial aperture check and reach the format corner at infinity. Glass, curvature, spacing and iris are unchanged.

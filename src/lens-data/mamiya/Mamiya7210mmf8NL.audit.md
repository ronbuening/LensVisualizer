# Audit Log - Mamiya N 210mm f/8 L

Patent: JP 2000-028919 A, Example 1 / Figure 1
Catalog version: local working tree, 2026-08-07

## 2026-08-07 - Patent-figure semi-diameter audit

### Figure evidence

- Rendered patent PDF page 5 at high resolution and isolated the Figure 1 optical section from dimension labels and leader lines.
- The front three-element block was materially too tall in the original model. Its authored 19.2–22.5 mm surface semi-diameters exceeded the figure silhouette by roughly 25–31%.
- The rear group remained within normal raster, line-width, and crop uncertainty, so its existing semi-diameters were retained.
- The patent does not publish numerical clear apertures; these remain figure-constrained modeling inferences.

| Surfaces | Before | Figure estimate | After | Decision |
|---|---:|---:|---:|---|
| 1–2 | 22.5 mm | approximately 15.5 mm | 15.5 mm | Tightened to the front-meniscus silhouette |
| 3–5 | 19.2 mm | approximately 14.5 mm | 14.5 mm | Tightened to the cemented-doublet silhouette |
| 6–7 | 15.5 mm | approximately 14–16 mm | 15.5 mm | Retained within drawing uncertainty |
| 8–12 | 22.5–24.5 mm | approximately 20–24 mm | 22.5–24.5 mm | Retained within drawing uncertainty |

### Geometry and tracing checks

- The updated values preserve positive edge thickness, valid spherical domains, and the authored cross-gap geometry.

### Glass and identity review

- Retained the patent-coordinate glass classes because the patent supplies `nd` and `vd` without coefficient-backed production identities.
- Marked L2 as `APD (INFERRED)`: its `nd = 1.49700`, `vd = 81.6` coordinates identify the ED/APD fluorophosphate-crown class, while the note preserves that the patent supplies no partial-dispersion table or unique production melt.
- Corrected the display name from “Mamiya 7 210mm f/8 N L” to the production ordering “Mamiya N 210mm f/8 L.”

### Screenshot follow-up

- Re-measured the supplied site diagram against the isolated patent figure. The rear group differs by approximately 13–20%, below the audit procedure's approximately 25% strong-evidence threshold; leader-line contamination prevents an independent reliable measurement of the central elements.
- No additional semi-diameter change was justified. Element shapes, D1/D2 boundaries, functional-group labels, and rounded Abbe badges agree with the prescription.

## 2026-12-31 — Production drawing comparison

JP 2000-028919 A, Example 1 Fig. 1 at infinity. Mamiya 7II brochure p. 18, right-hand 210 mm f/8 drawing. A front singlet almost touches the smaller cemented pair, with a long diaphragm space before the isolated weak L4. The flared negative member cemented to L6 and the taller final meniscus agree. The brochure puts L7 at about 1.26 times L1 height, compared with 1.58 in the former model and about 1.3 in Fig. 1. The rear rim ordering agrees, but neither drawing specifies the optical opening.

[Section 1](https://ianbfoto.com/downloads/Brochures/Mamiya_7II_Brochure_English.pdf#page=18)

At a 316 px first-to-last vertex span for 104.077 mm, the brochure gives roughly 59 px at L5–6 and 66 px at L7. That implies about 19.4 and 21.7 mm. The corresponding Fig. 1 half-heights also favor a smaller rear block. Set S8–10 to 19.5 mm and S11–12 to 21.5 mm, keeping all other lens and stop coordinates. The heights remain schematic estimates.

At infinity, f/8.15 still passes and the chief ray reaches the frame corner at 11.91°. The full-opening corner pupil fraction changes from 0.600 to 0.568 and relative illumination from 0.540 to 0.510. Photopic diffraction sagittal/tangential changes from 0.899/0.888 to 0.900/0.881 at 10 lp/mm and from 0.576/0.654 to 0.569/0.637 at 30. At half stop radius both frequencies agree to five decimals. No validation errors, image-circle shortfall or hidden trim. The source gives no finite station.

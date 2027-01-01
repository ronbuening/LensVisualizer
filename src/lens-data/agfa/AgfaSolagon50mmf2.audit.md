# Audit Log - AGFA SOLAGON 50mm f/2

Patent: US 2,745,315, Example 1

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US2745315.pdf`. The patent publishes the f = 100 mm Example 1 prescription and Fig. 1 section, but no clear-aperture or semi-diameter table.
- Fig. 1 confirms the disturbed-symmetry double-Gauss layout: tall outer positive singlets, two negative cemented menisci facing the central stop, and a rear singlet of similar height to the rear meniscus group.
- Stored SDs preserve that broad f/2 silhouette while respecting the tight spherical-rim limit at the stop-facing R5 surface and the narrow rear L5-L6 air gap.
- No SD values changed. Current values remain inferred from paraxial marginal/chief-ray traces, figure proportions, edge-thickness checks, spherical-rim limits, and same-element diameter constraints.

## 2026-08-11 — Phase 92 HOYA F7 recovery

- Visually rechecked US 2,745,315 Examples 1–3 on rendered PDF pages 2–3: L3 and L4 use the rounded
  `1.6254 / 35.6` flint coordinate.
- Added the official legacy HOYA F7 row (`1.625363 / 35.583498`, code `625356`) and used it as the
  coefficient-backed optical equivalent for both elements.
- The production supplier remains unspecified. No prescription geometry, aperture, or semi-diameter values changed.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design: 2` from US 2,745,315 p. 2, col. 2, lines 49–51 ("equivalent focal length f=100 mm. and a
  relative aperture F:2", the sentence introducing Example 1). The stop's `nominalFNumber` 2 matches it. No optical
  value changed.

## 2026-12-31 — Aperture at the height plotted in Fig. 2

[US 2,745,315](https://patents.google.com/patent/US2745315A/en), Fig. 2, plots the marginal
height at 25 on the 100 mm scale. On the 50 mm model an infinity ray at 12.5 mm reaches S3
at 11.573 mm with clipping disabled. The full modeled iris ray needs 11.702 mm at S3 and
11.216 mm at S4. Fig. 1 suggests about 11 mm at the second element. The aberration plot
does not specify a mechanical rim, and the [Super Silette booklet, p. 35](https://cameramanuals.org/agfa_ansco/agfa_super_silette_solagon.pdf#page=36)
supplies depth of field rather than a section. Retain the 11.2 mm rim pending independent evidence.

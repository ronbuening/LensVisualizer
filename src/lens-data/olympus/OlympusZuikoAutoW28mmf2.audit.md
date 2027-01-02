# Audit Log - Olympus Zuiko Auto-W 28mm f/2

Patent: US 3,862,794 A, Embodiment 2 / Table 2 / Claim 4

## 2026-07-30 - High-frequency glass-code review

- Visually rechecked the three `504668` rows at `nd = 1.50378`, `vd = 66.8`.
- No reviewed public coefficient row reproduces both coordinates within the runtime safety window. N-BK10 is not a
  defensible assignment because its d-line index is too far from the patent row.
- Retained the explicit unmatched `504668` annotation and the analysis warning against N-BK10. No supplier,
  partial-dispersion behavior, prescription geometry, stop, focus, or semi-diameter values changed.

## 2026-08-11 — Phase 92 HOYA PC1 recovery

- Visually rechecked US 3,862,794 Table 2 on rendered PDF page 8: L2, L3, and L4a are each
  `1.50378 / 66.8`.
- HOYA's official obsolete-inclusive catalog contains PC1 at `1.503779 / 66.887120`, effectively coincident with
  the patent coordinate and substantially stronger than the rejected N-BK10 proposal.
- Relabeled the three elements as PC1 optical equivalents and synchronized the analysis. The production supplier
  remains unspecified; no geometry, stop, focus, or semi-diameter values changed.

## 2026-12-31 — Cross-section refinement

Table 2 of US 3,862,794 identifies Fig. 2 on PDF p. 2. The earlier overlay used Fig. 4. The [archived OM 28 mm f/2 section](https://esif.world-traveller.org/om-sif/lensgroup/images/28mmf2_diagram.jpg) confirms the high first element, stepped second meniscus and short flat inside the third. The archive does not identify the original print edition. Across 49.58 mm the patent vertices span approximately 806 native pixels (16.3 px/mm).

At S4 the cap ends at about 172 px, followed by a short flat and then a sloping bevel. Keep the 10.15 mm clear cap and extend the flat to 13.2 mm. The front face reaches 16.4 mm. A depth cut would open the underlying cap to rays out to 11.39 mm in the uncut check. The extension preserves optical clearance. At S6 the measured ratio is about 167/202 = 0.827 ± 0.009 with one native pixel of uncertainty at both endpoints. The inferred 3.86 mm depth leaves a 10.251 mm cap and a land to 12.4 mm. Maximum uncut beam reach is 9.518 mm. The rear stack follows the lower, nearly level central rims and the taller final lens.

The axial aperture check passes. The chief ray reaches the format corner at infinity. Optical curvature, glass, spacing and iris remain unchanged.

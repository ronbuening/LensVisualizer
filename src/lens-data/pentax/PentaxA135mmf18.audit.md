# Audit Log — Pentax A* 135mm f/1.8

Patent: US 4,447,137, Example 2

## 2026-06-23 — Pentax folder patent audit

### Patent evidence

- Rechecked local patent file `patents/US4447137.pdf`.
- Reviewed the first drawing sheet; it confirms the large front telephoto group, smaller internal stop region, and separated rear components modeled in the data file.

### Disposition

- Glass labels remain unchanged. The unresolved `K-LaFn11 (Sumita) / H-LaF72 class` row remains unresolved because no exact current public catalog match was identified for nd = 1.72000, vd = 46.0.
- APD status remains `false`; the patent lists nd/vd only and provides no partial-dispersion evidence.
- No patent clear-aperture or semi-diameter table was found. Existing SDs remain unchanged; the current notes correctly treat the stop placement and SDs as conservative visualization estimates.

## 2026-12-31 — Cross-section and traced aperture

US 4,447,137, PDF p. 4, Fig. 5 in `patents/US4447137.pdf`. The axial fit is approximately 2.354 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates.

Example 2 is on sheet 3, not the first drawing sheet. The last three blanks measure about 18–20 mm in radius. The front of L2 must pass the axial beam. Its cemented face stays smaller because extending the whole pair to that size would give L3 negative edge thickness.

The centered, wide-open infinity trace changed from f/1.948 to f/1.800. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.

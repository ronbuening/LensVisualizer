# Audit Log — Pentax 645-A 45mm f/2.8

Patent: US 4,487,485, Example 1

## 2026-06-23 — Pentax folder patent audit

### Patent evidence

- Local file `patents/US4487485.pdf` was not present, so this pass used the public Google Patents page/PDF for US 4,487,485.
- Checked the public patent text and first drawing sheet against the current data file.
- The drawing confirms the nine-element retrofocus layout, stop-area placement, and broad front/rear proportions used by the current SD estimates.

### Disposition

- Glass labels remain unchanged; the current OHARA-class labels match the stored patent nd/vd coordinates.
- APD status remains `false` for all elements; the patent lists nd/vd only and does not tabulate partial dispersion.
- No patent clear-aperture or semi-diameter table was found. Existing SDs remain renderer estimates and no proportional conflict was found against the patent drawing.

## 2026-12-31 — Cross-section and traced aperture

US 4,487,485, PDF p. 2, Fig. 1 in `patents/US_4487485_A.pdf`. The axial fit is approximately 2.645 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates.

The first blank is taller than the initial estimate. The rear lenses now use the flat outer edges in the section. The bevels on L2 and L3 remain approximate.

The centered, wide-open infinity trace remained at f/2.800. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.

# Audit Log - Canon FD 300mm f/4 S.S.C.

Patent: US 4,251,133, Numerical Example 3

## 2026-06-25 - Canon folder patent audit

### Phase 1 - Glass corrections

- Rechecked the local patent PDF `patents/US4251133.pdf`, data file, and analysis sidecar.
- No glass label changes were needed. The current labels match the patent nd/vd pairs to the expected vintage-table precision.
- No element requires high-index status; all stored nd values are below 1.8.

### Phase 2 - Retained-information audit

- The patent does not publish clear apertures. Existing SDs remain inferred from f/4 entrance-pupil geometry, chief-ray behavior, barrel constraints, and renderer checks after scaling to 300 mm.
- Retained the computed BFD replacement for the rounded patent b.f. row and the paraxially solved 3.0 m close-focus state.

## 2026-12-31 — Cross-section and traced aperture

US 4,251,133, PDF p. 3, Fig. 3 in `patents/US4251133.pdf`. The axial fit is approximately 1.558 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates.

The fourth lens is shorter than the first three. The edge is squared at the mean height of the scanned upper and lower rims.

The centered, wide-open infinity trace remained at f/4.000. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.

# Canon 50mm f/2.8 Patent Audit

## 2026-08-18 — Glass catalog-equivalent review

- Visually checked `patents/US2838978.pdf`, PDF page 3. The worked prescription confirms L2 at `nd = 1.5930`, `νd = 34.3` (code `593343`).
- OHARA S-FTM16 is the closest safe coefficient-backed row (`Δnd = -0.000299`, `Δνd = +1.01`) within the runtime catalog-equivalent tolerances.
- Relabeled L2 as an S-FTM16 catalog equivalent while leaving the production supplier unspecified. No prescription geometry changed.

## 2026-12-31 — Cross-section and traced aperture

US 2,838,978, PDF p. 1, Fig. 1 in `patents/US2838978.pdf`. The axial fit is approximately 4.100 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates.

The front lens and rear doublet are smaller than the original estimates. L2 tapers toward the stop and no longer needs display clipping at surface 4.

The centered, wide-open infinity trace remained at f/2.800. The chief ray reached 98.02% of the format corner before and 98.02% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.

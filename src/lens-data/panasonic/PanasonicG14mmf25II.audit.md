# Audit Log - Panasonic Lumix G 14mm f/2.5 II ASPH

Patent: US 2013/0148006 A1, Numerical Example 1

## 2026-06-24 - Systematic patent-table audit

### Patent evidence

- Re-extracted `patents/US20130148006A1.pdf` and checked Numerical Example 1 surface data, aspheres, conditional-expression table, and the patent effective-diameter column.
- Patent surface 6 remains omitted as an optically neutral flare-cut diaphragm, and the patent's 0.01 mm adhesive medium remains modeled explicitly as C1.

### Disposition

| Area | Disposition |
|---|---|
| Prescription | No numeric changes. Current radii/thicknesses/aspheres match the patent-derived model. |
| Glass labels | No relabels. The unmatched 684313 rear dense flint remains conservative because nearby S-TIM28 / M-FD80 candidates do not match nd exactly. |
| APD | No APD changes. The design uses conventional glass classes and molded aspheres rather than ED/APD elements. |
| High-index status | L2 and L4 remain high-index lanthanum-class rows supported by the patent nd values. |
| SDs | No changes. Patent effective diameters are already used as semi-diameters, with surface 7 padded only enough to satisfy the renderer's element-SD-ratio guard while preserving downstream patent apertures. |

## 2026-12-22 — S6, defer

US 2013/0148006 A1, Embodiment 1. S6 is adjacent to the iris. The midpoint of the following space tests
possible clipping. A separate flare diaphragm requires a verified offset and aperture independent of
stop-down.

Wide-open exact traces at 50% of gap after STO give peak sampled axial / all-field radii of 3.08 / 3.27 mm.
Illustrative circular limits of 3.17 / 3.33 mm reject at most 1.0% / 0.0% of otherwise passing off-axis cells
on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

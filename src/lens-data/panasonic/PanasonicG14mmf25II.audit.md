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

## 2026-12-22 — S6 source check

[US 2013/0148006 A1](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20130148006),
¶0075–0080, Fig. 1 and Table 1 (PDF 2, 25, 30). S6 effective entry 3.100 mm, consistent with a radius. S6 is
3.28380 mm behind A and 1.64960 mm before S7 at infinity. The stop carrier is unspecified as G2 focuses. The
heading says diameter, yet the 3.110 iris entry matches a 3.11056 mm radius. Halving S6 incorrectly rejects
328 of 448 axial cells. An iris-fixed ring overlaps S7 at modeled close focus. A G2 mount clears the glass but
the patent does not identify that attachment.

At the source plane a 3.100 mm trial cuts 0 / 34 / 8 / 2 of 448 sampled cells at 0 / 50 / 90 / 100% field. At
close focus the iris-fixed interpretation leaves just 0.741 mm to the front vertex, less than the 1.175 mm rim
projection. Following S7 would leave 0.474 mm of clearance. No close spacing was printed.

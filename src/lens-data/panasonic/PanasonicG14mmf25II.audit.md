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

## 2026-12-23 — S7 effective radius on L3

[US 2013/0148006 A1](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20130148006#page=30)
and [US 8,717,682 B2](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8717682#page=30),
Numerical Example 1, Tables 1 and 3. Table 1 lists 3.396 for the front face of L3 under “Effective
diameter.” Its 3.110 iris entry agrees with the 3.11058 mm radius obtained by propagating the
entrance radius (14.5457 mm / (2 × 2.52134)) through S1–S4. Across all ten examples the listed
iris values agree with the calculated radii to about 2.1% or better. Halving the S7 entry passes
only 2,244 of 7,232 aimed axial samples at infinity, wide open. A 3.396 mm radius passes all of them.

Use `clearSd: 3.396` at the curved S7 hit, moving with G2. Keep `sd: 3.477` for the drawing
because S8's 4.346 mm radius divided by the 1.25 ratio limit gives 3.4768 mm. Figure 1 and
[Panasonic's section](https://web.archive.org/web/20230725051918id_/https://panasonic.jp/dc/lens/products/lumix_g_14_2/img/lumix_g_14_2_bnr01_pc.jpg)
leave the production edge unmeasured. The entry may describe the design ray envelope. A dimensioned
L3 cell drawing or a calibrated measurement of the unobscured face would resolve that uncertainty.
All 17 drawing paths, vertices, iris, entrance pupil and image plane matched at 33 focus settings.

### Independent chart check

The radius came from Table 1 before comparison with the archived
[H-H014A chart](https://web.archive.org/web/20230725051919id_/https://panasonic.jp/dc/lens/products/lumix_g_14_2/img/lumix_g_14_2_bnr02_pc.jpg).
Use 21 equally spaced corrected heights from 0 to 10.82 mm, approximating Panasonic's correction
by rectilinear projection over the [75° diagonal](https://panasonic.jp/dc/products/H-H014A/spec.html).
The corner maps to 10.073 mm raw. Panasonic's exact correction and focus criterion are unknown.
At infinity, f/2.52134, both photopic diffraction runs selected the same −29.698 µm axial shift.
All fields converged at a 128-wide pupil grid. Mean absolute MTF errors at 20 and 40 lp/mm were

| Comparison | Before | S7 only |
|---|---:|---:|
| Sagittal | 0.03580 | 0.03913 |
| Tangential | 0.22546 | 0.21647 |
| Weaker direction at each height and frequency | 0.19396 | 0.18497 |
| Both directions, full field | 0.13063 | 0.12780 |
| Both directions, 50–90% field | 0.19364 | 0.19039 |

The small net gain includes worse sagittal agreement. At the design plane full-field error fell
from 0.23453 to 0.22848. Relative illumination at 37.5° fell from 36.48% to 35.60%.

S6 remains deferred because its attachment through focus is unresolved. At its tabulated
infinity position, a separate 3.100 mm S6 trial already blocks most rays rejected by S7.
Adding S7 to that trial changes full-field error only from 0.12955 to 0.12946 at the same axial
focus. The modeled S7 opening supplies no evidence for how S6 moves.

## 2027-01-01 — Production drawing comparison

US 2013/0148006 A1 Embodiment 1 Fig. 1 infinity. Panasonic LUMIX H-H014A catalog PDF p. 30 top left. Front pair of unequal heights, broad intervening gap to a noticeably smaller waisted compound, pink convex asphere and isolated thin negative tail at larger height support Fig. 1 layout. Focus unmarked. Tiny section cannot certify L3 clear edge, adhesive or flare plate.

[device.report, PDF p. 30](https://device.report/m/0eac5dc6728b7e8fef49a2f3cef75893d1c66a1a368514bff1ef76aa5ca09a1e.pdf#page=30) · [web.archive.org](https://web.archive.org/web/20230725051918id_/https://panasonic.jp/dc/lens/products/lumix_g_14_2/img/lumix_g_14_2_bnr01_pc.jpg)

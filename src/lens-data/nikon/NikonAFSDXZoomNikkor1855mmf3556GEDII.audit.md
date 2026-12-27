# Audit Log — Nikon AF-S DX Zoom-Nikkor 18-55mm f/3.5-5.6G ED II

Patent: US 2006/0007559 A1, Example 4 / Figure 13.

## 2026-08-30 — Integration, patent-figure SD, and glass audit

### Semi-diameter review

The patent does not publish clear apertures. Figure 13 was rendered from the supplied PDF page 14 at 600 dpi and its
optical rims were compared with the runtime lens silhouette. Leader lines, rays, brackets, and housing outlines were
excluded from the comparison.

| Surfaces | Before | After | Disposition |
|---|---:|---:|---|
| 4-5 | 13.2, 13.2 mm | 12.4, 12.4 mm | The G1 positive meniscus was visibly oversized relative to Figure 13. |

The other inferred apertures already follow the patent silhouette and remain unchanged.

### Glass classification

All seven optical-glass entries already resolve to compatible catalog curves; only the bonded aspheric resin remains
unresolved. No new catalog definition or relabel is justified. L2a is now explicitly marked `apd: "inferred"` because
its unique very-high-Abbe position is the defensible correlation with Nikon's one-ED production specification. The
annotation does not assert a composition, supplier, melt, or unreported partial-dispersion values.

### Metadata and analysis sync

- Corrected the production display name to Nikon's `f/3.5-5.6G` designation spacing.
- Updated the companion analysis with the inferred ED-role discipline and refined-rim verification wording.

## 2026-10-07 — Zoom iris and station f-numbers against the patent

The file declared one fixed wide-open iris for all three zoom stations. US 2006/0007559 A1 gives the aperture stop of
Example 4 a position and no diameter, and its printed f-numbers do not fit one stop radius, so the declaration is
removed and the iris is traced from each station's f-number.

| Field | Before | After | Source |
|---|---|---|---|
| `zoomApertureModel` | `"fixed-iris"` | absent (default per-station iris) | Table 4, printed p. 10: Specifications `FNO = 3.56-5.9`; surface 8 `Aperture Stop S` lists `d = 2.0000` and no diameter. Figs. 14 / 15 / 16 (Sheets 14-16 of 24): `FNO=3.56` / `FNO=4.65` / `FNO=5.90`. ¶0094 (printed p. 6): the plotted f-number is the value at maximum aperture. |
| Traced iris radius, 35.0 mm | 7.893 mm | 7.962 mm | Follows from Fig. 15 `FNO=4.65` by real marginal ray. |
| Traced iris radius, 53.5 mm | 7.893 mm | 8.007 mm | Follows from Fig. 16 `FNO=5.90` by real marginal ray. |
| Traced on-axis f-number, 35.0 mm | f/4.69 | f/4.65 | Fig. 15 `FNO=4.65`. |
| Traced on-axis f-number, 53.5 mm | f/5.98 | f/5.90 | Fig. 16 `FNO=5.90`. |

Why one radius does not fit:

- The radius each printed f-number needs is 7.893 / 7.962 / 8.007 mm by real marginal ray (spread 1.43%, 1.20% beyond
  print rounding) and 7.799 / 7.791 / 7.748 mm to first order (spread 0.65%, 0.43% beyond print rounding).
- A 7.799 mm first-order stop gives F/4.6451 and F/5.8617. The first rounds to Fig. 15's 4.65; the second agrees only
  with Table 4's one-decimal 5.9, not with Fig. 16's 5.90.
- The only fixed-diameter statement in the Example 4 description (¶0133, printed p. 9) concerns the flare stopper F,
  not the aperture stop S.

Confirmed unchanged:

- Example identity: all fourteen refracting/stop rows of Table 4, the surface 3 asphere data (`κ = 0.0375`, C3-C10), and
  the D5 / D14 / D15 variable intervals at infinity and closest focus match the file; surface 14 stores D14 + D15.
- Focal lengths: Table 4 `f = 18.50000 / 35.00000 / 53.50000`; the prescription computes 18.5000 / 35.0000 /
  53.5001 mm.
- `nominalFno` stays `[3.56, 4.65, 5.9]`, the values of Figs. 14-16.
- Stop position: 1.8 mm behind surface 7 and 2.0 mm ahead of surface 9, as Table 4 lists.
- Every semi-diameter, including the 7.799 mm on the STO row. The iris is the axial limiter at all three stations; no
  lens rim clips the wide-open axial beam.

Left open:

- The 7.799 mm on the STO row is the wide-state first-order value and is smaller than the traced iris radii
  (7.893-8.007 mm). It is left as authored.
- `fstopSeries` starts at the marketed 3.5 while the wide station opens to f/3.56, and the file has no `apertureDesign`
  field. Neither is touched because `nominalFno` is unchanged.

## 2026-10-29 — Original-figure shape and fresh glass reinspection

- Directly viewed `patents/US20060007559A1.pdf`: Figure 13, PDF page 14 at 600 dpi; Table 4, page 35; d-line convention, page 30; source FNO plots, pages 15–17. Every face and bonded boundary was inspected. No geometric change: the visible front compound land crosses the glass/resin interface. A coupled 15.5 mm interface/outer trial gives a −1.471 mm resin edge and exceeds the existing spherical rim limit. A resin-only land leaves a tapered substrate. Rejected both representations; no independently resolved exposed rear land elsewhere. No prescription coefficient, spacing, control, or tolerance changed.
- All eight source media retain exact `nd`/`νd` pairs at the d line. Seven current catalog curves are labeled as spectral proxies with production supplier unspecified: J-LASF016 (L1g/L2an), J-SFH2, H-FK61, N-BK7 (L2ap/Lbp), J-LASF010. The resin remains unresolved; no catalog row or source spectral value is invented. L2a's inferred ED role remains a qualified product correlation, not measured APD.
- Focused surface/image-circle audits pass. W/M/T axial aperture audits are iris-limited at source f/3.56/4.65/5.90. Current iris radii are 7.799001/7.790765/7.748381 mm; the public analysis/header now distinguish these from the earlier historical real-ray estimates. Nine actual zoom/focus SVG states have eight finite element paths and zero render trim. Source-coordinate/catalog consistency checks pass; shared dispersion/parity/partial tests: 3 files, 94 tests passed.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “β = -0.13159” → `"0.13159"` | US 2006/0007559 A1, Example 4 (PDF p. 35) | 112.06 mm, first-surface | in focus 0.13159; at the declared distance 0.13158; −0.00 quarter waves |
| 1 / 1 | “β = -0.23049” → `"0.23049"` | US 2006/0007559 A1, Example 4 (PDF p. 35) | 123.32 mm, first-surface | in focus 0.23048; at the declared distance 0.23048; −0.01 quarter waves |
| 2 / 1 | “β = -0.38023” → `"0.38023"` | US 2006/0007559 A1, Example 4 (PDF p. 35) | 112.17 mm, first-surface | in focus 0.38022; at the declared distance 0.38022; +0.00 quarter waves |

The patent prints a magnification and no object distance for these states. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-22 — S15, defer

US 2006/0007559 A1, Example 4. Flare stopper F moves in the combined D14 + D15 space. The midpoint follows
both ends and is only a sensitivity probe. Require its actual group attachment and opening.

Wide-open exact traces at 50% of gap after S14 give peak sampled axial / all-field radii of 3.50 / 11.83 mm.
Illustrative circular limits of 9.93 / 10.41 mm reject at most 85.1% / 59.4% of otherwise passing off-axis
cells on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

The wide close-focus corner chief was clipped. That point is excluded from the loss comparison.

## 2026-12-22 — S15 source check

[US 2006/0007559 A1](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20060007559), Fig. 13
and Table 4 (PDF 14, 35). Rear stopper F has its own track. D14 is 0 / 11.09166 / 23.52778 mm and D15 is
41.84285 / 50.91785 / 61.09285 mm at both focus settings. F coincides with S14 at wide. It moves relative to
the image and the rear element. No radius is printed. The printed positions replace a fractional-gap
hypothesis. A single vertex offset would be incorrect. The peak sampled radii at the printed positions are
10.523 mm, excluding unsolved field targets.

## 2026-12-23 — Flare stopper F, adopted

Restore flare stopper F as flat row `"15"` with `sd: 7.7` and split the last gap into the printed D14 and D15.

[US 2006/0007559 A1](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20060007559), ¶0133 (PDF 34):
“The above-mentioned flare stopper F has a fixed diameter aperture and moves independently along a moving trajectory
different from that of the second lens group G2 upon zooming.” Table 4 (PDF 35) gives the track, D14 = 0 / 11.09166 /
23.52778 mm. The size is not printed. The coma curves in Figs. 14–16 (PDF 15–17) supply it. The half axis spans about
350 px, and each end reads to about ±3 px.

| State, half-angle | Lower end | Height at F, iris fraction, mm | Height at F, image-side cone, mm |
|---|---|---|---|
| W 38.90 / 29.05 / 15.24° | 0.430 / 0.660 / 0.925 | 7.35 / 7.23 / 7.08 | **7.70** / 7.56 / 7.30 |
| M 22.30 / 16.04 / 8.14° | 0.345 / 0.650 / 0.900 | **7.54 / 7.43** / 6.78 | **7.68 / 7.65** / 6.94 |
| T 14.93 / 10.61 / 5.34° | 0.295 / 0.660 / 0.855 | **7.66 / 7.60** / 6.43 | **7.71 / 7.73** / 6.50 |

The patent does not define the axis. Read as a fraction of the image-side cone (tangent), five ends in three zoom states, 23.5 mm of travel apart,
meet F at 7.70 ± 0.03 mm. Read as a fraction of the iris, four ends give 7.56 ± 0.09 mm and the
wide end needs another limiter. Nikon's 28–80D, 28–200G and Nikon 1 10mm sheets of 1997–2010 also fit the cone, so F takes 7.7 mm.
The range over the readings is 7.55–7.75 mm.

**A second limit, not adopted.** The other four ends stop short of F. With a second opening beside F the nine ends fit within 0.012–0.018 of
the iris radius (RMS), on S12, S13 or S14 almost equally well (7.30, 7.20 and 7.40 mm on the cone reading, 7.05, 6.95 and 7.15 mm on
the iris reading). The curves do not say which face carries it. Without it the smallest fields keep too much light: the 5.34° tele end
is predicted at 1.00 against 0.855.

F meets the S14 vertex plane at wide. The face curves away from it, so the ring clears the glass by 0.8 mm at 7.7 mm.
The axial beam needs at most 5.87 mm at F. At infinity the passed iris area at 90% of the 14.2 mm
height falls from 71.7 to 55.1% at wide, 97.3 to 73.1% at mid and 99.2 to 69.9% at tele. Vertices, iris, image plane and
drawing paths are unchanged.

**Open.** The wide 38.90° upper end stands at −0.525 and crosses S4 at 13.6–13.9 mm on any reading. The 12.4 mm rims on S4 and S5 stop
that ray near the chief ray. This is a drawn-rim question and is left unchanged here.

The archive holds no MTF chart for this lens. As
sensitivity only, 30 lp/mm S/T at 11.5 mm height and infinity changes .505/.390 → .612/.474 at 18.5 mm and .542/.423 →
.680/.572 at 53.5 mm. Corner illumination changes .590 → .464 and .925 → .685.

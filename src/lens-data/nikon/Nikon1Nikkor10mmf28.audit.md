# Nikon 1 NIKKOR 10mm f/2.8 Patent Audit

## 2026-06-24 Patent Recheck

Reviewed local untracked patent file `patents/JP2011248340A.pdf`, Example 1.

### Prescription, Focus, And Aspheres

- The data file remains aligned to Example 1: `f = 10.30 mm`, `FNO = 2.92`, `2ω = 78.61°`, `Y = 8.20 mm`, and the six-element / five-group prescription.
- The patent close-focus table is for the 0.50 m state; the current variable gaps preserve that patent-published state rather than extrapolating to Nikon's 0.20 m production MFD.
- The filter/sensor stack remains excluded per corpus convention, with its optical path folded into the final air-equivalent BFD after surface 14A.
- The two aspherical surfaces remain correctly transcribed at surfaces 4A and 14A. The patent's `κ` convention is still correctly converted to renderer `K = κ - 1`.

### Glass And APD

- No glass relabels were needed. The generated Sellmeier report already shows full coverage for all six elements.
- The L25 `apd: "inferred"` note remains appropriate as a catalog/material-class inference for HOYA M-PCD51; the patent itself gives no partial-dispersion table.
- The patent publishes `nd`/`νd` and aspherical coefficients, but no `θgF`, `Pg,F`, `dPgF`, `nC`, `nF`, or `ng` rows for Example 1. Any line-index fields in the data file are catalog-backed helper values, not patent-published measurements.

### Semi-Diameters

- JP 2011-248340 A does not publish per-surface clear apertures or effective diameters for Example 1.
- Current SDs remain documented renderer estimates. They make rational sense against the patent drawing: compact front G1, tight powered G2 with a small stop at `sd = 2.23036 mm`, and a conservative cap on the steep aspherical surface 4A.

## 2026-09-23 — Filter stack modeled as `rearPlates`

- Replaced the folded 14.4310 / 14.6583 mm last gap with Example 1's physical stack (Table 1, PDF pp. 10–11): d14 =
  10.5166 / 10.7439 mm, then three unlabeled plates nd 1.51633, νd 64.14 (S-BSL7), t = 0.50 / 1.59 / 0.70 mm with
  air 1.11 / 0.30 mm between them and d20 = 0.6644 mm to the image.
- Paraxial check against the previous data: EFL identical and defocus unchanged at infinity and 0.50 m (|Δ| ≈ 1e-11 mm;
  the old fold was carried to full precision). Physical track grows by 0.950 mm to the patent's TL 37.9644 mm.

## 2026-11-14 — Source-backed finite conjugates

Patent: JP 2011-248340 A.

| Zoom / keyframe | Added distance | Source locator and matching gaps | Paraxial residual |
| --- | --- | --- | --- |
| 0 / 1 | 500 mm, image-plane | PDF p. 10; ¶0038; Table 1 (PDF p. 11), 近距離物体合焦時 column, d2=1.9061, d14=10.7439 mm | +0.000027303 mm; +0.002683 diffraction depths; alternate -1.670758 depths. |

- Zoom 0: the patent prints “近距離物体合焦時の撮影距離は０．５ｍ” without an explicit reference definition. The conjugate audit identifies the image-plane reference (`audit-resolved`).
- The authored gaps and image plane are retained.

## 2026-12-22 — S7 and S9, defer

JP 2011-248340 A, Example 1. FS1 and FS2 flank the working iris. The two half-gap tests bound different beams.
Resolve each split and diameter with the iris left at its authored location.

Wide-open exact traces on a 24 × 24 pupil grid. Loss is the largest extra rejection among passing
off-axis cells at either illustrative radius. The existing transcription supplies no measured openings.

| Test location | Peak axial / all rays, mm | Trial radii, mm | Extra loss, % |
| --- | ---: | ---: | ---: |
| 50% of gap after S6 | 2.25 / 2.56 | 2.32 / 2.43 | 5.8 / 2.2 |
| 50% of gap after STO | 2.21 / 2.53 | 2.28 / 2.39 | 6.2 / 2.7 |

## 2026-12-22 — S7 and S9 source check

[JP 2011-248340 A](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=JP002011248340A), Fig. 1
and Table 1 (printed pp. 10–11, 26). FS1 and FS2, diameters absent. FS1 is 0.30 mm behind S6, 1.70 mm before
S. FS2 is 1.55 mm behind S and 0.75 mm before S10. Both follow G2. Only D2, D14 and D20 vary at near focus.
The two stops flank the iris at fixed offsets. Use both tabulated splits in the check. The working iris and
all three camera-side plates remain independent. The peak sampled radii at the printed positions are 2.787 and
2.637 mm, excluding unsolved field targets.

## 2026-12-23 — FS1, FS2 and the S10 land, adopted

Add FS1 as an `airAperture` 0.30 mm behind S6 with a 2.31 mm radius and FS2 as one 1.55 mm behind the iris with a 2.34 mm
radius. Add `rimCutDepthMm: 0.57` on S10.

JP 2011-248340 A, Table 1 (printed p. 11) lists both stops with their spacings and no diameter. Fig. 2 plots
coma at four angles at infinity and at 0.50 m. The Google Patents drawings of the publication are about twice the
resolution of the DPMA scan. The half axis spans 119 px and each end reads to about ±0.005.

| Angle or object height | Upper end | Lower end |
|---|---:|---:|
| Infinity 39.30 / 34.86 / 29.71 / 21.98° | −0.425 / −0.549 / −0.665 / −0.810 | 0.478 / 0.579 / 0.672 / 0.789 |
| 0.50 m, 384.94 / 326.80 / 267.43 / 188.98 mm | −0.433 / −0.551 / −0.668 / −0.811 | 0.479 / 0.581 / 0.665 / 0.782 |

**What the axis measures.** Read as a fraction of the iris radius, the ends meet 2.05 mm ahead of the iris and 1.85 mm behind it, both
1.2 times the printed distances. Read as a fraction of the image-side cone (the tangent of the ray angle, less that of the chief ray), they meet
1.71 mm ahead and 1.63 mm behind. The table prints 1.70 and 1.55 mm. The search does not use those distances, so
they decide between the readings.

| Stop | Common plane, blind | Printed | Radius at the printed plane | Axial beam there |
|---|---:|---:|---:|---:|
| FS1 | 0.29 mm behind S6 | 0.30 | 2.31 ± 0.01 mm | 2.26 |
| FS2 | 1.63 mm behind the iris | 1.55 | 2.34 ± 0.01 mm | 2.21 |

The scatter covers all eight ends of each stop. The sine of the angle instead of the tangent gives 2.42 and 2.37 mm and misses the printed
planes by 0.08 and 0.15 mm.

**S10 land.** Fig. 1, 29.5 px/mm from S10 to S12, ends the S10 curve 3.09 ± 0.03 mm from the axis and continues it as a flat land 0.57 mm ahead of the
vertex. It draws FS1 0.29 mm behind S6 and FS2 0.76 mm ahead of S10. Without the land, the FS2 ring would cross the
estimated S10 rim. The catalog's 3.75 mm rim is smaller than the drawn 4.70 mm edge, so the land uses the measured
radius and not a share of the rim.

At infinity the passed iris area falls from 97.0 to 67.3% at 70% field and from 61.0 to 51.3% at 90%. The axial beam
passes in full at both distances. At f/5.6 the stops do nothing. Iris, entrance pupil, vertices and image plane are unchanged,
and the only drawing change is the land. No manufacturer chart was found on Nikon's current site. As sensitivity only, 30 lp/mm S/T at 90% field changes .53/.77 →
.69/.78 and corner illumination .293 → .266.

## 2026-12-31 — Cross-section and rim check

JP 2011-248340 A, Example 1, Fig. 1. The first negative spans about 166 px at 10.2 mm diameter. Extend S4A to the 5.1 mm front rim behind the protective glass. The drawn opening spans about 122 px. Retain the wider modeled 4.35 mm cap. Nikon’s standard 10 mm section shows the same recessed negative element.

The lands leave the optical caps unchanged. At the initial zoom and focus, sampled 10 and 30 lp/mm MTF and illumination results agree with the previous model at full and half pupil radius.

[Manufacturer section](https://nij.nikon.com/cms/products/nikkor/1mount/1_nikkor_10mm_f28/img/spec/pic_02.png)

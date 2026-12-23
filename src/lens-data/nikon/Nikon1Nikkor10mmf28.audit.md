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

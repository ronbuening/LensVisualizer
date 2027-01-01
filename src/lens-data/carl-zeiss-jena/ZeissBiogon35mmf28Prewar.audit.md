# Audit Log - Carl Zeiss Jena Biogon 35mm f/2.8 (pre-war)

Patent: US 2,084,309, single worked example
Catalog version: local working tree, 2026-06-25

## 2026-06-25 - Patent and rendering recheck

### Source Note

- Rechecked the local patent PDF table against the current scaled prescription. The patent example computes to f = 100.239088608 mm and the data file correctly scales radii, thicknesses, air spaces, back focus, and authored SDs by 35 / 100.239088608.
- The patent lists no semi-diameters or aspherical coefficients. The drawing is schematic and does not support numeric aperture derivation beyond the existing conservative layout estimates.

### Phase 1 - Glass / APD / high-index status

| Element / surface | Field | Result | Justification |
|---|---|---|---|
| L1, L2, L6 | `glass` | retained `Unmatched vintage Zeiss/Schott 672/472` | Patent lists nd=1.6716, vd=47.2. No coefficient-backed public match was identified; the explicit unmatched label avoids speculative catalog resolution. |
| L3, L5 | `glass`, APD fields | retained FK3 with inferred APD line indices | Patent lists nd=1.4645, vd=65.7. This matches FK3 and the file already carries FK3 inquiry-glass line indices and ΔPg,F. |
| L4 | `glass`, high-index status | retained SF8 / N-SF8 equivalent | Patent lists nd=1.6890, vd=31.0. N-SF8 is a tight coefficient-backed dense-flint equivalent and remains appropriate. |
| L7 | `glass` | retained `Unmatched vintage Zeiss/Schott 533/489` | Patent lists nd=1.5333, vd=48.9. No coefficient-backed public match was identified. |

### Phase 2 - Prescription and SD review

- Verified the stored scaled prescription against the patent table, including the large L6 thickness and the final L7 meniscus.
- Rechecked the diagram proportions against the patent drawing: the conservative front/rear SD taper and inferred mid-gap stop remain visually rational.
- Runtime element-render diagnostics showed no hidden trim warnings over the infinity layout, so no SD changes were made.

## 2026-07-30 - `672472` catalog-equivalent review

- Rendered and visually rechecked the single worked example. L1, L2, and L6 remain `nd = 1.6716`, `vd = 47.2`.
- Schott N-BAF10 (`1.67003 / 47.11`, code `670471`) is inside the runtime safety window and is the closest
  coefficient-backed catalog row in the reviewed public data (`delta nd = -0.00157`, `delta vd = -0.09`).
- Relabeled all three elements as N-BAF10 catalog equivalents while leaving the historical production supplier
  unidentified. Synchronized the analysis; no scaled prescription, stop, aperture, or semi-diameter values changed.

## 2026-08-18 — L7 S-TIL6 coefficient assignment

- Visually rechecked `patents/US2084309.pdf`, PDF page 3. L7 remains `nd = 1.5333`, `νd = 48.9` (code `533489`).
- OHARA S-TIL6 is within the runtime catalog-equivalent window (`Δnd = -0.001583`, `Δνd = -0.059`).
- Relabeled L7 as an S-TIL6 optical equivalent while leaving the production supplier unspecified. No prescription geometry changed.

## 2026-09-24 — Semi-diameters raised to the traced format corner

US 2,084,309 prints no field angle or image height (the text speaks only of a "large image angle"; the example table
on PDF p.3 lists radii, thicknesses and glasses), but the production 3.5 cm lens covers 24×36 (the specs quote a 63.4°
diagonal field). The estimated rear rim of L7 (surface 11, 12.4 mm) clipped the real chief ray (solved through the stop
centre) from 26.7°, leaving the analysis field at 84% of the 21.65 mm corner. The traced corner chief ray (30.64°) needs
surface 11 ≥ 14.29 mm; no other rim clips. The drawing (PDF p.1) is close to scale — surface vertices land within 0.45 mm
of the prescription over the 36.90 mm R1–R11 span (0.0444 mm/px at 300 dpi) — and draws R11 out to 15.1–15.3 mm
(mean 15.19 mm) with the prescription's sag at that height, so surface 11 follows the figure; that also clears the
15.19 mm image-circle floor that listed it. R10 is drawn ending at about 9.6 mm with a bevel out to the element's outer
edge, and its corner chief ray is 8.49 mm, so the strongly curved front of L7 keeps its 10.2 mm.

| Surface | Before | After | Justification |
|---|---|---|---|
| 11 | 12.4 | 15.2 | corner chief ray 14.29 mm; R11 height on the patent drawing (15.1–15.3 mm) |

The validator accepts the new value, the traced edge now reaches 21.65 mm at 30.6° with every rim clear, and the
image-circle floor no longer reports surface 11. No aspheric surface changed.

## 2026-12-24 — L4 glass label

Printed pair 1.6890 / 31.0 (d-line). L4 is now labelled PBM28, OHARA's discontinued leaded SF8-type glass at 1.68893 / 31.08: Δnd −0.00007, Δνd +0.08. The
N-SF8 label used before missed by −0.00006 / +0.31. N-SF8 is a modern lead-free glass, and its P_g,F is 0.5999 against 0.5942 for PBM28.

The stored `nC` 1.68254, `nF` 1.70455 and `ng` 1.71775 were removed. They were N-SF8 catalog values, not patent values, and they overrode the catalog curve.

Paraxial colour from the d focus moves from C +0.073, F −0.147, g −0.221 mm to C +0.074, F −0.136, g −0.212 mm. The patent's one figure is the lens section,
so there is no aberration plot to compare.

## 2026-12-31 — Production variant evidence

US 2084309 sole infinity. Secondary drawing labeled 1937 Jena has a doublet before the diaphragm, a flatter cemented face after it and tall last lens across a curved air gap. The second cell omits the patent internal seam in front of the deep stop-facing cup. This secondary 6/4 layout cannot validate the patent 7/4 or first joint.

[ussrphoto.com, PDF p. 28](https://ussrphoto.com/Wiki/Content/files/1681/contax%20way%20C.pdf#page=28) · [pacificrimcamera.com](https://www.pacificrimcamera.com/pp/zicontax35f28.htm)

## 2027-01-01 — Production evidence and identification limits

US 2084309 sole infinity. The reproduced 1937 Jena section shows a tall, hollow front lens and oversized rear member like the patent. The deeply curved last bond and nearly straight internal line in front of the diaphragm diverge from the modeled section. The caption also excludes IIa and IIIa fit. Do not move a refracting surface from this secondary rendering.

[ussrphoto.com, PDF p. 28](https://ussrphoto.com/Wiki/Content/files/1681/contax%20way%20C.pdf#page=28)

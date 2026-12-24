# Sigma 120–300 Sports — alternate Example 2 analysis

Provisional infinity-only representative of JP5658498B2 E2. PtP assigns E5; this alternate is supported by the closer factory-diagram fit, not exact retail attribution. E5 remains held. See the companion audit for complete checks, provenance and exclusions.

## Literal endpoints and aperture

|Zoom|Source f (mm)|Calculated EFL (mm)|Signed-plane offset (µm)|Paraxial N from signed iris|Geometric axial-pupil N|
|---|---:|---:|---:|---:|---:|
|0.0|123.60|123.597240|-3.621|2.850384|2.920686|
|0.5|189.83|189.828445|-3.159|2.850397|2.923546|
|1.0|291.00|290.997879|-1.841|2.850433|2.923515|

All powered rows, glass coordinates, signed clear radii and 17.55 mm physical iris are unchanged. Source f/2.92 and native 21.63 mm image radius are retained. No extrapolation to nominal 120/300 mm, retail f/2.8 or retail minimum focus. The 201-station cam is inferred between three literal anchors.

## Calculated reference-line imaging

At the design plane, applied refocus is zero. The following d-line diffraction MTF values at 40 lp/mm are calculations, not factory measurements. All 90 sampled infinity fields converge through 40 lp/mm; convergence is not a quality threshold.

|Zoom|Aperture label|Axis S/T40|Corner S/T40|
|---|---:|---:|---:|
|0.0|2.92|0.7668/0.7668|0.4733/0.0524|
|0.5|2.92|0.5868/0.5868|0.3701/0.3948|
|1.0|2.92|0.7865/0.7865|0.6036/0.4750|

The signed apertures need a 0.9635 gap-sag allowance, below the authorized 0.97 limit. Minimum independent air clearance is 0.090307 mm; no physical overlap or runtime trim. Missing partial dispersion prevents photopic certification.

## Finite diagnostic boundary

The three signed approximately 1:40 poses have 30 converged reference-line fields and correctly bound literal source object points. They are not retail minimum focus. The inferred continuous finite track reaches 64.238 µm registration error, and native MTF reports finite-conjugate-unavailable between certified poses. Finite remains disabled in the canonical model. The separate FiniteDiagnostic JSON and raw receipts must not be integrated as an enabled finite model.

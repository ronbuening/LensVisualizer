# Audit Log - Sony FE 28-70mm F3.5-5.6 OSS

Patent: US 2015/0077859 A1, Numerical Example 4

## 2026-06-23 - Sony folder patent audit / APD + SD review

- Reviewed local `patents/US20150077859A1.pdf` against `SonyFE2870mmf3556.data.ts` and the companion analysis sidecar.
- Patent Table 13 confirms the stored R/d/nd/vd prescription for Example 4, and Tables 14-17 match the variable gaps, first-order data, and asphere rows used by the data file.
- The patent text does not publish clear apertures or effective diameters. Existing `sd` values are retained as renderer-safe estimates rather than patent-derived values.
- Updated G5 from untagged APD to `apd: "inferred"` because the patent nd/vd maps to the catalog ED fluorophosphate class; no patent dPgF or theta-gF value is assigned.
- Current generated glass reports show no active Sony catalog-mismatch row for this lens.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Example 4 Table 13 on PDF page 24 (printed page 11) at 160 dpi: surface 18 d = 30.521; surfaces 19–20 are filter
  FL, 2.500 mm, nd 1.51680, νd 64.20; 20 → image is 1.000 mm. The gap is fixed (not in Table 16), so one value serves
  every zoom station and focus keyframe.
- Surface 18 now stores the patent's 30.521 mm, with `rearPlates` FL (N-BK7 class for 1.51680 / 64.2) and gapAfter
  1.000 mm. Paraxial check against the previous data: EFL identical at all three zoom stations; defocus unchanged
  (worst difference 2.5e-7 mm). Physical track grows by 0.852 mm, the filter's t(1 − 1/n).

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.3 → 0.3 m, with per-station `closeFocusM` 0.3 / 0.359 / 0.45 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 50.0 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: derived close rows already follow the official endpoint MFDs; per-station values record them.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20150077859A1.pdf`, Numerical Example 4, PDF page 24.
- The source tabulates all three infinity states. The focal lengths match (28.82 / 44.26 / 67.9 mm).
- The zoom gaps after S6, S14A and S16A match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 - Design aperture at infinity

[US 2015/0077859 A1](https://patents.google.com/patent/US20150077859A1/en), Numerical Example 4, Table 15 (PDF p. 24).

Changed the infinity apertures from f/3.5, f/4.5, f/5.6 to f/3.59, f/4.5, f/5.74. The model derives the iris radius from the design speed and preserves the marketed rating. Axial trace at full aperture in station order gives f/3.590 (STO), f/4.500 (STO), f/5.740 (STO).

## 2026-12-31 - Production section comparison

US 2015/0077859 A1, Numerical Example 4, Fig. 13 at infinity, wide through telephoto. [Manufacturer section](https://www.sony.ca/en/electronics/camera-lenses/sel2870).

Sony SEL2870 shows the three stepped front elements with a deep leading negative, short central positive and close cemented cell, then a separate taller rear positive meniscus. Changes in cell spacing are consistent with the sequence of panels. The factory section does not establish exact zoom gaps. Retain the modeled clear apertures. The schematic does not resolve additional bevels or lands.

# PANASONIC LUMIX S PRO 24-70mm f/2.8 Audit

## 2026-07-30 — Patent-figure SD and glass pass

**Source:** US 2021/0055531 A1, Numerical Example 1, Figure 1.

### Semi-diameters

- Compared the wide-state rendered section with Figure 1 after checking the full-frame image-circle floor.
- Reduced the first three elements of G3 to the figure's tighter post-stop envelope: surfaces 16–19 changed from
  `16.5` to `15.0` mm and surface 21 changed from `16.0` to `15.0` mm.
- Retained the other inferred SDs. Figure leaders obscure several rims, and the remaining clean outlines do not support
  a material change.

### Glass

- Reclassified L5 and L14 (`1.80998 / 40.9`) as SUMITA K-VC89 catalog equivalents. The catalog coordinate is
  `1.81000 / 41.0`; the patent does not identify the production supplier.
- Reclassified L10 (`1.92119 / 24.0`) as a HOYA FDS24 catalog equivalent. HOYA publishes the exact d-line index and
  `νd = 23.96`; the patent's one-decimal Abbe value is consistent with that row.
- Strict Sellmeier coverage increased from `15/18` to `18/18`.

### Identity

- Reviewed the official product styling and project naming convention. The display name
  `PANASONIC LUMIX S PRO 24-70mm f/2.8` is already correct and was retained.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Numerical Example 1 on PDF pages 22–23 (printed sheets 10–11) at 160 dpi: Table 1 surfaces 38–39 are the
  parallel plate P (patent: image-sensor cover glass or UV-IR cut filter), 2.10000 mm, nd 1.51680,
  νd 64.2; Table 3A prints BF 1.00000 and d37 18.9162 / 28.9895 / 38.2108 mm, fixed during focus (Table 3E).
- D37 now stores those physical gaps at every zoom station and focus keyframe, with `rearPlates` P (N-BK7,
  1.51680 / 64.2 resolves in the catalog) and gapAfter 1.0 mm. Paraxial check against the previous data: EFL identical
  and defocus unchanged at all six states (the old fold used the exact 2.1/1.5168 value). Physical track grows by
  0.7155 mm and now equals the patent's total lens length 157.4997 / 164.5424 / 181.8628 mm.

## 2026-12-31 - Production section comparison

US 2021/0055531 A1, Embodiment 1, Fig. 1(a–c) at infinity. [Manufacturer section](https://shop.panasonic.com/products/s-series-pro-24-70mm-f2-8-l-mount-lens).

Panasonic S PRO 24–70 shows the high collector and stepped-down variator with steep internal cement line, long interval, narrow single and close central pack. The two smaller opposing negative shapes and final close positive group agree. The factory section does not establish exact zoom gaps. Retain the modeled clear apertures. The schematic does not resolve additional bevels or lands.

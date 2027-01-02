# Audit Log - Olympus M.Zuiko Digital 17mm f/1.8

Patent: JP 2013-186458 A, Numerical Example 3

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/JP2013186458A.pdf`. Numerical Example 3 maps to FIG. 3; the figure sheet is near the end of the publication.
- The patent publishes the Numerical Example 3 prescription and focus data, but no full clear-aperture table.
- FIG. 3 shows a compact positive G1 before the fixed stop, then a G2/G3 rear section that rises again toward the image side. Stored SDs follow that figure: 10.4-7.8 mm through G1, a 6.4 mm stop, and 8.2-10.2 mm through the rear group.
- No SD values changed. Current values remain inferred from the patent figure, focus ray envelopes, and sag-clearance constraints.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Numerical Example 3 (【0080】, PDF page 21, printed page 21) at 160 dpi: surface 16 d = 10.832; surfaces 17–18
  are an unlabeled plate, 4.082 mm, nd 1.51633, νd 64.14; 18 → image is 0.745 mm. The surface-16 gap is fixed during
  focus. Glass S-BSL7 (OHARA, exact 1.51633 / 64.14; the lens's elements are mostly OHARA).
- Surface 16 now stores the patent's 10.832 mm in place of the folded 14.2690261421 mm, with the plate in `rearPlates`
  (gapAfter 0.745 mm). Paraxial check against the previous data: EFL identical and defocus unchanged at infinity and
  close focus (the old fold was carried to 10 decimals). Physical track grows by 1.390 mm to 53.656 mm; the patent's
  TL(in air) 52.27 mm remains the air-equivalent value.

## 2026-11-14 — Published finite conjugates

Patent: JP 2013-186458 A, Numerical Example 3.

| State (zoom/keyframe) | Field | Before | After | Paraxial offset (mm) | Offset (depths of focus) | Other reference (depths) | Verdict |
|---|---|---|---|---|---|---|---|
| 0/1 | `focus.conjugates` | absent | 250 mm, `image-plane` | 0.006121482 | 1.664077 | -78.049888 | consistent |

Source: JP 2013-186458 A, Numerical Example 3, focus-state table (PDF/printed p. 22), column 物像間距離250mm時 (object-to-image distance 250 mm), defined in paragraph 0076 (PDF p. 18).

Distance-reference basis: `patent-defined`. The patent states: “物像間距離２５０ｍｍ時は、物像間距離が２５０ｍｍとなるときの物体に合焦した時のことを表している。”

- State 0/1: d9=5.7877, d14=3.4951 mm. The printed finite-spacing column matches these authored gaps.

Residuals retain the authored prescription and image plane. Every declared state already has its published-focus flag.

## 2026-12-31 — Aperture and production evidence

JP2013186458 A Numerical Example 3 Fig. 3 infinity. First-generation Olympus 17/1.8 section supports the deep front meniscus, opposed compact pairs before the stop, pinched negative behind it, thicker positive and separate thin final glass. Drawing is too small to determine exact seams or shoulders.

JP 2013-186458 A, Example 3, paragraph 0080, pp. 21–22. Use f/1.716 at infinity. The f/1.8 production setting remains selectable.

At infinity the traced f-number changed from 1.8000 to 1.7160. The stop limits the axial beam. At full and half stop radius the largest absolute change in the converged photopic diffraction MTF samples at 10 and 30 lp/mm was 0.0567. The largest sampled relative illumination change was 0.0323. Surface validation and the image-circle check pass. No hidden trim appeared across the sampled states.

[Olympus lens catalog, PDF p. 12](https://m.media-amazon.com/images/I/C1JlWGLSzmS.pdf#page=12)

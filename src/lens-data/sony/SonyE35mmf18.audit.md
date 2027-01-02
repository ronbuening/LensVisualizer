# Audit Log - Sony E 35mm F1.8 OSS

Patent: JP 2014-089352 A, Example 1

## 2026-06-23 - Sony folder patent audit / APD + SD review

- Reviewed local `patents/JP2014089352A.pdf` against `SonyE35mmf18.data.ts` and the companion analysis sidecar.
- Patent Example 1 confirms the stored R/d/nd/vd prescription, variable focus gaps `D(7)` and `D(9)`, Fno = 1.861, and image height 14.20 mm.
- The patent text does not publish clear apertures or effective diameters. Existing `sd` values are retained as renderer-safe estimates rather than patent-derived values.
- Updated L121 from `apd: false` to `apd: "inferred"` because the patent nd/vd maps to the catalog ED fluorocrown class; no patent dPgF or theta-gF value is assigned.
- Current generated glass reports show no active Sony catalog-mismatch row for this lens.

## 2026-12-31 — Cross-section and traced aperture

JP 2014-089352 A, PDF p. 17, Fig. 1 in `patents/JP2014089352A.pdf`. The axial fit is approximately 3.099 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates. [Sony production diagram](https://www.sony.jp/ichigan/products/SEL35F18/feature_1.html)

The moving negative has a short flat on its rear surface. L131 is smaller than the first group. The cemented rear interface remains at 9.2 mm because extending it to 10 mm would cross the neighboring face.

Flat lands, listed by surface with inner and outer radii in mm — 9 (8 to 9.4 mm).

The centered, wide-open infinity trace remained at f/1.861. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.

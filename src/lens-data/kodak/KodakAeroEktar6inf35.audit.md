# Audit Log - KODAK AERO EKTAR 6 inch f/3.5

Patent: US 2,983,193, Fig. 2 prescription / Fig. 1 section

## 2026-07-06 - Mount metadata review

- Added `lensMounts: ["large-format-lens-board"]`.
- The represented design is an Aero Ektar/aerial-objective prescription, but surviving Aero Ektars are commonly encountered adapted to large-format press/view-camera lens boards rather than a stable cataloged still-camera bayonet.
- Local taxonomy already has `large-format-lens-board` for board/barrel-mounted large-format taking lenses, so no new aerial-camera category was introduced.
- Existing `imageFormat: "6x6"` was retained.

### Sources

- User direction in this task: classify Aero Ektar under `large-format-lens-board`.
- Speed Graphic / Aero Ektar secondary check: examples of Aero Ektars removed from aerial cameras and used on 4x5 Speed Graphic bodies, https://en.wikipedia.org/wiki/Speed_Graphic
- F24/K-24 secondary check: Eastman Kodak K-24 context for wartime aerial camera systems, https://en.wikipedia.org/wiki/F24_camera

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US2983193.pdf`. The patent publishes the f = 100 mm f/3.5 prescription table and section drawing, but no clear-aperture or semi-diameter table.
- The drawing shows a fast double-Gauss-like objective with large outer positive singles, smaller inner cemented groups around the central stop space, and a rear single that remains broad but smaller than the front mouth.
- Stored SDs follow that pattern after scaling to the 6 inch design: front surfaces are 39-43 mm, the inner groups are roughly 27.8-33.0 mm, the stop is 14.455 mm, and the final rear surface is 35.0 mm.
- No SD values changed. Current values remain inferred from the patent figure, f/3.5 stop solution, ray-envelope clearance, edge thickness, and cross-gap sag checks.

## 2026-08-18 — L4 H-ZF39 coefficient assignment

- Visually rechecked `patents/US2983193.pdf`, PDF page 3. L4 remains patent coordinate `1.66700 / 32.2`.
- CDGM H-ZF39 is within the runtime catalog-equivalent window (`Δnd = -0.000200`, `Δνd = +0.85`).
- Relabeled only L4 as an H-ZF39 optical equivalent while leaving the production supplier unspecified; the other five unresolved glass rows remain unchanged. No prescription geometry changed.

## 2026-12-31 - Production section and rim check

The [Lens Data Information Sheet of 15 September 1967, pp. 2-69 to 2-70](https://www.dujingtou.com/wp-content/uploads/2021/08/03-Section-2-part-2.pdf#page=30) identifies the 6-inch f/3.5 Aero Ektar for KA-43 and KA-44 cameras, Kodak part 829871. [Kodak M-351A](https://www.pacificrimcamera.com/rl/01539/01539.pdf#page=3) lists SK-8661-1B with the same 152.58 mm focal length and 93.43 mm back focus. Keep the differing part identifiers visible. The normal version on sheet 2-69 is distinct from the infrared model on 2-71.

US 2,983,193 Fig. 1 and the production half-section show the front positive taller than the last, the smaller cemented pairs with different interface curvatures, opposing chamfers and the long central interval. The normalized table is Fig. 2. The patent’s approximate blank heights from a 568 px glass span are 160, 126, 132 and 145 px. The data sheet’s 4.10 inch envelope spans about 274 px in a 1200 px page rendering, giving outer blank radii near 31.5, 28, 26 and 28 mm. Its inward-facing arcs terminate near 20–21 mm. The two drawings differ in scale and line width. Neither supports 43 mm at the front or an entirely unvignetted field.

Use 31.5/31.5, 26/26/21, 20.5/25.5/25.5 and 28/28 mm for S1–10 in order, rounding within the two illustrations and preserving the sloped chamfers. The smallest shared gap remains 0.1523 mm and L5 has 1.83 mm edge thickness. Keep the printed 36.0 central spacing and inferred midpoint iris. The section does not distinguish the 36.7 test setting. No glass, power, spacing or aperture target changed.

At full opening the 14.64° pupil fraction changes from 1.000 to 0.756 and relative illumination from 0.870 to 0.665. The independent sheet 2-70 curve reaches roughly 0.60 at 15°. The corner remains accessible. Photopic diffraction S30/T30 changes from 0.166/0.114 to 0.257/0.190. Half-radius corner transmission stays complete. The sheet’s filtered film resolution tests are not a direct MTF comparison.

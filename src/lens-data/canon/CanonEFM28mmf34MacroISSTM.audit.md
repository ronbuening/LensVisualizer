# Audit Log - Canon EF-M 28mm f/3.5 Macro IS STM

Patent: US 2016/0313535 A1, Numerical Example 1

## 2026-06-25 - Canon folder patent audit

### Phase 1 - Glass corrections

- Rechecked the local patent PDF `patents/US20160313535A1.pdf`, data file, and analysis sidecar.
- No glass label changes were needed. The OHARA-equivalent labels match the patent nd/vd table to the precision used in the source.
- High-index and ultra-high-index elements 102, 104, 106, 109a, and 109b remain correctly documented by their nd values and roles.

### Phase 2 - Retained-information audit

- The patent does not publish clear-aperture semi-diameters. Existing SDs remain inferred from paraxial marginal/chief-ray envelopes, edge/slope checks, and cross-gap clearance.
- Retained the project-convention omission of the image-side 1.00 mm plane-parallel plate, with its air-equivalent optical path folded into BFD.

### Phase 3 - Spectral / metadata enrichment

| Element | Field | Before | After | Justification |
|---|---|---|---|---|
| 107 | `apd` / `apdNote` | omitted | `inferred` | S-FPL51 UD fluorophosphate element matching Canon's one-UD production claim and the analysis text. |

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Replaced the air-equivalent surface-22 gap with the patent's physical rear stack (Numerical Example 1 table and
  "Other data", PDF p. 20, confirmed on the rendered page): d22 = 29.28 / 20.49 mm (infinity / third finite 1.2×), then
  surfaces 23–24, a 1.00 mm plate with nd 1.51633, νd 64.1, and d24 = 12.28 mm to the image (fixed in every state;
  the printed BF values 42.22 / 33.44 reproduce to rounding).
- Plate glass labeled S-BSL7 (OHARA), catalog-compatible with 1.51633 / 64.1 and matching the file's OHARA labels;
  the patent prints no plate designation or θgF.
- Paraxial check against the previous data: EFL identical and defocus unchanged at both focus keyframes (the old
  42.2195 / 33.4295 were exact folds). Physical track grows by 0.341 mm = t(1 − 1/n).

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “1.20x” → `"1.20"` | US 2016/0313535 A1, Numerical Example 1 (PDF p. 20) | 15.55 mm, first-surface | in focus 1.19889; at the declared distance 1.19848; −0.46 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-31 — Rim heights

[Canon Camera Museum section](https://global.canon/ja/c-museum/wp-content/uploads/2016/11/ef456-lens-construction.png) compared with US 2016/0313535 A1, Fig. 1, PDF p. 2. The second positive sits below the adjacent rims. The last asphere is slightly taller than the rear focusing doublet. At about 16.9 px/mm the half-heights are roughly 88, 132 and 120 pixels. Reduced S3–4, S17A–18A and S20–22 accordingly. The camera plate and focus travel are unchanged. These are inferred semi-diameters. Neither section resolves a separate flat land or a depth cut at the revised edges.

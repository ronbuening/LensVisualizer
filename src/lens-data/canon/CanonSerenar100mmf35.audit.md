# Audit Log - Canon Serenar 100mm f/3.5 I

Patent: DE 1,022,027 B

## 2026-06-25 - Canon folder patent audit

### Phase 1 - Glass corrections

- Rechecked the local patent PDF `patents/DE_1022027_B.pdf`, data file, and analysis sidecar.
- No glass label changes were needed. The vintage Schott/OHARA/HOYA class labels remain intentionally descriptive for older nd/vd-only materials.
- No element requires high-index status; all stored nd values are below 1.8.

### Phase 2 - Retained-information audit

- The patent does not publish clear apertures or a separate stop position. Existing SDs and the stop location remain conservative renderer-safe estimates.
- Retained the unscaled f=100 mm patent prescription and existing paraxial audit values in the file header.

## 2026-08-07 - Legacy CF2 catalog recovery

- Visually rechecked DE 1,022,027 B: Member III remains `nd=1.5263`, `νd=51.0`, code 526510.
- HOYA's obsolete CF2 row (`1.526296 / 51.046045`, rounded code 526511) supplies the coefficient-backed catalog
  equivalent. The production supplier remains unspecified.
- Strict and trusted catalog coverage are now complete at `5/5`; no geometry changed.

## 2026-12-31 — DE 1 022 027 B, Fig. 1, and Canon Serenar 100 mm f/3.5 brochure

[Canon’s Serenar brochure, p. 39](https://pentax-manuals.com/manuals/range/serenar.pdf#page=39) and the patent show the same front doublet, thin second meniscus, beveled third group and thin rear lens. The small factory drawing omits detail at the cemented seam. It supports the rim progression but does not supply dimensions.

On PDF p. 3 the first and last axial vertices are about 1,049 native pixels apart over 44.85 mm (23.4 px/mm). Rim heights of roughly 340, 292, 223 and 223 pixels imply 14.5, 12.5, 9.5 and 9.5 mm. Retain 14.65 mm across the front doublet. Set the other groups to 12.5, 9.6 and 9.6 mm. The third group's rear cap meets a diagonal bevel at about 191 px (8.2 mm). The unequal face radii approximate that slope. A vertical opaque cut would misrepresent it.

Canonical validation passes. The wide-open axial beam stays within 3% of nominal and the chief ray reaches the format corner. Optical radii, spacings, glass and iris are unchanged.

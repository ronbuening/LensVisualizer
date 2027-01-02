# Audit Log - PENTAX SMC D FA645 25mm f/4 AL[IF] SDM AW

Patent: US 8,422,143 B2, Numerical Embodiment 1

## 2026-08-08 - Screenshot-driven diagram follow-up

- Compared the supplied site screenshot against a 250 dpi render of Figure 1. The earlier F3-F5 correction remains
  supported; all front and rear element-height ratios are now within the audit tolerance, so no further SD change was
  made.
- Added patent element identifiers `F1-F5` and `R1-R7` as diagram labels instead of exposing internal numeric element
  IDs.
- Rechecked the visible glass tags, cemented-pair labels, `GF`/`GR` movement labels, stop, pupil, image-plane marker,
  name, and headline specifications. The modeled-group wording intentionally distinguishes this seven-group patent
  prescription from the production lens's published construction count.
- Retained all 12 vendor-neutral coordinate classes: each has coefficient-backed dispersion, while the patent does not
  identify a production glass supplier.
- Local viewer QA confirmed all 12 element labels and the corrected silhouette without diagram errors.

## 2026-08-08 - Integration, semi-diameter, identity, and glass audit

- Reviewed Figure 1 on PDF page 2 of the ignored local patent source.
- Enlarged F3 surfaces 5/6 from `17.5/16.0` to `21.7/19.8` mm and F4-F5 surfaces 7-9 from `16.0` to `20.3` mm.
  Before correction those elements were 24-27% undersized relative to the figure's median scale; afterward F1 and
  F3-F5 all normalize to `1.00`, with no remaining material front-group shape mismatch.
- Normalized the display name from the duplicated `PENTAX SMC PENTAX-D` form to `PENTAX SMC D`.
- Confirmed coefficient-backed catalog dispersion for all 12 elements through compatible coordinate-class curves.
  Ambiguous cross-vendor candidates remain vendor-neutral; the patent does not establish a production supplier.

## 2026-12-31 — Front lands and internal plate

The [factory brochure, p. 2](https://www.ricoh-imaging.co.jp/japan/products/catalog/pdf/lens_d-fa645_25mm.pdf#page=2) and [US 8,422,143 B2](https://patents.google.com/patent/US8422143B2/en), Fig. 1, both show horizontal shoulders in the vertically oriented patent section behind F1 and F2. In the brochure the first shoulder starts near 35 of 49 pixels from the axis, the second near 26 of 35, with about two pixels of line and crop uncertainty. Retain the optically clear 27 and 20.5 mm radii on 2 and 4A. Extend the opaque flats to the respective 40.5 and 25 mm outer radii. The posterior elements show no additional resolved square cuts. The drawings supply no independent cut depth.

Table 1 and the brochure both place OP between F5 and R1. Restore surfaces 10 and 11 with 5.00, 3.00 and 19.37 mm physical intervals, nd 1.51680 and vd 64.2. A wide-open beam sweep over the format and diagram fields through focus with oversized plate apertures found maximum radii 16.865 and 16.438 mm, both at mid focus near 46.52°. Adding 5% and rounding up to 0.5 mm gives an 18 mm semi-diameter. This is a clearance estimate. The 12 powered elements, focus travel and nominal aperture are unchanged.

At infinity the modeled wide-open loss at 54.7° changed from 1.644 to 1.642 EV. Design-plane photopic sagittal/tangential MTF at 30 lp/mm at the edge changed from 0.134/0.038 to 0.117/0.035. The plate changes oblique refraction even though its paraxial reduced distance is unchanged.

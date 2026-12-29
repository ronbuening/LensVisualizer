# CanonPowerShotG3X patent audit

## 2026-09-06 UTC

- Source: local `patents/JP2016148731A.pdf`, Example 6, Fig. 11, PDF page 28. Original PDF retained unchanged and untracked.
- Reviewed the exact embodiment at 600 dpi, distinguishing optical rims from brackets, arrows, and mechanical outlines.

### Semi-diameters

Retained all published effective-diameter halves. Automated median figure/data 1.016 and normalized ratios 0.99-1.02 except L5, whose reading includes the adjacent larger L4 outline. The actual optical rim matches the smaller L5. Retained the existing gapSagFrac 0.95 supported by positive S17-S18 edge clearance.

### Glass and identity

Strict catalog coverage: 13/18 before, 18/18 after. All patent nd/vd coordinates are retained. Catalog matches describe spectral proxies, not production supplier identities. No new catalog entry was needed.

Resolved generic labels to existing S-FPL51 (L2/L3), S-BAL42 (L5), S-LAL13 (L8), and S-TIH6 (L12). Other coordinate-code matches remain compatible.

Normalized assignee metadata to the catalog spelling `Canon Inc.` where needed. Display names follow the data specification, including hyphenated ranges and parenthetical product-case camera names.

## 2026-09-06 UTC — screenshot follow-up

Rechecked Fig. 11 against the screenshot; retained published effective-diameter halves. Removed invented D-series cemented-pair callouts. L2/L3 now carry inferred UD/APD tags: Canon lists two UD elements plus one Hi-UD element, while these two patent rows uniquely have νd=81.5. The production-to-patent element mapping and supplier remain unconfirmed. The third Hi-UD member is not assigned without adequate placement evidence.

Camera-fixed wide→tele: B1/B3/B4/B5/B6 move objectward; B2 moves imageward. B3/B5 travel together. The patent's late-tele B6 reversal is not numerically sampled by the three published stations and remains an acknowledged interpolation limitation. B6 is the source focus group, but finite-focus movement remains unavailable, rather than invented from production MFD.

Surface/image-circle audits and the source-station, dispersion, and render-clearance regressions validate this follow-up; final repository gates are recorded in the batch record.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Replaced the air-equivalent fold with Numerical Example 6's physical rear stack (PDF pp. 20–21 surface table and
  variable-gap table): d33 = 9.13 / 24.16 / 33.92 mm, then GB (surfaces 34–35) 0.80 mm, nd 1.51633, νd 64.1, and 0.80 mm
  air to the image plane. Glass label S-BSL7 (OHARA, as for the lens's other catalog proxies) resolves as compatible.
- Paraxial check against the previous data: EFL identical and defocus unchanged at all three zoom stations, because the
  old last gap was the exact d33 + 0.80/1.51633 + 0.80. Physical track grows by 0.80 × (1 − 1/1.51633) = 0.272 mm.

## 2026-12-22 — S12, retain

JP 2016-148731 A, Numerical Example 6. S12 is a bookkeeping plane. The 0.10 mm interval is already in d11.
Retain the spacing without a second clipping boundary.

Wide-open exact traces at -0.1 mm from vertex after S11 give peak sampled axial / all-field radii of 5.49 /
6.20 mm. Illustrative circular limits of 5.65 / 5.93 mm reject at most 5.0% / 1.8% of otherwise passing
off-axis cells on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

The field solve fell back to a modeled angle for one point. The achieved height was 7.406 mm.
The loss comparison excludes that field.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP2016148731A.pdf`, Numerical Example 6, PDF pages 20-21.
- The source tabulates all three infinity states. The focal lengths match (9.06 / 24.18 / 213.4 mm).
- The zoom gaps after S5, the stop, S23, S30 and S33 match the print at every station.
- The gap after S11 is the printed spacing plus a constant 0.100 mm.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

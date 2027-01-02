# CanonEFM1545mmf3563ISSTM patent audit

## 2026-09-06 UTC

- Source: local `patents/JP2016118658A.pdf`, Example 8, Fig. 15, PDF page 32. Original PDF retained unchanged and untracked.
- Reviewed the exact embodiment at 600 dpi, distinguishing optical rims from brackets, arrows, and mechanical outlines.

### Semi-diameters

Retained published effective-diameter halves and the calibrated iris. Automated median figure/data 1.099; most normalized shapes are within 15%. E2 samples adjacent front-element ink; rear E10 ENV/RIM disagree. Neither provides evidence to override the published apertures.

### Glass and identity

Strict catalog coverage: 7/10 before, 8/10 after. All patent nd/vd coordinates are retained. Catalog matches describe spectral proxies, not production supplier identities. No new catalog entry was needed.

Resolved E5 to existing S-LAL13. E2/E9 remain unmatched at 1.52996/55.8; no existing compatible curve was found. No polymer identity or invented spectral coefficients were assigned.

Normalized assignee metadata to the catalog spelling `Canon Inc.` where needed. Display names follow the data specification, including hyphenated ranges and parenthetical product-case camera names.

## 2026-09-06 UTC — screenshot follow-up

Rechecked Fig. 15 optical rims against the screenshot; retained published effective-diameter halves, including the asymmetric outer surfaces. Removed the invented D1 callout. Group/element identifiers retain the source L2a IS and L3 focus assignment.

Wide→mid→tele L1 reverses (+5.28 then −2.17 mm relative to wide, camera fixed); L2a/L2b/L3/L4 move objectward, L5 stays fixed. L3 near-focus movement remains imageward.

The two 1.52996/55.8 coordinates remain unidentified. A candidate ZEONEX E48R polymer curve was rejected: the published Polyanskiy fit to Sultanova et al. (2009) yields nd≈1.530516, νd≈51.79195, outside the compatibility guard. No resin identity is inferred from the patent coordinate. See the batch record for sources.

Surface/image-circle audits and the source-station, dispersion, and render-clearance regressions validate this follow-up; final repository gates are recorded in the batch record.

## 2026-12-22 — S21, defer

JP 2016-118658 A, Numerical Example 8. S21 is a fixed flare stop 0.20 mm behind S20. The close spacing gives a
useful control against the existing rear rim. Require an opening with enough precision to distinguish it from
that rim.

Wide-open exact traces at 0.2 mm after S20 give peak sampled axial / all-field radii of 1.44 / 13.06 mm.
Illustrative circular limits of 13.46 / 14.11 mm reject at most 0.0% / 0.0% of otherwise passing off-axis
cells on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

The field solve fell back to a modeled angle for one point. The achieved height was 13.998 mm.
The loss comparison excludes that field.

## 2026-12-22 — Restore the fixed S21 flare stop

[JP 2016-118658 A](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=JP002016118658A), ¶0022,
¶0029, Numerical Example 8 and Fig. 15 (printed pp. 6–7, 26–27, 32). FS diameter 26.13 mm, radius 13.065 mm.
The fixed flare stop is 0.20 mm behind S20 on L5 and 10.60 mm before the image. L3 alone focuses. The opening
is the tabulated effective diameter at a fixed FS. Printed resolution is 0.01 mm. Close travel remains
reconstructed. Restore the separate flat air row. The fixed rear assembly and all powered surfaces retain
their source positions.

The flat air row transmits all 153,600 previously successful samples through 13.66 mm image height across 33
zoom positions, three focus settings and four fields. The largest radius sampled there at FS is 12.930 mm. At
14.00 mm, outside the stated field, the tele close model loses 74 of 306 samples. That near result is
conditional on the reconstructed travel of L3. The 14.175 mm format target could not be solved reliably and is
excluded.

SVG glass paths, the iris and image positions are unchanged. Transmitted image intercepts agree within 4 ×
10⁻¹⁵ mm. At infinity the largest change in either direction at 10, 30 or 45 lp/mm is below 8 × 10⁻¹⁴ across
the four sampled field heights at wide, mid and tele, at design and best axial focus.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP2016118658A.pdf`, Numerical Example 8, PDF page 27.
- The source tabulates all three infinity states. The focal lengths match (15.45 / 30 / 44.45 mm).
- The zoom gaps after S6, S14A, S16 and S18A match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Front element shoulder

JP 2016-118658 A, Numerical Example 8, PDF p. 32. The concave face of the first element ends in a flat shoulder. The [manufacturer section](https://global.canon/ja/c-museum/wp-content/uploads/2016/02/ef453-lens-construction.png) confirms the front element layout. In the patent drawing (section crop scaled to 560 px on its long side), the curved opening spans roughly 158 px across a 214 px blank. These are visual estimates for identifying the shoulder. The modeled blank diameter remains 27.5 mm.

Extended the flat on S2 from 10.53 to 13.75 mm to meet the front rim. The optical semi-diameter stays at 10.53 mm. The rim clearance check passed. Sampled diffraction MTF and illumination results were unchanged at full and half stop radius at the initial focus and zoom settings.

# Audit Log - CANON POWERSHOT G1 X MARK II 12.5-62.5mm f/2.0-3.9

Patent: US 2015/0219882 A1, Numerical Example 2

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US20150219882A1.pdf`. The patent supplies the worked prescription and a corresponding positive-lead six-group cross-section, but no clear-aperture or semi-diameter table.
- The figure shows the front B1 cemented group as the largest section, a smaller B2 variator, compact B3/B4/B5 groups through the stop and focus region, and a larger final positive B6 relay.
- Stored SDs already match that hierarchy: B1 starts at 20.0 mm, B2 stays near 9-10 mm, the central groups sit mostly near 7-9.6 mm, and B6 re-expands to 13.2 mm.
- No SD values changed. Current values remain inferred from multi-state marginal/chief-ray clearance and constrained by renderer safety, edge thickness, sd/|R|, and cross-gap sag checks.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Replaced the air-equivalent fold with Numerical Example 2's physical rear stack (PDF p. 30 surface table, p. 31
  variable gaps): d28 = 3.41 / 8.24 / 9.52 mm, then `rearPlates` block 1.55 mm, nd 1.51633, νd 64.1, and d30 = 3.31 mm.
  The patent prints no designation for the block. Glass is OHARA S-BSL7 (1.51633 / 64.14), matching the file's OHARA
  element labels.
- Paraxial check against the previous data: EFL identical and defocus unchanged (worst |Δ| 7e-8 mm) at all three zoom
  stations and both focus keyframes, since the old 7.742205 / 12.572205 / 13.852205 mm values were the exact fold.
  Physical track grows by 1.55 × (1 − 1/1.51633) = 0.528 mm. `closeFocusM` (0.05 m) is Canon's published value and is
  unchanged.

## 2026-09-25 — MTF image-plane census

Source `patents/US20150219882A1.pdf`, Numerical Example 2, visually inspected PDF pp. 30–31 (printed 8–9), plus BF definition ¶0085 on p. 29. Compared every radius, thickness, 14 lens nd/νd pairs and six aspheric K/A4/A6/A8 sets (S11,12,17,18,25,26); all agree. No scaling. Infinity wide/middle/tele spacing rows also agree: d3=0.97/7.14/19.32, d9=22.11/10.54/0.35, d16=3.27/3.19/2.76, d22=1.60/3.74/10.36, d26=4.49/4.80/12.85 and d28=3.41/8.24/9.52 mm.

The dummy S10 is air-to-air with d10=−0.10; combining it with d9 correctly gives 22.01/10.44/0.25. The zero-gap equal-radius S20/S21 contact is also faithfully represented. S29–30 sensor glass is already rearPlates: t=1.55, nd=1.51633, νd=64.1, gap after=3.31 mm. Its wide reduced rear path is 3.41+1.55/1.51633+3.31=7.742204929 mm. Printed BF=7.75 differs slightly even from that sum.

Independent trace gives wide EFL 12.571053012 versus 12.84 and air BFL 7.962884078 versus BF=7.75. Paragraph 0085 explicitly defines BF as distance to the paraxial image plane converted to air; there is no support for reinterpreting it as designer best focus. No single transcription/source emendation is supported by the table.

**Cause/action:** source contradiction; retain prescription, plate and image gaps. Runtime offset **+0.220679 → +0.220679 mm**; Section E row deleted. No numerical change/changelog.

Validation: focused runtime/paraxial check; full corpus gates at the ten-lens checkpoint.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.05 → 0.129 m, with per-station `closeFocusM` 0.129 / 0.281 / 0.499 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 897.2 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: close rows are paraxial fits that focus at 0.129 / 0.281 / 0.499 m object to image; Canon publishes 0.05 m wide / 0.40 m tele.
- `catalog.closeFocusM.marketing` 0.05 / 0.4 m (wide / tele) keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

Text sync: header and analysis: the fitted close rows focus at 0.129 / 0.281 / 0.499 m; Canon's 5 cm / 40 cm figures are marketed metadata.

## 2026-12-22 — S10, retain

US 2015/0219882 A1, Numerical Example 2. S10 is an air reference with a negative following distance. Check
crossings 0.10 mm beyond the next vertex only where air exists. There is no supported opaque ring.

Wide-open exact traces at +0.1 mm from vertex after S9 give peak sampled axial / all-field radii of 7.75 /
8.86 mm. Illustrative circular limits of 7.98 / 8.37 mm reject at most 4.7% / 1.4% of otherwise passing
off-axis cells on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

The field solve fell back to a modeled angle for two points. The achieved heights were 7.156 and 7.942 mm.
The loss comparison excludes these fields.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20150219882A1.pdf`, Numerical Example 2, PDF pages 30-31.
- The source tabulates all three infinity states. The focal lengths match (12.84 / 22.9 / 60.72 mm).
- The zoom gaps after S3, the stop, S22, S26A and S28 match the print at every station.
- The gap after S9 is the printed spacing less a constant 0.100 mm.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

# Audit Log — Pentax D FA* 85mm f/1.4 ED SDM AW

Patent: US 2020/0301101 A1, Numerical Example 3

## 2026-06-23 — Pentax folder patent audit

### Patent evidence

- Rechecked local patent file `patents/US20200301101A1.pdf`.
- Reviewed the first drawing sheet; it confirms the large front group, separated G2 subgroups, stop location, rear asphere, and cover-glass treatment represented in the data file.

### Disposition

- Glass labels remain unchanged; the current high-index and fluorophosphate labels remain consistent with the patent nd/vd coordinates and the patent's anomalous-dispersion design discussion.
- APD markings remain unchanged: S-NBM51 keeps the negative APD note, and the three S-FPL53/FCD100-class positives keep inferred Super-ED positive APD notes.
- No patent clear-aperture or semi-diameter table was found. Existing SDs remain unchanged after drawing review.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Table 7 (continued) and Table 9 on PDF page 26 at 160 dpi: surface 23 d = 38.06; surfaces 24–25 are cover glass
  CG, 2.00 mm, nd 1.51633, νd 64.1; fB = 0.50 mm; L = 156.20 mm. Labeled S-BSL7 (OHARA, matching the element vendor).
- Surface 23A now stores the patent's 38.06 mm instead of the air-equivalent 39.879 mm, with `rearPlates` CG and
  gapAfter 0.50 mm. Paraxial check against the previous data: EFL identical; defocus unchanged (0.005051 mm at both
  keyframes). Physical track grows by 0.681 mm, so the modeled length to the image now equals the printed L = 156.20 mm.

## 2026-12-31 — Cross-section and rim check

US 2020/0301101 A1, Fig. 7, Example 3. Pentax shows a shoulder on the negative element just before the stop and a small last asphere. The patent gives the flat a square end. S9 to S14 spans 199 native pixels over 21.92 mm. The S14 curve ends at 146 of 183 pixels (0.798 ± 0.010). At the existing S13 outer radius of 22 mm, this gives 8.29 mm of sag and a 17.55 mm clear radius. The widest traced footprint reaches 16.14 mm.

The last glass spans about 140 pixels in radius against 330 at the front. The factory ratio is 41/99. Scaling to the modeled 40 mm front radius gives about 16.5–17 mm. Use 16.5 mm on both faces. The first group has small diameter steps and bevels, without a separate square land on its optical faces. The two rear cemented pairs remain slightly larger than the last glass.

The cut alone leaves the sampled MTF and illumination unchanged. With the smaller rear element, wide-open diagonal loss at 14.53° rises from 1.057 to 1.369 EV. Design-plane 30 lp/mm sagittal and tangential MTF change from 0.409/0.178 to 0.474/0.217. The narrower transmitted pupil clips peripheral rays. At half pupil radius the edge values are unchanged.

[Manufacturer section](https://www.ricoh-imaging.co.jp/japan/products/star_lens/special/sp_dfa85-14/img/a2_img_01.jpg)

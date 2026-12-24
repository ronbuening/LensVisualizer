# Audit Log — RICOH LENS A16 24-85mm F3.5-5.5

Patent: US 2012/0307375 A1, Embodiment 3 / Figure 9.

## 2026-09-30 — Assignee attribution review

- Rendered and visually inspected page 1 of the exact local `patents/US20120307375A1.pdf`. It names Yohei Takano and Hiromichi Atsuumi under (76) Inventors and prints no organizational assignee/applicant block.
- The [Google Patents record for US 8,705,180 B2](https://patents.google.com/patent/US8705180B2/en) covers the same application 13/482,401 and lists Ricoh Company, Ltd. as original assignee. Its legal-events table reports an assignment effective May 22, 2012 and recorded May 29, 2012, from Takano and Atsuumi, at reel/frame 028282/0090. The underlying USPTO assignment instrument was not independently inspected; the selected A1's online page was unavailable during this review.
- Updated `patentAssignees` to `["Ricoh Co., Ltd."]` at the user's request, using the documented same-application assignment recorded before publication. Retained the selected A1 source identifier, publication year, and inventor order. Clarified in the analysis and data comment that this attribution comes from assignment history rather than the printed front page; the relationship graph now includes the assignment edge to the existing canonical assignee node.

## 2026-08-08 — Patent-figure SD, diagram-label, name, and glass audit

- Compared all three zoom-state sections with Figure 9 on patent page 8. The original rear Group IV/V envelopes were
  visibly undersized at the wide endpoint. Surfaces 17, 18A–19A, and 20–21 were enlarged from `6.92`, `8.84 / 8.96`,
  and `8.8 / 8.6 mm` to `9.0`, `10.8 / 10.8`, and `9.2 / 9.2 mm`, respectively. The revised taper follows L9–L11 in
  the figure without changing prescription power or spacing.
- The remaining front and center groups agree with Figure 9 within the drawing's measurement tolerance and were retained.
- Added L1–L11 source labels and corrected the title to Ricoh's official `RICOH LENS A16 24-85mm F3.5-5.5` product name;
  the GXR camera-unit relationship remains in the subtitle.
- Rechecked all six asphere markers, all rounded `νd` badges, and every glass assignment. All eleven elements use
  coefficient-backed catalog curves. Coordinate-class labels remain intentionally vendor-neutral where the patent does
  not name a supplier.

## 2026-09-23 — Rear plates modeled as `rearPlates`

- Replaced the air-equivalent surface-21 spacing with the physical stack from the Embodiment 3 table and Table 3 (PDF
  p. 38): E = 27.38221 / 39.66109 / 51.81615 mm, then plate F 0.70 mm nd 1.53770 νd 66.60, 1.50 mm air, and plate F
  0.70 mm nd 1.50000 νd 64.00. No catalog glass matches either plate (nearest S-FPM3 at νd 74.70 and BK4 at nd
  1.50048), so `glass` is omitted and both use the Abbe estimate.
- The patent prints no surface-25 distance to FP. The 0.500027 mm trailing gap is derived, not printed: it is the old
  wide-end value minus E minus Σt/n. The old per-station derived gaps were 0.500027 / 0.500056 / 0.500106 mm, so mid
  and tele E are stored as 39.661119 / 51.816229 (+0.00003 / +0.00008 mm) to keep the previous Gaussian image plane.
- Paraxial check against the previous data: EFL identical, and defocus unchanged within 5e-7 mm at every zoom and focus
  state. Physical track grows by 0.478 mm, Σt(1 − 1/n) for the two plates.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.25 → 0.349 m, with per-station `closeFocusM` 0.349 / 0.357 / 0.376 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 50.4 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: close rows were solved for 0.25 m from patent surface 1; Ricoh's 0.25 m is measured from the lens front, a different reference.
- `catalog.closeFocusM.marketing` 0.25 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20120307375A1.pdf`, Embodiment 3, PDF page 38.
- The source tabulates all three infinity states. The focal lengths match (16.15 / 29.49 / 53.85 mm).
- The zoom gaps after S3, S9, S11, S17 and S21 match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

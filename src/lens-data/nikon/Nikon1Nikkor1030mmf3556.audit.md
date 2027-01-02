# Audit Log - Nikon 1 NIKKOR VR 10-30mm f/3.5-5.6

Patent: US 2012/0019926 A1, Numerical Example 4 / Table 4

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US20120019926A1.pdf`. The text maps Numerical Example 4 to FIG. 13 for the lens configuration, with FIGS. 14-16 covering infinity/close/shifting aberration states.
- The patent publishes the Table 4 prescription, zoom/focus spacings, and group composition, but no full clear-aperture table.
- FIG. 13 shows the expected Nikon 1 compact zoom profile: the four-lens G1 is visibly largest, G2 is smaller around the stop and flare stopper, and G3 remains compact at the image side. Stored SDs follow that silhouette, running from 9.9 mm at the first surface down to about 5.6 mm near the stop and 5.05-5.45 mm in G3.
- No SD values changed. Current values remain inferred from the patent figure, ray-envelope clearance, and tight-gap sag constraints.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20120019926A1.pdf`, Example 4, PDF page 41.
- The source tabulates all three infinity states. The focal lengths match (10.3 / 17.3 / 29.1 mm).
- The zoom gaps after S8, S18 and S23A match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Cross-section and rim check

US 2012/0019926 A1, Example 4, Fig. 13, wide end. L11 spans about 191 px at 19.8 mm diameter. Extend S2A from 8 to 9.9 mm. The opening spans about 146 px. Retain the slightly larger modeled cap. Nikon’s original VR section shows the broad negative ahead of three narrower elements.

The lands leave the optical caps unchanged. At the initial zoom and focus, sampled 10 and 30 lp/mm MTF and illumination results agree with the previous model at full and half pupil radius.

[Manufacturer section](https://nij.nikon.com/cms/products/nikkor/1mount/1_nikkor_vr_10-30mm_f35-56/img/spec/pic_03.png)

## 2026-12-31 - Design aperture at infinity

[US 2012/0019926 A1](https://patents.google.com/patent/US20120019926A1/en), Example 4, Table 4 (PDF p. 41).

Changed the infinity apertures from f/3.5, f/4.35, f/5.6 to f/3.63, f/4.35, f/5.83. The model derives the iris radius from the design speed and preserves the marketed rating. Axial trace at full aperture in station order gives f/3.630 (STO), f/4.350 (STO), f/5.830 (STO).

# Audit Log - CANON POWERSHOT G1 X 15.1-60.4mm f/2.8-5.8

Patent: US 2013/0176385 A1, Numerical Example 4

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US20130176385A1.pdf`. The patent publishes the Example 4 prescription and Fig. 7 cross-section, but no clear-aperture or semi-diameter table.
- Fig. 7 shows a large positive first unit, a smaller negative second unit, a compact third unit around the stop/flare stop, and a larger single rear-focus fourth unit.
- Stored SDs follow that silhouette: the first unit starts at 20.0 mm and settles around 16 mm, the variator/third-unit surfaces remain in the 4.3-12.9 mm range around the stop, and the rear-focus element re-expands to about 13 mm.
- No SD values changed. Current values remain inferred from zoom-state marginal/chief-ray envelopes and constrained by edge thickness, rim slope, element SD ratio, and cross-gap sag clearance.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Replaced the air-equivalent BF fold with Numerical Example 4's physical rear stack (p. 10 surface table, p. 11
  variable data; digits confirmed on the rendered pages): d22 = 6.82 / 5.36 mm at wide / middle, then block G as
  `rearPlates` (1.56 mm, nd 1.51633, νd 64.1, S-BSL7 class) and 1.56 mm air to the image plane.
- At telephoto, printed d22 5.00 and printed BF 7.58 disagree by 0.0088 mm through rounding (5.00 + 1.56/1.51633 + 1.56
  = 7.589). The file keeps the printed-BF image plane with d22 = 4.9912 mm; both printed values fit a true d22 near
  4.995 mm, and the independent paraxial BFD (7.576) sits closer to 7.58.
- Paraxial check against the previous data: EFL identical; defocus changes by 0.0012 mm at wide and middle (rounding in
  the old 9.41 / 7.95 BF) and 0 at telephoto. Physical track grows by 1.56 × (1 − 1/1.51633) = 0.531 mm.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20130176385A1.pdf`, Numerical Example 4, PDF pages 24-25.
- The source tabulates all three infinity states. The focal lengths match (15.57 / 30.33 / 58.93 mm).
- The zoom gaps after S6, S12 and the stop match the print at every station.
- The gap after S22A is the printed spacing less a constant 2.590 mm.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 - Design aperture at infinity

[US 2013/0176385 A1](https://patents.google.com/patent/US20130176385A1/en), Numerical Example 4 (PDF p. 24).

Changed the infinity apertures from f/2.8, f/4.58, f/5.8 to f/2.88, f/4.58, f/5.94. The model derives the iris radius from the design speed and preserves the marketed rating. Axial trace at full aperture in station order gives f/2.880 (STO), f/4.580 (STO), f/5.940 (STO).

## 2026-12-31 — Production variant evidence

US2013/0176385 Example 4 Fig. 7 at 15.57 mm infinity. Canon confirms original four-unit rear focus and UA glass. Both contemporary specification reproductions report three double-sided aspheres, including two UA. The model has two double-sided aspheres and a single aspheric face on the rear focus lens. The reports may share one source. Do not add a sixth asphere without a numerical source.

[dpreview.com](https://www.dpreview.com/reviews/6221156707/canong1x/) · [prod.photographyblog.com](https://prod.photographyblog.com/reviews/canon_powershot_g1_x_review) · [media.canon-asia.com, PDF p. 34](https://media.canon-asia.com/shared/live/products/EN/PowerShot%202H2012%20Range%20Brochure.pdf#page=34) · [michaeldanielho.com, PDF p. 8](https://michaeldanielho.com/story_of_the_g1_x.pdf#page=8) · [downloads.canon.com, PDF p. 4](https://downloads.canon.com/cpr/software/camera/2012CES_0162W812.pdf#page=4)

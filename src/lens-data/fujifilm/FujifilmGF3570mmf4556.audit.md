# Audit Log - FUJIFILM FUJINON GF35-70mmF4.5-5.6 WR

Patent: US 2022/0236544 A1, Example 1

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US20220236544A1.pdf`. The patent publishes Example 1 prescription, zoom/focus data, and Fig. 1 section. It does not publish a full clear-aperture table, but it does define effective-diameter quantities for conditional expressions.
- The text/table context includes the effective-diameter values already used by the data file: 16.58 mm diameter at surface 9 and 25.84 mm diameter at surface 19. Stored SDs of 8.4 mm and 13.0 mm preserve those half-diameter anchors.
- Fig. 1 shows a broad negative G1, a compact stop/middle group, and a very large final G4 element. Stored SDs follow that hierarchy: 23-24 mm at the front, roughly 8.4-13.0 mm through the middle, and 23.5-24.0 mm at the final group.
- No SD values changed. Current values remain inferred from the patent figure, the two patent effective-diameter anchors, zoom ray envelopes, edge thickness, and cross-gap sag clearance.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20220236544A1.pdf`, Example 1, PDF page 42.
- The source tabulates all three infinity states. The focal lengths match (36.046 / 49.434 / 67.893 mm).
- The zoom gaps after S7, S15 and S19 match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 - Design aperture at infinity

[US 2022/0236544 A1](https://patents.google.com/patent/US20220236544A1/en), Example 1, Table 2 (PDF p. 42).

Changed the infinity apertures from f/4.5, f/4.8, f/5.6 to f/4.62, f/4.78, f/5.76. The model derives the iris radius from the design speed and preserves the marketed rating. Axial trace at full aperture in station order gives f/4.620 (STO), f/4.780 (STO), f/5.760 (STO).

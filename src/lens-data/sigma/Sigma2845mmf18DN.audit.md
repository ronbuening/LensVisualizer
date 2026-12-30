# Audit Log - SIGMA 28-45mm f/1.8 DG DN | Art

Patent: CN 120386081 A, Numerical Example 1 / FIG. 1

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/CN_120386081_A.pdf`. Numerical Example 1 is shown by FIG. 1 on PDF page 44.
- The patent does not publish clear apertures. Current SDs are inferred from marginal/chief-ray envelopes and checked against edge thickness, cross-gap sag intrusion, sd/|R|, and element-ratio limits.
- FIG. 1 shows the large G1 retrofocus front group, a tall central GM/G4 section, the stop at the transition to GR, and smaller rear G5-G7/GN groups. Stored SDs follow that progression: a 36.5 mm leading surface, 21-26 mm mid-groups, a 15.75 mm stop, and rear-group values mostly in the 16-23.5 mm range.
- No SD values changed.

## 2026-10-06 — L15 glass label order

- The shared catalog gained the HOYA LAF45 row (HOYA 2026-07-07 AGF: nd 1.61396, νd 44.29). L15 stores the patent
  pair 1.61340/44.27, which is the OHARA S-NBM51 coordinate exactly; LAF45 is a near neighbour (Δnd +5.6e-4).
- Label changed from `LAF45 (HOYA) / S-NBM51 class` to `S-NBM51 (OHARA) / LAF45 (HOYA) class` so the element keeps
  resolving to the exact S-NBM51 curve now that LAF45 is also a named catalog row. Stored nd and νd are unchanged;
  the analysis lines for L15 follow the new order.

## 2026-12-24 — L2 glass label

- Printed pair 1.55200 / 70.70, which is the OHARA S-FPM5 coordinate exactly. The label named S-FPM5 and FCD500, and
  only HOYA FCD500 had a catalog row (Δnd +0.0020, Δνd +1.06). S-FPM5 now has one, and the label names it alone. The
  trace keeps the printed nd; only the dispersion curve changes.
- On axis at infinity no line moves by more than 0.005 mm at either end of the zoom (0.01 % of the focal length), so
  it was not compared with the patent's figures.

## 2026-12-24 — Published zoom stations

- Source read: `patents/CN_120386081_A.pdf`, Numerical Example 1, PDF pages 18-19.
- The source tabulates all three infinity states. The focal lengths match (28.84 / 35.06 / 43.66 mm).
- The zoom gaps after S8, S10, S12, S21, S25 and S28 match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

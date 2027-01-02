# Audit Log — OLYMPUS H.ZUIKO AUTO-W 24mm f/2.8

Patent: US 3,994,574, Embodiment 2 (PDF p. 6; repeated in claim 3, PDF pp. 7–8)

## 2026-09-24 — Semi-diameters raised to the traced format corner

Embodiment 2 is normalized to f = 1.0 (scaled ×24 here). FIGS. 4A–4D (Sheet 3, PDF page 4) plot it at 1:2.8 to
ω = 42.5°, where the traced chief ray lands at 21.29 mm (98.3% of the full-frame corner, 21.65 mm); the corner itself is
reached at 42.95°. The estimated front rims (surfaces 1–3 at 10.8 / 10.2 / 8.7 mm) clipped the real chief ray (solved
through the stop centre) from 39.2°, leaving the analysis field at 87% of the corner (18.91 mm). The corner chief ray
needs surface 1 ≥ 12.48, surface 2 ≥ 11.42 and surface 3 ≥ 9.30 mm (12.26 / 11.19 / 9.17 mm at the patent's 42.5°);
surfaces 4 and 5 clear it by 0.12 and 0.21 mm and are unchanged. Surface 1 takes floor + ~0.5 mm and surface 2 is scaled
with it (L1 is a weak meniscus, R 49.16 / 147.28); surface 3 takes floor + ~0.5 mm, and its partner surface 4 (R 9.01;
L2 is a strong meniscus) was not scaled. FIG. 2 (Sheet 1) was read by eye at 300 dpi (≈ 18.3 px/mm from the
prescription's 36.9 mm first-to-last vertex length as drawn; L4's drawn thickness agrees): it draws L1 ≈ 14.9 mm,
L2 ≈ 11.9 mm, L3 ≈ 10.0 mm and L4 ≈ 7.8 mm. The new L1 and L2 values sit 15–20% below the drawing, short of the ~25% the
procedure asks before a figure reading moves a value, so the figure was not used; L1/L4 is now 1.78 against the
drawing's ≈ 1.9 (it was 1.48).

| Surface | Before | After | Justification |
|---|---|---|---|
| 1 | 10.8 | 13.0 | corner chief ray 12.48 mm + clearance |
| 2 | 10.2 | 12.3 | L1 scaled with surface 1 (corner chief ray 11.42 mm) |
| 3 | 8.7 | 9.9 | corner chief ray 9.30 mm + clearance; surface 4 (R 9.01) not scaled |

The validator accepts the new values (all surfaces spherical). The traced field now reaches 42.95° and 21.65 mm, 100% of
the corner (it was 39.23° / 18.91 mm, 87%), with every rim clear (surface 4 by 0.12 mm). The image-circle floor still
reports nothing undersized. The analysis quotes no semi-diameter values and is unchanged.

### Follow-ups

- FIG. 2 draws L3 (surfaces 5–6, stored 6.9 / 6.6 mm) at roughly 10 mm, about 45% taller than stored. The corner chief
  ray clears L3, so it was left for a separate figure audit (procedure Steps 3–4, checking for a drawn flange).

## 2026-12-31 — Inferred rim heights

Compared US 3,994,574, PDF p. 2 in `patents/US3994574.pdf`, with the Embodiment 2 model. The outline fit is approximately 4.713 px/mm at a page length of 870 pixels. The rear cluster steps down from the large central component. The two faces of the short square-edged member stay at one height.

The wide-open axial ray sets the minimum clear radii in millimeters — S9 from 5.9 to 6, S10 from 6.0 to 6.3, S11 from 6.0 to 6.3. These values are inferred. The centered infinity trace changed from f/2.896 to f/2.800. The chief ray reached 100.00% of the format corner before and 100.00% after. Canonical validation passed without hidden trim. The patent does not establish the exact bevel dimensions.

# Audit Log — Sigma dp0 Quattro 14mm f/4

Patent: JP 2016-139087 A, Example 2

## 2026-05-20 — Glass relabel follow-up

### Patent evidence

- Reviewed local patent file `patents/JP2016139087A.pdf`.
- Example 2 rows confirmed L3d nd = 1.83481, vd = 42.72 and L3h nd = 1.80610, vd = 40.73.

### Glass corrections

| Element / surface | Before | After | Disposition |
|---|---|---|---|
| L3d / S12 | `TAFD25 (HOYA) / S-LAH55 (OHARA)` | `S-LAH55V (OHARA)` | Public OHARA catalog row matches the patent nd/vd pair. |
| L3h / S18 | `E-FDS1 (HOYA) / S-TIH6 (OHARA)` | `NBFD13 (HOYA)` | Public HOYA catalog row matches the patent nd/vd pair. |
| L3a / S7 | `M-TAC80 (HOYA)` | `FCD515 (HOYA)` | Local patent Example 2 row 8 lists nd=1.59282, vd=68.62. The real M-TAC80 catalog row is nd=1.72903, so the FCD515 code family is the resolver-safe SLD match. |

### Analysis sync

- Updated the L3d/L3h descriptions and table labels.

## 2026-11-14 — Published finite conjugates

Patent: JP 2016-139087 A, Example 2, PDF pp. 9-10.

| Zoom / keyframe | Field | Before | After | Source and conjugacy residual |
| --- | --- | --- | --- | --- |
| 0 / 1 | `focus.conjugates` | Undeclared | `117.4043` mm, `first-surface` | PDF p. 10, [可変間隔データ], 200mm column, d0 row; offset -0.000381794 mm (-0.019048 diffraction depths), alternate +115.218244 depths; `consistent`. |

The surface table lists `d0` on the object-plane row immediately before surface 1, defining the first-surface reference. The existing focus gaps match the finite column at the authored precision; only the conjugate declarations are added.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-22 — S11, defer

JP 2016-139087 A, Example 2. The S11 flare cutter has a 1.4753 mm interval merged into the preceding space.
Probe the 3.3 mm leg from the preceding vertex. The split fixes a test plane but its diameter remains unknown.

Wide-open exact traces at 3.3 mm after S9 give peak sampled axial / all-field radii of 4.56 / 7.27 mm.
Illustrative circular limits of 4.70 / 4.93 mm reject at most 44.5% / 40.0% of otherwise passing off-axis
cells on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

## 2026-12-22 — S11 source check

[JP 2016-139087 A](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=JP002016139087A), Fig. 6
and ¶0052 (printed pp. 9, 14). S11 is explicitly marked flare cut. S11 is 3.3000 mm after source S10 and
1.4753 mm before S12. The space remains within the rear assembly. The F label is faint and the table lacks an
effective diameter. The constant 4.7753 mm total is retained. The working stop at S7 is distinct.

## 2026-12-23 — S11 against the lateral aberration curves, no change

[JP 2016-139087 A](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=JP002016139087A), Fig. 9
(printed p. 15), plots Example 2 at six image heights. At 90% of the image height the curve spans 2.41 half widths of the axial curve. The
open iris gives 2.46 in the plane normal to the chief ray. The other heights agree within about 4%. The plots show no vignetting, so they give S11 no size. It stays omitted.

# Audit Log - Rodenstock Sironar-N 100mm f/5.6

Patent: DE 27 29 831 B1, sole numerical example in Claim 1

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/DE_2729831_B1.pdf`. The drawing sheet shows the nearly symmetric Sironar section.
- The patent normalizes to f' = 100 and does not publish clear-aperture semi-diameters.
- The drawing shows broad outer elements, narrow inner groups near the aperture, and rear symmetry around the stop. Stored SDs follow that pattern: 12.15 mm at the outer surfaces, 6.9-7.7 mm through the inner groups, and a 6.933 mm stop.
- No SD values changed. Current values remain inferred from the patent drawing, the f' = 100 normalization, and renderer geometry checks.

## 2026-07-30 - Reference-line metadata

- Added `indexReference: "e"` to all six elements because the stored `nd` / `vd` slots preserve patent
  `ne` / `νe` values.
- The runtime and generated reports now reject d-line catalog substitution structurally rather than relying on annotation wording.
- No source values or prescription geometry changed.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 1 → 1.125 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 12.5 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: bellows focus; the focus description calls the 1.0 m extension representative.

## 2026-12-22 — After l3, defer

DE 27 29 831 B1, Sole example. The stray-light baffle behind l3 has an axial location in prescription units.
The near-axial and outer envelopes are close there. A measured edge is needed to distinguish suppression of
stray rays from clipping of imaging rays.

Wide-open exact traces at 4.68 mm after STO give peak sampled axial / all-field radii of 6.44 / 6.67 mm.
Illustrative circular limits of 6.63 / 6.96 mm reject at most 1.3% / 0.0% of otherwise passing off-axis cells
on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

## 2026-12-22 — After l3 source check

[DE 27 29 831 B1](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=DE000002729831B1), Drawing
and claim (PDF 2–3). Fixed stray-light baffle about 6.7 mm. The Streulichtblende lies after l3 = 4.68 and
before l4 = 1.47 in the 100 mm example. At 400 px page width the drawing spans 242 px over 31.18 mm, with
about 104 px between tips. Allow ±0.35 mm. The inferred radius overlaps the sampled beam envelope within
reading precision. The working stop remains separate.

## 2026-12-23 — Stray-light stop measured, no change; inner rims too small

[DE 27 29 831 B1](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=DE000002729831B1), drawing (PDF 3), 25.15 px/mm over r1 to r10. The working stop leaves 6.94 mm against the calculated 6.93 mm, so its strokes
are to scale. The stray-light stop (Streulichtblende), l3 = 4.68 mm behind it, leaves 6.92 ± 0.03 mm. The axial beam needs 6.72 mm at infinity and
6.77 mm at close focus.

In the present model it stops nothing, because S5 and S6 end at 6.9 mm. The same drawing carries those faces to about 8.2 and 8.0 mm. The stored rims
also stop 7% of the axial beam. With the drawn rims the axial beam passes in full, and the stray-light stop then takes 3% at 10°
off axis and less than 1% beyond 20°. Add the stop when the S5 and S6 rims are corrected in a rim review.

## 2026-12-31 — Inferred rim heights

Compared DE 27 29 831 B1, PDF p. 3 in `patents/DE_2729831_B1.pdf`, with the Sole example model. The outline fit is approximately 12.016 px/mm at a page length of 870 pixels. The two inward-facing components have beveled edges. The stop-side clear cap increases slightly within that outline.

The wide-open axial ray sets the minimum clear radii in millimeters — S5 from 6.9 to 7.2. These values are inferred. The centered infinity trace changed from f/6.029 to f/5.800. The chief ray reached 100.00% of the format corner before and 100.00% after. Canonical validation passed without hidden trim. The patent does not establish the exact bevel dimensions.

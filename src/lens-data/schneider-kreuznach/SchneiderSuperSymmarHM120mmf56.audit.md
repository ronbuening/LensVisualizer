# Audit Log — Schneider-Kreuznach Super-Symmar HM 120mm f/5.6

Patent: US 4,773,745, first numerical example and Fig. 1

## 2026-07-14 — Fig. 1 semi-diameter silhouette correction

### Phase 2 — Retained-information audit

The patent does not publish clear-aperture diameters. Fig. 1 was therefore measured as a relative silhouette, normalized to the existing 21.5 mm semi-diameter at surface 1, and then constrained by the prescription's spherical-rim, positive edge-thickness, and cross-gap-sag limits.

| Surface(s) | Before `sd` (mm) | After `sd` (mm) | Fig. 1 justification |
| --- | ---: | ---: | --- |
| 2–3 | 18.5 / 18.5 | 17.0 / 17.0 | The facing L1/L2 surfaces share a rim height, with the front doublet clearly inset from surface 1. |
| 4–5 | 16.0 / 14.5 | 16.5 / 13.5 | L2's cemented junction stays close to its front height, followed by the drawing's stronger rear taper. |
| 6–7 | 9.0 / 8.5 | 9.8 / 9.5 | L3 remains the smallest glass group but is slightly taller relative to L2 than in the original render. |
| 8–9 | 15.0 / 15.0 | 13.5 / 13.5 | The thick central L4 doublet is distinctly shorter than L1 and the rear groups in Fig. 1. |
| 10 | 13.5 | 13.5 | Retained as the common L4 rim anchor. |
| 11–12 | 14.0 / 15.5 | 16.5 / 16.5 | L5 has nearly level rims and forms the first step of the rearward expansion. |
| 13–14 | 18.5 / 20.0 | 20.5 / 20.5 | L6 is nearly as tall as L1 and has level outer rims in the patent section. |

- Surface 1 remains 21.5 mm and anchors the normalized drawing reconstruction.
- `STO` remains 10.29 mm because it is derived from the reconstructed f/5.6 entrance pupil, not from a drawn patent diaphragm.
- No radius, thickness, index, stop coordinate, focal metadata, or focus spacing changed.

### Phase 4 — Analysis sync

- Updated the verification summary to describe the normalized Fig. 1 rim progression.
- Updated the derived geometry values: maximum `sd/|R|` 0.691557, maximum within-element SD ratio 1.264706, minimum edge thickness 2.307763 mm, and maximum cross-gap intrusion 59.9873%.

## 2026-08-10 — Patent-author canonicalization

### Phase 3 — Spectral / metadata enrichment

| Field | Before | After | Justification |
| --- | --- | --- | --- |
| `patentAuthors` | Hiltrud Schitthof | Hiltrud Ebbesmeier née Schitthof | The later Schneider patent US 5,870,234 identifies the same inventor with her married name and preserves Schitthof as her birth name. One canonical catalog identity prevents the two Schneider patents from creating duplicate author nodes. |

- The data-file subtitle now uses the canonical identity while the source note preserves the shorter name printed on US 4,773,745.

### Phase 4 — Analysis sync

- Updated the inventor line and source citation to distinguish the canonical catalog identity from the name printed on the patent.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 1 → 1.192 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 19.2 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: focus description: 1.0 m is a modeled UI endpoint, not a manufacturer MFD.

Text sync: focus.description: the 1.0 m object-distance endpoint is about 1.19 m object to image.

## 2026-12-31 — Inferred rim heights

Compared US 4,773,745, PDF p. 2 in `patents/US4773745.pdf`, with the Embodiment 1 model. The outline fit is approximately 3.913 px/mm at a page length of 870 pixels. The thin element immediately before the stop has nearly equal front and rear heights. Its outline stays inside the hatched rim.

The wide-open axial ray sets the minimum clear radii in millimeters — S6 from 9.8 to 10.4, S7 from 9.5 to 10.3. These values are inferred. The centered infinity trace changed from f/6.022 to f/5.600. The chief ray reached 100.00% of the format corner before and 100.00% after. Canonical validation passed without hidden trim. The patent does not establish the exact bevel dimensions.

## 2026-12-31 — Native-section audit

US 4,773,745, Fig. 1, PDF p. 2, shows eight elements. Calibrating the drawing at the axis rather than anchoring the front rim gives about 7.84 px/mm (about 596 px over 75.97 mm on a 1750 px page). Measure heights relative to the locally sloped axis. The first rim is about 204 px high and the front of L4 about 130 px. The L3 taper, shoulder of L4b and the two outer rear bevels are approximated by unequal face heights. The L1 rear cap is limited to 19.2 mm by signed clearance against L2. The diagonal bevel is not a vertical land.

These radii are inferred from the patent. The factory sheet cited in the analysis could not be reopened to verify its section. The earlier 21.5 mm normalization clipped the entire sampled beam at the published f/22 edge. The new section transmits rays at 105.5 mm radius without moving the inferred iris or changing the prescription powers. Passing rays alone does not certify image quality at that edge.

# Audit Log - Minolta AF APO TELE 300mm f/2.8

Patent: US 4,518,229, Example 8 / Tables 8-9

## 2026-06-24 - Folder-wide patent audit

### Patent evidence

- `patents/` did not contain this PDF, so the audit used a temporary Google Patent Images copy at `/tmp/minolta-patent-text/US4518229.pdf`.
- Table 8 rows were checked from extracted patent text:
  - L1 and L2: nd = 1.49520, vd = 79.74.
  - L3: nd = 1.68150, vd = 36.64.
  - L8: nd = 1.67000, vd = 57.07.
- Table 9 remains the source for the inner-focus subunit movement to the patent's 3 m endpoint.

### Glass and APD disposition

- Changed L1/L2 to `495797` fluorophosphate ED-class code labels and explicitly noted that the row is not current S-FPL51.
- Changed L3 to `682366` dense-flint class and L8 to `670571` high-index crown / lanthanum-crown class.
- Kept APD as `inferred` for L1/L2 because Minolta production literature supports AD glass, but the patent publishes only nd/vd and no partial-dispersion ratios.

### Semi-diameter disposition

- The patent does not publish a stop coordinate or per-surface clear apertures.
- Existing SDs remain inferred from the f/2.9 marginal envelope, the 114 mm production filter constraint, edge thickness, and signed cross-gap sag. They match the large telephoto front collector and smaller inner-focus/rear groups in the patent drawing, so no SD edits were made.

## 2026-07-29 - `670571` catalog-equivalent review

- Rechecked Table 8 L8 at `nd = 1.67000`, `vd = 57.07`; its stored prescription row remains unchanged.
- Official OHARA all-products data publish discontinued S-LAL52 with coefficients at `nd = 1.669999`,
  `vd = 57.327972`, code `670573`.
- Relabeled L8 from unresolved `670571` class prose to
  `S-LAL52 (OHARA catalog-equivalent to 670571; patent vendor unspecified)`. This selects a
  coefficient-backed dispersion model without claiming an OHARA production blank.
- Synchronized the analysis narrative and table. No geometry, APD status, or semi-diameter changed.

## 2026-11-14 — Published finite-conjugate certification

Patent: US_4518229_A.pdf; source locators below use one-based PDF pages.

| Zoom / keyframe | Field | Before | After | Source and paraxial residual |
|---|---|---|---|---|
| 0 / 1 | `focus.conjugates` | Absent | 3000 mm, `image-plane` | PDF p. 14, Table 9, Example 8 row, col. 10; Table 8 at the same page gives infinity d10=3.000 and d15=22.00; offset -0.00790610807519 mm (-0.730741771 depths), other reference -291.202279 depths; `consistent`, reference discriminated. |

State 0/1: reference basis is audit-resolved. The finite gaps D10=14.76 and D15=10.24 mm follow the explicitly printed 11.760 mm movement. The patent gives no explicit distance reference. First-surface initially yields other-reference; image-plane recheck yields consistent. The distance, focus gaps and image plane are retained without adjustment.

## 2026-12-31 — Production geometry follow-up

US 4,518,229 Example 8, Fig. 22 at infinity. The archived AF 300/2.8 cutaway shows three large front lenses, a smaller internal assembly, the final doublet and a flat rear plate. The plate could account for the extra production group. An apparent iris assembly stands immediately ahead of the final doublet, far behind the model’s inferred stop in d6. The patent gives no stop station. Check the mechanism against a service drawing and the pupil across focus before relocating the stop.

[Production reference](https://minolta.eazypix.de/AF/300_2,8_cross.jpg)

## 2027-01-01 — Production section and aperture review

US 4518229 Example 8 Fig. 22 infinity. Minolta AF mechanical section shows the tall positive pair, slightly reduced biconcave, long air gap, stepped pair of menisci, cemented pair, lower biconcave, and isolated final doublet. A separate rear filter supports the 11/9 count. The assembly immediately ahead of the last doublet has opposed thin leaves and a carrier next to the mount linkage. The long front gap contains barrel steps without a similar mechanism. The drawing gives no filter thickness or focus label.

The patent does not locate the stop. Infer a fixed iris roughly 3 mm in front of S16 from the leaf carrier, about one third of the final doublet’s 8.6 mm axial thickness away from its first vertex. This is a schematic estimate. A dimensioned repair drawing could refine it. Restore S6–7 to 78 mm and remove the former stop 7 mm behind S6. D15 now ends at the iris, varying from 19.00 to 7.24 mm. Including the 3 mm after the iris preserves the patent’s S15–16 gaps of 22.00 and 10.24 mm and the 11.76 mm focusing movement.

At infinity the physical stop radius changes from 40.78 to 18.23 mm with a 50.86 mm entrance pupil radius in both cases. The axial trace stays at f/2.900. At the common outer field, full-radius pupil transmission changes from 64.6% to 62.8% and relative illumination from 61.0% to 61.4%. Photopic diffraction MTF at 30 lp/mm, sagittal/tangential, changes from 0.164/0.391 to 0.118/0.403. At half radius the pair changes from 0.639/0.397 to 0.380/0.291. At the 3 m endpoint full-radius outer-field transmission falls from 79.2% to 65.4%. The change follows the mechanical evidence. The aperture was not optimized for contrast.

[Minolta AF section](https://minolta.eazypix.de/AF/300_2,8_cross.jpg)

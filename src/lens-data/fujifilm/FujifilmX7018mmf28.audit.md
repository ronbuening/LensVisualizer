# Audit Log - Fujifilm X70 18.5mm f/2.8

Patent: US 2017/0075089 A1

## 2026-05-20 - Glass relabel pass

- Opened the data, analysis, and local patent PDF `patents/US20170075089A1.pdf`; local text confirms the queued nd/vd rows.
- Updated surface 1 to `S-FTM16 (OHARA)` for nd=1.59270, vd=35.31.
- Updated surface 5 to `S-TIM35 (OHARA)` for nd=1.69895, vd=30.13.

## 2026-07-24 - Patent-figure semi-diameter audit

| Surface | Field | Before | After | Justification |
|---|---|---|---|---|
| 10A (L31 front) | `sd` | 6.25 | 9.30 | FIG. 1 draws L31 at ~10.8 mm; capped by S10A polynomial turnover |
| 11A (L31 rear) | `sd` | 6.55 | 9.60 | same |
| 12 (L32 front) | `sd` | 7.55 | 11.70 | FIG. 1 ~11.7 mm |
| 13 (L32 rear) | `sd` | 8.20 | 12.70 | FIG. 1 ~12.7 mm; APS-C corner ray needs >= 9.08 mm at t = 5.09 mm |

- The old S13 = 8.20 mm could not pass a corner ray to the APS-C image circle from 5.09 mm ahead of the
  image plane.
- FIG. 1 measured from a 300 dpi zoom, scaled by matching the drawn axial extent (850 px) to the data
  file's 22.31 mm glass span: L11 5.12, L12 4.33, L21 3.52, L22 3.70, L23 5.83, L31 10.76, L32 12.71 mm.
  G1 and G2 agree with the stored values inside 15 % and were left alone; only G3 was wrong.
- S10A's polynomial reaches its steepest slope near h = 9.6 mm, turns over just past it, and diverges
  beyond h = 10 mm (sag -3.08 mm at h = 10.00, +31.99 mm at h = 11.20), so L31 cannot reach the drawn
  ~10.8 mm.
- Quoted rim departures moved with the SDs: S10A -628.802 µm @ 6.25 mm -> -1823.797 µm @ 9.30 mm;
  S11A -494.019 µm @ 6.55 mm -> -1653.712 µm @ 9.60 mm. Analysis prose and
  `__tests__/src/lens-data/oddAsphereBackfill.test.ts` updated to match.
- Verification: `npm run typecheck` passed; `npm run test` 2440 tests passed; cross-section re-rendered
  and compared with FIG. 1.
- Full method and per-lens results: agent_docs/records/patent-figure-sd-audit-2026-07.md.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.1 → 0.127 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 27.4 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: derived travel; 0.1 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.1 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-12-31 — Diaphragm specifications and section review

US 2017/0075089 A1 Example 1 Fig. 1, infinity reference. X70 brochure printed p. 5 shows a tall thin negative joined to a much smaller positive, the short post-iris doublet with stepped rim, a separate flared asphere and the two much taller rear elements. Both highlighted aspheres agree with L23 and L31. The factory L31 shoulder stands higher relative to L32 than the capped optical opening. Keep the S10 polynomial limit and do not extend the clear edge. Focus travel is unmarked. Specification table confirms nine blades to f/16.

Record the 9 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[cdn2.hubspot.net, PDF p. 1](https://cdn2.hubspot.net/hubfs/134521/Brochure_PDFs/x70_catalogue_01_1.pdf#page=1) · [cdn2.hubspot.net, PDF p. 3](https://cdn2.hubspot.net/hubfs/134521/Brochure_PDFs/x70_catalogue_01_1.pdf#page=3)

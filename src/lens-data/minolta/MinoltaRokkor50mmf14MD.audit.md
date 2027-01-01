# Audit Log - Minolta MD Rokkor 50mm f/1.4

Patent: US 4,182,550

## 2026-05-20 - Glass relabel pass

- Opened the data, analysis, and local patent PDF `patents/US4182550.pdf`; local text confirms the queued rows.
- Updated surface 3 to `Q-LASFPH2S (Nikon)` for nd=1.76500, vd=46.30.
- Updated surface 10 to `S-LAH51 (OHARA)` for nd=1.78100, vd=44.50.

## 2026-06-24 - Folder-wide patent audit

### Patent evidence

- Rechecked local `patents/US4182550.pdf`, Embodiment 2 / Table 2.
- L1 is listed only as nd = 1.7885, vd = 45.7; the patent does not name OHARA LAC14 or any other vendor glass.

### Glass and APD disposition

- Changed L1 from `LAC14 (OHARA)` to `789457` high-index lanthanum-flint code fallback.
- Retained the prior May updates for L2 and L6. The remaining near-match rows are explicitly documented as near/class matches rather than exact patent identities.
- No APD, ED, or fluorite status is supported by the patent.

### Semi-diameter disposition

- The patent gives no clear-aperture table.
- Existing SDs remain inferred from the f/1.4 Gauss envelope and drawing proportions. No SD edits were made.

## 2026-07-29 - Remaining unmatched-glass disposition

- Rechecked Embodiment 2 / Table 2 in local `patents/US4182550.pdf`; S10 remains 1.78100 / 44.50 and its R/d
  values are unchanged.
- S10 `S-LAH51 (OHARA)` -> explicit unmatched 781445 patent glass. The companion analysis retains S-NBH55
  only as a nearby family comparison and no longer supplies a catalog spectral identity.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.45 → 0.493 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 9.5 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: derived unit-focus travel; 0.45 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.45 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-11-10 — Metadata fill

- `catalog.focalLengthMm.design` = 50: `patents/US4182550.pdf` PDF p. 7 (col. 5), Table 2 (Embodiment 2) heading "f = 100  1 : 1.4  2ω = 46°", read from a render; printed f = 100 × the header's documented ×0.5 scale.
- `catalog.fNumber.design` = 1.4: same Table 2 heading, "1 : 1.4". The stop's `nominalFNumber` 1.4 passes the 0.5% guard.

## 2026-12-31 — Inferred rim heights

Compared US 4,182,550, PDF p. 3 in `patents/US4182550.pdf`, with the Embodiment 2 model. The outline fit is approximately 4.76 px/mm at a page length of 870 pixels. The second cemented component has a taller seam than the cap at the stop. The change raises the seam alone.

The wide-open axial ray sets the minimum clear radii in millimeters — S8 from 13.6 to 14.7. These values are inferred. The centered infinity trace changed from f/1.473 to f/1.400. The chief ray reached 100.00% of the format corner before and 100.00% after. Canonical validation passed without hidden trim. The patent does not establish the exact bevel dimensions.

## 2026-12-31 — Production geometry follow-up

US 4,182,550 Embodiment 2 at infinity. Correct the iris reference to Fig. 3. Fig. 2 shows the aberrations of Embodiment 1. Table 2 separates L2 and L3 by 4.2 mm at f = 100. Minolta’s XD-11 brochure, p. 34, explicitly joins this pair and gives five groups for the 55 mm thread MD Rokkor-X. Withdraw the early MD I identification. The 49 mm MD II is a six-group candidate according to Lens QA Works. Its exact production section remains open. No optical changes.

[Production reference](https://www.minolta.suaudeau.eu/ressources_iconographiques/XD_11.pdf#page=18) · [MD II specifications](https://minolta.su/minolta-md-rokkor-50mm-f1-4-md2/)

## 2027-01-01 — Production specifications and optical evidence

US 4182550 Embodiment 2 Fig. 3 infinity. MD II serial 4077444 is a 49 mm 7/6 Rokkor with six blades and f/16. The same control data hold for MD III 8271095 and the earlier 7/5 MD I 3196170. The review distinguishes two glass shapes between MD II and MD III.

Record 6 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[minolta.su](https://minolta.su/minolta-md-rokkor-50mm-f1-4-md2/) · [minolta.su](https://minolta.su/minolta-md-50mm-f1-4/) · [minolta.su](https://minolta.su/minolta-md-rokkor-50mm-f1-4-md1/)

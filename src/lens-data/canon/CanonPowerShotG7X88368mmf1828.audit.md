# Audit Log - CANON POWERSHOT G7 X 8.8-36.8mm f/1.8-2.8

Patent: US 2016/0062096 A1, Numerical Example 1

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US20160062096A1.pdf`. The patent publishes both Fig. 1 and an "Effective diameter" column in the Numerical Example 1 surface table.
- The table lists full effective diameters, and the stored `sd` values are one half of those entries, including the stop. The rendered table confirms the leading digits that OCR drops on several rows.
- Fig. 1 supports the same envelope: a large front L1 group, a smaller variator group, a tight stop, compact L3/L4/L5 groups, and only modest re-expansion at the rear.
- No SD values changed because the data already preserve the patent-published effective diameters.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.05 → 0.109 m, with per-station `closeFocusM` 0.109 / 0.259 / 0.468 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 835.5 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: close rows are paraxial estimates; focus description gives production 0.05 m wide / 0.40 m tele.
- `catalog.closeFocusM.marketing` 0.05 / 0.4 m (wide / tele) keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

Text sync: header and focus.description: the close rows were aimed at the 0.05 / 0.40 m MFDs but focus at 0.109 / 0.259 / 0.468 m; analysis: the same, and the production figures are marketed metadata.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20160062096A1.pdf`, Numerical Example 1, PDF page 17.
- The source tabulates all three infinity states. The focal lengths match (9.06 / 16.39 / 35.69 mm).
- The zoom gaps after S3, S9, the stop, S15, S17 and S21 match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 - Design aperture at infinity

[US 2016/0062096 A1](https://patents.google.com/patent/US20160062096A1/en), Numerical Example 1 (PDF p. 17).

Changed the infinity apertures from f/1.8, f/2.54, f/2.8 to f/1.85, f/2.54, f/2.88. The model derives the iris radius from the design speed and preserves the marketed rating. Axial trace at full aperture in station order gives f/1.850 (STO), f/2.540 (STO), f/2.880 (STO).

## 2027-01-01 — Diaphragm specifications and section review

US 2016/0062096 Example 1 Fig. 1 at 9.06 mm infinity. The paired Canon brochure and 2014 guide identify the original G7 X and its nine-blade diaphragm. The decorative floating glass in the guide spans multiple cameras and cannot be assigned to this prescription.

Record 9 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[Canon PowerShot brochure, PDF p. 4](https://downloads.canon.com/nw/brochures/pdf/camera/brochures/powershot-g1x-markii-and-g7x-brochure.pdf#page=4) · [downloads.canon.com, PDF p. 5](https://downloads.canon.com/nw/brochures/pdf/camera/brochures/new-product-guide-pssx60hs-psg7x-psn2-eos7dmkii-ef400mm-11314.pdf#page=5)

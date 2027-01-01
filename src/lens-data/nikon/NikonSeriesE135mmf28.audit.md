# Audit Log — Nikon Series E 135mm f/2.8

Patent: US 4,303,314, Embodiment 3 / Claim 4

## 2026-06-19 — Local patent and glass review

- Local patent source: `patents/US4303314.pdf` (untracked local file).
- Rendered page images and `pdftotext -layout` output were checked for Embodiment 3, Claim 4, and Fig. 1.

### Correction

| Element | Before | After | Reason |
|---|---|---|---|
| L1 | `vd: 60.29`, SK16/S-BSM16 class with line indices | `vd: 58.6`, `620586` patent crown glass | The patent prints `nd = 1.62041`, `νd = 58.6`; no certificate correction changes that value. |
| L2 | `vd: 60.29`, SK16/S-BSM16 class with line indices | `vd: 58.6`, `620586` patent crown glass | Same printed glass pair as L1; no verified coefficient-backed catalog match was found. |
| L4 | SF56A catalog-style label and `vd: 26.08` | `785261` dense flint label and `vd: 26.1` | The patent prints `nd = 1.78470`, `νd = 26.1`; line-index backfill remains useful, but the authored Abbe value now matches the patent. |

### Prescription and layout

- Embodiment 3 was matched surface-by-surface against the data file after the 1.35x production scaling: radii, thicknesses, indices, Abbe numbers, and back-focus agree with the patent table.
- Fig. 1 supports the same positive-positive-negative-stop-positive structure used for both Series E entries.
- The stop remains an inferred split of `d6` between L3 and L4; the printed optical spacing total is preserved.

### Semi-diameters

- The patent does not publish clear semi-diameters.
- The selected SDs remain plausible against Fig. 1 after scaling. The front element is close to the 52 mm front-aperture limit but does not require impossible edge thickness.

### Glass disposition

- L1/L2 intentionally remain Abbe-only unresolved `620586` entries until a coefficient-backed glass source is added.
- L4 uses a code-based dense-flint label with line-index backfill rather than claiming a verified Nikon/SCHOTT procurement source.

## 2026-10-29 — F-mount shape and fresh glass review

Re-read original `patents/US4303314.pdf`, shared Fig.1 (PDF p2), Embodiment3/claim4 tables (p5). Correct L3 νd29.52→29.5 to the repeated source value; every nd and the other source Abbe values are retained. Removed six unsourced catalog C/F/g values; S-TIH1 and SF56A now provide qualified compatible curves. L1/L2 retain unresolved1.62041/58.6 with Abbe fallback. A focused primary-vendor search for exact pair/code620586 returned no row; no forced match or catalog tolerance change. The common schematic gives≈9.33 native px/mm for the scaled model from ~707px /75.7512mm vertex span. S6’s measuredq≈.75±.010 (181native-pixel outer radius) establishes a land; preserve20.52mm clear cap and extend only its opaque outline to21.6mm (adoptedq.95). S2 follows a full continuous curve, clear SD25.515→25.785mm to the common L1 rim. Surface/circle and f/2.8 aperture checks pass; nine actual SVG states are finite with zero hidden trim. The source R/d, scaling, focus, stop and tolerances are unchanged.

## 2026-12-31 — Cross-section and traced aperture

Compared [Nikon Tale 76, Fig. 1](https://imaging.nikon.com/imaging/information/story/0076/img/pic_01.jpg) with US 4,303,314, PDF p. 2, Fig. 1. The patent uses a common schematic for all three prescriptions. Nikon’s section distinguishes the 135 mm version. At 390 px image width, the S1–S8 separation is about 269 px over 75.7512 mm, or 3.55 px/mm. The edge readings allow roughly ±0.56 mm for two pixels. The rear singlet, front pair and stop-side blank were oversized. The axial spacings, glass and curvatures are unchanged.

The schematic S6 cap/edge ratio was measured at 0.75 ± 0.010 on the 300 ppi patent sheet. Nikon’s chamfer begins near 55/66 px on the reduced drawing. The modeled flat approximates that chamfer with a 5.07 mm inferred cut. The beam reaches 14.398 mm with cuts removed. The final clear radius is about 15.59 mm, exceeding the required margin of 0.05 mm. Both traces give f/2.800 at infinity and full diagonal chief-ray reach.

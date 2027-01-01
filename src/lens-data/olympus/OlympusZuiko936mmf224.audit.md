# Audit Log - Olympus Zuiko 9-36mm f/2.0-2.4

Patent: US 2003/0072086 A1, Example 1

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US20030072086A1.pdf`. Example 1 maps to FIGS. 1(a)-1(c).
- The patent publishes prescription, zoom data, and the rear prism/filter train, but no full powered-surface clear-aperture table.
- FIG. 1 shows a very large front G1, compact G2/G3 groups around the fixed stop, a moderate G4, and a flat prism/filter rear train. Stored SDs follow that hierarchy: 29.0-24.8 mm in G1, about 10.2-11.3 mm in G2, a 5.72 mm stop, 9.1-12.4 mm through G3/G4, and 13.0 mm for the prism.
- No SD values changed. Current values remain inferred from FIG. 1, zoom ray envelopes, and prism-aware rendering constraints.

## 2026-09-23 — Rear plates modeled as `rearPlates`

- Read Example 1 on PDF page 27 (printed page 7) at 250 dpi: d28 = 1.0000 air after the 24.0 mm prism, d29 = 1.5700
  filter plate nd 1.54771 νd 62.84, d30 = 1.0000 air, d31 = 0.8000 cover glass nd 1.52300 νd 55.00, L = 1.290 to the
  image plane. No plate designations are printed; no catalog glass is compatible with either nd/νd pair, so `glass` is
  omitted (Abbe dispersion). The prism stays in `surfaces`.
- The legacy 4.8248 mm fold was a re-closed image plane (printed train is 4.8297 mm air-equivalent), so surface 28 now
  stores 4.8248 − 1.5397 − 2.29 = 0.9951 mm (printed 1.000) and both plates keep their printed gaps after them.
  Paraxial check against the previous data: EFL identical; defocus changes by 0.00002 mm (0.9951 rounding) at every
  zoom station. Physical track grows by 0.830 mm.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20030072086A1.pdf`, Example 1, PDF page 27.
- The source tabulates all three infinity states. The focal lengths match (9.2 / 18.2 / 35.5 mm).
- The zoom gaps after S5, S12, the stop, S19 and S26A match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 - Design aperture at infinity

[US 2003/0072086 A1](https://patents.google.com/patent/US20030072086A1/en), Example 1, Figure 11(a–c) (PDF p. 12).

Changed the infinity apertures from f/2.0, f/2.18, f/2.4 to f/2.007, f/2.176, f/2.328. The short end still clips the corner chief ray at S6. Axial trace at full aperture in station order gives f/2.007 (STO), f/2.176 (STO), f/2.328 (STO).

## 2026-12-31 — Diaphragm specifications and section review

US 2003/0072086 A1 Example 1 Fig. 1 wide infinity. E-10 basic manual p. 33 and Olympus E-10 and E-20 technical announcements independently give f/2.0–11 wide, f/2.4–11 tele and 14/11. The exterior focus reference does not establish D5 or the splitter position.

Change the smallest selectable aperture from f/16 to f/11. The design opening, surface geometry and traced wide-open aperture are unchanged.

[olympus.co.jp](https://www.olympus.co.jp/jp/news/2000b/nr000822e10spj.html) · [olympus.co.jp](https://www.olympus.co.jp/jp/news/2001b/nr010913e20spj.html) · [upload.cyfrowe.pl, PDF p. 33](https://upload.cyfrowe.pl/cyfrowe/instrukcje/aparaty/olympus/instrukcja_olympus_e10_eng.pdf#page=33)

## 2027-01-01 — Diaphragm specifications and section review

US 2003/0072086 A1 Example 1 Fig. 1(a–c), infinity. Olympus America E-10 white paper printed p. 5. The spacing of the reduced four-element variator most closely resembles the intermediate setting in Fig. 1(b). The drawing gives no station. Large front doublet and nested positive, compact variator with deep cup, opposed Gauss units, L9 and L14 aspheres, ED near the rear and distinct splitter agree. No scaled transfer of air gaps. Text identifies seven blades.

Record 7 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[Olympus E-10 white paper, PDF p. 7](https://philip.greenspun.com/photography/equipment/olympus-e10-overview.pdf#page=7)

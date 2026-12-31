# Audit Log — CANON EF-M 11-22mm f/4-5.6 IS STM

Patent: US 2014/0098253 A1, Numerical Example 3, Figure 5

## 2026-08-25 — Screenshot, SD, movement, and glass audit

### Semi-diameters and diagram metadata

- Compared the supplied site render directly with Figure 5 at 600 dpi. Numerical Example 3 publishes a light-effective diameter for every optical surface; the data stores one-half of those values, so the table takes precedence over the figure's schematic axial scaling and group/movement annotations.
- Retained every SD. The surface-domain and image-circle audits pass, and no table transcription error was found.
- Preserved U2 as the positive parent unit and labeled its positive lateral stabilizer singlet directly as `LS`; this avoids implying that all of U2 shifts for IS. Normalized the negative focusing unit label to `U3 (- / FOCUS)`.

### Movement and glass

- Confirmed the wide-middle-tele order. U1 moves 3.58 mm imageward at middle and returns to 1.69 mm imageward at tele; U2 and U4 move 14.96 mm objectward, and U3 moves 14.51 mm objectward at tele.
- Confirmed that only U3 focuses, moving 1.449509 mm imageward at wide and 3.466319 mm imageward at tele in the constrained 0.15 m reconstruction.
- All 12 elements remain strict Sellmeier-covered through coordinate-compatible, supplier-neutral catalog proxies. No new assignment or tolerance change was needed.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20140098253A1.pdf`, Numerical Example 3, PDF page 25.
- The source tabulates all three infinity states. The focal lengths match (11 / 15.5 / 22 mm).
- The zoom gaps after S6, S17A, S19 and S22 match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Front element shoulder

US 2014/0098253 A1, Numerical Example 3, PDF p. 6. The concave face of the first element ends in a flat shoulder. The [manufacturer section](https://global.canon/ja/c-museum/wp-content/uploads/2015/05/ef429-lens-construction2.png) confirms the front element layout. In the patent drawing (section crop scaled to 560 px on its long side), the curved opening spans roughly 138 px across a 222 px blank. These are visual estimates for identifying the shoulder. The modeled blank diameter remains 32.1 mm.

Extended the flat on S2A from 10.26 to 16.05 mm to meet the front rim. The optical semi-diameter stays at 10.26 mm. The rim clearance check passed. Sampled diffraction MTF and illumination results were unchanged at full and half stop radius at the initial focus and zoom settings.

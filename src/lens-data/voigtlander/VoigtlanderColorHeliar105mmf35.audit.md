# VoigtlanderColorHeliar105mmf35 — Patent Figure SD Audit

## 2026-08-05 — Figure 2 silhouette pass

US 2,645,156 A Figure 2 was rendered at 600 dpi. The patent publishes no clear apertures, so the drawing was used only
for relative element heights after confirming that the 6×9 image-circle floor reported no undersized surfaces. The
automated crop was affected by drawing annotations; the final decision came from the high-resolution visual comparison.

| Surface | Before SD | After SD | Evidence and rationale |
|---|---:|---:|---|
| 5 | 13.2 mm | 15.3 mm | Matched the central singlet's two rims to the figure. |
| 6 | 14.8 mm | 15.5 mm | Opened the plane front of the rear doublet to the figure envelope. |
| 7 | 17.1 mm | 15.5 mm | Removed an unsupported rear-doublet flare. |
| 8 | 17.1 mm | 15.5 mm | Kept the cemented rear member at a common clear envelope. |

`npm run audit:surface -- src/lens-data/voigtlander/VoigtlanderColorHeliar105mmf35.data.ts --sd 4=15.3 5=15.3 6=15.5 7=15.5 8=15.5` passed the surface-domain, edge-thickness, rim-slope, and shared-gap checks.
`npm run audit:image-circle -- src/lens-data/voigtlander/VoigtlanderColorHeliar105mmf35.data.ts` reported no floor failures.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design` set to 3.5: US 2,645,156 A, PDF p. 4, col. 5, the sole example's table header
  "[F=1.0000 1:3.5 p0'=0.8203]"; col. 5, ll. 14–17 states "a relative aperture of 1:3.5". The stop's
  `nominalFNumber` 3.5 matches it.

## 2027-01-01 — Diaphragm specifications and section review

US 2645156 Fig. 2 infinity. Klassik Cameras credits the Color-Heliar section to Voigtländer. Croell p. 6 limits that production design to 105/3.5. The taller front pair, opposing curved seams, narrowed negative with rear bevel, iris behind it and flat stop face of the rear pair agree. No exact edge measurements. Bessa II instructions 188 09–13 B/850 explicitly cover Color-Heliar and Color-Skopar. Aperture lever p. 8 and depth disc p. 17 support f/22.

Update the stop-down limit from f/16 to f/22. The design opening, surface geometry and traced wide-open aperture are unchanged.

[klassik-cameras.de](https://klassik-cameras.de/Bessa_RF_histo_dt.html) · [klassik-cameras.de](https://klassik-cameras.de/Heliar_1950_3.jpg) · [klassik-cameras.de](https://klassik-cameras.de/Color_Heliar.jpg) · [mr-alvandi.com, PDF p. 6](https://mr-alvandi.com/downloads/large-format/voigtlander-large-format-lenses-from-1949-1972.pdf#page=6) · [Bessa II instructions, PDF p. 8](https://www.cameramanuals.org/voigtlander_pdf/voigtlander_bessa_ii-3.pdf#page=8) · [Bessa II instructions, PDF p. 17](https://www.cameramanuals.org/voigtlander_pdf/voigtlander_bessa_ii-3.pdf#page=17)

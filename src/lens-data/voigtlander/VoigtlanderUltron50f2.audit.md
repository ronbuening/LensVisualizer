# Audit Log — Voigtländer Ultron 50mm f/2

Patent: US 2,627,204

## 2026-06-23 — Full Voigtländer local-patent sweep

- Expected local patent source: `patents/` entry for US 2,627,204.
- Searched the local untracked `patents/` folder by filename patterns and full extracted PDF text references; no exact US 2,627,204 patent PDF was present.
- No glass, APD, high-index, prescription, or semidiameter changes were made. This lens remains unaudited against the requested local patent until the source PDF is added to `patents/`.

## 2026-09-09 — Patent and live-view audit

Retrieved missing US2627204.pdf from Google Patents, kept ignored. Example II table p.6, Figure3 p.2 at600dpi and field description p.5 checked. Source d2=.06395 retained over conflicting claim4=.08393; existing rounded radii, thicknesses, stop split and all glass coordinates retained. No cover/filter rows.

- Rims retained: automated crop measurements were contaminated by arrows/hatching and rejected; manual comparison did not justify replacing approximate SDs. Surface and image-circle checks pass, with explicit135-full-frame metadata replacing the former skipped floor check. No runtime trimming at0/.5/1.
- Reconstructed unit-focus near BF37.492→37.62656437420401mm makes the assumed1m label accurate; old model gave1.046183m. All lenses/stop move2.766564374mm. Source supplies infinity only; production-drive claims replaced by explicit reconstruction.
- Added source-design aperture2, scaled focalLengthDesign50 and complete publication identifier. Distinguished source55° useful field from modeled35mm46.8° crop. Isolated element focal lengths recalculated.
- Replaced four unresolved chemistry labels with qualified K-LaK11, S-TIM6, LAC13 and S-BAH28 coordinate proxies; retained compatible N-SK16/SF2. No supplier, thorium/lanthanum chemistry or APD claim follows from these matches.
- Three regressions pass. Production baseline and local infinity/near/midpoint/f16 inspected: near1.00m BF37.63, midpoint2.00m BF36.24; EFL50mm unchanged, f16 stop2.07mm. Batch31–40 full gates/commit pending.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-24 — L6 glass label

Printed pair 1.72381 / 38.0. L6 now takes the curve of SUMITA BASF8 (1.72342 / 37.97; Δnd −0.0004, Δνd −0.03), the row
the Dynaron 100mm f/4.5 uses for the same printed pair, in place of OHARA S-BAH28 (Δnd −0.0004, Δνd −0.04). The two
rows fit the coordinates equally well and differ in partial dispersion (PgF 0.5780 against 0.5837). The trace keeps
the printed nd; only the dispersion curve changes. On axis at infinity the g focus moves by +0.005 mm; the C and F
foci move by 0.001 mm or less. That is 0.01 % of the focal length, so it was not compared with the patent's figures.

## 2026-12-31 — Axial aperture and section review

[US 2,627,204](https://patents.google.com/patent/US2627204A/en), Example II, Fig. 3 on PDF p. 2. The rear cemented junction reaches about 90 pixels from the axis over a 306 px vertex span of 31.879 mm, approximately 9.4 mm with about 0.3 mm uncertainty from the stroke and registration. The inferred S8 radius rises from 9.0 to 9.5 mm to clear the f/2 axial ray at the authored precision. The adjoining face heights, air spaces and stop stay fixed. The aperture census changes from f/2.07 to f/2.00. The sampled field-edge transmitted fraction remains 17.7% at 23.73°.

## 2026-12-31 — Production section

US 2627204 Example II Fig. 3, infinity. Voigtländer p. 3 middle drawing marked Ultron 1:2, 50 mm Prominent listing p. 12, same focal length for Vitessa p. 11. Two tapering front menisci, a separate hollow singlet and a cemented pair with opposed bevels across the iris, curved rear join and a final separate positive. Layout agrees. The Vitessa article redraw supports the form but neither source measures the S8 junction.

[Voigtländer catalog, PDF p. 3](https://www.pacificrimcamera.com/rl/00960/00960.pdf#page=3) · [Voigtländer catalog, PDF p. 12](https://www.pacificrimcamera.com/rl/00960/00960.pdf#page=12) · [oldlens.com](https://www.oldlens.com/ultron%20vitessa%2050mmf2.html)

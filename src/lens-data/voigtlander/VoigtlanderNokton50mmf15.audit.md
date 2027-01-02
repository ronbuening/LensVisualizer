# VoigtlanderNokton50mmf15 — Patent Figure SD Audit

## 2026-08-05 — Figure 2 silhouette pass

US 2,646,721 Figure 2 was rendered at 600 dpi. The patent publishes no clear apertures. The draft made the two
pre-stop members nearly as tall as the very large front doublet; the drawing instead shows a pronounced reduction.
The full-frame image-circle-floor audit reported no undersized surfaces before or after the change.

| Surfaces | Before SD | After SD | Evidence and rationale |
|---|---:|---:|---|
| 4 | 15.0 mm | 11.5 mm | Restored the scale break after the front doublet. |
| 5 | 14.2 mm | 11.5 mm | Kept L3 at a common drawing-derived envelope. |
| 6 | 13.8 mm | 11.5 mm | Matched L4 to the pre-stop envelope. |
| 8 | 10.05 mm | 11.5 mm | Opened the rear doublet front rim to the drawing. |
| 9–10 | 11.515 mm | 11.5 mm | Normalized the cemented pair's envelope. |

Larger early trials failed positive edge-thickness and rim-slope checks. The final
`npm run audit:surface -- src/lens-data/voigtlander/VoigtlanderNokton50mmf15.data.ts --sd 1=17.2 2=16.15 3=16.1 4=11.5 5=11.5 6=11.5 7=10.25 8=11.5 9=11.5 10=11.5 11=11.9 12=11.9`
trial passed every local geometry check.

## 2026-12-31 — Cross-section and traced aperture

US 2,646,721 A, PDF p. 2, optical section in `patents/US2646721.pdf`. The axial fit is approximately 6.135 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates.

The pre-stop clearances from the earlier silhouette pass clipped the axial beam. The new radii follow the beam floor. Increasing the rear cemented pair to 11.6 mm would give negative edge thickness.

The centered, wide-open infinity trace changed from f/1.952 to f/1.501. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.

## 2026-12-31 — Prominent production section

Voigtländer identifies the [50 mm f/1.5 Nokton for the Prominent](https://www.pacificrimcamera.com/rl/00960/00960.pdf#page=12).
The [right-hand section](https://www.pacificrimcamera.com/rl/00960/00960.pdf#page=3) agrees with
US 2,646,721, Fig. 2 at infinity. A thin front shell is cemented to the large second lens.
The next two singlets step down toward the diaphragm, with a deep hollow facing it. A second
cemented pair and a slightly taller last positive follow. The
[seven-element specification](https://www.pacificrimcamera.com/rl/00599/00599.pdf#page=5) and
[engraved 1:1.5/50 cutaway](https://www.pacificrimcamera.com/rl/00599/00599.pdf#page=7)
identify the original version. The stepped front outline agrees in form, but neither drawing
dimensions the bevels or justifies changing the clear radii established by the axial trace.

# Patent and integration audit

## 2026-09-25 — new-lens integration

### Exact local source and semi-diameters

JP2022155067A.pdf, p. 47, Figure 1, Example 1. Rendered and inspected the exact embodiment; optical rims exclude labels, rays, arrows and mechanical edges.

S29/S30: enlarged the modeled rear-singlet rims to 14.0/14.0 mm, approaching the clean ~14.5 mm rear-singlet rim at 74.27 µm/pixel. L15 retains its original rims: copying its ~13.6 mm drawing height causes 5.06 mm shared-gap intrusion against a 3.348 mm allowance. Front/aspheric rims stay within existing clearance, conic and rim-slope limits. Leader lines and group brackets invalidate several automated envelope rows.

### Metadata and glass

Romanized the source inventors as Naoki Miyagawa and Yoshio Hosono. Normalized Fisheye casing; retained the official FE 8–14mm f/3.5 Fisheye G model identity and the separate patent f/2.9 design. All sixteen elements already resolve to compatible spectral curves.

Final trusted catalog coverage: **16/16 elements**. Catalog curves are spectral proxies, not proof of production supplier or melt. Original patent coordinates and reference lines remain authoritative.

The existing nominal f-number stations now opt into `zoomApertureModel: "from-nominal-fno"`. Without that integration field the runtime held the wide-end iris fixed despite the source-model aperture schedule. These radii remain inferred; they are not published physical iris measurements.

## 2026-09-25 — local-site follow-up

Compared the live diagram directly with Figure 1, PDF p. 47 of JP2022155067A.pdf; Tables 1–3.

Retained S29/S30 at 14 mm. L15 remains deliberately smaller than the schematic rim: enlarging its spherical surfaces to 13.6 mm would exceed the 3.72 mm gap to L16 (about 5.06 mm combined sag). No radius, spacing or clearance-policy change is justified by the drawing. The front edge is optical extent, not the patent mechanical flange.

Wide→Tele moves G1 imageward 3.72 mm and G2A/G2B/G2C objectward 9.48/6.54/7.78 mm. The patent focus arrow for G2B is objectward, but finite focus stays disabled because no spacing table exists.

All 16 glass annotations now name their coordinate-compatible catalog proxy. L8/L10/L12/L14 carry inferred APD tags; inspected L8 on site confirms the inferred badge, cemented C2 membership, qualified H-FK61 annotation and Sellmeier status.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP2022155067A.pdf`, Example 1, PDF pages 18-19.
- The source tabulates both infinity states. The focal lengths match (7.55 / 12.59 mm).
- The zoom gaps after S11, S22A, S26A and S30 match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 - Production section comparison

JP 2022-155067 A, Example 1, Fig. 1 at both zoom limits. [Manufacturer section](https://www.sony.de/electronics/e-objektive/sel814g).

Sony SEL814G shares the strongly domed entrance and descending negative group. The wide panel places L7 by the small L8–10 block. The commercial drawing isolates a thin element in the large central interval. The patent also gives 7.55–12.59 mm at about f/2.9. Retain the prototype classification pending a station-specific comparison.

## 2026-12-31 - Production reference check

JP 2022-155067, Example 1, Fig. 1 at infinity. The wide and tele panels change d11 from 14.4 to 1.2 mm. In both, L7 ends 2 mm ahead of the stop with a further 1.3 mm to L8. Even interpolation leaves the L7–L8 vertex gap fixed at 3.3 mm. Sony shows a thin element isolated roughly halfway across the wide central interval. A change of zoom station alone cannot give that placement while preserving the patent rear block. The shared 16/13 count cannot reconcile the sections. Keep the 7.55–12.59 mm prototype and its f/2.90–2.89 values separate from the marketed 8–14 mm f/3.5.

[Source 1](https://www.sony.de/electronics/e-objektive/sel814g) · [Source 2](https://www.sony.com/electronics/support/lenses-e-mount-lenses/sel814g/specifications)

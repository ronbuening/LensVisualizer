# Audit Log — Pentax DA 70mm f/2.4 Limited

Patent: US 7,542,219 B2, Embodiment 1

## 2026-06-23 — Pentax folder patent audit

### Patent evidence

- Rechecked local patent file `patents/US7542219.pdf`.
- Reviewed the first drawing sheet; it confirms the positive front group, variable-aperture diaphragm (VAD), fixed-aperture diaphragm (FAD), and rear group represented in the data file.

### Disposition

- Glass labels remain unchanged. The unresolved `682575`, `794255`, and `676440` rows remain code-backed because no exact current public catalog matches were identified.
- APD status remains `false`; the patent lists nd/vd only.
- No patent clear-aperture or semi-diameter table was found. Existing SDs remain unchanged; the VAD/FAD proportions are consistent with the patent drawing.

## 2026-07-30 — SUMITA BAK2 catalog side-effect cleanup

- Adding coefficient-backed SUMITA BAK2 made the prior `BaK2-class` prose token resolve to code `540597`.
- L5 is the distinct patent coordinate `544601` (nd = 1.54354, νd = 60.1), outside the catalog safety window for SUMITA BAK2.
- Replaced the soft class label with `Unmatched (544601 light barium crown; not SUMITA BAK2)` so the runtime keeps the authored Abbe fallback.

## 2026-12-31 — Cross-section and traced aperture

US 7,542,219 B2, PDF p. 2, optical section in `patents/US7542219.pdf`. The axial fit is approximately 5.749 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates. [Pentax catalog p. 5](https://www.ricoh-imaging.co.jp/japan/products/catalog/pdf/35_lenses.pdf#page=5)

Square the front pair and the last lens. The large concavity before the stop ends in a short flat. The catalog confirms the layout but is too small to size that flat.

Flat lands, listed by surface with inner and outer radii in mm — 6 (9.2 to 10.5 mm).

The centered, wide-open infinity trace remained at f/2.400. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.


The concave shoulder at S6 is represented by a depth cut. The figure's approximate cap-to-blank ratio is 9.2/10.5 = 0.876 ± 0.008 for one native pixel at each endpoint (about 21.8 px/mm from the axial fit). At 3.55 mm depth the cap ends at 9.202 mm. The uncut beam reaches 9.029 mm with 0.050 mm clearance required. The depth is inferred. The wide-open f-number and corner reach are unchanged to four decimal places.

## 2026-12-31 - Design aperture at infinity

[US 7,542,219 B2](https://patents.google.com/patent/US7542219B2/en), Embodiment 1, Table 1 (PDF p. 10).

Changed the infinity aperture from f/2.4 to f/2.5. Uniform scaling to 70 mm preserves the f-number. The derived iris radius is 8.227 mm. Axial trace at full aperture gives f/2.500 (STO).

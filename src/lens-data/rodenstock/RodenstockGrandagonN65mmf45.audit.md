# Audit Log - Rodenstock Grandagon-N 65mm f/4.5

Patent: DE 2444954 A1, Claim 4 / worked data set 4

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/DE_2444954_A1.pdf`. The drawing sheet shows the symmetric eight-element wide-angle section used by the Grandagon-N examples.
- The patent publishes e-line prescription data but no clear-aperture semi-diameters.
- The figure shows large outer elements, a narrowed central stop waist, and mirrored rear growth. Stored SDs follow that scaled silhouette: 18.0 mm at the outer front and rear, 8.8-9.3 mm at the stop-adjacent inner groups, and a 7.5445 mm stop.
- No SD values changed. Current values remain inferred from the patent figure, exact-ray stop geometry, and the production-style envelope noted in the data file.

## 2026-07-30 - Reference-line metadata

- Added `indexReference: "e"` to all eight elements because the stored `nd` / `vd` slots preserve patent
  `ne` / `νe` values.
- The runtime and generated reports now reject d-line catalog substitution structurally rather than relying on annotation wording.
- No source values or prescription geometry changed.

## 2026-08-11 — Phase 95 SF5 e-line recovery

- Re-rendered worked data set 4 on local patent PDF page 7 and confirmed L2 at `ne = 1.6776`, `νe = 31.97`.
- The legacy Schott SF5 curve reproduces `1.677639 / 31.971`, so L2 now uses its full catalog curve.
- Strict coverage rises by one surface. The other unresolved historical classes remain on their authored fallbacks;
  no source values or geometry changed.

## 2026-12-24 — L6 glass label

- L6 (printed nₑ 1.6113, νₑ 58.65) now names Sumita SK3: Δnₑ −0.00002, Δνₑ −0.03. It was `Unmatched` and traced from the
  Abbe number; the nearby N-SK4 does not fit in index.
- Axial colour against e: C′ moves from +0.089 to +0.098 mm and g from +0.082 to +0.087 mm near the axis; at full pupil C′
  goes from −0.168 to −0.155 mm.
- The patent's only figure is the section drawing, so there is no plot to check against. The label is a catalog
  equivalent; the production supplier is not established.

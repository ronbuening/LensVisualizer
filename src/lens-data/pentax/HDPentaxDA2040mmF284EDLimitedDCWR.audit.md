# Audit Log — HD PENTAX-DA 20-40mm f/2.8-4 ED Limited DC WR

Patent: JP 2015-11156 A, Numerical Example 1, Figure 1 and Tables 1–4

## 2026-08-14 — Patent-figure, metadata, and glass review

### Semi-diameters

No SD change was justified. The element-to-element taper agrees with Figure 1 after normalization. Treating the drawing's radial scale as an absolute dimension would require the front element to exceed its 17.097 mm surface radius, confirming that the figure is illustrative rather than dimensionally uniform.

### Labels and glass

- Romanized inventor 大石 崇彦 as Takahiko Oishi and corrected the displayed model name to Ricoh's `HD PENTAX-DA` styling.
- Matched Ricoh's construction drawing to patent positions L22 (ED) and L27 (anomalous-dispersion glass), added inferred APD tags for the diagram, and added the official special-glass count. No line indices or vendor identity were invented.
- Added the patent power signs to the G1, G2A, and G2B diagram labels.
- Eight of nine elements have coordinate-compatible Sellmeier coverage. Patent coordinate 689528 remains unresolved: the closest coefficient-backed catalog families differ too much in refractive index to assign without inventing material behavior.

### Motion

- Rechecked the three published infinity states and the constrained close-focus solve. Zoom order remains 20.60 / 30.00 / 39.00 mm; G1 follows the patent's imageward-then-objectward reversal while G2 moves monotonically objectward. Close focus moves G1 objectward by increasing D6 at every zoom station.

## 2026-08-18 — Sumita K-VC80(M) coefficient assignment

- Visually rechecked local `patents/JP2015011156A.pdf`, PDF page 9, Numerical Example 1 / Table 1. Aspherical L12 begins at surface 3 with `nd = 1.68900`, `νd = 52.8`.
- Added Sumita K-VC80(M) from the first-party 2025-11-07 all-glass AGF. Its molding-state polynomial evaluates to `1.689834 / 52.880`.
- Relabeled L12 to `K-VC80-M` as a catalog equivalent while retaining patent code `689528` and the unspecified production supplier. The base-family AGF code is not used as `code6` because it encodes a different nominal coordinate. No geometry changed.

## 2026-12-22 — S19, defer

JP 2015-11156 A, Numerical Example 1. S19 is a fixed rear flare aperture. Probe the recorded 37.02 mm image
reference. Do not derive a diameter from the image circle. A measured opening would resolve the remaining
ambiguity.

Wide-open exact traces at 37.02 mm before image give peak sampled axial / all-field radii of 6.23 / 10.73 mm.
Illustrative circular limits of 7.17 / 7.52 mm reject at most 52.8% / 47.7% of otherwise passing off-axis
cells on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

## 2026-12-22 — S19 source check

[JP 2015-11156 A](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=JP002015011156A), Fig. 1
and Tables 1–3 (printed pp. 9–10, 18). S19 is a rear reference with no tip dimension. D18 is 1.980 / 12.287 /
22.155 mm. The image reference stays at 37.02 mm across zoom. The thin marker behind the last doublet has no
legible tips separate from the glass. The fixed reference and image height do not establish an independent
opening.

## 2026-12-23 — S19 against the lateral aberration curves, no change

[JP 2015-011156 A](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=JP002015011156A), Figs. 3 and 6
(printed p. 18), draws every curve across the full axis at all eight image heights up to 14.24 mm. The plots omit vignetting, so
they give S19 no size. It stays omitted.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP2015011156A.pdf`, Numerical Example 1, PDF page 10.
- The source tabulates all three infinity states. The focal lengths match (20.6 / 30 / 39 mm).
- The zoom gap after S6 matches the print at every station.
- The gap after S18 is the sum of two printed rows.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Production section

JP2015011156 A Numerical Example 1 Figs. 1 and 4 tele and wide infinity. Ricoh 20–40 Limited shows high nested shells stepping down to isolated L13, small blue-marked pair ahead of the stop, thin glass then another pair behind. G1–2 spacing is intermediate between published endpoints. The drawing does not test the inferred 0.28 m motion.

[Ricoh lens catalog, PDF p. 7](https://www.ricoh-imaging.co.jp/english/support/pdf/pentax_acc.pdf#page=7)

# 2026-09-05 UTC audit

- Source: `patents/JPA 1982019708-000000.pdf`, PDF page 6, Fig. 1(a), wide, Example 1; rendered at 600 dpi.
- SD decision: Retained all SDs. The rear optical rims agree with the existing roughly 11-13 mm range; the inflated E7 ENV/RIM result reads the group bracket. Both wide and tele source outlines were inspected. Marketing f/4 remains distinct from patent-model f/3.5.
- Glass: 8/8 physical elements resolve to coordinate-compatible catalog curves; all patent nd/vd values retained and no production supplier inferred.
- Display: manufacturer/HEXANON AR identity retained; explicit diagram labels follow the patent component numbering. Zoom range typography uses an en dash.
- Verification: surface and image-circle audits passed before editing; final results and shared quality gates are recorded in [the batch record](../../../agent_docs/records/konica-ar-september5-audit.md).
- Visual check: inspected the patent crop and rasterized paths produced by the production SVG geometry helper. Live browser verification was unavailable (`No browser is available`).

## 2026-09-05 UTC screenshot follow-up

Rechecked the supplied site screenshot against the exact 600 dpi Fig. 1(a) crop and Fig. 1(b).
This supersedes the initial blanket retention decision above: E4 and E8 need separate optical-rim
measurements because nearby component/group brackets contaminate the automated mapping.
The full glass span gives 0.06656 mm/px. E4's curved rim spans about 435 px vertically (14.5 mm SD);
E8 spans about 260 px (8.7 mm SD), consistent with its 8.72 mm RIM reading.

| Surface / diagram element | Before (mm) | After (mm) | Basis |
|---|---:|---:|---|
| 6 / L3 front | 18.9 | 15.0 | Optical rim, rounded with clearance |
| 7 / L3 rear | 18.7 | 14.8 | Same proportional reduction as front |
| 14 / L7 front | 11.6 | 10.0 | Figure direction with ray-clearance floor |
| 15 / L7 rear | 11.7 | 10.0 | Figure direction with ray-clearance floor |

An 8.8 mm final-element trial passes surface geometry but clips the off-axis fan away from wide.
The 10 mm rim passes signed 0.6-field fans at five zoom positions and three focus positions,
including a comparison using the original larger-SD field angles to avoid a shrinking-field false pass.
No stop, radius, axial spacing, glass coordinate, or interpolation order changed.
Production SVG paths were rasterized and compared with the source; the narrowed L3 now has a finite
rim and L7 has the smaller rear-element silhouette visible in the patent. No live browser was available.

Camera-anchored movement confirms front extension for close focus (5.491/5.410/5.394 mm at wide/mid/tele),
with the rear group stationary. At infinity, wide-to-tele travel is +13.210962 mm for FRONT and
−19.869038 mm for REAR; sampled paths have no reversal. Patent metadata now follows the spaced `JP`
contract so the header link and Japan catalog classification work. Glass remains 8/8 coefficient-backed.
Final checks are recorded in the shared batch record.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JPA 1982019708-000000.pdf`, Example 1, PDF page 5.
- The source tabulates all three infinity states. The heading prints only the end focal lengths, 68.092 and 36.003 mm.
  The middle spacing, 14.397 mm, is printed with the two ends, so that state is tabulated; it traces to 50.05 mm,
  which the file labels 50 mm.
- The zoom gap after S7 matches the print at every station.
- The gap after S15 is the file's calculated image distance, not a transcribed row.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Production geometry follow-up

JP S57-19708 A Example 1, Fig. 1(a–b) p. 6 at infinity. The archived constant f/4 version shows the short intercell gap of the telephoto view (b), deep taper of the second element, narrow third and converging rear assembly. The patent f/3.5 remains distinct from the marked f/4.

[Production reference](https://www.buhla.de/Foto/Konica/Objektive/e35-70_4.html)

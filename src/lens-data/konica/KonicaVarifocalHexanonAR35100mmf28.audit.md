# Audit Log — Konica Varifocal Hexanon AR 35–100mm f/2.8

Patent: US 3,584,935, Example 1; exact local `patents/US3584935.pdf`.

## 2026-10-01 — Patent rims, glass, and display identity

### Phase 1 — Glass

All 15 elements already resolve to compatible catalog curves. Retained source nd/vd and supplier-unproven
coordinate classes; no new glass is required. Selected proxies: J-SF6 (L1/4/7/10), J-LAK01 (L2/9), J-SK16
(L3/6/8), H-ZBaF52 (L5), K-LaK14 (L11), SF1 (L12), H-ZLaF52A (L13), K-LaSKn1 (L14), E-FD4 (L15).
These curves describe spectral proxies, not the production supplier. No source line indices or partial dispersions exist.

### Phase 2 — Retained information

| Surfaces | Before sd (mm) | After sd (mm) | Evidence |
|---|---|---|---|
| 6/7/8 | 24.3/24.3/16.8 | 24.3/24.3/23.5 | Fig. 1 on PDF page 2 has a nearly common doublet rim; 23.5 mm at the rear fits the spherical-slope and following-gap bounds. |

Fig. 1 was inspected at 600 dpi. Its long d5 and short d12 show the tele arrangement; automated mapping against the
wide default misidentifies the moving components and is rejected. The drawn optical rims, excluding leader lines and
motion arrows, support removing the large step. A 22 mm common rim clipped the wide-field chief ray; the retained front radii preserve its clearance. Larger common rims fail the physical geometry guard. The wide-state format-corner chief-ray audit reaches 93% of the half-diagonal, limited by surface 9; the middle
and tele states reach the corner. This residual limit is not a full-format coverage claim. Other estimates
remain within the available drawing accuracy. Radii, thicknesses, indices, stop, and zoom tables remain source-based.

### Phase 3 — Metadata

The display name now explicitly says patent model; the production association remains qualified. No finite-focus law
is inferred from the static source. Existing Konica maker and Konishiroku assignee remain distinct.

### Phase 4 — Analysis sync

Recorded the rim decision, removed obsolete exact geometric margins, and documented existing full catalog coverage.

## 2026-10-01 — Second local-site review

Compared the live wide and tele SVGs with local PDF Fig. 1. Retained the physical prescriptions and
surface 8 correction. The smaller L6 rims at surfaces 9/10 clipped the wide chief ray before the
published 31-degree half-field. Enlarged both from 16.8 to 17.2 mm, toward the drawing proportions
within the following-gap geometry: 17.3 mm fails the 90% intrusion check, and a drawing-scale 19.5 mm
candidate exceeds even the physical 6.8 mm gap. These are still inferred active apertures.
Wide format-corner reach improves from 93% to 95% (30.7 degrees / 20.58 mm of 21.65 mm);
middle/tele remain 100%. The residual wide limit remains explicit, not a full-format clearance claim.

Live zoom runs from 35.992 to 100 mm in the correct direction: C2 shifts +40 mm imageward, C3
−4.219 mm objectward, and C1/C4/stop stay fixed. The 50.991 mm station lies in order between them.
Focus remains visibly disabled because only infinity stations are published. All 15 glass elements
remain catalog-covered. High/mid-index colors, dispersion tags, element numbering, doublets and C1–C4
annotations were checked; no aspheric or APD evidence was invented. Polynomial catalog curves now
receive an accurate inspector label. The assignee remains the canonical Konishiroku Photo Industry
Co., Ltd.; merging it into the later Konica or Konica Minolta entities would lose historical identity.
No additional changelog entry was made.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design: 2.8` from US 3,584,935 col. 6, l. 37 (PDF p. 9), the table heading
  "[f=35.99~100.00 mm. F1:2.8]". It is a constant-aperture zoom, and the scalar `aperture.nominalFNumber` 2.8 matches
  it. No optical value changed.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US3584935.pdf`, Sole example, PDF pages 9-10.
- The source tabulates all three infinity states. The focal lengths match (35.992 / 50.991 / 100 mm).
- The zoom gaps after S5 and S12 match the print at every station.
- The gap after S17 is the printed d17 (4.194 / 6.462 / 8.413 mm) less a constant 3.694 mm.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Production geometry follow-up

US 3,584,935 sole example, Fig. 1 at 100 mm infinity. Sheet 703-157 shows the large d5 and nearly closed d12, tall paired front and separate meniscus, stepped transition from C2 to smaller C3 and curved final positive in the relay. The drawing cannot establish parfocality.

[Production reference](https://www.pacificrimcamera.com/rl/01702/01702.pdf#page=3)

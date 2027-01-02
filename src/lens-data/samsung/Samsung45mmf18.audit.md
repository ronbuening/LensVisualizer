# Audit Log — Samsung 45mm f/1.8

Patent: US 2013/0314588 A1, Example 1 / Figure 1 / Tables 1 and 5

## 2026-08-04 — Patent-figure SD, display-name, and glass audit

### Patent-figure semi-diameters

- Local working source: `patents/US20130314588A1.pdf` (untracked), PDF page 2 / Figure 1.
- The prescription is retained without dimensional scaling.
- Figure 1 is schematic and has no aperture dimensions. A stable calibrated crop produced mutually consistent
  envelope and rim measurements for all seven elements.

| Element | Approx. figure rim | Authored maximum SD | Difference | Disposition |
|---|---:|---:|---:|---|
| L1 | 12.93 mm | 15.20 mm | +17.6% | Retained |
| L2 | 11.60 mm | 14.00 mm | +20.7% | Retained |
| L3 | 11.60 mm | 13.00 mm | +12.1% | Retained |
| L4 | 10.55 mm | 10.70 mm | +1.4% | Retained |
| L5 | 10.65 mm | 11.20 mm | +5.2% | Retained |
| L6 | 10.36 mm | 11.10 mm | +7.1% | Retained |
| L7 | 10.26 mm | 9.45 mm | -7.9% | Retained |

Every difference is below the repository's 25% schematic-figure change threshold. No SD was changed, avoiding
unsupported churn in values that already pass image-circle and geometric validation.

### Glass classification

The patent supplies only nd/vd coordinates. Compatible catalog curves are recorded as optical equivalents; none
identifies Samsung's production supplier.

| Element | Before | After | Disposition |
|---|---|---|---|
| L1 | Explicitly unmatched | Unchanged | No unique public coefficient-backed match |
| L2 | `714532 — lanthanum crown class` | `MP-LAC8-30 catalog equivalent; production supplier unspecified` | Added discontinued HOYA formula-3 row (`1.71330 / 53.95`) |
| L3 | `798451 — lanthanum dense-crown/flint class` | `Q-LASFPH3S catalog equivalent; production supplier unspecified` | Existing compatible Hikari curve |
| L4 | `618634 — phosphate crown class` | `S-PHM52 catalog equivalent; production supplier unspecified` | Existing compatible OHARA curve |
| L5, L6 | `835427 — lanthanum dense-flint class` | `S-LAH55 catalog equivalent; production supplier unspecified` | Existing compatible OHARA curve |
| L7 | Explicitly unmatched | Unchanged | No unique public coefficient-backed match |

The new MP-LAC8-30 curve raises this lens from 3/7 to 5/7 Sellmeier-covered elements together with the corrected L3
classification. `apd: false` remains appropriate because the patent provides no measured partial-dispersion data.

### Display name and analysis sync

- Changed `SAMSUNG NX 45mm f/1.8` to `SAMSUNG 45mm f/1.8`. Samsung's EX-S45ANB support page calls the product
  “45mm F1.8”; NX remains correctly represented by `lensMounts: ["samsung-nx"]`.
- Updated the companion analysis to use the catalog-equivalent glass labels and to keep supplier/APO claims bounded.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read the Example 1 lens data on PDF page 12 at 200 dpi: surface 14 d = 21.48; surfaces 15–16 are filter 400,
  2.80 mm, nd 1.51679, νd 64.2; 16 → IMG is 0.12 mm. 21.48 + 2.80/1.51679 + 0.12 = 23.446003732 reproduces the
  legacy folded surface-14 gap exactly.
- Surface 14 now stores the patent's 21.48 mm, with an unlabeled `rearPlates` entry (N-BK7 class; the patent prints
  no designation beyond reference numeral 400) and gapAfter 0.12 mm. Paraxial check against the previous data: EFL
  identical and defocus unchanged (worst difference 9e-16 mm) at both focus keyframes. Physical track grows by
  0.953996 mm to the patent's 68.43 mm.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.45 → 0.49 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 8.8 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: printed row (D0 = 407.1 mm) focuses at 0.490 m object to image; 0.45 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.45 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2027-01-01 — Diaphragm specifications and section review

US 20130314588A1 Embodiment 1 Fig. 1 infinity. Samsung Korea’s EX-S45ANB specification, items 7–9, gives f/22, nine blades and 0.45 m. This identifies the 2D lens separately from the 2D/3D version.

Record 9 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[Samsung Korea](https://www.samsung.com/sec/support/model/EX-S45ANB/KR/) · [news.samsung.com](https://news.samsung.com/global/samsung-nx-lens-12-24mm-and-45mm-for-quality-imagery)

# Audit Log — Samsung 30mm f/2

Patent: US 2010/0149663 A1, First Embodiment / Figure 1 / Table 1

## 2026-08-04 — Patent-figure SD, display-name, and glass audit

### Patent-figure semi-diameters

- Local working source: `patents/US20100149663A1.pdf` (untracked), PDF page 2 / Figure 1.
- The prescription is retained without dimensional scaling.
- Figure 1 is schematic and has no aperture dimensions. Strongly overlapping rims made the automated detector
  unreliable for L3 and L5, so the final comparison uses hand-read full-element rims after vertex calibration.

| Element | Approx. figure rim | Authored maximum SD | Difference | Disposition |
|---|---:|---:|---:|---|
| L1 | 8.61 mm | 9.40 mm | +9.2% | Retained |
| L2 | 6.96 mm | 7.85 mm | +12.8% | Retained |
| L3 | 6.96 mm | 6.70 mm | -3.7% | Retained |
| L4 | 8.21 mm | 9.00 mm | +9.6% | Retained |
| L5 | 10.81 mm | 10.20 mm | -5.6% | Retained |

Every difference is below the repository's 25% schematic-figure change threshold. No SD was changed, avoiding
unsupported churn in values that already pass image-circle and geometric validation.

### Glass classification

The patent supplies only nd/vd coordinates. Compatible catalog curves are recorded as optical equivalents; none
identifies Samsung's production supplier.

| Element | Before | After | Disposition |
|---|---|---|---|
| L1 | `697555 lanthanum-crown class` | `J-LAK14 catalog equivalent; production supplier unspecified` | Existing exact Hikari coordinate |
| L2 | Explicitly unmatched | Unchanged | No unique public coefficient-backed match |
| L3 | `785257 dense-flint class` | `H-ZF13 catalog equivalent; production supplier unspecified` | Existing compatible CDGM curve |
| L4 | `804465 high-index lanthanum class` | `N-LASF44 catalog equivalent; production supplier unspecified` | Existing compatible Schott curve |
| L5 | `883408 high-index lanthanum-flint class` | `S-LAH58 catalog equivalent; production supplier unspecified` | Existing compatible OHARA curve |

### Display name and analysis sync

- Retained `SAMSUNG 30mm f/2`: Samsung's EX-S30NB support page calls the product “30mm F2.0,” and NX is already
  represented by `lensMounts: ["samsung-nx"]`.
- Updated the companion analysis to use the catalog-equivalent glass labels and to keep supplier/APO claims bounded.

## 2026-12-31 — Cross-section and traced aperture

US 2010/0149663 A1, PDF p. 2, Fig. 1 in `patents/US20100149663A1.pdf`. The axial fit is approximately 6.227 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates.

Both concavities facing the stop terminate on flat lands. Surface 4A retains its complete asphere prescription.

Flat lands, listed by surface with inner and outer radii in mm — 4A (6 to 7 mm), 6 (5.6 to 6.7 mm).

The centered, wide-open infinity trace remained at f/2.070. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.


The concave shoulder at S4A is represented by a depth cut. The figure's approximate cap-to-blank ratio is 6/7 = 0.857 ± 0.011 for one native pixel at each endpoint (about 23.6 px/mm from the axial fit). At 2.34 mm depth the cap ends at 5.998 mm. The uncut beam reaches 5.884 mm with 0.050 mm clearance required. The depth is inferred. The wide-open f-number and corner reach are unchanged to four decimal places.

## 2026-12-31 — Production section

US 2010/0149663 A1, Embodiment 1, Fig. 1 at infinity. Samsung’s NX100 brochure p. 4 shows the S30NB section from top to bottom. The first positive overhangs the blue meniscus. The iris precedes a pinched negative, closely nested positive and taller last positive. Samsung specifies five elements in five groups. The close third and fourth elements are air-spaced. The small drawing cannot establish the inner lands. This corrects the earlier description of a cemented pair.

[Samsung NX100 brochure, PDF p. 4](https://allphotolenses.com/public/files/pdfs/53fb5541d5800d45c579aceb26f5c862.pdf#page=4)

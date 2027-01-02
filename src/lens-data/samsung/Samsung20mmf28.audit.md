# Audit Log — Samsung 20mm f/2.8

Patent: US 2012/0056976 A1, Example 1 / Figure 1 / Tables 1–3

## 2026-08-04 — Patent-figure SD, display-name, and glass audit

### Patent-figure semi-diameters

- Local working source: `patents/US20120056976A1.pdf` (untracked), PDF page 2 / Figure 1.
- The prescription is retained without dimensional scaling.
- Figure 1 is schematic and has no aperture dimensions. Hand-read element rims were compared after calibrating the
  figure from surface vertices; the automated rim detector was also run, but drawing labels and brackets contaminated
  several candidates.

| Element | Approx. figure rim | Authored maximum SD | Difference | Disposition |
|---|---:|---:|---:|---|
| L1 | 8.00 mm | 7.80 mm | -2.5% | Retained |
| L2 | 6.55 mm | 6.00 mm | -8.4% | Retained |
| L3 | 6.55 mm | 5.90 mm | -9.9% | Retained |
| L4 | 6.12 mm | 7.10 mm | +16.0% | Retained |
| L5 | 6.67 mm | 7.80 mm | +16.9% | Retained |
| L6 | 7.65 mm | 8.40 mm | +9.8% | Retained |

Every difference is below the repository's 25% schematic-figure change threshold. No SD was changed, avoiding
unsupported churn in values that already pass image-circle and geometric validation.

### Glass classification

The patent supplies only nd/vd coordinates. Compatible catalog curves are recorded as optical equivalents; none
identifies Samsung's production supplier.

| Element | Before | After | Disposition |
|---|---|---|---|
| L1 | `743492-class ... vendor unresolved` | `NBF1 catalog equivalent; production supplier unspecified` | Existing compatible HOYA curve |
| L2 | `518590-class ... vendor unresolved` | `E-C3 catalog equivalent; production supplier unspecified` | Existing compatible HOYA curve |
| L3 | `883408-class ... vendor unresolved` | `S-LAH58 catalog equivalent; production supplier unspecified` | Existing compatible OHARA curve |
| L4 | `804465-class ... vendor unresolved` | `N-LASF44 catalog equivalent; production supplier unspecified` | Existing compatible Schott curve |
| L5 | `699301-class ... vendor unresolved` | `E-FD15 catalog equivalent; production supplier unspecified` | Existing compatible HOYA curve |
| L6 | Explicitly unmatched | Unchanged | No unique public coefficient-backed match |

### Display name and analysis sync

- Changed `SAMSUNG NX 20mm f/2.8` to `SAMSUNG 20mm f/2.8`. Samsung's EX-W20NB support page calls the product
  “20mm F2.8”; NX remains correctly represented by `lensMounts: ["samsung-nx"]`.
- Updated the companion analysis to use the catalog-equivalent glass labels and to keep supplier/APO claims bounded.

## 2026-08-18 - L6 coefficient backfill

- Visually rechecked Example 1 / Table 1 on rendered page 17 of `patents/US20120056976A1.pdf`; L6 is confirmed at
  `1.68997 / 53.0`.
- The later-added K-VC80-M catalog curve is the unique compatible coefficient-backed entry for this coordinate, so
  L6 is now recorded as an optical equivalent with Samsung's production supplier unspecified.
- This supersedes the 2026-08-04 unresolved disposition. No patent constant, asphere, or geometry value changed.

## 2026-12-31 - Production reference check

US 2012/0056976, Embodiment 1, Fig. 1 at infinity. The first rear curve ends in a short land. A trial carrying S2 from its 5.85 mm clear cap to the 7.8 mm front rim violates the S2–3 air-gap check. At 6 mm shared height it consumes 3.446 mm of the 3.820 mm space against the 3.438 mm allowance. Keep both openings and the clearance rule. The handling sheet shows barrel and mounting views only. An independent optical section is still needed.

[Source](https://www.bhphotovideo.com/lit_files/93339.pdf#page=2)

# Audit Log - PENTAX SUPER-TAKUMAR 135mm f/2.5

Patent: US 3,459,469, Example 1

## 2026-08-08 - Screenshot-driven diagram follow-up

- Compared the supplied site screenshot against a 250 dpi render of Figure 1. The earlier L4/L5 enlargement remains
  supported: all five normalized element-height ratios remain between `0.98` and `1.01`, so no further SD change was
  made.
- Added patent identifiers `L1-L5` as diagram labels instead of exposing internal numeric element IDs.
- Rechecked the visible glass tags, `D1` label, stop, pupils, image-plane marker, period display name, and headline
  specifications. All five elements now have trusted coefficient-backed dispersion, including the recovered Sumita SK1
  curve used for L3.
- Local viewer QA confirmed all five element labels and the retained silhouette without diagram errors.

## 2026-08-08 - Glass-source follow-up

- Rechecked every unresolved coordinate in the six-lens Pentax batch against the available current and discontinued
  OHARA, HOYA, HIKARI, SCHOTT, CDGM, and SUMITA records. The remaining rows expose only non-exact or non-unique nearby
  glasses, so their explicit unmatched classifications remain unchanged.
- Recovered the legacy SUMITA SK1 six-term Schott-form polynomial from AbbeTrex. Its evaluated
  `nC/nd/nF/ng = 1.606981/1.610249/1.617781/1.623700` reproduces the archival manufacturer table's
  `1.60698/1.61025/1.61778/1.62370` line-index row.
- Added SK1 to the coefficient catalog and classified L3 as a SUMITA catalog equivalent while leaving the production
  supplier unspecified. The lens is now 5/5 strict and trusted dispersion-covered.

## 2026-08-08 - Integration, semi-diameter, identity, and glass audit

- Reviewed Figure 1 on PDF page 1 of the ignored local patent source.
- Enlarged L4 surfaces 6/7 from `13.5/12.3` to `19.0/17.3` mm and L5 surfaces 8/9 from `11.5` to `15.8` mm.
  Before correction their figure/data ratios were 37-41% above the lens median because the modeled SDs were too small;
  afterward every element's normalized shape ratio lies between `0.98` and `1.01`.
- Confirmed the period `PENTAX SUPER-TAKUMAR 135mm f/2.5` display name.
- Confirmed coefficient-backed catalog dispersion for four of five elements. L3 exactly matches an archival Sumita
  SK1 index/Abbe row, but no source-verified dispersion coefficients are available in the retained official catalogs;
  it therefore remains a vendor-unspecified SK1 class on the Abbe fallback rather than receiving invented provenance.

## 2026-12-31 — Cross-section refinement

The five-element [Asahi Pentax SL booklet, printed p. 24](https://cameramanuals.org/pentax_pdf/pentax_sl.pdf#page=27) shows the low negative element before the stop and the slightly larger final positive. US 3,459,469 Fig. 1 spans approximately 674 native pixels over 76.23 mm, or 8.84 px/mm. The isolated negative measures about 110 px at the front and 96 px at the rear bevel. Model it at 12.5 and 10.9 mm, with the last blank at 13.8 mm. The short diagonal chamfers are approximated with unequal radii. There is no square shoulder to cut. The outer front heights retain clearance for the 27 mm entrance beam.

The axial aperture check passes. The 9° field limit reaches 99.5% of the corner height at infinity. The full corner would require approximately 9.04°. Optical curvature, glass, spacing and iris remain unchanged.

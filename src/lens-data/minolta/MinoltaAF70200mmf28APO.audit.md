# Audit Log - Minolta AF 70-200mm f/2.8 APO G (D) SSM

Patent: JP 2004-109559 A, Example 1

## 2026-05-19 - Missing-Sellmeier queue audit

### Patent evidence

- Local patent file checked: `patents/JP2004109559A.pdf`.
- The table text is not searchable, so the gitignored PDF was rendered locally and Example 1 table rows were checked visually.
- Example 1 rows confirmed:
  - L5: nd = 1.69680, vd = 56.47.
  - L6 and L10: nd = 1.75450, vd = 51.57.
  - L8: nd = 1.67000, vd = 57.07.
  - L14: nd = 1.78100, vd = 44.55.

### Catalog-search disposition

- Used newly added CDGM `H-LAK12` as the coefficient-backed equivalent for L5's `697565` family.
- No defensible coefficient-backed public matches were found for `755516`, `670571`, or `781446`.

### Changes made

| Element(s) | Before | After | Disposition |
|---|---|---|---|
| L5 | `Unmatched ... 697/565 code ...` | `H-LAK12 (CDGM equivalent; patent 697565)` | Coefficient-backed equivalent. |
| L6, L10 | `Unmatched (high-index crown, 755/516 code)` | `755516 - high-index crown ...` | Unresolved; explicit code retained. |
| L8 | `Unmatched (moderate-index crown, 670/571 code)` | `670571 - moderate-index crown ...` | Unresolved; explicit code retained. |
| L14 | `Unmatched (high-index mid-dispersion, 781/446 code)` | `781446 - high-index mid-dispersion glass ...` | Unresolved; explicit code retained. |

### Analysis sync

- Updated the affected element descriptions and the glass-identification table.

## 2026-06-24 - Folder-wide patent audit

### Patent evidence

- Rechecked local `patents/JP2004109559A.pdf`.
- Because the numeric tables do not extract cleanly with `pdftotext`, pages 15-17 were rendered locally for visual checking of Example 1.
- The rendered tables confirm the four `1.49310 / 83.58` low-dispersion rows at N2, N3, N12, and N15, plus the previously audited `697565`, `755516`, `670571`, and `781446` rows.

### Glass and APD disposition

- Changed the four `1.49310 / 83.58` rows from generic proprietary unmatched labels to explicit `493836` Minolta AD/ED fluorophosphate-type code labels.
- APD remains `inferred` from production documentation. The patent confirms the high-Abbe material rows but does not publish partial-dispersion ratios or line-index data.

### Semi-diameter disposition

- The patent gives no per-surface clear apertures.
- Existing SDs remain inferred visualization apertures constrained by the zoom envelope and f/2.8 telephoto proportions. No SD edits were made.

## 2026-07-29 - High-frequency code-family review

- Rechecked Example 1 L8 at `nd = 1.67000`, `vd = 57.07`. Official OHARA all-products data publish
  discontinued S-LAL52 at `nd = 1.669999`, `vd = 57.327972`, with vendor coefficients and code `670573`.
- Relabeled L8 from unresolved `670571` prose to
  `S-LAL52 (OHARA catalog-equivalent to 670571; patent vendor unspecified)`. The model is a
  coordinate-supported catalog equivalent, not a production-supplier claim.
- Rechecked the four L2/L3/L12/L15 `493836` rows. The patent confirms `nd = 1.49310`, `vd = 83.58`,
  but publishes no line indices or partial-dispersion ratio for these rows. Official OHARA, HOYA, Hikari,
  and Sumita coefficient catalogs contain no exact `493836` row, so their explicit Minolta AD/ED labels
  remain unresolved rather than being forced to FCD1 or S-FPL51.
- Synchronized the L8 analysis text and table. No prescription geometry, APD status, or semi-diameter changed.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP2004109559A.pdf`, Example 1, PDF pages 15-16.
- The source tabulates all three infinity states. The focal lengths match (71.8 / 105 / 195 mm).
- The zoom gaps after S9, S18 and S23 match the print at every station.
- The gap after S35 is the file's calculated image distance, not a transcribed row.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Production evidence

JP 2004-109559 A Example 1 Fig. 1, wide infinity. The factory Dynax System table specifies 19/16 for the 70–200 SSM. The model deliberately has 19 elements in 15 air-spaced clusters. No basis for splitting one of the interfaces or adjusting the small L11–L15 rims to force the count. Retain the patent and flag production group discrepancy.

[Konica Minolta Dynax System, PDF p. 13](https://kurtmunger.com/sitebuildercontent/sitebuilderfiles/dynaxsystem.pdf#page=13) · [mhohner.de](https://www.mhohner.de/sony-minolta/onelens/af70-200f28gssm)

## 2026-12-31 — Production variant evidence

JP 2004-109559 A Example 1 Fig. 1 wide infinity. Minolta 2682-118 is listed with 19/16, nine blades and 1.2 m. The later Sony SAL70200G table also says 16 groups and 19 elements, 77 mm filter and 1.2 m. Neither table indicates which cement boundary would differ in the modeled 19/15.

[mhohner.de](https://www.mhohner.de/sony-minolta/lenses.php?mount=1) · [consolemods.org, PDF p. 15](https://consolemods.org/wiki/images/8/88/2012_di_accessory_guide.pdf#page=15)

## 2027-01-01 — Diaphragm specifications and section review

JP 2004-109559 A Example 1 Fig. 1 wide infinity. Minolta printed p. 17 gives four AD elements and nine circular diaphragm blades. Specifications confirm 19/16, f/32 and 1.2 m. The modeled group count is 15. The guide has no cement boundaries or evidence to split the patent prescription.

Record 9 diaphragm blades. Production controls do not establish the exact production prescription. The design opening, surface geometry and traced wide-open aperture are unchanged.

[Minolta lens catalog, PDF p. 10](https://allphotolenses.com/public/files/pdfs/271b36bce0b5b57b39eb8636ffc300b2.pdf#page=10) · [Minolta lens catalog, PDF p. 13](https://allphotolenses.com/public/files/pdfs/271b36bce0b5b57b39eb8636ffc300b2.pdf#page=13)

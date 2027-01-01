# Audit Log - Nikon Ultra-Micro-NIKKOR 29.5mm f/1.2

Patent: GB 1,050,055, Example 1

## 2026-07-29 - Catalog-mismatch review

- Confirmed that the prescription stores the patent's e-line index for L4: `ne=1.69402`, `vd=31.2`.
- The SF8-class identification remains materially sound: coefficient-backed SCHOTT N-SF8 evaluates to
  approximately `ne=1.69413`, while its catalog d-line index is `nd=1.68894`.
- Added an explicit `Unmatched` marker so the resolver does not compare the stored e-line value against the catalog
  d-line value or apply a d-line Sellmeier row to this e-line-authored prescription.
- No prescription, semi-diameter, or optical-layout values changed.

## 2026-07-29 - Remaining e-line mismatch disposition

- Rechecked Example 1 in local `patents/GB_1050055_A.pdf`. Stored R, d, ne, and νd remained unchanged.
- S3 `F5 class` -> explicit unmatched F5-class e-line flint at 1.60752 / 38.10.
- S7 `LAK9 / S-LAL9 class` -> explicit unmatched LAK9-class e-line lanthanum crown at 1.69451 / 54.80.
- F5 and S-LAL9 remain d-line family comparisons only. Synchronized the companion analysis.

## 2026-07-30 - F8 e-line safeguard

- Rechecked L7 alongside the newly catalog-resolved d-line F8-class rows elsewhere in the corpus.
- Retained L7 on the Abbe path and added an explicit `Unmatched` marker because its stored `ne=1.59865` is an e-line
  prescription value; applying HOYA E-F8's d-line polynomial would mix reference wavelengths.
- Synchronized the analysis. No prescription geometry or authored optical constants changed.

## 2026-07-30 - Reference-line metadata

- Added `indexReference: "e"` to all nine elements because the stored `nd` values preserve patent `ne`.
  The `vd` values preserve the patent's `νd` column.
- The runtime and generated reports now reject d-line catalog substitution structurally rather than relying on annotation wording.
- No source values or prescription geometry changed.

## 2026-12-02 - Fixed finite conjugate and r8 transcription

- Corrected the transcription of r8. Example 1 on p. 3 prints −4676.381, which scales to −1379.532 mm at ×0.295.
  The previous value was −1379.032 mm.
- Recorded a single fixed focus state with the long conjugate on the object side for 1/25× reduction. Page 3 prints
  d0 = 2006.767 and p. 2 defines it from the object to L1, giving 591.996 mm to the first surface at ×0.295.
- Replaced the variable BF gap with the static 3.578 mm final spacing from paraxial e-line tracing at the printed d0.
  The patent leaves the image distance unspecified. The 0.81 m object-to-image setting is the rounded sum of the
  object distance, 214.327 mm lens track and final spacing.
- Synchronized the analysis and confirmed the patent's `νd` column heading on pp. 2–3.

## 2026-12-31 - Cross-section evidence

GB 1050055A Example 1 Fig. 1 at 1/25 reduction. Upper dimensioned section for 29.5/1.2 shows the slim meniscus and thick positive far ahead of the compact triplet, short positive, doublet and beveled exit glass. Marked 592.2 mm object and 214.42 mm track closely support modeled 591.996 and 214.327 mm. Retain calculated 3.578 mm e-line image gap and inferred stop.

[marcocavina.com p. 21](<https://www.marcocavina.com/articoli_fotografici/articolo_nikon_ultra_micro-nikkor.pdf#page=21>)

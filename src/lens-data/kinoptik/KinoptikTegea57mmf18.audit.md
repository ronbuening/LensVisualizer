# Audit Log — KINOPTIK TEGEA 5.7mm f/1.8

## 2026-09-19 — Patent figure, glass, and integration audit

Source: `patents/US3037426.pdf`, PDF page 1; US 3,037,426 Example 1 — strong Tegea correlation; not manufacturer-confirmed.

### Semi-diameters

600 dpi screening: crop `0.27,0.35,0.63,0.64` --rot90 --axis=0.495. Optical rims were inspected visually; labels, ray bundles, group brackets, and mechanical flanges were excluded.

Retained all SDs. The front flat rim measures about 40 mm and the curved aperture about 26 mm. The 29.5 mm second-element rim is within measurement tolerance of 28 mm. Rear labels and stop ink contaminate automated measurements; direct 600 dpi inspection shows approximately 5–6 mm optical rims, not the 11–18 mm ink envelopes. No strong evidence supports enlarging these thin rear elements.

### Glass

Patent nd/vd values are unchanged. Catalog names denote supplier-neutral spectral proxies.

| Element | nd / vd | Disposition |
|---|---|---|
| L1 | 1.69153 / 54 | N-LAK9-class (coordinate-compatible spectral proxy; supplier unproven) |
| L2 | 1.68129 / 32 | Unmatched (681320-class; no compatible catalog curve) |
| L3 | 1.62025 / 60 | N-SK16-class (coordinate-compatible spectral proxy; supplier unproven) |
| L4 | 1.7315 / 28 | Unmatched (732280-class; no compatible catalog curve) |
| L5 | 1.62025 / 60 | N-SK16-class (coordinate-compatible spectral proxy; supplier unproven) |
| L6 | 1.62025 / 60 | N-SK16-class (coordinate-compatible spectral proxy; supplier unproven) |

### Metadata and validation

Canonicalized the shared Kinoptik assignee spelling and registered the Kinoptik maker prefix. Production correlations remain qualified; patent designs are not asserted to be manufacturer-confirmed production prescriptions. Surface audits pass. The image-circle audit skips this lens because its historical format has no authored canonical format; this is a validation limitation, not a passed image-circle result.

### Local-site follow-up

The localhost silhouette was compared directly with Fig. 1, including the four small rear optical rims. No additional SD change is justified. The manufacturer brochure (page 4) specifies standard 16 mm coverage and fixed focus. Added the 10.26 × 7.49 mm camera format (12.70 mm minimum diagonal), and replaced the secondary 19-inch close-focus claim with the manufacturer fixed-focus description. This diagonal is a format requirement, not a measured maximum image circle. Focus stays disabled at infinity; no zoom travel exists.

Assignee review: all three Kinoptiks use the same canonical Les Appareils de Precision Kinoptik; all three Nikons use Nikon Corporation. The corpus contains no additional spelling duplicate to consolidate. The older Nippon Kogaku K.K. is a historical legal name linked to Nikon, not a spelling alias.

## 2026-12-31 — Axial aperture and section review

[US 3,037,426](https://patents.google.com/patent/US3037426A/en), Fig. 1 on the first PDF page, shows a square blank with a flat shoulder above and below the paraboloid. The section spans about 220 pixels across the 80 mm modeled blank and about 145 pixels across the opening in a 440 px overlay. Stroke and registration uncertainty is several pixels. S2A keeps its 26 mm clear radius and the flat reaches the existing 40 mm S1 rim. The sampled illumination and diffraction MTF at full and half stop radius are unchanged. The f/1.95 trace warning remains. No glass rim limits that axial ray.

## 2026-12-31 — Iris crossing at infinity

The earlier f/1.95 result was a sampling error in the aperture audit. With the 40 mm front radius the coarse
scan jumped from launch height 1.25 to 2.5 mm, where the ray could no longer reach the stop. Refining that
interval gives an axial ray at 1.490119 mm that reaches the 4.872463 mm stop rim. S8 carries it at 4.7321 mm
inside its 5.15 mm opening. Every other glass rim clears too. The audit now reports f/1.800 against the
calibrated stop of [US 3,037,426](https://patents.google.com/patent/US3037426A/en), Table 1 and Fig. 1.
The front shoulder, prescription and trace engine are unchanged. The historical iris diameter remains unknown.

# Audit Log — LEICA SUMMICRON 35mm f/2 I

Patent: US 3,006,249; US 3,006,249 Example II — scaled ×0.35; production correlation not manufacturer-confirmed

## 2026-09-16 — Patent geometry, glass, and metadata

### Retained-information and optical-rim review

Exact local source: `patents/US3006249.pdf`, PDF page 1, Fig. 2; Example II on page 2.

Retained SDs. Outer optical rims are approximately 9–10 mm; the two stop-adjacent menisci remain visibly smaller, approximately 6–7 mm. Automated 10 mm inner readings follow leader lines, not optical rims. The modeled outer-front allowance is retained because the discrepancy is below the strong-evidence threshold.

### Glass classification

The patent refractive indices and Abbe numbers are retained. Catalog curves are coordinate-compatible dispersion proxies, not evidence of the historical supplier or production melt. The source specifies sodium D near 589.3 nm; the schema only supports d/e, so the d marker and helium-d catalog comparison remain an approximation, not a conversion of the source values.

| Element | Patent index / Abbe | Runtime curve |
|---|---|---|
| L1 | 1.744 / 44.9 (d) | H-LaF3B |
| L2 | 1.744 / 44.9 (d) | H-LaF3B |
| L3 | 1.6477 / 33.88 (d) | H-ZF1 |
| L4 | 1.72 / 50.31 (d) | LAC10 |
| L5 | 1.72 / 50.31 (d) | LAC10 |
| L6 | 1.6989 / 30.05 (d) | S-TIM35 |
| L7 | 1.788 / 47.44 (d) | N-LAF21 |
| L8 | 1.744 / 44.9 (d) | H-LaF3B |

The listed curves are catalog proxies; production identities remain unproven. Unresolved coordinates were checked against the current catalog and public glass-code/index searches; no sufficiently evidenced new curve was recovered for them. Source coordinates, spectral reference, radii, and axial spacings are retained.

### Metadata and analysis

Retained the source-correlated display name and its explicit attribution uncertainty.

Companion analysis now lists the actual runtime glass curves and preserves source-versus-model limitations.

## 2026-09-16 — Local-site diagram and controls review

Reviewed the live SVG against the exact local patent figure cited above, including glass bodies, cemented interfaces, element identifiers, dispersion colors, and aperture/stop annotations. The model is a prime; no zoom travel is authored. Approximate unit focus from infinity to 0.7112 m: all elements move together away from the fixed image plane. Intermediate distances are interpolated.

Glass labels now name the actual selected catalog curve and explicitly separate the dispersion proxy from historical supplier identity. The selected curves have no positive ΔPgF large enough to justify an inferred APD tag; unsupported APD tags were not added.

## 2026-12-31 — Eight-element production section

[Leitz, Objectifs Leica, 1969, 35 mm Summicron](https://www.summilux.net/documents/ObjectifsLeica1969.pdf#page=10)
shows the eight-element version. The outer menisci, cemented pairs with near-plane internal boundaries
and much smaller inner menisci on either side of the stop follow US 3,006,249, Example II, Fig. 2.
The drawing supports the layout but is too small to distinguish bevel depths or establish exact clear
diameters. Retain the patent rims.

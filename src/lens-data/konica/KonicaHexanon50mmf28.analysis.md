# Konica II Hexanon 50mm f/2.8 — V2 infinity-scoped production reconstruction

**Private validated infinity profile, not a public release or factory numerical disclosure.** One lens, with a selected derived wide-open axial-RMS plane and separate Gaussian reference. Literal prescription and first-pass calculations are preserved. No Canon/EF35–70 files or app source changed.

## Verified factory facts and exact source provenance

Root independently examined the exact16-page [Konica II factory manual](https://www.cameramanuals.org/konica/konica_ii.pdf), SHA256 `9c3ff569d9a2afb77dc16ee5ebc4c306e099078c71632ebe550e3efd8b0e1dbb`:

- Physical p2: camera body24X36,35mm; exact50mm Hexanon f/2.8, five elements.
- Physical p7: focusing lever stops at3.3ft and infinity; the full taking mount moves forward/back. Retraction beyond infinity is storage only, excluded from all imaging states.
- Physical p15: exact KONICOAT HEXANON F2.8—50mm depth-of-field table lists f/2.8,4,5.6,8,11,16,22 and3.3ft→infinity settings.
- No dimensioned factory last-vertex-to-film distance. The scale origin is not dimensioned:3.3ft=1005.84mm is preserved as a retail scale value, never silently treated as a principal-plane object distance.

`factory-manual-attestation.json` records this authoritative root reading, page citations, source hash and local custody limitation. The supplied browser download path was not visible in this runner; **the original manual PDF is not included or claimed locally inspected**. The original patent/overlay remain parent-held too. Exact links, source transcription and attestations are included rather than fabricated original files.

[Official JPS27003023B](https://www.j-platpat.inpit.go.jp/gazette_work2/domestic/B/327003000/327003000/327003020/327003023/F0D3FDCEB772417664244E2B535F96FA253FA3ACCA93BD008A7C37D9F4234410/JPB%201952003023-000000.pdf): published1952-08-12, inventor/applicant Tomokazu Kazamaki (風巻友一), an individual. Source.assignees=[] avoids inventing a corporate or legal assignment. Sole-example display syntax does not invent an official numbered Example1. Literal source rows span p1 lower/p2 upper and are preserved in JSON and CSV, including literal Infinity atR3.

Parent's actual OEM cut passed the independent one-scale production-association gate: endpoints only at9.2622px/normalizedmm; six held-out axial vertices1.269px RMS=.0685mm retail, maximum.0872mm; signed contours and planoR3 agree. This is source-design correlation, not measured factory radii/glass. No new source-credit or second lens is counted for the reference plane.

First-pass default-main, live registry, open PR, accessible delivered-alias and scaled numerical radius-sequence checks found no duplicate. Source code pin remains b82eb37e4fab531e91e9bbb8045dedd3224dae16; no source repository edits.

## Prescription and geometry

All signed R/d/N/V values stay unchanged; scale is exactly0.5, not an adjustment to force50mm. Five glasses/three groups, front/rear cemented pairs. Native R3 remains a glass-to-air plane; stop is a separate air-plane afterR5.

- EFL49.989256403mm; normalized99.978512806.
- Gaussian BFL40.125824825mm; normalized80.251649651.
- Powered track19.68mm; normalized39.36.
- Estimated iris2.76mm afterR5. Signed gap4.04mm is retained, leaving1.28mm beforeR6. Native f/2.8 paraxial stop radius6.986965831mm; radius atf/22 .889250197mm.
- Clear semi-diameters R1–3=10.5, R4–5=8.5, R6–8=9mm are geometry-only estimates, not measured factory bores. No baffles, filters or unsourced plates.
- Default native geometry and independent co-radial checks pass, minimum.230407259mm at rear cemented-pair rim; zero trimming and no override.

V2 updates only verified retail metadata/aperture controls and chooses the already calculated RMS reference. Reused V1 f/2.8–16 results are justified by exact equality of surfaces, media, positions, estimated apertures, image datum and stop-radius function at every old f-number. Old full sweeps were not repeated. The unchanged original V1 input/report subset is in `reference-v1/`; historical f/16/pending-manual captions there are not current V2 facts.

## Focus metric and D80 tradeoff

`KonicaIIHexanon50mmf28.data.ts`/JSON use derived **R8→image39.810981398mm**, .314843428mm objectward of the Gaussian plane. It minimizes weighted axial d-line RMS at nominal f/2.8 on the established812-cell stop pupil; no radius, glass, internal spacing or iris was retuned. `*.GaussianReference.*` preserves40.125824825mm separately. Neither is a factory-measured film datum.

| f-number | Selected axis D80 µm | Gaussian axis D80 µm | Selected corner D80 µm | Gaussian corner D80 µm |
|---:|---:|---:|---:|---:|
|2.8|26.029|112.062|182.111|211.528|
|4|20.393|82.822|100.765|131.582|
|5.6|21.886|36.294|73.249|108.058|
|8|22.220|13.429|59.850|84.841|
|11|20.654|5.326|45.880|66.234|
|16|16.092|1.760|33.581|47.352|
|22|12.491|.719|24.108|33.589|

Rows2.8–16 reuse the exact prior32x32 stop lattice (812 cells); f22 is newly checked on16x16 (208 cells). These are monochromatic geometric predictions with inferred rims, not diffraction/broadband/factory MTF measurements. All apertures/fields share one frozen plane per profile; no per-aperture/per-field refocus.

A new bounded fixed-object-field comparison at f/2.8 also tested an arbitrary equal-three-field RMS objective (axis,0.7×corner angle, corner). Its plane shift−.250188mm produced center D80≈38.919µm versus26.251µm for the chosen axial criterion, with no D80 advantage at the sampled middle/corner fields (71.666/176.944 versus68.828/170.693µm). Thus wide-open axial RMS is a defensible central-focus convention with a disclosed through-field tradeoff, not a claimed factory criterion.

The app's **paraxial-plane warning remains visible** on the selected real-ray profile: offset.314843428mm exceeds its.092129690mm threshold. Gaussian reference has no such flag. Native import/geometry pass; the warning records the intentional different focus metric and was not suppressed. Full browser MTF or factory performance is not certified.

## Field/aperture and app checks

Factory-format24×36mm is modeled directly, without crop. Corner radius21.633307653mm is ray-aimed on each actual plane. Previous infinity checks cover axis, intermediate fields, gate edge midpoints and both corners. At f/2.8 the selected corner retains approximately.754 of equal-stop-area samples; atf/4 .936; f/5.6 onward clears the sampled corner pupil. These are estimated-pupil weights, not illumination claims.

New f22 checks include axis,70% diagonal and both exact corners for selected/Gaussian profiles:1664 launched rays, all aimed and clear, no trace failures, independent Snell parity checked. A further624 rays compare focus metrics. Prior physical results are retained with original hashes in `reused-evidence.json`; new bounded checks are in `bounded-v2-checks.json`.

Strict typecheck, actual validateDraft, JSON import/export, TS export, storage restore, R3/iris topology and source invariants pass. Actual unmodified local LensBuilderPage at1440×1100 and390×844 passes import, f/2.8/f/22 control exercise, diagram finiteness, export/reload for both profiles: no page errors, external requests or overflow. Native focus remains infinity-only/Not modeled; no fake zoom or near-focus control. Two fresh **bounded** replays are byte-identical; broad V1 sweeps were not repeated.

## Rigid focusing witness and deliberately limited native scope

The manual supports full-mount translation, but not an optical lever cam or a dimensioned scale origin. A separate read-only f/2.8 finite-object diagnostic retains all internal geometry and iris, translates the complete cell forward, and keeps one camera-fixed image plane. It does not model the storage retraction.

Under an explicit **object-to-film1005.84mm assumption**, calculated forward travel is approximately2.69319mm. Object-to-first-vertex is943.65583mm, not1005.84mm; no principal-plane substitution. Native finite-object aiming and independent vector Snell clear all812 axial samples, D80≈24.65µm. The paraxial travel would be3.08362mm and gives much poorer full-aperture axial blur at that plane. Under a separate front-vertex1005.84mm convention, travel≈2.51876mm instead. These are inferred optical witnesses, not measured factory travel or scale calibration; no finite off-axis coverage is certified.

Importantly, exposing the real-RMS witness through the current ordinary native focus table would label its endpoint **1.153609m** using paraxial conjugates, rather than the assumed1.00584m. The current focus-label/field semantics therefore do not honestly implement this real-ray calibrated retail range without further work. V2 uses the user-authorized fallback: actual3.3ft→infinity range is preserved as retail metadata, but native optics are **infinity only**. No source-certified finite prescription or factory cam is fabricated. `rigid-focus-witness.json` preserves all conventions, comparisons, ray evidence and coordinate definitions.

## Remaining unknowns / disposition

Validated production-correlated **infinity-scoped V2**, private checkpoint only. Retail aperture/format/focus-scale metadata is now verified. Actual installed post-R8 film distance, exact iris/rims and focus-lever mapping remain unmeasured; original PDFs remain root-held. Individual glass suppliers/melts, finite-field imaging and calibrated factory illumination/MTF are not claimed. Native paraxial warning is documented, not waived. Root owns acceptance/delivery; no public release or batch credit is asserted here.

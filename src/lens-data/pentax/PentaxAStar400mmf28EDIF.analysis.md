# Pentax-A★ 400mm f/2.8 ED IF — inferred infinity registration

This is one provisional K-mount reconstruction of US4545654A / JPS5882217A Example 5, modeled at the signed f/2.9. It is distinct from the Pentax 67 M★ 400/4 and 800/6.7. Eight signed spherical singlets remain unchanged. The literal source-total image plane is preserved separately as a held diagnostic.

## Source custody and production limits

Original source packet `12KS5P2JJSMufCQxNqEPJ1OjjzAkQ2DND`: 2,311,356 bytes; SHA-256 `e7f00577f46a01a6b06716aa94ec14d0d5aad436a52760d700f1aa67271e4889`; 19 members / 18 hashes. Worker recovered full bytes, verified CRC and every payload hash, and visually checked US p10, JP p4, US Figures 9–10 and the specific OEM manual p11. Both originals agree on all E5 values and printed overall length. No textual correction was found.

The exact manufacturer manual gives 8/8, f/2.8, 6.2°, 4.5 m, 165 × 325 mm and a rear 49 mm filter. The period brochure supports an optional front 145 mm protector. No independent production optical section was recovered. Example 2 also has plausible dimensions and field. The exact-model database E5 attribution supports provisional association, not unique factory prescription identity. Named filter dimensions do not specify glass thickness or axial placement; unsigned filters are omitted.

Current main/registry, formatted patent aliases, open PR and live checks found no exact equivalent. The retrieved October survey explicitly calls this patent NUMERICAL_DISCOVERY_ONLY, with no production identity, full prescription or ray validation. That known prior record is source-only; generic old ZIP reconciliation remains incomplete. No optical aliases are added.

## Material image-plane discrepancy

At ×4, the powered stack is 250.248 mm. The printed total 92.506 ×4 implies BF 119.776 mm and total 370.024 mm. Independent matrix calculation gives EFL 399.860399 mm and paraxial BF 120.708981 mm: a **+0.932981 mm** imageward offset. Independent signed-sphere/vector-Snell tracing confirms the optical focus range. This is not explained as rounding, an invented plate or an official source correction.

The registered input changes only the final image gap to 120.708981 mm. All powered radii, nd/Vd, thicknesses and intervening air sums are identical to the literal input. The source's unusual θg,d values (L1 1.22100; L2/L4 1.23153) are preserved in the audit and not silently mapped to native θgF. Validation is d-line; exact factory chromatic performance remains unverified.

The real K register remains 45.46 mm. First vertex to flange is 324.564 mm at the literal datum and 325.496981 mm after registration, versus the published 325 mm mechanical length. The latter difference and the unknown front reference remain unresolved. The reconstruction does not establish a factory housing fit or justify changing the mount register or optical scale.

## Source-constrained estimated iris

The source gives no iris coordinate. Figure 9 and the manual constrain the physical envelope; the 47.532 mm Gn1-to-Gn2 air gap is available without moving glass. The published field curves provide a stronger optical constraint than selecting its midpoint.

Source Figure 10, at 3.1°: DS is about −0.043 mm after scaling, while DM is approximately zero. Native and independent differential ray tracing give the following shifts relative to the derived paraxial plane:

| Stop before S13 | Sagittal shift | Meridional shift |
|---|---:|---:|
| 2 mm | −0.04651 mm | −0.00857 mm |
| **5 mm, selected** | **−0.04394 mm** | **~0 mm** |
| 8 mm | −0.04149 mm | +0.00824 mm |
| 23.766 mm midpoint | −0.03025 mm | +0.04644 mm |
| 40 mm | −0.02119 mm | +0.07780 mm |

Thus a near-Gn2 region, approximately 2–8 mm before S13, is source-compatible within plot uncertainty. Five millimetres is a documented representative estimate, not a measured production seat. It is 42.532 mm after S12; their sum preserves the original gap. Its physical radius 32.629082 mm derives from the signed f/2.9 and paraxial entrance-pupil radius 68.941448 mm. No retail f/2.8 opening is forced.

Pixel calibration is recorded in scalar-curve-audit.json: source longitudinal axes use approximately 1,350 px per normalized mm, ×4 to model millimetres; DS/DM edge uncertainty is conservatively ±0.016 mm. The source distortion is about +1.42 ±0.10% at 3.1° and +0.34% at half field; the registered model gives +1.381% and +0.333%. Negative focus shifts point toward the object. DS/DM use sagittal/meridional conventions. Independent scalar parabasal results reproduce native values to about 10⁻⁸ mm; this is numerical agreement, not source measurement precision.

Relative SA shape is only broadly reproduced. Independent digitization gives normalized RMS 0.00656 mm and marginal discrepancy 0.01358 mm, versus the parent's 0.00594/0.01173 mm read. The source uncertainty is about 0.004 normalized mm. This remaining mismatch is explicit; the inferred registration does not repair it or prove manufacturing identity. The source relative curves support the optical reconstruction, not the cause of the printed total discrepancy.

## Geometry and actual acceptance

Rims are estimates from source Figure 9, with the barrel/filter dimensions as loose bounds: L1 72 mm, L2 70, L3 67, L4 60, L5 46, L6 44.5, L7 34 and L8 24 mm. They are not certified production clear apertures. All source geometry and radial checks pass without rim widening, field trim or guard override. Minimum adjacent separation is 1.532 mm. No baffles or unsigned plates are added.

Pinned main: `3a43ab6f9af1f39ef0b0c4a035e5da773755a62f`. Native validation passes for both selected-stop inputs. Exact JSON/TS parity, unchanged powered-source rows and strict TypeScript pass. Five focused project suites pass, 401 tests. Genuine local desktop and compact Builder import/export/reload pass; finite focus is disabled. No public website import or repo edits.

The registered dense sweep covers 65 angles through the native 3.105° half-field at f/2.9 and f/8: 25,740 samples, 25,069 pass, 671 clip at estimated S1/S15 rims, no failed or unaimed rays, no geometry trim. All axial samples pass. Independent analytic sphere/vector-Snell replay matches all 25,069 accepted rays within 2.01e−13 mm. Full-frame image height is additionally checked by native MTF. Source-angle and matched-image-height tests remain distinct.

| Same estimated iris | Literal plane | Registered plane |
|---|---:|---:|
| Axis geometric D80, f/2.9 | 267.14 µm | 16.10 µm |
| Source 3.1° D80, f/2.9 | 243.44 µm | 19.03 µm |
| Axis MTF30, f/2.9 | ~0.003 | 0.639 |
| Frame-corner MTF30 S/T, f/2.9 | .006/.026 | .544/.558 |
| Frame-corner MTF30 S/T, f/8 | .051/.044 | .780/.787 |

All six registered and six corresponding literal MTF fields converge without unresolved rays. These are simulated d-line diffraction MTF values, not measured factory curves. Registered corner pupil passage is 670/812 (82.5%) at f/2.9 and 812/812 at f/8; this is sampled area, not illumination or T-stop. Geometric D80 excludes diffraction.

## Scope

The explicitly registered infinity reconstruction passes native/software and scoped monochromatic optical checks. The literal source-total version remains held for focus. The source datum cause, marginal SA difference, exact factory identity, mechanical length reference, full dispersion and real clear apertures remain unresolved and visible. The 4.5 m focus hypothesis is not enabled or claimed verified. Earlier 67 models, Canon candidate and Group 06 bytes remain untouched. This is private integration-review material, not a public release or standalone delivery.

# Pentina Cardinar 85 mm f/2.8 — private SK21 source-calculation candidate

Status: validated, bounded infinity-only private review candidate. Parent acceptance and integration remain separate. No public action or batch delivery occurred.

## Identity and provenance

Exact Pentina Carl Zeiss Jena Cardinar 85 mm f/2.8, unveiled in 1960, retail circa 1961. This is neither the Werra 100 mm nor the V246 80 mm prototype. The source is the original production engineering calculation Sach-Nr. 550515 A Opt., 20 August 1959, BY371, original SK21 combination:

- https://zeissikonveb.de/onewebmedia/Marco/Carl%20Zeiss%20Jena/Cardinar%2085%20Datenblatt.jpg
- Mechanical witness reproduced by Marco Kröger: https://zeissikonveb.de/onewebmedia/Marco/Carl%20Zeiss%20Jena/Cardina-85-Schnitt.jpg

The parent visually transcribed the factory sheet and supplied every numerical input. Local access to both image URLs failed; no local custody/hash or independent visual reread of those originals is claimed. No third-party source artwork is included. The parent's independent one-scale registration of the 525×704 mechanical witness, anchored only at first/last vertices x79.5/476.5, axis y351.5, scale 8.55419 px/mm, yielded seven holdout axial vertices RMS 1.678 px over 397 px, max 2.36 px; curvatures and cement seams also agreed. These are parent-reported axial registration metrics, not a locally reproduced contour RMS or measured manufacturing tolerance. The mechanical reproduction is not claimed to be factory signed.

The SK21 calculation is production-design evidence, not a measured melt, serial-specific retail sample, or proof that every manufactured example used identical glass. No modern named-glass substitution was made. The annotation involving SK24 belongs to combination 2; it is retained as unmodeled provenance only, never a second lens. The parent predicts 81.2546/37.8214 mm EFL/BFD if that index alone is changed, but no revised cardinal set was documented.

## Literal prescription and reference plane

All nine radii, eight center separations, six nd/Vd pairs, and nine clear diameters are preserved. The train is 46.41 mm, six elements in three groups (singlet, cemented triplet, cemented doublet). Source clear diameters are optical openings, not mechanical rims. No shutter or baffle geometry was invented. No guard or global-default override was used.

Independent d-line matrix: EFL 81.91575235 mm, BFL 38.42302525 mm. This reproduces the factory **calculated** 81.92/38.42 mm, distinct from the measured header 81.82/38.32 mm and marketed 85 mm. The model retains 38.42 mm from R9 to image, only 3.025 µm ahead of its calculated Gaussian plane; it does not refocus to conceal spherical aberration.

The marginal longitudinal axial crossing lies 52.786 µm in front of the Gaussian plane; minimum sampled crossing is about −125.951 µm. A separately tested uniform-stop-pupil axial RMS optimum is 97.937 µm in front of the model plane (BFD 38.322063 mm), close to the measured header 38.32 mm. At f/2.8 the axial D80 changes from 33.798 µm at the retained source calculated plane to 6.933 µm there. That numerical proximity does not establish the factory's measurement wavelength, aperture, focus metric, or physical datum, and no plane change was made. There is no source plot/MTF comparison or calibrated performance claim.

## Stop reconciliation

The stop is represented 11.08 mm after R6 and 2.52 mm before R7. The alternate source reading 11.07/2.53 mm is tested only in memory; it preserves the complete 13.60 mm air space.

The native prime f-number rule computes physical iris radius 7.76366133 mm for nominal f/2.8, using calculated EFL and the actual preceding train. Its paraxial EP diameter is 29.25562584 mm. The printed EP 29.22 mm corresponds to iris diameter 15.50841437 mm and f/2.8034. The likely printed iris diameter 15.73 mm implies EP 29.63749800 mm and f/2.764, rather than the printed EP. These values are intentionally distinct. The native model uses nominal f/2.8, not an invented exact reading of the iris diameter. No STO sd is authored; native aperture derivation is retained.

The 11.07/11.08 mm stop-offset and three iris conventions are separate diagnostic trials. All pass the axial pupil. At 15°, the two f/2.8/printed-EP choices pass 85/193 samples; the 15.73 mm choice passes 82/193. No cap enlargement was used. The printed iris is a tentative read, so do not claim a calibrated factory f-number from it.

The f/4, f/5.6, f/8 controls are diagnostic analysis settings; a retail aperture range was not independently sourced.

## Field, clipping, and exact-ray parity

The modeled format is 36×24 mm. The source full angle is 30°, traced at ±15° without field trim. Positive chief distortion makes 15° reach 22.52165 mm image height (+2.6078% relative to rectilinear calculated EFL). The actual 36×24 corner radius 21.63331 mm is reached at 14.45573227°, with +2.4433% distortion. These are separately tested fields; the source angle is not forced to a frame corner.

Uniform physical-stop-area samples, 193 per bundle, on the unchanged source plane:

| Field | f/2.8 pass; D80 | f/4 pass; D80 | f/5.6 pass; D80 | f/8 pass; D80 |
|---|---|---|---|---|
| Axis | 193; 33.80 µm | 193; 24.00 µm | 193; 10.45 µm | 193; 3.75 µm |
| 7.5° | 149; 35.34 µm | 193; 26.97 µm | 193; 17.32 µm | 193; 10.70 µm |
| 15° | 85; 32.58 µm | 146; 33.02 µm | 185; 28.84 µm | 193; 20.31 µm |
| Actual frame corner | 91; 36.02 µm | 158; 35.18 µm | 191; 28.84 µm | 193; 19.91 µm |

These are model-dependent pupil sampling fractions, not measured illumination, radiometric transmission, factory MTF, or equal entrance-pupil projected areas. D80 is computed about the transmitted-pupil centroid and can become smaller through clipping. Native aim has zero unaimed rays and zero unexplained failed-aimed rays in all 16 primary bundles. First rejection is recorded by surface, including pre-stop blocks. The small rear cell is a real source constraint; it was not enlarged to improve retention. A cap-free control is an upper-bound diagnostic only: at 15° six rays encounter reversed intersecting surface extensions **after exceeding source clear apertures**, and at the actual corner two do. They are not physical transmitted rays or native numerical beam holes. The sensitivity output confirms no negative propagation within source caps; no-root/TIR failures were found in that bounded sweep.

Independent spherical-intersection/vector-Snell tracing agrees with successful native endpoints to 4.998e−14 mm. All 193 uncapped control rays are forward-valid at f/4 and smaller in the primary bundles. Exact source caps, not hypothetical extensions, define qualification. Sampled co-radial clearance is strictly positive at every interface, minimum 0.700 mm; default native geometry validation also passes. No geometry waiver or cap optimization occurred.

## Native application and reproducibility

Reference pin: ab124ad6fc92025e67fa195ed80c2d76fcdb5a47. A shared-object clone was used in /tmp, not the user's Mac. No tracked repository file changed. The only untracked checkout item is the dependency symlink.

- TypeScript strict typecheck passed.
- Actual Lens Builder untrusted parser, canonical validation, runtime construction, canonical writer/reingest, TS/JSON equality, and exact runtime geometry roundtrip passed.
- Headless Chromium local `/lens-builder`, desktop 1440×1000 and compact 390×844: import, exact JSON export, persisted reload, source-open/stopped aperture controls, visible native diagrams, disabled infinity-only focus, and no page errors passed. This is local browser QA, not a public website upload or hands-on shared Chrome test. No retail finite focusing law or mount integration was tested.
- Six relevant native test files: 533 tests passed.
- Fresh independent/native and sensitivity replay reproduces output SHA-256 exactly.

Dedup: current main imports all 1270 data files; no exact or uniformly scaled curved-radius sequence was found. Source-name search finds only the distinct Werra 100 mm. Parent and connected all-state PR searches show no exact 85 mm build (PR949 contains Werra 100, PR981 source work). All 109 enumerated accessible prior ZIP interiors were scanned: 66,136 members, 54,132 text payloads; 26 numeric substring false positives, no exact Cardinar85/Sach-Nr./BY371 design. Direct private Checkpoints listing scanned all 3512 names and found only the known older Cardinar85/V246 source-review archive (parent already checked named archive interiors). Remote opaque/generic ZIP interiors not available locally remain an explicit dedup gap.

## Limits and recommendation

Stage for parent review as a source-calculation, SK21, centered infinity-only private candidate. No substantive axis, source-geometry, native integration, or full-field support failure was found within the retained source caps. Substantial wide-open field clipping must remain disclosed. It is not a claim of uniform full-frame illumination or serial-exact retail performance. Missing independent source-image custody, tentative iris reading, unverified glass melt/measurement convention, retail finite focus, exact mount/shutter geometry, and actual measured illumination/MTF remain unknown. No public release or batch credit is asserted here.

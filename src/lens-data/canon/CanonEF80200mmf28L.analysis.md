## Patent Reference and Design Identification

**Patent:** US5059007A, Internally focusing zoom lens; Japanese family JPH02244110A  
**Priority:** 1989-03-17  
**Filed:** 1990-03-13 (US)  
**Granted:** 1991-10-22  
**Inventor:** Tsunefumi Tanaka  
**Applicant:** Canon Inc.  
**Example details:** Numerical Example2, physical original pp8–9, printed cols6–7; Figure2. Absolute millimetres, no scaling.

Private production-correlated reconstruction of the original September1989 Canon EF80–200mm f/2.8L, the Magic Drainpipe. It is distinct from FD80–200f/4L and every EF70–200. Sources: [patent](https://patents.google.com/patent/US5059007A/en), [original PDF](https://patentimages.storage.googleapis.com/4d/1c/45/056edbddcf8c84/US5059007.pdf), [Canon museum ef285](https://global.canon/en/c-museum/product/ef285.html), [Canon C21-9502 service p9](https://phsc.ca/repair/Canon/canon_lens_80-200_20-35.pdf#page=9).

The parent research lane retrieved and manually checked all source glyphs on pp8–9 and Fig2 on physicalp2. Its GooglePDF SHA256 is1d81a2c365dc68f3a2b208dd61fc631cfd783a91e6a286b6faeb1e8a7b04f4ce; USPTO wholePDF SHA2563c6ef2e92bf69713a32984f7ea35ff2919161da304f3049d6875f8771549a3c3. These are parent custody attestations, not local byte custody. Direct download and screenshot limitations are preserved in the historical preflight; no denied route was retried. The indexed certificate of correction on physicalpp11–12 changes wording/symbols, including the infinity distance symbol, not listed optical radii, spacings or glass pairs.

The parent independently matched the exact16/13 anatomy, UD positions E2/E3/E9 and cemented R7–R9 focus doublet. Its common-scale held-out axial fit is3.94px for Example2 versus5.03px for Example1; largest variator residual≈6.5px is mostly a constant offset. Independent factory relative travel≈43/64px compares with source43.95/65.57px. This is converging topology/material/relative-motion evidence, not exact production tolerances or a pure contour RMS. The factory upper80mm cut is closest focus; its lower80/135/200 drawings are infinity and must not be mixed as one pose.

No exact prior build surfaced in retained worker history or bounded local generic filenames. Numeric dedup of1263main data files at pin fb0e8214bd64635e9cb36e06bd35fc0c7b386025 found zero exact/uniform-radius-scale matches/errors. Broader live/PR/3505Checkpoints/main-tree checks were supplied by parent. Only one physical design is represented; SignedStations and CalculatedInterpolation are alternatives, not two catalog entries.

## Optical Architecture

Four positive/negative/positive/positive units comprise a fixed front positive sub-unit E1–E3, a negative focusing cemented sub-unit E4/E5, a negative variator E6–E8, a positive compensator E9/E10 and the fixed positive relay E11–E16. There are16elements/13air-spaced groups with cement seams R8, R13 and R16. Every powered surface is spherical. R2–R3 retains the signed0.10mm air film.

The source prints82/135/195mm and f/2.8, with full angular field29.5°–12°. Exact d-line matrices give81.9954458/135.2972100/194.8355661mm; no retune to marketed80/200. Powered tracks188.848/188.847/188.847mm compare with service188.7mm. Source numerical rows omit BFL. Gaussian BFL fromR29 is39.7193483/39.7227119/39.7270777mm, distinct from service39.5mm. That≈.22mm datum/design difference remains disclosed, not erased by moving glass or asserting identical manufacturing values.

The native sensor stays228.5673483mm fromR1, the wide Gaussian reference. Source middle/tele residuals are−2.364/−6.729µm; the sensor does not track the last vertex or best spot. Raw axial fans include a separate service39.5mm-plane comparison, not an alternative production calibration. No assertion that the service dimension equals a paraxial or best-RMS image plane is made.

## Element-by-Element Analysis

| Glass | Faces | Unit/role | nd / Vd |
|---|---|---|---|
|E1|R1–R2|Front meniscus correction|1.80518 /25.4|
|E2|R3–R4|Front low-dispersion positive|1.49700 /81.6|
|E3|R5–R6|Front low-dispersion positive|1.49700 /81.6|
|E4|R7–R8|Positive member of focusing cell|1.80518 /25.4|
|E5|R8–R9|Negative member; focusing cell netnegative|1.67003 /47.3|
|E6|R10–R11|Variator negative singlet|1.80400 /46.6|
|E7|R12–R13|Variator cemented correction|1.60311 /60.7|
|E8|R13–R14|Variator cemented correction|1.84666 /23.9|
|E9|R15–R16|Low-dispersion compensator positive|1.49700 /81.6|
|E10|R16–R17|Compensator cemented correction|1.83400 /37.2|
|E11|R18–R19|Relay positive meniscus|1.80400 /46.6|
|E12|R20–R21|Relay positive meniscus|1.77250 /49.6|
|E13|R22–R23|Relay negative correction|1.80518 /25.4|
|E14|R24–R25|Relay positive collector|1.62230 /53.2|
|E15|R26–R27|Rear negative meniscus|1.77250 /49.6|
|E16|R28–R29|Rear positive meniscus|1.72000 /50.2|

These are architectural interpretations, not independently measured optimization roles.

## Glass Identification and Selection

All sixteen nd/Vd pairs remain literal. Factory UD positions correspond to the three source1.49700/81.6 elements E2/E3/E9. No commercial glass trade name, supplier, melt, fluorite composition, coating prescription or measured spectral transmission is inferred. Ray results here are monochromatic d-line; approximated color rendering from nd/Vd is not factory chromatic qualification.

## Focus and Zoom Mechanisms

Source D6 is2.033mm at infinity and18.074mm at1.8m. Translating only the cemented R7–R9 cell imageward16.041mm necessarily subtracts16.041mm fromD9; all other source internal spacings stay fixed. With per-station Gaussian planes, independent film-to-object distances1799.967/1799.969/1799.974mm and magnifications−.053695/−.088599/−.127588 corroborate the retail1.8m/.13×. With the single native sensor these become1799.967/1800.268/1800.381mm; source rounding is retained. No finite motion is copied from the FD or another EF zoom.

The SignedStations variant's normal controls step through only source zoom0/.5/1 and focus0/1. Its underlying ordinary continuous table interpolation is diagnostic only: worst sampled Gaussian drift1.67521mm; nearest-object range can reach2249.49mm between anchors. Do not call that continuous zoom qualified.

The separate CalculatedInterpolation variant preserves every source anchor within floating-point split tolerance. It samples65positive-gap zoom positions: D9 progresses through the source anchors, D14 is solved for the linearly interpolated source Gaussian reference, and D17 follows the source total length. This retains the small source plane residual rather than refocusing endpoints. Compensator reversal is allowed; minimumD17=.991873mm, minimumD14=.832mm. No negative gap or radius tweak is used. Thirty-three focus samples solve intermediate inverse-distance labels between the exact signed endpoints. Neither set of calculated samples is measured production cam data.

Actual native513-position interpolation is monotonic in EFL with9.057µm worst Gaussian plane residual. Nearest-film distance ranges1799.967–1800.696mm. The worst intermediate Builder focus-label plane residual is6.193µm. Optical results at calculated zoom .25/.75 are tested separately; no unsourced extrapolation beyond the given range.

## Iris, Rims and Physical Clearance

Fig2 identifies S inD17, toward R18, but gives no numerical offset/opening/cam. The primary estimate places it80percent throughD17 fromR17. Half-gap and95percent placements are separately bracketed with f/2.8 recalibration; none is claimed as measured hardware. Main iris movement is estimated, and the downstream factory fixed flare mask is omitted because its opening is unknown. No baffle is fabricated.

Paraxial entrance calibration gives estimated full-open stop radii18.12018/18.19228/18.19172mm. Native focus does not resize the iris. Exact marginal image NA gives geometric working f-number≈2.83 at both infinity and near because the focusing cell lies ahead of the stop; simple unit-extension macro factors do not describe this system. These are computed values, not measured factory pupils. Eight blades and f/32 minimum come from Canon.

Clear radii are explicitly estimated, with the front retained at35.5mm (within72mm filter envelope). Initial undersized middle/rear estimates clipped axial rays. The final caps follow the source-open positive-propagation envelope plus small margins and physically safe rear coverage. The smallest passing native staged per-model gap-sag allowance is0.948; default0.900 fails the refined R11–R12 estimate. Trials through0.947 and the0.948 pass are retained. This is not a default/no-override claim; global checks remain unchanged and true clearance is not waived.

All source and calculated sampled geometry retains positive co-radial clearance, minimum0.100mm at the front air film. R11/R12 cap15.65mm leaves about.27mm actual air; the allowance admits the required source-open axial bundle without intersecting surfaces. No surface curvature, glass, signed spacing, field or front opening was changed to chase corner passage. No trim or fictional rim land is added.

## Ray Coverage, Sharpness and Remaining Limits

All tested source-open axial bundles at the three source infinity/nearest stations pass193/193 with native/independent Snell parity; calculated .25/.75 checks also pass. Native aiming has no false rejection of admitted light. Mathematical continuations failing only after an estimated cap are not admitted rays. All54tested chief rays pass, with minimum radial cap margin2.145mm: no tested field has a central pupil hole or zero support.

Full36×24corner at f/2.8 retains78/40/44 of193 targets at infinity, and73/35/40 near; weighted launch-area fractions .408/.203/.256 and .382/.191/.248. At f/8 the same infinity counts are193/132/161 and near193/123/153. This is substantial cap/stop-dependent vignetting, not measured factory illumination. Stop sensitivity does not eliminate it. The unknown flare opening could further reduce light. Corner D80 is conditional on retained rays; smaller spots after clipping must not be presented as full-pupil quality.

At fixed native plane, axial f/2.8 geometric D80 is37.22/17.19/20.21µm infinity and39.54/28.09/64.64µm near. At the corner f/2.8 retained D80 is21.60/24.95/27.73µm infinity and41.29/10.48/18.31µm near; f/8 corner D80 is8.25/22.70/29.14µm infinity and34.53/5.16/7.65µm near. These are d-line geometric spots without diffraction/coatings/sensor effects, not calibrated MTF or measured lens performance.

Signed endpoint fields14.75°/6° and the separately solved actual frame corner are both traced. The tele full-frame corner extends beyond the printed6°semi-field; no claim that source angular coverage certifies a larger field is made, and no field crop conceals that test. Intermediate field is defined by actual21.6333mm image radius, not an invented signed mid angle.

Parent holds the original Fig4 raster; this executor could not inspect it, so no pointwise source aberration-curve match is claimed. Axial-fan-results.json supplies normalized pupil radii, d-line longitudinal crossings and transverse fans at all six source states for that comparison. Wide infinity LSA spans roughly−.145 to+.012mm; near tele reaches−.245mm. The near tele axial degradation and strong estimated corner pupil loss remain visible review evidence, not tuned away.

Native TypeScript/typecheck, source audit, import/export/reload and local LensBuilder desktop1440×1000/compact390×844 passed. Source-only controls avoid unqualified intermediate states; the calculated alternative exposes the labeled inferred path. The four exact browser exports, native analysis traces,213targeted tests, dense geometry and deterministic replay are preserved. This is a private computational review candidate, not a released or calibrated as-built lens. Parent must review pupil assumptions/source curves before batch acceptance.

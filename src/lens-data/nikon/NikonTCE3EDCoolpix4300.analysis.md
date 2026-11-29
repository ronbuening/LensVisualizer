# COOLPIX 4300 + TC-E3ED — scoped modeled tele pairing

**Scoped native PASS for the stated estimated pairing; not an exact production mechanical prescription.** This private next-batch candidate implements Ron's November 28 instruction to refine the supported pair after disclosure of unknown mounting spacing and calculated focus. It has one modeled infinity tele state. No zoom interval, macro, finite focus, AF travel or VR is modeled. No public integration is authorized. The previous unrefocused preview and standalone attachment HOLD remain unchanged.

## Source, estimate and calculation boundaries

Nikon [Tale 24](https://imaging.nikon.com/imaging/information/story/0024/) explicitly identifies TC-E3ED with COOLPIX 4300 at the long end, nominally 345 mm equivalent. Nikon's [accessory catalog](https://cdn-10.nikon-cdn.com/pdf/coolpixaccessories.pdf) confirms UR-E4. [Tale 22](https://imaging.nikon.com/imaging/information/story/0022/) documents the host architecture and G3 focusing. The [TC-E3ED instructions](https://cdn-10.nikon-cdn.com/pdf/manuals/tnirp/Coolpix_Accessories/Coolpix_Converter_lenses/TCE3ED.pdf) warn that indicated infinity/manual distances differ from actual distances with the converter fitted; they do not prescribe the calculated shift here.

The source inputs are the previously validated literal US6563644B2 Embodiment 1 attachment R1–R9, and existing `NikonZoomNikkor824mmf2849Coolpix4300` JP2003177313A Example 1 at the signed tele endpoint, on reference pin `08f845fcc8a8b1aa2150f52be51b88cdb75c931e`. Native host production attribution is strong correlation, not authenticated factory numerical prescription. Source glass indices, dispersion, radii, asphere and all glass thicknesses are retained exactly; unknown factory melts remain unknown. Both source records are included. No patent-host F1, host iris, VR or image plane is borrowed from the converter patent.

The prior exact dedup found the standalone 4300 host but no combined recipe in main/live catalog. The older private queue row `Primes:1102` was combination intake without a completed package. This is its explicitly authorized refined continuation, not a second catalog copy. Inaccessible archives are not claimed exhaustively inspected.

No independently measured installed converter-R9 to host-R1 vertex gap was recovered. **5.000 mm remains an engineering nominal, not a measurement.** Its basis is continuity with the disclosed preview, positive default geometry, aperture-bound sensitivity and favorable nominal field tracing. It was not solved from 345 mm marketing equivalence. The 2/5/10/20/30 mm alternatives are exploratory sensitivities, not verified UR-E4 bounds. The separate 4 mm in the converter's original illustrative patent assembly is not used. Exact mounting geometry would require a specimen or dimensioned assembly tying both optical vertices to seating datums.

Converter clear semi-diameters are the same estimates as the preview: [28.42,28.42,28.42,28.42,28.42,7.04,7.04,7.04,7.04] mm. These extend source effective aperture markers across the front/rear components; they are not measured hardware bores. Host source effective caps are retained. Additional converter-only 90%, 95% and 105% radius cases test sensitivity; the delivered file uses 100%, without cap optimization, trim, baffles or geometry overrides.

## Fixed sensor and calculated G3 state

Use host R1 = 0 as the common mechanical reference. The sensor stays at **52.103870 mm** for every case. At 5 mm nominal gap the converter front is -78.6851 mm. The native first-surface origin is therefore translated so its image coordinate is 130.788970 mm; this is the same mechanical sensor, not a refocus by sensor translation.

The source tele G3 gap D2 is 22.956250 mm and source trailing distance is 5.326650 mm. The calculated G3 translation is **-0.621396609288 mm**, toward the object. D2 becomes **22.334853390712 mm** and the trailing distance becomes **5.948046609288 mm**, with equal and opposite change. H17–H18 move rigidly, their glass and 2.6 mm thickness unchanged; every other optical coordinate is unchanged. The previous source pose is retained in the reference files. This is a solved infinity pose, not printed motion, a measured actual camera pose or proof of available AF travel.

| Assumed interface mm | Calculated G3 translation mm | EFL mm | Calibrated native f-number | Gaussian residual mm |
|---:|---:|---:|---:|---:|
| 2 | -0.622343261 | 66.931798 | 5.095008 | <1e-12 |
| 5 | -0.621396609 | 66.825931 | 5.095163 | <1e-12 |
| 10 | -0.619825250 | 66.650230 | 5.095421 | <1e-12 |
| 20 | -0.616706287 | 66.301587 | 5.095932 | <1e-12 |
| 30 | -0.613618600 | 65.956578 | 5.096439 | <1e-12 |

The attachment's own angular multiplier is still 2.980288461, retaining its small residual power. After refocusing, the nominal combined EFL multiplication relative to the unchanged host's 23.299954482 mm infinity EFL is **2.868071328**. This is focus breathing in the calculated state, not a correction to marketing 3x or evidence for selecting another host or spacing. No normalization to 345 mm is performed.

## Iris and aperture convention

The original host iris is retained at the same physical plane with **3.281120032105 mm wide-open radius**, as inferred by the existing host's signed tele f/5.2 rule. It is not a new measured factory iris. No converter iris exists. The integrated native nominal control **5.095163147168** ensures the native paraxial f-number rule produces that same radius rather than resizing the stop after composition.

For an axial real marginal ray, the entrance height at wide-open stop is **6.492090976 mm**. Thus EFL/(2 entrance height) is **5.14671865**; the corresponding image-side 1/(2 NA) is **5.14268702**. The difference from the native paraxial control is explicitly reported. Retail host f/4.9, signed host f/5.2, calibrated combined control and real marginal estimates are distinct. Additional 5.6/8/11 controls are modeled stopped-down tests, not a recovered camera exposure program. No factory transmission, T-stop or broadband performance is inferred.

## Field, passage and limitations

The format uses the app's nominal 1/1.8-inch-type dimensions **7.176 x 5.319 mm** (not an authenticated active CCD measurement), corner radius **4.466171095 mm**. The actual modeled corner field is solved from a stop-centered mathematical chief ray on the unchanged signed optical profiles, not arctan(image-height/EFL). Caps are disregarded only while defining this optical coordinate. Every subsequent throughput/spot ray enforces all modeled caps; a blocked chief is never called transmitted. Native entry/aim failures remain explicit.

At nominal 5 mm, vertical/horizontal/corner half-fields are **2.272633690 / 3.058062763 / 3.795087367 degrees**. Both signs and radial/skew pupil rays are tested, including +/-4 degrees beyond the nominal frame corner.

Nominal 5 mm results at the fixed sensor, with 256 equal-area interior stop samples and 64 zero-weight rim probes:

| Native aperture control | Axis D80 um | Corner retained interior stop-area weight | Corner passing rim probes | Corner D80 um |
|---:|---:|---:|---:|---:|
| 5.095163 | 0.844 | 94.53125% | 33/64 | 17.536 |
| 5.6 | 0.774 | 100% | 55/64 | 11.873 |
| 8 | 0.830 | 100% | 64/64 | 5.735 |
| 11 | 0.814 | 100% | 64/64 | 3.335 |

The nominal wide-open losses are at host H10A/H11/H12. Unapplied best-RMS axial sensor shift is approximately +4.67 um at wide open; the delivered model retains its Gaussian sensor fit and does not secretly optimize it to this RMS plane. D80 is d-line geometric spot diameter, not diffraction-aware or factory MTF.

Gap sensitivity at each separately solved refocused frame corner, wide open:

| Assumed gap mm | Corner angle deg | Retained sampled interior stop-area weight | Interpretation |
|---:|---:|---:|---|
| 2 | 3.788367 | 94.53125% | Similar conditional passage to nominal |
| 5 | 3.795087 | 94.53125% | Delivered nominal |
| 10 | 3.804901 | 93.359375% | Additional converter-front clipping |
| 20 | 3.823452 | 45.3125% | Severe modeled front clipping / native aim-limit sensitivity |
| 30 | 3.850810 | 0.78125% | Corner nearly lost; at f/8 and f/11 no sampled corner transmission |

Large-gap native `noBracket` failures are retained separately from direct clipping. These are failed/blocked native aims, not calibrated physical transmission fractions. The table reports accepted sample weight only. It does not establish exact UR-E4 spacing from the optical outcome or claim the entire 2–30 mm interval is usable. The final model exposes only 5 mm; no gap slider, zoom interpolation or solved alternative focus positions are included as production states.

At 5 mm and converter caps scaled to 90%, wide-open corner retained weight is 93.359375%; at 95% and 105% it is 94.53125%. All these cap cases pass native/default geometry and the independent co-radial clearance checks. f/8 passes all sampled corner interior/rim rays across these nominal-gap cap bounds. These tests make the cap dependence visible; actual mechanical vignetting, Fresnel/coating transmission and illumination remain unknown. Stop-area sample weight is not calibrated incident-pupil energy.

## Native verification and custody

`verify.mjs` exercises actual `validateDraft`, `importJson`, `exportJson`, `exportDataTs`, storage restore/reopen, `prepareRuntimeState`, `solveChiefRay`, `prepareAimedPupilLaunchForState` and `prepareAimedPupilTrace`. Strict TS checking passes. Reopen preserves the model; unsupported focus/zoom controls leave the same coordinates. The required `closeFocusM=1e15` is an unused infinity-only compatibility scalar, not a finite distance claim.

Across **107,520 pupil samples**, independent Newton/asphere/Snell tracing agrees with native success/failure admission and image coordinates for transmitted rays to **1.185e-12 mm**. Native failure reasons and independent clipping details are logged separately. Independent near-axis Snell finite differences reproduce ABCD for every tested gap/cap case. Default geometry validation passes, minimum independent co-radial separation **0.100 mm**, no override or trimming. Both literal source matrices and solved states remain replayable.

This is a source-pinned native data/import/trace qualification, not browser desktop/mobile GUI QA or a public catalog integration. Ron authorized the modeled interface/focus estimates for the next batch. It is eligible as this **scoped modeled pairing**, with the limitations visible in title/subtitle/specs/focus description and this analysis. It must not be relabeled exact production registration, calibrated illumination, AF travel or a full camera range. No PR/push, deployment, public upload or direct delivery to Ron occurred.

## Patent Reference and Design Identification

**Patent:** US 4,231,636 A  
**Title:** Variable field curvature lens system  
**Filed:** July 19, 1978; priority September 20, 1975  
**Granted:** November 4, 1980  
**Inventor:** Haruo Abe  
**Assignee:** Minolta Camera Co., Ltd.  
**Example details:** Table 1, physical PDF9–10 / printed columns4–5. Uniform ×40 scaling of normalized radii and distances; neutral settings only.

This is a private v2 scoped native release candidate pending parent acceptance: original1975 MC Zoom Rokkor-X40–80mm f/2.8 Gearbox, with MD corroborated to the same manufacturer-drawn geometry, one recipe only. It is a production-correlated powered prescription, not a measured exact factory numerical Rx. The nominal40–80 product title is retained; computed EFLs39.994627/75.213566mm are the actual native design values. No optical values were retuned toward80mm.

Parent recovered the original factory optical/mechanical section in Minolta XK/XE-7/XE-5 brochure K75 597E-A1, physical32/printed30, labeled MC; XG-7 accessory brochure physical20/printed35 labels the identical section MD. MC specifies12/12,58°–30°,1m/.37m and55mmfilter; MD specifies12/12,57°–30°,1m/.37m. The original tele single-scale fit at10 resolved vertices is2.864px RMS over approximately531px, versus54.71px for the wide alternative. An identical drawing is not evidence of exact retail numerical glasses or motion. Parent holds original source binaries and overlays; this executor used its explicit visually verified Table1 transcription and provenance witness, not local PDF/image custody. The fifth index's repeatedN1 label does not merge glass rows: nd1.5714/V52.9 remains L5.

The factory manual's infinity DOF near limits atf/2.8,5.6,22 are wide18.49/9.28/2.42m and tele65.17/32.62/8.35m. Regression H=a/N+b gives slopes51.558916822/182.296532107; with40mm wide anchor, tele75.213760418mm. This strongly corroborates the literal75.213565910mm as Minolta's computational long end, not a measured specimen or permission to correct the signed Rx. Headerf1–2 and product40–80 are nominal here. Regression/CoC context is preserved in OEM_DOF_CORROBORATION.json.

Sources: [US4231636A](https://patents.google.com/patent/US4231636A/en), [original MC factory brochure](https://vintagecameradigest.com/wp-content/uploads/2023/08/xk_xe-opt-2.pdf), [MD factory brochure](https://cameramanuals.org/minolta_pdf/minolta_xg-7-accessories.pdf), [Minolta40–80 manual](https://www.pacificrimcamera.com/rl/00227/00227.pdf), [exact MD specimen review](https://mikeeckman.com/2024/08/minolta-md-zoom-rokkor-x-40-80mm-f-2-8/). Parent official PDF SHA2569cf277b87aa762be0aa8e50094fac0874148de5798fa7d2c07966a2839acfa15. Earlier direct downloads were blocked; they were not retried or bypassed. No original binary is claimed included.

## Optical Architecture

Twelve spherical air-spaced singlets in twelve physical groups, arranged as positive frontI(R1–6), negative variatorII(R7–12), positive compensator/relayIII(R13–24). No baffles, optical trims, added filters or aspheres. NeutralD18=.2642 andD22=.0312 remain exact before scaling. The inferred diaphragm splitsD12 without changing its sum. The signed source glass and every signed internal spacing are unchanged fromv1.

## Element-by-Element Analysis

These standalone thick-singlet EFLs are derived d-line properties, not measured retail quantities.

| Element | nd | Vd | EFL mm |
|---|---:|---:|---:|
| L1 | 1.8052 | 25.4 | -201.144832 |
| L2 | 1.5168 | 64.0 | 150.300940 |
| L3 | 1.5168 | 64.0 | 124.839350 |
| L4 | 1.6783 | 49.1 | -55.408480 |
| L5 | 1.5714 | 52.9 | -35.390369 |
| L6 | 1.8052 | 25.4 | 51.035359 |
| L7 | 1.6935 | 51.7 | 48.288230 |
| L8 | 1.6587 | 57.1 | 50.646696 |
| L9 | 1.6889 | 31.1 | -25.188436 |
| L10 | 1.6583 | 53.4 | 61.966775 |
| L11 | 1.7569 | 29.7 | -62.768700 |
| L12 | 1.6910 | 54.8 | 46.241938 |

## Glass Analysis

Only signed nd/Vd coordinates are used. No foundry, melt, modern glass equivalent or measured spectral identity is asserted. Tests here use the authored helium-d indices; no broadband/photopic or APO performance is qualified. Glass/media assignment remains twelve alternating glass/air pairs, with no cemented interfaces.

## Focus and Zoom Mechanism

Only the two signed neutral infinity endpoints are authored. D6=.0307/.5545 andD12=.7141/.0712 are absolute source vertex distances, not travel. Zoom movesII imageward20.952mm andIII objectward4.764mm withI fixed. Powered tracks96.612/91.848mm reproduce Gaussian image stations136.511581597/136.507810449mm. Nod24 is printed. HeaderBF1.0–1.1 is retained as nominal40–44mm; actual derived Gaussian BFL39.899581597/44.659810449mm remains distinct.

The fixed film plane is the unchangedv1 compromisez136.509696023mm. Active derived final gaps39.897696023/44.661696023mm leave Gaussian residuals±1.885574µm. No per-field, per-aperture or hidden sensor refocus. No radius, index or source spacing correction. The source's±.02VFC states and retail .37m close-up/1m normal MFD are not modeled. Duplicate infinity focus rows and closeFocusM1e10 are a schema sentinel, not a finite range. Zoomstep1 exposes two anchors; arbitrary API/interpolated intermediate inputs are unqualified. No factory cam or macro movement is invented.

## Aperture and Semi-Diameter Inference

Factory marks in d12 and aperture assembly mounting at the front of the rear block support a rear-group-referenced iris hypothesis, but provide no calibrated plane or diameter. V2 retains thev1 estimate1mm beforeR13, attached toIII. D12 remains literal. ParaxialF/2.8 control infers stop radii10.690295/11.296129mm; this is not a measured production iris schedule. Real axial rim-ray NA corresponds tof/2.806285/f/2.828469. f/22 control is added from the factory manual; it is a stop-down control, not a new source state.

V1's rims cut the wide chief atR7(height14.5606 versus14mm cap), so shrinking the iris alone cannot recover the edge. V2 uses the smallest0.1mm paired radii retainingv1 and covering the tested axialf/2.8 and dense full-framef/8 envelopes with at least0.05mm sampling margin. Clear radii are estimates, not measured mechanical bores. No image-brightness fit, arbitrary cap optimizer, baffle/cutout workaround or gap-sag override was used. Front26.3mm remains below the nominal55mm filter-thread radius27.5mm, which is plausibility evidence only, not a measured clear opening.

| Glass pair | V1 radius mm | V2 radius mm | Maximum tested radius mm | Margin mm |
|---|---:|---:|---:|---:|
| L1 | 26.0 | 26.3 | 26.226724 | 0.073276 |
| L2 | 26.0 | 26.0 | 24.742926 | 1.257074 |
| L3 | 23.0 | 23.0 | 20.939053 | 2.060947 |
| L4 | 14.0 | 17.0 | 16.918906 | 0.081094 |
| L5 | 14.0 | 14.2 | 14.059373 | 0.140627 |
| L6 | 15.0 | 15.0 | 13.140878 | 1.859122 |
| L7 | 13.5 | 13.5 | 11.688078 | 1.811922 |
| L8 | 13.5 | 13.5 | 11.277602 | 2.222398 |
| L9 | 12.0 | 12.0 | 10.761167 | 1.238833 |
| L10 | 13.0 | 13.0 | 12.573538 | 0.426462 |
| L11 | 12.0 | 13.6 | 13.512382 | 0.087618 |
| L12 | 14.0 | 15.4 | 15.264211 | 0.135789 |

Default native geometry passes without override or hidden cap reduction. Independent sphere-sag checks include every singlet edge and every co-radial pair of distinct glass bodies at both anchors. Minimum edge thickness0.314286mm and minimum glass-pair separation0.096mm remain positive. Native compiled caps equal authored caps. Cap margins cover numerical sampling, not manufacturing tolerances or a proof over all continuous parameters.

## Field, Pupil and Performance Scope

The format remains24×36mm; there is no cropped substitute. Actual21.633308mm corner radius requires half-angles30.459062°wide/15.781556°tele in this fixed-plane model. These ordinary calculated frame-corner tests extend beyond the factory's nominal MC58°/30° and MD57°/30° full angles, and beyond patent59°/29.5°. They are not an OEM-verified extra angular field. At the source tele14.75°half angle chief radius20.139014mm has+1.702% distortion; atfactory15°half it is20.502663mm with+1.733%. Source wide29.5°half gives20.975455mm with−7.303%. Do not silently replace one angle convention with another.

Native pupil aiming/tracing and independent exact-sphere Snell propagation agree. No successes are accepted if the independent path fails. Full-framef/8 coverage samples33 signed radial fields per endpoint,576 uniform stop-area samples plus256 rim probes per field: all pass. The high-resolution report uses4096 weighted samples plus128 zero-weight rim probes at each reported field/aperture. It also testsf/22. This is numerical pupil support, not calibrated relative illumination: pupil Jacobian, field obliquity, coating/transmission, actual barrel and mechanical bores remain unmeasured.

| State | Field | f-number | Retained stop area | Rim probes passed | Fixed-plane D80 µm |
|---|---|---:|---:|---:|---:|
| Wide | Axis | 2.8 | 100.000% | 128/128 | 58.213 |
| Wide | Published edge | 2.8 | 43.408% | 12/128 | 114.615 |
| Wide | Frame corner | 2.8 | 35.400% | 8/128 | 167.274 |
| Wide | Axis | 5.6 | 100.000% | 128/128 | 18.752 |
| Wide | Published edge | 5.6 | 92.896% | 78/128 | 44.992 |
| Wide | Frame corner | 5.6 | 81.738% | 60/128 | 86.226 |
| Wide | Axis | 8 | 100.000% | 128/128 | 6.862 |
| Wide | Published edge | 8 | 100.000% | 128/128 | 25.521 |
| Wide | Frame corner | 8 | 100.000% | 128/128 | 67.369 |
| Tele | Axis | 2.8 | 100.000% | 128/128 | 35.410 |
| Tele | Published edge | 2.8 | 58.569% | 20/128 | 147.034 |
| Tele | Frame corner | 2.8 | 45.312% | 12/128 | 260.382 |
| Tele | Axis | 5.6 | 100.000% | 128/128 | 10.975 |
| Tele | Published edge | 5.6 | 100.000% | 128/128 | 61.503 |
| Tele | Frame corner | 5.6 | 95.190% | 92/128 | 171.903 |
| Tele | Axis | 8 | 100.000% | 128/128 | 4.506 |
| Tele | Published edge | 8 | 100.000% | 128/128 | 40.500 |
| Tele | Frame corner | 8 | 100.000% | 128/128 | 127.329 |

The published tele edge and the factory-nominal15°half-field both clear atf/5.6; its computed full-frame corner has about95% stop-area support and some rim loss. Wide clears atf/8. Both endpoints' full-framef/8 rim tests pass. This follows the qualitative direction of [Furutsu's retail MD series](https://photoofthelife.blogspot.com/2025/06/minolta-md-zoom-rokkor-x-40-80mm-f28.html): wide falloff clears byf/8, mildertele byf/5.6. The one-metre half-moon bokeh photograph is not an infinity pupil measurement. [Lensrentals MC bench/teardown](https://www.lensrentals.com/blog/2017/09/the-minolta-40-80mm-f2-8-gearbox-zoom-the-clockwork-lens/) has an improvised-mount confound. Neither observation calibrates these percentages or establishes exact clear apertures.

Material integration notes: wide-open pupil loss remains; telef/5.6 frame corner is partially clipped; fixed-plane frame-corner blur is larger than at the source angles, particularly tele. D80/conditional geometric MTF do not establish factory sharpness. BENCH reports sagittal/tangential geometric Fourier MTF10/20/40lp/mm from retained d-line rays, excluding diffraction and broadband effects. No focus shift was applied to improve the numbers. These are disclosed model limitations, not hidden by field trim or a performance claim.

## Validation and Integration Notes

Current testable checkout7234135d4c70499e81895cec3b788e4f327fa7af and its controlling spec were used; earlier1f3dd9d was unavailable. Actual BuilderEditor.importJson, LensBuilderPage.validateDraft, buildLens, exportJson/exportDataTs and autosave restore paths pass in the native harness. Standard catalog TypeScript import typechecks virtually without writing the repository. Direct traces use the same native aim/trace entry points as analyses. Four maintained suites passed223tests. No per-lens repository test, engine default or catalog change.

Desktop/mobile visual browser checks remain deferred to integration and are not claimed passed; under the user's explicit instruction they do not automatically block this otherwise scoped candidate. The file stays hidden/private pending parent acceptance. Install only this singlev2 recipe, not the heldv1 andv2 together. V1 bytes and its private Library archive remain unchanged. No public release, push, PR, website upload or direct shipment to Ron occurred. Parent owns original-source/overlay merge and final acceptance.

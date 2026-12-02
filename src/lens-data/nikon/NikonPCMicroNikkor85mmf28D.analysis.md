# Nikon PC Micro-Nikkor 85mm f/2.8D (1999)

## Patent reference and design identification

**Patent:** JP4395913B2, with JP2000292689A publication family.
**Filed / priority:** 1999-04-07.
**Granted:** 2010-01-13; A publication 2000-10-20.
**Inventor:** Mori (毛利 元壽; given-name romanization not asserted).
**Applicant:** Nikon Corporation.
**Title:** Short-range correction objective lens (近距離補正型対物レンズ).
**Example details:** Table2, granted first embodiment, Figure4; physicalp7 numerical table andp11 figure. No linear scaling.

The model is the original September1999 PC Micro-Nikkor85mm f/2.8D, not later PC-E. Production association is a parent-verified independent OEM optical overlay, not a measured factory prescription. The genuine Nikon brochure's exact D cross-section supports six elements/five groups. Parent fixed-near held-out T1/T2/T3 errors4.488/1.474/2.848px per270px span; independent robust registration1.407px forT2 vs4.470/2.765. These metrics are parent evidence, not new local pixel measurements. Best-fit near gap differs by approximately1.10mm from the signed1:2 pose. Its sign was not supplied here; no correction was inferred or applied. The literal signed gap remains authoritative for this patent reconstruction.

Parent and an independent verifier directly read authenticated nativep7; original149530bytes SHA256 `3e90de95daf7d9d8489a156aae99194f46c1b2120e42d07f766b85859d089617`. This explicit transcription resolved the earlier intake hold. Original bytes and OEM figure remain in parent custody; direct local download returned403 and web screenshots exposed no image bytes. This archive includes exact transcription and provenance, not the original PDF or a claim of local pixel custody. Public original text independently confirms Table2/first embodiment/Fig4 numbering.

Current-main pin `9d7e84f484cc7c3d31a53b2f1c4356f2ee63c24a`. Numerical/global-scale and identity/family dedup across1265 lens/teleconverter files found no equivalent or import failures. Exact project/private-filename/PR checks found none; opaque private ZIPs were not exhaustively opened. No tracked source changes or catalogue integration.

## Optical architecture

Six spherical elements/five groups: three singlets before the literal iris, a cemented doublet and a final positive meniscus behind it. SourceR8 is the glass/glass seam. Native surfaces1–6,STO,7–11 retain this physical numbering; raw JSON stores explicit source labels to distinguish the inserted stop row from numbered powered surfaces. No baffle, fictitious flat glass, asphere or omitted powered interface.

LiteralR6-to-stopD1 is6.07mm infinity /15.63mm near. Stop-to-R7 stays exactly5mm; total intergroup air11.07/20.63mm. No stop relocation was estimated. Only its diameter and physical clear radii are inferred.

## Glass materials and estimates

Raw d-line n/V pairs, element order:1.71300/53.93;1.69350/53.75;1.61293/36.98;1.69895/30.04;1.74442/49.52;1.76684/46.80. No named melts, production-stock identity, measured transmission or exact partial-dispersion data are claimed. Ordinary native Abbe-based spectral interpolation is an approximation. Quantitative qualification here uses587.5618nm d-line.

Estimated clear semidiameters in source-surface order:23.5,23.5,22,22,14.7,14.7; afterstop19,24,24,20.5,20.5mm. They are conservative physical model estimates checked against sphere domains, positive edge thickness and co-radial spacing, not read from factory aperture dimensions. Full-open inferred iris radius11.337945553mm is calibrated to source f/2.84 entrance cone at infinity. Marketing f/2.8 remains separate. No radius or index was altered to fit the drawing or imaging tests.

Default native geometry guards pass, no local or global override. Minimum independently sampled co-radial clearance0.081670529mm at front element rim, zero render trim; minimum full-aperture axial cap margin1.618584494mm. Geometry is sampled through native internal interpolation for safety, but those intermediate positions are not qualified as production focus settings. Small clearance is a property of estimated rims, not a manufacturing tolerance claim.

## Focus states, datums and limitations

The table prints85.02mm, f/2.84 and nearest−1/2. Literal reduced-angle calculation gives infinityEFL85.304632680mm andBFL68.947468271mm. EFL differs+0.284632680mm (~0.335%) from the printed heading. The cause is unresolved; no source dimension, index or scaling was changed.

Final image gap is blank in the table. Infinity image gap is therefore calculated GaussianBFL, not a signed/factory last-vertex datum. At near, literal15.63mmD1 with signed−0.5 magnification determines calculated image gap111.396193510mm, object-to-front232.066873058mm and object-to-film393.293066567mm. Near lens EFL89.421516065mm; its66.685435477mm infinityBFL is NOT the finite image gap.

With one common film atZ0, infinity front/rear vertices are−109.217468271/−68.947468271mm, near−161.226193510/−111.396193510mm. Calculated objectward movements52.008725239/42.448725239mm, ratio0.816184689, close to the source's rounded0.82. This is an optical reconstruction, not measured retail cam or physical principal datum. Retail0.39m is metadata; the calculated393.293mm endpoint is not tuned to390mm.

Native sourceMagnification uses1/2 with its schema-required first-surface distance232.066873058mm, explicitly calculated; runtime closeFocusM uses calculated object-to-film0.393293066567m. Native conjugate audit is consistent, magnification−0.5 and zero paraxial residual to numerical precision. No measured finite distance is invented.

Only two source operating anchors are exposed: focus.step1. Native mathematical interpolation still exists internally, but it is neither an observed factory law nor claimed validated focus performance. No interpolated or retail-range endpoints were added. No maximum tilt/shift/rotation, decenter, mechanical bore or shifted-frame certification is simulated. Stock native file is centered24×36mm.

## Ray, field and sharpness validation

Forty source-anchor d-line pupil cases cover image radii0,10.81665,21.633307653mm (exact36×24corner) and30mm at f/2.84,4,8,16,45,448 stop-lattice rays percase. Eight supplemental cases cover exact negativecorner and14.25degree OEM half-angle at full aperture/f8. Native and analytic-sphere/vector-Snell results agree within1.066e-13mm; no unexplained in-beam failures. All full-aperture axial bundles and explicit marginal rays pass.

Full-frame corner chief angles are14.209601893deg infinity and10.580353416deg near, solved to actual image height, not ideal rectilinear substitution. Full-aperture weighted stop-area retention:100%axis;97.3214%/92.8571%corner infinity/near. EstimatedR5 rim causes modest clipping; f/4 and slower tested corner pupils fully pass. Retention is geometric, model-dependent and excludes Fresnel, cos4, coating and measured illumination. Exact14.25deg infinity retains97.3214%; same-angle near86.6071% is a separate diagnostic, not a retail finite-field statement. Negativecorner results are symmetric.

D80 at the unchanged derived planes (µm):

| State | Aperture control | Axis | Exact36×24corner | Corner retention |
|---|---:|---:|---:|---:|
| Infinity |2.84|29.271|45.368|97.321%|
| Infinity |4|20.095|31.834|100%|
| Infinity |8|3.301|20.850|100%|
|1:2|2.84|38.230|47.426|92.857%|
|1:2|4|33.853|42.539|100%|
|1:2|8|6.272|15.064|100%|

Near real-ray working f-number4.226046 vs paraxial4.208112 with the same physical full-open iris; the control2.84 is the infinity nominal, not a near effective f/2.84 claim. Geometric best-RMS axial shifts−0.085759/−0.123538mm infinity/near are diagnostics only, not applied refocusing or image-plane replacements.

Thirty-millimetre image radius was tested separately because the patent discusses broad image height. Full-aperture infinity/near D80158.980/51.678µm, retained92.411/85.268%; f/8D8018.343/20.037µm. This is not certification of maximal retail shift or a mechanically unobstructed60mm image circle. The full-open broad-field weakness remains visible; no field trim or aperture constriction hides it.

Native geometric d-line MTF, design focus,10/30/50lp/mm, fields0/.7/1, f/2.84and8 at bothanchors: all12fields converge through50lp/mm after targeted finite off-axis128-grid refinement (max changes0.000649/0.002107). No best-focus shift applied. At full aperture axialS/T30 are0.282117infinity and0.163635near; f/8axial0.987125/0.954443. These are calculated residual aberrations, not measured NikonMTF. GeometricMTF/D80 omit diffraction, especially material at f/45. Pointwise verification of the patent's aberration plots was not possible from locally readable pixels; no claim is made that these exact curves have been matched.

## Native entry point and reproducibility

Strict standalone TypeScript and actual V2Builder validator pass. Local actual LensBuilderPage at the recordedpin passed import/persistence/export/reload and lens cross-section rendering at desktop1440×1100 and compact390×844, six endpoint/aperture states each, no NaN, overflow or browser errors. The first browser startup exposed missing generated catalogue metadata; standard external metadata generation plus a temporary `src/generated` symlink in the isolated clone resolved it. No app source changes or remote website upload. No tilt/shift UI QA or hardware operation is claimed.

Two fresh verifier processes replay literal rows/materials, source gap anchors, derived datums/magnification, independent/native ray parity, default geometry, exact TS/JSON equivalence and recorded browser evidence. Archive uses safe relative paths and deterministic metadata; full extraction, CRC, payloadSHA checks and byte-identical rebuild documented separately. Prior source-intakeHOLD and all unrelated frozen artifacts remain preserved.

Recommendation: scoped centered two-anchor production-correlated candidate passes physical/native QA for parent review. Keep the computed-versus-printed EFL disagreement, inferred rims/iris, Gaussian-plane aberrations and lack of maximal-shift/factory-cam evidence visible. It is not exact manufacturing disclosure or unconditional retail-performance certification.

## Primary sources

- https://patentimages.storage.googleapis.com/fa/f6/8f/7bff18bc352570/JP4395913B2.pdf
- https://patents.google.com/patent/JP4395913B2/ja
- https://www.nikonusa.com/fileuploads/pdfs/Nikkor%20lens%20Broch_061017.pdf physicalp15 exactDsection, physicalp16–17specificationtables.

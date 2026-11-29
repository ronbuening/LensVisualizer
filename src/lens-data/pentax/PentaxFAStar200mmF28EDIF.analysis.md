## Patent Reference and Design Identification

**Patent:** US5325234A, *Telephoto lens system*  
**Inventor:** Shuji Yoneyama  
**Assignee:** Asahi Kogaku Kogyo Co., Ltd.  
**Priority:** April 16, 1992, JP H04-96803  
**Filed:** April 9, 1993 (US)  
**Granted:** June 28, 1994  
**Example details:** Example 3, Table 5 prescription and Table 6 focus positions; Figs. 9–12. All dimensions are already millimetres, with no scaling.

This is a scope-limited production-correlated reconstruction of the original 1993 smc PENTAX-FA* 200mm f/2.8 ED [IF]. It is not the delivered FA* Macro 200mm f/4, the 80–200mm zoom, a measured factory prescription or a validation of the full retail focus range.

The parent research gate used the exact [Ricoh factory optical drawing](https://www.ricoh-imaging.co.jp/japan/products/filmcamera/lens/image/construct/t-fa200f28.jpg). A single-scale 16-vertex comparison gave RMS 1.087/0.795/0.617 pixels for Examples 1/2/3. The more useful local discriminator is the R15–R16 air interval: the drawing gives about 7.1 ±0.7 pixels, versus 4.19/4.32/7.55 for the examples. This selects Example 3 in conjunction with the complete topology and contours, not the small global RMS difference alone. Only infinity has independent production-drawing registration; the finite pose remains a signed patent benchmark rather than a separately measured retail mechanical state. The producer retains this as a parent-attested overlay; the factory JPG and the actual registered overlay are not locally included.

The [Pentax owner manual](https://manualmachine.com/pentax/lens/564469-user-manual/), printed pp14/32, independently lists the 77 mm filter, 9 elements/8 groups, 12.5-degree full angle, f/32 minimum aperture and 1.2 m retail closest focus. The parent reports retail maximum magnification 0.20x. Neither the 1.2 m pose nor 0.20x is a signed numerical input here. The nearest modeled pose is approximately 1.399 m at −0.167708x; the native focus endpoint and description deliberately distinguish it from the retail specification.

Primary sources are [US5325234A](https://patents.google.com/patent/US5325234A/en) Tables 5–6, its [original grant](https://patentimages.storage.googleapis.com/a7/c3/1b/274beb552d57e0/US5325234.pdf) physical page 10 / printed columns 5–6, [JP3288746B2](https://patents.google.com/patent/JP3288746B2/ja) paragraphs 0031–0033, and [DE4312448A1](https://patents.google.com/patent/DE4312448A1/de). Japanese publication JPH05297271A is the family alias. The public native-grant text and public HTML tables were checked independently; numerical arrays are included in source.json. Original PDF text extraction has damaged glyphs and is not treated as a pixel witness. In particular the HTML reads D15=5.67 mm whereas the PDF text extractor renders 5.57; the selected 5.67 also reproduces the parent's independently reported 44-micrometre infinity residual. The parent's actual signed-original readback remains the authoritative pixel confirmation, not a claim that fitting optical closure proves a glyph.

The source preflight directories were not mounted here. Direct local requests for the original PDF and Ricoh JPG returned proxy403 and were not repeated. No local original-pixel inspection or ownership of the parent's original binary assets is claimed. Public patent text remains distinct from authenticated binary custody.

## Optical Architecture

Nine spherical elements form eight physical groups: G1a contains four singlets, G1b one positive singlet, moving G2 one cemented doublet, and stationary G3 two air-spaced singlets. G2 moves imageward for closer objects. The cemented interface is R12. R15–R16 is real air and remains 5.67 mm.

The first vertex is z0 and the last z109.01 mm. The image is fixed at z176.51 mm, preserving the published 67.50 mm back space exactly. R14 is stationary at z96.91. G2 starts at z64.83 at infinity and z77.75 at the signed finite pose. D10+D13=29.68 mm throughout.

The numerical table does not specify the physical iris plane or opening. The modeled iris is explicitly inferred within stationary D8, 65% of its 22.85 mm gap after R8: z48.3325 mm. This does not change D8 or introduce refractive power. Its clear opening follows the native paraxial aperture convention. It is not a measured diaphragm, factory iris cam or baffle. Bounds were explored separately; positions too close to a curved glass face do not acquire legitimacy merely because the vertex spacing is positive.

## Element-by-Element Analysis

|Element|Surfaces|Assembly|Form|
|---|---|---|---|
|E1|1–2|G1a|Positive front element|
|E2|3–4|G1a|Positive meniscus, ED identification|
|E3|5–6|G1a|Positive meniscus, ED identification|
|E4|7–8|G1a|Negative meniscus|
|E5|9–10|G1b|Weak positive meniscus|
|E6/E7|11–13|G2|Moving positive/negative cemented pair|
|E8|14–15|G3|Negative meniscus|
|E9|16–17|G3|Rear biconvex positive singlet|

These forms and the patent's power architecture describe the reconstruction; they are not independent measurements of a production specimen.

## Glass Identification and Selection

|Element|n_d|V_d|
|---|---:|---:|
|E1|1.48749|70.2|
|E2|1.49700|81.6|
|E3|1.49700|81.6|
|E4|1.60342|38.0|
|E5|1.48749|70.2|
|E6|1.74950|35.3|
|E7|1.70000|48.1|
|E8|1.80518|25.4|
|E9|1.54072|47.2|

The low-dispersion ED identification agrees with the production association. No foundry, melt, partial dispersion or measured production-glass identity is supplied. All independent numerical and ray tests here use helium d. No polychromatic result is inferred from the n_d/V_d pairs.

## Focus Mechanism

The signed D10/D13 pairs are [4.68,25.00] and [17.60,12.08] mm. They alone determine the two published optical configurations; no signed radius, thickness, glass or image plane has been adjusted.

|Quantity|Source infinity|Signed approximately1.4m pose|
|---|---:|---:|
|Computed EFL mm|194.961108099|171.871536296|
|Physical last-surface-to-film mm|67.500000|67.500000|
|Collimated-input Gaussian BFD mm|67.455965696|38.675790339|
|Solved object-to-first-vertex mm|Infinity input|1222.487689609|
|Solved object-to-film mm|Infinity input|1398.997689609|
|Paraxial finite magnification|Not a finite claim|−0.1677078723|

The published infinity EFL is 194.99 mm; the computed result differs by −0.028892 mm. The Gaussian infinity focus is 44.034 micrometres before the printed plane, and this remains visible in the fixed-plane tests. The collimated-input BFD of the finite configuration is a cardinal diagnostic, not a command to replace its physical 67.50 mm image gap.

The finite native conjugate uses the schema's first-surface reference and rounds the solved distance to 1222.49 mm. This yields magnification −0.167707494 and image residual −0.06498 micrometres, consistent with the signed finite configuration. The 1.4 m description is object-to-film, not first-vertex distance. No retail 1.2 m extrapolation is exposed, and the optical working distance is not presented as a measured front-barrel clearance.

Two-anchor linear native interpolation would introduce about 2.025 mm of intermediate image error. The final model instead has 65 focus rows: the unchanged signed endpoints plus 63 derived compensation samples. Each bounded intermediate D10 is solved against the fixed film and the model's inverse object-distance coordinate; D13 closes the exact sum. The signed infinity residual is carried smoothly to zero at the finite anchor rather than erased. Motion remains monotonic and within the signed bounds. A 1001-point check finds at most 44.135 micrometres image residual, including the deliberately retained infinity residual. This is a calculated focus continuation, not factory cam data or a factory finite-range certification. Only the signed finite endpoint supplies a certified native finite conjugate.

## Geometry and Aperture Estimates

The inferred glass semidiameters S1–17 are [36.5,36.5,33.5,33.5,31,26,25.8,24,23,23,19,19,19,22,22,19.5,19.5] mm. The estimated 73 mm front clear diameter remains below the documented 77 mm filter thread, a plausibility bound rather than a measured bore.

The first conservative trial passed default geometry but clipped the nominal f/2.8 axial bundle at S7. An inferred S7 cap of 25.8 mm retains the whole sampled axial pupil; the traced infinity axial floor there is approximately 25.7916 mm. The corresponding signed R6/R7 gap has 1.253545 mm combined sag in a 1.320 mm vertex interval. Its required intrusion fraction is 0.94965555, leaving 0.06645467 mm of independently checked positive co-radial separation. Thus the final file uses the smallest convenient staged per-model allowance, checks.gapSagFrac=0.95. The native default is 0.90 and is unchanged. No radius, spacing, curvature, optical trim or global validation code changed. This estimate has a narrow margin and must not be called a measured factory rim or manufacturing tolerance.

The nominal aperture control is f/2.8. At full opening, real axial marginal-NA f-numbers are about 2.86917 at infinity and 3.16581 at the finite pose; the paraxial finite working f-number is about 3.11098. These are different conventions, not an independently measured physical iris diameter. f/4, f/5.6, f/8, f/11, f/16, f/22 and the documented f/32 control are included.

## Numerical Validation and Limits

The private checkout is pinned to 1f3dd9d300bb9d9258bde3b08ba02adea2235ffa. Exact family/name checks and a scale-normalized full 17-radius sequence comparison across 1224 native files found no equivalent. The live Pentax K index also lacked this exact prime. Existing FA80–200 f/2.8, A* macro and the delivered FA* f/4 macro are distinct. Unmounted historical archives are not claimed as an exhaustive numerical scan.

Native canonical validation, ingest/export/reingest, virtual catalog-path TypeScript checking, runtime construction, Lens Builder JSON parsing/draft validation/persistence reload and finite-conjugate validation pass. The minimum sampled true separation across source and derived states is 66.45 micrometres. Stationary datum drift is below 3e−14 mm. Four relevant native test files pass, 82 tests. Desktop/mobile browser interaction has not been tested; integration QA is deferred, not claimed passed.

Independent analytic sphere intersections and vector Snell refraction agree with native pupil-aimed image intercepts to sub-picometre numerical precision. Testing includes signed ±6.3-degree infinity fields, the actual 36×24 mm format corner, both signs and finite actual-chief corner solves. No hidden field reduction is authored. The native infinity format-corner resolver reaches approximately 6.34861 degrees, slightly beyond the signed 6.3-degree example half field; it is separately documented rather than represented as the patent's stated field.

At full nominal opening, 32-ring weighted-pupil tests retain all axial samples and approximately 70.57% of the infinity edge pupil and 86.59% at the finite paraxial corner target. At f/8 and f/16, all sampled pupils pass those targets. These are geometric stop-area fractions under inferred caps, not measured relative illumination. They do not include entrance-pupil Jacobian, obliquity, Fresnel or coating transmission corrections. The exact real-chief finite corner has radius21.63330765 mm, object height about127.74764 mm and angle5.96564 degrees; its separate 8-ring report retains87.5% at f/2.8 and100% at f/8/16. Sampling convergence and target definitions are preserved in the evidence.

Fixed-plane D80 is approximately27.64 micrometres on axis and17.76 at the infinity corner at f/2.8; at the finite pose, about62.68 on axis and66.99 at the paraxial corner target. The wide-open finite result is materially softer than stopped down and is not disguised by a best-focus shift. The native audit's separately reported real-ray best-focus diagnostic is about−0.237 mm from the finite source plane; it is not applied to the model. All reported MTF uses the literal design plane, no automatic focus shift. Native geometric MTF at10/20/40 lp/mm converges with zero unknown flux at tested axis/half/corner fields for f/2.8,4,8,16,32. Geometric MTF excludes diffraction, particularly consequential at f/32, and is not factory or polychromatic MTF.

Disposition: a scoped private native production-correlated candidate for independent parent readback. It is not a full-retail-range, manufacturing, measured-illumination or browser-certified release. Parent original-pixel custody and final source/overlay readback remain separate from this producer's reproducible native numerical result.

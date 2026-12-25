## Patent Reference and Design Identification

**Patent:** US20070236805A1, Objective lens  
**Filed:** March6,2007; priority September7,2004  
**Published:** October11,2007  
**Inventors:** Juergen Klein, Juergen Noffke, Dietmar Gaengler  
**Assignee:** Carl Zeiss AG  
**Example details:** ¶0048–0054, Fig4A/B; signed infinity table and S12 polynomial.

This is a provisional production-associated representation of the ARRI/ZEISS Sonnar Master Prime100mm T1.3. The numerical example has twelve elements in ten optical components. Its independently reproduced entrance pupil is57.2753mm ahead of the image plane, close to ARRI's57.2mm. The native designer Fig31 in V.Blahnik's2014 ZEISS paper matches the signed infinity structure:17 internal axial landmarks, with only the first and last powered vertices registered, have0.492px RMS error. The separately held-out image plane agrees within0.076px. This supports the association without establishing exact production glass melts, clear apertures or manufacturing dimensions.

The model retains the source99.797mm nominal design and40.123mm back focus. Literal matrix values are99.79494mm and40.12213mm. Geometrical f/1.2 is distinct from marketed transmission T1.3; no transmission correction or T-stop calibration is modeled. Native coverage is ANSI Super35,31.14mm diagonal.

## Overall Optical Architecture

The source has four functional groups. The first two comprise the first four lenses and are stationary in the described focusing mechanism. A positive/negative pair before the iris and the compound group behind it provide differential internal focusing. Two cemented contacts occur at source S16 and S21. The source S14 main iris lies in air before the rear compound group. S12 on the sixth lens is aspheric.

Only the signed infinity configuration is enabled. The source signs finite magnifications and focal lengths but not numerical group gaps. The modeled glass sequence, spacings and image plane are preserved; clear rims and iris size are estimates. No filter or sensor plate is specified or added.

## Element-by-Element Analysis

### L1 — Negative front lens

nd=1.54075, νd=47.23. Glass: unidentified source medium. S2/S3 form the front negative component of groupI.

### L2 — Positive biconvex lens

nd=1.61803, νd=63.33. Glass: unidentified source medium. S4/S5 complete the first functional group. Isolated glass powers are not separately signed.

### L3 — Positive meniscus

nd=1.43876, νd=94.99. Glass: unidentified very-low-dispersion source medium. S6/S7 begin groupII; no named fluorite or supplier identity is inferred solely from these two numbers.

### L4 — Negative meniscus

nd=1.80527, νd=25.42. Glass: unidentified high-index, high-dispersion source medium. S8/S9 balance the preceding low-dispersion positive lens within groupII.

### L5 — Positive meniscus

nd=1.75704, νd=47.82. Glass: unidentified source medium. S10/S11 begin the front movable group in the patent's focusing description.

### L6 — Aspheric negative lens

nd=1.61344, νd=44.29. Glass: unidentified source medium. S12/S13 complete the front movable pair. S12 supplies the signed higher-order correction before the iris.

### L7/L8 — Cemented negative/positive pair

L7:nd=1.61344, νd=44.29. L8:nd=1.69104, νd=54.82. Glasses: unidentified source media. The common S16 interface is retained; the components are not replaced by an air gap or a single equivalent lens.

### L9 — Positive biconvex lens

nd=1.69104, νd=54.82. Glass: unidentified source medium. S18/S19 follow the first cemented rear pair.

### L10/L11 — Cemented positive/negative pair

L10:nd=1.60303, νd=65.44. L11:nd=1.65416, νd=39.63. Glasses: unidentified source media. S21 is the common cemented boundary. The dispersion difference contributes to chromatic balancing, but no partial-dispersion or measured production chromatic result is asserted.

### L12 — Final positive meniscus

nd=1.49702, νd=81.54. Glass: unidentified low-dispersion source medium. S23/S24 terminate the prescription before the signed40.123mm image gap. The designer diagram shows this element stationary during near focusing; the patent's prose and numerical group boundaries should not be converted into an invented finite cam.

## Glass Identification and Selection

All twelve Nd/νd pairs remain anonymous source media at the helium d line. L3 and L12 have high Abbe numbers, while L4 supplies a high-dispersion counterpart. The two cemented pairs retain their different media. No catalog equivalent, supplier, melt or secondary-spectrum data are invented. Reference-wavelength performance is supported; broadband photopic MTF is unavailable without independent partial dispersion.

## Focus Mechanism

The patent describes differential internal group movement to reduce breathing and signs finite beta/EFL values. An inferred two-group reconstruction can match those first-order values and a near total distance around0.990m, but its pupil variation does not reproduce the independent designer's near-focus table. Consequently the model exposes infinity only. ARRI's1.00m/1:8.9 specifications remain context, not enabled model states.

## Aspherical Surfaces

Source S12 uses a spherical base with an even polynomial in radial height. The standard representation has K=0 and A4=8.669e−7,A6=9.230e−11,A8=2.783e−14,A10=−9.209e−16,A12=1.576e−18,A14=−8.587e−22, in millimetre units. All orders are retained. The source provides no numerical aspheric performance target to optimize against; no coefficient was adjusted.

## Scope and Performance Limits

Estimated clear rims reproduce the approximate designer section and retain positive physical geometry. Some marginal rays are physically clipped, including at the nominal open aperture. The admitted axial cone corresponds to about f/1.209, consistent with f/1.2 at the stated precision. Discrete pupil samples are not relative illumination or photographic EV.

At the signed image plane, d-line diffraction MTF converges through40lp/mm across the native field at f1.2,f2.8 andf8. At f1.2, center10/20/40lp/mm is approximately.969/.925/.878. At the S35 edge the corresponding sagittal values are.765/.498/.048 and tangential values.888/.647/.213. The weak high-frequency field result is retained. These are simulation results for the representative prescription, not measured ARRI production MTF. No image-plane refocus or performance tuning was applied.

Sources: [original patent](https://patents.google.com/patent/US20070236805A1/en), [ZEISS designer paper](https://lenspire.zeiss.com/photo/app/uploads/2022/02/technical-article-about-the-irradiance-and-apertures-of-camera-lenses.pdf), [ARRI technical data](https://www.arri.com/en/cine-lenses/arri-zeiss-fujinon-lenses/master-primes/master-primes/arri-master-prime-technical-data).

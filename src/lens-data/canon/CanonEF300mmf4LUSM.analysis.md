## Patent Reference and Design Identification

**Patent:** JP2812005B2, telephoto lens; application family JPH0527164A  
**Filed:** 1991-07-17  
**Granted:** 1998-10-15  
**Inventor:** Tsunefumi Tanaka (田中常文)  
**Applicant:** Canon Inc.  
**Example details:** Numerical Example1, native physical pp3–4; no scaling.

This is a private production-correlated reconstruction of the original December1991 EF300mm f/4L USM NON-IS. It is not the later IS design. The authorized research lane visually verified all original JPO table glyphs; local original PDF custody is not claimed. [Official source record](https://www.j-platpat.inpit.go.jp/c1801/PU/JP-2812005/15/en), [indexed primary narrative](https://patents.google.com/patent/JP2812005B2/en), [Canon model ef305](https://global.canon/en/c-museum/product/ef305.html), [Canon C21-8342 service](https://cfargo.com/pdf/Canon/EF%20300%204.0%20L.pdf#page=7).

The parent supplied the independent exact-service production comparison: seven powered glasses/six groups and cemented rear CY1-2740 agree with Example1. The approximately22px production rear section compares with23.68px for Example1 and33.58px for Example2, which also has an incompatible2mm rear air gap. Eight held-out front/middle landmarks give1.46px RMS. These are parental overlay measurements, not local remeasurements or factory tolerances. The service cut is near focus; its observational rear imageward shift≈17.8mm supports, but does not dimension, the calculated17.6122mm below. Original overlay/source images remain with parent.

The marketed8/7 count includes an unpowered front protector. This baseline deliberately contains the literal7/6 powered core; it is not the complete as-built assembly. The separate EstimatedProtector pair is the same lens with a disclosed hypothetical plate, not a second catalog model. Current pin fb0e8214bd64635e9cb36e06bd35fc0c7b386025 numeric-radius dedup1263files found zero matches/errors. Parent separately cleared live/openPR/private inventories. No catalog/source edits were made.

## Optical Architecture

Three optical units have positive, positive, negative power. E1–E3 form the front collector/corrector; E4/E5 form the positive middle unit; the E6/E7 cemented negative rear unit moves imageward for near focus. All powered surfaces are spherical. Stop R11 is signed and lies2mm ahead ofR12 at infinity. Its modeled axial station remains fixed while the rear cell translates; this follows the declared optical movement and is not a measured carrier model. No IS, baffle, flare cut or extra powered surface is invented.

The header prints f294.83mm, f/4 and full field8.3°. Exact literal d-line matrix gives EFL295.0494174mm, a0.2194mm/.0744% difference from the printed focal number. Neither radii nor scale was adjusted to force300mm. No BFL is printed: calculated121.2599806mm fromR14 and122.4mm track place the reference sensor243.6599806mm behindR1. This is an optical datum, not measured flange registration.

## Element-by-Element Analysis

| Element | Source surfaces | Shape/role | nd / Vd |
|---|---|---|---|
| E1 | R1–R2 | Biconvex low-dispersion front collector |1.49700 /81.6|
| E2 | R3–R4 | Positive meniscus in front unit |1.48749 /70.2|
| E3 | R5–R6 | Biconcave high-index correction |1.80610 /41.0|
| E4 | R7–R8 | Positive meniscus, middle unit |1.49700 /81.6|
| E5 | R9–R10 | Negative meniscus, middle-unit correction |1.61484 /51.2|
| E6 | R12–R13 | Positive member of rear cemented cell |1.80518 /25.4|
| E7 | R13–R14 | Negative member; net rear unit negative |1.62230 /53.2|

These functional descriptions follow first-order power/shape and architecture, not independently measured optimization intent. R13 is the cement seam; it must not be converted into an air gap.

## Glass Identification and Selection

The seven nd/Vd pairs are literal source data, interpreted at the d-line. No production supplier, trade name, melt, spectral transmission or coating prescription is established. High V81.6 and70.2 reflect low-dispersion source materials; no unverified commercial stock is substituted. Tested results are monochromatic d-line. Chromatic diagrams from nd/Vd dispersion modeling are not measured factory performance.

## Focus Mechanism

The patent narrative moves only the negative third unit imageward; source diagrams include a−.15 aberration benchmark but no finite spacing row. The native finite state is instead calculated at the OEM2.5m film-to-object specification, not claimed as signed travel. At fixed sensor, R12–R14 translation+17.6122171mm gives magnification−.129511574, independently agreeing with Canon's rounded.13×. D11 becomes19.6122171mm and last air103.6477636mm. Front and middle powered vertices stay fixed. The object is2256.3400mm ahead of poweredR1; this is not a mechanical front-barrel working distance.

The Builder labels focus by inverse distance. Thirty-three monotonically imageward rear translations are therefore solved at label distances2.5/control metres, preserving exact infinity and2.5m endpoints. These are calculated model samples, not a measured retail cam. Native interpolation over513positions keeps the mechanical sensor fixed and has worst image-plane residual2.2512µm; minimum sampled co-radial clearance0.260mm. No source-certified finite conjugate flags are assigned. No states below2.5m or patent−.15 endpoint are exposed.

The inferred physical iris radius16.4789825mm calibrates the source f/4 paraxial entrance pupil at infinity and stays fixed with focus. Exact marginal d-line NA is.122805 at infinity (geometric1/(2NA)=4.0715) and.113076 at2.5m (4.4218), distinguishing the f/4 label from finite working aperture. These are computed monochromatic values, not physical pupil measurements.

## Apertures, Coverage and Validation

Clear radii are estimates: front38mm is below the77mm filter diameter; powered caps are38/38/36/36/34/34/24/24/22/22/17/17/17mm with the signed stop separately inferred. The initial21mm R9/R10 estimate clipped5/193 axial rays at infinity. Only those paired estimates were increased to22mm; unchanged radii/gaps and default guards remain valid. No trim, cut, geometry override or fictitious baffle was used. The minimum sampled real clearance is the literal.260mm R8–R9 gap.

At infinity, f/4 on-axis193/193 pass, weighted geometric D80=12.97µm at the fixed Gaussian plane; full36×24corner147/193 pass (weighted pupil.7735), D80=19.23µm. At f/8, corner193/193 andD80=11.21µm. The signed4.15° semi-field reaches21.6856mm versus actual frame corner21.6333mm at4.14028°; both are tested, without field trim.

At the calculated2.5m state f/4 axial193/193 pass, D80=25.65µm; corner163/193 (weighted.8533), D80=54.55µm. At f/8 corner193/193, D80=39.82µm. Intermediate .25/.5/.75 focus controls are likewise tested; quantities are in validation-results.json. Estimated front clear aperture causes corner vignetting. Precise illumination is not calibrated factory data; physical pupil weighting uses the launch Jacobian. Geometric D80 excludes diffraction, coating/transmission and detector effects and is not MTF.

Independent exact sphere/Snell and native sequential rays agree on admitted bundles. Native analysis pupil aiming has no unaimed samples and no false rejection of admitted rays; blocked samples are classified mechanical vignetting. Invalid mathematical paths after a cap are not admitted light. Ghosts are disabled. Native Builder import/export/autosave/reload and focus controls passed on desktop1440×1000 and compact390×844. Typecheck and213targeted tests passed. Numerical results replay deterministically. The original source aberration figures have not been independently compared pointwise here; no measured factory MTF or complete as-built performance claim follows.

## Protector Estimate and Limits

The separate EstimatedProtector variant prepends a plane slab with art-estimated4.3mm thickness, provisional nD1.52/V60 and an explicitly assumed2mm rear-toR1 air gap. Only the presence of an unpowered OEM protector is established; thickness, location, opening and material are not exact source data. V60 merely enables a native dispersion placeholder; no spectral claim is made. Its coordinate origin is at the plate front; adding6.3mm before the powered core shifts coordinate labels, not the powered-core-to-sensor mechanical distance.

A27-case sensitivity covers thickness3–5.6mm, nD1.45–1.65 and rear gap2–12mm as engineering bounds, not manufacturing tolerance. Plane-parallel translation in this upstream air leaves ideal infinity EFL/BFL unchanged. Independently solved2.5m rear travel spans17.62020–17.63115mm; nominal17.62484mm gives−.1295946×. Retaining the plate-free travel would instead focus at2501.4711mm, a24.69µm paraxial image-plane difference at2500mm. Nominal native estimate uses its own calculated travel; neither payload changes glass to fit the.13 retail label.

Nominal protector f/4 corner passage is145/193 at infinity and161/193 at2.5m, with first clipping at the estimated plate opening. Bound cases are tested independently/native. No actual rim, plate stock, complete assembly dimensions, factory focus cam or calibrated optical performance is claimed. Both payloads remain private, hidden review candidates for the same production-correlated design; import only the chosen variant, not both as catalog entries.

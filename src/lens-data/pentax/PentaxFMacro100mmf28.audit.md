# Pentax-F 100mm f/2.8 Macro E5 — source-equation finite revision

This is a revision of the already-delivered US4770516A Example5 lens, not a new optical model or a Group08 count. Preserve the original infinity checkpoint and literal-table diagnostic. For integration, replace/review the existing lens; do not add this as a second retail lens. Canonical new payload: PentaxF100Macro_E5_Equation.import.json / .data.ts. ProseSensitivity is a separate diagnostic, not another integration candidate.

## Primary evidence and the unresolved conflict

The original US4770516 PDF was already recovered and checked. In this pass its original PDF page17 (printed3, left column near line20) was rendered and visually inspected: ΔD=m·fI²/f is explicitly printed. The new render is included. This independently corroborates the indexed Japanese JPS62227111A lines146–149 and German DE3710026C2 text; Japanese lines267–273 and German line175 repeat46.09mm for Examples1/2/5. The JP indexed formula has OCR punctuation ambiguity; it was not substituted for an unreadable source image. No JP/DE original near-table image was recovered and no J-PlatPat CAPTCHA retry was attempted. Original US page18/claim8 still print D11near48.087; those literal bytes and the failed near audit remain separately frozen. The new equation/prose pose is an inferred alternative, NOT a proven correction of that table.

Independent reduced-angle matrices of signed E5 surfaces1–11 and the whole lens give fI67.924646724524mm, f100.115353974228mm. Equation travel at m=1 is46.084416121019mm, D11=48.584416121019. This differs from printed prose46.09 by−5.583879µm and from literal D11near48.087 by+.497416121mm. The equation controls only front-to-rear group spacing; all powered radii, glass indices/Abbe numbers, center thicknesses, other air gaps, physical iris and estimated rims remain identical to the delivered infinity draft. Film/back gap47.16mm and rear group are fixed. No lens optimization, glass swap, rim expansion, aperture trim, gap-sag override, image-plane shift or mechanical cam assertion.

## Derived focus convention

129 equation-derived knots use m=i/128, ΔD=m·fI²/f. At each knot, the first-surface object distance for that exact target magnification is solved from the full literal powered matrix; these are inferred conjugates, not signed object-distance data. The focus control uses inverse calculated object-to-film distance. The rear group remains−73.55mm relative to film throughout. Infinity is exactly the previous geometry.

At m=1 the equation pose uses object gap145.466355802mm and object-to-image306.140771923mm. Its paraxial image misses the unchanged film by+4.353091µm; actual focused-plane magnification at the literal film is−.999939285. Printed46.09 travel gives D11=48.590, exact1× object-to-image306.142912536mm and−4.333835µm image error. The literal table remains D11=48.087, actual focused magnification−.989145884 and306.740199244mm. None is represented as measured retail geometry; factory0.31m is a separate nominal constraint.

All256 native conjugate audits (128 finite knots per equation/prose variant) pass the unchanged checker: zero inconsistent/other-reference/ambiguous rows. Maximum offset0.4683 quarter-wave depth units versus limit25; near equation0.1892. The former literal exact1:1 audit still fails29.60>25 and is not erased. A dense513-control-state sweep of the canonical interpolant has maximum absolute defocus4.353091µm, positive/native geometry, zero trim and fixed rear/film. No artificial finite rounding or fabricated printed magnifications: ratio metadata is explicitly equation-derived, exact i:128.

Existing app limitation: finite MTF requires an explicitly documented conjugate knot. At free focus control0.5 (not a knot), MTF honestly reports finite-conjugate-unavailable; geometry and focus still operate. No engine modification to bypass that gate. MTF was actually evaluated at equation m0/.25/.5/.75/1 knots, not silently at unrelated slider fractions.

## Rays, pupils and performance

Both variants each have39,204 nonzero samples across33 control states×3 full-frame image radii×2 nominal apertures. Each has37,945 accepted rays and1,259 explicitly clipped rays, zero failed/unaimed rays; all198 chiefs per variant pass. Independent analytic sphere/plane intersections and vector Snell agree for all75,890 accepted rays, max position error1.32e−13mm. Full canonical Equation raw launches are archived losslessly compressed; prose full raw remains local with hash, every case summary and generator included. No raw subset is described as a full two-variant record.

At equation1×, nominal wide-open passage is186/198 axis,180/198 half-field and163/198 full24×36mm corner. At nominalf8 all198/198 pass at these fields. First losses are at the declared estimated S8–S12 rims, not unexplained intersection failures. No field trimming or cap changes were used.

Keep f-number definitions distinct. Native paraxial working f at1× is4.42474 for the unchanged inferred iris. The full marginal ray is clipped by S10/S11. A bounded surviving-cone search gives radius fraction.9724848 and estimated real cone f4.83707; printed near Fe4.8 is a source comparison, not proof those definitions or the physical factory iris match. At nominalf8 the real working cone is12.7118. Infinity real working cone2.97183 vs nominal/paraxial2.8 (ordinary real-ray/source-aperture distinction), no axial rim clipping. No iris re-tuning to force an f-number.

Wide-open near behavior is soft, and this is not concealed. Canonical1× axial D80=119.084µm, half-field116.006µm, corner110.887µm. At nominalf8 these become20.893/28.063/49.155µm. At30lp/mm near nominal-open d-line diffraction MTF axis .03198, cornerS/T .00102/.06174; nominalf8 axis .60360, corner .25877/.11106. Infinity is unchanged:30lp axis .83853, corner .31081/.37013 atf2.8. These are calculated reference-d-line results, not measured factory MTF or chromatic parity. The source near spherical-aberration plot is retained; no claimed pointwise near-curve match. Native diagnostic axial best-focus offsets−.72899mm open and−.25575mm atf8 are reported in MTF results but are NOT applied to the model. Do not call numerical convergence proof of optical quality or exact retail behavior.

All60 requested MTF fields converge (2 variants×5 conjugate knots×2 apertures×3 fields), with zero failed/unresolved in-beam rays. Strong near aberration remains an explicit qualification; source equation resolves the conjugate failure, not every uncertainty about the real lens.

## Entry-point and integrity checks

Pinned main3a508702fe92c90f19355d39c92224dbaa3b77c8, no tracked repo edits. Strict TypeScript, exact canonical/sensitivity JSON↔TS parity and five scoped project suites/401tests pass. Genuine local desktop1440 and compact390 Lens Builder import, focus0/.5/1 with changed rendered geometry, exact JSON export and reload all pass. No public site import.

Previous delivered checkpoint1NeNB26rjndxlAi_tLQy8BAHPMOB-L4GY remains4,289,882bytes, SHA3ca0a6a70a78d419a368868cbfdac34d2a48781183330832870785bef311ea27. Original canonical infinity and literal diagnostic file hashes were checked unchanged. This task deliberately reuses that exact lens identity: no duplicate search/release credit or Group08 count. The prior production attribution remains provisional without an exact factory powered section; other9/8 examples exist. This revision does not strengthen that production identity claim.

## Disposition

Provisional finite-capable source-equation alternative, infinity through calculated1×, with literal table/prose conflict and near quality/aperture uncertainty prominent. It clears scoped geometry, conjugate, tracing and application acceptance; it does not prove the real Pentax cam, exact production prescription, physical aperture or factory macro quality. Preserve the former infinity-only file and literal-table HOLD as historical evidence. Parent owns replacement/integration decisions. No standalone delivery, public changes, PR/push/merge/deployment or new-lens count.

Sources: https://patents.google.com/patent/US4770516A/en ; https://patents.google.com/patent/JPS62227111A/ja ; https://patents.google.com/patent/DE3710026C2/en .

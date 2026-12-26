## Patent Reference and Design Identification

**Patent:** US 4,717,245\
**Application Number:** 938,445\
**Priority:** JP 60-280060, December 12, 1985\
**Filed:** December 5, 1986\
**Granted:** January 5, 1988\
**Inventor:** Sadatoshi Takahashi\
**Assignee:** Canon Inc.\
**Title:** _High Relative Aperture Gauss Type Lens_\
**Example details:** Numerical Example 2, PDF page 8 / column 5; Figure 2 on PDF page 2, Figure 5 on PDF page 4; certificate of correction on PDF page 10

The current model selects the original's Numerical Example 2 and retains the established uniform scale 0.50008,
from source F = 100 to approximately 50 mm. The existing production association with the EF 50mm f/1.0 L USM
remains inferred; the original does not name that product. Its supporting features are:

1. Eleven elements in nine groups, with two front singlets and two cemented doublets. Example 1 has ten elements;
   Example 3 has an additional rear cemented contact rather than the same nine-group topology.
2. Two aspheric surfaces, on the third element's front and eighth element's rear.
3. Source FNO 1:1.0 and 45.2° full field at normalized F = 100, compatible with the marketed aperture/focal class
   after scaling.

The unchanged prescription, scaling, asphere conversion and retained cap constraints reuse the completed
**2026-09-23** source review. Only the newly resolved shoulders and reproducible
current-runtime wording defects are reopened on **2026-10-30**. Earlier glass relabel dates are preserved in the audit.

## Optical Architecture

The design develops the double-Gauss arrangement by sharing negative power between the two stop-adjacent negative
lenses and additional negative menisci farther from the stop. In the patent's unit numbering, the two front positive
singlets form G1; subsequent units G2–G10 correspond to the remaining elements. Stored element identifiers L1–L11
count the two G1 members separately.

| Unit / elements | Source architecture and role                                                        |
| --------------- | ----------------------------------------------------------------------------------- |
| G1 / L1, L2     | Two positive front menisci collect the large-aperture bundle                        |
| G2–G3 / L3, L4  | Cemented negative/positive menisci; front negative-power sharing and index contrast |
| G4 / L5         | Negative meniscus with its strong concave rear toward the stop                      |
| Stop            | Source R10, equal source D9/D10 = 17.88 mm on each side                             |
| G5–G6 / L6, L7  | Cemented biconcave/biconvex pair behind the stop                                    |
| G7 / L8         | Additional rear negative meniscus with aspheric rear face                           |
| G8 / L9         | Positive meniscus in the converging rear train                                      |
| G9 / L10        | Nearly plano-convex positive element                                                |
| G10 / L11       | Weak final positive meniscus                                                        |

Claim 6 describes the L4–L5 and L7–L8 air spaces as positive-lens forms: their center is thicker than their rim.
The retained 1.250 and 1.575 mm scaled axial gaps therefore narrow outward. The previously documented gap-sag
fraction 0.97 is preserved with its actual 2026-09-23 rationale; no new tolerance relaxation is made to fit shoulders.
The original supplies no filter, rear plate, hybrid resin layer or nonaxial control.

## Element-by-Element Analysis

The following $n_d$ and $\nu_d$ fields keep the printed N/ν pairs, read as d-line (see Glass Identification and
Selection). The patent names no spectral line. Each element's catalog curve is a spectral proxy; supplier, melt and
chemistry stay unspecified.

### L1 — Positive Meniscus, First G1 Member

**Stored $n_d$ = 1.60311, $\nu_d$ = 60.7. Glass: BACD14 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ +278.2 mm at the adopted scale.**

L1 provides weak positive collection at the front of the large bundle. The retained figure-derived 28.6 mm front
clear cap is larger than a simple paraxial pupil radius and remains part of the prior geometric construction model.
No supplier or crown-glass chemistry follows from its numeric pair.

### L2 — Positive Meniscus, Second G1 Member

**Stored $n_d$ = 1.69680, $\nu_d$ = 55.5. Glass: S-LAL14 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ +176.1 mm.**

The second front singlet adds positive power without placing all convergence on the first exposed element.
Its source-scaled radii and existing 26.4/26.0 mm caps remain. Splitting G1 into two elements distinguishes this
example from the ten-element first example.

### L3 — Negative Meniscus, Aspheric Front, First D1 Member

**Stored $n_d$ = 1.51742, $\nu_d$ = 52.4. Glass: S-NSL36 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ −196.9 mm.**

L3 shares the front Gauss negative-power burden with L5. Its lower index relative to cemented L4 participates in the
source's Petzval strategy. The source front asphere is a pure polynomial; the retained osculating-sphere conversion
is detailed below. Grinding, polishing, resin or molding identity is not established by that polynomial.

### L4 — Positive Meniscus, Rear D1 Member

**Stored $n_d$ = 1.88300, $\nu_d$ = 40.8. Glass: S-LAH58 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ +59.2 mm.**

L4 supplies substantial positive power after L3. Its index contrast with L3 is 0.36558, satisfying corrected source
condition (3). The following narrow air space is preserved; its drawing does not justify an opaque cemented land or
an inflated equal-height glass block.

### L5 — Negative Meniscus, Concave Rear Toward Stop

**Stored $n_d$ = 1.51742, $\nu_d$ = 52.4. Glass: S-NSL36 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ −52.1 mm.**

L5 is the front stop-adjacent negative element. Native Figure 2 resolves a short vertical outer stroke on its rear
face. The clear radius stays 18.8 mm; a 21.2 mm outer shoulder is anchored to its existing front cap. This preserves
the old beam-constrained optical cap and supplies the resolved drawn shoulder separately.

### L6 — Biconcave Negative, Front D2 Member

**Stored $n_d$ = 1.84666, $\nu_d$ = 23.9. Glass: PBH53 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ −21.5 mm.**

L6 is the strongest standalone negative member. Its low Abbe value relative to L7 provides dispersion contrast in the
rear cemented pair. The concave air-facing front has a native vertical shoulder; its clear radius remains 17.4 mm,
with a conservative 20.6 mm outer anchor from the existing bonded cap. No land is placed on the bonded interface.

### L7 — Biconvex Positive, Rear D2 Member

**Stored $n_d$ = 1.88300, $\nu_d$ = 40.8. Glass: S-LAH58 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ +28.4 mm.**

The thick positive member offsets much of L6's negative power and carries a long glass path at this speed.
Its rear face and the following L8 front bound the other claim-6 positive-form air lens. Their near-rim clearance
remains a retained geometric constraint, independent of the newly drawn L6 front shoulder.

### L8 — Negative Meniscus, Aspheric Rear

**Stored $n_d$ = 1.80518, $\nu_d$ = 25.4. Glass: SF6 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ −71.7 mm.**

L8 shares the rear negative-power burden with L6. The source prefers an image-side asphere whose negative power
increases toward its margin; the polynomial rear face implements that shape without establishing a named material
or manufacturing route. No separate shoulder is resolved on its continuous aspheric cap.

### L9 — Positive Meniscus, Concave Toward Front

**Stored $n_d$ = 1.88300, $\nu_d$ = 40.8. Glass: S-LAH58 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ +73.2 mm.**

L9 starts the final positive train. Its stronger convex-to-image rear face helps bring the wide post-stop bundle
toward the image. Repeating L4/L7's coordinates does not identify the same historical glass or supplier.

### L10 — Nearly Plano-Convex Positive

**Stored $n_d$ = 1.88300, $\nu_d$ = 40.8. Glass: S-LAH58 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ +76.4 mm.**

L10 has a nearly flat front radius and more strongly curved rear. It contributes positive convergence together with
L9 while retaining the original thickness and 26.0 mm caps. No extra vertical land is resolved on its near-flat face.

### L11 — Positive Meniscus, Convex Toward Front

**Stored $n_d$ = 1.55963, $\nu_d$ = 61.2. Glass: S-BAL50 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f ≈ +148.8 mm.**

The last weak positive meniscus trims the final power and off-axis balance. Its 22.6 mm caps remain from the prior
review. The source does not assign it a separate floating-focus role, so none is authored.

## Glass Identification and Selection

Column 4 on PDF page 7 defines refractive indices **N** and Abbe numbers **ν** without specifying their reference
wavelengths. The patent names no spectral line, and the complete original, including its certificate, does not supply an
explicit link between these prescription coordinates and the d-line. Figure 5's d/g labels are contextual aberration
evidence, not that missing coordinate definition. 11 of 11 printed pairs match catalog d-line coordinates and none match
the e-line, so the table is read as d-line. 11 media use catalog curves as spectral proxies; supplier, melt and chemistry
stay unspecified. The stored numbers are the printed pairs, unchanged.

| Elements        | Printed $n_d$ | Printed $\nu_d$ | Glass                                                                                                        |
| --------------- | ------------: | --------------: | ------------------------------------------------------------------------------------------------------------ |
| L1              |       1.60311 |            60.7 | BACD14 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)  |
| L2              |       1.69680 |            55.5 | S-LAL14 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified) |
| L3, L5          |       1.51742 |            52.4 | S-NSL36 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified) |
| L4, L7, L9, L10 |       1.88300 |            40.8 | S-LAH58 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified) |
| L6              |       1.84666 |            23.9 | PBH53 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)   |
| L8              |       1.80518 |            25.4 | SF6 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)     |
| L11             |       1.55963 |            61.2 | S-BAL50 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified) |

The curves are numerical matches to the printed pairs. No individual C/F/g indices, relative partial values or APD
evidence are published. Existing `apd:false` means no source APD designation; it does not establish a normal
production melt.

The catalog names are coordinate matches, not supplier, melt, chemistry, cement, polishing or annealing
identifications. In particular, the high-index rows do not establish lanthanum-flint chemistry, and production
grinding/polishing statements are not source material evidence. No modeled chromatic behavior is presented as measured
production performance.

## Focus Mechanism

Column 4 / PDF page 7 prefers focusing by moving the entire lens system. It also permits front/rear halves to move
with respect to the stop, including different speeds, but supplies no finite-focus table or motion schedule.
The existing model retains whole-system extension and the prior calculated 0.6 m endpoint.

| State                       | Final gap | Status                                   |
| --------------------------- | --------: | ---------------------------------------- |
| Infinity                    | 37.226 mm | Retained computed source-scale image gap |
| Focus 0.5, labelled 1.10 m  | 39.703 mm | Linear reconstructed extension           |
| Focus 1, labelled 0.60 m    | 42.180 mm | Existing approximate endpoint            |

The close endpoint gives magnification magnitude 0.099077× and finite-conjugate image-plane residual −0.000175 mm.
With the object at 0.6 m divided by the focus position, the sampled intermediate residual reaches −0.219076 mm at focus
0.55 (1.090909 m). Thus the retained extension illustrates the source's mechanism but does not follow that reciprocal
scale; the distance label reads 1.011 m there, where the interpolated gap focuses. No production floating
trajectory or internal fixed element is invented. Near-focus illumination is separately limited as described below.

## Aspherical Surfaces

The original equation (PDF page 7 / column 4) has a spherical base plus `A H² + B H⁴ + C H⁶ + D H⁸ + E H¹⁰`.
Both selected surfaces tabulate base R = infinity, leaving pure polynomial sag. Source coefficients on PDF page 8 /
column 5, at normalized F = 100, are:

| Source surface   |          A |          B |          C |          D |          E |
| ---------------- | ---------: | ---------: | ---------: | ---------: | ---------: |
| R5 / stored 5A   | +3.826E−03 | +6.521E−08 | +4.881E−11 | −1.684E−14 | +4.549E−18 |
| R15 / stored 14A | −3.846E−03 | +3.361E−08 | +8.434E−11 | −3.297E−14 | +5.350E−18 |

The existing representation uses osculating radius `R = 1/(2A)`, conic K = 0, and residual coefficients
`A4 = B − A³`, `A6 = C − 2A⁵`, `A8 = D − 5A⁷`, `A10 = E − 14A⁹`, then scales each nth-order coefficient by
`1/s^(n−1)`. The stored R values are 65.353 and −65.013 mm after rounding. This replaces a pure polynomial with a
sphere plus residual terms through h¹⁰; it is an approximation rather than an exact infinite-series identity.
The **2026-09-23** recomputation reported less than 0.02 µm sag residual at the 23.8 mm rim. That dated result and
all current coefficients are reused unchanged; neither the aspheres nor clear caps are tuned to fit the new shoulders.

## Conditional Expressions

The certificate of correction dated February 7, 1989 (PDF page 10) corrects condition (3) to n3−n2 and the text's
v6 reference to v5, among wording errors. It does not change the selected numerical table or add a spectral reference.
The five source conditions remain:

| Condition           | Source interval | Example 2 |
| ------------------- | --------------- | --------: |
| (1) R4b/f           | 0.44–0.64       |    0.5126 |
| (2) absolute R5a/f  | 0.48–0.68       |    0.4888 |
| (3) n3−n2           | >0.25           |   0.36558 |
| (4) (n3+n6+n8+n9)/4 | >1.80           |   1.88300 |
| (5) (v5+v7)/2       | <30             |     24.65 |

These are source unit labels, which differ from stored physical-element identifiers because source G1 contains
two elements. The current numerical values satisfy the corrected text under the retained coordinate convention.
No numeric source-erratum correction is newly applied.

## Verification Summary

The original embeds 2320 × 3408 one-bit pages at native **300 ppi**. Native Figure 2 spans about 692 px over the
retained 79.626 mm scaled active track, about 8.69 px/mm. Practical height-reading uncertainty is ±0.6 mm, independently
of schematic scale and source ink thickness. Leaders, group labels and stop marks are excluded.

New shoulder evidence is limited to the vertical outer strokes on stored S9 and S10. Their outer radii 21.2 and
20.6 mm use the existing front/bonded-cap anchors; the old 18.8 and 17.4 mm clear radii remain. No opaque cemented
land, resin wing, full-block inflation or inferred cut is added. Other contour/cap and claim-6 air-gap constraints
reuse their dated source coverage.

Current surface/image-circle checks pass, with zero undersized. Full-frame corner chiefs clear throughout 21 focus
positions. EFL is 49.999935 mm and infinity BF 37.226151 mm versus retained 37.226 mm. The current derived iris radius
is **17.386418 mm**; the old audit's approximately 16.86 mm value is not the current runtime radius.

The infinity beam-clearance aperture census returns **1.028435679**, within its 3% threshold, with stored S12 limiting.
This criterion preserves the paraxial iris convention; it is distinct from a real aimed iris-rim probe. The real probe
is vignetted at all 21 wide-open focus positions: S5A at 0–0.20, S7 at 0.25–0.70 and bonded S11 at 0.75–1.00. Across
nine presets, 168 of 189 calls trace and 21 are vignetted, identical before and after the shoulders. The older blanket
f/1.0 full-beam-clearance wording is therefore not retained as a current-runtime conclusion.

The separate 193-sample aimed-pupil grid at three fields over 21 focus states passes 169 axial samples at both
endpoints; corner counts are 47 at infinity and 49 close, with all chiefs valid and aimed. Those counts also remain
identical. The source caps, iris model and existing 0.97 geometric policy are preserved rather than inflated or relaxed
to force a full-aperture result. Significant wide-open and corner clipping remains a disclosed model limitation.

Actual SVG comparison with native Figure 2 checks every element and cemented connection. Twenty-one focus renders
produce 231 finite connected closed paths with zero hidden renderer trimming. No opaque land is placed on a bonded
interface. Source fidelity, sampled runtime clearance and production correlation remain separate conclusions; full
repository validation is coordinated in the three-review batch.

## Sources / References

- Sadatoshi Takahashi / Canon Inc., _High Relative Aperture Gauss Type Lens_, US 4,717,245, January 5, 1988, including
  the February 7, 1989 certificate. Exact local original `patents/US4717245.pdf`, Numerical Example 2, Figures 2/5,
  columns 3–6 and Claim 6. https://patents.google.com/patent/US4717245A/en
- Existing catalog correlation: Canon Camera Museum, **EF50mm f/1.0L USM**. The original does not name the production
  lens or identify historical glass materials. https://global.canon/en/c-museum/product/ef295.html

## Runtime Launch Qualification - 2026-10-30

This is a runtime-only supplement to the dated source/shape/glass review above. No original PDF was reinspected for this supplement; source review dates, prescription values, controls and review counts remain unchanged. Earlier pupil/chief grids labeled near or close sampled **collimated rays through focus-adjusted geometry**. Those labels identify the control geometry, not finite-object illumination. Independently computed finite paraxial residuals and exact-working-f-number probes remain separate; the latter place the object at the close-focus distance divided by the focus position.

The explicit finite-object supplement samples 20 positive focus positions. The complete current ABCD matrix, including any rear plates, supplies the real Gaussian object plane. A paraxial entrance-stop seed and inverse chief solve target actual image heights 0, 10.8250 and 21.6500 mm; paraxial object-height scaling alone is not accepted as the actual image-edge solve. Geometric roots are solved before current-aperture classification. The 21.6500 mm edge is the viewer format corner, which may exceed the selected source's image height; these probes do not establish production illumination or source support for an inferred continuous cam.

Of 20 positive-real-object geometries, 60/60 target chiefs converge: 60 clear the current caps and 0 clip. Across the converged fields, 193 current-iris samples per field give 7,187 passed, 3,825 clipped, 568 failed and 0 unaimed rays. Minimum sampled axial transmission is 169/193. Failed traces are retained numerical/path outcomes, separately from clipping: `noBracket @ ?` (404), `noBracket @ 18` (164). No clear aperture, R/d, stop, cam, tolerance or source field is altered to clear those diagnostics.

Selected current close geometries, with Gaussian conjugates and their exact aimed bundle counts:

| Zoom control | Aberration control | Gaussian object-to-image (m) | Distance label (m) | Axis / half / edge passing of 193 | Chief result          |
| -----------: | -----------------: | ---------------------------: | -----------------: | --------------------------------- | --------------------- |
|            0 |                  0 |                  0.599982193 |           0.599982 | 169 / 141 / 48                    | clear / clear / clear |

The distance label solves the same gaps as the positive Gaussian object-to-image conjugate and differs only by the infinity row's small residual, which the label removes. The largest sampled relative difference is 0.06% at focus 0.05: Gaussian 10.189585 m versus label 10.183785 m. These are first-order model distances, not a new production-distance measurement. Nominal infinity controls remain in their separate collimated checks; their small rounding residual is not converted into a finite-source claim.

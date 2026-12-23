# CANON EF-S 55-250mm f/4-5.6 IS — Patent Analysis

## Patent Reference and Design Identification

**Patent:** US 2008/0112063 A1  
**Priority:** November 14, 2006 (JP 2006-307838)  
**Filed:** November 13, 2007  
**Published:** May 15, 2008  
**Inventor:** Takahiro Hatada  
**Assignee:** Canon Kabushiki Kaisha  
**Title:** _Zoom Lens and Image Pickup Apparatus Having the Same_
**Example details:** Numerical Embodiment 2, table heading Embodiment 2 (PDF page 35 / printed page 5); Figure 5 (PDF page 9 / sheet 8)

The prescription modeled here is Numerical Embodiment 2 of US 2008/0112063 A1. The patent defines a three-unit positive-negative-positive zoom architecture for Embodiment 2, with the first and third units moving toward the object during zooming and the second unit following a reversing axial locus while also serving as the transversely shifted image-stabilizing unit (¶¶0078–0079, 0083, 0089). The numerical table on printed patent page 5 supplies 23 numbered surfaces including the aperture stop, two published variable-gap rows across three infinity-focus zoom nodes, and d-line refractive indices and Abbe numbers (¶0114). No aspherical coefficients or clear-aperture table are published for this example.

The selected production correlation is the original **Canon EF-S 55-250mm f/4-5.6 IS**. That correlation is fixed for this model, but it remains a source-based identification rather than a Canon statement that “Example 2” is the commercial prescription. Several independent points converge:

1. Canon specifies **12 elements in 10 groups**, exactly matching the element and air-separated-group count reconstructed from Example 2.
2. Canon specifies **one UD element**. The patent coordinate `nd = 1.49700, νd = 81.54` used by L13 exactly matches the OHARA S-FPL51 coordinate in the catalog audit, making L13 the strongest coordinate-based candidate for the marketed UD element. This is an inference; the patent does not name the glass vendor or the commercial UD designation.
3. The patent places the negative L2 unit in the image-stabilizing role. Canon's product documentation likewise identifies a compact IS unit in the optical system.
4. Canon publishes a **1.1 m** closest focusing distance and **0.31×** maximum magnification at the telephoto end. With the patent's L1-only focus mechanism and the final data-file geometry, the constrained 1.1 m reconstruction gives **0.310367×** paraxial magnification at telephoto.
5. The chronology is consistent: the patent claims November 2006 priority, was filed in November 2007, and Canon marketed the original lens in November 2007.
6. The source prints **56.9–241.3 mm** and the authored arrays compute **56.898–241.316 mm**, while Canon markets **55–250 mm**. Because the required wide and tele scale factors differ materially, the final prescription is retained **unscaled** rather than forcing the patent endpoints onto the marketing labels.

Marketing and design values are therefore kept separate. The catalog name remains 55–250mm f/4–5.6, while the modeled design uses the patent focal-length nodes `56.9 / 160.8 / 241.3 mm` and the computed EFLs stated below. The patent publishes endpoint F-numbers of **4.16** and **5.88**, which are also kept separate from Canon's rounded f/4–5.6 designation.

## Optical Architecture

Example 2 contains **12 glass elements in 10 air-separated groups** and three functional zoom units. The first unit L1 is positive, the second unit L2 is negative, and the third unit L3 is positive. Two cemented pairs reduce the air-separated group count: L12/L13 in L1 and L21/L22 in L2. Every refracting surface is spherical.

Independent first-order computation from the final data arrays gives fixed-unit focal lengths of **+112.8998 mm for L1**, **−26.6790 mm for L2**, and **+40.4824 mm for L3**. These are unit properties, not marketing focal lengths and not the standalone focal lengths of individual elements.

L1 combines the large front positive element L11 with a cemented negative/positive pair. It is both a zooming unit and the focusing unit. The patent specifies that L1 moves toward the object from wide to tele (¶0078) and that axial L1 movement performs focusing (¶0081).

L2 is a compact negative unit consisting of a cemented negative/positive pair followed by a separate negative element. The patent explicitly identifies this three-element arrangement and connects it with suppression of decentration aberration when L2 is shifted for image stabilization (¶0102). During zooming, L2 follows a locus convex toward the image side rather than moving monotonically (¶0079). The final three-node data preserve that reversal.

L3 is a six-element positive unit. Two positive elements precede the stop; the stop lies between L32 and L33, and four further elements follow it. The stop position itself is source-published: the numerical table places surface 15 as `Stop` with 1.56909 mm of air after surface 14 and 0.49801 mm before surface 16. Only the stop diameter is modeled.

The zoom motion is not reducible to a simple front-unit translation. With the image plane normalized to zero, computation from the final infinity spacings gives wide-to-tele motion of approximately **40.666 mm objectward for L1** and **30.119 mm objectward for L3**. L2 moves about **4.901 mm imageward** from wide to the published middle node and then about **4.811 mm objectward** to tele, leaving only a small net endpoint displacement. This non-monotonic behavior is important both to the optical model and to interpretation of the patent's movement conditions.

The patent describes the family as “telephoto type.” Under the project's stricter geometrical usage, which reserves “telephoto” for `track/EFL < 1`, the wide and middle states do not meet that criterion; the tele endpoint does. None of the three states is retrofocus under the project's `BFD > EFL` test.

## Element-by-Element Analysis

### L11 — Biconvex Positive

`nd = 1.51633, νd = 64.14. Glass: S-BSL7 (OHARA-equivalent; exact patent coordinate match). f = +142.8438 mm.`

L11 is the first and largest-diameter element of the system. Its two opposite-sign radii make it biconvex in the adopted object-left/image-right sign convention. Its positive standalone power forms the front collector of L1 and establishes part of the positive power that allows the front unit to serve both zoom and focus functions.

The S-BSL7 label is a qualified catalog spectral proxy, not a patent-named material or historical identity. The stored d-line coordinate matches the OHARA entry; former per-lens catalog-derived C/F/g indices and partial dispersion are removed by the 2026-10-30 original review.

### L12 — Negative Meniscus, Cemented D1 Front Member

`nd = 1.80100, νd = 34.97. Glass: S-LAM66 (OHARA-equivalent; exact patent coordinate match). f = −118.0213 mm.`

L12 is a negative meniscus and the front member of the first cemented pair. Its standalone power is negative, but it is not meaningful to treat that isolated value as its complete in-situ contribution: surface 4 is a true glass-to-glass junction into L13.

### L13 — Positive Meniscus, Cemented D1 Rear Member

`nd = 1.49700, νd = 81.54. Glass: S-FPL51 (OHARA-equivalent; exact patent coordinate match). f = +95.7634 mm.`

L13 is the positive, low-dispersion member of D1. The high Abbe number produces substantial dispersion contrast against L12 while the pair remains weakly positive as a cemented assembly. Independent computation of the complete L12/L13 cemented pair gives a net focal length of **+566.0875 mm**, whereas the full L1 unit is much stronger at **+112.8998 mm** because L11 and the internal separations also contribute.

Canon markets one UD element in the production lens. The exact S-FPL51 coordinate match makes L13 the strongest candidate for that element, but this is a correlation inference rather than a patent identification of a commercial glass.

### L21 — Biconcave Negative, Cemented D2 Front Member

`nd = 1.71300, νd = 53.87. Glass: S-LAL8 (OHARA-equivalent; exact patent coordinate match). f = −24.6432 mm.`

L21 is the strongest negative standalone element in the system. Its biconcave form begins the image-stabilizing L2 unit and is cemented directly to L22. The patent's discussion of L2 emphasizes the unit as a whole rather than assigning an independent aberration function to this surface pair.

### L22 — Positive Meniscus, Cemented D2 Rear Member

`nd = 1.84666, νd = 23.93. Glass: SFLDN3 (SUMITA compatible spectral proxy; source supplier, melt and chemistry unspecified). f = +37.7908 mm.`

L22 is a high-index, high-dispersion positive meniscus cemented to L21. The complete D2 pair remains negative: its independently computed cemented focal length is **−65.0135 mm**. This distinction matters because L22 is positive in isolation while the cemented pair and the complete L2 unit are both negative.

The source provides only `1.84666 / 23.93`; L22 now uses the qualified compatible SFLDN3 catalog curve. Its former fitted C/F/g indices and S-TIH53WN-derived dPgF were catalog/model assumptions, not original measurements, and remain removed. S-TIH53WN is retained only as a rejected historical comparison, without a current curve, partial-dispersion, chemistry or supplier claim.

### L23 — Biconcave Negative

`nd = 1.80400, νd = 46.57. Glass: H-ZLaF50E (CDGM-equivalent; exact patent coordinate match). f = −46.7663 mm.`

L23 follows D2 as the separate rear negative element of L2. Together, D2 and L23 produce the fixed-unit focal length of **−26.6790 mm**. This is the unit that moves transversely for stabilization and slightly along the axis during zooming.

CDGM H-ZLaF50E is an exact current-catalog coordinate match at `nd = 1.80400, νd = 46.57`. The name is retained only as a catalog-equivalent annotation; the patent does not identify CDGM or any glass vendor.

### L31 — Biconvex Positive

`nd = 1.63854, νd = 55.38. Glass: S-BSM18 (OHARA-equivalent; exact patent coordinate match). f = +53.2389 mm.`

L31 begins the positive L3 unit. Its biconvex form and positive standalone power provide a substantial portion of the converging action ahead of the stop. L31 is air-separated from L32, so its isolated focal length and its in-situ behavior should not be conflated.

### L32 — Biconvex Positive

`nd = 1.60311, νd = 60.64. Glass: S-BSM14 (OHARA-equivalent; exact patent coordinate match). f = +65.0554 mm.`

L32 is the second positive element in L3 and lies immediately objectward of the aperture stop. Its position makes it part of the front-of-stop pupil-forming optics. The patent supplies the stop location but no physical aperture diameter.

### L33 — Positive Meniscus

`nd = 1.48749, νd = 70.23. Glass: S-FSL5 (OHARA-equivalent; exact patent coordinate match). f = +71.2769 mm.`

L33 is the first glass element after the stop. It is a low-index, relatively low-dispersion positive meniscus. In the complete L3 matrix, it participates in the positive relay immediately after the aperture but is not assigned a separate patent-stated aberration function.

### L34 — Biconcave Negative

`nd = 1.84666, νd = 23.78. Glass: S-TIH53 (OHARA-equivalent; exact patent coordinate match). f = −41.3072 mm.`

L34 is a high-index, high-dispersion negative element in the rear half of L3. Unlike L22, its patent coordinate is an exact match to the catalog S-TIH53 coordinate used in the data file. Its negative standalone power opposes the positive elements surrounding it, but the complete L3 unit remains strongly positive.

### L35 — Negative Meniscus

`nd = 1.83400, νd = 37.16. Glass: S-LAH60 (OHARA-equivalent; exact patent coordinate match). f = −45.4063 mm.`

L35 is a negative meniscus separated from L34 by the longest fixed air space inside L3. Its individual power is negative. The large axial spacing means its contribution to the rear-unit matrix cannot be inferred from standalone power alone.

### L36 — Biconvex Positive

`nd = 1.68893, νd = 31.07. Glass: S-TIM28 (OHARA-equivalent; exact patent coordinate match). f = +54.6002 mm.`

L36 is the final positive element before image space. Its biconvex form closes the alternating rear power sequence of L3. The final air space after its rear surface is not published numerically in Example 2; the data file therefore uses a computed paraxial BFD at each zoom node.

## Glass Identification and Selection

The patent provides only `nd` and `νd`; it does not identify manufacturers or commercial glass names. The final data file preserves those patent coordinates and treats glass names as catalog-equivalent annotations. Ten of the twelve element coordinates match current OHARA S-family entries exactly in `nd/νd`; L23 exactly matches current CDGM H-ZLaF50E; L22 uses the compatible SUMITA SFLDN3 proxy at the source nd with a −0.03 nominal Abbe residual.

| Element | Patent `nd / νd` | Data-file glass label          | Provenance                                            |
| ------- | ---------------- | ------------------------------ | ----------------------------------------------------- |
| L11     | 1.51633 / 64.14  | S-BSL7                         | Exact OHARA-equivalent coordinate                     |
| L12     | 1.80100 / 34.97  | S-LAM66                        | Exact OHARA-equivalent coordinate                     |
| L13     | 1.49700 / 81.54  | S-FPL51                        | Exact OHARA-equivalent coordinate; UD-class candidate |
| L21     | 1.71300 / 53.87  | S-LAL8                         | Exact OHARA-equivalent coordinate                     |
| L22     | 1.84666 / 23.93  | SFLDN3, qualified SUMITA proxy | Same nominal nd; Abbe residual −0.03                  |
| L23     | 1.80400 / 46.57  | H-ZLaF50E                      | Exact CDGM-equivalent coordinate                      |
| L31     | 1.63854 / 55.38  | S-BSM18                        | Exact OHARA-equivalent coordinate                     |
| L32     | 1.60311 / 60.64  | S-BSM14                        | Exact OHARA-equivalent coordinate                     |
| L33     | 1.48749 / 70.23  | S-FSL5                         | Exact OHARA-equivalent coordinate                     |
| L34     | 1.84666 / 23.78  | S-TIH53                        | Exact OHARA-equivalent coordinate                     |
| L35     | 1.83400 / 37.16  | S-LAH60                        | Exact OHARA-equivalent coordinate                     |
| L36     | 1.68893 / 31.07  | S-TIM28                        | Exact OHARA-equivalent coordinate                     |

The original paragraph 0114 (PDF page 34 / printed page 4) explicitly defines d-line indices/Abbe numbers. It supplies no individual C/F/g indices, partial-dispersion values or APD measurements for these media. All 48 catalog-derived per-lens overrides are removed: 36 line indices and 12 dPgF fields, including the fitted L22 proxy. Twelve compatible catalog curves remain qualified spectral proxies, including approximate SFLDN3 for L22. These do not prove historical supplier, melt, chemistry or manufacturing identity, and no APO claim is made.

The clearest chromatic pairing is D1. L12 combines `νd = 34.97` with L13 at `νd = 81.54`, giving a large dispersion contrast inside a weakly positive cemented pair. This is consistent with Canon's statement that the production optical system contains one UD element, but the patent itself does not assign the commercial UD designation.

## Focus Mechanism

The patent specifies axial movement of L1 for focusing (¶0081) but does not publish a finite-object spacing table for Example 2. The final data therefore uses the focus status **`CONSTRAINED_RECONSTRUCTION`** rather than presenting close-focus positions as source rows.

The reconstruction combines two source constraints: L1 alone translates axially, and Canon specifies a closest focusing distance of **1.1 m**. Canon documentation measures lens minimum focusing distance from the camera's focal-plane mark to the subject. For each of the three zoom nodes, L2 and L3 remain at their infinity zoom positions, the image plane remains fixed, and a single L1 translation is solved so that the object-to-image paraxial matrix satisfies the conjugate condition.

| Zoom node | Infinity `d5` (mm) | Reconstructed close `d5` (mm) |          L1 translation |         ` | m   | ` at 1.1 m |
| --------- | -----------------: | ----------------------------: | ----------------------: | --------: | --- | ---------- |
| Wide      |            7.19326 |                     22.756327 | 15.563067 mm objectward | 0.069471× |
| Middle    |           42.37555 |                     58.548635 | 16.173085 mm objectward | 0.204106× |
| Tele      |           47.94835 |                     64.342025 | 16.393675 mm objectward | 0.310367× |

The telephoto reconstruction reproduces Canon's rounded **0.31×** maximum magnification closely. That agreement supports the selected correlation and focus interpretation, but it does not convert the reconstructed close-focus spacings into patent-published values.

The last gap after surface 23 is zoom-dependent but not focus-dependent in this model. This follows from keeping L2, L3, and the image plane fixed during the L1-only focus solve.

## Chromatic Correction Strategy

The design's chromatic strategy is most evident in the glass contrasts rather than in any aspherical correction, because Example 2 is entirely spherical. The first unit places the high-Abbe L13 directly behind the lower-Abbe L12 in a cemented pair, while L2 and the rear part of L3 use several high-index, lower-Abbe materials to distribute power without relying on a single high-curvature material family.

The data file's S-FPL51-equivalent L13 has the strongest claim to correspondence with Canon's marketed UD element. That identification is based on the exact `nd/νd` coordinate and the one-UD-element production specification; the patent does not name OHARA or designate L13 as “UD.”

The twelve named coordinate-compatible curves provide qualified spectral modeling without per-lens catalog overrides. L22 keeps the original d-line/Abbe pair while the compatible SFLDN3 curve supplies estimated dispersion. Plotted d/g/C aberrations are contextual source evidence, not numerical line-index or partial-dispersion measurements; they do not establish APO, secondary-spectrum accuracy or historical materials identity.

## Conditional Expressions

The patent uses four dimensionless conditions to constrain the zoom-unit powers and movements (¶¶0090, 0103, 0107). Recalculation from the final data arrays gives the following values:

| Condition                      | Patent range | Computed value | Result                     |
| ------------------------------ | ------------ | -------------: | -------------------------- | -------- | ---- |
| `(1)` `0.60 < m3/m1 < 0.90`    | 0.60–0.90    |       0.740653 | Pass                       |
| `(2)` `0.080 <                 | f2           |   /ft < 0.120` | 0.080–0.120                | 0.110556 | Pass |
| `(3)` `0.30 < f1/ft < 0.60`    | 0.30–0.60    |       0.467851 | Pass                       |
| `(4)` `−0.150 < m2/m1 < 0.150` | −0.150–0.150 |      see below | Source-definition conflict |

Conditions (1)–(3) reproduce the rounded Example 2 entries in Patent Table 1 (`0.74`, `0.111`, and `0.47`).

Condition (4) exposes a direct source inconsistency. Paragraph 0092 states that, when a unit reciprocates, “maximum moving distance” is the maximum absolute axial excursion. Example 2's L2 reverses at the middle node. The signed wide-to-tele endpoint displacement gives `m2/m1 = −0.002194`, reproducing Table 1's printed `−0.002`. The sampled maximum L2 excursion, however, is 4.900653 mm from the wide state, giving a magnitude ratio of **0.120510** relative to L1's wide-to-tele movement.

The two interpretations have different consequences. The Table-1-style endpoint value satisfies both the broad ±0.150 range and the preferred ±0.100 range in ¶0112. The sampled maximum-excursion magnitude satisfies the broad range but not the preferred range. The final model retains the published three-node L2 trajectory and does not alter it to reconcile the prose definition with Table 1.

## Image Stabilization

Image stabilization is integral to the architecture rather than a separate rear compensator. Patent ¶0083 specifies that L2 moves with a component perpendicular to the optical axis to displace the image and counteract camera vibration. Paragraph 0102 describes L2 as a cemented negative/positive pair followed by a negative element, which is exactly the construction preserved in the data file.

The centered prescription gives L2 a computed fixed-unit focal length of **−26.6790 mm**. D2 by itself is also negative at **−65.0135 mm**, even though its L22 member is positive in isolation. This is why standalone element powers should not be used as a substitute for the cemented-pair or complete-unit behavior.

The current data file models the centered optical prescription and the axial zoom/focus states. It does not author a transverse IS displacement amount, because Example 2 does not provide a production IS travel to be used as a viewer state. The patent's stabilization mechanism is therefore described here as source architecture rather than represented by an invented decentered state.

## Aperture and Clear-Aperture Modeling

The **stop position is published**, but the **stop diameter is not**. The patent gives endpoint F-numbers of **4.16** and **5.88**. Inverse pupil calculation from the final prescription implies physical stop radii of approximately **9.83856 mm** at wide and **9.35547 mm** at tele. A single unchanged stop radius would not reproduce both published endpoint F-numbers.

The required middle zoom node has no patent-published F-number. The final data therefore uses **5.129132** as a disclosed linear interpolation of the two published endpoint F-numbers in the patent focal-length coordinate. Its corresponding inferred stop radius is approximately **9.38616 mm**. This is a viewer/modeling choice, not a source value.

Example 2 likewise publishes no clear-aperture or semi-diameter table. Every authored surface `sd` is therefore an inference based on the paraxial marginal/chief-ray envelope, the 13.66 mm image height shown in the aberration figures, inferred pupil geometry, the proportions of Fig. 5, and geometric validation. These values should not be read as Canon mechanical clear apertures.

The current native-figure caps below have minimum computed glass edge thickness **0.695774 mm** and largest spherical rim slope **33.083475°**. Gap-limited curved caps at 8/9 and 17/18 are retained rather than forcing a schematic outline into overlapping source R/d. The earlier 0.3801 mm / 36.35° values describe the previous envelope caps; no source radius or gap is changed. These are runtime constraints, not patent dimensions.

## Verification Summary

The final TypeScript arrays were reloaded and recomputed rather than relying on a copied prescription table. Sequential reduced-angle `y–ν` tracing and an independently accumulated ABCD matrix agree to floating-point precision at the three infinity zoom nodes.

| Zoom node | Patent focal length (mm) | Computed EFL (mm) | Computed BFD (mm) |
| --------- | -----------------------: | ----------------: | ----------------: |
| Wide      |                     56.9 |         56.898033 |         52.453130 |
| Middle    |                    160.8 |        160.860375 |         67.883937 |
| Tele      |                    241.3 |        241.315658 |         82.572412 |

The patent prints surface 23's following distance as `Variable` but omits the corresponding d23 values for Example 2. The BFD values above are therefore paraxially computed and authored as the rear gap to the fixed image plane; they are not transcribed source rows.

Using the patent's maximum image height of **13.66 mm**, the computed wide EFL gives a paraxial half-field of **13.49999°**, matching the 13.5° label in Fig. 6A. The tele EFL gives **3.23985°**, consistent with the 3.2° label in Fig. 6B at the figure's displayed precision.

Petzval curvature was independently summed surface by surface using `φ/(n·n′)`, giving **+0.000951095 mm⁻¹** for the complete design. This result is a paraxial diagnostic and should not be confused with a measured production field-curvature specification.

No uniform scale factor is applied. Consequently, no dimensional scaling correction is present anywhere in the prescription. Example 2 has no aspherical surfaces, so asphere-convention conversion and coefficient scaling are not applicable.

No sensor cover glass, filter, inactive dummy plane, flare-cutter plane, folded path, or mechanical component appears in the active Example 2 sequence, and none is added to the model. There is therefore no omitted plate requiring an air-equivalent rear-spacing correction.

The numerical prescription itself was not “corrected” to repair a patent value. OCR-corrupted tokens from the image-based PDF were resolved by visual inspection of the rendered numerical table and the printed values were retained. The principal unresolved source issue is the condition-(4) movement-definition contradiction described above.

## Sources and References

1. Takahiro Hatada, **US 2008/0112063 A1**, _Zoom Lens and Image Pickup Apparatus Having the Same_, Canon Kabushiki Kaisha, published May 15, 2008. Numerical Embodiment 2; especially ¶¶0066, 0069, 0078–0083, 0089–0115 and printed patent page 5.
2. Canon Camera Museum, **EF-S55-250mm f/4-5.6 IS** — official production specifications and release timing: https://global.canon/en/c-museum/product/ef396.html
3. Canon Camera Museum, **EF-S55-250mm f/4-5.6 IS II** — confirms the successor retained the original optical system: https://global.canon/en/c-museum/product/ef414.html
4. Canon, **EOS camera manual — minimum focusing distance convention** — focal-plane mark to subject: https://cam.start.canon/en/C002/manual/html/UG-02_BasicShooting_0080.html
5. OHARA Corporation optical-glass catalog/data sheets, used for qualified compatible curves. Former per-lens catalog line-index assignments are removed; S-TIH53WN remains only a rejected comparison: https://oharacorp.com/glass/s-tih53wn/
6. CDGM Glass Co., Ltd., **H-ZLaF50E** optical-glass datasheet and database entry, used for the exact-coordinate L23 catalog equivalence: https://www.cdgmgd.com/webapp/pdf/H-ZLaF50E.pdf

## 2026-10-30 original shape, glass and all-state review

The exact original `patents/US20080112063A1.pdf` confirms US 2008/0112063 A1, Numerical Embodiment 2. Its surface table begins lower-left on PDF page 35 / printed 5 and finishes upper-right on the same page, followed by the three f/d5/d10 rows. Paragraph 0114, PDF page 34 / printed 4 explicitly defines the d-line. Native Figure 5 is PDF page 9 / sheet 8; matching Figures 6A/6B on pages 10/11 give wide/tele Fno 4.16/5.88 and image height 13.66 mm. Figures 7A/7B on pages 12/13 are transverse-stabilization studies, not additional centered zoom/focus prescriptions. All embedded pages are 2560×3300 one-bit at 300 ppi; the older 600 dpi inspection was 2x upsampling. The rotated optical section spans about 1,610 native pixels across the literal 98.90013 mm first-to-final-surface stack, about 16.3 px/mm. Practical height uncertainty is ±0.8 mm because the drawing is schematic; no dimensioned clear-aperture table is supplied.

The actual 2026-08-25 shape/glass record remains historical. Current original ink resolves cap differences that its median/25% comparison left unchanged, while the user's source requirement reopens catalog-derived per-lens spectral overrides. No prior review date is relabeled as today, and no extra reused lens entry is counted.

Every element, concave end and both cemented interfaces were inspected. Native caps become S1/S2 = 22.5/22.5, S3/S4/S5 = 21/21/21, S6/S7 = 10.5/10.5, S11/S12/S13/S14 = 11.5/11.5/11.5/11.5 and S22/S23 = 9/9 mm; S8 = 10.5 and S17 = 10 mm: fifteen cap changes. The two bonded curves remain continuous full caps without opaque interface lands. A short source interface stroke is not treated as evidence of cement chemistry or an opaque land. Native-detail inspection rejects the initial shoulder interpretation at S8/S17: their short apparent vertical strokes are nearly vertical weak spherical caps and adjacent-blank ink, without an independently resolved shoulder. Restore curved clear S8 = 10.5 and S17 = 10 instead. The smaller adjoining S9 = 9.52 and S18 = 9.0 retain the shared-gap constraints. No rimExtensionSd is retained. Remaining source-supported caps and gap constraints are retained. Leaders, bracket ink, IS arrows and IP bar are excluded; no inferred cut, disconnected resin layer or unsupported block is added.

Rejected trials preserve numerical source geometry. S8/S9 clear 10/10 gives combined sag 2.30 mm, exceeding 2.090 mm allowed in the unchanged 2.32179 mm air gap. S18 clear 9.5 alongside S17 clear 10 gives sag 0.56 mm, exceeding 0.541 mm allowed in 0.60067 mm. Both fail at every source station. No R/d, asphere, stop authority, nominal target, zoom gap or finite-focus cam is adjusted. Catalog design endpoints now quote the source 56.9/241.3 rather than computed 56.898033/241.315658.

All twelve source nd/νd pairs are directly confirmed and unchanged. The 48 removed overrides were catalog-derived, including L22's ad hoc fitted line-index/partial proxy. At the Oct30 review eleven compatible catalog curves remained and L22 was Unmatched; the Oct31 scoped follow-up below supplies its qualified SFLDN3 proxy. Source spectral references, qualified labels, per-element table and current narrative now agree. No source filter, cover plate or bonded resin is tabulated. Historical supplier, melt, chemistry, cement and manufacturing method remain unresolved.

Original paragraph 0092 (PDF page 33 / printed 3) defines maximum movement of a reciprocating unit as maximum absolute excursion, while Table 1 on page 36 / printed 6 gives m2/m1 = −0.002, matching endpoint displacement rather than the sampled maximum magnitude 0.120510. This existing source-definition conflict is now structured as unresolved source.errata, with all source gaps and the reversal preserved. No isolated numeric correction is established. A generic source-errata follow-up remains appropriate. The absent d23 spacing row is independently computed BFD, and the middle Fno and finite 1.1 m cam remain explicit reconstructions.

The 65-position dense clone exactly matches actual runtime geometry at focus 0/.5/1. Surface probe passes, image-circle audit has zero undersized elements, aperture census is within 3% at all 65 zooms and infinity chiefs reach at least 99% of the queried corner at all 65. The census uses the existing derived/paraxial iris and admitted-beam criterion. Exact aimed-rim working values are 4.220536/5.209748/5.986376 at source zooms, versus nominal 4.16/5.129132/5.88; source iris radii 9.838562/9.386156/9.355475 remain unchanged. In the dense exact-working check only 42/65 trace and 23 are vignetted at S18; all traced ratios are within 3%, worst +1.809112%. Passing aperture census does not certify every exact nominal marginal ray.

Across 21 zoom × 21 focus × seven presets, baseline 3,087 calls comprise 2,694 traced, 134 vignetted and 259 unavailable; the current version has 2,670 traced, 158 vignetted and the same 259 unavailable. The 24 added finite marginal vignettes come from smaller native front caps. Unavailable field launches occupy 37 early-focus/intermediate-zoom combinations with the library's `object-inside-lens` classification; that API status is not a claim that the displayed subject distance lies inside the barrel. Keep the launch and source-cam limitation explicit.

Full pupil checks use the current-state iris at 65 zoom × five focus × four fields = 1,300 fields/version, 193 pupil samples each. Source infinity axial counts remain 193/193; source close axial totals 193/169/121 remain unchanged, with changed limiting front surfaces. Full-corner infinity counts improve 104/106/112 → 131/127/130; close corners 92/80/103 → 120/88/104. Existing S18 clipping and close-conjugate/front-cap limits remain. These are sampled model results, not production illumination or decentered-IS clearance. Centered tracing does not certify source transverse IS states, whose calibrated production travel is unavailable.

First-order checks cover 65 zoom × 21 focus = 1,365 actual states. Source-zoom infinity and reconstructed close endpoints focus to numerical precision (largest residual 1.2×10⁻12 mm). Intermediate zoom/focus is illustrative: worst infinity residual +4.564456 mm at zoom .34375 (computed EFL 117.566318 versus displayed 128.331250), worst finite −6.475718 mm at tele/focus .55 for an object at 2.0 m, the close distance divided by the focus position (the distance label reads 1.73 m there). No trajectory is invented. Actual SVG comparison against native Figure 5 covers all 1,365 states: 16,380 finite, closed, connected paths and zero hidden trimming. Source fidelity, sampled runtime clearance and production correlation remain separate conclusions.

## Runtime Launch Qualification - 2026-10-30

This is a runtime-only supplement to the dated source/shape/glass review above. No original PDF was reinspected for this supplement; source review dates, prescription values, controls and review counts remain unchanged. Earlier pupil/chief grids labeled near or close sampled **collimated rays through focus-adjusted geometry**. Those labels identify the control geometry, not finite-object illumination. Independently computed finite paraxial residuals and exact-working-f-number probes remain separate; the latter place the object at the close-focus distance divided by the focus position.

The explicit finite-object supplement samples 20 positive focus positions at nine zoom positions. The complete current ABCD matrix, including any rear plates, supplies the real Gaussian object plane. A paraxial entrance-stop seed and inverse chief solve target actual image heights 0, 7.0875 and 14.1750 mm; paraxial object-height scaling alone is not accepted as the actual image-edge solve. Geometric roots are solved before current-aperture classification. The 14.1750 mm edge is the viewer format corner, which may exceed the selected source's image height; these probes do not establish production illumination or source support for an inferred continuous cam.

Of 165 positive-real-object geometries, 495/495 target chiefs converge: 495 clear the current caps and 0 clip. A further 15 sampled control geometries have no positive real Gaussian object, first at zoom 0.125, focus 0.05 (object-to-first-surface -3417.942526 mm); finite-object bundles are not asserted for them. Across the converged fields, 193 current-iris samples per field give 77,459 passed, 15,269 clipped, 2,807 failed and 0 unaimed rays. Minimum sampled axial transmission is 169/193. Failed traces are retained numerical/path outcomes, separately from clipping: `noBracket @ ?` (2807). No clear aperture, R/d, stop, cam, tolerance or source field is altered to clear those diagnostics.

Selected current close geometries, with Gaussian conjugates and their exact aimed bundle counts:

| Zoom control | Aberration control | Gaussian object-to-image (m) | Distance label (m) | Axis / half / edge passing of 193 | Chief result          |
| -----------: | -----------------: | ---------------------------: | -----------------: | --------------------------------- | --------------------- |
|            0 |                  0 |                  1.100000000 |           1.100000 | 193 / 179 / 120                   | clear / clear / clear |
|          0.5 |                  0 |                  1.100000000 |           1.100000 | 193 / 161 / 93                    | clear / clear / clear |
|            1 |                  0 |                  1.100000000 |           1.100000 | 169 / 151 / 111                   | clear / clear / clear |

At the three authored zoom stations the distance label solves the same gaps and agrees with the positive Gaussian object-to-image conjugate within 0.01%. Between them the interpolated zoom gaps leave the model out of focus even at infinity, so the label interpolates the inverse distances of the two neighbouring stations instead of reading the Gaussian conjugate. The largest sampled relative difference there is 1244.89% at zoom 0.125, focus 0.3: Gaussian 40.100272 m versus label 2.981678 m. These are first-order model distances, not a new production-distance measurement. Nominal infinity controls remain in their separate collimated checks; their small rounding residual is not converted into a finite-source claim.

## Scoped Catalog Follow-up — 2026-10-31

The original US 20080112063A 1 Numerical Embodiment 2 table, PDF page 35 / printed page 5, confirms source S7 / L22/id5 at **1.84666/23.93**. ¶0114 (PDF page 34 / printed page 4) explicitly defines the d reference. This ordinary glass has no published individual C/F/g, numerical partial dispersion or APD designation. No resin layer or source camera-side plate is tabulated. The 2026-10-30 source-shape review, all source coordinates and the removal of 48 unsupported per-lens overrides remain unchanged.

[SUMITA's official download bundle](https://www.sumita-opt.co.jp/en/download/), `zemax.agf` header 2026/08/21, lists the existing SFLDN3 Schott-form polynomial unchanged at nominal 1.84666/23.9. Its nominal residuals are 0/−0.03; coefficient-derived C/d/F/g are 1.83654084/1.84665863/1.87198539/1.89399989 and PgF 0.62109682 (evaluated νd 23.886846, residual −0.043154). The source has no PgF to constrain this estimate. Current OHARA/Nikon-Hikari/SUMITA searches supply no better full-source-constrained choice: S-NPH53, S-TIH53WN and S-TIH53 have larger nominal Abbe differences, while SUMITA SFN3 shares the rounded pair but has a different partial-dispersion curve. No evidence identifies either historical formulation. SFLDN3 is a qualified existing proxy, not the former ad hoc fitted L22 spectrum, and supplies the twelfth compatible curve without new per-lens spectral overrides.

# SIGMA 150-600 mm f/5-6.3 DG OS HSM | Contemporary

## Patent Reference and Design Identification

**Patent:** JP 2016-080825 A  
**Application Number:** JP 2014-211101  
**Filed:** October 15, 2014  
**Published:** May 16, 2016  
**Inventors:** Noriyuki Ogasawara (小笠原 典行), Kenta Fujita (藤田 健太)  
**Applicant:** Sigma Corporation (株式会社シグマ)  
**Title:** 防振機能を備えた変倍結像光学系 — variable-magnification imaging optical system with image stabilization  
**Example details:** Numerical data at ¶0122, original pages 17–18; Figure 11 and infinity aberration Figures 12–20; unscaled.

This is a **related-patent, infinity-only reconstruction**, not an identified factory prescription. The indexed English inventor spellings match existing corpus usage; the Japanese original is authoritative. The product association concerns the DSLR Contemporary C015, not the Sports or mirrorless DG DN versions.

1. The official manufacturer specifies 20 elements in 14 air-separated components; the selected table reproduces that topology, including six cemented pairs.
2. Sigma's construction drawing marks SLD at L2, L3 and L11 and FLD at L19. The corresponding source pairs are nd=1.49700/νd=81.61 and nd=1.43700/νd=95.10, respectively.
3. Front L1/L2 are cemented, L3 is plano-convex and rear L19/L20 form a biconcave/biconvex doublet. The table, Figure 11 and the relevant prose agree.
4. The design range 154.67–578.86 mm, F 5.15–6.50 and Y=21.63 mm corresponds approximately to the marketed 150–600 mm F 5–6.3 full-frame lens. These source/retail differences remain visible.
5. The filing predates the C015 product, and the source describes a lateral stabilizing subgroup plus internal focusing, consistent architecturally with OS/HSM. It does not supply firmware, actuators or production cam data.

Example 8 remains a compatible alternative: the same full material sequence and contact topology occur with different radii/gaps. Its prose contains a plane/meniscus inconsistency and an extra G6 reference, but those are not grounds to declare Example 2 uniquely the product. Examples 1/3 have 20/15 construction and 6/7 have 21/14; Examples 4/5 retain 20/14 but differ in certain lens shapes. No numerical surface was altered to force a production match.

## Optical Architecture

The five motion groups have powers **+ − + + −**. All 34 refracting boundaries and the separate published stop are retained. The source's S5 is a planar refracting exit face, not another stop. No aspheric coefficients, optional filter or camera-side plate is listed.

| Group | Source surfaces | Elements | Calculated isolated focal length | Function                                           |
| ----- | --------------- | -------- | -------------------------------: | -------------------------------------------------- |
| G1    | S1–S5           | L1–L3    |                     +256.2462 mm | Positive front group, moves objectward during zoom |
| G2    | S6–S15          | L4–L9    |                      −46.1057 mm | Negative group, fixed relative to image            |
| G2a   | S6–S10          | L4–L6    |                     −267.2406 mm | Front negative subgroup                            |
| G2b   | S11–S15         | L7–L9    |                      −51.2048 mm | Lateral stabilizing subgroup; centered here        |
| G3    | S16–S24         | L10–L14  |                      +71.1025 mm | Positive group carrying the stop                   |
| G4    | S26–S30         | L15–L17  |                      +65.0676 mm | Positive internal focusing group                   |
| G5    | S31–S35         | L18–L20  |                      −65.7739 mm | Negative rear group                                |

The stop is source S25, exactly 5.5139 mm after S24. Its following distance to S26 is 34.1791/19.6736/24.9615 mm at the native stations. Its radius is derived from each source F-number, not represented as a published iris diameter.

| Native infinity state | Published f | Calculated EFL | F-number |          BF | Full angle 2ω | Source Y |
| --------------------- | ----------: | -------------: | -------: | ----------: | ------------: | -------: |
| Wide                  |   154.67 mm |  154.661646 mm |     5.15 |  54.8430 mm |        15.58° | 21.63 mm |
| Middle                |   270.00 mm |  269.979900 mm |     5.77 |  82.6900 mm |         8.96° | 21.63 mm |
| Tele                  |   578.86 mm |  578.804285 mm |     6.50 | 107.4997 mm |         4.19° | 21.63 mm |

The source defines nd and νd at the d-line, 587.56 nm, and all distances in millimetres. Its full angle must not be mistaken for a half angle. Figure 14 prints ω=2.09°, while half its table's 4.19° is 2.095°; neither representation is silently rewritten.

## Element-by-Element Analysis

The focal lengths below are isolated elements in air, calculated from the literal radii, thickness and index. They do not give the effective power of each element inside a cemented component. Named glasses are spectral proxies, not identified supplier melts.

| Element | Shape              |      nd |    νd | Isolated f (mm) | Catalog-coordinate proxy | Architectural role                        |
| ------- | ------------------ | ------: | ----: | --------------: | ------------------------ | ----------------------------------------- |
| L1      | Negative Meniscus  | 1.83481 | 42.72 |       -236.8055 | TAFD5F                   | Negative front member of D1               |
| L2      | Biconvex Positive  | 1.49700 | 81.61 |        228.9654 | FCD1                     | SLD-position positive partner of D1       |
| L3      | Plano-Convex       | 1.49700 | 81.61 |        268.0097 | FCD1                     | SLD-position plano-convex front element   |
| L4      | Positive Meniscus  | 1.71736 | 29.50 |        263.1193 | E-FD1L                   | Positive meniscus starting G2a            |
| L5      | Biconvex Positive  | 1.51742 | 52.15 |        160.2552 | E-CF6                    | Positive member of D2                     |
| L6      | Biconcave Negative | 1.88300 | 40.80 |        -67.5830 | TAFD30                   | Negative partner of D2                    |
| L7      | Biconcave Negative | 1.69680 | 55.46 |        -96.7349 | LAC14                    | Negative front element of stabilizing G2b |
| L8      | Biconcave Negative | 1.69680 | 55.46 |        -46.6525 | LAC14                    | Negative member of D3                     |
| L9      | Biconvex Positive  | 1.80518 | 25.46 |         80.9276 | FD60                     | Positive partner of D3                    |
| L10     | Biconvex Positive  | 1.69680 | 55.46 |         78.8346 | LAC14                    | Positive element starting G3              |
| L11     | Biconvex Positive  | 1.49700 | 81.61 |         62.4128 | FCD1                     | SLD-position positive member of D4        |
| L12     | Biconcave Negative | 1.90043 | 37.37 |        -51.4917 | TAFD37                   | Negative partner of D4                    |
| L13     | Positive Meniscus  | 1.58144 | 40.89 |         89.0226 | E-FL5                    | Positive G3 meniscus                      |
| L14     | Negative Meniscus  | 1.88100 | 40.14 |       -108.4083 | TAFD33                   | Negative G3 meniscus before stop          |
| L15     | Biconvex Positive  | 1.65844 | 50.85 |         44.9242 | BACED5                   | Positive member of G4 doublet D5          |
| L16     | Negative Meniscus  | 1.95375 | 32.32 |        -69.0116 | TAFD45                   | Negative partner of D5                    |
| L17     | Positive Meniscus  | 1.58913 | 61.25 |        130.7735 | BACD5                    | Positive rear G4 meniscus                 |
| L18     | Negative Meniscus  | 1.91082 | 35.25 |        -59.7034 | TAFD35                   | Negative element starting G5              |
| L19     | Biconcave Negative | 1.43700 | 95.10 |        -50.6949 | FCD100                   | FLD-position negative member of D6        |
| L20     | Biconvex Positive  | 1.64769 | 33.84 |         47.9385 | E-FD2                    | Positive rear partner of D6               |

### L1 — Negative Meniscus

nd = 1.83481, νd = 42.72. Glass: TAFD5F (HOYA coordinate equivalent, not identified supplier). f = -236.8055 mm.

Negative front member of D1. Its contribution inside cemented component D1 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L2 — Biconvex Positive

nd = 1.49700, νd = 81.61. Glass: FCD1 (HOYA coordinate equivalent, not identified supplier). f = +228.9654 mm.

SLD-position positive partner of D1. The special-glass position is inferred from the manufacturer drawing; neither supplier identity nor partial dispersion is established by this correspondence. Its contribution inside cemented component D1 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L3 — Plano-Convex

nd = 1.49700, νd = 81.61. Glass: FCD1 (HOYA coordinate equivalent, not identified supplier). f = +268.0097 mm.

SLD-position plano-convex front element. The special-glass position is inferred from the manufacturer drawing; neither supplier identity nor partial dispersion is established by this correspondence. No element-specific aberration allocation beyond this structural role is asserted.

### L4 — Positive Meniscus

nd = 1.71736, νd = 29.50. Glass: E-FD1L (HOYA coordinate equivalent, not identified supplier). f = +263.1193 mm.

Positive meniscus starting G2a. No element-specific aberration allocation beyond this structural role is asserted.

### L5 — Biconvex Positive

nd = 1.51742, νd = 52.15. Glass: E-CF6 (HOYA coordinate equivalent, not identified supplier). f = +160.2552 mm.

Positive member of D2. Its contribution inside cemented component D2 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L6 — Biconcave Negative

nd = 1.88300, νd = 40.80. Glass: TAFD30 (HOYA coordinate equivalent, not identified supplier). f = -67.5830 mm.

Negative partner of D2. Its contribution inside cemented component D2 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L7 — Biconcave Negative

nd = 1.69680, νd = 55.46. Glass: LAC14 (HOYA coordinate equivalent, not identified supplier). f = -96.7349 mm.

Negative front element of stabilizing G2b. This element belongs to the source lateral stabilizing subgroup; only its centered position is traced. No element-specific aberration allocation beyond this structural role is asserted.

### L8 — Biconcave Negative

nd = 1.69680, νd = 55.46. Glass: LAC14 (HOYA coordinate equivalent, not identified supplier). f = -46.6525 mm.

Negative member of D3. This element belongs to the source lateral stabilizing subgroup; only its centered position is traced. Its contribution inside cemented component D3 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L9 — Biconvex Positive

nd = 1.80518, νd = 25.46. Glass: FD60 (HOYA coordinate equivalent, not identified supplier). f = +80.9276 mm.

Positive partner of D3. This element belongs to the source lateral stabilizing subgroup; only its centered position is traced. Its contribution inside cemented component D3 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L10 — Biconvex Positive

nd = 1.69680, νd = 55.46. Glass: LAC14 (HOYA coordinate equivalent, not identified supplier). f = +78.8346 mm.

Positive element starting G3. No element-specific aberration allocation beyond this structural role is asserted.

### L11 — Biconvex Positive

nd = 1.49700, νd = 81.61. Glass: FCD1 (HOYA coordinate equivalent, not identified supplier). f = +62.4128 mm.

SLD-position positive member of D4. The special-glass position is inferred from the manufacturer drawing; neither supplier identity nor partial dispersion is established by this correspondence. Its contribution inside cemented component D4 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L12 — Biconcave Negative

nd = 1.90043, νd = 37.37. Glass: TAFD37 (HOYA coordinate equivalent, not identified supplier). f = -51.4917 mm.

Negative partner of D4. Its contribution inside cemented component D4 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L13 — Positive Meniscus

nd = 1.58144, νd = 40.89. Glass: E-FL5 (HOYA coordinate equivalent, not identified supplier). f = +89.0226 mm.

Positive G3 meniscus. No element-specific aberration allocation beyond this structural role is asserted.

### L14 — Negative Meniscus

nd = 1.88100, νd = 40.14. Glass: TAFD33 (HOYA coordinate equivalent, not identified supplier). f = -108.4083 mm.

Negative G3 meniscus before stop. No element-specific aberration allocation beyond this structural role is asserted.

### L15 — Biconvex Positive

nd = 1.65844, νd = 50.85. Glass: BACED5 (HOYA coordinate equivalent, not identified supplier). f = +44.9242 mm.

Positive member of G4 doublet D5. It moves with the complete G4 in the source focus description, but no finite travel is reconstructed. Its contribution inside cemented component D5 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L16 — Negative Meniscus

nd = 1.95375, νd = 32.32. Glass: TAFD45 (HOYA coordinate equivalent, not identified supplier). f = -69.0116 mm.

Negative partner of D5. It moves with the complete G4 in the source focus description, but no finite travel is reconstructed. Its contribution inside cemented component D5 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L17 — Positive Meniscus

nd = 1.58913, νd = 61.25. Glass: BACD5 (HOYA coordinate equivalent, not identified supplier). f = +130.7735 mm.

Positive rear G4 meniscus. It moves with the complete G4 in the source focus description, but no finite travel is reconstructed. No element-specific aberration allocation beyond this structural role is asserted.

### L18 — Negative Meniscus

nd = 1.91082, νd = 35.25. Glass: TAFD35 (HOYA coordinate equivalent, not identified supplier). f = -59.7034 mm.

Negative element starting G5. No element-specific aberration allocation beyond this structural role is asserted.

### L19 — Biconcave Negative

nd = 1.43700, νd = 95.10. Glass: FCD100 (HOYA coordinate equivalent, not identified supplier). f = -50.6949 mm.

FLD-position negative member of D6. The special-glass position is inferred from the manufacturer drawing; neither supplier identity nor partial dispersion is established by this correspondence. Its contribution inside cemented component D6 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

### L20 — Biconvex Positive

nd = 1.64769, νd = 33.84. Glass: E-FD2 (HOYA coordinate equivalent, not identified supplier). f = +47.9385 mm.

Positive rear partner of D6. Its contribution inside cemented component D6 is not equal to its isolated-in-air focal length. No element-specific aberration allocation beyond this structural role is asserted.

Cemented pairs are L1/L2, L5/L6, L8/L9, L11/L12, L15/L16 and L19/L20. The three blue-marked high-Abbe positive lenses occupy two separate positive groups; the rear yellow-marked low-dispersion negative lens provides another chromatic degree of freedom. This positional correspondence supports a design-family association, not exact commercial glass identity.

## Glass Identification and Spectral Approximation

All 20 literal nd/νd pairs are retained. Existing HOYA catalog curves with compatible coordinates are used as explicitly named proxies; no new glass or dispersion coefficients were created. L15 uses BACED5 with catalog νd=50.86 versus source 50.85. Other vendors and melt variants can share nearly identical coordinates, and several alternatives were retained in the audit. Coordinate compatibility alone cannot establish anomalous partial dispersion or factory supplier identity.

The source supplies no measured C/F/g indices or partial-dispersion values. Reference-wavelength tracing uses the source index. CDF and photopic calculations use the catalog proxies and therefore remain spectral approximations. Some existing catalog entries themselves use documented polynomial data or Sellmeier fits; their provenance remains that of the pinned catalog. All reference d-line native curves were rechecked after naming the proxies.

## Focus Mechanism

Paragraph 0061 moves the entire G4 objectward for infinity-to-near focus. The source supplies no finite spacing rows, travel, finite aberration plots or quantitative object-distance convention. Sigma's 2.8 m MFD and 1:4.9 reproduction ratio are product metadata, not modeled endpoints.

**No finite travel is authored.** Identical focus columns intentionally disable focus motion. The required 2.8 m metadata does not certify a finite conjugate. Requests for finite MTF remain unavailable. Nothing in the centered source reconstruction validates HSM behavior, focus breathing or close-focus quality.

## Zoom Motion and Interpolation

Only three stations are source-published; their exact gaps, image planes, labels and F-numbers remain unchanged. G2's image-relative native position is −227.5264/−227.5265/−227.5264 mm; its 0.0001 mm spread is preserved rather than normalized away.

Simple interpolation of the three gap rows adds up to 16.2717 mm of paraxial reference-plane error and is rejected. A first inferred locus holding G1/G3 linear required a negative gap and is also rejected. Another holding G1/G5 linear introduced a small G3 reversal and was not selected. The selected locus holds G3/G5 piecewise-linear relative to G2, and solves G1/G4 positions for interpolation of **native calculated EFL and native source-relative paraxial residual**, preserving the total air behind G2. All stated objectward motion directions are retained. It is an explicit data-model inference, not a recovered factory cam or a source-plane repair.

The 257 authored controls include the three published anchors at indices 0/128/256; the other 254 are inferred. On 2,049 equally spaced zoom samples, the added paraxial interpolation residual is at most 0.001359 mm. The residual against interpolated native calculated EFL is at most 0.001016 mm; the actual source/authored focal label differs by at most 0.055715 mm or 0.009625%, dominated by the retained native tele discrepancy. These are different quantities.

Density comparisons retained 3/9/17/33/65/129/257 controls and a 513-control diagnostic. Near the strongest interpolation cell, 129 controls changed reference-plane MTF40 by about 0.0218 against the refined locus; 257 changed it by about 0.0055. The engine's 0.01 numerical convergence scale was used only as a comparison benchmark, **not a formal cam-model acceptance criterion or optical certification**. Refinement stops at 257; MTF was not maximized and weak inferred-state performance remains visible.

## Conditional Expressions

The source's conditions (1)–(4), original ¶0034 and the values on page 27, use F_i = abs(h_in/h_out − 1), not the raw paraxial height ratio. At the tele station, the independently recalculated F3=0.16274326 and F4=0.06293311 both meet the <0.25 bounds. The expression sqrt(F3²+F4²)/2=0.08724383 is below 0.15; it is not an RMS expression. The isolated G2a rear-focal-point distance ratio abs(LT2a/f2a)=0.78086680 lies between 0.70 and 0.85. All four reproduce the printed values at four decimals. These source-design checks neither explain away native BF offsets nor certify full-pupil performance.

## Image Stabilization

Paragraph 0058 translates G2b laterally for stabilization. Figures 18–20 concern infinity transverse aberrations with 0.3° stabilization. **OS remains centered in this model**; the displacement mechanism and stabilized performance are not represented. Figures 15–17 are centered infinity transverse aberrations, not finite-focus charts. Figures 12–14 are the native infinity longitudinal aberrations.

## Semi-Diameters, Pupil and Source Plane

The source prints no numerical clear apertures. Starting rims were measured from Figure 11's original 969×567 embedded image. S1-to-S35 spans approximately 640 pixels for 244.0632 mm, giving 0.38135 mm/pixel; an independent image-plane calibration gives 0.38126 mm/pixel. Reading uncertainty of roughly ±2 pixels is only an ink-reading bound, not a factory tolerance.

The initial inferred 14.5 mm square rim of L7 made S12/S13 intrude by 106.38% of their 2.827 mm air gap, a physical intersection. The largest permitted default 0.90 rim is 13.3498 mm. Both L7 faces were conservatively set to 13.3 mm; all other inferred rims remain at their measured starting values. No gap-sag override is used. The selected model has no hidden render trim in the 513 sampled states.

This choice retains a small tele axial limit: clear entrance radius is 99.064% of the source-requested radius, or 98.136% of disk area, equivalent to f/6.561 rather than nominal f/6.50. The coarse 197-point disk yielded 193 tele axial passes and four hard S11 clips; this sample fraction is not substituted for the independently solved radius/area limit. Marginal field vignetting is retained rather than enlarged away.

Native paraxial BFD minus source BF is −0.005775/−0.008777/−0.018133 mm. These are not assigned a rounding cause. Actual wide d-line axial rays move from approximately −0.005775 mm at 0.1% pupil radius to −0.170910 mm at the full requested radius, qualitatively consistent with Figure 12's longitudinal trend. The diagram's coarse scale does not independently certify micrometre intercepts. The source plane stays unchanged; diagnostic best-axial shifts of −0.114526/−0.055215/−0.026753 mm are separate from the paraxial offsets.

## Sampled Optical Behavior and Limits

Bounded final checks cover 513 geometry states, 195 infinity MTF-support probes and 390 correctly unavailable finite probes. Six zoom samples (0,0.25,0.5,0.501953125,0.75,1), source-open/F8 and reference/CDF/photopic spectra give 108 field cases; native reference best-axial diagnostics add 9. All 117 cases converged numerically. Two intermediate best-axial diagnostics add 6 separately recorded cases. Convergence is not a quality, factory-equivalence or complete-field certificate.

The following reference-spectrum 40 lp/mm values retain source/reference planes; S/T denotes sagittal/tangential:

| Zoom | Source-open center | Source-open edge S/T |   F8 edge S/T |
| ---- | -----------------: | -------------------: | ------------: |
| 0    |             0.4691 |        0.7891/0.5975 | 0.7369/0.6287 |
| 0.25 |             0.5637 |        0.1905/0.1231 | 0.3912/0.1320 |
| 0.5  |             0.6827 |        0.8036/0.4526 | 0.7606/0.4245 |
| 0.75 |             0.8015 |        0.5668/0.1687 | 0.5942/0.1551 |
| 1    |             0.7805 |        0.6410/0.5383 | 0.6306/0.5395 |

At wide, best-axial refocusing raises center MTF40 from 0.4691 to 0.7949 while reducing edge sagittal MTF40 to 0.1483; it is not a uniformly better image plane. At inferred quarter zoom, best-axial refocusing changes edge MTF40 from 0.1904/0.1231 to 0.0777/0.0715. The weak intermediate edge is not dismissed as a field-mapping or simple axial-focus artifact. Its field is the source Y=21.63 mm, not an inflated generic sensor corner. It remains a limitation of this inferred related-variant model, not a measured defect in the retail lens.

All 18 sampled source-height chiefs pass. Requested entrance disks contain 3,546 rays: 2,933 pass, 499 are hard-clipped and 114 retain raw `failed/noBracket` status before S1. Independent spherical-cap roots place all 114 intersections outside the finite front clear cap; equivalent origins 100/300 mm upstream preserve the status. This separates physical-cap misses from launch placement, without falsely relabeling raw failures as hard clips. No rays were silently discarded.

The official manufacturer MTF images are preserved separately: diffraction and geometrical curves at 150/600 mm and 10/30 lp/mm. They are not directly interchangeable with these unscaled patent-variant curves, spectra, planes or 40 lp/mm samples. Manufacturing tolerances, coatings, sensors and production corrections are outside the model.

No detachable converter is enabled by this package. The manufacturer's accessory compatibility is not treated as proof of compatibility with every modeled converter or mount. Project-wide integration and actual-viewer gates remain outstanding; these bounded results are not a finished-package claim.

## Sources

- [JP2016080825A original publication](https://patentimages.storage.googleapis.com/86/a7/36/81074b27f90752/JP2016080825A.pdf): ¶0055–0062 architecture/motion; ¶0113–0118 conventions; ¶0122 numerical data; Figures 11–20. Paragraph 0022 confirms all cited aberration plots are infinity states.
- [Official Sigma Contemporary C015 page](https://www.sigma-global.com/en/lenses/c015_150_600_5_63/): production construction, special-glass positions, DSLR variants and product metadata.
- [Official optical construction](https://www.sigma-global.com/lenses/c015_150_600_5_63_specification_01_2.jpg): positional/topological association, not manufacturing dimensions.
- Existing pinned runtime catalog entries contain vendor-curve provenance for the named HOYA spectral proxies; supplier and melt identity remain unconfirmed.

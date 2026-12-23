## Patent Reference and Design Identification

**Patent:** JP S61-67815 A, Macro lens  
**Application:** JP S59-189710  
**Filed:** 12 September 1984  
**Published:** 8 April 1986  
**Inventor:** 井上 欣知; family name Inoue is used in the portable file because the given-name romanization was not independently established.  
**Applicant:** Kino Precision Industries, Ltd.

This private reconstruction transcribes the sole numerical example in Table 1 and Figure 1, original page 4, with the infinity and 1:1 statements and stop position on page 2. It is a **provisional production association**, not a certified Kiron manufacturing prescription. The original pages are preserved and byte-verified in the checkpoint.

The independently reproduced Kiron owner manual identifies Kino Precision, six elements/six groups, f/2.8, 23.3 degrees, 1:1 and a 0.347 m film-plane minimum distance. These agree closely with the patent's six separate elements, f/2.8, 23.37 degrees and nominal 0.346 m. A first-person sample report also describes the stationary rear assembly. Its construction drawing has unidentified provenance and may redraw the patent; it is not independent contour proof. No measured retail contour overlay is claimed. Other rebadge names were checked for duplicates but are not added as aliases.

## Optical Architecture

Six spherical singlets form a positive front assembly and negative rear assembly. The front four elements and iris move together; the last two elements remain fixed relative to film. The signed r8-to-iris distance is 1.5 mm at every pose. The r8-to-r9 gap grows from 5.00 to 70.37 mm, so the iris-to-r9 gap grows from 3.50 to 68.87 mm. No glass, radius or center thickness is altered.

The first positive collector is followed by negative correctors and a biconvex element. The separated rear menisci provide negative rear power. There are no aspheres or cemented contacts.

## Element-by-Element Analysis

L1 is a positive biconvex collector; L2 is biconcave and negative; L3 is a positive meniscus with its concave side facing the object; L4 is biconvex and positive. These four glasses travel together. L5 is a positive meniscus and L6 a negative meniscus; the pair forms the stationary rear assembly. All are air-spaced.

## Glass Identification and Selection

All six source d-line indices and Abbe numbers are retained: 1.77250/49.20, 1.80518/25.50, 1.78590/43.90, 1.77250/49.20, 1.69835/30.10 and 1.69700/48.50. Their material identities and partial dispersions are unknown. No named modern glass or catalog spectral curve is substituted. The validation is at the d reference wavelength; no broadband or measured chromatic certification is claimed.

## Focusing Mechanism and Image Plane

The source prints f=103.98 mm. An independent reduced-angle matrix gives 104.097432 mm and infinity BFL 41.139763 mm. The latter is a calculated last-vertex-to-film distance, not a published mount register. It stays fixed throughout the model.

At the literal near row d8=70.37 mm and object gap d0=139.89 mm, the same signed optics require 41.265265 mm in first order, a +0.125502 mm residual against that fixed plane. At that refocused plane the matrix magnification is -1.000091. This residual is preserved, not corrected. The modeled near working f-number is about 5.8; the residual is about 3.2 reference depths of focus, below the project's ten-depth consistency boundary. This does not prove the cause is rounding.

At the fixed sensor, the calculated in-focus object gap is 140.015696 mm and object-to-image distance 346.525459 mm. The authored source-object pose spans 346.399763 mm. These are distinct from the patent's rounded 346 mm and manual's 347 mm. The real-ray d-line MTF reports near magnification about -0.99895 and a best-axial shift of about -0.32546 mm; the model keeps its original derived sensor plane.

Only infinity and the literal near pose have source-certified states. Linear intermediate front-group travel is an explicit inference. A 129-pose geometry sweep and detached midpoint ray checks were run; intermediate finite MTF is not source-certified. This is not a recovered production cam.

## Aspherical Surfaces

None are prescribed. All 12 powered interfaces remain spherical.

## Aperture, Clear Radii and Field Coverage

The axial iris position is sourced; its opening and all glass clear radii are estimated. The first unvalidated cap guesses were retained in a diagnostic file. They clipped the nominal f/2.8 axial bundle. A separate, final estimate uses the smallest sampled axial ray envelopes plus a small guard at surfaces 5–8: 13.63, 14.20, 14.63 and 14.40 mm respectively. These values are not factory measurements. The signed Figure 1 is schematic and is not treated as a dimensioned aperture drawing.

No powered geometry, field limit or gap was changed to accommodate these estimates, and no gap-sag override is used. Native validation passes, all 129 sampled poses have zero render trim, and the traced infinity aperture is f/2.8000. All assumptions remain reviewable and should be checked against actual retail aperture dimensions when evidence becomes available.

Full-frame corner radius 21.65 mm is tested without field trimming. At f/2.8 the final MTF stop-grid sample counts are 7452 valid/5440 blocked at the infinity corner and 7628/5264 at the near corner. At f/8 the infinity corner has 812 valid/0 blocked; the near corner has 670/142. These are sampled modeled pupil counts, not measured relative illumination or comparable exposure fractions across grid sizes.

## Aberrations and Validation

At f/2.8, f/5.6 and f/8, axis/half-field/full-format MTF converges through 40 lp/mm at both source endpoints: 18 fields, zero failed rays. This is a scalar d-line simulation, not a factory MTF reproduction. Wide-open near performance is weaker; stopping down improves the axial response, while corner curvature and vignetting remain.

A separate spherical Snell implementation replays 3546 uniform first-vertex-plane launches at infinity, calculated midpoint and source near pose, three fields and two apertures. All classifications match the current native tracer; 738 rays transmit and maximum surviving endpoint/direction difference is below 1.1e-13. This launch grid is not an aimed pupil-area estimate. Two initial parity differences arose from treating the runtime flat-stop sentinel as a huge sphere in the detached checker; explicit planar intersection resolved them without model or engine changes.

Current strict TypeScript, native validation and real desktop/compact Lens Builder import, focus operation, exact JSON export and reload pass. The unchanged pinned main full suite completed with 7904 passing tests and one page-filter timeout; that test's isolated rerun passed all three cases. No model was inserted in the production catalog for these tests. These results do not constitute a globally green full run.

## Sources and References

1. Original JP S61-67815 A pages 1–5, obtained from the EPO original publication. Table 1/Fig.1 page 4; focus and stop page 2; aberration figures page 5. https://worldwide.espacenet.com/patent/search?q=pn%3DJPS6167815A
2. Reproduced Kiron owner instructions and specifications: https://www.nicobastone.com/Kiron_105_macro.htm . Lens photographs in the packet are not optical sections.
3. First-person sample discussion and secondary diagram, provenance qualified above: https://spiral-m42.blogspot.com/2018/11/kino-precisionkiron-corporation-in-usa.html
4. Current LensVisualizer pin: 3a43ab6f9af1f39ef0b0c4a035e5da773755a62f.

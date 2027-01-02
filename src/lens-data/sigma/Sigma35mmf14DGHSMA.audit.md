# Audit Log - SIGMA 35mm f/1.4 DG HSM | Art

Patent: JP 2014-048488 A, Numerical Example 4 / FIG. 16

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/JP2014048488A.pdf`. Numerical Example 4 is shown by FIG. 16 on PDF page 27.
- The patent does not publish clear apertures. Stored SDs are inferred from a paraxial marginal/chief-ray envelope and constrained by rim slope, positive edge thickness, element front/rear SD ratio, and cross-gap sag clearance.
- FIG. 16 shows a large G1 front group, a central G2/stop region, and a rear G3 section that is smaller than the leading group. Current SDs follow that profile: G1 surfaces are about 19.5-21.5 mm, the stop is 14.11 mm, and rear surfaces sit mostly between 15.5 and 17.5 mm.
- No SD values changed.

## 2026-10-30 — Fresh original-source shape and glass reinspection

- Original `patents/JP2014048488A.pdf`: Numerical Example4/¶0091 media and focus/aspheres PDF16–17, d-line587.56nm convention¶0080/PDF12, material conditions PDF6, Fig.16/PDF27. All25 refracting faces and both cemented boundaries were inspected directly; PDF sheet at600dpi has missing strokes. Re-downloaded exact publication PDF is identical hash `57ccff8908d9009257483dd347c9b9b06b01eb613653fe76001b686c3905450f`.
- Supplementary SAME-publication [native Fig.16 image](https://patentimages.storage.googleapis.com/f8/c5/2c/6bdb3e088badbb/2014048488-19.png),780×437px, resolves all outlines. Adjacent Fig.17 infinity F1.45/2ω63.79 confirms selected Example4; Fig.18 close prints F1.58/2ω58.32, conflicting with Example4 table F1.68/2ω58.35. Both close values are recorded; no forced table/plot harmonization or stop/control change. Native first/last vertices≈104–570,≈96.775mm →4.82px/mm. URLs/hashes in `/tmp/ftb3/source-supplements.json`. Abstract Fig.1 and other-example source images were not substituted.
- Front source outer132nativepx/4.82≈27.4mm: continuous S1A cap21→27.4, S2 preserves19.8 cap with land to27.4. L2's two independently drawn lands retain S3/S4 caps19.8/20.4 with outer22.2. Trying continuous S3 cap22.2 instead fails gap2→3:13.045mm intrusion >12.660allowed; preserve its optical cap. Source full S2 curve beyond19.8 remains subject to the existing rim-slope limit.
- G2 cemented doublet: common outer/interface21 (S13 already21; S14 grows17.5→21), S15 outer17.5→21 with inferred cut depth3.31/cap16.594420. Measured q≈0.789 (cap82/edge104nativepx), one-pixel ±0.0172 at4.82nativepx/mm; adopted q0.79021 lies in range. Full beams reach15.549903 +0.05 <cap16.594420; land4.405580mm. No `rimCutDepthSource` exemption. Source-linked common outline stays connected with a curved full-height cement interface.
- G3 doublet: S17 preserves clear15.5 and adds the drawn front land to17; S18 continuous interface16→17 meets retained S19outer17. L12's actual land is on the FRONT S22A, so preserve cap17 and add front extension18.3. Its curved rear S23 stays17: a full18.3 rear cap violates the narrow gap to L13; do not invent a rear land to bypass that bound. LastL13 remains17.3: full18.3 crosses its faces by0.278mm. Small few-pixel/weak ends elsewhere do not independently prove additional lands. No arbitrary partial outline or tolerance waiver.
- Both asphere coefficients preserved. S1A polynomial departure recomputed+1.464901mm at new cap27.4; S22A remains−0.762333mm at unchanged cap17. Public asphere/rim paragraphs synchronized. No source R/d, media coordinates, stop, focus/aperture controls, off-axis display fraction, tolerances or certification edits.
- Fresh glass: all13 source pairs exact and all13 retain compatible current coefficient models. No source C/F/g, θgF, ΔPgF or anomalous-material designation; νd averages in conditions are not partial-dispersion evidence. Labels now state qualified proxies/supplier-grade uncertainty. L5/L10/L11 actually resolve to FCD505, coefficientνd68.657103 versus source68.62, and stale public FCD515 production-identification wording is corrected. Current LBC3N coefficientsνd63.710956 support source63.71 without establishing supplier/melt. No APD badge or spectral override added.
- Full inferred-cut guard passes; a separate temporary source d0=164mm first-surface conjugate at close also passes (no authored certification added). Source close table/plot discrepancy remains. Actual9state SVGs viewed, connected compounds, max automatic trim0. Surface/full-cut, image-circle0undersized, ≥99%field, aperture within3%/no rim limiter, catalogue consistency and3shared glass suites/94tests pass. Identical pupil samples and source/control invariant proof recorded with final evidence in `/tmp/ftb3/`; the same65×65 pupil disk at5source-field fractions ×3focus states retains38,044samples, loses0, gains3,409, and blocks6,682inboth; these counts are not photometric flux.

## 2026-11-14 — Published finite-conjugate certification

Patent: JP2014048488A, Numerical Example 4.

| State (zoom/keyframe) | Field | Before | After | Source and axial residual |
|---|---|---|---|---|
| 0/1 | `focus.conjugates` | absent | 164 mm, `first-surface` | PDF p.17 (printed p.17), [可変間隔データ], 300mm column, d0 row: d0 = 164.0000; d10=1.0000; d15=5.4213; BF=47.0458 mm. Offset +0.001071695 mm (+0.354056 diffraction depths), `consistent`; other reference +22.487383370 mm (+4556.779174 depths). |

"物面 ∞ (d0)" appears in the d column of [面データ], immediately before surface 1 (PDF/printed p.16); d0 is the object-side surface interval. The declared reference is patent-defined.

The audit uses the open physical stop and the authored image plane. Published flags already include these keyframes. Prescription values, gap schedules and image position are retained.

## 2026-12-31 - Cross-section evidence

JP 2014048488A Numerical Example 4 Fig. 16, infinity. The separate patent image preserves the damaged PDF figure. A012 shows the same large concave entrance with rear land, thin negative L2, thick positive ahead of the large G1 gap, tapering compound before S and close rear cluster with smaller last positive. Retain constrained S22–23, floating d0=164 mm state and patent F1.45.

[sigma-global.com](<https://www.sigma-global.com/en/lenses/a012_35_14/>) · [patentimages.storage.googleapis.com](<https://patentimages.storage.googleapis.com/75/1f/88/c1fbfd2cb537df/2014048488-19.png>)

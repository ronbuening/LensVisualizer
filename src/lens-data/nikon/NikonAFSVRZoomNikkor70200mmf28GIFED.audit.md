# Audit Log — Nikon AF-S VR Zoom-Nikkor 70-200mm f/2.8G IF-ED

Patent: US 2003/0133200 A1, Example 1, Figure 1

## 2026-08-14 — Screenshot, patent-figure, label, and glass review

### Semi-diameters

| Element / surfaces | Before | After | Evidence |
|---|---:|---:|---|
| L47, 35–36 | 14.0 / 14.0 mm | 15.8 / 15.7 mm | A 300 dpi Figure 1 hand measurement shows L47 and L48/L49 at essentially equal aperture; the smaller integration value was an overcorrection. |

The remaining silhouettes match Figure 1 within the audit tolerance, and the restored pair passes geometry validation.

### Labels and glass

- Added L11–L49 source identifiers as `diagramLabel` values and shortened group/doublet annotations to prevent collisions while preserving the patent labels.
- Corrected the displayed product designation from `f/2.8 G` to `f/2.8G`.
- Marked L12, L13, L31, L32, and L47 as inferred ED/APD because the repeated `498825` coordinate exactly matches Nikon's five-ED production count.
- All 21 physical glasses already resolve to coordinate-compatible Sellmeier curves; no new catalog row was justified.

## 2026-10-30 — Fresh original-patent shape and glass reinspection

- Directly viewed `patents/US20030133200A1.pdf`: Example 1 Fig. 1 on PDF page 2 at 600 dpi (native raster 300 ppi); complete Table 1 and definition ¶0110 on PDF pages 63–64, at d = 587.6 nm. All 21 media and the three zoom/focus stations were inspected directly. Every convex/concave/cemented face was reviewed separately from field stops, arrows and leaders.
- Shape verdict: retain all existing geometry, including the correctly restored near-equal L47/L48–L49 heights. No additional reliably separated cap/flat-stroke endpoint was found; shallow nearly plane profiles do not alone prove an opaque land. No inferred cut or extension was added. All three nominal axial stations already clear; no raise proposal. Existing source FT194/196 correction, focus/zoom motion, folded-out field-stop lengths and gap tolerance remain unchanged.
- Fresh glass verdict: all 21 source nd/νd pairs retained and 21 compatible catalog curves confirmed. No per-element C/F/g indices or partial-dispersion ratios are printed, so all spectral fields/channels remain unchanged. Vendor-unresolved class labels mean production supplier/melt is unknown, while chromatic tracing has qualified catalog coverage. The five inferred ED/APD positions remain production/coordinate correlations, not source anomalous-dispersion measurements or fluorite/APO identifications. No filter plate is printed in the selected numerical example, and none is invented.
- Validation: surface/image-circle/aperture pass; three traced nominal apertures approximately f/2.88 and within 3%, no new cuts to probe. Nine focus/zoom SVGs finite and viewed, hidden trim zero. Independent 62-media batch source/curve/optical-invariance guards pass; shared dispersion/resolver parity tests pass (2 files / 93 tests). Current public glass/shape coverage synchronized; no data/engine change needed.

## 2026-11-14 — Published finite conjugates

Patent: US20030133200A1, Example 1.

| State (zoom/keyframe) | Field | Before | After | Source and axial residual |
| --- | --- | --- | --- | --- |
| 0/1 | `focus.conjugates` | None | 1241.9566 mm, `first-surface` | PDF p. 64, Example 1, Table 1, Variable distance upon focusing and zooming, <Focused at closest distance>, Wide-angle column, D0 row; D0 = 1241.9566; D5=4.43994 mm, D9=12.24271 mm, D16=34.06279 mm, D21=7.92945 mm. Image minus authored plane: -0.0000134679 mm (-0.00138176 diffraction depths), `consistent`. Alternate reference: 116.70400889102757 depths. |
| 1/1 | `focus.conjugates` | None | 1241.9566 mm, `first-surface` | PDF p. 64, Example 1, Table 1, Variable distance upon focusing and zooming, <Focused at closest distance>, Middle column, D0 row; D0 = 1241.9566; D5=4.43994 mm, D9=26.78505 mm, D16=25.29743 mm, D21=2.15247 mm. Image minus authored plane: +0.0000107775 mm (+0.00110573 diffraction depths), `consistent`. Alternate reference: 247.02267006087303 depths. |
| 2/1 | `focus.conjugates` | None | 1241.9566 mm, `first-surface` | PDF p. 64, Example 1, Table 1, Variable distance upon focusing and zooming, <Focused at closest distance>, Telephoto column, D0 row; D0 = 1241.9566; D5=4.43994 mm, D9=40.87095 mm, D16=1.96176 mm, D21=11.40223 mm. Image minus authored plane: +0.0001311226 mm (+0.01345266 diffraction depths), `consistent`. Alternate reference: 807.0329954648524 depths. |

Reference definition (¶0110, PDF p. 63 (printed p. 5); units ¶0111): “D0 denotes the distance between an object and the object side surface of the lens L11 in the first lens group G1.”

## 2026-12-22 — S28 and S34, defer

US 2003/0133200 A1, Example 1. The rear S2 and S3 field stops occupy different spaces behind S27 and S33. Test
the two spaces separately. Obtain both splits and radii before assigning the observed shading to either.

Wide-open exact traces on a 24 × 24 pupil grid. Loss is the largest extra rejection among passing
off-axis cells at either illustrative radius. The existing transcription supplies no measured openings.

| Test location | Peak axial / all rays, mm | Trial radii, mm | Extra loss, % |
| --- | ---: | ---: | ---: |
| 50% of gap after S27 | 15.20 / 16.32 | 15.66 / 16.42 | 1.4 / 0.0 |
| 50% of gap after S33 | 12.08 / 14.65 | 12.44 / 13.04 | 20.3 / 12.3 |

## 2026-12-22 — S28 and S34 source check

[US 2003/0133200 A1](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20030133200), Fig. 1 and
Table 1 (PDF 2, 64). S2 and S3 flank the vibration reduction subunit. S28 is 19.0000 mm behind S27, then
1.6216 mm to S29. S34 is 2.6784 mm behind S33, then 4.0000 mm to S35. These axial legs are constant. The φM =
30.4 mm annotation is on S29. It cannot size both field stops. Keep separate probe positions and the centered
group. Neither field stop has a confirmed opening. The peak sampled radii at the printed positions are 15.104
and 14.529 mm, excluding unsolved field targets.

## 2026-12-23 — S28 and S34 against the printed coma curves, no change

[US 2003/0133200 A1](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20030133200), Figs. 2–4 (PDF
3–5), plots coma at five image heights in three zoom states at infinity. Traced without rims, the lower ends at Y = 21.6 and 15.1 mm meet S38 at
17.2–17.5 mm in all three states. The 10.8 mm ends meet S29 at 14.95–15.03 mm, within 1.7% of the printed φM = 30.4 mm.
The same rays spread over 12.0–15.2 mm at S28 and 13.9–15.4 mm at S34. Neither field stop ends them, so S2 must be at least 15.2 mm
and S3 at least 15.4 mm in radius. Both stay omitted.

The rear rims S35–S39 are 15.6–15.8 mm, smaller than the 17.4 mm that these rays need. The model vignettes the lower
beam more than the patent does. That is a rim question for a separate figure pass.

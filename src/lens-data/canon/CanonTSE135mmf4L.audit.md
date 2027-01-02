# Audit Log - Canon TS-E 135mm f/4L Macro

Patent: JP 2018-132674 A, Numerical Data 1 (Mizuma / Canon)

## 2026-06-23 - Patent geometry and glass review

### Source note

- The exact cited patent PDF was not present in the untracked local `patents/` folder during this pass, so the official Google Patents PDF was fetched to `tmp/pdfs/JP2018132674A.pdf` for direct review.
- The first patent figure was checked against the data-file layout: fixed positive L1, moving negative FN group, fixed aperture stop, moving positive FP group, fixed rear RF group, and image plane order all match.

### Retained-data audit

- Confirmed Numerical Data 1 surface rows 1-19 against the data file: radii, spacings, nd, vd, variable d5/d10/d11/d16, focal length 133.00 mm, F-number 4.05, half field 14.19 degrees, image height 33.63 mm, total length 183.76 mm, BF 78.33 mm, and group focal lengths L1=104.40, L2/FN=-71.94, stop=infinity, L3/FP=42.19, L4/RF=-56.59.
- Confirmed the patent does not publish effective diameters. The data-file SDs remain reconstructed renderer-safe values derived from the F/4.05 entrance-pupil solution, official 82 mm filter size, and geometry checks.

### Glass corrections

| Element | Before            | After                                       | Justification                                                                                                                                                                                                                  |
| ------- | ----------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| G1      | `S-BSM25 (OHARA)` | `N-SSK5 (Schott; S-BSM25 class equivalent)` | Patent row 1 gives nd=1.65844, vd=50.9. The stored line indices match the 658509 dense-crown class, and the runtime catalog already has a coefficient-backed Schott N-SSK5 entry for that pair; S-BSM25 is unresolved locally. |

### Analysis sync

- Updated the G1 prose, glass table, and source note to use the N-SSK5 catalog-equivalent label while preserving the S-BSM25 class context.

## 2026-10-30 - Scoped native shoulder, published partials and current movement review

The actual June 23 geometry/glass entry and its acquisition history above are preserved. Unchanged numerical conclusions are reused with that date. Current reopening addresses unsupported catalog overrides, genuine Table 1 partials, a resolved S7 outer shoulder and current source/model limitations; it is one current reviewed configuration, with no extra reused-entry count.

Exact current original `patents/JP_2018132674_A.pdf`, SHA-256 `e715466e2911d808a3fb799511de96aab79cdab0110b3cb6b6ffd74e3b2c59bc`; first page confirms JP 2018-132674 A, Akira Mizuma / Canon, August 23, 2018. Numerical Data 1, paragraph 0059, PDF/printed 10-11: all nineteen rows, eleven media, four moving gaps and infinity/near endpoints. Table 1 is page 14. Figure 1(A)/(B) and Figure 2(A)/(B) are page 15. Paragraphs 0027-0036 on pages 6-7 define θgF, the same linear normal used by the engine and the named source members; paragraph 0059 explicitly defines d-line nd/vd. No other publication is substituted.

Native figure is 1653 x 2338 one-bit at 200 ppi. A 600 dpi render is 3x upsampling; pixel detail shown at 10x nearest-neighbor is magnification only. Axial scale is about 356 native pixels across 183.77 mm, about 1.94 px/mm; schematic vertical scale about 1.8-2.0 px/mm, practical inferred-height uncertainty +/-2 mm. All eleven elements, concave ends and four cemented interfaces were inspected. No hybrid layer, filter, rear plate or cement medium is tabulated.

S7 rear air-side shoulder is resolved at native rows 338-345 and 401-408 before the optical curve separates inward, excluding the adjacent weak S8 outline. Outer `rimExtensionSd = 19.8` restores the connected G4 blank while preserving clear `sd = 15.95`. No other cap changes, cut, opaque bonded land or disconnected wing. A full-clear S6/S7 = 18 mm trial passes geometry/aperture/field checks but curves through the resolved outer stroke and is rejected. Retained S7-S8 sag is 4.653230 mm against unchanged allowed 4.689 mm in the 5.21 mm gap; no guard or source R/d changes. Actual source metadata becomes Numerical Data 1 and printed design focal length 133.00 mm; optical/control values remain protected.

All eleven nd/vd pairs and existing compatible curves remain. Thirty-three catalog nC/nF/ng fields and seven unsupported dPgF fields are removed. Four catalog partial overrides are superseded by genuine selected Table 1 partials: G2/L1p and G8/FPp θ = 0.538 / ν = 81.54, G6/FNp θ = 0.599 / ν = 29.13, G9/FPn θ = 0.612 / ν = 24.80. Retaining surface Abbe values 81.5/29.1/24.8, engine/source linear normal 0.6438-0.001682ν gives dPgF +0.031283, +0.0041462 and +0.0099136. Derived digits do not exceed source three-decimal θ precision. Four APD flags now cite genuine source evidence; no partial is invented for the other seven media. Catalog curves are qualified proxies, not historical supplier, melt or chemistry evidence. Public glass labels/table/prose are synchronized.

The source gap sums 50.48/50.46 mm yield literal tracks 183.77/183.75 mm versus stated 183.76 mm and fixed-group prose. A structured unresolved note preserves the discrepancy without assuming a unique rounding repair. No R/d, glass pair, source gap endpoint, stop, aperture preset, focus or movement control is changed.

Surface/image-circle checks pass, aperture census passes within 3% and default format field passes. Source infinity 14.19-degree vector chief clears to Y33.656773 versus stated 33.63. Fixed derived iris remains 12.91694095 mm; exact-working infinity is 4.105832 versus 4.05. At 65 focus controls x 8 presets all 520 calls trace before/after. Collimated control grids through focus-adjusted geometry retain axis 193/193 and endpoint format-edge 185/193 and 193/193; they are separate from finite-object illumination.

Actual Gaussian finite-object checks inverse-solve image Y 0/16.815/33.63 at 64 positive focus positions. All 192 chiefs converge/clear; 35,944 rays pass, 1,112 clip, zero failed/unaimed, identical before/after. Source close axis/half/full counts 193/193/188 of 193. Gaussian close 0.487738157 m and m -0.49985157 remain distinct from label 0.486 m (image residual +0.437977 mm). Worst display-plane interpolation residual -11.483210 mm at focus 0.5625; Gaussian 0.662689098 m versus label 0.864 m. Source gap endpoints do not validate continuous distance labels.

Source Figure 2(B) near Fno 5.60 and paragraph 0048 / page 9 preference for a focus-varying iris are retained explicitly. No physical diameter schedule is published. Current fixed iris gives close exact-working 4.710904, so source near f-number fidelity is not claimed; no schedule is fitted.

Public rigid-pose sensor-locked collimated fields cover 75 poses (focus 0/.5/1; shift -12/−6/0/6/12 mm; tilt -10/−5/0/5/10 degrees), 375 center/corner requests. 353 usable / 22 unresolved chiefs; 512-bracket retry retains 22 unresolved without tolerance changes. Of prepared rays, 65,921 complete physically, 2,160 clip and 48 fail; zero unaimed. Sensor usable/missed classifications are 27,753/38,216 and are not physical transmission counts. Finite moved-object illumination and the unmeasured rear-vertex fallback hinge remain unvalidated. All 715 centered and 825 moved SVG paths finite/closed/connected, zero hidden trim; actual source endpoint renders compared with native Figure 1. Source fidelity, sampled runtime and production movement correlation remain distinct.

The source also explicitly identifies these materials as anomalous, beyond printing their partials: PDF/printed page 8 paragraph 0037 describes FPp/G8 under conditions (4)–(6); paragraph 0040 describes FNp/G6 under (8)–(10); paragraph 0042 describes L1p/G2 under (11)–(13). Paragraph 0033 on page 7 describes FPn/G9 as low anomalous dispersion under (1)–(3). These passages support the four source APD badges, including FNp's small positive deviation; a printed partial alone would not justify the badge. This adds exact paragraph references to the October 30 review without repeating or redating source inspection.


## 2026-10-31 — Source-vector catalog follow-up

Exact local original JP 2018-132674 A, Numerical Data 1, paragraph 0059 PDF/printed pp10–11. Numerical nd/νd are explicitly d-line coordinates. Paragraphs 0029–30 pp6–7 define g435.8/F486.1/d587.6/C656.3nm and θgF; conditions3/6/10/13 use the same0.6438−0.001682νd linear comparison as the engine. Table 1 p14 separately prints θ0.538 and higher-precision ν81.54 for L1p/G2 and FPp/G8, while surface rows3 and14 retain ν81.5. Preserve both source precisions; reconstructing the published ratio with surfaceν is a model conversion, not a replacement for Table 1's value.

Retain S-FPL51 for G2/G8 rather than H-FK61. H-FK61's raw θ0.538014220 is closer to the printed0.538 than S-FPL51's0.537459539, but the source gives θ to only three decimals and the traced g ratio already remains0.538 through the genuine source partial. Against the surfaceν81.5, F−C span error worsens from−0.056415% to−0.138263%. The fuller source Table 1ν81.54 favors the existing curve even more strongly: its catalogν81.545888 is much closer than H-FK61ν81.612838. A ratio-only label swap does not improve the source-constrained traced partial and worsens the available Abbe evidence.

All four genuine source θ conversions/APD flags, all eleven source pairs and every optical/control number remain unchanged. No C/F/g values are published for individual media here and none is manufactured. Figure 1(A)/(B), PDFp15, is part of the native 1653×2338 page at 200 ppi. The relevant L1p and FPp complete cemented members were inspected without remeasuring their caps or altering their interfaces. Completed 2026-10-30 shape/movement coverage and actual June23 history remain reused. Fixed iris versus source near-f-number limitations, finite/interpolated focus, source track discrepancy and moved-optics/tilt/shift launch limits remain exactly as documented; this catalog follow-up does not certify a new moved-field model.

This is a scoped source/catalog assignment follow-up, not a new whole-lens shape review. Source reference/table pages were rendered at180dpi, separately from native figure pixels. No upsampled figure detail is treated as new evidence. The preserved production-correlation and sampled-runtime limits remain separate from source fidelity. No shared catalog row, tolerance, test or engine change is introduced.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “至近（撮像倍率０．５倍）” → `"0.5"` | JP 2018-132674 A, Numerical Data 1 (PDF p. 11) | 303.99 mm, first-surface | in focus 0.49985; at the declared distance 0.49985; −0.02 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-31 — Rear doublet rim

[Canon Camera Museum section](https://global.canon/ja/c-museum/wp-content/uploads/2018/10/ef465-lens-construction.png) and JP 2018-132674 A, Fig. 1(A), p. 15, both put the rear doublet at approximately the height of the adjacent cemented pair. The Canon half-height is about 40 px over a roughly 248 px glass span (105.44 mm), or 17 mm. The patent gives roughly 15–16 mm with the drawing uncertainty above. S17–19 now share the adjacent 17.3 mm estimate. The former 20.8–21 mm tips ran beyond both sections. No distinct flat land or depth cut is visible there. The resolved S7 shoulder stays intact.

Wide-open sensor-locked trial, three focus settings, five shifts and five tilts, center and four corners, seven radial rings and 24 azimuth samples. The same 353 of 375 samples returned throughput. Four changed by over 0.1%, with a maximum reduction of about 3%. The 22 missing samples remain unresolved. The 14.19° infinity chief solve converges in both versions.

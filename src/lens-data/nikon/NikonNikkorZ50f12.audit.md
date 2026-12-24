# Audit Log — Nikon NIKKOR Z 50mm f/1.2 S

Patent: WO 2021/241230 A1

## Historical audits prior to 2026-09-08

The May–August review of WO 2021/241230 A1, Example 1 replaced early missing-source flags.
The June relabels below kept the patent coordinates. The August surface-6 review then matched
L13 to HIKARI J-KZFH4 (1.552981/55.07). L44 had been matched to J-BK7. All 17 media have compatible
catalog curves. Supplier identity remains unverified. Geometry was unchanged.

[Detailed source readings and superseded decisions](https://github.com/ronbuening/LensVisualizer/blob/aa4fb6b789ad30f0f2c2986e555d946498cca5cc/src/lens-data/nikon/NikonNikkorZ50f12.audit.md#L5-L51)

| Element / row | Patent nd/vd | Before | After | Disposition |
|---|---|---|---|---|
| L12 / row 3 | 1.94595 / 18.0 | `E-FDS1-W (HIKARI)` | `FDS18 (HOYA, patent nd/vd match; E-FDS1-W relabel)` | HOYA FDS18 round-trips the stored patent pair. |
| L13 / row 5 | 1.55298 / 55.1 | `S-TIL25 (OHARA)` | `Unmatched (patent nd=1.55298/vd=55.10; no public catalog candidate)` | No public catalog candidate clears the consistency threshold. |
| L19 / row 17 | 1.73800 / 32.3 | `S-NBH52V (OHARA)` | `S-NBH53V (OHARA, patent nd/vd match)` | OHARA S-NBH53V clears the prior S-NBH52V mismatch. |
| L32 / row 26 | 1.76450 / 49.1 | `S-NBH56 (OHARA)` | `S-LAH96 (OHARA, patent nd/vd match)` | OHARA S-LAH96 round-trips the stored patent pair. |

## 2026-09-08 — First-hosted audit, lens 11

- Source: local WO2021241230A1.pdf, title p1, equation (a) p26, Table1 pp28–31, Fig1 p63. Source is now available; older source-blocker notes above are historical.
- All R/d/nd/vd rows visually cross-checked. Retained dummy-plane collapse −3+3.1=0.1 mm. Replaced incomplete 10.81 mm last gap with 10.81+1.6/1.5168+d36 = 12.5668523/12.5658523 mm. Source d0=467.50 mm gives modeled close distance 630.2598523 mm, replacing the unsupported 0.45 m label. Source FNO1.23 now controls the iris.
- Equation (a) prints 1−κy²/r². Corrected K to κ−1: 14.2295, −1.1159, 8.4794. Restored source A16 terms −2.27720e−22 and +1.17040e−21; at h18 these add −0.0276542 and +0.1421328 mm, respectively. All other aspheric coefficients match Table1.
- Figure1 at 600 dpi, rotated 270 degrees for reading: first/last optical vertex span about2771px for150.194mm. Front rims approximately28–31.5mm; rear about19–20mm. Revised the former small unsupported SDs accordingly. Rejected S4=28.5 because S4/S5 combined sag17.39 exceeds14.859mm allowance; S4=26.5 passes. Rejected rear S31/S32A=19.5 and18; retained S31=17.75,S32A=18 to respect7.76mm gap. Other selected values in data. No hidden trimming at infinity/midpoint/close.
- Corrected FCD505/S-FPM2 mixed labels to existing J-PSKH4 (L14–L17 and approximate L31) and J-PSKH1 (L18/L22) catalog counterparts. All17 elements resolve within existing compatibility rules. Kept original patent indices/Abbe values and explicit supplier-neutral labels. Only J-PSKH1 pair retains inferred APD; ν≈67 alone no longer marks the other five elements APD.
- Rewrote public analysis with the correct source station, conic convention, filter omission, source/catalog distinctions, and constrained rim estimates. Removed unsupported production-motor and exact-production-prescription claims.
- Production infinity/close/motion chart inspected before edits. Local infinity/close/midpoint/f16 inspected after: f1.23/16, close63cm, named gaps19.16/2/1.9→11.44/3.58/8.04, midpoint15.30/2.79/4.97, BF12.57, EFL51.29→47.51 (mid49.35). Chart shows distinct F1/F2 objectward movements7.727/6.143mm with zoom disabled. Stop40.85mm wide open and3.14mm atf16. No overlapping glass in the live diagram.
- Surface and image-circle probes pass. Five focused regressions pass: independent sag pins, preserved finite object leg, independent group motion, glass counterpart resolution, hidden-rim trimming. Full tests/build/glass reports remain for batch11–20.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Re-read Example 1 Table 1 on PDF pp. 30–31 (printed pp. 28–29): d34 = 10.810; surfaces 35–36 are a 1.600 mm plate,
  nd 1.51680, νd 63.9 (labelled FL in Fig. 1, p. 63); d36 = 0.702 / 0.701 (infinity / close). Glass label Hikari J-BK7
  (1.51680 / 63.88, resolver-compatible, same label as L44).
- Surface 33 now stores the physical d34 (10.810 / 10.809) instead of the folded 12.566852 / 12.565852, with
  `rearPlates` FL and gapAfter 0.702 mm; the close station's 0.001 mm d36 change is carried in d34. Paraxial check
  against the previous data: EFL identical and defocus unchanged at both focus keyframes (the old fold was exact).
- Physical track grows by 0.545 mm to 163.306 mm, matching the patent's 163.307 mm total length to rounding.
  `closeFocusM` is now the physical close object-to-image distance, 0.630805 m (was the air-equivalent 0.6302599 m); it only labels focus distance.

## 2026-10-27 — Rim-cut figure review

Figure 1 (PDF p. 63, native 300 ppi raster, 9.241 px/mm from the S1–S33 vertex span) was read element by element for
flat lands square to the axis at the rims of concave faces, the shape `rimCutDepthMm` draws: the infinity panel's
lower half, cross-checked on the close-focus panel's upper half.

| Surface | Figure land (cap end ÷ element edge) | Cut depth | Cut radius | sd | Largest stated axial ray |
|---|---|---|---|---|---|
| 2 (L11 rear, R 46.022) | 0.905; sd raised 28.5 → 31.5 (S1's edge) | 9.89 mm | 28.50 mm | 31.5 | 20.65 mm |
| 5 (L13 front, R −43.988) | 0.950 | 9.69 mm | 27.54 mm | 29 | 22.66 mm |
| 7 (L14 front, R −82.014) | 0.973 | 5.37 mm | 29.19 mm | 30 | 25.87 mm |
| 17 (L19 rear, R 40.041) | 0.850 | 6.37 mm | 21.67 mm | 25.5 | 20.80 mm |
| 32A (L44 front, R −64.588) | 0.939; not cut (see the beam rule) | — (was 2.96 mm) | — (was 18.01 mm) | 18 | 6.13 mm |

- Face 2: the figure draws L11's edge at its front face's height (31.4 mm) with the land at the old stored rim (figure
  cap end 28.4 mm), so the cut sits at the old sd: the clear radius goes from the old 28.5 mm rim to the 28.5044 mm
  cut radius, and the beams reach 27.3534 mm there. Face 32A: the figure draws L44's edge at 19.5 mm with the land at
  18.3 mm, but 32A keeps its 18.0 mm rim, the asphere's designed extent, with no cut (see the beam rule).
- Lands seen but not cut: face 4 (L12 rear, figure 0.970 of L12's 28.5 mm edge) and face 31 (L43 rear, figure 0.922
  of a 19.8 mm edge, meeting L44's land at one plane). Raising either to its partner's sd with the cut at the old rim
  is refused by the gap check: 4→5 combined sag 15.61 > 14.859 mm allowed, 31→32A 7.00 > 6.984 mm. Face 19 (L21
  front, 0.958 in both panels) would put the cut at 18.20 mm, below the close-focus stated axial ray (19.25 mm, which
  already exceeds sd 19); not authored.
- Concave faces with no land: 12, 14, 28 and 33 (R 275–795 mm) run straight into their element edges; any land there
  is below the raster's resolution.
- Stop plane: face 17's cap reached 1.38 mm past the fixed stop plane (sag 9.17 mm at sd against the 7.79 mm gap); the
  figure's land now clears it by 1.42 mm. Face 19's cap clears the stop by 6.20 mm at close focus.
- The stated f/1.23 still traces (`audit:aperture` unchanged: no rim, trace or failed rows, no rim-cut limiter); the
  image-circle audit passes. `clearap` finds no full-field rim rays for this lens (the stop-edge rays at 22.8° fail in
  the front group or at 24A), so a meridional-fan probe with the cut radii as clear radii was used: the full-field fan passes
  42.3 % at infinity and 56.0 % at close focus, unchanged, and is also unchanged at 10 and 15 mm image height. The cuts
  on 2, 5, 7 and 17 clear the traced wide-open beams by their margins and clip none of their rays (see the beam rule).
  With 32A back at its 18.0 mm rim and uncut, the engine half-field is 23.999°, as before the review.

## 2026-10-27 — Rim-cut beam rule

An inferred rim cut must clear every traced ray of the wide-open beams by the larger of 0.05 mm and 0.3 % of its
radius, at every field, zoom and focus state, traced through the lens without its inferred cuts (`validateRimCutBeams`,
set in the #928 review). The beams are traced on the paraxial stop (#933) with the rule's current search, which
follows each beam to the field where it vanishes and refines near a cut on the full measurement. Traced against that
rule and the designed rims, these cuts from the figure review above were changed:

- Surface 7: the beams reach 29.1046 mm there (focusT 0.10, 14.40°), past the figure's 29.19 mm cut less its
  0.0876 mm margin. The depth goes from 5.37 to 5.38 mm, which puts the cut radius at 29.2152 mm; the land is shorter
  than the figure's.
- Surface 32A: back to its designed 18.0 mm rim with no cut (it was sd 19.5 with the cut at 18.0). Raising sd
  extended the asphere past its designed extent; the land the figure draws at 18.3 mm is not modelled. This agrees
  with the 2026-09-08 audit, which rejected larger rear rims and kept S32A at 18.

Every remaining cut clears the beams by its margin, and the surface audit and the beam rule pass:

| Surface | Cut radius | Beams reach | Where (focus, field) | Clearance | Margin | Spare |
|---|---|---|---|---|---|---|
| 2 | 28.5044 mm | 27.3534 mm | infinity, 24.00° | 1.1510 mm | 0.0855 mm | 1.0655 mm |
| 5 | 27.5427 mm | 26.4654 mm | focusT 0.10, 14.40° | 1.0773 mm | 0.0826 mm | 0.9947 mm |
| 7 | 29.2152 mm | 29.1046 mm | focusT 0.10, 14.40° | 0.1106 mm | 0.0876 mm | 0.0230 mm |
| 17 | 21.6691 mm | 20.2864 mm | focusT 0.90, 4.00° | 1.3827 mm | 0.0650 mm | 1.3177 mm |

Figure scale and land length. The figure review's 9.241 native px per lens mm comes from the S1–S33 vertex span. Each
q range is ±(1 + q) / (sd × 9.241 px/mm):

- 2: q 0.905 ± 0.0065 (0.898–0.912) on a 291 px edge; the cut sits at the old rim, 0.905 of sd; land 2.9956 mm.
- 5: q 0.950 ± 0.0073 (0.943–0.957) on a 268 px edge; the cut is at q × sd; land 1.4573 mm.
- 7: q 0.973 ± 0.0071 (0.966–0.980) on a 277 px edge; the cut, moved out by the beam rule, is at 0.974 of sd, inside
  the range; land 0.7848 mm.
- 17: q 0.850 ± 0.0079 (0.842–0.858) on a 236 px edge; the cut is at q × sd; land 3.8309 mm.

Every land is longer than the 0.1 mm minimum, and no q range reaches 1.


## 2026-10-29 — Patent rim-extension review

Directly re-read `patents/WO2021241230A1.pdf`, PDF p. 63, Figure 1 / Example 1, including a 600 dpi crop of the complete infinity section and the close-focus panel. Every concave air face and square outer edge was compared. The native scale remains 9.241 px/mm from the S1–S33 vertex span.

| Surface | Clear `sd` before → after | `rimExtensionSd` before → after | Figure evidence |
|---|---|---|---|
| 32A, L44 front | 18 → 18 mm | absent → 19.5 mm | Flat land to L44's rear-face rim; q about 0.939, native one-pixel range 0.928–0.950. |

The extension preserves the designed 18 mm aspheric cap. The asphere is not evaluated out to the taller rim. Existing cuts on 2, 5, 7 and 17 are retained, including surface 7's beam-clearance adjustment.

Two other lands remain limited by the existing gap policy. Trials keeping their original caps but extending 4 to 28.5 mm and 31 to 20 mm fail the gap checks: 4→5 intrusion 15.614 mm against 14.859 mm allowed, and 31→32A 7.009 mm against 6.984 mm allowed. Those trials were reverted; no tolerance was relaxed. Surface 19's figure cut would enter the close-focus beam and remains unauthored. Other concave faces run into their corners.

Validation: `audit:surface` and `audit:image-circle` on the accepted 32A extension; parent records full gates with the three-lens commit.


## 2026-10-29 — Glass-only reinspection

Fresh direct review: `patents/WO2021241230A1.pdf`, Example 1 / Table 1, PDF pp. 28–30. Prescription table images were rendered and read again for this pass; earlier audit notes were used only to locate them. Checked every stored medium against the source's d-line nd/νd columns, including bonded layers and rear plates separately. All source indices and Abbe numbers are retained.

| Medium | Source nd / νd | Current coefficient-backed proxy | Verdict |
|---|---|---|---|
| L11 | 1.64000 / 60.1 | S-BSM81 | source pair retained; compatible proxy |
| L12 | 1.94595 / 18 | FDS18 | source pair retained; compatible proxy |
| L13 | 1.55298 / 55.1 | J-KZFH4 | source pair retained; compatible proxy |
| L14 | 1.59349 / 67 | J-PSKH4 | source pair retained; compatible proxy |
| L15 | 1.59349 / 67 | J-PSKH4 | source pair retained; compatible proxy |
| L16 | 1.59349 / 67 | J-PSKH4 | source pair retained; compatible proxy |
| L17 | 1.59349 / 67 | J-PSKH4 | source pair retained; compatible proxy |
| L18 | 1.59319 / 67.9 | J-PSKH1 | source pair retained; compatible proxy |
| L19 | 1.73800 / 32.3 | S-NBH53V | source pair retained; compatible proxy |
| L21 | 1.72047 / 34.7 | S-NBH8 | source pair retained; compatible proxy |
| L22 | 1.59319 / 67.9 | J-PSKH1 | source pair retained; compatible proxy |
| L31 | 1.59306 / 67 | J-PSKH4 | source pair retained; compatible proxy |
| L32 | 1.76450 / 49.1 | S-LAH96 | source pair retained; compatible proxy |
| L41 | 1.61800 / 63.3 | S-PHM52 | source pair retained; compatible proxy |
| L42 | 1.90265 / 35.8 | J-LASFH9 | source pair retained; compatible proxy |
| L43 | 1.61266 / 44.5 | N-KZFS4 | source pair retained; compatible proxy |
| L44 | 1.51680 / 64 | J-BK7 | source pair retained; compatible proxy |

Coverage: 17 physical lens elements, 17 authored media, 17 modeled media resolving to dispersion curves; 1 rear plate(s) checked separately (FL 1.51680/63.9, J-BK7). Compatible curves are spectral proxies, not evidence of the production supplier, melt or material chemistry.

All seventeen lens-glass pairs and labels are retained. J-PSKH4 for L31, S-LAH96 for L32 and N-KZFS4 for L43 are non-identical compatible proxies, not exact identities (Δnd about +0.00043, −0.00065 and +0.00070 respectively). Source partial dispersion is not published for any element of this example; the existing L18/L22 APD designations remain catalog inferences. No authored dPgF or per-lens line-index override was found. The rear FL plate (1.51680/63.9) remains separately source-matched. No optical data or geometry changed.

Verification: current-label resolver and native-coordinate compatibility sweep plus `assertCatalogConsistent()`; shared `dispersion.test.ts` and `partialDispersionLine.test.ts` checks. No catalog tolerance was relaxed. Full repository gates are recorded by the parent at the three-lens commit boundary.

## 2026-11-14 — Published finite-conjugate certification

Patent: WO 2021/241230 A1, Example 1.

| Zoom / keyframe | Field | Before | After | Source and paraxial residual |
|---|---|---|---|---|
| 0 / 1 | `focus.conjugates` | absent | 467.5 mm, `first-surface` | Example 1, Table 1 variable-spacing data, near column, PDF pp. 30–31 (printed pp. 28–29); d0 = 467.50 mm. Image minus authored plane: 0.000393866833 mm (0.217133379 diffraction depths); other reference: 1259.94119 depths; consistent. |

Reference basis: patent-defined. Paragraph 0112 (PDF pp. 26–27): 「ｄ０は物体から最も物体側のレンズ面の頂点までの光軸上の距離を示す。」

The source gap columns match the authored keyframes. The declarations preserve all optical surfaces, gaps, rear plates and the authored image plane.

Patent d19=11.437, d23=3.584, d27=8.043, d34=10.810, d36=0.701 mm. The existing model carries the d36 decrease of 0.001 mm in gap 33 (10.809), with rearPlates.gapAfterMm=0.702; this leaves the physical last-surface-to-image distance equal to the printed stack. No gap is changed.

## 2026-12-22 — S9, defer

WO 2021/241230 A1, Example 1. S9 has signed intervals −3.000 and +3.100 mm. Keep the net 0.100 mm. The 90%
lower 30 lp/mm goes .560 → .599 or .568 for 28.45 or 29.85 mm. The archived 28.45 mm trial improves the lower
chart error while worsening the upper. A virtual row and opposite chart trends cannot identify a diaphragm.
Require a source opening.

The 28.45 mm trial at infinity changes the 21.63 mm corner pupil fraction from 0.359 to 0.339 and relative
illumination from 0.271 to 0.256. These are wide-open sensitivities. The positions come from the existing
transcription or section readings. No fresh scan measurement was available.

## 2026-12-22 — S9 source check

[WO 2021/241230 A1](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=WO002021241230A1), Fig.
1 and Example 1 (PDF 29–31, 63). No separate S9 tip pair. The signed −3.000 / +3.100 mm intervals place the
flat row inside the S8 projection, leaving 0.100 mm vertex spacing in group A. The FL plate and working S19
are distinct. The S9 row lacks a clear diameter. Retain the signed sum and FL. An inferred radius would
require identifying an actual independent edge.

## 2026-12-23 — Patent S9 and S8, geometry resolved, no opening

[WO 2021/241230 A1](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=WO002021241230A1), Example 1,
Table 1 (PDF 29): S8 is followed by −3.000 mm, S9 is plane (r = 0.00000), and S9 is followed by +3.100 mm to S10, the
catalog's row 9. The iris is S19, labelled 絞り.

- **Air region.** The S9 plane lies inside L14 up to 17.53 mm from the axis and in air beyond. An opening larger than
  that would be a real ring. At 28.45 mm it would clear the S8 cap by 5.3 mm and L15 by 6.7 mm. L14, S9 and L15 belong to group
  A, whose spacings do not change with focus, so the clearance holds throughout.
- **Bounds.** The f/1.23 axial beam reaches 27.42 mm at that plane, and no modeled ray passes beyond 30.62 mm at any
  focus. Only an opening between those radii could act. On S8 itself the axial beam reaches 26.36 mm.
- **Figure 1** (PDF 63, 4.63 px/mm). The only ink at the S9 plane in either panel is the axis and the S8 curve, at
  ±17.5 mm. The iris is drawn as a stroke pair. No stroke marks S9.

The source places S9 and gives it no edge. The coma curves below end elsewhere, so keep both faces unlimited and S9 omitted.

## 2026-12-23 — S5 opening from the printed coma curves, adopted; S24A read and left out

Add `clearSd: 24.6` on S5 (L13 front) and keep its drawn rim and land. The same curves give a 17.2 mm limit on S24A (L31
rear). It was modeled for a time in this pull request and then removed by the maintainer's decision, because photographs of the production
lens fit S5 alone better. The readings are kept here for reuse.

Figs. 2 and 3 of the same publication plot coma at Y = 21.6, 15.1 and 10.8 mm at infinity and at NA 0.36.
The Google Patents copies ([Fig. 2](https://patentimages.storage.googleapis.com/4e/ff/47/ede40ef8115dcc/JPOXMLDOC01-appb-D000002.png),
[Fig. 3](https://patentimages.storage.googleapis.com/d4/1b/49/8a3a720804def3/JPOXMLDOC01-appb-D000003.png)) are
2677 × 3812 px. The half axis spans about 479 px and each end reads to about ±0.003.

| Y, mm | Infinity, upper / lower end | Close, upper / lower end |
|---|---:|---:|
| 21.6 | −0.4426 / 0.2610 | −0.5303 / 0.4280 |
| 15.1 | −0.6375 / 0.5177 | −0.7625 / 0.6284 |
| 10.8 | −0.7704 / 0.6868 | −0.9102 / 0.7557 |

The axis is a fraction of the iris radius. The close curves start from the certified object point, 467.5 mm ahead of S1, and
their unit is the iris fraction that gives the printed NA, 0.918. Traced with all rims open:

- **S5.** The upper ends cross it at 24.76 / 24.63 / 24.44 mm at infinity and 24.92 / 24.86 / 24.53 mm close up. No other
  face comes as near to one height (standard deviation 0.17 mm). S8 spreads over 26.8–28.1 mm and patent S9 over
  26.7–28.9 mm, so neither is the limiter. The radius is the infinity mean. The f/1.23 axial beam needs 22.0 mm.
- **S24A.** The lower ends cross it at 17.16 / 17.14 / 17.31 and 16.78 / 17.11 / 17.37 mm, and the next best face is
  twice as scattered. The radius is again the infinity mean. The infinity axial beam needs 16.6 mm.
- **The printed close NA.** The open iris gives NA 0.391, which would print as 0.39. An S24A radius between 17.02 and
  17.66 mm gives a value that prints as 0.36, and 17.2 mm gives 0.358. The opening read from the infinity curves
  therefore accounts for the reduced close NA, a third and independent agreement.

S5 lowers the RMS miss over the twelve ends from 0.085 to 0.067 of the iris radius. With S24A it would be 0.011, so the model
still passes too much of the lower side of the patent's beam, and its close-focus NA stays near 0.38. At infinity S5 lowers the passed iris area
from 46.1 to 40.7% at 90% field and from 36.1 to 30.9% at the corner. With S24A those would be 32.9 and 24.4%, and
the axial area at the closest focus would fall from 94.0 to 83.6%. S5 removes no axial light. Iris, entrance
pupil, vertices, image plane and drawing paths are unchanged.

### Chart comparison

Both radii were fixed before these charts were opened. Values are mean absolute errors at f/1.2, photopic diffraction,
on the former model's best axial plane (−51.1 µm) and on the design plane.

| Plane, model | Nikon all / 50–90% / corner | LABORI raw | LABORI corrected | Corner illumination |
|---|---:|---:|---:|---:|
| Held, before | 0.030 / 0.031 / 0.051 | 0.034 | 0.037 | 0.271 |
| Held, S5 | 0.025 / 0.022 / 0.038 | 0.035 | 0.035 | 0.235 |
| Held, S5 + S24A | 0.042 / 0.040 / 0.081 | 0.059 | 0.056 | 0.185 |
| Design, before | 0.304 / 0.245 / 0.148 | 0.260 | 0.263 | 0.271 |
| Design, S5 | 0.286 / 0.207 / 0.145 | 0.253 | 0.257 | 0.235 |
| Design, S5 + S24A | 0.264 / 0.176 / 0.162 | 0.244 | 0.248 | 0.185 |

S24A would make the held-plane agreement worse. The model then reads too high in the tangential direction at 30 lp/mm
(error 0.035 → 0.104, mostly in the outer 20% of the field). On the design plane the average improves and the corner gets
worse. The charts were not used to accept or reject either opening.

### Measurements of the production lens

Checked after both radii were fixed. They did not set a radius, but the blur discs decided against modeling S24A.

**Light falloff.** Full-frame corner, EV below the center, infinity. The model scales the iris from f/1.23 and has no sensor
falloff. [LensTip](https://www.lenstip.com/609.8-Lens_review-Nikon_Nikkor_Z_50_mm_f_1.2_S_Vignetting.html) used a Z7 and
[Phillip Reeve](https://phillipreeve.net/blog/review-nikon-nikkor-z-50mm-f-1-2-s/) a Z7 II with corrections off.

| Aperture | LensTip | Reeve | Before | S5 | S24A | S5 + S24A |
|---|---:|---:|---:|---:|---:|---:|
| f/1.2 | 2.43 | 2.6 | 1.89 | 2.09 | 2.21 | 2.43 |
| f/1.4 | 1.92 | 2.0 | 1.53 | 1.73 | 1.85 | 2.08 |
| f/1.8 | – | 1.4 | 1.02 | 1.16 | 1.28 | 1.45 |
| f/2 | 1.02 | – | 0.85 | 0.97 | 1.10 | 1.23 |
| f/2.8 | 0.68 | 1.1 | 0.55 | 0.56 | 0.74 | 0.74 |
| f/4 | 0.46 | 0.7 | 0.46 | 0.46 | 0.52 | 0.52 |

At f/1.2 only the pair of openings reaches the measured corner. Sensor falloff could supply part of that. The pair is 0.16 and
0.21 EV darker than LensTip at f/1.4 and f/2, and 0.16 EV darker at the APS-C corner at f/1.2 (1.03 against 0.87).

**Blur discs.** LensTip's [out-of-focus discs](https://www.lenstip.com/609.7-Lens_review-Nikon_Nikkor_Z_50_mm_f_1.2_S_Coma__astigmatism_and_bokeh.html)
were measured at half level on the 215 px images. At the full-frame corner the disc keeps 0.583 of the center disc's area at f/1.2,
0.982 at f/1.8 and 1.00 at f/2.5. Its narrow width is 0.66, 0.95 and 0.98 of the center disc. The page does not
give the field height or the focus setting. The model discs were therefore matched to the f/1.2 area by moving the field
height, and compared at f/1.8, in five combinations of focus setting and light distance.

| Model | Field height that matches f/1.2, mm | Area at f/1.8 | Narrow width at f/1.8 |
|---|---:|---:|---:|
| Photograph | not stated | 0.98 | 0.95 |
| Before | 15.9–19.6 | 0.95–1.02 | 0.90–0.96 |
| S5 | 14.3–17.5 | 0.97–1.01 | 0.92–0.97 |
| S24A | 14.1–19.5 | 0.88–0.96 | 0.83–0.92 |
| S5 + S24A | 12.7–17.4 | 0.90–0.98 | 0.85–0.97 |

S5 alone agrees in all five. The pair agrees in one, at a field height of 13.6 mm, which is far in for a full-frame corner. LensTip
also reports no mechanical vignetting by f/2.5, where the model with S24A loses 11% of the iris area at 90% field, against 1%
without it.

The discs suggest that the production lens opens wider at the rear than the patent example, so S24A is left out. S5 agrees with
the patent curves and with the discs. A blur disc photographed at a known field height and focus setting would test the
rear opening, as would a dimensioned L31 mount.

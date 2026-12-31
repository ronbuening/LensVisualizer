# Audit Log — Olympus OM Zuiko Auto-W 21mm f/2

Patent: US 4,210,388, Example 1

## 2026-05-20 — Glass relabel follow-up

### Patent evidence

- Reviewed local patent file `patents/US4210388.pdf`.
- Example 1 row confirmed L3 / surface 5 nd = 1.7725, vd = 49.6.

### Glass corrections

| Element / surface | Before | After | Disposition |
|---|---|---|---|
| L3 / S5 | `LAC12 / LaK10 (OHARA / Schott)` | `S-LAH66 (OHARA)` | Public OHARA catalog row matches the patent nd/vd pair. |

### Analysis sync

- Updated the L3 glass identification.

## 2026-06-24 - Olympus patent glass-code audit

### Patent evidence

- Reviewed local patent file `patents/US4210388.pdf`.
- Example 1 confirms the existing R/d/nd/vd prescription for L1-L10. The patent does not list clear-aperture semi-diameters.
- The retained flare-stop placement, focus approximation, surface geometry, and inferred SDs were left unchanged.

### Glass corrections

| Element / surface | Before | After | Disposition |
|---|---|---|---|
| L1 / S1 | `LAC14 / BaLF5 (OHARA / Schott)` | `639449 - LAC14 / BaLF5-class barium lanthanum flint (no exact public catalog match)` | Code-labeled because no exact public coefficient-backed match was found. |
| L2 / S3 | `LAC10 / LaK9 (OHARA / Schott)` | `S-LAL59 (OHARA, 734515) / LaK9 class` | Public coefficient-backed catalog row matches the patent nd/vd pair. |
| L5 / S11 | `LAC7 / LaK8 (OHARA / Schott)` | `S-LAL14 (OHARA, 697555) / LaK8 class` | Public coefficient-backed catalog row matches the patent nd/vd pair. |
| L6 / S12 | `LF7 (Schott)` | `593348 - LF7-class light flint (no exact public catalog match)` | Code-labeled because no exact public Sellmeier/catalog match was found. |
| L7 / S14 | `LaF3 / LAF2 (Schott / HOYA)` | `S-LAM52 (OHARA, 720437) / LaF3 class` | Public coefficient-backed catalog row matches the patent nd/vd pair. |
| L8 / S15 | `SF57 (Schott)` | `S-NPH53 (OHARA, 847239) / SF57 class` | Public coefficient-backed catalog row matches the patent nd/vd pair. |
| L9 / S17 | `LaK21 / LAC11 (Schott / HOYA)` | `713539 - LaK21 / LAC11-class lanthanum crown (no exact public catalog match)` | Code-labeled because no exact public coefficient-backed match was found. |
| L10 / S19 | `LaK14 / LAC9 (Schott / HOYA)` | `S-LAL10 (OHARA, 720502) / LaK14 class` | Public coefficient-backed catalog row matches the patent nd/vd pair. |

### APD, high-index, and SD review

- No APD status changes: the patent does not publish anomalous partial dispersion metadata for the Example 1 glasses.
- The high-index dense-flint correction role remains with L8 (nd = 1.84666); this pass only clarifies the catalog family.
- No SD change: the existing inferred clear apertures remain consistent with the retrofocus drawing and the patent omits numerical clear apertures.

### Analysis sync

- Updated the affected element descriptions to use catalog-backed labels or six-digit code labels consistently.

## 2026-07-29 - Remaining unmatched-glass disposition

- Rechecked Example 1 in local `patents/US4210388.pdf`; S7 and S9 remain 1.61659 / 36.60 and their R/d rows
  are unchanged.
- Both `F2 / TIF1` labels -> explicit unmatched 617366 patent flint coordinates. Neither current catalog row
  reproduces the patent pair closely enough to establish a vendor identity.
- Synchronized the split-element narrative and glass-family table.

## 2026-07-30 - SUMITA F4 coefficient recovery

- SUMITA's discontinued-inclusive all-glass catalog publishes F4 at code `617366`, nd = 1.61659, νd = 36.6.
- Relabeled L4a / S7 and L4b / S9 from explicit unmatched annotations to F4 exact catalog equivalents; the production supplier remains unspecified.
- No prescription, stop, or semi-diameter data changed.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.2 → 0.267 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 33.6 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: derived unit-focus travel; 0.2 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.2 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design` = 2: `patents/US4210388.pdf` PDF p8, col. 3, line ~31, sole example header "f = 100 / Aperture ratio: 1:2 / Field angle: 92°" (claim restates "Aperture ratio; 1:2" at PDF p9). Stop `nominalFNumber` 2.0 is not faster.

## 2026-12-22 — E in d8, defer

US 4,210,388, Sole example. The coma-control ring E lies in d8. A disk sensitivity check can locate rays but
cannot represent an annulus with a transmitting outer zone. Require the inner and outer boundaries, axial
position and opaque side.

Wide-open exact traces at 50% of gap after S8 give peak sampled axial / all-field radii of 5.58 / 7.61 mm.
Illustrative circular limits of 5.75 / 6.03 mm reject at most 32.6% / 28.1% of otherwise passing off-axis
cells on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

## 2026-12-22 — E in d8 source check

[US 4,210,388](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4210388), Fig. 7 and claims
1–7 (PDF 4, 8–9). E is an annular flare stop between two flats. It is fixed inside D8 = 3.26 at f = 100, or
0.6846 mm at the catalog scale. The claim relates the effective radius to an intersection of two ray pencils.
It supplies no band width or exact division of D8. A disk would block the outer transmitted zone. Preserve
both flat faces and the whole air gap.

## 2026-12-23 — Two missing minus signs corrected; rims, iris and both flare stops rebuilt

**Erratum.** [US 4,210,388 A](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4210388), col. 3 and again claim 7 (PDF 8–9),
prints r17 = 232.47 and r20 = 199.86. S17 R 48.8187 → −48.8187 and S20 R 41.9706 → −41.9706.

| Evidence | As printed | Both negative |
|---|---|---|
| `source-summary`: stated f = 100 | 135.67 | 99.987 |
| `claims`: component 7 "positive meniscus", component 8 "positive" (claim 7) | biconvex, negative | positive meniscus, positive |
| `family-publication`: [DE 28 11 023 C2](https://patents.google.com/patent/DE2811023C2/en) | – | −232.47, −199.86 |
| `aberration-figure`: Fig. 11 | full f/2 ray misses S18 | reproduced, table below |

The German values were read in the Google text layer, which drops some signs. The page image was not available. Every radius, thickness, index and
Abbe number of the US table also occurs there with the same digits. Fig. 7 agrees: at the drawn 10 mm rim the printed radii would give L9 a
negative edge thickness.

| Fig. 11 at f = 100 | Printed | Traced |
|---|---:|---:|
| Spherical aberration, minimum / margin | −0.53 / +0.47 | −0.51 / +0.45 |
| Sagittal curve, minimum / 46° | −1.24 / +0.9 | −1.31 / +1.2 |
| Meridional curve, minimum / 46° | −1.0 / −0.7 | −1.1 / −0.4 |
| Distortion, minimum / 46° | −3.1 / −2.3% | −3.1 / −2.2% |

**Iris position.** Fig. 7 (PDF 4) is 19.38 native px/mm from r1 to r20. It draws S 18% into d13. The file had 40%, credited to the same figure. S13 to STO
1.5 → 0.668 mm. The corner curve of Fig. 8A tests this: the trace fits it to 0.6 µm RMS at 18% and 1.6 µm at 40%, each at its best focus. The iris
radius stays derived (8.47 mm). The ray that enters at the f/2 height reaches the stop plane at 9.47 mm, so the modeled axial beam is about f/2.2. Fig. 7 draws 8.95 mm.

**Rims**, all from Fig. 7: S1/S2 18.7, S3 13.4, S4 9.8 with a land to 13.4, S5 11.4, S6 7.6 with a land to 11.4, S7–S15 10.5, S16/S17 9.8, S18 10.0,
S19/S20 11.0 mm. The figure draws L2/L3, L3/L4a and L8/L9 meeting at the rim. The table puts contact at 9.82, 7.65 and 9.84 mm, and the
faces end just inside it, with `checks.gapSagFrac` 0.995. S6 reads 7.25 mm in the figure. Two lower ray ends in Fig. 8 cross it at 7.65 and 7.70 mm,
at contact, so contact sets it. The sloping rear edge of L3 is drawn as a flat land.

**Flare stops E and E′, adopted.** Claim 1 gives E the height at which the maximum-aperture axial ray passes it. Col. 4 (lines 52–63) and claim 6 apply the
rule to E′ in the rear group. Fig. 7 draws both as fixed rings: E 0.226 mm behind r8, and E′ in d18. Both were frozen from that rule before the comparison with Fig. 9.

| Height at the ring, mm | E | E′ |
|---|---:|---:|
| f/2 axial ray (the claimed radius) | 6.85 | 9.99 |
| Fig. 8, 8.6 mm image height | 6.80–6.93 | 9.97 |
| Fig. 8A, corner | 6.73 | 10.10 |
| Fig. 7 strokes, raw | 6.55 | 9.52 |
| **Adopted** | **6.86** | **10.0** |

The Fig. 7 strokes for S, E and E′ end on the axial ray drawn there, which runs 4–6% inside the traced one. Fig. 8 measures pupil height from the principal ray.
With both rings the model reproduces five printed ray ends to 0.14 mm RMS in the entrance pupil, against 0.63 mm with rims alone.

Fig. 9 plots aperture efficiency without and with E. It agrees in form, not in value: E costs most at mid-field and nothing in the corner.

| Image height, mm | Printed, without / with E | Traced at the full f/2 iris, without / with E |
|---:|---:|---:|
| 4.3 | 100 / 88% | 100 / 91% |
| 8.6 | 97 / 79% | 105 / 85% |
| 13.0 | 89 / 71% | 96 / 79% |
| 17.3 | 70 / 61% | 75 / 68% |
| 21.6 | about 40 / 40% | 42 / 41% |

This corrects the entry of 2026-12-22, which read E as an annulus that must pass an outer zone. Fig. 7 draws a plain ring that blocks everything outside its opening.

**Focus.** The back focus follows the prescription, 45.7904 → 37.2425 mm. The close row is solved for 0.20 m from object to image: 50.52 → 40.9225 mm,
and `focus.closeFocusM` 0.267 → 0.2 m. It remains a unit-focus stand-in for the floating elements.

**Result.** Focal length 28.49 → 21.00 mm. Passed iris area on axis 41 → 100%. The 21.6 mm corner is reached at 46.4° instead of 37.7°, against the stated 46°.
The focal lengths of L9 (19.17 → 40.16 mm) and L10 (−105.5 → 41.0 mm) and their descriptions change with the radii.
The article is rewritten. It had also claimed that claim 7 prints r12 = 68.49. The page prints 68.419. No Olympus chart was compared.

## 2026-12-31 — Production section

[OM production section archived by eSIF](https://esif.world-traveller.org/om-sif/lensgroup/images/21mmf2_diagram.jpg).
US 4,210,388, Sole example, Fig. 7 at infinity. The front menisci cascade into two almost plane blocks. The middle and rear doublets flank the iris and the thin separated terminal lenses agree.

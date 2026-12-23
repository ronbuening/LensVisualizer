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

## 2026-12-23 — Two missing minus signs in the US table; flare stop E

**The US table is misprinted.** [US 4,210,388 A](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4210388), cols. 3 and 6, prints r17 = 232.47 and r20 = 199.86. The German grant of the same family,
[DE 28 11 023 C2](https://patents.google.com/patent/DE2811023C2/en), prints r17 = −232.47 and r20 = −199.86 in its claims. They were read
in the Google text layer, which drops some signs. The page image was not available. The focal length below confirms both. The US text states f = 100 and a 92° field.

| Prescription (f = 100 scale) | Focal length | Back focus |
|---|---:|---:|
| US table, as in the catalog | 135.67 | 218.05 |
| r17 and r20 negative | 99.987 | 177.35 |

Fig. 7 also draws the last surface convex toward the image. At the catalog's 0.21 scale the corrected lens has a 20.997 mm focal length and a 5.249 mm
entrance pupil radius, which is f/2. It passes the full axial beam and reaches 20.5 mm image height at 45°. The present model has a 28.49 mm focal length, its
full f/2 axial ray misses S18, and it reaches 21.8 mm at 38°. The file header already suspected misprints.

The correction is not applied here. It also needs a new back focus (37.24 mm), larger rims on L9 (drawn 10.0 mm, stored 8.0 mm, axial beam 9.0 mm) and
probably on L2 and L3, and a rewritten analysis.

**Flare stop E.** Claim 1 gives E an effective radius equal to the height at which the full-aperture axial ray meets the outermost
marginal-field ray. On the corrected prescription that ray stands at 6.18 mm at r8 and 6.44 mm at r9. Fig. 7 draws E beside r8 at 6.6 mm by the axial scale
and 6.2 mm by the iris strokes. The efficiency curve with E (Fig. 9) falls from the axis outward, as an opening equal to the axial beam requires.
Fig. 8C disagrees: its lower end at 8.6 mm image height, −4.52 mm in the entrance pupil, crosses E at about 7.05 mm. Reconsider E after the
prescription is corrected.

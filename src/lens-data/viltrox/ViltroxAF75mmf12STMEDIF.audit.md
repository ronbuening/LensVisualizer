# Audit Log — VILTROX AF 75mm f/1.2 PRO

Patent: CN 114755806 A, Example 1, Figure 1 (PDF p. 12).

## 2026-09-10 — Optical rims, diagram annotations and spectral proxies

Superseded by the full re-audit below. Front-rim reductions toward the drawing (S1/S2 29.2 mm; S3–S5 26.6 mm; S6–S8 22.3 mm) introduce additional wide-open clipping, so the existing ray-constrained apertures remain. All sixteen elements are spherical. L9 moves imageward by 10.877152 mm to the explicitly reconstructed 0.88 m endpoint; D1+D2 is conserved. L5/L11, L8/L12 and L16 remain unmatched because compatible glass coordinates are unavailable. L9 remains an ordinary-crown Abbe fallback: available BK7G18, PC2 and D-K59 curves do not establish its identity, and the irradiated BK7G18 formulation is unsupported by the source.

The diagram uses the source element order and functional groups. This is a fixed-focal-length design; there is no zoom travel schedule. Clear apertures remain modeling inferences.


## 2026-09-10 — Full prescription and visible-diagram re-audit

Sources: CN 114755806 A, Table 1 (PDF p. 7), Table 2, ¶0012/0017 and Figure 1 (PDF p. 12, 600 dpi); CN 114755806 B, Table 1 (PDF p. 7). The grant repeats the same numerical values.

### Apertures

The earlier ray-throughput rationale was insufficient: passing more rays does not establish the physical rim. Figure 1 optical rims replace the oversized or unequal inferred apertures. The approximately 35.80 µm/pixel scale includes the existing dimensional normalization. Rear-group leaders and the G2 bracket contaminate automated envelope readings, so the optical edges were inspected directly. All values remain inferred.

| Surfaces | Before SD (mm), in surface order | After SD (mm) | Evidence |
|---|---|---|---|
| S1–S2 | 33.6, 31.6 | 29.2, 29.2 | L1 optical rim |
| S3–S5 | 31.5, 27.7, 27.0 | 26.6, 26.6, 26.6 | Shared L2/L3 rim; removes pointed L2 extension |
| S6–S8 | 26.0, 22.3, 21.5 | 22.3, 22.3, 22.3 | Shared L4/L5 rim; removes pointed L4 extension |
| S9–S10 | 20.5, 18.6 | 19.7, 19.7 | L6 rim |
| S11–S12 | 18.6, 18.0 | 18.1, 18.1 | L7 rim |
| S13–S14 | 18.0, 16.0 | 16.2, 16.2 | L8 rim |
| S16–S17 | 13.0, 13.0 | 13.8, 13.8 | L9 rim |
| S18–S19 | 12.5, 12.5 | 11.4, 11.4 | L10/L11 rim |
| S20–S21 | 10.8, 10.8 | 11.0, 11.0 | Table-derived S20→S21 gap caps figure inference |
| S22–S23 | 11.5, 13.0 | 12.7, 12.7 | L12/L13 rim |
| S24–S26 | 13.6, 13.6, 14.5 | 13.3, 13.3, 13.3 | L14/L15 rim |
| S27–S28 | 14.6, 14.8 | 13.2, 13.2 | L16 rim; still thin because of Table 1 geometry |

### Prescription, labels and source conflicts

- All active radii and spacings agree with Table 1 after the existing 0.9922588071791335 normalization, except the previously disclosed S10 reconstruction and solved image plane. Glass indices and Abbe numbers agree with the table for all sixteen elements.
- L16 is explicitly present in ¶0012 and Figure 1. Its Table 1 surfaces are S27/S28, R = +34.056/+37.660 mm and center thickness 0.51 mm before scaling. GL is a separate auxiliary plate, not L16. Deleting L16 would corrupt the element count and prescription.
- L16's Figure 1 thickness and nearly flat rear face disagree with Table 1. The table-derived element remains a thin meniscus: normalized center thickness 0.506052 mm, edge thickness approximately 0.230334 mm at SD 13.2 mm. Its inspector role now states the discrepancy.
- Additional figure/table conflicts occur at L12's plane front and thin center, L13's rear curvature, L15's rear curvature and GL. Numerical geometry takes precedence; no unsupported sign flips, thickness changes or element reassignments were applied. The analysis identifies each conflict instead of claiming silhouette agreement.
- The display name, 16/11 count, five cemented pairs and L1–L16 labels are retained. Added “RECONSTRUCTED PRESCRIPTION” to the displayed specifications. All elements are spherical; no asphere or APD tags are justified.
- Only L9 moves, monotonically imageward by 10.877152366 mm, with D1+D2 conserved and G1/G2 fixed. The 0.88 m endpoint remains explicitly reconstructed. This prime has no zoom schedule.

### Glass and aperture interpretation

The ten resolved elements retain compatible catalog proxies. L5/L11, L8/L12 and L16 have no compatible catalog candidates under the existing index/Abbe guard. L9 retains its ordinary-crown Abbe fallback: multiple nearby curves do not establish a unique assignment. No supplier, melt or anomalous-partial-dispersion identity was inferred from the rounded table coordinates.

The authored STO SD remains 11.722108147 mm. Corrected its description from a verified physical iris to a paraxial reference: the runtime exact-marginal calibration yields approximately 13.246 mm. Finite-aperture clipping remains part of the numerical reconstruction. Removed the analysis claims that the entire default bundle passes or that these apertures validate the production silhouette/performance.


## 2026-09-10 — Withheld from the public catalog

Changed `visible` from its default `true` to `false` because the Table 1 / Figure 1 conflicts above remain unresolved. The prescription and audit evidence are retained for further investigation.

## 2026-10-29 — Fresh Z-mount rim and glass reinspection

Directly inspected `patents/CN114755806A.pdf`, Example 1 Figure 1 (PDF p.12, 600 dpi crop) and Table 1 (p.7). Reviewed all sixteen elements, both faces and cemented interfaces. The existing dimensional normalization gives approximately 6.98 native px/mm. No source optical number or hidden-catalog status changes.

Four resolved concave rear lands now use inferred cuts. Measured q and one-native-pixel uncertainty are S5 **0.84±0.0099**, S10 **0.917±0.0140**, S12 **0.897±0.0150**, S17 **0.924±0.0200**. Their edge radii remain 26.6/19.7/18.1/13.8 mm. S5's first figure-proportional trial (radius 22.038 mm) failed: full beams reach 22.7815 mm, requiring 22.8476 mm. Moved it outward to **22.8997 mm** (depth **6.08 mm**). S10/S12/S17 depths **4.81/6.03/3.04 mm** yield radii **18.0547/16.2452/12.7579 mm** and pass the beam guard. No other resolved exposed-face land supports additional clipping; cement boundaries and the source-conflicted final group are retained.

All sixteen nd/νd rows match the table's coarse d-line coordinates. Ten lens media retain qualified catalog spectral proxies; six remain unmatched with Abbe dispersion. No individual measured partial dispersion is published and no APD or source spectral indices are added. L16's figure/table disagreement, S10 reconstruction and unverified finite endpoint remain disclosed; the lens remains hidden.

`audit:surface`, `audit:image-circle`, and `audit:aperture` passed. Nine prepared-state SVGs were generated and rasterized over focus 0/.5/1 and the ignored prime zoom coordinate: sixteen finite element paths each, zero renderer trim. Shared dispersion/resolver/partial-dispersion checks passed (3 files/94 tests).

## 2026-12-22 — S31, retain

CN 114755806 A, Example 1. The rear S31 datum provides no clear diameter. Keep the existing treatment of GL
and the image spacing unchanged.

The baseline passes 100 of 448 wide-open pupil cells at the modeled edge of 12.124 mm. Splitting a retained air
path with an unlimited same-index plane adds zero clipping and zero optical path. Reopen only with evidence of
an opaque edge.

## 2026-12-31 - Cross-section evidence

CN 114755806A Example 1 Fig. 1 infinity. Secondary production section agrees on broad stepped G1 but cannot reconcile substantial terminal L16 with Table 1 thin meniscus. Keep the numerical table and the separate glass plate.

[lens-filters.com](<https://www.lens-filters.com/viltrox-af-75mm-f-1-2-xf-pro-fujifilm-x>)

# Audit Log — Panasonic LUMIX S 20-60mm F3.5-5.6

Patent: JP 2021-179551 A, Numerical Example 2

## 2026-05-07 — Inferred close-focus motion

### Phase 2 — Retained-Information Audit

- Re-checked Example 2 focus prose: paragraph 0044 states that G4 moves toward the image side during infinity-to-close focusing.
- Re-checked Table 6A infinity spacings for `d17`, `d19`, and `BF`. The published `BF` term is a small zoom-only image-side correction, so surface 21 now follows the patent's wide/mid/tele back-focus totals.

### Phase 3 — Metadata / Focus Enrichment

| Gap | Before | After | Justification |
|---|---:|---:|---|
| `d17` wide close | 2.9215 | 7.4935 | Inferred by paraxial finite-conjugate solve at 0.15 m MFD, moving only G4 imageward. |
| `d19` wide close | 12.2940 | 7.7220 | Conserves `d17 + d19` while G4 moves. |
| `d17` mid close | 5.9516 | 10.8445 | Same solve using interpolated 0.213 m mid-zoom MFD. |
| `d19` mid close | 20.9631 | 16.0702 | Conserves `d17 + d19` while G4 moves. |
| `d17` tele close | 7.2409 | 10.9612 | Same solve at 0.40 m tele MFD. |
| `d19` tele close | 36.2231 | 32.5028 | Conserves `d17 + d19` while G4 moves. |
| `BF`/surface 21 mid infinity | 22.2307 | 22.2303 | Table 6A: base image-side air space 22.1972 mm + BF 0.03308 mm. |
| `BF`/surface 21 tele infinity | 22.2307 | 22.2025 | Table 6A: base image-side air space 22.1972 mm + BF 0.00531 mm. |

The solve treats the patent's published direction as authoritative and estimates only travel magnitude. It keeps G3 and G5 fixed during focus, moves L10/G4 toward the image, conserves the `d17 + d19` cavity length at each zoom position, and solves the near-axis finite-conjugate focus condition at the fixed image plane. Panasonic publishes 0.15 m MFD at the wide range and 0.40 m at tele; the middle zoom sample uses a linear interpolation because no mid-zoom MFD is published.

### Phase 4 — Analysis Sync

- Updated the focus-mechanism section to describe the inferred focus travel and the method.
- Corrected the prior statement implying `d(G4-G5)` would grow at close focus; imageward L10 motion makes `d19` contract.

## 2026-05-20 — Glass relabel follow-up

- Opened the data, analysis, and local patent PDF `patents/JP2021179551A.pdf`; local text confirms the queued rows at surfaces 6, 8, 11A, and 15.
- Updated surface 6 to a code-only `859300` annotation because no exact public coefficient-backed catalog match was found.
- Updated surface 8 to `J-LASF021 (Hikari)`, surface 11A to `K-VC89 (Sumita)`, and surface 15 to `NBFD15 (HOYA)`.
- Remaining incomplete Sellmeier coverage is from the code-only 859300 row and unrelated `L-PHL1` / `S-NPH7` no-catalog rows.

## 2026-06-24 - Systematic patent-table audit

### Patent evidence

- Re-extracted `patents/JP2021179551A.pdf` and rechecked Numerical Example 2 / Tables 4, 5, and 6A-6D.
- The current radii, thicknesses, zoom variables, aspheres, and infinity focus table match the patent-derived data.
- The patent does not publish semi-diameters or effective diameters.

### Updates

| Area | Disposition |
|---|---|
| Data prescription | No numeric prescription changes. |
| Glass labels | Retained the data labels from the May relabel pass: L4 stays unresolved `859300`, L5 is `J-LASF021 (Hikari)`, L6 is `K-VC89 (Sumita)`, L8 is `NBFD15 (HOYA)`. |
| APD | FCD515 and both S-FPL51 rows remain catalog-inferred APD; the patent lists nd/vd only for those rows. |
| High-index status | L2 remains a high-index variator lead and L11 remains the UHR rear field-flattener. |
| SDs | Kept existing ray-trace-derived SDs because the patent table has no clear-aperture column. |
| Analysis | Synced stale S-TIH14 / S-TIH10 / S-LAH63Q analysis text to the current 859300 / J-LASF021 / K-VC89 labels. |

## 2026-07-29 - Remaining catalog-mismatch audit

- Rechecked JP 2021-179551 A Numerical Example 2 surface 3; stored `R`, `d`, `nd=1.90366`, and `νd=31.30` agree with the patent.
- Relabeled L2 from `S-LAH93` to OHARA `S-LAH95`, the exact 904313 row.
- Synchronized the analysis and removed unsupported cost/specific-gravity claims tied to the old identification. No geometry changed.

## 2026-07-30 - Unsafe named-token cleanup

- Replaced L11's unsupported `S-NPH7 (OHARA)` label with discontinued OHARA `PBH21`, the exact coefficient-backed 923209 catalog row for the patent's 1.92286 / 20.90 coordinate.
- Kept the production supplier unspecified because Numerical Example 2 publishes nd/νd but not a glass maker.
- Synchronized the analysis and source list; no prescription geometry changed.

## 2026-07-30 - L-PHL1 identity correction

- Rendered JP 2021-179551 A Numerical Example 2 and confirmed L10 at `nd=1.58313`, `νd=59.5`; the patent does not name a glass vendor.
- Rejected the prior OHARA `L-PHL1` attribution. OHARA's official all-products row is `1.564550 / 60.818065`, well outside the d-line index guard.
- Relabeled L10 to `M-BACD12 (HOYA catalog equivalent; production supplier unspecified)`. HOYA's coefficient row is the exact-index, closest-Abbe match at `1.58313 / 59.46`.
- Synchronized the analysis and removed unsupported claims about L10's composition and forming process. No geometry or focus data changed.

## 2026-09-24 — Semi-diameters raised to the traced format corner

Table 6A (PDF p. 19) prints image height 19.6000 mm at wide (half view angle 46.6920°) and 21.6330 mm at middle and
telephoto (31.9506° / 20.3158°). The middle and tele heights reach the full-frame corner (21.65 mm); the wide one is a
design image circle (90.5% of the corner), so only the middle and tele stations were sized. There the stored L11 rims
(12.5 / 13.0 mm) clipped the real chief ray (solved through the stop centre) from 29.4° at middle (19.45 mm, 90% of the
corner) and 15.8° at tele (16.38 mm, 76%). The traced corner chief ray needs surface 20 ≥ 16.26 and surface 21 ≥ 16.75
mm at tele (13.59 / 14.24 mm at middle). Fig. 3(a) (PDF p. 25, rendered at 600 dpi; 105.8668 mm wide overall length =
1050.5 px, 0.1008 mm/px) draws L11 as a thin meniscus whose two faces meet at a narrow rim about 182 px ≈ 18.3 mm from
the axis, 46% above the stored value. L11 takes the drawn 18.3 mm on both faces, the larger of figure and floor.

| Surface | Before | After | Justification |
|---|---|---|---|
| 20 | 12.5 | 18.3 | Fig. 3(a) L11 rim ≈ 18.3 mm; tele corner chief ray 16.26 mm |
| 21 | 13.0 | 18.3 | Fig. 3(a) L11 rim ≈ 18.3 mm; tele corner chief ray 16.75 mm |

The validator accepts the values (L11 edge thickness 1.19 mm at 18.3 mm) and the image-circle floor still reports
nothing undersized. Middle and tele now reach the corner (32.0° and 20.3° → 21.65 mm, 100%) with every rim clear. Wide
is unchanged at 45.8° → 19.01 mm (88% of the corner, 97% of the 19.60 mm design height), stopped by surface 3 (L2
front, 14.5 mm); passing the design height would need surface 3 ≥ 14.90 mm. No aspheric surface changed, and the
analysis file quotes no L11 semi-diameter.

Wide end, same day: Table 6A prints the wide state at ω 46.6920° with image height 19.6000 mm (90.5% of the corner), a
design image circle. The real chief ray at that ω crosses surface 3 at 14.89 mm, so surface 3 now takes that floor +
~0.5 mm; Fig. 3(a) draws the surface at about 17.3 mm. Its partner, surface 4 (R 14.38, the concave rear of the L2
meniscus), is unchanged. The wide analysis field now runs to 47.4° (20.08 mm, 93% of the corner), where surface 1 clips.

| Surface | Before | After | Justification |
|---|---|---|---|
| 3 | 14.5 | 15.4 | wide chief ray at the printed ω crosses it at 14.89 mm + clearance (Fig. 3(a) ≈ 17.3) |

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.15 → 0.15 m, with per-station `closeFocusM` 0.15 / 0.213 / 0.4 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 166.7 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: derived close rows already follow the production 0.15 m / 0.40 m MFDs; per-station values record them.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP2021179551A.pdf`, Numerical Example 2, PDF page 19.
- The source tabulates all three infinity states. The focal lengths match (20.8053 / 34.6272 / 57.6301 mm).
- The zoom gaps after S2, S9, S17 and S19A match the print at every station.
- The gap after S21 is a fixed length plus the change in the printed BF (0.03347 / 0.03308 / 0.00531 mm).
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Cross-section and rim check

JP 2021-179551 A, Numerical Example 2, Fig. 3, middle station. The first variator element spans about 76 px at 30.8 mm diameter. S4 has a flat from 12.5 to 15.4 mm. The opening spans about 58 px. Panasonic shows the tall negative immediately behind the isolated collector. The existing clear radius is retained.

The lands leave the optical caps unchanged. At the initial zoom and focus, sampled 10 and 30 lp/mm MTF and illumination results agree with the previous model at full and half pupil radius.

[Manufacturer section](https://www.panasonic.com/content/dam/common/Global/Learn-More/this-is-the-optical-design-department-seventh-edition/Image_5.png)

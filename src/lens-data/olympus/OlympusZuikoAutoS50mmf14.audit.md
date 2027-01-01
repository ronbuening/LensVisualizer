# Audit Log — OLYMPUS G.ZUIKO AUTO-S 50mm f/1.4

Patent: US 4,094,588, Example 1

## 2026-05-20 — Six-digit missing-Sellmeier code review

### Patent evidence

- Reviewed the actual local file `patents/US4094588.pdf`.
- Example 1 confirms the relevant rows:
  - L2/L7: nd = 1.6935, νd = 50.8
  - L3: nd = 1.5814, νd = 40.8
  - L5: nd = 1.6935, νd = 53.3

### Glass corrections

| Element(s) | Before | After | Disposition |
|---|---|---|---|
| L2, L7 | `LaK-type A (694-508...)` | `694508 — LaK-type A...` | No exact public coefficient-backed match found; kept unresolved with unbroken code. |
| L3 | `BaF-type (581-408...)` | `PBL25 (OHARA, 581408)` | Existing coefficient-backed catalog entry. |
| L5 | `LaK-type B (694-533...)` | `LAC13 (HOYA, 694533)` | Existing coefficient-backed catalog entry. |

### Catalog-search disposition

- Public catalog search resolved `581408` and `694533` to coefficient-backed entries already in the catalog.
- Search for `694508` found no exact coefficient-backed public match, so the same L2/L7 glass remains code-labeled.
- Updated the analysis element notes and glass-selection table.

## 2026-09-24 — Semi-diameters raised to the traced format corner

Example 1 is normalized to f = 1.0 (scaled ×50 here). FIG. 2B–C (Sheet 1, PDF page 2) plot its astigmatism and
distortion to ω = 23° (f·tan ω = 21.22 mm) for a lens sold for the 35mm format; the traced chief ray lands at 20.88 mm
at 23° (96.4%) and reaches the full-frame corner (21.65 mm) at 23.77°. The estimated L7 rims (14.0 mm, sized for a
0.6-field chief ray) clipped the real chief ray (solved through the stop centre) from 21.5°, leaving the analysis field
at 90% of the corner (19.44 mm). The corner chief ray needs surface 12 ≥ 15.87 mm and surface 13 ≥ 15.93 mm
(15.15 / 15.24 mm at the patent's 23°); every other rim clears it (surface 11 by 0.45 mm). Surface 13 takes
floor + ~0.5 mm and surface 12, its biconvex partner, is scaled with it, keeping the author's equal L7 rims. The
validator only rejects a negative edge; L7's edge is 0.38 mm at the floor and 0.20 mm at 16.5 mm (the surfaces meet at
17.1 mm), below the header's 0.7 mm authoring target, and the data-file header and analysis §9 now say so. The stop
stays at its inferred 25% of d6 (FIG. 1 draws none). No figure measurement was used.

| Surface | Before | After | Justification |
|---|---|---|---|
| 12 | 14.0 | 16.5 | corner chief ray 15.87 mm; scaled with surface 13 (biconvex L7) |
| 13 | 14.0 | 16.5 | corner chief ray 15.93 mm + clearance |

The validator accepts the new values (both surfaces spherical). The traced field now reaches 23.77° and 21.65 mm, 100%
of the corner (it was 21.53° / 19.44 mm, 90%), with every rim clear (surface 11 by 0.45 mm, L7 by 0.57 mm). The
image-circle floor still reports nothing undersized. L7 is now the thinnest glass edge in the lens (0.20 mm; next is
L1 at 0.78 mm).

## 2026-10-27 — Inferred stop plane behind r₆'s clear cap

Source scope: FIG. 1 (Sheet 1, PDF page 2) draws no diaphragm and the table gives no stop position, so the stop plane is a model choice. The earlier "25 % of d₆ from r₆" placement put it 4.196 mm behind r₆, inside r₆'s cap: r₆ (R 13.82 mm, rim 12.4 mm) sags 7.718 mm, so at that plane the glass of L3 filled everything beyond 9.92 mm, inside the 12.65 mm f/1.4 iris that F/N sizes there (`__tests__/src/lens-data/irisInAir.test.ts` flagged it). The sequential trace steps back to such a plane, but no iris can close there.

| Field | Before | After | Basis |
|---|---:|---:|---|
| Surface 6 `d` | 4.196 mm | 7.8 mm | r₆ sag 7.718 mm at its 12.4 mm rim, rounded up to 0.1 mm |
| `STO` `d` | 12.589 mm | 8.985 mm | Preserves d₆ = 16.785 mm |

This is the construction used for the Vivitar Series 1 zoom (#774): the plane sits at the preceding surface's sag at its retained clear radius, rounded up to the next 0.1 mm, and the vertex-to-vertex air gap is preserved. Splitting a neutral air transfer leaves EFL, BFD and every power unchanged. The plane is a sequential-model choice, not a measured blade position. r₇'s cap (sag −5.537 mm at its 11.6 mm rim) begins 11.25 mm behind r₆, 3.45 mm behind the new plane.

Result: the iris is in air over its whole stroke, at least 0.41 mm clear of r₆'s cap and 3.45 mm of r₇'s. The derived iris is 12.234 mm (12.646 mm at the old plane: F/N fixes the paraxial entrance pupil, and the paraxial marginal ray is lower 3.6 mm further into the converging beam), and the analysis half field is 23.76° (was 23.77°). Under the earlier stop rule, which took the iris from the real f/1.4 marginal ray (11.641 mm here), the stated beam was then limited by rims that the stop plane had masked: f/1.4 traced f/1.55, limited at surface 9. `audit:aperture --raise` asks for surfaces 4, 5, 8, 9, 10 and 11 to rise by up to 13.1 % (8/9 square at 14.7 mm, 10/11 at 15.7 mm). LSA is ordinary (−0.10 mm at full pupil), so this is a rim estimate, not a misprint. The raise is queued in `agent_docs/sd-audit-queue.md` Section I for a figure read; no rim changed here.

## 2026-10-27 — Rims raised to the stated f/1.4 beam

With the stop plane clear of r₆ (entry above), `audit:aperture` showed the f/1.4 on-axis beam clipped by inferred rims (f/1.40 traced f/1.55, surface 9). LSA is ordinary (−0.101 / −0.036 / −0.067 / −0.074 mm at pupil 1 / 0.85 / 0.7 / 0.5), so the rims, not the prescription, are short. Each clipping surface rises only to the stated ray's height (`audit:aperture --raise`), rounded up to 0.1 mm; elements whose faces carried one value and that FIG. 1 draws square keep one value at the higher height.

| Surface | Before | After | Ray needs | Basis |
|---|---:|---:|---:|---|
| 4 (L2 rear) | 15.0 | 15.4 | 15.4 | stated ray; L2's faces already differ (16.5 / 15.0) |
| 5 (L3 front) | 13.0 | 14.5 | 14.5 | stated ray; L3's rear r₆ stays at its 12.4 mm slope limit |
| 8 (L4/L5 junction) | 13.0 | 14.7 | 14.3 | L5 square at the higher face, as FIG. 1 draws the flat-topped L4/L5 block |
| 9 (L5 rear) | 13.0 | 14.7 | 14.7 | stated ray |
| 10 (L6 front) | 14.0 | 15.7 | 15.5 | L6 square at the higher face; FIG. 1 draws both faces ending together |
| 11 (L6 rear) | 14.0 | 15.7 | 15.7 | stated ray |

Figure check (FIG. 1, PDF page 2, rendered at 200 dpi; 44.185 mm of glass over 540 px, 0.0818 mm/px, read by hand): L2 is drawn to about 16.7 mm, L3's front to 15.5, the L4/L5 block to 15.2 and L6 to 16.2 mm, so every raised rim stays inside the drawn element (L1 reads 18.8 against the stored 18.5, confirming the scale). Largest raise 13.1 % (surface 9), inside the procedure's ~15 % band. `audit:surface --sd` accepts the set; L6's edge is 0.77 mm at 15.7 mm and the L5–L6 and L6–L7 gaps open toward the rim.

Result: f/1.4 traces f/1.40, iris-limited. `audit:image-circle` reports nothing undersized; `audit:field-coverage` still reaches the format corner. The rendered section was compared with FIG. 1: the doublet block and L6 now stand nearer their drawn heights, L5 stays square, and the stop sits just clear of L3's r₆ tips.

## 2026-10-27 — Rims given a stated margin

The rims raised above stood exactly at the stated ray's height, rounded up to 0.1 mm, where rounding decides whether the f/1.4 ray passes. Every inferred rim within 1 % of that ray now stands at least 1 % above it, rounded up to 0.1 mm, so a change of the stated beam of up to about 0.3 % (the f-number work's expected size) cannot clip it. Square elements keep both faces at the higher value.

| Surface | Before | After | f/1.4 ray | Margin |
|---|---:|---:|---:|---:|
| 4 (L2 rear) | 15.4 | 15.5 | 15.302 | 1.3 % |
| 5 (L3 front) | 14.5 | 14.6 | 14.453 | 1.0 % |
| 7 (L4 front) | 11.5 | 11.6 | 11.467 | 1.2 % |
| 8 (L4/L5 junction) | 14.7 | 14.9 | 14.235 | L5 square with 9 |
| 9 (L5 rear) | 14.7 | 14.9 | 14.694 | 1.4 % |
| 10 (L6 front) | 15.7 | 15.8 | 15.411 | L6 square with 11 |
| 11 (L6 rear) | 15.7 | 15.8 | 15.631 | 1.1 % |

Surface 7 was not raised before, but stood only 0.3 % above the ray. Each value stays inside FIG. 1's drawn element: L2 to about 16.7 mm, L3's front to 15.5, the L4/L5 block to 15.2 and L6 to 16.2. The largest total raise over the original estimates is 14.6 % (surface 9, 13.0 to 14.9), inside the procedure's ~15 % band. L6's edge is 0.71 mm, above this file's 0.7 mm rule.

Why the inferred rims were short. The original estimates came from a combined marginal and chief-ray trace "at f/1.4" with about 8 % clearance. But the stop plane then sat inside r₆'s cap, so the traced marginal ray could not reach the stop above the beam that passes at f/1.73. The rims behind the stop were sized against that smaller beam, and no audit traced the stated f/1.4 beam past the stop until the plane moved. The two entries above sized the rims against the f/1.4 ray at the paraxial pupil; the next entry checks them against the beam the iris admits on the f-number work's stops.

## 2026-10-28 — Rims checked against the beam the f/1.4 iris admits: kept, f/1.4 traces f/1.48

On the stops sized by paraxial EPD = F/N (#933), the f/1.4 iris at this plane is 12.234 mm, and the on-axis ray to its rim enters at 19.077 mm, 6.8 % above the 17.855 mm paraxial pupil: the front group's spherical aberration of the pupil. That ray cannot be traced through the lens even with every rim ignored (`noBracket` behind the stop). With the plane at the far end of its window in air (d₆ 9.5 mm, r₇'s cap 1.75 mm behind it), the ray enters at 18.780 mm, and the rims it needs with a 1 % margin are:

| Surface | Now | Needed | FIG. 1 element (line centre) |
|---|---:|---:|---|
| 1 / 2 (L1) | 18.5 / 18.5 | 19.0 / 18.9 | 18.6 |
| 3 / 4 (L2) | 16.5 / 15.5 | 16.7 / 16.4 | 16.5 |
| 5 (L3 front) | 14.6 | 15.5 | 15.5 |
| 6 (L3 rear) | 12.4 | 12.3 | r₆ arc ends at 12.0 |
| 7 (L4 front) | 11.6 | 12.2 | r₇ arc ends at 12.6 |
| 8 / 9 (L4/L5 block) | 14.9 / 14.9 | 15.6 / 15.8 | 15.1 |
| 10 / 11 (L6) | 15.8 / 15.8 | 16.7 / 16.8 | 16.0 |

FIG. 1 was re-read at 400 dpi by two independent readings and a reconciling third, which agree within 0.04 mm: heights to the centre of the drawn rim line, scaled by the 44.185 mm vertex-to-vertex length (0.04065 mm/px, fitted axis). The earlier 200 dpi reading (L1 18.8, L2 16.7, L4/L5 15.2, L6 16.2 mm) took the outer edge of the line, about 0.15–0.2 mm high. Eight of the eleven needed rims (1, 2, 3, 6, 8, 9, 10, 11) stand above the drawn element, and the edges would thin past this file's 0.7 mm rule: L1 to 0.45 mm, L5 to 0.18 mm, L6 to 0.03 mm. The d₆ 7.8 mm plane needs more (s1 19.3 mm). So no rim inside the drawing passes the beam the f/1.4 iris admits, and the rims and the 7.8 mm plane stay as they are: each rim is inside its drawn element, except L7's 16.5 mm, which already stood above its drawn 15.5 mm for field coverage (2026-09-24).

Result: f/1.4 traces f/1.48, limited at surface 5 (`audit:aperture`; F/N's iris with the beam the rims let through). `audit:image-circle` reports nothing undersized; `audit:field-coverage` reaches the format corner at 23.76°. Queued in `agent_docs/sd-audit-queue.md` Section I for the owner: accept the rim-limited model, or find another source for the rims.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design` = 1.4: `patents/US4094588.pdf` PDF p2 (drawing sheet 1), FIG. 2A spherical-aberration plot labelled "1:1.4"; PDF p5, col. 3, lines ~37–39 identify FIGS. 2A–2D as Embodiment 1. The Embodiment 1 table itself prints no F-number. Stop `nominalFNumber` 1.4 is not faster.
- `catalog.focalLengthMm.design` = 50: `patents/US4094588.pdf` PDF p5, col. 3, Embodiment 1 table footer "f = 1.0  f_B = 0.7430", multiplied by the documented ×50 scale.

## 2026-12-24 — L4 and L6 glass labels

| Element | Printed pair | Previous row | New row |
|---|---|---|---|
| L4 | 1.7552 / 27.5 | OHARA S-TIH4 (Δνd +0.01, PgF 0.6103) | Schott SF4 (1.75520 / 27.58; Δnd 0.0000, Δνd +0.08, PgF 0.6036) |
| L6 | 1.8061 / 40.9 | HOYA NBFD3 (1.80450 / 39.63; Δnd −0.0016, Δνd −1.26) | OHARA LAH53, discontinued (1.80610 / 40.95; Δnd 0.0000, Δνd +0.05) |

The previous labels called both rows exact. L4's label named Schott SF4 first but resolved to S-TIH4, which has the same nd and nearly the same νd but a higher partial dispersion; NBFD3 is not a match for L6. The trace keeps the printed nd; only the dispersion curves change.

FIG. 2A (Sheet 1, PDF page 2) draws the d and g lines. It was read at 600 dpi with 370 px for the ±0.002 axis (0.00054 mm/px at f = 50). At 0.5 of the pupil the two lines nearly merge, and at 0.9 g falls in a dash gap, so those two readings are interpolated. On-axis g focus minus d focus at infinity, in mm:

| Pupil fraction | FIG. 2A | S-TIH4 + NBFD3 (previous) | SF4 + LAH53 (new) |
|---|---:|---:|---:|
| 0 | −0.008 | −0.015 | −0.004 |
| 0.5 | +0.004 | −0.014 | 0.000 |
| 0.6 | +0.006 | −0.015 | +0.001 |
| 0.7 | +0.008 | −0.017 | +0.002 |
| 0.8 | +0.010 | −0.017 | +0.005 |
| 0.85 | +0.012 | −0.015 | +0.009 |
| 0.9 | +0.017 | −0.010 | +0.016 |
| 0.95 | +0.021 | −0.001 | +0.028 |
| 1 | +0.034 | +0.013 | +0.045 |
| rms difference | | 0.022 | 0.006 |

Changing L6 alone would have fitted the figure worse (rms 0.030 mm, g +0.015 mm on axis and +0.085 mm at full pupil), because the errors of the two previous rows partly cancelled. The two labels therefore change together. Both are catalog equivalents; neither identifies the production supplier.

## 2026-12-31 — Flat rim geometry

US 4,094,588 Fig. 1 (PDF p. 2) shows a square L3 shoulder and a beveled shoulder on L4.
At 2800 px page height the 44.185 mm vertex span measures about 672 px, or 15.2 px/mm.
The S6 land reaches the same edge as S5. Use the existing 14.6 mm front rim. The short S7
land reaches about 204 px before the bevel, or 13.4 mm. The clear radii stay 12.4 and
11.6 mm. The S6 and S7 lands clear the modeled iris by 0.082 and 3.448 mm respectively.
The production drawing cannot settle the S5 opening. At a 14.9 mm height, R8 gives only
0.14 mm of sag. The archive's cement line bows by about a tenth of its height or more.
Treat that as a possible different version, without changing R8 or the aperture.

[OM production section archived by eSIF](https://esif.world-traveller.org/om-sif/lensgroup/images/50mmf14_diagram.jpg).
The remaining f/1.483 S5 limit involves pupil aberration. A larger mechanical rim cannot remedy it.

Only the opaque lands changed. Canonical validation passed with no hidden render trims at infinity.
At full and half stop radius the sampled pupil transmission, illumination sums and photopic diffraction
MTF at 10 and 30 lp/mm were identical before and after at 0, 50, 85 and 100% field.

## 2026-12-31 — Production drawing comparison

US 4,094,588, Fig. 1, infinity. Switching examples cannot explain the rear cement line in the archived OM section. At 50 mm scale, p. 5 gives positive r8 of 792.345 mm in Embodiment 1 and 4333.05 mm in Embodiment 2. At 14.9 mm height these put the edge about 0.140 mm or 0.026 mm toward the image from the vertex. In the 292 px wide cutaway the edge is about 12 px toward the object over an 84 px half-height. Both the direction and the relative bow differ. Retain Embodiment 1 and its separate S5 aperture warning until a revision-specific section identifies the lens.

[Section 1](https://esif.world-traveller.org/om-sif/lensgroup/images/50mmf14_diagram.jpg)

## 2026-12-31 — Production variant evidence

US 4094588 Embodiment 1 Fig. 1 infinity. The 1978 OM sales information file pairs a 7/6 specification with photographs of G.Zuiko 50/1.4 no. 148879. Text indexes the drawing but its raster could not be recovered. The separate 50/1.4 instruction sheet shows a 7/6 section with black retainers and broad central clearance but does not identify the production revision needed to assign the rear junction curvature. Retain patent and S5 warning.

[alanwood.net, PDF p. 41](https://www.alanwood.net/downloads/olympus-om-sales-information-file-1978.pdf#page=41) · [esif.world-traveller.org, PDF p. 1](https://esif.world-traveller.org/om-sif/lensgroup/manuals/50mm_f14.pdf#page=1)

## 2027-01-01 — Production specifications and optical evidence

US 4094588 Embodiment 1 Fig. 1 infinity. JAPB’s measured 229 g G.Zuiko 50/1.4 has eight straight blades and stops to f/16. The MC reference also lists eight. That agreement does not resolve the distinct generation question or justify moving the limiting rim.

Record 8 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[japb.net](https://japb.net/gear/gear-review-index/ds_olympusom-50f14/) · [ephotozine.com](https://www.ephotozine.com/equipment/item/olympus-om-zuiko-mc-auto-s-50mm-f-1-4-5838)

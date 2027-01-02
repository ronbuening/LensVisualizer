# Audit Log - Olympus OM Zuiko 16mm f/3.5 Fisheye

Patent: US 3,850,509, Example 1

## 2026-06-24 - Olympus patent glass-code audit

### Patent evidence

- Reviewed local patent file `patents/US3850509.pdf`.
- Example 1 confirms the existing R/d/nd/vd prescription. The patent includes a plane-parallel filter plate, which remains excluded per the data-file note.
- The patent does not publish a clear-aperture table; retained inferred SDs and the stop derived from F/3.5 were left unchanged.

### Glass corrections

| Element / surface | Before | After | Disposition |
|---|---|---|---|
| L6 / S11 | `S-APL1 (OHARA)` | `517696 - S-APL1 / APL1-class low-index high-Abbe crown (OHARA; no public Sellmeier match)` | Same glass family, normalized to six-digit code convention because the current public catalog has no coefficient-backed row. |
| L7b / S14 | `S-APL1 (OHARA)` | `517696 - S-APL1 / APL1-class low-index high-Abbe crown (OHARA; no public Sellmeier match)` | Same glass family, normalized to six-digit code convention because the current public catalog has no coefficient-backed row. |

### APD, high-index, and SD review

- No APD status changes: the patent gives ordinary nd/vd values only.
- High-index roles remain with the dense flints already labeled elsewhere in the file; L6/L7b are low-index high-Abbe crown elements.
- No SD change: the front-group and stop apertures already follow the patent drawing and F-number-derived pupil constraint.

### Analysis sync

- Updated the L6/L7b element text, glass table row, and catalog note.

## 2026-07-29 — S-APL1 catalog backfill

- Replaced the provisional `517696 ... no public Sellmeier match` annotations on L6 and L7b with `S-APL1 (OHARA; 517696)`.
- The official OHARA 2026-07-01 all-products catalog supplies the discontinued glass's formula-3 coefficients and exact 1.517277 / 69.563 coordinate.
- Synchronized the analysis element text, glass table, and source note.

## 2026-10-04 — Patent filter left out

- Patent check (US 3,850,509, Table 1): r10 and r11 are both flat, d10 = 0.0742 at f = 1, between the fourth and fifth
  lenses, with 0.0792 before and 0.0829 after. The table prints the word "filter" where an index would be; no index
  or Abbe number is given.
- The patent says "the filter may be of course placed at any other position". With no glass data printed and no fixed
  position, the plate is not modeled, so the file is unchanged: surface 9 keeps the air-equivalent gap, which uses an
  assumed index of 1.51633.
- Olympus counts the built-in filter in its 11 elements / 8 groups; the header keeps that note and now states why the
  plate is left out.

## 2026-10-07 — Display name

Display name changed from `OLYMPUS OM ZUIKO 16mm f/3.5 Fisheye` to `OLYMPUS ZUIKO AUTO-FISHEYE 16mm f/3.5`, the name
the lens carries (Zuiko Auto-Fisheye 16mm 1:3.5) and the form already used for the 8mm entry. The lens key is
unchanged.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.2 → 0.254 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 26.9 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: derived unit-focus travel; 0.2 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.2 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design` = 3.5: `patents/US3850509.pdf` PDF p5, col. 3, Table 1-continued footer "f = 1.0 … F 1 : 3.5". Stop `nominalFNumber` 3.5 is not faster.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-31 — Fisheye field and front glass

US 3,850,509, Table 1, Fig. 1 and Figs. 2B–D (PDF p. 2). The drawing spans about 650 native pixels
at 300 dpi between the outer vertices, or 16.5 px/mm over 39.50 mm with the filter included. Its scale
and the thick strokes support only approximate rims. The first rim is 3.8 times the fourth component's
height. The original model gave 1.45. The drawing shows a broad bevel running into a rear land on L1
and a shorter land on the concave back of L3. The straight model bevel approximates the small shoulder
at its outer end. The filter stays omitted under the established reduced-gap convention.

| Surface | Old clear radius (mm) | Revised clear radius (mm) | Evidence |
| --- | --- | --- | --- |
| 1–2 | 8, 7 | 23.2, 11.3 | L1 extends ±383 px. Rear land extends to about ±299 px (18 mm). |
| 3–4 | 6.5, 5.5 | 11.5, 11.5 | L2 extends ±190 px. |
| 5–6 | 5, 5.5 | 9.7, 7 | L3 extends ±160 px. S6 land reaches 9.7 mm. |
| 7–9 | 5.5, 5.5, 5 | 6, 6, 6 | Cemented L4 extends ±99 px. |
| 10–12 | 5, 5, 4.5 | 5.2, 5.2, 5.2 | Square L5 rim extends about ±86 px. S12 is patent r14. |

[Olympus OM System Sales Information File, p. 102](https://www.alanwood.net/downloads/olympus-om-sales-information-file-1978.pdf#page=18)
gives a 44 mm circle and 180° field. The listed product photograph cannot certify the exact glass outline.
At 60° the trace gives 15.942 mm against 16 mm equisolid and 16.755 mm equidistant. Use the former
reference and the bounding-sphere launch. The 90° chief needs 11.240 mm at S2 and 6.954 mm at S6,
above the approximate 11 and 6.1 mm drawn cap endpoints. The taller clear caps keep both lands.
S2 requires the 74° slope allowance. The closest S2–3 clearance is 0.843 mm. S4–5 clears by
0.585 mm and S8–9 glass stays at least 0.665 mm thick. Unit focus leaves these separations fixed.

The old rectilinear field check stopped at S1 at 34.1° and 9.39 mm. The standard field audit skips
fisheyes. Direct vector chief traces at 0.05° steps through 90° at focus controls 0, 0.5 and 1
all converged without clipping. The 90° infinity ray lands at 21.515 mm. These are collimated checks,
not finite-conjugate certification. Aperture changed from f/3.707 (S12) to f/3.500 (iris).
Surface, image-circle and render diagnostics passed without hidden trims.

The engine excludes fisheyes from diffraction MTF and relative illumination. An isolated S12 change
on the original model admits 100% of the sampled axial pupil instead of 88.1%. In that control the
on-axis photopic diffraction MTF at 10/30 lp/mm changes from 0.842/0.198 to 0.856/0.253 wide open
and stays at 0.930/0.741 at half radius. These control results cover only the S12 change.

## 2026-12-31 — Production section

[OM production section archived by eSIF](https://esif.world-traveller.org/om-sif/lensgroup/images/16mmf35_diagram.jpg).
US 3,850,509, Example 1, Fig. 1. The broad beveled L1, shouldered L3 and cemented pairs around the built-in filter agree. Corrected the clear radii, lands and fisheye projection. The 90° chief now clears and the iris limits at f/3.500 instead of S12 at f/3.707.

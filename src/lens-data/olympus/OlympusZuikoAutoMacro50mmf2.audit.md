# Audit Log — OLYMPUS ZUIKO AUTO-MACRO 50mm f/2

Patent: US 4,708,445, Embodiment 6

## 2026-05-20 — Six-digit missing-Sellmeier code review

### Patent evidence

- Reviewed the actual local file `patents/US4708445.pdf`.
- Embodiment 6 confirms the relevant rows:
  - L4: nd = 1.58144, νd = 40.75
  - L5: nd = 1.68250, νd = 44.65
  - L6: nd = 1.72000, νd = 46.03

### Glass corrections

| Element | Before | After | Disposition |
|---|---|---|---|
| L4 | `581/408 (short flint family)` | `PBL25 (OHARA, 581408)` | Existing coefficient-backed catalog entry. |
| L5 | `683/447...` | `683447 — barium/lanthanum flint family...` | No exact public coefficient-backed match found; kept unresolved. |
| L6 | `720/460...` | `S-LAM61 (OHARA, 720460)` | Existing coefficient-backed catalog entry. |

### Catalog-search disposition

- Public catalog search resolved `581408` and `720460` to existing coefficient-backed entries.
- Search for `683447` found no exact coefficient-backed public match.
- Updated analysis element notes, glass summary, and the production-scale prescription table.

## 2026-07-29 — Dispersion-coordinate follow-up

- Corrected L2 from `S-LAL59 (729/547)` to `S-LAL18 (OHARA; 729/547)`. S-LAL18 exactly matches 1.72916 / 54.68 and the embedded code; S-LAL59 has νd = 51.47.
- Synchronized all L2 glass references in the analysis.

## 2026-07-29 - Remaining catalog-mismatch audit

- Rechecked US 4,708,445 Embodiment 6 surfaces 5, 12, and 14 after the documented normalization scale; all three rows retain the patent's 1.77250 / 49.66 coordinate and the stored `R`/`d` values.
- Replaced the false HOYA `LAC14` attribution on L3, L7, and L8 with code-first `773497` lanthanum-crown wording. The nearest coefficient-backed rows are 773496 and do not establish the patent supplier.
- Synchronized all three analysis sections and the prescription table. No geometry changed.

## 2026-07-30 - `773497` catalog-equivalent review

- Revisited the three `1.77250 / 49.66` rows against the full coefficient-backed catalog.
- Schott N-LAF34 (`1.77250 / 49.62`, code `773496`) retains the exact index and differs by only `-0.04` in Abbe
  number, within the runtime safety window.
- Relabeled L3, L7, and L8 as N-LAF34 catalog equivalents while leaving the production supplier unidentified.
  Synchronized the analysis and prescription table; no geometry changed.

## 2026-07-30 - Remaining 683447 source audit

- Rechecked L5 at `nd = 1.68250`, `vd = 44.65` against the expanded current and discontinued-inclusive catalogs.
- No verified first-party coefficient row is inside the runtime d-line safety window; family cross-references alone
  do not justify borrowing a dispersion curve.
- Reworded L5 as explicit unmatched `683447`; no prescription, focus, aperture, or semi-diameter values changed.

## 2026-08-07 - Legacy BAF22 catalog recovery

- Visually rechecked US 4,708,445 Embodiment 6: L5 remains `nd=1.68250`, `νd=44.65`, code 683447.
- HOYA's obsolete BAF22 row (`1.682496 / 44.671672`) is the exact coefficient-backed catalog equivalent. The
  production supplier remains unspecified.
- Strict and trusted catalog coverage are now complete at `9/9`; no geometry changed.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design` = 2.0: `patents/US4708445.pdf` PDF p31, col. 8, lines 1–8, Embodiment 6 (continued) footer "f = 1, F/2.0, ω = 22.8°". Stop `nominalFNumber` 2.0 is not faster.
- `catalog.focalLengthMm.design` = 50.016: the same footer states f = 1, multiplied by the ×50.016 scale the data header documents (r₁ 1.2060 → 60.319 confirms it).

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “(β = 0.50); d4 = 0.0802” → `"0.50"` | US 4,708,445, Embodiment 6 (PDF p. 31) | 122.43 mm, first-surface | in focus 0.50006; at the declared distance 0.50007; +0.06 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-31 — Production section

[OM production section archived by eSIF](https://esif.world-traveller.org/om-sif/lensgroup/images/50mmf2_diagram.jpg).
US 4,708,445, Embodiment 6, Figs. 29 and 30. The recessed front pair, large front positive against a negative, stop, cemented rear pair, thin meniscus and cemented last unit agree. Production focus unmarked.

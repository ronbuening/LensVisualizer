# Audit Log — Minolta Varisoft Rokkor 85mm f/2.8

Patent: US 4,124,276A, Embodiment 3

## 2026-05-05 — Soft-focus ring modeling

### Retained-information audit

| Surface / field | Before | After | Justification |
|---|---:|---:|---|
| `aberrationControl.var["9"]` / `d_B0` | not modeled | `[2.074, 6.962]` | The patent describes `d_B0` as the independent aberration-control spacing. Values are Table 6 sharp #0 and FIG. 11 maximum-soft #3, scaled from f=100 patent scale to 85 mm production scale. |
| `aberrationControl.var["11"]` / BF | not modeled | `[64.427, 53.951]` | The image-side spacing compensates the infinity-focus state when `d_B0` is opened to the FIG. 11 condition. |

### Notes

- Added a generic `aberrationControl` lens-data field so future soft-focus or spherical-aberration-control lenses can declare independent variable air spaces without overloading focus `var`.
- Wired the control through layout, cardinal readouts, ray tracing, URL state, reducer state, and the diagram control panel.
- Added regression coverage for the SOFT slider endpoints and its independence from the focus gap `d_A7`.

## 2026-05-05 — Focus mechanism correction

### Retained-information audit

| Surface / field | Before | After | Justification |
|---|---:|---:|---|
| `var["11"]` / BFD | `[64.427, 45.478]` | removed from focus variation | The patent describes focus as Group AI alone shifting forward to vary `d_A7`; AII, B, and image-side BFD remain fixed during focus. |
| `varLabels` | `D(A7)`, `BF` | `D(A7)` | BFD is not a focus-variable spacing for Embodiment 3. |

### Notes

- Rechecked the patent text around Table 6, FIG. 8, and FIG. 28. During focusing, sub-group AI shifts forward and changes `d_A7`; soft-focus adjustment is the separate operation that changes `d_B0`.
- With BFD held at the corrected infinity value of 75.80 mm patent scale and `d_A7 = 13.45`, the paraxial magnification is approximately `-0.110`, matching the patent's FIGS. 10a/10b close-focus condition.
- Added `__tests__/src/lens-data/minolta/minoltaVarisoftFocus.test.ts` to lock the fixed-image-plane behavior: AI moves objectward, AII/B remain fixed, `d_B0` remains fixed, and BFD remains fixed.

## 2026-05-19 — Six-digit missing-Sellmeier follow-up

### Patent evidence

- Rechecked the local `patents/US4124276.pdf` file. Table 6 / Embodiment 3 lists L1 at nd=1.74950 and vd=50.1, L3 at nd=1.54072 and vd=46.8, and L6 at nd=1.57616 and vd=41.4.
- These are the source rows for the existing L1 / `749501`, L3 / `541468`, and L6 / `576414` annotations.

### Catalog-search disposition

- Public manufacturer catalog and refractiveindex.info searches did not turn up coefficient-backed exact matches for `749501`, `541468`, or `576414`.
- Near-family glass names were rejected because the Abbe values or index pairs would imply a false supplier identity.

### Changes made

- Kept all three rows unresolved, but changed their labels to unbroken six-digit codes with explicit class notes for future auto-upgrade scanning.
- Updated the analysis glass table and chromatic discussion to match the unresolved-code disposition.

## 2026-06-24 - Folder-wide patent audit

### Patent evidence

- Rechecked local `patents/US4124276.pdf`, Embodiment 3 / Table 6.
- The Table 6 rows support the existing soft-focus variable-spacing model and confirm L1 `749501`, L3 `541468`, L4 `720521`, and L6 `576414` as code fallback rows.

### Glass and APD disposition

- Changed L1, L3, L4, and L6 prose to explicit six-digit code fallback labels.
- Kept the confirmed catalog assignments for L2 and L5.
- No APD, ED, or fluorite status is supported by the patent.

### Semi-diameter disposition

- The patent gives no clear-aperture table.
- Existing SDs remain inferred from the f/2.8 portrait-lens envelope and the two independent moving spacings. The proportions remain consistent with the patent drawings and no SD edits were made.

## 2026-08-07 — FL57 catalog recovery

- Visually rechecked Table 6 in local `patents/US4124276.pdf`; L6 remains `1.57616 / 41.4`, code 576414.
- HOYA's 2026-07-07 catalog publishes FL57 at `1.576163 / 41.393340` with a vendor polynomial.
- Relabeled L6 as an FL57 catalog equivalent while leaving Minolta's production supplier unspecified. The other code-only rows remain unresolved; no geometry changed.

## 2026-08-21 — S-TIL2 catalog-equivalent recovery

- Visually rechecked Table 6 in local `patents/US4124276.pdf`, PDF page 23. L3 is printed at `nd = 1.54072`, `νd = 46.8`, code `541468`.
- The current OHARA S-TIL2 curve evaluates to `1.540720 / 47.227`, making it an exact index and close-Abbe spectral proxy (`Δnd = 0.000000`, `Δνd = +0.427`).
- Relabeled L3 as an S-TIL2 catalog equivalent while retaining the patent coordinates and leaving Minolta's production supplier unspecified. L1 `749501` and L4 `720521` remain unresolved; no geometry or APD metadata changed.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.8 → 0.971 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 21.3 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: printed close row states no distance; 0.8 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.8 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design` = 2.8: `patents/US4124276.pdf` PDF p. 23 (col. 8), Table 6 (Embodiment 3) heading "f = 100.0  FNo. = 2.8  2ω = 28°  Back Focal Distance s′ = 66.90", read from a render. The stop's `nominalFNumber` 2.8 passes the 0.5% guard.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “magnification of 0.11” → `"0.11"` | US 4,124,276, Embodiment 3 (PDF p. 23) | 849.3 mm, first-surface | in focus 0.10829; at the declared distance 0.10829; +0.01 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-31 — Aperture and production evidence

US 4124276 Embodiment 3 Table 6 Fig. 8, sharp infinity. Scotti's Varisoft drawing shows a long front gap, chamfered L2, thick positive behind the iris, then two bent shells. The cement line bows toward the object as in Fig. 8. The last shell stands farther back, consistent with a variable gap. No setting indicated to fix its actual offset. Factory 532822 p. 16 and Minolta's US lens system chart both specify f/16 minimum.

Change the smallest selectable aperture from f/22 to f/16. Wide-open tracing and the stop radius are unchanged.

[massimoscottinelweb.com](https://www.massimoscottinelweb.com/Immagini%20ridotte%20per%20SITO%20web/Minolta%20Obiettivi%20Produzione/85mm%20f.2.8%20Varisoft%20Rokkor%20-%201977-1981%20a%2072.jpg) · [Minolta lens catalog 532822, PDF p. 16](https://www.massimoscottinelweb.com/Immagini%20ridotte%20per%20SITO%20web/Minolta%20Cataloghi%20e%20Pieghevoli%20in%20pdf/Minolta%20Obiettivi%20-%20532822%20-%201.84.pdf#page=16) · [cameramanuals.org, PDF p. 14](https://www.cameramanuals.org/minolta_pdf/minolta_lenses-1980s.pdf#page=14) · [cameramanuals.org, PDF p. 45](https://cameramanuals.org/minolta_pdf/minolta_lens_system.pdf#page=45)

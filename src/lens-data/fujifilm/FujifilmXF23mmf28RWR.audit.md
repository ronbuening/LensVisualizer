# Audit Log - FUJINON XF23mmF2.8 R WR

Patent: US 2026/0118637 A1, Example 4

## 2026-06-15 - New-lens patent audit

### Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L21 / S6 | `glass` | `NBFD32 (HOYA, 730/322)` | `730322 - NBFD32 (HOYA dense barium flint; no Sellmeier catalog entry)` | Patent Table 10 gives nd=1.73037, vd=32.23, theta_g,F=0.5900; the unbroken code keeps the known glass-code pair future-upgradable. |
| L26 / S14-S15 | `glass` | `M-NBFD130-class moldable dense barium flint (HOYA 806/407)` | `NBFD13 / M-NBFD130 (HOYA, 806407 code)` | Patent Table 10 gives nd=1.80610, vd=40.73; the local catalog has coefficient-backed HOYA NBFD13 for the 806407 code family. |

### Retained-information audit

- Surface radii, infinity spacings, nd/vd values, theta_g,F values, and DD[15] focus spacing were checked against Tables 10-11.
- Effective-diameter values were checked against Table 10 and Fig. 4; data-file SDs use ED/2 except the documented S12 enlargement from 5.240 mm to 5.520 mm for renderer clearance.
- Asphere surfaces S1, S2, S14, and S15 were checked against Table 12; the data file keeps the documented even-order fit for project renderer compatibility.

### Analysis sync

- Updated L21 and L26 glass descriptions and source wording in the companion analysis.

## 2026-07-29 - NBFD32 catalog follow-up

- Added the official HOYA NBFD32 formula-3 polynomial to the shared catalog.
- Simplified L21 to `NBFD32 (HOYA; 730322)` and synchronized the analysis; the element now uses catalog dispersion
  instead of the Abbe fallback.
- The patent's `nd=1.73037`, `vd=32.23`, and `theta_g,F=0.5900` agree with HOYA's current characteristic sheet.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “Short range −0.16×” → `"0.16"` | US 2026/0118637 A1, Example 4 (PDF p. 36) | 152.73 mm, first-surface | in focus 0.16000; at the declared distance 0.16000; +0.01 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-31 — Cross-section and rim check

Fig. 10, Example 4. S11–12 span about 81 px / 4.34 mm. S2A and S12 carry flat lands. US20260118637A1, page 11. The first element has a small rear lip. L25 has a deep concave shoulder toward L24, distinct from the final positive asphere. The factory section confirms both steps. Extend the clear caps of 4.885 and 5.52 mm to the partner heights of 5.375 and 6.89 mm. Sampled MTF and relative illumination were identical at full and half pupil radius.

[Manufacturer section](https://fujifilm-x.b-cdn.net/wp-content/uploads/2025/06/XF23mmF2.8-R-WR-%E3%83%AC%E3%83%B3%E3%82%BA%E6%A7%8B%E6%88%90.jpg?height=679&width=1756)

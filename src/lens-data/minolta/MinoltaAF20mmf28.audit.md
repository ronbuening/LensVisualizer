# MinoltaAF20mmf28 — patent audit

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “可変間隔（β＝1/10のとき d4＝35.047）” → `"1/10"` | JP 1987-249119 A, Example 4 (PDF p. 4) | 195.11 mm, first-surface | in focus 0.10000; at the declared distance 0.10000; +0.00 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-12-24 — L3 glass label

Printed pair 1.69680 / 56.47. L3 now takes the curve of the discontinued SCHOTT LAK31 (1.69673 / 56.42; Δnd −0.0001, Δνd −0.05) in place of CDGM H-LaK12, which missed by −0.29 in νd. The trace keeps the printed nd; only the dispersion curve changes. On axis at infinity the g focus moves by −0.002 mm and the C and F foci by 0.001 mm. That is 0.01 % of the focal length, so it was not compared with the patent's figures.

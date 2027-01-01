# Audit Log - PANASONIC LUMIX G FISHEYE 8mm f/3.5

Source: US 2012/0147254 A1 Example 4 — Panasonic / Adachi, Imaoka

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.1 → 0.996 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 895.5 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: rows reproduce the patent's 1 m state; focus description gives the production 0.1 m MFD.
- `catalog.closeFocusM.marketing` 0.1 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-11-14 — Published finite-conjugate certification

Patent: US 2012/0147254 A1.

| Zoom / keyframe | Field | Before | After | Source locator |
| --- | --- | --- | --- | --- |
| 0 / 1 | `focus.conjugates` | No declaration | 930.741 mm, `first-surface` | PDF p. 21; US 2012/0147254 A1, Numerical Example 4 / Embodiment 4, Table 8, 1 m column: d0 930.741. d16=4.405 mm, d18=2.214 mm, BF=16.169 mm. |

- State 0/1: paraxial image offset -0.00021520816864 mm (-0.0154977462255 diffraction depths); alternate reference +0.00485894416178 mm (+0.349835749805 depths). Verdict: `ambiguous-reference`; reference discriminated: false. Reference evidence: Table 7 (same PDF p. 21): "Object surface" has d="Variable" immediately before surface 1; Table 8 identifies that object-side interval as d0.

The declaration retains the first-surface reference because the object-surface row explicitly defines d0; the trace alone does not discriminate the two references.

## 2026-12-31 — Aperture and production evidence

US20120147254A1 Embodiment 4 Fig. 10 p. 8 at infinity. The broad squared rim of the fisheye dome overhangs the second shell and narrower rear block. H-F008E dimensions and gelatin filter size cannot set the two front land widths. Example 4 p. 21 gives the infinity f-number of 2.951. Panasonic Japan’s 2025 lens table p. 6 confirms the H-F008 rating of f/3.5, f/22 minimum, 10 elements in 9 groups and a 180° diagonal.

US 2012/0147254 A1, Example 4, p. 21. The 8 mm equisolid projection focal length and f/2.951 give the infinity setting. Keep this opening at 1 m, where the table gives f/2.955. The f/3.5 product rating remains selectable.

At infinity the traced f-number changed from 3.5000 to 2.9510. The projection-aware chief-ray solver converges at 0° and 45° but fails to bracket a solution at 76.5°, 89.9° and 90° with either opening. The standard field sweep skips this projection. Diffraction MTF and relative illumination are unavailable on this path. Surface validation and the image-circle check pass. No hidden trim appeared across the sampled states.

[Panasonic 2025 lens catalog, PDF p. 6](https://panasonic.jp/catalog/ctlg/lens/lens.pdf#page=6) · [panasonic.com](https://www.panasonic.com/au/consumer/lumix-cameras-video-cameras/lumix-camera-lenses/lumix-g-lenses/h-f008e.html)

## 2026-12-31 — Production drawing comparison

US 2012/0147254 A1 Embodiment 4 Fig. 10 at infinity. Lumix G catalog shows the square shoulder on the first dome, smaller nested cup, positive and blue ED corrector, long interval to the short bonded rear group and two separate taller final lenses. No evidence for exact land depths or the 1 m gap. Maintain the patent design f/2.951 separately from f/3.5 marketing.

[Panasonic Lumix G catalog, PDF p. 18](https://lens-club.ru/public/files/pdfs/a0236594e18362278e273097724f38f4.pdf#page=18)

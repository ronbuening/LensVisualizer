# FujifilmFujinonXf18mmf14RLMWR — patent and glass audit

## 2026-09-14 — Patent outlines, glass, and metadata

Source: `US20220011542A1.pdf, p. 2, Fig. 1; Example 1`.

Retained all SDs. At 600 dpi the automated G2 envelope measures the group bracket, not the glass. Manual inspection places those optical rims around 11–12 mm; the existing values retain ray clearance and the front/rear taper. The front element differs by about 22%, below the strong-evidence threshold. All fifteen elements resolve to coefficient-backed curves; high index alone is not an ED/APD claim. Published G2 focusing remains intact.

Structured assignee spelling follows the current catalog canonical name `Fujifilm Corporation`; the publication capitalization remains a source spelling, not a separate entity.

Corrected L13 from lanthanum crown to high-index lanthanum flint: its 1.89190/37.13 coordinate resolves to the existing S-LAH92 family. This classification does not assert a production supplier.

The second local-site review identifies L21 as the ED element correlated with [Fujifilm’s optical construction](https://www.fujifilm-x.com/global/products/lenses/xf18mmf14-r-lm-wr/specifications/), with an inferred APD tag and supplier-neutral FCD515 proxy label. L25 also gains inferred APD: the compatible E-FDS2 curve gives ΔPgF ≈ +0.0338; this high-dispersion glass is not ED. Neither inference is promoted to patent-listed APD. The caption distinguishes the 110 mm front-vertex object distance from the production 0.2 m focus specification. G2 moves monotonically 2.50 mm objectward, with G1/G3 fixed. Optical rims, excluding front mounting flanges and the rear group bracket, do not justify further SD changes.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Read Example 1 Table 1 on PDF page 22 at 200 dpi: surface 25 d = 8.4141; surfaces 26–27 are the optical member PP,
  2.8500 mm, nd 1.51680, νd 64.20; 27 → Sim is 1.1000 mm. The gap is not focus-variable.
- Surface 25 now stores the patent's 8.4141 mm, with `rearPlates` PP (N-BK7 class; the patent names no supplier) and
  gapAfter 1.1000 mm. Paraxial check against the previous data: EFL identical and defocus unchanged at both focus
  states (the old 11.3930556962 was the exact fold).
- Physical first-surface-to-image track grows by 0.971 mm to the patent's 91.0641 mm.

## 2026-11-14 — Source-certified finite conjugates

Patent: US20220011542A1.

| Zoom / keyframe | Field | Before | After | Source and paraxial residual |
|---|---|---|---|---|
| 0 / 1 | `focus.conjugates` | No declaration | 110 mm, `first-surface` | Example 1, Table 2, Object Distance 110 mm column; DD[12]=4.08, DD[22]=9.22 mm; ¶0083 (PDF p.22 (printed p.7)). Offset -0.000632486 mm / -0.234393 depths; alternate reference 2058.905150166006 depths; `consistent`. |

Reference evidence: “The object distance is a distance on the optical axis from the object to the lens surface closest to the object side in the first lens group G1.”

The declared states already carry published focus flags. No prescription, gap, image-plane, or existing conjugate value changes.

## 2026-12-31 — Front element shoulder

US 2022/0011542 A1, Example 1, PDF p. 2. The concave face of the first element ends in a flat shoulder. The [manufacturer section](https://fujifilm-x.b-cdn.net/wp-content/uploads/2025/11/image-103.png?height=327&width=388) confirms the front element layout. In the patent drawing (section crop scaled to 560 px on its long side), the curved opening spans roughly 184 px across a 244 px blank. These are visual estimates for identifying the shoulder. The modeled blank diameter remains 29.6 mm.

Extended the flat on S2A from 12.2 to 14.8 mm to meet the front rim. The optical semi-diameter stays at 12.2 mm. The rim clearance check passed. Sampled diffraction MTF and illumination results were unchanged at full and half stop radius at the initial focus and zoom settings.

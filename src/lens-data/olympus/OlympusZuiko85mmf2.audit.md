# Audit Log — OLYMPUS ZUIKO AUTO-T 85mm f/2

Patent: US 4,063,802, Embodiment 1

## 2026-05-20 — Six-digit missing-Sellmeier code review

### Patent evidence

- Reviewed the actual local file `patents/US4063802.pdf`.
- Embodiment 1 confirms the reviewed rows:
  - L1: nd = 1.720, νd = 50.25
  - L2: nd = 1.623, νd = 58.14
  - L4: nd = 1.700, νd = 48.08

### Glass corrections

| Element | Before | After | Disposition |
|---|---|---|---|
| L1 | `LaK family (720/503)` | `J-LAK10 (Hikari, 720503)` | Existing coefficient-backed catalog entry. |
| L2 | `SK/PSK family (623/581)` | `BACD15 (HOYA, 623581)` | Existing coefficient-backed catalog entry. |
| L4 | `LaK family (700/481)` | `J-LAF01 (Hikari, 700481)` | Existing coefficient-backed catalog entry. |

### Catalog-search disposition

- All three reviewed code rows resolved to existing coefficient-backed catalog entries.
- Updated the analysis glass notes and summary table accordingly.

## 2026-12-31 — Cross-section and traced aperture

US 4,063,802, PDF p. 2, Fig. 1 in `patents/US4063802.pdf`. The axial fit is approximately 2.445 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates. [Olympus five-element manual, p. 1](https://esif.world-traveller.org/om-sif/lensgroup/manuals/85mm_f2.pdf)

L2 tapers less sharply and the cemented rear pair shares one outer diameter. The small corner bevels are approximated by the connecting edge.

The centered, wide-open infinity trace remained at f/2.000. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.

## 2026-12-31 - Design aperture at infinity

[US 4,063,802](https://patents.google.com/patent/US4063802A/en), Embodiment 1 (PDF p. 9).

Changed the infinity aperture from f/2.0 to f/2.04. The model derives the iris radius from the design speed and preserves the marketed rating. Axial trace at full aperture gives f/2.040 (STO).

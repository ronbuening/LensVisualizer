# Audit Log - Schneider-Kreuznach APO-Symmar 100mm f/5.6

Patent: US 6,028,720, Example 2 / Claim 5 (Wartmann & Schauss)

## 2026-06-23 - APD status, N-PK51 code, and SD sanity audit

### Phase 1 - Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L1 / S1 | `apd` | `inferred` | `patent` | US 6,028,720 describes the positive doublet alternative with anomalous-dispersion positive elements; Example 2 / Claim 5 uses the S-PHM53-class positive doublet glass. |
| L3 / S4 | `apd` | `inferred` | `patent` | Patent claim language requires the stop-flanking positive meniscuses to use anomalous partial dispersion glass with ne < 1.63 and ve > 63. |
| L4 / S6 | `glass` | `N-PK51 (Schott)` | `529770 - N-PK51 (Schott phosphate crown; no local Sellmeier)` | Patent Example 2 gives ne=1.5302, ve=76.6; the d-line cross-reference is Schott N-PK51 / code 529770. The local catalog lacks coefficients, so the unbroken code keeps a future upgrade path. |
| L4 / S6 | `apd` | `inferred` | `patent` | Patent claim language requires the stop-flanking positive meniscuses to use anomalous partial dispersion glass. |
| L6 / S10 | `apd` | `inferred` | `patent` | Same positive-doublet APD rationale as L1. |

L2 and L5 remain non-APD N-BALF5 barium light flints. The patent's environmental/high-index constraints are retained in prose; no separate high-index data field exists in the schema, and this embodiment does not use glass above n=1.63.

### Phase 2 - Retained-information audit

- R, d, ne, and ve values were checked against US 6,028,720 Example 2 / Claim 5. The file keeps the existing d-line converted `nd` / `vd` values for runtime consistency.
- The patent does not publish semi-diameters. Rendered page 2 confirms the current SD pattern: large outer doublet rims with tight doublet-to-meniscus gaps near the stop. No SD values were changed.
- Stop placement remains the split of the patent d5 air gap, consistent with the figure.

### Phase 3 - Spectral / metadata enrichment

- The patent does not publish nC, nF, ng, PgF, theta-gF, or dPgF tables. No line-index enrichment was added.

### Phase 4 - Analysis sync

- Updated the L3/L4 and glass-strategy prose to use the corrected e-line 522/695 class note for L3 and N-PK51 code 529770 for L4.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.5 → 0.628 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 25.5 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: view-camera bellows focus; the endpoint is not a maker MFD.

## 2026-11-10 — Metadata fill

- `catalog.fNumber.design` set to 5.6: US 6,028,720, PDF p. 5, col. 5, ll. 1–5, the second-embodiment table header
  "F-number 1:5.6" (f' = 101.2); Claim 5 repeats it (PDF p. 6, col. 8). The stop's `nominalFNumber` 5.6 matches it.

## 2026-12-24 — L3 and L4 glass labels

- L3, printed 1.5223 / 69.5 (e-line), stored as 1.52055 / 69.9 (d-line): now PK50, a discontinued Schott glass at 1.52054 / 69.71 (Δnd −0.00001, Δνd −0.19).
  At the e-line it is 1.52232 / 69.49, which rounds to the printed pair. The stored νd is an estimate from the e-line pair, and it is kept. L3 had no catalog
  curve before and was traced from νd. PK50's P_g,F is 0.5323, 0.0058 above the normal line. That agrees in sign with the anomalous partial dispersion the
  patent requires of L3; the patent prints no value and names no glass.
- L4, printed 1.5302 / 76.6 (e-line), stored as 1.52855 / 76.98 (d-line): now PK51A, a discontinued Schott glass at 1.52855 / 76.98 (both residuals zero). At
  the e-line it is 1.53019 / 76.58, which rounds to the printed pair. The S-FPM4 row used before missed by −0.00014 / −0.53. The 2026-06-23 entry read this
  pair as N-PK51, code 529770, and had no coefficients for it; PK51A has the same code.
- L1 and L6 stay on S-PHM53. The discontinued Schott PSK52 fits the stored d-line index better (Δnd −0.00001 against −0.00011), but that index is a converted
  value. The patent prints 1.6052 / 65.1 at the e-line, where S-PHM53 is 1.60520 / 65.16 and PSK52 is 1.60530 / 65.14.
- Paraxial colour from the d focus with both changes moves from C +0.082, F −0.105, g −0.082 mm to C +0.081, F −0.103, g −0.086 mm. The patent's sole figure is the lens section,
  so there is no aberration plot to compare.

## 2026-12-31 — Design focal length and production identity

[US 6,028,720](https://patents.google.com/patent/US6028720A/en), col. 5 and Claim 5, both give
101.2 mm focal length and 84.3 mm back focal distance. Corrected the design focal length in the
catalogue from the calculated 103.0 mm to 101.2 mm. The 100 mm marketing value stays. Tracing
the ten printed radii and nine spaces with the six tabulated e-line indices gives 103.062 mm
and 85.998 mm. The discrepancy precedes conversion to the d line. No change to glass, stop,
gaps, rims or image plane. The [Schneider catalogue, PDF p. 10](https://kennethleegallery.com/pdf/SchneiderLargeFormatLenses.pdf#page=10)
shows the paired outer doublets and two central menisci in a family illustration. It does not show
a specific 100 mm L lens or establish the cuts across either 1.2 mm air space.

## 2027-01-01 — Diaphragm specifications and section review

US 6028720 Embodiment 2 Fig. 1 infinity. Schneider The Best in the Business table identifies 100 Apo-Symmar at f/5.6–64, 72°, 145 mm circle, agreeing with Cambo. Horseman gives 95.5 mm flange and shutter 0. Supports terminal f/64. No independent cemented outline.

Update the stop-down limit from f/45 to f/64. The design opening, surface geometry and traced wide-open aperture are unchanged.

[pacificrimcamera.com, PDF p. 3](https://www.pacificrimcamera.com/rl/02994/02994.pdf#page=3) · [cambo.com, PDF p. 2](https://www.cambo.com/download/161#page=2) · [kenko-pi.co.jp, PDF p. 1](https://www.kenko-pi.co.jp/horseman/e/lens_list.pdf#page=1)

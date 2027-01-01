# Audit Log - Carl Zeiss Distagon T* 28mm f/2

Patent: DE 2,359,156 A1, Example 12  
Catalog version: local working tree, 2026-06-25

## 2026-06-25 - APD, high-index, and semi-diameter audit

### Phase 1 - Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| All elements | `glass`, `nd`, `vd` | Existing Schott class labels with patent constants | Retained | The local `patents/` folder does not contain DE 2359156 A1, so the Example 12 table was rechecked from Google Patents. The source table gives `nd`/`vd` only, not glass names or line indices. Existing class labels preserve the exact patent constants and remain catalog-near annotations rather than explicit patent names. |

### Phase 2 - Retained-information audit

- Rechecked Example 12 geometry from the Google Patents table/HTML against the stored normalized prescription and the documented 28.8 mm scale. The high-leverage radii noted in the analysis (`R4a`, `R4b'`, and `R7'`) remain consistent with the current data file.
- Confirmed DE 2359156 A1 Example 12 does not publish clear apertures or surface semi-diameters. The stored SDs remain inferred values constrained by the patent figure, f/2.1 stop, 55 mm production filter thread, edge thickness, and cross-gap sag limits.
- The production floating close-range correction remains metadata only; the patent publishes no close-focus spacing table for Example 12.

### Phase 3 - Spectral / metadata enrichment

- No `apd` flags were added. The patent has no partial-dispersion data and the retained glass labels are historical/class matches rather than APD material identifications.
- High-index status is retained in the glass names and role prose for the dense-flint and lanthanum-class elements.

## 2026-12-24 — L4b and L7 glass labels

- L4b, printed 1.60562 / 43.92 (d-line): now BAF4, a discontinued Schott glass at 1.60562 / 43.93 (Δnd 0.00000, Δνd +0.01). The N-BAF4 row used before
  missed by +0.00006 / −0.20.
- L7, printed 1.78831 / 47.37: now LAFN21, a discontinued Schott glass at 1.78831 / 47.47 (Δnd 0.00000, Δνd +0.10). The N-LAF21 row used before missed by
  −0.00031 / +0.12.
- Paraxial colour from the d focus moves from C +0.063, F −0.053, g −0.001 mm to C +0.066, F −0.058, g −0.014 mm. For the full-aperture marginal ray, g
  moves from +0.150 to +0.128 mm.
- Figures 1 to 13 of DE 2359156 A1 are all lens sections. It has no aberration figures, so there is no plot to compare.

## 2026-12-31 — Axial aperture and section review

[DE 2 359 156 A1](https://patents.google.com/patent/DE2359156A1/en), Example 12, Fig. 7 on PDF p. 44. The [Contax/Yashica section](https://125px.com/docs/manuals/lenses/35mm/slr/zeiss_contax_yashica/Distagon2_28mm_e.pdf#page=1) corroborates the rear layout. On the 1400 px patent page the S1–S11 span is about 575 px over 60.799 mm. The two faces beside the stop reach roughly 93 px from the axis, about 9.8 mm with several tenths of a millimeter uncertainty. The inferred clear radii move only as far as the design axial beam requires, S11 from 9.1 to 9.5 mm and S12 from 8.85 to 9.06 mm. The stop and vertex gaps are unchanged. The aperture census changes from f/2.18 to f/2.10. The sampled edge transmission at 36.70° remains 24.0%.

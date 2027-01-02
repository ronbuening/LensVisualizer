# Audit Log - Carl Zeiss Contarex Planar 55mm f/1.4

Patent: DE 1,170,157 B, sole example  
Catalog version: local working tree, 2026-06-25

## 2026-06-25 - APD, high-index, and semi-diameter audit

### Phase 1 - Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| All elements | `glass`, `nd`, `vd` | Existing Schott labels and patent constants | Retained | DE 1,170,157 B gives the sole prescription with `nd`/`vd` only. The stored values match after x55 scaling, including the intentionally collapsed coincident flat cemented surfaces. LF7 and LaF10 rows remain unresolved in generated reports, so no catalog relabel was made. |

### Phase 2 - Retained-information audit

- Rechecked the patent table against the current data file after x55 scaling. The surface sequence remains faithful to the patent while collapsing zero-thickness coincident flat surfaces into practical cemented junctions.
- Confirmed the patent provides no explicit semi-diameter data. Stored SDs remain inferred from f/1.4 marginal/chief rays, 20 degree half-field, B56 filter-thread clearance, and mechanical edge clearance.
- The stop position remains inferred from patent Fig. 1 inside the large central air gap.

### Phase 3 - Spectral / metadata enrichment

- `apd: false` remains appropriate for all elements; the patent provides no line-index or partial-dispersion information.
- High-index lanthanum/dense-flint status is already represented in the LaF3, SF6, and LaF10 labels and corresponding role prose.

## 2026-08-21 — Near/close glass-candidate review

- Rechecked DE 1,170,157 B's LF7 coordinate and assigned Hikari J-LF7 as a supplier-neutral spectral proxy for L3.
- The patent coordinate and historical LF7 class remain authoritative; no Zeiss production supplier is inferred.

## 2026-11-10 — Metadata fill

- `catalog.focalLengthMm.design: 55` from DE 1,170,157 B p. 1, col. 2, lines 15–17 ("Die Zahlenwerte für dieses
  Objektiv sind für eine Brennweite f = 1,00 aus der nachstehenden Tabelle zu entnehmen"), times the file's
  documented ×55 scale (header "NOTE ON SCALING"; r1 0,8466 → 46.563).
- `catalog.fNumber.design: 1.4` from the same column, lines 25–26: "Das angegebene Objektiv hat eine Öffnung von
  f:1,4". The stop's `nominalFNumber` 1.4 matches it. No optical value changed.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-31 — Axial aperture and section review

[DE 1 170 157 B](https://patents.google.com/patent/DE1170157B/en), sole example, section on PDF p. 3. In the reduced overlay the 53.062 mm vertex span measures roughly 334 px. The junction behind the stop reaches about 90 px from the axis and the rear singles about 95–100 px. These suggest radii of 14.3 and 15–16 mm respectively, with roughly 0.5 mm uncertainty. The bevel on the stop side of L4 allows its S6 opening to stay smaller than the S7 junction.

The minimum inferred radii that clear the axial beam at one decimal place are 16.9 mm at S4 and 14.0, 15.1, 15.2, 15.6, 15.3 and 15.1 mm at S7–S12. The aperture census changes from f/1.49 to f/1.40. At 21.96° the sampled pupil transmission rises from 15.6% to 20.2%. No stop or optical prescription parameter other than the inferred apertures changed.

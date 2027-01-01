# Audit Log - PENTAX-DA* 50-135mm F2.8 ED [IF] SDM

Patent: US 7,289,274 B1, Embodiment 5 / Table 5

## 2026-05-19 - Glass relabel audit

### Phase 1 - Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L1 / S1 | `glass` | `S-LAH66 (OHARA)` | `S-LAM2 (OHARA)` | Table 5 row 1 lists nd=1.74400, vd=44.8; S-LAM2 round-trips the stored pair. |
| L4 / S6, L12 / S20 | `glass` | `S-TIH53 (OHARA)` | `S-TIH6 (OHARA)` | Table 5 rows 6 and 20 list nd=1.80518, vd=25.4; S-TIH6 matches. |
| L10 / S17, L13 / S22 | `glass` | `S-LAH64 (OHARA)` | `S-LAH66 (OHARA)` | Table 5 rows 17 and 22 list nd=1.77250, vd=49.6; S-LAH66 is the catalog match. |
| L17 / S29 | `glass` | `S-LAH59 (OHARA)` | `S-LAM66 (OHARA)` | Table 5 row 29 lists nd=1.80100, vd=35.0; S-LAM66 matches. |

### Phase 2 - Retained-information audit

- Checked the flagged row constants against Table 5; stored nd/vd values match the patent table.
- Existing all-spherical note, zoom mechanism, and focus-group description remain consistent with the patent.

### Phase 3 - Spectral / metadata enrichment

- No additional spectral line-index data was present in Table 5.
- Existing patent year, mount/format, element count, and group count were already populated.

### Phase 4 - Analysis sync

- Updated element narratives, glass palette rows, and source catalog references for the corrected labels.

## 2026-06-23 - Pentax folder patent audit

- Rechecked local patent file `patents/US7289274B1.pdf` and reviewed the first drawing sheet.
- Existing glass labels remain unchanged after the prior relabel pass; no new catalog-backed corrections were identified.
- APD status remains `false`; the patent identifies ED-role elements by high Abbe number but does not provide partial-dispersion data.
- The variable-aperture diaphragm and fixed flare stop remain consistent with the patent drawing. No patent clear-aperture or semi-diameter table was found, so existing SD estimates remain unchanged.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US7289274B1.pdf`, Numerical Example 5, PDF page 20.
- The source tabulates all three infinity states. The focal lengths match (51.5 / 85 / 131 mm).
- The zoom gaps after S9 and S16 match the print at every station.
- The gap after S21 is the printed d21 (13.18 / 3.01 / 3.58 mm) less a constant 1.00 mm.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Production section

US7289274 B1 Numerical Example 5 Fig. 17 wide infinity. Pentax sheet 21660 and Ricoh catalog agree on separated 10F/10R, tightly stacked short elements behind the latter, an isolated cell before KS and spaced rear triplet. ED arrows land at L3, L11 and L14. The section shows KS but cannot establish the separate flare stop FS or its opening.

[fovi.no, PDF p. 1](https://fovi.no/filemanager/download_file/file/729952#page=1) · [Ricoh lens catalog, PDF p. 6](https://www.ricoh-imaging.co.jp/english/support/pdf/pentax_acc.pdf#page=6)

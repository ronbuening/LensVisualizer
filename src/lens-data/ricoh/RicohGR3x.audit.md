# Audit Log - Ricoh GR IIIx 26.1mm f/2.8

Patent: US 2022/0026670 A1

## 2026-06-23 - Local patent glass/Pg,F and SD review

- Local patent source: `patents/US20220026670A1.pdf` (untracked local file), Example 3.
- Verified the Example 3 prescription table against the data file: f = 26.05 mm, F = 2.87, half-field = 28.3 deg. The existing S2 radius OCR correction (`224.908` -> `24.908`) is confirmed by focal-length consistency and the table structure.
- The patent row for L5 remains internally corrupted: the scan duplicates the L4 glass name/Pg,F even though the nd/vd values are different. The file therefore keeps the nd/vd-derived `OHARA 755523 (TaC6)` annotation and intentionally does not backfill dPgF for L5.

| Element | Patent glass / Pg,F | Data-file disposition |
|---|---|---|
| L1 | OHARA L-LAH85V / 0.5688 | Backfilled `dPgF: -0.00708`; not APD; PGM status retained. |
| L2 | OHARA S-NBH58 / 0.6002 | Backfilled `dPgF: +0.00492`; not APD. |
| L3 | OHARA S-TIM27 / 0.5922 | Backfilled `dPgF: +0.00638`; not APD. |
| L4 | OHARA S-LAH58 / 0.5667 | Backfilled `dPgF: -0.00854`; not APD. |
| L5 | Corrupted glass/Pg,F row | No dPgF added; retained six-digit 755523 / TaC6-class annotation from nd/vd. |
| L6 | OHARA S-TIL6 / 0.5602 | Backfilled `dPgF: +0.00145`; not APD. |
| L7 | OHARA L-LAH86 / 0.5943 | Labeled `903310 - OHARA L-LAH86`; backfilled `dPgF: +0.00264`; not APD; PGM status retained. |

- The patent does not publish semi-diameters. Existing SDs remain estimates. The SD progression was checked against the drawing and prescription: the larger front cemented group, smaller stop, compact rear cemented group, and larger rear aspheric L7 aperture are coherent for the 40 mm-equivalent APS-C design.
- Companion analysis was updated to document the Pg,F backfill and the intentional L5 exclusion.

## 2026-09-09 — First-added audit, lens34

Original Table3 PDFp32 and Figure3 PDFp4 at600dpi reviewed. BF16.478→16.0012818714 uses 1.40/1.51633 equivalent air for the excluded filter. Unlisted post-filter0.70mm remains explicitly reconstructed (matrix confirms within0.000029mm), not published. Near BF20.38→20.8564680966 solves assumed20cm unit focus; nominal aperture2.8→2.87. All radii, glass coordinates, isolated FLs and published asphere coefficients retained. S2radius24.908 remains an inferred malformed-row repair; S12 spherical fallback remains unresolved. Header and focus description disclose assumptions. SDs retained within drawing tolerance; surface/image-circle/no-hidden-trim checks pass. L5TaC6 identity replaced by compatible J-LASKH2. Other names are explicitly patent-listed; unsupported processing/chemistry claims removed. Correction to June log: actual Pg,F values for L2/L6 are0.6009/0.5631; existing runtime dPgF values already correct. Production baseline inspected; local infinity/near/half-slider, f/16 and motion-chart review completed (BF16.00→20.86mm, half18.43mm, travel4.86mm, stopped-down stop1.32mm). Three regression tests pass; batch gates pending.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Replaced the air-equivalent 13A gap with the physical rear stack from Table 3 (PDF p. 32, rendered page): d13 =
  14.378 mm, then the "various filters" plate 1.40 mm, nd 1.51633, νd 64.14 (no θgF printed), glass S-BSL7
  (catalog-compatible). d15 is not printed; `gapAfterMm` 0.70 mm is the earlier paraxial-focus reconstruction, kept so
  the file's image plane is unchanged. Close-focus gap 19.2331862252 mm = legacy 20.8564680966 − 1.40/1.51633 − 0.70.
- Paraxial check against the previous data: EFL identical; defocus unchanged at both focus keyframes (worst difference
  3e-15 mm). Physical track grows by 0.477 mm (t(1 − 1/n)) to 32.938 mm, consistent with the source L/f = 1.264.

- 2026-11-13 — `source.omissions` records the stand-in described by "S12 is marked aspherical but coefficients are absent: spherical placeholder." Source: existing header / audit text; no optical values change.

## 2026-12-31 — GR IIIx section and clear apertures

[US 2022/0026670 A1](https://patents.google.com/patent/US20220026670A1/en), Example 3, Fig. 3 (PDF p. 4, infinity), Table 3 (p. 32). [JP 7243304 B2](https://patents.google.com/patent/JP7243304B2/ja), Example 3, Table 3 explicitly prints S2 as 24.908 mm, resolving the U.S. spacing ambiguity without a radius change. The Japanese table also stars S12 and gives polynomials only for S1 and S13. The placeholder remains.

The native 300 dpi drawing spans about 217 px from S1 to S7 over 8.74 mm and 409 px from S1 to S13 over 16.46 mm. At 24.8 px/mm the seven outer radii read about 170, 150, 120, 115, 123, 133 and 147 px. Allow roughly 2 px (0.08 mm) for stroke and registration, plus drawing error. [Ricoh’s GR IIIx section](https://www.ricoh-imaging.co.jp/english/products/gr-3/feature/img/fea01_art1_03.png) confirms the steps and the relative heights. The two drawings differ in scale relative to the vertex span. Neither specifies clear diameters.

| Face | Previous radius (mm) | Revised radius (mm) | Basis |
|---|---:|---:|---|
| S1 | 6.0 | 6.8 | Taller front blank of first doublet |
| S2 | 5.3 | 6.0 | Shared interface at the smaller L2 rim |
| S3 | 4.3 | 4.3, flat to 6.0 | Retain the cap and extend to the L2 rim |
| S4 | 4.5 | 4.35, flat to 4.8 | Clearance and drawn height of L3 |
| S5 | 4.2 | 4.8 | Rear of L3 |
| S6, S7 | 4.5, 4.2 | 4.6, 4.6 | Equal-height rims of L4 |
| S9, S10 | 4.0, 4.0 | 4.95, 4.95 | L5 and its shared junction |
| S11 | 4.0 | 4.85 | Clearance to S12 |
| S12, S13 | 4.8, 5.2 | 5.9, 5.9 | Rear meniscus has equal-height rims |

The full drawing trial intruded 2.29 mm into the 2.01 mm gap at S3–4 and 1.25 mm into the 1.15 mm gap at S11–12. The adopted intrusions are 1.806 and 1.024 mm, within the 90% limits of 1.809 and 1.035 mm. S4’s short flat is a clearance approximation. The S4 beam reaches 4.254 mm, leaving 0.096 mm. The step behind the stop belongs at the cemented S10 junction. The preliminary S11 land was discarded. A shared interface cannot reproduce the separate blank edges at S2 and S10. The larger L6 outline remains understated.

The canonical and beam probes passed. At infinity, the full stop and entrance pupil radii remain 3.578 and 4.539 mm. At 28.247° the transmitted fraction rises from 60.3% to 78.1% and weighted loss falls from 1.784 to 1.376 EV (64 samples per side). Doubling the linear sampling gave 60.4% and 78.2%. Edge photopic diffraction MTF at the design plane at 30 lp/mm changes from 0.743/0.733 to 0.741/0.731 sagittal/tangential. Half-stop-radius loss stays at 1.096 EV and edge MTF at 0.801/0.696. These comparisons measure the aperture revision, with the same S12 fallback throughout.

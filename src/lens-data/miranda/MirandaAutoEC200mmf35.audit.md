# MirandaAutoEC200mmf35 — patent, aperture, and glass audit

## 2026-09-26 (UTC)

Source: local `patents/JPA 1976114926-000000.pdf`, Example 1, Fig. 1, PDF p. 5; prescription p. 4. Exact source pages and 600-dpi optical rims were inspected, excluding leaders, brackets, and mechanical outlines.

### Semi-diameters

All SDs retained.

At approximately 101 µm/px, manual optical rims are about 27/25/22/16/11/11 mm. The larger automated L3/L4 estimates are leader contamination. Existing 29.6/27.6/23.1/16.6 mm front apertures are within figure uncertainty; retain the 12.8/13.4 mm rear cemented rim for the traced field.

### Glass classification

Coefficient-backed catalog coverage: **6/6 → 6/6 material entries**. Source coordinates are retained except for the already disclosed Miranda 200mm L5 correction hypothesis described below. Catalog names designate supplier-neutral spectral proxies, not production suppliers or melt identities. No measured line indices or `dPgF` were invented, and no APD claim was added from branding alone.

| Element | Authored nd / vd | Catalog curve / disposition |
|---|---:|---|
| L1 | 1.51454 / 54.6 | KF3 |
| L2 | 1.51633 / 64 | S-BSL7 |
| L3 | 1.72151 / 29.2 | S-TIH18 |
| L4 | 1.57501 / 41.4 | S-TIL27 |
| L5 | 1.69680 / 55.6 | K-LaK14 |
| L6 | 1.60342 / 38 | J-F5 |

### Source and modeling limits

The source visibly prints N5=1.59680, V5=55.6. The incoming model already uses an explicitly disclosed 1.69680 correction hypothesis to reconcile EFL/BFD/Petzval. This audit retains that hypothesis, does not establish it as a source value, and qualifies the K-LaK14 proxy accordingly. The cover reads 島田 邦夫 (Kunio Shimada), not 富田 邦夫. The full-format corner chief ray clears.

Surface geometry and image-circle floors pass with no undersized or skipped entries. The runtime renderer produces zero trim across sampled zoom/focus states, and the live optical silhouettes were compared with the figures. These checks do not remove the source/model limitations above.

### Second live-diagram review — retained geometry and metadata

The local silhouette and cemented L5/L6 rims agree with Fig. 1 within its measurement uncertainty; SDs are retained. Labels now read L1–L6. The L5 inspector explicitly qualifies K-LaK14 as a proxy for the existing inferred index correction, not the printed source value; this limitation remains unresolved. Other compatible catalog labels and ordinary index colors are retained, with no unsupported APD tag. The focus control correctly reads “Not modeled” and zoom is absent. The source applicant remains consolidated under Miranda Camera Co., Ltd.

## 2026-11-03 — Image-plane consistency (kept as best-focus plane)

Source: `patents/JPA 1976114926-000000.pdf`, sole example on PDF p. 4 (printed p. 184), checked visually (no text
layer). Every R and D matches the table ×2, and the printed total length 78.94 equals the spacings plus the printed back
focus 28.98. With the disclosed N5 = 1.69680 correction hypothesis the prescription's paraxial back focus is 29.055
(EFL 100.138) at f = 100; no N5 value reproduces both the printed back focus and f = 100, so the remaining 0.075 is
table rounding.

| Field | Before | After | Justification |
| --- | --- | --- | --- |
| S11 `d` (last vertex to image) | 57.96 | 57.96 (unchanged) | Real-ray axial best focus within 10 depths of the plane (LENS_DATA_SPEC Image-Plane Consistency) |

- Paraxial offset +0.150048 mm (10.4 depths at f/3.5); real-ray axial best focus +0.115 mm (8.0 depths). The plane is
  kept and the header says so; no data value changed.
- EFL, track and the 2.5 m close-focus metadata are unchanged.

Follow-ups: the N5 correction hypothesis is recorded in the header, analysis and this log but has no `source.errata`
entry in the data file.

## 2027-01-01 — Production specifications and optical evidence

JP S51-114926 A sole Fig. 1 infinity. JAPB records six straight blades and f/22 on the 62 mm filter Auto EC 200 mm f/3.5. The measured 593 g belongs to that specimen. The images cannot establish the thickness of the narrow rear cell.

Record 6 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[japb.net](https://japb.net/gear/gear-review-index/ds_miranda-200f35-ec/)

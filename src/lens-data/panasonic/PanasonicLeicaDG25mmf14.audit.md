# Audit Log - Panasonic Leica DG Summilux 25mm f/1.4 ASPH

Patent: JP 2013-3324 A

## 2026-05-20 - Glass relabel pass

- Opened the data, analysis, and local patent PDF `patents/JP2013003324A.pdf`; local text confirms the queued rows.
- Updated surface 1 to `TAFD40 (HOYA)` for nd=2.00060, vd=25.46.
- Updated surface 16A to `S-LAH66 (OHARA)` for nd=1.77250, vd=49.62.
- Converted surface 14A to a code-only `731405` annotation because no exact public coefficient-backed match was found.

## 2026-06-24 - Systematic patent-table audit

### Patent evidence

- Re-extracted `patents/JP2013003324A.pdf` and rechecked Numerical Example 2 prescription, aspheres, focus variables, and element focal-length table.
- The patent does not publish semi-diameters or effective diameters.

### Updates

| Area | Before | After | Disposition |
|---|---|---|---|
| L8 glass | `731405 - moldable flint (M-LAF81 code match...)` | `M-LAF81 (Hoya, 731405)` | Local catalog now contains coefficient-backed M-LAF81 for the exact nd/vd/code tuple. |
| Analysis sync | S-NPH2 / S-LAL8 / S-LAH51 wording | TAFD40 / M-LAF81 / S-LAH66 wording | Synced the analysis to the already-updated data labels and new L8 relabel. |
| APD | all rows non-APD | unchanged | Patent does not indicate ED/APD glass in this design. |
| High-index status | L1 UHR and high-index Gauss-core labels | unchanged | Patent nd values support TAFD40 at L1 and the existing high-index lanthanum roles. |
| SDs | ray-trace-derived estimates | unchanged | No patent clear-aperture column; current front cap and inner-focus diameters remain consistent with the drawing and 46 mm filter constraint. |

## 2026-12-31 — Cross-section and traced aperture

JP 2013-003324 A, PDF p. 25, Fig. 6 in `patents/JP2013003324A.pdf`. The axial fit is approximately 1.900 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates.

The two facing concave surfaces have flat shoulders. The moving lens also has a short flat on its rear face.

Flat lands, listed by surface with inner and outer radii in mm — 4 (8 to 10.6 mm), 5 (8.5 to 10.6 mm), 15 (8.5 to 10 mm).

The centered, wide-open infinity trace remained at f/1.440. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.


The concave shoulder at S5 is represented by a depth cut. The figure's approximate cap-to-blank ratio is 8.5/10.6 = 0.802 ± 0.017 for one native pixel at each endpoint (about 10.2 px/mm from the axial fit). At 2.58 mm depth the cap ends at 8.500 mm. The uncut beam reaches 8.065 mm with 0.050 mm clearance required. The depth is inferred. The wide-open f-number and corner reach are unchanged to four decimal places.

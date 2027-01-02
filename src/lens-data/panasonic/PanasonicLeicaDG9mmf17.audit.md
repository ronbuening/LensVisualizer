# Audit Log — Panasonic Leica DG Summilux 9mm f/1.7 ASPH

Patent: US 2023/0367186 A1, Example 1

## 2026-05-20 — Glass relabel audit

### Phase 1 — Glass corrections

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L2 / S3A | `glass` | `L-BSL7 (OHARA)` | `534556 — moldable crown` | Patent Table 1A lists nd=1.53380, vd=55.6; no unique public match found. |
| L4 / S7 | `glass` | `S-PHM52 (OHARA)` | `J-PSKH4 (Hikari)` | Patent Table 1A lists nd=1.59349, vd=67.0; Hikari catalog data matches. |
| L5 / S8 | `glass` | `S-TIM35 (OHARA)` | `S-FTM16 (OHARA)` | Patent Table 1A lists nd=1.59270, vd=35.4; OHARA S-FTM16 matches. |
| L9 / S15A | `glass` | `L-LAL13 (OHARA)` | `586595 — barium crown` | Patent Table 1A lists nd=1.58575, vd=59.5; no unique public match found. |
| L10 / S17 | `glass` | `S-NPH2 (OHARA)` | `FDS18 (HOYA)` | Patent Table 1A lists nd=1.94595, vd=18.0; FDS18 class match selected. |

### Phase 2 — Retained-information audit

- Confirmed flagged rows against local `patents/US20230367186A1.pdf`, Table 1A. Stored nd/vd values matched the patent.
- Non-flagged prescription fields were not fully rekeyed in this queue pass.

### Phase 4 — Analysis sync

- Updated affected element narratives, glass table, chromatic-correction prose, asphere list, and source note.

## 2026-06-24 - Systematic patent-table audit

### Patent evidence

- Rendered `patents/US20230367186A1.pdf` pages containing Example 1 Tables 1A-1C because the PDF is image-only.
- Confirmed the prescription, focus variables (`d19` 1.2010 -> 1.6129 and `d23` 5.1035 -> 4.6917), and aspherical data against the current data file.
- The patent table does not publish semi-diameters or effective diameters.

### Updates

| Area | Before | After | Disposition |
|---|---|---|---|
| L9 glass | `586595` patent-code barium crown | `P-SK57Q1 (Schott, 586595)` | Current catalog has a coefficient-backed Schott row for the code. |
| L2 glass | `534556` patent-code moldable crown | unchanged | No unique coefficient-backed public match found. |
| APD | S-FPL51 rows inferred | unchanged | Patent lists nd/vd only; APD remains catalog-inferred. |
| High-index status | L7 UHR, L10 high-index focus doublet row | unchanged | Patent nd values support the existing roles. |
| SDs | ray-trace-derived estimates | unchanged | No patent clear-aperture column; existing proportions match the patent drawing envelope. |

## 2026-07-29 - Remaining catalog-mismatch audit

- Rechecked US 2023/0367186 A1 Example 1 surfaces 10 and 20; stored `R`, `d`, and the 1.75211/25.00 plus 1.62299/58.10 coordinates agree with Table 1.
- Surface 10: changed `S-TIH4` to code-first `752251` dense-flint wording because the exact FF8 coordinate does not prove the patent supplier.
- Surface 20: changed `S-PHM52Q` to exact-coordinate OHARA `S-BSM15`.
- Synchronized the analysis and removed the old phosphate-crown claim. No geometry changed.

## 2026-09-23 — Rear plate modeled as `rearPlates`

- Re-read US 2023/0367186 A1 Example 1 Table 1A (PDF p. 23): surface 25 d = 10.43000 to a cover glass (surfaces
  26–27, t = 4.20000, nd = 1.51680, νd = 64.2) followed by 1.00000 air to the image plane. The legacy folded last gap
  14.199 = 10.43 + 4.20/1.5168 + 1.00. Last surface `21` now stores the physical 10.43 mm (fixed; not a focus variable)
  and the plate is a `rearPlates` entry with `gapAfterMm: 1.0`; glass `N-BK7` (exact nd/νd class match).
- Plate check against HEAD: EFL identical at both focus keyframes; paraxial defocus changes by ≤ 1.3e-5 mm (rounding of
  the legacy folded 14.199). Physical track grows by 1.431 mm = 4.20 × (1 − 1/1.5168), matching the patent's printed
  total lens length 70.9975 mm. `closeFocusM` (0.095 m production spec) is unchanged.

## 2026-09-24 — Semi-diameters raised to the traced format corner

Table 1C (PDF p. 24) prints f = 9.3466 mm, half view angle 49.8179° and image height 10.0000 mm, 92.4% of the Four
Thirds corner (10.82 mm), so Y is a design image circle. The stored surface 1 rim (10.3 mm) clipped the real chief ray
(solved through the stop centre) from 44.1° (8.38 mm, 84% of Y); at the patent ω that chief ray needs surface 1 ≥ 11.71
mm and clears every other rim. Fig. 1A (PDF p. 2, rendered at 400 dpi; 70.9975 mm total length = 1546 px, cross-checked
by the 4.20 mm cover glass = 91 px) draws the L1 front surface running straight into its edge at ≈ 308 px ≈ 14.2 mm,
and the rear surface ending at ≈ 238 px ≈ 11.0 mm behind a flat step. Surface 1 takes the drawn 14.2 mm, the larger of
figure and floor. The 2026-06-24 entry's statement that the existing proportions match the drawing envelope was wrong
for L1: the drawn front rim is 38% larger than the stored one. Surface 2 (R 11.495; drawn ≈ 11.0 vs 10.1 stored,
inside the ~15% noise band) is unchanged, because L1 is a strong meniscus and scaling surface 2 with surface 1 would
exceed its radius.

| Surface | Before | After | Justification |
|---|---|---|---|
| 1 | 10.3 | 14.2 | Fig. 1A L1 front rim ≈ 14.2 mm; traced floor at the patent ω is 11.71 mm |

The validator accepts the value and the image-circle floor still reports nothing undersized. The chief ray now reaches
Y at 49.81° with every rim clear, and with the drawn rim the analysis edge reaches the full Four Thirds corner (52.3° →
10.82 mm, 100%; surface 1 chief ray 12.34 mm there). No aspheric surface changed, and the analysis file quotes no
surface 1 value.

## 2026-10-13 — L2 line indices from Panasonic's printed values

L2 (nd 1.53380, νd 55.6, aspherical on both faces) carried a code-only label and traced on the Abbe model. The same
pair stands on double-aspherical elements in three other Panasonic prescriptions in this catalog (Lumix G 25mm f/1.7,
Lumix G Vario 12-60mm and Lumix S 14-28mm), and US 2017/0059832 A1 prints its line indices in Table 23:
nC 1.53100, nF 1.54060, ng 1.54600, P_g,F 0.56232. L2 now carries `nC` 1.531, `nF` 1.5406, `ng` 1.546 and `dPgF`
0.01204, with a label that names the source. This rests on the inference that the pair is one material; US
2023/0367186 A1 itself prints nd and νd only. No catalog row exists for it, so the element counts as line-index data,
not as catalog Sellmeier data. No radius, thickness, index, Abbe number or semi-diameter changed.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.095 → 0.2 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 110.5 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: printed close row states no distance; 0.095 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.095 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-11-14 — Published finite-conjugate certification

Patent: US 2023/0367186 A1.

| Zoom / keyframe | Field | Before | After | Source locator |
| --- | --- | --- | --- | --- |
| 0 / 1 | `focus.conjugates` | No declaration | 129.0009 mm, `first-surface` | PDF p. 24; US 2023/0367186 A1, First Example of Numerical Values, Table 1C, Close-object column: d0 129.0009. d19=1.6129 mm, d23=4.6917 mm. |

- State 0/1: paraxial image offset -0.00026749693059 mm (-0.0726759531922 diffraction depths); alternate reference +0.623520912505 mm (+165.10792101 depths). Verdict: `consistent`; reference discriminated: true. Reference evidence: Table 1A (PDF p. 23): "object surface" has d="Variable" immediately before surface 1; paragraph 0256: "the length is expressed in millimeters (mm)" and "d indicates the surface interval".

## 2026-12-31 — Axial beam and section review

[US 2023/0367186 A1](https://patents.google.com/patent/US20230367186A1/en), Numerical Example 1, Fig. 1A, PDF p. 2, infinity. Registration at an 870 px page length gives about 4.31 px/mm. Allow 1–2 px for the ink and registration. The drawing constrains shape. The estimated clear radii come from the on-axis design ray rounded up to 0.1 mm, keeping square pairs level.

The rear doublet and asphere stand well above the former S12–S17 outlines. Their combined footprint requires a maximum increase of 22.4% at S16A. The larger trial stays inside the drawn blank there. The two front menisci also show flat shoulders behind the curved openings. The model extends S2 from 10.1 to 14.2 mm and S4A from 8.0 to 9.5 mm without opening those faces. The retained caps end slightly short of the drawn curves, so these flats approximate the shoulder positions.

Changed radii in mm — S12 5.6 → 6.5, S13 5.6 → 6.5, S14 5.8 → 6.9, S15A 6.0 → 7.1, S16A 5.8 → 7.1, S17 5.5 → 5.9, S18 5.5 → 5.9. S14 limited the model to f/2.07. The iris now limits it to f/1.77.

Canonical, rim and aperture checks passed. No rendered trim at sampled positions. Image-circle coverage was at least 99% at every tested station. At the initial position, wide open at 52.31°, the old model gave 11.0% transmitted pupil and 0.385/0.604 MTF. The revision gives 11.2% transmitted pupil and 0.385/0.595 MTF. MTF is photopic diffraction at 30 lp/mm, sagittal/tangential at the design plane.

## 2026-12-31 - Production section comparison

US 2023/0367186 A1, Numerical Example 1, Fig. 1A at infinity. [Manufacturer section](https://shop.panasonic.com/products/g-series-9mm-f1-7-asph-leica-lens).

Panasonic Leica 9 mm shows two deep menisci followed by a smaller crescent, stepped positive core and low middle single. The thick bonded pair after the opening, separated positive and thin trailing cells agree. Preserve the patent-based physical rim extensions. Retain the modeled clear apertures. The schematic does not resolve additional bevels or lands.

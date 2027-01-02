# Audit Log - Sony FE 70-200mm F4 G OSS

Patent: US 2015/0226945 A1, Numerical Example 1

## 2026-06-23 - Sony folder patent audit / APD + SD review

- Reviewed local `patents/US20150226945A1.pdf` against `SonyFE70200mmf4G.data.ts` and the companion analysis sidecar.
- Patent Table 1 confirms the stored R/d/nd/vd zoom prescription for Example 1, and Tables 2-3 confirm the variable gap and asphere rows already used by the data file.
- The patent text does not publish clear apertures or effective diameters. Existing `sd` values are retained as renderer-safe estimates, matching the file header note.
- Updated L12, L13, and L412 from untagged APD to `apd: "inferred"` because the patent nd/vd values map to ED/Super-ED fluorophosphate catalog classes; no patent dPgF or theta-gF values are assigned.
- Current generated glass reports show no active Sony catalog-mismatch row for this lens.

## 2026-09-25 - MTF census: source track / paraxial focus contradiction

Source: local `patents/US20150226945A1.pdf`, Numerical Example 1 Tables
1-3, PDF pages 20-21 (printed pages 6-7), paragraphs 0107-0108. No scaling.
Checked all 37 surface R/d/nd rows, all 21 element vd values, and every
K/A4/A6/A8/A10 coefficient on S18, S28, S29. All match; higher terms are
absent/zero. Table 3 infinity wide/mid/tele gaps d5/d12/d17/d25/d28 match
every column. The existing inferred close-focus spacings are not source
infinity values and were not used in this check.

Table 1 labels the final gap BF without a number; Table 3's total track
190.0000 mm fixes it to 190 - 147.0727 = 42.9273 mm at wide infinity.
No plate is listed after S37. Independent ABCD gives EFL 72.160241 mm
versus stated 72.0974 mm and BFL 42.115294 mm versus that 42.9273 mm
image distance. The inferred BF correctly preserves the printed total track;
it is the source constraints that do not reproduce paraxial infinity focus.
No single source-supported misprint resolves this. Preserve the published
track, indices, and radii; do not tune BF or invent a plate.

Offset before/after: -0.812006 -> -0.812006 mm. Header and analysis now
disclose the source contradiction; Section E row deleted while the numerical
census flag remains. Existing glass/spectral annotations are unchanged.
No user-visible data correction or changelog entry.

## 2026-10-07 — Zoom iris and station f-numbers against the patent

Source: local `patents/US20150226945A1.pdf`, Numerical Example 1, Table 3
(printed page 7, PDF page 21), introduced in paragraph [0108]. The Fno row
prints 4.1474 / 4.0559 / 4.1269 in the wide-angle end / middle position /
telephoto end columns; read from the page image and from the text layer.

| Field | Before | After | Source |
|---|---|---|---|
| `nominalFno` | `4.13` (scalar) | `[4.1474, 4.0559, 4.1269]` | Table 3, Fno row, wide-angle / middle / telephoto columns; printed page 7, PDF page 21 |
| `zoomApertureModel` | `"fixed-iris"` | removed (default per-station iris) | Table 3 f-numbers need three different radii; [0059] (printed pages 3-4, PDF pages 17-18) and [0112] (printed page 7, PDF page 21) only place the diaphragm and state no diameter |
| `apertureDesign` | `4.13` | `4.1474` | Table 3, Fno row, wide-angle end column |
| `fstopSeries[0]` | `4.13` | `4.1474` | Follows the wide-station `nominalFno` |

- Why one radius is dropped: by real marginal ray the Table 3 f-numbers need
  iris radii 12.6067 / 12.5997 / 12.4248 mm (spread 1.45 %; paraxially
  12.3135 / 12.2926 / 12.1372 mm, spread 1.44 %). No single radius fits
  within print rounding. Wide and middle agree to 0.06 %; telephoto needs
  the smaller opening.
- Before: one 12.6624 mm iris sized from 4.13 at the wide end traced
  f/4.13 / f/4.04 / f/4.05, against the printed 4.1474 / 4.0559 / 4.1269
  (telephoto 1.9 % fast). After: each station's iris is traced from its
  printed value and traces f/4.147 / f/4.056 / f/4.127. The stop is the
  axial limiter at all three stations; no station is rim-limited.
- Stop statements: the patent states no stop diameter, no clear apertures
  and nothing about holding or varying the F-number while zooming. A
  text-layer search for diaphragm / aperture / diameter / Fno finds, on the
  stop, only its placement in G41 between L413 and L414 ([0059], [0112],
  claim 7) and the symbol definitions in [0094]; the only f-numbers are the
  tabulated Fno rows.
- Confirmed unchanged: Example 1 identity (Table 1 r1 88.50640,
  r22 35.38520 / d 3.70000, 23 (STO) infinity / d 10.13000, r24 72.409010);
  Table 3 focal lengths 72.0974 / 122.9480 / 193.9726 against
  `zoomPositions`; infinity gaps d5 / d12 / d17 / d25 / d28 in all three
  columns; stop position at surface 23 with 3.7000 mm before and
  10.1300 mm after at every station. Computed EFLs 72.1602 / 122.9747 /
  193.9119 mm.
- No semi-diameter changed. The stop surface keeps its authored `sd` 12.25;
  the wide-open iris is sized from `nominalFno`, not from that value.
- Header gains an Aperture block with the station radii. The analysis note's
  sentence crediting the 12.25 mm stop semi-diameter with reproducing the
  patent f-numbers is replaced by the traced station radii.
- Left open: whether the smaller telephoto opening is the iris closing or an
  axial rim in the manufactured lens cannot be told from the patent, which
  prints no clear apertures.
- Left open, outside this change: the two-reader audit notes that paragraph
  [0139] (printed page 10, PDF page 24) sets the e-line (546.07 nm) as the
  aberration-diagram reference, which may account for the EFL half of the
  image-plane contradiction recorded above; the 0.81-0.91 mm back-focus gap
  is not explained by it. Not re-derived here.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 1 → 1 m, with per-station `closeFocusM` 1 / 1.25 / 1.5 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 50.0 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: derived close rows approximate Sony's range; 1 m is the old (production) value.
- `catalog.closeFocusM.marketing` 1 / 1.5 m (wide / tele) keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-11-03 — Image-plane consistency (re-solve)

Source: local `patents/US20150226945A1.pdf`, Numerical Example 1 Tables 1–3 (PDF pages 20–21); Numerical Example 2
Tables 4–6 (PDF pages 21–22, read on the page image). LENS_DATA_SPEC § Image-Plane Consistency: an inconsistency no
single value isolates, on a zoom whose back focus is one fixed value, so the focus mechanism (G42) moves per station.

| Field | Before | After | Justification |
|---|---|---|---|
| `gaps["25"]` infinity, W / M / T | 4.5426 / 2.4692 / 2.8188 | 4.363607 / 2.273991 / 2.634107 | G42 moved toward the object until each infinity row is in paraxial focus |
| `gaps["28A"]` infinity, W / M / T | 7.0924 / 9.1658 / 8.8162 | 7.271393 / 9.361009 / 9.000893 | Same move, opposite sign; d25 + d28 and the 190.0000 mm track unchanged |

- Residual: infinity −0.812 / −0.906 / −0.855 mm (40 / 47 / 43 depths) → 0 at every station. The real-ray axial best
  focus sat at −0.867 / −0.843 / −0.863 mm, so the printed plane was not a best-focus plane.
- Close rows (app-derived, G42 solved to 1.0 / 1.25 / 1.5 m) still focus there on the same plane: unchanged, and
  `closeFocusM` 1 with station values 1 / 1.25 / 1.5 m stays. G42 travel becomes 1.3676 / 2.9096 / 6.0131 mm
  (was 1.1886 / 2.7144 / 5.8284).
- EFL: 72.160 / 122.975 / 193.912 → 72.825 / 124.215 / 195.761 mm (printed 72.0974 / 122.948 / 193.9726).
- Evidence for the class: every Table 1–3 entry matches; Table 1 prints `(BF)` with no value, so BF 42.9273 mm
  follows from the 190.0000 mm total length. Example 2 transcribed from the page image gives paraxial BFL
  40.550 / 40.482 / 40.470 mm against the 41.2029 mm its 180.0000 mm total length implies (−0.65 / −0.72 / −0.73 mm),
  and EFL 72.131 / 105.020 / 193.886 against 72.0971 / 104.9932 / 193.9747: the same pattern, so the source, not the
  transcription, carries it. The e-line reference of ¶0139 leaves the offsets at about −0.84 to −0.92 mm.
- Rim clearance: d25 smallest 2.274 mm (middle, infinity, at the vertex); d28 smallest edge gap 2.367 mm (telephoto,
  close, unchanged row).

## 2026-12-24 — Back focus re-solved instead of G42

Review of the 2026-11-03 re-solve, which it replaces. Moving G42 focused every station but took the focal lengths about
1 % from Table 3. The three offsets are nearly equal, and the 42.9273 mm back focus is not printed: Table 1 leaves
`(BF)` blank and the 190.0000 mm total length implies it. One back-focus value corrects all three stations.

| Field | Before | After | Justification |
|---|---|---|---|
| S37 `d` | 42.9273 | 42.067024 | One value for all stations, minimax in depths of focus |
| `gaps["25"]` infinity, W / M / T | 4.363607 / 2.273991 / 2.634107 | 4.5426 / 2.4692 / 2.8188 | Table 3, printed values restored |
| `gaps["28A"]` infinity, W / M / T | 7.271393 / 9.361009 / 9.000893 | 7.0924 / 9.1658 / 8.8162 | Table 3, printed values restored |
| `gaps["25"]` close, W / M / T | 5.7312 / 5.1836 / 8.6472 | 5.922663 / 5.372967 / 8.843058 | App-derived; G42 solved to 1.0 / 1.25 / 1.5 m on the new plane |
| `gaps["28A"]` close, W / M / T | 5.9038 / 6.4514 / 2.9878 | 5.712337 / 6.262033 / 2.791942 | Same move, opposite sign |

- Residual at infinity: +0.048 / −0.046 / +0.006 mm (2.4 / 2.4 / 0.3 depths). G42 travel 1.3801 / 2.9038 / 6.0243 mm.
- EFL: 72.825 / 124.215 / 195.761 → 72.160 / 122.975 / 193.912 mm (printed 72.0974 / 122.948 / 193.9726).
- Physical track 190.0000 → 189.1397 mm.

Left open: whether the 190.0000 mm total length includes an element the tables omit.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20150226945A1.pdf`, Numerical Example 1, PDF page 21.
- The source tabulates all three infinity states. The focal lengths match (72.0974 / 122.948 / 193.9726 mm).
- The zoom gaps after S5, S12, S17, S25 and S28A match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 - Cross-section evidence

US 20150226945A1 Numerical Example 1 Fig. 1. The original SEL70200G section corresponds to wide infinity, G2 adjacent to G1 and large spaces on both sides of G3. Sony confirms the tall front doublet and positive L13, compact triplet, compact G41 cluster and separated L414, pinched G42 and positive stabilizer ahead of the terminal meniscus assembly. Relative rim heights agree. The schematic does not fix the exact clear edges.

[sony.com.tw](<https://www.sony.com.tw/zh/electronics/camera-lenses/sel70200g>) · [virtualfoto.it](<https://www.virtualfoto.it/it/obiettivi-mirrorless/9783-sony-fe-70-200mm-f4-g-oss-sel70200g-4905524951363.html>)

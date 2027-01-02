# Audit Log — FUJIFILM FUJINON 35mm f/4 (GFX100RF)

Patent: US 2025/0362482 A1, Example 5 (Tables 13-15)

## 2026-06-25 — Patent partial-dispersion and APD status audit

Reviewed the local untracked image-only PDF `patents/US_2025362482_A1.pdf`. Because the PDF does not extract text with `pdftotext`, page 13 was rendered and checked visually against the data file.

| Element / surface | Field | Before | After | Justification |
|---|---|---|---|---|
| L11-L23 / S1-S19 | `dPgF` | omitted | patent-derived values from −0.00934 to +0.01675 | Table 13 publishes θgF for every material row. Values were transcribed as `ΔPgF = θgF - (0.6438 - 0.001682 * νd)` so code-only or fallback dispersion paths retain the patent partial-dispersion data. |
| L23 / S18 | `apd`, `apdNote` | `apd: false` | `apd: "patent"`, ΔPgF ≈ +0.01675 note | Table 13 lists nd=1.92119, νd=23.96, θgF=0.62025. The positive deviation is materially larger than the ordinary rows, so the ultra-high-index FDS24 rear lens merits the APD badge without being labeled ED. |

Notes:

- Table 13 does not publish clear-aperture or DA/semi-diameter values. Existing inferred `sd` values were retained after comparing the surface progression with the patent drawing and the file's stated edge-thickness / conic-limit constraints.
- Table 14 values already matched the data file: f=34.8463 mm, Bf=5.3962 mm, FNo=4.12, and 2ω=83.0°.
- No radius, spacing, focus, asphere, mount, format, or glass-name edits were made.

## 2026-07-24 - Patent-figure semi-diameter audit

| Surface | Field | Before | After | Justification |
|---|---|---|---|---|
| 16 (L22 front) | `sd` | 11.60 | 12.30 | 44x33 corner ray needs >= 11.86 mm at t = 15.53 mm |
| 17 (L22 rear) | `sd` | 12.60 | 13.50 | needs >= 13.00 mm at t = 14.39 mm |

- Both surfaces are spherical; no aspheric departure bookkeeping was needed.
- FIG. 13 (Example 5, sheet 13) is the matching cross-section. The PDF has no text layer, so the sheet
  was found by rendering pages. Per-element photogrammetry on it was unusable for the front group -
  the focus-travel bracket under G1 mirrors the G1/G1f brackets above and contaminates both half
  envelopes - so the corrections come from the image-circle floor rather than the drawing.
- Note for a future pass: US 2025/0362482 FIG. 5 defines `hE2` as a surface's effective radius, so the
  tables may publish clear apertures directly. Reading them needs OCR.
- Verification: `npm run typecheck` passed; `npm run test` 2440 tests passed; cross-section re-rendered
  and compared with FIG. 13.
- Full method and per-lens results: agent_docs/records/patent-figure-sd-audit-2026-07.md.

## 2026-09-24 — Semi-diameters raised to the traced format corner

Table 14 (PDF p.34) prints 2ω = 83.0° for Example 5, and the traced chief ray reaches the 27.39 mm 44×33 corner at
41.56°, matching the printed 41.5° half-angle, so the design covers the corner. The 2026-07-24 values still clipped the
real chief ray (solved through the stop centre) at surface 17 from 35.5°, leaving the analysis field at 84% of the
corner. The corner chief ray needs surface 17 ≥ 15.65 mm; surface 16 needs 12.18 mm and already has 12.3 mm, and no
other rim clips. The chief-ray solve that previously failed at surface 16 past 37.9° now converges at the corner.
FIG. 13 (PDF p.14) is to scale (19.58 px/mm at 200 dpi; the S16–S19 vertices fall within 1 px of the prescription) and
draws surface 17 out to L22's flat edge at about 15.4 mm, with surface 16's curve ending near 12.0 mm at the front step.
The drawing sits just under the trace, so the traced value governs. Surface 16 (R −14.35) was not scaled with
surface 17: the scaled 14.7 mm lies past the sphere's edge and the validator rejects it (90° rim slope).

| Surface | Before | After | Justification |
|---|---|---|---|
| 17 | 13.5 | 16.2 | corner chief ray 15.65 mm + clearance; 5% above the FIG. 13 edge (≈15.4 mm) |

The validator accepts the new value, the traced edge now reaches 27.39 mm at 41.6° with every rim clear, and the
image-circle floor reports nothing undersized. No aspheric surface changed.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 0.2 → 0.252 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 25.9 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: close row was solved for 0.20 m from the first surface; 0.2 m is the old (production) value.
- `catalog.closeFocusM.marketing` 0.2 m keeps the maker's figure; the focus readout names it beside the close-focus label where the two differ by more than 2 %.

## 2026-12-31 — Production drawing comparison

US 2025/0362482 A1 Example 5 Fig. 13 at infinity. The Fujifilm GFX100RF development article shows the compact front pair, diaphragm space and tightly packed positive assembly. Two menisci of increasing height lead to a much broader, isolated final element against the sensor. The pronounced increase in rim height agrees with the patent. The perspective cutaway leaves focus unspecified and cannot dimension molded edges or distinguish minor lands. Retain the patent focus travel and clear radii.

[Section 1](https://www.fujifilm-x.com/en-gb/stories/development-story-vol-03-newly-developed-35mm-f4-lens/) [Section 2](https://fujifilm-x.b-cdn.net/wp-content/uploads/2025/03/3-1.jpeg?height=576&width=1024)

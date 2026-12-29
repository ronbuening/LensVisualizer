# Audit Log - Voigtlander Ultron Vintage Line 28mm F2 Aspherical

Patent: JP2022-100641A

## 2026-06-23 - Full Voigtländer local-patent sweep

- Local patent source: `patents/JP2022100641A.pdf` (untracked local file).
- Rendered and visually rechecked Example 1, Table 1. The stored prescription and aspheric coefficients match the patent table.
- Confirmed the patent high-index condition through L3/L4 at nd=1.91082. No separate high-index flag change was needed.
- Updated L8 from `S-LAH60MQ (OHARA)` to `H-ZLAF68C (CDGM, patent nd/vd match)` for nd=1.88300, vd=40.81.
- Updated L9 label to `Unmatched (630581 crown/APD candidate; patent nd=1.62999, νd=58.12)` to preserve the patent code while avoiding a weak false catalog match.
- The patent does not list dPgF or semidiameters. L7/L9 APD status remains inferred from the manufacturer's two-APD-elements claim and glass-map position; the specific element assignment is not patent-confirmed.

## 2026-06-04 - Sweep 1 local patent relabel

- Local patent source: `patents/JP2022100641A.pdf` (untracked local file).
- `pdftotext -layout` did not expose searchable table text; the local patent page image for Table 1 was rendered and visually checked.

| Element / row | Patent nd/vd | Before | After | Disposition |
|---|---|---|---|---|
| L2 / row 3 | 1.64769 / 33.84 | `E-F3 (HOYA) / SF2 (Schott)` | `E-FD2 (HOYA, patent nd/vd match) / SF2 (Schott)` | HOYA E-FD2 is the resolver-friendly match for the stored patent pair. |
| L3 / row 4 | 1.91082 / 35.25 | `S-LAH58 (OHARA) / N-LASF46A (Schott)` | `TAFD35 (HOYA, patent nd/vd match)` | HOYA TAFD35 clears the prior S-LAH58 mismatch. |
| L4 / row 6 | 1.91082 / 35.25 | `S-LAH58 (OHARA)` | `TAFD35 (HOYA, patent nd/vd match)` | Same glass as L3. |
| L5 / row 7 | 1.76182 / 26.61 | `E-FD15 (HOYA) / N-SF14 (Schott)` | `S-TIH14 (OHARA, patent nd/vd match)` | OHARA S-TIH14 clears the prior E-FD15 mismatch. |

## 2026-05-20 - Patent unavailable disposition

- The requested local patent review could not be completed because the untracked `patents/` folder does not contain a JP2022-100641A PDF.
- No glass labels were changed. Candidate rows remain queued until the patent file is available locally.

## 2026-05-31 - First-10 mismatch queue recheck

- Rechecked the local untracked `patents/` folder for JP2022-100641A / `100641`; no matching local PDF is present.
- No glass or SD changes made. Patent figure/table review remains blocked until the source PDF or a verified local family equivalent is added.

## 2026-08-18 — Element 9 J-PSKH8 coefficient assignment

- Located and visually checked `patents/JP2022100641A.pdf`, PDF page 7. Element 9 remains patent code `630581`, `nd = 1.63058`, `νd = 58.1`.
- Hikari J-PSKH8 is within the runtime catalog-equivalent window (`Δnd = -0.001530`, `Δνd = +1.05`).
- Relabeled element 9 as a J-PSKH8 optical equivalent while leaving the production supplier unspecified. No prescription or asphere geometry changed.

## 2026-09-09 — Source and live-view audit

JP2022100641A Example 1: table p.7, equation/definitions p.8 and Figure1 p.16 at600dpi. Retrieved JP7546909B2 grant to check malformed ASP18 A6; its table p.6 repeats −336E−07. Existing −3.36e−7 remains an inferred decimal repair, not a verified correction. Other source radii, thicknesses, glass coordinates, conics/polynomials and source-listed element FL retained.

- Subtitle author corrected to match verified Yoshihisa Yomogida/Yuki Shibata metadata. Removed unsupported APD headline and L7/L9 badges; qualified catalog counterparts and production/process claims. Added explicit source aperture2/full-frame format. Approximate SDs retained after original-figure review; no hidden trimming at0/.5/1, surface/image-circle checks pass.
- Source near distance430+60.2274+1.93=492.1574mm is now explicit. Printed table instead gives EFL28.579770mm, near beta−.06511085 and object-image509.816690mm; grant repeats the conflict. No gap/radius adjusted to force agreement. Source L9 FL−100 retained while noting derived−98.901619mm.
- Figure101 filter/cover omitted. Source lacks its thickness/index, so no independently documented air-equivalent conversion is possible; retained published ZD18 distance and recorded the limitation.
- Three source regressions pass. Production baseline and local infinity/near/midpoint/f22 inspected: near49cm/BF20.33, midpoint98cm/BF19.36, EFL28.58 unchanged, f22 stop1.36mm. All lenses/stop translate1.93mm together.

Follow-up: ASP18 A6, table/summary finite-conjugate mismatch and unspecified plate path. These remain qualified limitations, not fully verified patent reconstruction. Batch31–40 gates/commit pending.

## 2026-09-25 — MTF image-plane census

Visually checked `patents/JP2022100641A.pdf`, Example 1 Table 1, PDF p. 7, and sag/distance definitions ¶0032–0036 on pp. 7–8. All 17 optical radii, gaps, ten nd/νd pairs and both aspheric coefficient sets match except the already disclosed ASP18 A6 decimal repair: source literally prints −336E−07; stored −3.36e−7 remains inferred. Higher-order A6 does not affect paraxial focus, so it cannot explain this census residual. No additional coefficient change is justified. Scale s=1.

ZD18=18.40 at infinity and 20.33 at ZD0=430; ¶0035 defines it from the last lens to IMG. No plate thickness/index/gap is given for the schematic filter 101, so do not invent rearPlates. Independent EFL 28.579770488 versus 28.5000 and BFL 18.469146876 versus 18.40; surface track to image 60.24 versus printed LT60.2274. These are multiple source numerical inconsistencies with no single supported correction.

Best-focus inquiry: the source describes infinity aberration plots but no deliberate best-focus convention for ZD18. Reference-index axial geometric MTF (32 grid, 812 rays, 10/20/40 lp/mm) prefers +0.058777 mm, score 0.513701→0.981134. It does not validate the authored plane as axial best focus; designer full-field intent remains unknown, and the unresolved A6 makes finite-ray conclusions conditional.

**Cause/action:** source summary/prescription inconsistency; keep published distances and explicitly qualified A6 reconstruction. Offset **+0.069147 → +0.069147 mm**; Section E row deleted. No numerical change/changelog; the existing separate asphere limitation is not declared resolved.

Validation: focused runtime/paraxial check; full corpus gates at the ten-lens checkpoint.

## 2026-11-03 — Image-plane consistency (re-solve)

JP 2022-100641 A Example 1 Table 1 (PDF p. 7) matches the file, apart from the documented ASP18 A6 decimal repair,
which does not touch paraxial focus. ¶0035 (p. 8) defines ZD18 as last lens to image. The printed ZD18 = 18.40 mm is
0.069147 mm short of the computed 18.469147 mm BFL (14.7 depths at f/2). The real-ray axial best focus lay +0.059 mm
beyond the plane, so it was not a best-focus plane, and the undocumented filter 101 would only push focus further back.
Together with EFL 28.579770 against 28.50 and track 60.24 against LT 60.2274, this is source rounding or inconsistency
with no isolated misprint. It is re-solved under LENS_DATA_SPEC Image-Plane Consistency. Unit focus has one moving gap,
so ZD18 is solved at infinity and then at the printed ZD0 = 430 mm from the first surface.

| Field | Before | After | Justification |
| --- | --- | --- | --- |
| ZD18 (BF), infinity | 18.40 | 18.469147 | Computed BFL |
| ZD18 (BF), near | 20.33 | 20.407945 | Paraxial focus at ZD0 = 430 mm |
| `focus.closeFocusM` | 0.4921574 | 0.4922 | Near object to image 492.248 mm |

- Residual: infinity +0.069147 → 0 mm. Near row: before, it focused 447.65 mm from the first surface (0.5098 m object to
  image); now it focuses at 430.00 mm.
- Extension 1.93 → 1.938798 mm. EFL unchanged (28.579770 mm). Track 60.24 → 60.309147 mm at infinity, 62.17 →
  62.247945 mm near. Near magnification −0.067838 against the printed 0.0676 (−0.065111 before).
- `closeFocusM` 0.4921574 → 0.4922 m. That value came from 430 + LT 60.2274 + 1.93; the re-solved row now agrees with it
  to 0.1 mm. No maker figure is recorded in the files, so `catalog.closeFocusM.marketing` was not added.
- ZD18 has no following lens surface, so no rim clearance applies. Aperture, image-circle, field-coverage and
  surface-probe audits are unchanged.

Follow-ups: the ASP18 A6 reconstruction and the EFL (28.50 mm) summary mismatch stay open.

## 2026-11-14 — Published finite-conjugate certification

Patent: JP 2022-100641 A, Example 1.

| State (zoom/keyframe) | Field | Before | After | Source |
|---|---|---|---|---|
| 0/1 | `focus.conjugates` | Absent | `430` mm, `first-surface` | PDF p. 7, Table 1, フォーカス可変間隔, 撮影倍率 0.0676 column: `ZD 0 = 430.00` mm; ZD18=20.33 mm. |

Reference basis: Table 1: OBJ | Infinity | ZD 0, immediately before surface 1; ¶0032 defines D(i) in mm. The object row precedes surface 1, so the printed object-side gap is first-surface-referenced.

State 0/1: paraxial image-minus-authored-plane residual +0.077945415123 mm (+15.057732241 diffraction depths); alternate image-plane reference +78.610457508 depths. Verdict: `consistent`; reference discriminated.

Only the conjugate declaration is added; the published flags and all prescription geometry are retained.

## 2026-12-24 — L9 index misprint corrected; printed ZD18 rows restored

Source: JP 2022-100641 A, Table 1 (PDF p. 7) and Fig. 3 (PDF p. 16), read on the page images. This replaces the
2026-11-03 re-solve, which had treated the misfit as rounding.

| Quantity | Printed | nd 1.62999 (printed) | nd 1.62299 |
| --- | --- | --- | --- |
| L9 focal length | −100.00 | −98.902 | −100.002 |
| f | 28.50 | 28.580 | 28.500 |
| Paraxial back focus, infinity (ZD18) | 18.40 | 18.469 | 18.394 |
| Rear group f2 | 69.2904 | — | 69.253 |
| 587.6 nm axial focus against the plane, axis / 0.5 / full aperture | 0 / −0.02 / −0.04 (Fig. 3) | +0.069 / +0.054 / +0.030 | −0.006 / −0.027 / −0.076 |

Evidence kinds: `source-summary` (element focal length, f, back focus) and `aberration-figure` (Fig. 3). The other nine
element focal lengths match the FL column to rounding. 1.62299 / 58.12 is HOYA BACD15 exactly, which supports the
reading but is not counted. The grant JP7546909B2 repeats 1.62999.

| Field | Before | After | Justification |
| --- | --- | --- | --- |
| L9 `nd` | 1.62999 | 1.62299 | Corrected misprint, `source.errata` |
| L9 `glass` | J-PSKH8 equivalent | BACD15 (HOYA) | Exact nd/νd match |
| ZD18, infinity / near | 18.469147 / 20.407945 | 18.40 / 20.33 | Printed values restored |

- Residual: infinity −0.006 mm (1.3 depths), near row −0.009 mm at ZD0 = 430 mm. `closeFocusM` 0.4922 → 0.4903 m, where the
  printed row is paraxially in focus.
- The ASP18 A6 reconstruction stays open.

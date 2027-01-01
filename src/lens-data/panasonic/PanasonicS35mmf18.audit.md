# Audit Log — PANASONIC LUMIX S 35mm F1.8

Patent: CN 216772097 U, Example 1

## 2026-05-20 — Six-digit missing-Sellmeier code review

### Patent evidence

- Reviewed the actual local file `patents/CN216772097U.pdf`.
- The PDF text extraction did not expose the optical-parameter table rows, so the source table could not be independently re-read from the local PDF in this pass.
- Existing data rows under review were retained unless a coefficient-backed catalog match was found from public sources.

### Glass corrections

| Element(s) | Before | After | Disposition |
|---|---|---|---|
| L11 | `Unmatched... 946/180...` | `FDS18 (HOYA, 946180)` | Existing coefficient-backed catalog entry. |
| L18, L21, L31 | `PGM moldable crown, code 516/565...` | `516565 — PGM moldable crown...` | No exact public coefficient-backed match found; kept unresolved with unbroken code. |

### Catalog-search disposition

- HOYA FDS18 provides a coefficient-backed public match for nd = 1.94595, νd ≈ 18.0 / code `946180`.
- Public catalog search found no exact coefficient-backed match for `516565`, so the three aspherical PGM elements remain unresolved.
- Updated the analysis glass narrative and summary table.

## 2026-05-20 — Glass relabel follow-up

### Patent evidence

- Re-opened the data file, existing audit log, and local patent file `patents/CN216772097U.pdf`.
- The local PDF OCR still does not expose the optical-parameter rows cleanly, so the prior patent-table confirmation was retained as the source of record for the prescription values.

### Glass corrections

| Element(s) | Before | After | Disposition |
|---|---|---|---|
| L12 | `H-ZF13 (CDGM) — dense flint` | `S-TIM28 (OHARA)` | Stored nd/vd matches the OHARA catalog row closely enough for a coefficient-backed Sellmeier relabel. |
| L14 | `H-LAK53A (CDGM) — S-LAL8 class` | `S-LAL18 (OHARA)` | Public catalog candidate matches the stored high-index crown row. |
| L32 | `S-LAH55 (OHARA)` | `NBFD15 (HOYA)` | Stored nd/vd matches HOYA NBFD15 rather than OHARA S-LAH55. |

### Remaining disposition

- The `516565` PGM rows remain code-backed unresolved glasses because no exact public coefficient-backed match was found.

## 2026-06-24 - Systematic patent-table audit

### Patent evidence

- Re-rendered `patents/CN216772097U.pdf` pages containing the Example 1 optical table because text extraction does not expose those rows reliably.
- Verified the powered surface table, dummy planes, cover glass, and variable focus spacings against the data file:
  - `d1`: 1.8000 / 2.5230 / 8.7213 mm.
  - `d2`: 7.8560 / 7.1330 / 0.9347 mm.
  - The utility-model table does not publish semi-diameters or effective diameters.

### Updates

| Area | Before | After | Disposition |
|---|---|---|---|
| L12, L14 APD | `apd: false` | `apd: "inferred"` | S-FPL51/FCD1 ED fluorophosphate class; patent lists nd/vd only. |
| L16 glass/APD | ED phosphate code label, `apd: false` | `FCD515 (Hoya)`, `apd: "inferred"` | Code 593686 matches FCD515; APD is catalog-inferred, not patent-published. |
| Analysis labels | Older H-ZF13 / H-LAK53A / S-LAH55 wording | S-TIM28 / S-LAL18 / NBFD15 wording | Synced analysis to the already-updated data labels. |

### Retained decisions

- L18, L21, and L31 remain `516565` PGM moldable crown annotations; no exact public coefficient-backed match was found.
- Existing estimated SDs remain in place because the patent lacks clear-aperture data. The current proportions remain rational for the drawing: large front collector, smaller post-stop focus group, and modest rear-field group.

## 2026-08-18 — Hoya C2 coefficient backfill

- Re-rendered local `patents/CN216772097U.pdf`, PDF page 9. Example 1 visibly repeats `nd = 1.51602`, `νd = 56.5` at surfaces 18, 20, and 24.
- Added Hoya C2 from the vendor's first-party 2026-07-07 obsolete-inclusive AGF; its polynomial evaluates to `nd = 1.516020`, `νd = 56.771`.
- Relabeled L18, L21, and L31 to C2 as a catalog equivalent while retaining patent code `516565` and an explicit supplier caveat. No prescription geometry or APD status changed.

## 2026-09-23 — Cover glass modeled as `rearPlates`

- Re-rendered local `patents/CN216772097U.pdf` PDF page 9 (Example 1 table, ¶0106): surface 27 d = 12.42; surfaces 28–29
  are the cover glass CG (named in ¶0095), 2.10 mm, nd 1.51680, νd 64.2; 29 → IMG is 1.00 mm. The gap is fixed during
  focus (d1/d2 are the only variable spacings).
- Surface 20 (patent S27) now stores the patent's 12.42 mm in place of the folded 14.8045 mm, with `rearPlates` CG
  (N-BK7, exact 1.51680 / 64.2 match) and gapAfter 1.00 mm. Paraxial check against the previous data: EFL identical;
  defocus changes by at most 0.000006 mm (rounding in the old fold) at infinity and at 0.24 m.
- Physical track grows by 0.7155 mm (2.10 × (1 − 1/1.51680)) to 101.0 mm, now matching the analysis's quoted S1-to-image
  total.

## 2026-11-14 — Published finite-conjugate certification

Patent: CN 216772097 U.

| Zoom / keyframe | Field | Before | After | Source locator |
| --- | --- | --- | --- | --- |
| 0 / 1 | `focus.conjugates` | No declaration | 240 mm, `image-plane` | PDF p. 9; CN 216772097 U, Example 1, paragraphs 0117–0118, MOD column and minimum shooting-distance row: 最短拍摄距离 0.24m. d1=8.7213 mm, d2=0.9347 mm (authored gap 16A=4.20+d2=5.1347 mm). |

- State 0/1: paraxial image offset -0.0537804213474 mm (-12.5212344872 diffraction depths); alternate reference -2.8479674958 mm (-738.408076086 depths). Verdict: `consistent`; reference discriminated: true. The patent gives the distance without a reference definition. The conjugate audit identifies the image-plane reference (`referenceBasis=audit-resolved`).

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-22 — S5 and S13 plus S22 and S23, defer

CN 216772097 U, Example 1. Separate the S5 and S13 air planes. Testing S5 at 9.45 mm raises half-field/90%
lower 30 lp/mm from .657/.450 to .728/.484. S13 at 13.95 mm leaves both unchanged. For the rear pair, test the
4.2 mm offset and bracket the unresolved split behind 16A. The rear screen is conditional on unchanged
downstream spacing. Require a distinct mechanical edge and a radius at each plane.

The 9.45 mm trial at infinity changes the 20.712 mm pupil fraction at the modeled 33.907° limit from 0.112 to 0.108 and relative
illumination from 0.104 to 0.100. These are wide-open sensitivities. The positions come from the existing
transcription or section readings. No fresh scan measurement was available.

## 2026-12-22 — S5 and S13 plus S22 and S23 source check

[CN 216772097 U](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=CN000216772097U), Fig. 1
and ¶0104–0117 (PDF 8–9, 17). Only the working iris is unambiguous. S5 follows the 7.98 mm space. S13 lies
4.05 mm behind the iris. S22–23 divide the moving rear space, with D23 zero. The d2 variable is 7.8560 /
7.1330 / 0.9347 mm. No independent aperture sizes accompany the four plane rows. Flat reference rows do not
establish four physical edges. Retain the complete cover glass and rear separations.

## 2026-12-23 — Plane rows against all figures, no change

[CN 216772097 U](https://patents.google.com/patent/CN216772097U/en), Figs. 1–8 (PDF 17–24), was read in full. The aberration sheets plot spherical aberration,
astigmatism and distortion only. The sections draw the working stop S and no other opening. The plane rows have no edge in this source.
They stay omitted.

## 2026-12-31 - Production section comparison

CN 216772097 U, Example 1, Fig. 1 at infinity. [Manufacturer section](https://panasonic.jp/dc/products/S-S35.html).

Panasonic S-S35 shows a thin entrance shell followed by opposed inner concavities. The cemented middle block and stepped pair ahead of the narrow focusing lens agree. The separated positive and larger final negative flare out as drawn. The schematic does not dimension the thin bonds. Retain the modeled clear apertures. The schematic does not resolve additional bevels or lands.

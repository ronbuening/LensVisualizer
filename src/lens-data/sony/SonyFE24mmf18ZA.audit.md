# Audit Log - Sony Sonnar T* E 24mm F1.8 ZA

Patent: US 2013/0033768 A1, Example 2

## 2026-05-20 - Glass relabel pass

- Opened the data, analysis, and local patent PDF `patents/US20130033768A1.pdf`; the local text confirms the Example 2 glass rows.
- Updated G2 from `S-BAL2 (OHARA)` to `N-SK5 (Schott)` for nd=1.58900, vd=61.25.
- Updated G5 and G8 from the PCD4 / S-PHM53 mixed label to `S-PHM52 (OHARA)` for nd=1.61800, vd=63.40.
- Updated G7 from the TAC4 / N-SK2 mixed label to `N-LAK14 (Schott)` for nd=1.69700, vd=55.46.
- Left G6 as unmatched; no public coefficient-backed match was found for the 801/454 PGM-like glass.

## 2026-06-23 - Sony folder patent audit / APD + SD review

- Rechecked local `patents/US20130033768A1.pdf` and the current analysis sidecar against the data file.
- Existing R/d/nd/vd, high-index/code-backed labels, APD metadata, and estimated SD profile remain consistent with the patent-backed prescription and prior relabel pass.
- No APD, high-index, glass-label, spacing, or SD edits were needed in this pass.
- Current generated glass reports show no active Sony catalog-mismatch row for this lens.

## 2026-08-07 - Near-complete glass opportunity

- Visually rechecked Example 2, Table 4 in local `patents/US20130033768A1.pdf`; G6 is `nd=1.801`, `νd=45.45`, code 801454 after patent rounding.
- Relabeled G6 to coefficient-backed HOYA M-TAF31 (`nd=1.80139`, `νd=45.45`, code 801455), a close rounded catalog equivalent consistent with the double-aspherical PGM position.
- The label leaves Sony's production supplier unspecified. No geometry or authored patent constants changed.

## 2026-11-14 — Finite conjugates from printed magnifications

| Zoom / keyframe | Printed magnification → `sourceMagnification` | Source locator | Solved object distance | Check |
| --- | --- | --- | --- | --- |
| 0 / 1 | “β = -0.25” → `"0.25"` | US 2013/0033768 A1, Numerical Example 2 (PDF p. 17) | 78.78 mm, first-surface | in focus 0.24978; at the declared distance 0.24979; +0.07 quarter waves |

The patent prints a magnification and no object distance for this state. Each distance is solved from the prescription under `LENS_DATA_SPEC.md` § Finite conjugates: the distance that focuses the state on its image plane when the magnification there rounds to the print, otherwise the distance at the nearest magnification that does. Two independent readings of the patent agree on the printed value and on the gaps of the matching state.

All radii, thicknesses, glasses, gaps, image-plane distances, existing conjugates and focus keyframes are retained.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-31 — Production drawing comparison

US 2013/0033768 A1 Numerical Example 2 Fig. 4 at infinity. Sony’s fall 2012 catalog p. 60 shows the broad cut on the first shell, two descending menisci, long air gap and the deep recess facing that gap in the cemented unit. The marked aspheric positive, thinner negative and separate tall ED exit agree. The diagram cannot establish the sizes of the flats or the changes in D12 and D14 at close focus.

[Sony Alpha catalog, fall 2012, PDF p. 31](https://static.digitecgalaxus.ch/Files/9/6/2/4/7/6/Alpha_Lens_Brochure_Fall_2012.pdf#page=31)

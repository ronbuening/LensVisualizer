# Audit Log - Olympus M.Zuiko Digital 14-42mm f/3.5-5.6 II

Patent: US 8,994,842 B2, Common Example A / Example 1

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US8994842.pdf`. Common Example A is illustrated by FIGS. 1A-1C; Example 1 shares that cross-section and adds the first focusing-mode data.
- The patent publishes aperture-diameter values in semidiameter form for close focus. The Common Example A values are 5.36785, 5.56235, and 5.97654 mm across wide/standard/tele; Example 1 lists 5.11456, 5.27903, and 6.35081 mm for its corresponding close-focus table.
- The stored state-independent stop SD of 6.0 mm sits within those patent aperture anchors and is close to the common tele value. FIGS. 1A-1C show a larger G1, compact G2/G3 around the stop, and a larger rear G4; stored element SDs follow that shape.
- No SD values changed. Current values remain constrained by the patent AD table, figure silhouette, and ray-clearance checks.

## 2026-11-14 — Published finite conjugates

Patent: US 8,994,842 B2, Example 1.

| State (zoom/keyframe) | Field | Before | After | Paraxial offset (mm) | Offset (depths of focus) | Other reference (depths) | Verdict |
|---|---|---|---|---|---|---|---|
| 0/1 | `focus.conjugates` | absent | 243.2 mm, `image-plane` | 0.065953103 | 4.536665 | -23.284507 | ambiguous-reference |
| 1/1 | `focus.conjugates` | absent | 243.2 mm, `image-plane` | 0.037873864 | 1.566570 | -46.370537 | consistent |
| 2/1 | `focus.conjugates` | absent | 243.2 mm, `image-plane` | -0.285968781 | -7.580386 | -107.295911 | consistent |

Source: US 8,994,842 B2, Example 1, PDF p. 32 (printed col. 20): Object-to-Image Distance (OID) at Close Focus, OID = 243.2 mm at wide/standard/tele; Amount of Movement of Lens Units During Focusing, 2nd Mode.

Distance-reference basis: `patent-defined`. The patent states: “Object-to-Image Distance (OID) at Close Focus (Common Among Examples 1 to 3)”

- State 0/1: D6 / G1=28.54, D12 / G3 front=2.77, BF=17.15, D14 / G3 rear=7.77 mm. d6 = infinity + G1 movement; d12 = infinity + G3 movement; d14 = infinity - G3 movement; BF unchanged, using printed 2nd Mode movements.
- State 1/1: D6 / G1=12.41, D12 / G3 front=8.08, BF=17.13, D14 / G3 rear=13.15 mm. d6 = infinity + G1 movement; d12 = infinity + G3 movement; d14 = infinity - G3 movement; BF unchanged, using printed 2nd Mode movements.
- State 2/1: D6 / G1=4.06, D12 / G3 front=15.37, BF=17.06, D14 / G3 rear=21.47 mm. d6 = infinity + G1 movement; d12 = infinity + G3 movement; d14 = infinity - G3 movement; BF unchanged, using printed 2nd Mode movements.

The wide state is numerically ambiguous between references. It is retained because the source table explicitly names “Object-to-Image Distance (OID)”; the table, rather than numerical discrimination, establishes the reference.

Residuals retain the authored prescription and image plane. Every declared state already has its published-focus flag.

## 2026-12-31 - Design aperture at infinity

[US 8,994,842 B2](https://patents.google.com/patent/US8994842B2/en), Example 1, Example 1, infinity (PDF p. 32).

Changed the infinity apertures from f/3.5, f/4.5, f/5.6 to f/3.7, f/4.6, f/5.8. The listed diaphragm radii apply at the 243.2 mm conjugate. The model holds the derived infinity radius fixed through focus at each zoom setting. Axial trace at full aperture in station order gives f/3.700 (STO), f/4.600 (STO), f/5.800 (STO).

## 2026-12-31 — Production drawing comparison

US 8994842 B2 Common Example A Figs. 1A–C, 2A–C, Example 1. The Olympus catalog p. 21 shows the II R. Three descending front menisci, isolated positive, shorter cemented pair, narrow negative and raised last rim agree, including highlights on L2, L4 and L7. D6 is intermediate-like. II R instructions p. 6 specify 0.25 m at 14–19 mm and 0.30 m at 20–42. Retain 243.2 mm across the zoom only as the second patent mode. The earlier II’s single-element MSC account cannot certify the II R cam.

[Olympus lens guide, PDF p. 11](https://storage.googleapis.com/m.storage.refocus.store/manuals/olympus/olympus-12mm-f2-ed-msc-mzuiko-lens.pdf#page=11) · [download.omsystem.com, PDF p. 4](https://download.omsystem.com/pages/inst/mzd1442f3556IIr/manual_mzd1442f3556IIr.pdf#page=4) · [olympus.co.jp](https://www.olympus.co.jp/jp/news/2010b/nr101116zuikoj.html)

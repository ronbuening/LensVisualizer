# Audit Log - Nikon AF Zoom-Nikkor 28-80mm f/3.5-5.6

Patent: JP H11-030748 A, Example 1

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/JPA 1999030748-000000.pdf`. Example 1 is illustrated by FIG. 1 on the publication cover page, with FIGS. 2-4 as its aberration sheets.
- The patent publishes the Example 1 prescription and zoom data, but no full per-surface clear-aperture table.
- FIG. 1 shows the front group as the largest section, with a compact G2 and rear G3/G4 region. Stored SDs follow that silhouette: 28.5-14.6 mm through G1, about 7.0-10.8 mm around the stop and middle group, and 8.6-10.5 mm at the final group.
- No SD values changed. Current values remain inferred from the patent drawing and ray-clearance constraints.

## 2026-07-29 - Glass coverage follow-up

- Relabeled L4 from a code-only `861230` dense-flint description to coefficient-backed Hikari J-SFH2.
- Current J-SFH2 retains the patent row's `nd=1.86074`; its `861231` code and `vd=23.08` differ from the patent's
  `861230` / `vd=23.01` only in the final rounded digit.
- Synchronized the analysis. No prescription or SD values changed.

## 2026-07-30 - `797454` catalog-equivalent review

- Rechecked both patent rows at `nd = 1.79668`, `vd = 45.37`.
- Hikari J-LASF017 (`1.79500 / 45.31`, code `795453`) is inside the runtime safety window and is the closest
  coefficient-backed catalog row in the reviewed public data (`delta nd = -0.00168`, `delta vd = -0.06`).
- Relabeled both elements as J-LASF017 catalog equivalents while leaving the production supplier unidentified.
  Synchronized the analysis; no prescription, zoom, focus, aperture, or semi-diameter values changed.

## 2026-07-30 SUMITA KF3 coefficient recovery

- Added SUMITA's discontinued-inclusive KF3 vendor polynomial at catalog code `515546`.
- Relabeled L1 to the KF3 optical equivalent; its `1.51454 / 54.55` coordinate agrees within patent rounding.
- The production supplier remains unspecified, and no prescription or zoom data changed.

## 2026-10-30 — Fresh F-mount source, rim, and glass reinspection

- Directly inspected original `patents/JPA 1999030748-000000.pdf` (verified JP H11-030748 A): complete Example 1 Figure 1 on PDF p.11 at 600 dpi, plus the cover miniature; Table 1 on pp.5–6 and explicit d-line 587.6 nm definitions in ¶0028 p.5. Every convex/concave face was checked. The full drawing sheet is a stronger source than the older cover-only review. Its first/last glass-vertex span gives roughly 10.8 working px/mm (200 dpi native ≈3.6 px/mm). L2 has a clear rear vertical land: increased its continuous S3 front cap 20.0→23.4 mm to the source outer height, kept S4 clear cap 16.0 mm, and extended that face to 23.4 mm. Other air curves do not show an independently resolved additional end land.
- The fresh aperture audit found the existing S14 cap limiting the tele station f/5.81→f/6.03. Following the stated-beam floor rule, raised only that inferred continuous curved cap 7.0→7.3 mm (+4.3%), inside the larger source silhouette. No source R/d or aperture calibration is changed; no extra flat land or speculative concave cut is used there.
- Freshly checked all 8 physical nd/vd pairs against Table 1. All remain source-exact; the source has no θgF or C/F/g table. Current coefficient curves cover 8/8. J-LASF017 at L2/L3 remains a qualified nonidentical proxy (catalog 1.79500/45.31 versus source 1.79668/45.37), as does J-SFH2 at L4 (source ν 23.01 versus catalog 23.08 is not an ordinary rounding of the printed source value). KF3 remains a compatible current proxy with historical supplier unasserted. No APD identity or new spectral override is inferred. Public glass/land/aperture descriptions are synchronized. The source's unnumbered auxiliary rear stop remains explicitly unmodeled because no numeric position/diameter is supplied.
- Actual verification: focused surface and image-circle audits pass all three candidates, zero undersized/skipped. Aperture audit clears all seven source stations after the S14 beam-floor correction; format-field checks reach at least 99% at all seven with zero unsolved. Native SVGs were inspected at nine focus/zoom controls per lens (27 views), zero renderer trims; the 35–70 source remains infinity-only despite repeated focus controls. Current resolver/catalog consistency passes; no engine, catalog, tolerance, or per-lens test changes.

## 2026-12-22 — Behind G2, defer

JP H11-030748 A, Example 1. The fixed-diameter auxiliary stop moves behind G2. A midpoint test cannot define
its track. Recover the attachment offset and diameter over zoom.

Wide-open exact traces at 50% of gap after S16 give peak sampled axial / all-field radii of 3.76 / 15.53 mm.
Illustrative circular limits of 13.99 / 14.67 mm reject at most 44.0% / 20.8% of otherwise passing off-axis
cells on a 24 × 24 pupil grid. The trial radii are sensitivity probes only.

## 2026-12-22 — Behind G2 source check

[JP H11-030748 A](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=JP0000H1130748A), Fig. 1
and Table 1 (printed pp. 5–6, 11). Only S can be resolved unequivocally in the drawing. The reported
fixed-diameter auxiliary stop follows G2. The table ends at S16 with no separate rear leg. The figure shows
W/M/T and iris S. No auxiliary diameter or rear offset can be read. The Bf row cannot substitute for a moving
stop track. Leave the existing spacing unchanged.

## 2026-12-23 — Auxiliary stop located in the Bf row, adopted

Add the auxiliary stop as flat row `"17"` with `sd: 7.15`, 0 / 7.586 / 18.657 mm behind S16.

[JP H11-030748 A](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=JP0000H1130748A), ¶0025 (printed
p. 5), describes in every embodiment a stop on the image side of G2 that moves along the axis with zoom, has a fixed
opening, is not drawn (不図示) and blocks the light that causes upper coma. The text gives no number for it. Two other
parts of the source do.

**Position.** The printed Bf row does not focus either example, and the gap to the solved back focus follows one
pattern:

| | W | M | T |
|---|---:|---:|---:|
| Example 1, solved back focus | 45.757 | 65.250 | 90.997 |
| Example 1, printed Bf | 46.553 | 57.664 | 72.340 |
| **Example 1, solved − printed** | **−0.796** | **7.586** | **18.657** |
| Example 2, solved − printed | −0.103 | 8.944 | 20.890 |

Fig. 1 draws the solved distances, 46.3 / 65.8 / 91.9 mm at 2.72 px/mm. The printed row therefore measures from
something that trails G2 as the lens zooms in. Nikon's US 2006/0007559 A1 ends its Table 4 the same way, with the
distance from flare stopper F to the image. Reading the row as the stop-to-image distance is an inference. The coma
curves test it.

**Radius and check.** The lower ends in Figs. 2–4 (printed pp. 11–12) are 0.286 / 0.528 / 0.705 at W for Y = 21.6, 15.1 and
10.8 mm, 0.456 / 0.654 at M and 0.379 / 0.597 at T for 15.1 and 10.8 mm. The other two 21.6 mm ends merge with the axis
line. The patent does not define the axis, so both readings were traced without rims.

| Reading of the axis | Common plane behind S16, W / M / T | Seven rays at the Bf-row positions | RMS miss with one stop |
|---|---:|---:|---:|
| Bf row | −0.80 / 7.59 / 18.66 | | |
| Fraction of the iris radius | −0.69 / 6.91 / 16.98 | 7.02 ± 0.10 mm | 0.017 |
| Image-side cone, tangent | −0.53 / 7.37 / 17.44 | 7.14 ± 0.04 mm | 0.006 |

The three planes were solved separately and without the Bf row. Reading errors of ±0.01 move them by about ±1.5 mm. The cone reading
fits better on both tests, as it does on Nikon's 28–200G and Nikon 1 10mm sheets, so the stop takes 7.15 mm. The axial beam needs at most
6.59 mm there.

The wide position falls 0.80 mm ahead of the S16 vertex, against the convex rear rim. The row is held at the vertex
plane because a trailing row cannot precede the glass. That shift moves the wide rays by 0.06–0.25 mm at the stop.
Close focus is a unit-focus approximation, so the stop keeps its distance from S16 there. Solved back focus,
vertices, iris, image plane and drawing paths are unchanged, and no state loses axial light.

This replaces the earlier conclusion that the Bf row cannot describe the stop. No MTF chart is held for this lens. As
sensitivity only, 30 lp/mm S/T at 90% field and infinity changes .384/.246 → .546/.341 at 28.8 mm and .338/.231 →
.543/.434 at 78 mm. Corner illumination changes .389 → .231 and .767 → .410.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JPA 1999030748-000000.pdf`, Example 1, PDF page 6.
- The source tabulates all three infinity states. The focal lengths match (28.8 / 50 / 78 mm).
- The zoom gap after S8 matches the print at every station.
- The image distance is the file's own. The printed Bf row (46.553 / 57.664 / 72.340 mm) does not focus the middle and
  tele states, so the file reads it as the distance from the auxiliary stop: S17 holds the print at those two stations,
  S16 places the stop, and their sum is the calculated image distance. Wide uses the calculated 45.757 mm.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 — Diaphragm specifications and section review

JPH11-030748 Example 1 Fig. 1 wide. Three 28–80 f/3.5–5.6 AF-D listings support minimum aperture f/22–36, including explicit 28 and 80 mm endpoints. A constant f/36 overstates closure at wide. The f/3.3 G front assembly cannot establish the deep second recess and two slim shells on this D.

Change the smallest selectable aperture from f/36 to f/22–36. Intermediate limits follow the standard zoom interpolation between the published endpoints. The design opening, surface geometry and traced wide-open aperture are unchanged.

[kenrockwell.com](https://www.kenrockwell.com/nikon/2880.htm) · [uniquephoto.com](https://www.uniquephoto.com/product/usedexcellentconditionnikon2880mmf3556dlexcellent) · [mayanhvietnam.com](https://mayanhvietnam.com/san-pham/ong-kinh-nikon-af-2880-f3556d-260523152617703)

## 2027-01-01 — Production specifications and optical evidence

JPH11-030748 Example 1 Fig. 1 wide. Rockwell separates the 1999 broad-grip 8/8 D, seven rounded blades and f/22–36, from the earlier 7/7 and later G. The external revisions do not resolve air gaps at wide.

Record 7 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[kenrockwell.com](https://www.kenrockwell.com/nikon/2880.htm)

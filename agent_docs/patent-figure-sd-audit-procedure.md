# Procedure — Semi-Diameter Audit Against a Patent Figure

A step-by-step runbook for auditing one lens's semi-diameters (`sd`) and cross-section proportions against its
patent. Follow it in order. Each step says what to run, what the output means, and when to stop.

Worked example of the whole thing (historical, 2026-07-24):
[records/patent-figure-sd-audit-2026-07.md](records/patent-figure-sd-audit-2026-07.md).
Work queue: [sd-audit-queue.md](sd-audit-queue.md).

## What you are deciding

`sd` is the outer semi-diameter (half clear aperture) of one surface, in mm. The renderer draws each element's
silhouette out to it unless a land extends the blank. A rim cut or independent clear opening can
limit the transmitted beam inside that outline.

### Check numbering gaps and secondary stops

1. Reconcile every source row with the authored media, gap sums and group travel. Distinguish a
   datum, an iris bracket, a mechanical stop, a curved clear boundary and a rear plate. Record
   the example, figure, page, conjugate, scale and uncertainty. Keep signed vertex offsets.
2. Establish position, radius and movement separately. Prefer explicit effective diameters. A
   barrel edge, leader or fan endpoint alone cannot establish all three. Document plausible
   alternatives and any unverified source access in the audit sidecar.
3. Trace an unlimited control first, then isolate each opening and their combination. Compare
   [independent apertures](../src/lens-data/LENS_DATA_SPEC.md#independent-clear-apertures)
   with a literal flat in positive air where possible. Check the annulus against the whole
   cap and land, including intermediate travel. Verify all physical vertices and SVG paths.
4. At source conjugates and zoom stations compare aimed axial NA, primary iris, admitted pupil,
   field coverage, weighted illumination and stopped-down footprints. Separate rejected rays,
   misses and failed aims. Report trials with unknown dimensions as sensitivity bounds.
5. Pair only supported chart fields and frequencies. Record both model orientations, the lower
   curve, target and achieved height, sampling convergence and full and peripheral errors.
   Hold the image plane fixed for aperture comparisons and report refocusing separately.
   Improved chart agreement cannot supply a missing dimension. Keep unverified masks out of
   the prescription and state which evidence could resolve them.

For a published ray fan, record both signed endpoints relative to the central ray and read
the ordinate scale from that same panel. Use the pixels in the actual scan delivered by the
source. Enlarging the page does not improve its precision. Compare axial numerical aperture
and fan displacement on the **same** transmitted boundary ray at the tabulated image plane.
Check the rounding interval and the stroke width separately. Label any assumptions about
the aperture or the horizontal coordinate when the publication leaves them undefined.

A fan that stops short of the axis ticks also records the admitted pupil, and can size an opening that
the source only names. The [Sigma 300–800mm audit](../src/lens-data/sigma/SigmaAPO300800mmf56EXDGHSM.audit.md)
is a worked example.

1. Read both ends as fractions of the on-axis half width, at every printed field, zoom and focus state.
2. Trace the ray at each end with all rims open. Start close-focus rays from the finite object point. A parallel
   bundle at a close-focus setting moves the crossings by millimetres. The limiter is the plane where rays from different
   states meet at one height.
3. Settle what the horizontal axis measures. Patents use the fraction of the iris radius, or of the image-side cone
   (the tangent or sine of the ray angle, less that of the chief ray). Try both orientations. The right reading puts the common
   plane at a position that the source prints and makes the front rim constant.
   The [Nikon 1 10mm](../src/lens-data/nikon/Nikon1Nikkor10mmf28.audit.md) and
   [Nikon 28–200mm](../src/lens-data/nikon/NikonAFZoomNikkor28200mmf3556GIFED.audit.md) audits needed the cone.
   Printed effective diameters test the reading directly: on the
   [Sony 24–70mm GM II](../src/lens-data/sony/SonyFE2470mmf28GMII.audit.md) most ends land on them.
   If every curve fills the plot, test whether it was stretched. Pentax plots the passed beam at full width about its
   center, so fit both ends to the curve's shape. Where the plots pass more than the drawn rims, widen only the faces
   the end rays meet, by the least that lets them pass, and log both readings
   ([Pentax DA 18–135mm](../src/lens-data/pentax/PentaxDA18135mmf3556EDALIFDCWR.audit.md)).
4. Search for the common plane without using the tabulated position, then compare. Rays that share one image
   height cannot locate a plane fixed to the image, so its distance must come from the source.
5. Fix the radius before opening a chart. Predict every end with the limit in place and report the residual.
6. Reject an opening that trims the axial beam, unless the source prints the smaller aperture for that state. Reject a
   fixed opening that needs different radii at two conjugates. Leave a limit out when the readings disagree on its face.

Where a drawing shows the opening as strokes, measure the iris strokes in the same figure first. Strokes that
reproduce the calculated iris radius are to scale. On a wide-angle lens compare them with the traced axial ray too: the
real ray can meet the stop plane well outside the paraxial iris radius
([Olympus 21mm f/2](../src/lens-data/olympus/OlympusZuikoAuto21mmf2.audit.md)). A drawing of one zoom state sizes that state only, unless the printed
spacings keep the stop fixed to the image.

### Assess the glass outline

Almost no patent publishes a per-surface effective-radius column, so nearly every `sd` in this repo is an estimate.
Your job is to find the ones that are **wrong**, not to repaint the ones that are merely approximate.

Change an `sd` only when you have one of these:

- **Proof** — the surface fails the image-circle floor, or the traced check shows it clipping the corner chief ray of
  a design whose printed image height reaches that corner (Step 1). Always fix these.
- **Strong figure evidence** — the patent drawing disagrees by more than ~25%, both measurements agree, and you
  confirmed it on a zoomed render (Steps 3–4).
- **A clipped stated beam** — an inferred rim clips the on-axis beam of the f-number the source prints
  (`npm run audit:aperture`). The on-axis ray is a physical floor: a lens cannot have its design f-number with a rim
  below it. Make the change that alters shape and comparative size the least: only the surfaces that clip move, and
  each rises only to the height the stated ray reaches there (`npm run audit:aperture -- <file> --raise`), rounded
  up at the precision the file uses. A surface that does not clip keeps its value, so rims stay as tight as the
  f-number allows and the modeled vignetting is kept. Two things keep the silhouette as the patent draws it:
  - **Square rims stay square.** An element whose two faces carry one value, and which the figure draws with a
    square-cut rim, keeps one value: both faces take the higher of the two ray heights (the tool's second column).
    An element the figure draws stepped or chamfered is raised face by face.
  - **Facing surfaces that nearly meet.** Where the raise is refused by the validator's cross-gap limit although the
    surfaces do not cross and the figure draws the elements meeting at the rim, set `checks.gapSagFrac` for that lens to
    the smallest value that admits the raise, and name the pair in the header.

  The figure is a check, not the source of the value: where it draws the element smaller than the ray needs, or the
  raise is over ~15%, leave the row in [sd-audit-queue.md](sd-audit-queue.md) Section I and read the figure and the
  prescription before changing anything. Compare the rendered section with the figure afterwards (Step 8).

Anything inside ~15% is noise. Leave it and say so in the log.

## Scope

This is a rendering and ray-clearance audit of `sd` only. It is not a licence to change `R`, `d`, `nd`, glass labels
or focus mechanics — those need the separate patent-table pass in [lens-patent-audit.md](lens-patent-audit.md). If a
figure fit exposes a suspect glass label, audit it in the same pass only when the patent table settles it, then preview
the glass reports with `npm run generate:glass-reports` and `npm run reports:diff`; `main` refreshes the committed
reports after merge, so do not commit them.

Two rules to hold throughout:

- **Table truth beats diagram inference.** If the patent publishes effective diameters, use them (`sd` = φ/2) and say
  so in the header. Otherwise the header says "estimated" or "inferred" and names the inputs used.
- **Do not invent focus mechanics from a static figure.** CRC, floating and internal-focus spacings the patent does
  not tabulate stay fixed, or get a clearly labelled approximation from manufacturer MFD/reproduction data; a
  cross-section sheet is not evidence for either.

## Prerequisites

- The patent PDF in `patents/`. If it is not there, **stop** and record that as a blocker — do not substitute a
  different publication or a web copy.
- `pdftoppm` (poppler) on PATH: `which pdftoppm`.
- Catalog files use V2. Use [Reading V1 Audits](../src/lens-data/LENS_DATA_SPEC.md#reading-v1-audits)
  only for historical log field names. Convert archived V1 arrivals with `npm run organize:lens-data` or
  `npm run convert:lens-data -- --input <file> --write` before applying audit edits.
- Know which embodiment the lens is: the `subtitle` field says e.g. `US 2014/0247506 A1 EXAMPLE 1`. Example 3 means
  you need Example 3's cross-section sheet, not Example 1's.
- Know the scale factor. If the prescription was uniformly scaled (patent f = 100, production f = 50, …), every `sd`
  decision scales by the same factor as `R` and `d`.
- Treat manufacturer constraints — filter thread, barrel diameter, image format, reproduction ratio — as **outer
  bounds** only. A 52 mm filter thread does not mean the front surfaces reach that radius.

## Step 1 — Image-circle floor (always do this first)

```bash
npm run audit:image-circle -- ./src/lens-data/<maker>/<Lens>.data.ts
```

A chief ray reaching image semi-height *Y′* passes a surface *t* mm ahead of the image plane at height
*Y′* − *t*·tanθ. The script bounds tanθ conservatively, so a surface it reports is short by **at least** the stated
amount. This needs no patent and has no measurement error — it is the strongest evidence you will get.

- **No output** → nothing is provably wrong. Continue to Step 2 only if the lens is on the queue for figure review.
- **Rows printed** → those surfaces must be enlarged. The printed `floor` is a *minimum*, not a target; use the
  figure (Steps 2–4) to pick the actual value, and only fall back to `floor` + ~0.5 mm if the figure is unusable.
- **Row marked `wide — verify by trace`** → the lens's half-field is past ~42°, where the script's exit-pupil
  approximation breaks down. Symmetric ultra-wides really do have small rear elements. **Do not change these on the
  strength of this check alone.** The traced check below settles them.

Then trace it, with no approximation:

```bash
npm run audit:field-coverage -- ./src/lens-data/<maker>/<Lens>.data.ts --below=1.01
```

It follows the real chief ray to the format corner at every zoom station and names the rim that stops it (`clip`, or
`blocked` when the aimed rays leave a clear aperture before they can reach the stop centre). A stopped field is
proof only when the patent's printed image height reaches the corner. Many patents print a smaller maximum image
height and leave the corners to in-camera distortion correction; there the short field is correct, and the lens's
row in [sd-audit-queue.md](sd-audit-queue.md) Section F says so.

## Step 2 — Find the right figure sheet

US applications put drawings before the text; JP publications put them at the end. Cross-section sheets carry few
words, so list the leading text of each page:

```bash
pdftotext -layout patents/<PATENT>.pdf - | head -c 4000
```

For a page-by-page map, render candidates and look:

```bash
pdftoppm -png -r 110 -f 2 -l 2 patents/<PATENT>.pdf /tmp/fig && open /tmp/fig-02.png
```

(Read the PNG with the Read tool rather than `open` when working headless.)

Notes that save time:

- Many patents interleave `FIG. n` cross-section / `FIG. n+1` aberrations, so Example *k* is often
  `FIG. 2k − 1`. Confirm by looking; do not assume.
- JP-family sheets usually print the optical axis **vertically**. You will need `--rot90` (object at the bottom of
  the page) or `--rot270` (object at the top) in Step 3.
- Zoom lenses draw several panels (wide / middle / tele). Use the **wide** panel — the first `zoom.stations[]`
  entry, at infinity (`gaps[label].values[0][0]` for each variable gap).
- If the PDF has no text layer (`pdftotext` returns nothing), you can still render pages; you just have to find the
  sheet by eye.

## Step 3 — Measure the figure

```bash
npm run audit:patent-figure -- ./src/lens-data/<maker>/<Lens>.data.ts patents/<PATENT>.pdf <page> <x0,y0,x1,y1>
```

The crop is four fractions of the page (**after** rotation) and must bracket **the glass and nothing else**: no image
plane, no cover-glass plate, no adjacent panel, no title block. Estimate it from the rendered PNG: divide the pixel
coordinates you read off by the PNG's width and height.

Reading the output:

| Column | Meaning |
|---|---|
| `sd(data)` | what the file stores |
| `ENV` | outermost ink — never under-reads, over-reads on rays and brackets |
| `RIM` | vertical element edges — never over-reads, under-reads on thin edges |
| `agree` | `ok` means ENV and RIM bracket the same value; `DIFF` means do not trust that row |
| `figure/data` | ratio; `median figure/data` is the whole-lens scale agreement |
| `shape mismatch` | each ratio ÷ the median — 1.00 means correct shape whatever the overall scale |

Stop and fix your crop if you see:

- `!! WARNING: the glass span touches the crop edge` — the axial scale is wrong, so **every number is wrong**.
  Widen the crop and re-run.
- Many rows reading the same value — the crop is clipping element tops vertically. Widen `y0`/`y1`.
- Ratios spread wider than about 0.5–2.0 — the mapping is off, or the figure is too contaminated to measure.

## Step 4 — Confirm by eye before believing any number

The tool is a screening device. Group brackets, focus-travel arrows, leader lines and entering ray bundles all
produce mirrored ink outside the glass, and it over-reads more often than it under-reads.

For any element you intend to change, render a zoom and measure it yourself:

```bash
pdftoppm -png -r 300 -f <page> -l <page> -x <left> -y <top> -W <width> -H <height> patents/<PATENT>.pdf /tmp/zoom
```

Find the axis (the dash-dot line), read the element's top and bottom in pixels, halve the difference, and multiply by
the µm/px scale the Step 3 output printed. If your reading and the tool's disagree, **your reading wins**.

While you are looking, check for the flange: patent figures routinely draw a flat rim stepping out past where the
curved surfaces end. That step is the mechanical blank, not glass. `sd` follows the **optical** extent — where the
curve ends — not the outer rectangle.

## Step 5 — Choose the new values

- Scale every surface of an element by the same factor, so the author's front/rear relationship survives.
- Work by element neighbourhood, not isolated rows: front and rear surfaces of one element change smoothly unless it
  is a strong meniscus, a cemented junction, or the figure shows a real step or bevel.
- Round to 0.1 mm.
- Treat `STO` separately: follow the ordered stop-radius authorities and prime rule in
  [Stop and Aperture](../src/lens-data/LENS_DATA_SPEC.md#stop-and-aperture) before considering a stop edit.
  Derived or scheduled radii are not figure-inferred rims; the entrance pupil comes from the design f-number for
  every lens, not from the authored stop `sd`.
- Where the figure and the floor disagree, take the larger, and say why in the log.
- If the figure is unusable, set the value from the floor plus ~0.5 mm clearance and record that you did not use the
  drawing.

## Step 6 — Check the value is allowed

```bash
npm run audit:surface -- ./src/lens-data/<maker>/<Lens>.data.ts --scan <label> <maxHeight>
npm run audit:surface -- ./src/lens-data/<maker>/<Lens>.data.ts --sd <label>=<mm> <label>=<mm>
```

`--scan` prints sag, departure and rim slope against height for one surface. **Aspheric polynomials are only valid
over the aperture the designer fitted them on and diverge outside it.** The scan marks where the slope changes sign
(`<-- TURNS OVER`); the surface is not physical past that height, no matter what the drawing shows. Cap the `sd`
short of it, rounded down at the file's precision — losing a millimetre here is correct, not a compromise.

Every slope sign change is a turnover, including one on a nearly flat surface whose slope stays within a degree or
two of zero on both sides: the scan cannot tell a shallow designed sag extremum from the start of divergence. Do not
cap, and keep the authored rim, when the source itself uses the zone past the turnover:

- the stated on-axis beam reaches the surface past it (`npm run audit:aperture -- <file> --raise` shows the height);
- the chief ray to the source's printed image height crosses the surface past it, or the cap would fall under the
  image-circle floor (Step 1); or
- the figure draws the reversed zone as part of the element, a designed inflection such as the gull-wing rear
  aspheres of phone lenses.

Log the turnover height and the ray height or figure reading that overrules it. If rays crossing that zone fail to
trace or to localize, record it in the audit log as a model limitation rather than capping the rim.

`--sd` runs the real validator with your values substituted, without editing the file. Common rejections:

| Error | What it means | What to do |
|---|---|---|
| negative edge thickness | the two surfaces of the element cross at that height | the drawn outline is a flange; the glass really is smaller — back off |
| rim slope exceeds threshold | the surface is near-vertical at that height | back off, or check you are not past a conic/aspheric limit |
| combined surface sag exceeds allowed gap intrusion | neighbouring elements would overlap in the render | back off, **but first check the gap actually narrows outward** — a flat surface facing a convex-to-image one opens up, and that check reports a negative intrusion |
| SD ratio | front and rear differ by more than 3× | you scaled one surface and not the other |

## Step 7 — Apply the edit

Edit the `sd` values in the `*.data.ts` surface table, and update the file's `NOTE ON SEMI-DIAMETERS` header block to
say what changed and why — "from patent effective diameters", "estimated from FIG. n", or "inferred from …". If the
pass changed a focus assumption, a glass classification, or a previously stated mechanical interpretation, update the
`*.analysis.md` prose to match.

**If any surface you changed is aspheric and its rim departure is quoted anywhere, two files move together:**

1. `*.data.ts` — the `sd`.
2. `*.analysis.md` — every "at the data-file semi-diameters … µm" sentence. Recompute with
   `npm run audit:surface -- <file> --scan <label> <newSd>` and read the departure at the last row, or compute it at
   exactly the new height.

Nothing automated checks #2, so recompute it every time and note the new values in the `*.audit.md` log.

## Step 8 — Verify

Between edits on one lens the narrow checks are enough:

```bash
npm run audit:image-circle -- ./src/lens-data/<maker>/<Lens>.data.ts
npm test -- buildLens elementRenderDiagnostics
```

Before committing, run the full gate:

```bash
npm run typecheck && npm run format:check && npm run lint && npm run test
```

Do not keep per-lens audit tests; see `agent_docs/architecture/testing.md` § Per-Lens And Audit Test Retention.

Then look at the rendered cross-section and compare it with the figure — this is the actual deliverable, and a
number can be right while the picture is wrong:

```bash
npm run dev
```

Open `/lens/<key>` (the `key` field in the data file) and check the element proportions against the patent drawing.

## Step 9 — Log it

Append a dated section to the sibling `*.audit.md` (create it if absent — see
[lens-patent-audit.md](lens-patent-audit.md) for the format). Record:

- a before/after table with the justification for each surface,
- which evidence drove it (floor, figure, both),
- anything you could not do and why,
- the verification commands you ran.

The `*.audit.md` is for a formal audit pass; for a lens still being authored, the data-file header plus the analysis
file carry the SD rationale.

Then delete the lens's row from [sd-audit-queue.md](sd-audit-queue.md) — the queue holds only open rows, and the
sidecar is the evidence.

## Pitfalls, with symptoms

| Symptom | Cause | Fix |
|---|---|---|
| Every element reads ~1.5× too big | axial span truncated against the crop edge | widen the crop; check for the `!!` warning |
| Several elements read the same value | crop clips element tops | widen `y0`/`y1` |
| Front elements read far too big on a figure with rays | entering bundle straddles the axis outside the glass | trust RIM, confirm by zoom |
| Figure value impossible (bigger than \|R\|) | you are reading a bracket or a neighbouring element | re-crop, or measure that element by hand |
| Validator rejects a value the figure clearly shows | the drawing includes a mounting flange | use the optical extent |
| Aspheric departure sanity-checks stop making sense after the edit | quoted departures still reference the old heights | Step 7, both files |

## When to stop and just write it down

Record as a blocker and change nothing when:

- the patent PDF is missing from `patents/`;
- the figure is a thumbnail (fewer than ~20 px per element edge even at 600 dpi);
- the sheet is a scan with ray overlays that will not measure after two honest crop attempts;
- the lens is flagged `wide — verify by trace` and the traced check does not show its corner chief ray clipped;
- the only way to reach the figure's value is past an aspheric turnover or through a validator rejection.

A blocker recorded precisely is worth more than a guessed number.

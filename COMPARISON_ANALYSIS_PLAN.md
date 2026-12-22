# Comparison Analysis Plan

Open work on comparison-mode analysis. The shared workspace is built and described in
`agent_docs/architecture/comparison.md`, Analysis Workspace: the desktop workspace and mobile sheet, the Side by side /
Overlay toggle, MTF's two layouts, the Summary scorecard, overlays for distortion, vignetting, pupils, breathing,
aberrations and lateral colour, and coma's shared settings. What follows is what that leaves. Items follow the per-item
template in `FEATURE_ADDITION_PLAN.md`; expand one into the full template in its PR before starting it, and delete it
here when it merges.

Mockups of the intended end state are static SVGs in `agent_docs/mockups/comparison-analysis/`. Their numbers are
illustrative, and where they differ from the built workspace the items below say what is still to do.

## Decisions

- Side by side is the default presentation; Overlay is a toggle.
- On desktop the diagrams are hidden while the workspace is open; the workspace takes the whole content area.
- Panes publish their analysis inputs to a comparison-scoped store and the workspace renders both lenses. Portals were
  rejected (two React subtrees cannot share an axis or draw one overlay chart). Lifting `useLensComputation` out of the
  panes is deferred: it rewrites the closed-state slider hot path, and the published feed type leaves it open as a
  later drop-in.

## Remaining Items

Any change to the suspended pane or the feed re-runs `npm run benchmark:slider-drag` against the
`SLIDER_RESPONSIVENESS_PLAN.md` targets. Tests go into the existing comparison and analysis suites on synthetic lenses
(`agent_docs/architecture/testing.md`).

### R1. Side-by-side layouts for the tabs other than MTF

- [ ] Effort: M each

Side by side, every tab but MTF and Summary is still its single-lens body once per lens in one row: its sections line
up only when both lenses' sections happen to be the same height, and each chart scales to its own lens. Give each tab
aligned rows and a shared axis the way `MtfComparison.tsx` does: split the tab into a per-lens model and section
components, then add `domain` props to its charts. Order by use: distortion, vignetting, aberrations, chromatic,
pupils, breathing. Bokeh and coma have no common axis; they need only aligned rows.

### R2. Per-lens actions and MTF's remaining shared controls

- [ ] Effort: S

- A `⋯` menu in each sticky column header for what must stay per lens (Copy CSV, Export SVG/PNG), in place of MTF's
  actions row.
- MTF shows Copy MTF link in both columns; one copy belongs in the control row.
- MTF's diagnostic-estimates toggle is per lens; it should be one toggle for both.

### R3. Overlays not yet drawn

- [ ] Effort: M

- Longitudinal colour: per-channel focus for both lenses. Colour already means wavelength there, so the lens needs a
  second encoding (marker shape and line style) before the two can share a chart.
- MTF aperture and zoom sweeps and the f/N comparison, which are side by side whatever is chosen.
- One exported SVG carrying both lenses. Export is per lens.

### R4. Guard affordances

- [ ] Effort: S

A guarded lens shows its notice in its own column. Where the guard has a fix, offer it there: for MTF away from
infinity, a button that returns the shared focus to ∞.

### R5. Samples the engine presents as complete

- [ ] Effort: M

The comparison tables carry each value's field coverage and reference, and give no difference where two lenses'
coverage or reference differ (`scorecard.ts`). Two engine results still hide a gap the readers cannot see:

- Entrance-pupil profiles return a zero placeholder where a scalar launch is out of its domain
  (`analysis/pupils/pupilAberration.ts`). The Canon EF 15mm fisheye has −11.77 mm at 93.75 % field followed by an
  artificial zero at 90°, and Summary and Pupils subtract its maximum from another lens's full-field maximum.
  Represent an unavailable sample explicitly, keep genuine zero shifts, and set coverage in both tables.
- The lateral-colour chart draws a field where a spectral channel was omitted as if it were complete
  (`tabOverlays.ts`, `readChromaticOverlay`). The Nikon 28–300mm loses red at the edge: its readout shows 213.8 µm at
  100 % against a headline maximum of 29.1 µm, and 57 catalog lenses have an incomplete edge spread larger than their
  complete-field maximum. Break the curve at an incomplete field, or mark the sample and name the omitted channels.

## Constraints

- One consumer per analysis worker client and method: a second subscriber starves the first. A tab body requests a
  lens's analysis only while its own layout is the one on screen (`useOverlayJob`), and per-lens data hooks are called
  once, above the side/overlay and A/B/Both switches.
- MTF model hooks stay mounted across presentation changes. Each owns a worker client that is disposed on unmount, and
  the page budget is two concurrent jobs, so remounting discards the cache and recomputes both lenses.
- The workspace never re-derives lens inputs; it reads what the pane's `useLensComputation` published.
- Folded-system and finite-focus guards stay per lens and keep their current rules.

## Open Questions

- Keep the workspace open when lens A changes? Today `SET_LENS_A` closes the drawer and `SET_LENS_B` does not.
- Is line weight plus end label enough to tell two MTF frequencies apart in overlay, or should overlay always use one
  chart per frequency? Built as two per chart; judge it on real pairs.
- Field positions in the line overlays are a share of each lens's own field. Should lenses of one format get a
  millimetre axis instead, as MTF's overlay does?

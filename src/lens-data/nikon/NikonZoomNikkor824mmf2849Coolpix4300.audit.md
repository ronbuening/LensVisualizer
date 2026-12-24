# Patent figure and glass audit

## 2026-10-02 UTC

Source: local `patents/JP_2003177313_A.pdf, PDF page 12 Fig. 1 and Example 1 effective diameters`. The original PDF was preserved and is excluded from the commit. Figures were reviewed at page scale and, for changed rims, at 600 dpi. Optical curve endpoints were distinguished from rays, leaders, group brackets and mechanical outlines.

### Semi-diameters

| Surface | Before (mm) | After (mm) | Evidence / constraint |
| --- | --- | --- | --- |
| All lens rims | unchanged | unchanged | Retained source-tabulated effective diameters / 2. |

600 dpi crop (0.35,0.16,0.715,0.26) confirms the relative front/rear ordering. Rays contaminate several ENV/RIM readings; published dimensions take precedence. No source iris dimension was substituted for the calibrated physical stop.

### Glass and display metadata

L2 uses TAFD5, and L5 uses newly added HOYA BACD2 (Δnd +0.001365, Δνd −0.72), as supplier-unconfirmed compatible spectral proxies. Final compatible catalog coverage: **9/9 visible glass bodies**. Curves are spectral proxies, not evidence of production supplier, melt identity or APO performance. Patent indices and Abbe values were preserved; no measured line indices were invented and no compatibility tolerance was relaxed.

Display names were reviewed against the documented product correlations. Schneider maker/assignee spelling was normalized to the established catalog convention; COOLPIX capitalization was aligned. Marketing focal lengths remain distinct from source/model design focal lengths.

### Retained limits

The source/analysis notes retain static-focus, rounded-prescription and pupil-coverage limits. Production-format metadata is a nominal frame reference and does not establish full-field coverage.

### Diagram and travel review

The local wide/tele diagrams retain Example 1’s published effective radii and Fig. 1’s group ordering. Element diagram labels now explicitly use the patent’s L1–L9 identifiers rather than generic ordinal numbers. G2 moves objectward relative to fixed G3 as d8 decreases and d16 increases; G1’s smaller imageward shift follows their combined change. Focus remains disabled without numerical G3 focus rows. The L6/L7 cemented pair, aspheric surface 10A, and nine compatible glass curves are retained.

## 2026-11-29

### Glass

L5: HOYA BACD2 → Unmatched (nd 1.60602 / νd 57.44). BACD2's Abbe number is 0.72 below the printed value, outside the site's spectral-proxy tolerance of 0.25. Nikon's TC-E3ED patent, US 6,563,644 B2 (Table 1, surface 28), uses the same 1.60602 / 57.44 glass and prints its g-line index as 1.61910. The printed pair gives 1.61915 and BACD2 1.61936. Visible catalog coverage is now 8/9. The combined TC-E3ED page carries the same change.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP_2003177313_A.pdf`, Example 1, PDF page 6.
- The source tabulates both infinity states. The focal lengths match (8.24 / 23.3 mm).
- The zoom gaps after S8 and S16 match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

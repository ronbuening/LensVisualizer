# Audit Log — HD PENTAX-DA645 28-45mm f/4.5 ED AW SR

Patent: JP 2015-87681 A, Numerical Example 1, Figure 1 and Tables 1–4

## 2026-08-14 — Patent-figure, metadata, and glass review

### Semi-diameters

No SD change was justified. A 600 dpi Figure 1 comparison gave a whole-lens figure/data median near 0.93, and the normalized element profiles stayed within the drawing's practical 15–25% measurement tolerance. The two authored resin/glass hybrid boundaries also match the source silhouette.

### Labels and glass

- Corrected the displayed model name to Ricoh's `HD PENTAX-DA645` styling.
- Added the official two-ED-element specification and inferred APD/ED diagram tags at patent positions L24 and L43, which map to Ricoh's identified physical lenses 8 and 15. The S-FPL51 identity remains a catalog-model equivalence, not a production-supplier claim.
- Seventeen of nineteen authored media have trusted catalog coverage. The two unmatched media are the patent's synthetic hybrid-asphere layers, whose chemistry is not published; no glass identity was fabricated for them.

### Motion

- Rechecked all three zoom stations and the constrained close-focus rows. Wide-to-tele order remains 28.699 / 34.999 / 43.874 mm; G2 and G4 move objectward, G1 moves slightly imageward, and G3 remains fixed to source rounding. Close focus moves G2a imageward by increasing d9 while decreasing d14 by the same amount.

## 2026-10-06 — Glass label canonicalization

The labels of L32, L34 and L45 were written with OHARA's spaced typography (`S-NBH 8`, `S-TIH 6`, `S-FSL 5`), which
the glass resolver does not tokenize, so the three labels matched no catalog row and the elements were covered
only through their authored C/F/g line indices. They now read `S-NBH8`, `S-TIH6` and `S-FSL5` in the data and
analysis files and resolve to the existing OHARA catalog rows (catalog 1.72047 / 34.71, 1.80518 / 25.43 and
1.48749 / 70.24 against the stored 34.7, 25.4 and 70.2). No index, Abbe number, line index or identification
changed, and the authored line indices still drive tracing; seventeen of the nineteen labels now match a catalog
row, the other two being the unpublished hybrid-asphere resin layers.

## 2026-10-07 — Display name

Display name changed from `HD PENTAX-DA645 28-45mm f/4.5 ED AW SR` to `PENTAX HD DA645 28-45mm f/4.5 ED AW SR`. The
2026-08-14 pass had adopted Ricoh's own styling; the catalog convention puts the maker first, as the other HD D FA
and HD DA* entries already did, so all Pentax names now start with PENTAX. The lens key is unchanged.

## 2026-12-24 — Published zoom stations

- Source read: `patents/JP2015087681A.pdf`, Numerical Example 1, PDF pages 14-15.
- The source tabulates all three infinity states. The focal lengths match (28.7 / 35 / 43.87 mm).
- The zoom gaps after S9, the stop, S24 and S32 match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2027-01-01 — Optical layout and production evidence

JP 2015-087681 A Numerical Example 1 Fig. 1 wide infinity. The Photographic Society of Japan article (2015, p. 162, Fig. 15 lower panel and §5.2) shows the DA645 28–45 mm. Its front meniscus, nested shell and positive, narrow cement seam in G2, isolated ED element, short third group and rear triplet and pair match. Relative gaps d9, d17 and d24 are about 25∶19∶28 in the drawing. The closest tabulated station is the middle one at 14.684, 9.856 and 15.198 mm. The drawing does not label focus. Keep the stepped front and published spacings. The stabilizer belongs to subgroup 3B within the third group, which stays axially fixed during zoom.

[Photographic Society of Japan, PDF p. 5](https://www.jstage.jst.go.jp/article/photogrst/78/3/78_158/_pdf/-char/ja#page=5)

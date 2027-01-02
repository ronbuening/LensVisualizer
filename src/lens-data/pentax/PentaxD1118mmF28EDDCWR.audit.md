# Audit Log - PENTAX HD DA* 11-18mm f/2.8 ED DC AW

Patent: US 2018/0164556 A1, Numerical Example 1

## 2026-09-30 — Same-application assignee verification

- Visually checked the local A1 front page: it omits an organizational assignee.
- Verified US application 15/825,178 and its publication linkage in the [assignment history](https://patents.google.com/patent/US20180164556A1/en). It reports **Ricoh Co., Ltd. (recorded as RICOH COMPANY, LTD.)**, recorded **2017-11-29**, effective 2017-11-27, reel/frame **044243/0469**.
- Updated `patentAssignees` to Ricoh Co., Ltd. and documented the prepublication assignment basis in the analysis. The underlying instrument was not independently inspected.
- This restores the assignee-to-patent relationship in the universal map. Optical data and production-correlation qualifications are unchanged. Earlier audit entries retain their historical metadata state.

## 2026-07-30 - Glass-code source review

### Patent verification

- Rendered and visually reviewed PDF page 32 / patent page 6 from local `patents/US20180164556A1.pdf`.
- Numerical Example 1 / Table 1 prints L14 at `nd = 1.54732`, `vd = 46.0`, confirming the stored prescription coordinate.
- The patent supplies no glassmaker, trade name, secondary line index, or partial-dispersion value.

### Catalog disposition

- Rechecked the current and discontinued-inclusive first-party vendor catalogs.
- OHARA PBL1/S-TIL1, HOYA E-FEL1, and SUMITA LLF1/LLF7 converge on the same light-flint family. The closest group is `nd = 1.54814`, `vd = 45.75–45.90`, safely inside the runtime compatibility window.
- Their coefficient curves are materially interchangeable at the trace lines: across Schott LLF1, OHARA S-TIL1, and HOYA E-FEL1, the largest evaluated index spread is about `0.000032` at the g line.
- Relabeled L14 to HOYA E-FEL1 as the catalog equivalent because its `45.82` Abbe number has the smallest residual against the patent row. The annotation explicitly leaves the production supplier unspecified.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2026-12-24 — Published zoom stations

- Source read: `patents/US20180164556A1.pdf`, Numerical Example 1, PDF page 32.
- The source tabulates all three infinity states. The focal lengths match (11.25 / 14 / 17.7 mm).
- The zoom gaps after S10, S17, S21 and S28A match the print at every station.
- `published: true` is now written on every station; the file gave no answer before. No optical value changed.

## 2026-12-31 - Cross-section evidence

US 20180164556A1 Numerical Example 1 Fig. 1, wide infinity. Ricoh shows the tall leading shell descending to L14/15, gap to four smaller G2 members, slim L31/32 then a thicker G4 block ending in a thin meniscus. Layout corroborated. Existing material discrepancy remains. Ricoh marks a rear ED asphere, while the patent separates ED and aspheric positions and treats L12 as a glass-resin hybrid. The key does not supply clear diameters.

[ricoh-imaging.co.jp](<https://www.ricoh-imaging.co.jp/english/products/star_lens/special/sp_da11-18/>)

# Audit Log - Nikon AI Nikkor 24mm f/2

Patent: US 4,163,603, Embodiment III / Claim 4

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed the semi-diameter reference-pass notes for this lens (the reference-pass guide has since been folded into `agent_docs/patent-figure-sd-audit-procedure.md`) and the local source mapping to US 4,163,603 Embodiment III.
- This lens was the reference workflow for the current SD audit pass: the front retrofocus group and rear positive group had already been tightened to follow the patent figure more closely, while focus gaps were left fixed because the patent publishes only infinity spacing.
- Current SDs preserve that refined shape: a broad front group, a controlled stop-adjacent waist, and a rear positive group trimmed to avoid excessive cross-gap sag in the tight post-stop spaces.
- No new SD values changed in this pass. The previously tuned values remain the accepted patent-diagram fit; the production CRC behavior remains documented as a non-tabulated mechanism.

## 2026-10-30 — Fresh F-mount source, rim, and glass reinspection

- Directly inspected original `patents/US4163603.pdf`: Figure 1 PDF p.2 at600 dpi (`/tmp/fb9-24-600.png`, full and rear detail), Embodiment III table p.5, and n/ν definitions plus the first-embodiment table p.4. The source explicitly calls Figure 1 the representative **first embodiment**, not a separate III drawing. All faces and cemented boundaries were checked; outline inferences are qualified accordingly. The first embodiment’s 54.8088 mm scaled first/last vertex span gives ~28.4 working px/mm /14.2 native px/mm at300dpi, one native pixel≈0.07 mm.
- Accepted full L2 outline: **S3 continuous cap13.6→17.3 mm; S4 keeps original clear11.0 mm with land17.3.** No inward optical-cap change is retained. The full L3 trial (S5 cap12/S6 land12) makes the S4→S5 gap fail at the old11.0 cap (2.961 mm intrusion, allowance2.95272). Attempting S4 reduction10.98 was reconsidered using the equivalent numeric cut rather than bypassing its beam guard: depth5.06/cap10.978173546 reaches only10.978 mm, while the complete beam reaches10.984602678 mm at field33.980749566°, requiring11.034602678 mm including0.05 margin; zero untraced fields. The outward passing-beam depth5.13 is geometrically invalid (land intrusion2.990>2.95272). Rejected the entire L3 full-outline/inward-S4-trim trial and restored its original S5/S6 caps10.9/10.3. Independently, S6 source-endpoint10.7 with fullouter12 intrudes3.539 mm into3.624 mm (allowance3.2616), so it is not forced. This preserves the source R/d and current authoring tolerances. A putative S17 land was rejected as a cemented/adjacent outline junction, with no independent end land. S10 extension reaches past the inferred stop plane; no unsupported cut/land is adopted. Other faces stay unchanged.
- Freshly checked all **11 physical n/ν pairs** against Embodiment III p.5: all retained. Table definitions supply no explicit reference wavelength, C/F/g indices, θgF values, ED/APD claim or named supplier. Conventional stored d-line reading is coordinate-based. Current compatible coefficient curves cover **11/11**. Qualified catalog labels; nonidentical S-LAM7 (ν35.28/source35.0) and S-LAM60 (catalog nd≈1.743/source1.74443) remain proxies, not identities. No forced material match or invented spectral override. Public outline/source-embodiment caveats and glass coverage synchronized; source R/d and infinity-only focus remain.
- Actual verification: focused surface and image-circle checks pass all three candidates, zero undersized/skipped. Aperture3/3 within3% with zero rim/iris/trace failures; field coverage3/3≥99%, zero unsolved/skipped. The final 24mm values were independently rerun after rejecting the inward S4 trim and full L3 outline. Native SVGs inspected at nine control states per lens (27 views), zero renderer trims; 24mm focus states repeat its source-only infinity prescription. Actual resolver and `assertCatalogConsistent` pass; full-catalog strict searches retain the three unresolved glasses. No engine, catalog, tolerances, shared tests, or root files changed.

## 2026-10-30 — Fresh glass-only follow-up

- US4163603.pdf EmbodimentIII tablePDF5 and definitionsPDF4 re-viewed directly. All11 source n/ν pairs retained;11/11 current coefficient curves remain compatible proxies, including nonidentical S-LAM7 and S-LAM60. No source C/F/g/θgF or anomalous-material claim is supplied, and the coordinate-based d-line convention remains qualified.
- Actual current resolver/`assertCatalogConsistent` pass. Data and public analysis are byte-identical to fresh live copies; no source indices, dispersion fields, geometry, controls, labels or spectral overrides changed. This unchanged reinspection accompanies the separate Micro105 FF5 proxy correction.

## 2026-12-24 — L6 glass label

- Printed pair: 1.7495 / 35. Label is now SCHOTT LAFN7 (1.74950 / 34.95; Δnd 0.00000, Δνd −0.05). The previous row, OHARA S-LAM7, missed by Δνd +0.28 at the same index.
- Axial colour at the paraxial focus: C from d 0.070 → 0.074 mm, F −0.077 → −0.082 mm, g −0.051 → −0.058 mm.
- The patent's Figure 2 draws one line only, so there is no figure to check the curve against. The label is a catalog equivalent; the production supplier stays unspecified.

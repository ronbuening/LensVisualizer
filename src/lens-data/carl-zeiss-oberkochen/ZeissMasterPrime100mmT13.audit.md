# ARRI/ZEISS Sonnar Master Prime 100mm T1.3 — E4 representative

Disposition: **provisionally qualified, d-line infinity only**, pending independent parent custody review. One canonical JSON/TS pair. No public integration or delivery. This supersedes the source-receipt HOLD solely because a genuinely new compact source packet was received and fully verified; the earlier HOLD ZIP remains unchanged.

## Source and association

Original US20070236805A1 E4, PDF13 (printed4) and Fig4A/B, was inspected in original pixels. Every radius, following interval, Nd/Vd and S12 A–F coefficient agrees with the authored rows. Standard spherical base plus even powers A4–A14 is the CodeV polynomial interpretation; no conic value was substituted to optimize performance. Source S1 is a zero-distance nonphysical reference and S25 the image plane; canonical powered/stop rows are S2–24. Twelve elements/ten components, cemented S16/S21 and physical S14 iris are retained. No source glass plate or generic camera stack was added.

The independent ZEISS designer paper V.Blahnik2014, original English page23 and native Fig31, explicitly identifies the Master Prime100. Replayed endpoint-only registration gives **17 held-out axes0.491853px RMS**, max0.926202px; separately held-out image plane0.075529px. Worker source-assisted off-axis stroke replay gives90samples0.348909px RMS/max0.903468px, fixed endpoints and ±3px local search, not blind statistics. This independently corroborates the optical shape; it is not a certification of exact production melt, clear apertures or manufactured spacing.

Source and primary ARRI product data give native ANSI S35 diagonal31.14mm and100/T1.3. Parent's original German designer-page review explicitly establishes **geometric f/1.2**, not T=f. The compact packet contains English page23, not that separate German page; this distinction is preserved. Native Fig31 entrance-cone diameter also broadly supports f1.2. Aperture controls are geometric comparison values, not calibrated T-stop transmission positions.

Compact packet `1myNLT_Br396IpxASIbiK2drPVlgeN2Gg`:932336B, SHA2563bcfd60c1547bb543aa3e7ec0f1ef5779ce83f23211ef7d6f0f77b0b94bb1e75,10members/9payload hashes. Actual worker raw byte count/SHA/CRC/all payload hashes pass. All original packet members are included unchanged. Earlier11MB transport failure and public403 route were not retried or bypassed.

## Signed baseline and estimates

Literal matrix EFL**99.794936489mm**, signed nominal99.797/99.80; BFL**40.122133248mm** against retained signed**40.123mm**, residual**−0.866752µm**. Front-to-image201.373mm. Entrance pupil144.097675mm from first glass, hence**57.275325mm ahead of image**, independent ARRI57.2mm. No sensor shift, focal scaling or powered edit.

Main stop station S14 is signed; SD**21.525996mm** is inferred from independently documented geometric f1.2. Clear rims are estimated from native Fig31, not source-signed or measured factory pupils. Initial coarse estimates under-read several common/unequal face caps. Reinspection and achromatic rim measurements support the recorded revision; all affected geometry/rays/MTF/Builder checks were rerun. No attempt was made to eliminate all vignetting. No global or local sag override, trim, overlap, aperture alteration or powered change was used. Frozen caps and source pixels are supplied.

Independent axial acceptance radius**41.268233mm** corresponds to actual admitted geometrical f/**1.209101**, consistent with f1.2 at one-decimal precision. Nominal paraxial f1.2 and the finite physical clipping are both reported. At f1.2,186/198 sampled axial stop-grid paths pass; at actual source/native edge88/198 pass. These discrete pupil-path counts are not area illumination, photographic EV or a T-number. All chiefs pass; f2.8/f8 comparison paths pass across the native field.

## Engineering receipts

Fresh main snapshot**1082aa0b5e9cd1a4f2db30aa8472819fe853d997**. Positive native geometry and independent10015-radius whole-solid checks: no trim, invalid body or overlap; minimum noncontact air0.100000mm; minimum sampled glass1.349536mm; maximum slope60.474063degrees. One fixed infinity pose; there is no zoom/focus interpolation to certify.

Eighteen field/aperture cases cover axis,0.3/0.5/0.7/native radius15.57mm and source8.895degree edge, at f1.2/2.8/8. **3187 accepted rays**,377physical cap rejections, zero unaimed chiefs. Independent analytic sphere/asphere intersections, normals and vector Snell replay: zero mismatch, max position7.78045e−13mm/direction5.3291e−15, all377rejections independently explained by first cap.

Reference MTF converges through40lp/mm for**15/15** field/aperture combinations within the engine's256grid ceiling. At retained plane, f1.2 center10/20/40lp/mm≈.96937/.92511/.87813; S35edge S≈.76476/.49752/.04821 and T≈.88822/.64679/.21319. **Weak high-frequency field performance is retained**, not refocused or tuned away. The received source patent provides geometry/focusing data, not a numerical field-MTF target. No measured factory MTF parity is asserted. Photopic requests return unsupported because high-Abbe glass lacks independent partial dispersion; no supplier identity or spectral data were invented.

Strict isolated TypeScript and exact exported TS/JSON object parity pass. Six current scoped regression suites,355tests pass. Full project suite and production build not run. A source-tarball metadata-generation attempt correctly failed its publication-date-diversity guard because git history is absent. For actual Builder testing only, five existing generated lookup metadata files from independently verified1ed main were reused; all1388lens-data files are byte-identical to fresh1082. No code guard was modified, no new catalog entry was registered. See runtime-proof.json. Actual desktop1440 and compact390 import, aperture control, disabled focus, exact JSON export and persisted reload are recorded in final Builder receipt. A transient closed browser context during an earlier compact reload is retained separately, not counted as a pass.

## Finite exclusion and custody

Source beta/EFL anchors .019/98.880,.062/97.122,.114/95.399 have no signed numerical focus gaps. Replayed inferred two-group travel with fixed final element solves those matrix anchors and near989.547mm, but its paraxial pupil ratio1.131 differs from independent designer1.27 at beta−.112. Moving the last element gives another inconsistent hypothesis. None is an authored focus station. Retail1m is context only; Builder focus is disabled. No extrapolation, nominal100mm forcing or fabricated near performance.

Fresh latest tree7420entries,29openPR heads/all1153changed filenames and281available archives76007members were screened. No exact MasterPrime100/patent or literal22-nonflat-radius sequence match found. Broad Sonnar100 hits are other Vario-Sonnar/SonyRX100 families; detailed receipts retained. Thirty-two dynamic-radius files, nested compressed assets and unreceived remote history are not exhaustively covered. One damaged historical ZIP is recorded. No absolute exhaustive-history claim.

The final ZIP is an owner-only Checkpoints staging artifact. Full remote byte equality, CRC and all member/source/replay hashes are verified separately after upload. Parent owns review and any later grouping or delivery. No public commits, PRs, merges, deployment or user delivery.

The unchanged parent SOURCE_matrix.py prints a legacy f1.3 iris diagnostic. That print is not used for the canonical aperture: preflight.py and the actual runtime derive f1.2 independently. No raw source/helper byte is corrected silently.

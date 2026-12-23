# Canon FD 85–300mm f/4.5 S.S.C. — provisional infinity

This is one reconstruction of the original 1974 FD f/4.5 S.S.C., distinct from the live FL 85–300mm f/5. Canon Camera Museum confirms 15 elements in 11 groups, eight diaphragm blades, 2.5 m minimum focus, a Series IX filter and a 94 × 243.5 mm body. The model uses a circular iris and does not claim measured factory performance.

## Sources and attribution

The canonical numeric source is JPS4932652A Example 1, with GB1418386A preserved as its counterpart. The parent visually inspected the original UK and JP scans and the exact Canon period brochure's two endpoint sections. Its verified source packet is Drive `1YlIuNZRm4teeDmJa_9l2XvZwBJGozp53`, 7,453,597 bytes, SHA-256 `9376f86c2858f9c0fe7efec3f1fbd262ebe22fe89edefe88a9818e69f88c3bfc`, 44 members / 43 hashes. Worker metadata matched, but the supplied raw-file download returned HTTP 403. No original pixels were recovered or independently inspected here; the explicitly authorized parent transcription was used without a retry or alternate transfer.

Parent endpoint registration gave E1 held-out errors of 3.904/4.155 px RMS, versus E2's slightly better 3.280/3.915 px. These schematic drawings cannot discriminate the exact example. The exact-model database attribution, topology and source consistency support provisional E1 identity, not a proven factory prescription. Current main, registry, open PR, live and known delivery checks found no exact FD equivalent. Generic historical ZIP reconciliation remains incomplete. No New FD optical alias is asserted.

## Source fidelity and zoom

All 26 radii, 15 index/Abbe pairs, thicknesses and three zoom anchors remain unchanged. JP supplies the last glass index 1.51633 / V64.15 omitted in UK, and middle D17 = 23.60195 mm instead of UK's 34.60195. The three variable gaps always total 94.76163 mm. BF remains 103.8441 mm and the film remains 273.47573 mm from the first vertex.

The independent matrix gives EFL 84.999998 / 232.833166 / 300.067809 mm and source-plane residuals −0.00616 / −6.30705 / −0.000024 µm. The isolated UK middle-gap control gives 208.713648 mm EFL and −20.312157 mm error at the fixed source film. Retaining the printed following BF as well would instead move the film 11 mm and give −31.312157 mm relative to that moved plane; both reference conventions are recorded.

The 512 native stations retain source indices 0, 333 and 511. A shape-preserving variator coordinate and the single positive-spacing compensator branch fit intermediate positions. Their target residual interpolates the signed residuals; it does not zero the middle error. These are inferred controls, not measured retail cams. A 1,026-state runtime sweep holds the film exactly fixed, has maximum residual 6.307055 µm and no geometry trim. No zoom extrapolation or finite focusing is enabled.

## Aperture and geometry estimates

The iris is estimated 3.8 mm after S20 in the signed 4.99 mm air gap. Its fixed radius, derived at wide f/4.5, is 13.36688306 mm. Calculated f-number stays 4.4997656–4.5000026 across zoom. No iris-diameter cam is invented.

Clear radii are unsigned estimates bounded by the 94 mm body and actual spherical intersections: front doublet 37.5 mm, front singlet 39.5, variator 19.2, compensator 23, and rear components 17 / 15 / 14.2 / 16.5 mm. Initial 19.5/14.5 mm estimates exceeded two default 90% air-gap guards; reducing them by 0.3 mm passes the default guards while retaining every axial f/4.5 sample. No cap was opened to force coverage. Radial checks of all authored states give 0.1 mm minimum separation, maximum air sag fraction 0.895016 and glass fraction 0.947192. No override, glass change, baffle or unsigned plate is used. Factory clear apertures and illumination remain unverified.

## Actual acceptance

Pinned main: `3a43ab6f9af1f39ef0b0c4a035e5da773755a62f`. Native validation, exact JSON/TS parity, strict TypeScript and 401 focused project tests pass. The JSON is 176,089 bytes with 512 stations. Genuine local desktop and compact Builder import, zoom operation, exact export and reload pass; finite focus is disabled. No public website import or repository changes occurred.

The optical sweep traces 78,408 samples at 66 zoom positions, three actual image heights and f/4.5/f/8. Of these, 73,862 pass and 4,546 clip at estimated rims: S6 1,746; S1 2,788; S10 8; S9 4. Every chief and axial sample passes. There are no unaimed, failed or unresolved rays. Full-frame radius 21.6333 mm is reached without trimming the field. Field calibration alone uses a cap-free chief; all reported transmission uses physical caps. Oversized initial calibration brackets were corrected in the diagnostic routine without changing the model.

Independent analytic sphere/vector-Snell replay matches all 3,293 retained accepted source-station rays within 3.533e−13 mm. Dense intermediate counts are actual traces; launch records are retained at the source stations. All 18 d-line MTF fields converge through 30 lp/mm without unresolved rays.

| Source station | Axis D80 f/4.5 | Corner D80 f/4.5 / f/8 | Corner MTF30 S/T f/4.5 | Corner MTF30 S/T f/8 | f/4.5 pupil passage |
|---|---:|---:|---|---|---|
| 85 mm | 5.97 µm | 66.62 / 20.31 µm | .504 / .273 | .817 / .438 | 72.7% |
| 232.83318 mm | 10.91 µm | 72.36 / 38.35 µm | .347 / .190 | .648 / .277 | 72.5% |
| 300.06782 mm | 2.37 µm | 63.73 / 26.31 µm | .219 / .108 | .588 / .274 | 61.3% |

D80 is geometric; MTF includes diffraction. These are simulated d-line results, not factory MTF parity. Sampled pupil passage is not illumination or T-stop. Weak corners and vignetting remain visible. Source curves and OEM pixels were not independently reopened after the transfer failure. Finite cams, exact manufacturing attribution, full spectral melts and retail transmission remain unsupported. Earlier Pentax artifacts and holds are untouched; the parent owns eventual group delivery.

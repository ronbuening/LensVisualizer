# Samsung NX 20–50mm f/3.5–5.6 ED / ED II — E6 reconstruction

**Provisional private integration candidate; all delivery remains held.** This is a versioned continuation of the existing hidden research model using the parent-verified US20120057246A1 Table 6. The original revised TS was not byte-recovered after a closed source-archive transport. Its expected SHA-256 is `9f525e129252db17fe44a70fea05df2b2d013d22d46df6ac7a95334bad8bffcf`; this new pair does not claim that identity. Earlier bytes remain in parent custody.

The signed powered radii, thicknesses, glass indices/Abbe numbers, S16 conic/polynomial, S12 iris position, all six infinity/near anchor gap rows, physical 2 mm camera cover and 1 mm rear air are preserved. There is no image-plane shift, geometry trim, gap override or nominal-endpoint scaling.

| Anchor | Calculated EFL mm | Signed f-number | Infinity residual µm | Near residual µm | Signed near object-to-image mm | Near magnification |
|---|---:|---:|---:|---:|---:|---:|
| 20.59 | 20.621824 | 3.54 | 35.794 | 37.772 | 284.984 | -0.087983 |
| 34.48 | 34.532658 | 4.60 | 46.432 | 51.979 | 281.721 | -0.148950 |
| 48.49 | 48.531933 | 5.78 | 47.731 | 58.689 | 285.573 | -0.210311 |

Near D0 = 200 mm is measured from the first surface, not the film. The three signed near poses increase D1 by 3.299 mm; only these anchors have source-certified finite conjugates. Intermediate focus/zoom states are labeled inferences. Near mid/tele corner D80 is about 61/82 µm wide open, and corner 40 lp/mm MTF can be low despite numerical convergence. This is not a factory-quality parity claim.

A 129-station inferred cam uses PCHIP D1/D4 and a bounded G3 D2/D3 compensation preserving their sum. Its maximum departure from the PCHIP G3 estimate is 0.932545 mm. All source anchors are exact, infinity EFL is monotonic, and 1,025 zoom × 5 focus scalar states have positive monotonic finite conjugates. Worst infinity residual is 47.758 µm; worst signed-200-mm near residual across the inferred zoom is 58.708 µm. No powered prescription or image plane is tuned.

The 2,193 native geometries require zero trimming. Independent radial clearance sampling (129 radial heights per interface) gives minimum overlapping air separation 0.220 mm and minimum glass edge thickness 0.670 mm. Default guards apply; no 97% override is used.

At the 14.175 mm APS-C corner, wide-open sampled pupil passage is 93/198, 123/198 and 128/198 at infinity W/M/T; at f/8 it is 198/198, 198/198 and 182/198. These are uniformly sampled stop cells including the chief, not illumination measurements. Near W/M/T corner passage is 75/198, 123/198 and 126/198 wide open, 166/198, 198/198 and 182/198 at f/8. Losses occur at explicitly estimated glass caps, including S1/S7/S13/S14. No caps were widened to force passage. All 150 chief rays pass; all 29,700 uncapped cells trace without failure. Independent analytic sphere/conic/polynomial intersections and vector Snell replay match 26,720 accepted rays to < 4.5e-13 mm terminal position and < 6.9e-15 direction. The source angular fields were separately tested and retained; no field trimming or correction map is applied.

All 72 native MTF fields converge at 0/10/20/40 lp/mm (maximum grid 128, permitted 256), covering nine infinity zooms and three signed near anchors, axis/half/corner, wide open and f/8. These reference d-line calculations do not establish polychromatic manufacturing-glass or OEM MTF parity. Strict TypeScript passes; seven scoped current-main suites pass 553 tests. Actual localhost Lens Builder desktop 1440 px and compact 390 px import, nonzero zoom and focus operation, exact JSON export and reload all pass. Canonical JSON/TS equality and physical parity with the tested diagnostic are asserted.

Identity remains provisional: service architecture and eight shared ED/ED II optical assembly part numbers corroborate the family, not exact radii or manufacturing identity. No exact factory optical section is recovered. Figure-derived clear radii are estimates (L1 chosen 12.9 mm within parent drawing estimate 13.1 ± 0.2). Iris radius follows signed f-number at the signed stop. No calibrated retail minimum focus or continuous mechanical cam is claimed.

Current pinned main `49a5279c93c5501d443059ca385098a0f24f1ba1`, exact open PR queries and live catalog have no target. Ninety-six available local ZIP inventories contain only older NX16 comparison references, not a delivered NX20–50 pair. Paginated November7–8 history explicitly describes conditional/research files and no finished release. A complete byte-level reconciliation of all generic historical Drive ZIPs remains unavailable, so this is a recovery continuation, not a new-discovery count.

Source access is transparent: parent visually checked original PDF pages31–32 and supplied the literal table. Worker inspected matching public Google Patents HTML Table6 and authors, not a locally recovered original PDF. The direct original PDF returned403 and the recovery ZIP raw fetch Transport closed; neither was retried. Parent source checkpoint `1PgWnRxQRwHPkXFCY2pQdjRd1w3vYV7SX` (8,280,383 bytes; SHA-256 `64acd23331151779aa8ce6bb2a313160b982bdbb62b396e6ff5679817a66fbcd`) remains separately available for original binary evidence.

Sources: https://patents.google.com/patent/US20120057246A1/en ; original https://patentimages.storage.googleapis.com/fa/74/09/219aff2e46953e/US20120057246A1.pdf ; first-generation service https://nxfiles.ydns.eu/files/Lens/Service-Manual/XL1015_SM_ENG_121017_20-50mm.pdf . Service/EDII part-number conclusions are parent evidence, not newly inspected worker drawings.

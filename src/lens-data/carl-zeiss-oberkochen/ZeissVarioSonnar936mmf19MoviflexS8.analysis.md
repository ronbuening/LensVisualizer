# Carl Zeiss Vario-Sonnar Moviflex S8 9–36 mm f/1.9

Scoped provisional **infinity-only** reconstruction of the sole numeric example in US3464763A. The canonical model is `MoviflexS8_bestfocus`: signed powered rows, all native e-line glasses, the explicit 5 mm prism and all five signed zoom anchors are unchanged. Iris, clear radii and intermediate zoom positions are estimates. This is not an independently certified factory prescription, transmission measurement or finite-focus model.

## Source and production comparison

Parent independently reread the original scan pages 3–4 and transmitted the full literal table. This worker independently reproduced its first-order results, but did not download or visually inspect those original pages. The original source packet remains in parent custody at Drive `1r4AvyRtBWvFm98HvWeW1seJt7YwDO8bV`, 7,085,971 bytes, SHA-256 `37814deb41868922b84013d3d820e36df17a2d03be691b4f4a5cffc3100d3571`. Its failed worker raw read returned Transport closed and was not retried. The public original text and exact period factory brochure text were readable.

Parent's independently measured original production cutaway favors wide: 144 local held-out contour samples gave 1.265 px RMS. Using the transmitted 24 axial coordinates and the parent's fixed 4.82518 px/mm, x=14 registration reproduces **1.9005 px RMS**. A separate endpoint-only fit to the rounded transmitted coordinates gives 2.0354 px over all 24, or **2.1259 px over 22 held-out** points. The other states are decisively worse. These are recomputations of parent-measured coordinates, not fresh pixel measurements. The original source Figure 1 depicts 20.2 mm; the production drawing matches wide instead.

The model contains thirteen material bodies, including a plane-parallel representation of the transmitted path through the beam prism, and two cemented pairs. No viewfinder reflected branch, moving conversion filter, coating loss or shutter mechanism is invented. All thirteen `ne/νe` pairs use `indexReference: "e"`; reference MTF is monochromatic at the native reference line, not claimed factory polychromatic MTF.

## Literal and inferred image planes

| Signed f (mm) | Computed EFL (mm) | Computed paraxial BF (mm) | Literal-plane real f/1.9 MTF best shift (µm) |
|---:|---:|---:|---:|
|9.3|9.3281027|15.2684538|+37.434|
|13.2|13.2120485|15.2599341|+33.866|
|20.2|20.1884896|15.2560561|+38.070|
|26.2|26.2123129|15.2558070|+40.920|
|35.4|35.3978809|15.2583228|+38.626|

The patent explicitly defines its 15.2 mm as rear lens to image, so no alternate mount or prism datum is assumed. Body R1=112.200 and claim R1=112.220 remain separate source variants; the latter changes BF by only 0.109–1.576 µm and cannot explain the offset.

The canonical **inferred fixed rear-vertex-to-film distance is 15.238 mm**, close to the five wide-open real-MTF best planes, all of which round to the printed one-decimal 15.2. This is evidence for a normal rounded real-focus convention, not proof of an erratum. It is not the paraxial plane. Literal 15.2 and wide-anchored paraxial 15.2684538 models remain separate diagnostics. No powered geometry was changed. At f/5.6 the real axial optimum is slightly farther back; no aperture-dependent film movement is authored. The app's automatic MTF focus mode can independently choose its own best focus; archived results explicitly request the authored plane.

## Cam, aperture and physical geometry

The five signed `(D6,D11,D13)` triples are exact. Their sum remains 35.195 mm, keeping the outer groups and rear registration fixed. A 129-station shape-preserving D6 track plus a local D11/D13 focus compensation supplies explicitly inferred intermediate positions. The largest adjustment from direct shape-preserving gap interpolation is 0.142323 mm. A 1,025-state independent scalar sweep is monotonic in EFL, with positive air/glass geometry. Minimum axial air is the signed 0.05 mm; minimum glass thickness is 0.8 mm. Native geometry checks show zero trimming at every authored station; no geometry override was used.

The iris is estimated 1 mm after the prism rear face, 3 mm before source S18, within the signed 4 mm gap. Its radius is derived from f/1.9, rather than copied from another model. Calculated working cone f-number at the five anchors is 1.8968–1.8980; axial passage is 198/198. Clear radii are physical-geometry/ray-envelope estimates, not measured production edges. Initial smaller guesses clipped chief rays and are preserved as comparison inputs; they were not presented as factory apertures. The final estimates preserve native corner chief rays, retain real edge falloff and pass the default guard. ±0.5 mm iris shifts and ±0.1 mm rim sensitivity cases remain geometry-valid and pass the native corner chiefs at all five anchors, while pupil passage changes substantially. They are diagnostics, not alternate factory stops.

## Optical and application validation

Native Super-8 is 5.79×4.01 mm, diagonal 7.0430 mm / radius 3.521512 mm. The source's 7.2 mm diagonal is retained separately, not forced to a still-camera field. Dense ray cases cover 65 zoom positions, two apertures and three field fractions: 77,220 rays, 66,783 accepted. All axial bundles pass. The helper's largest chief field sometimes stops slightly inside the 3.6 mm source radius; its minimum attained corner height is 3.540169 mm, still beyond the native corner. Explicit native-corner MTF tests independently target 3.5215 mm at every anchor. No native field was trimmed to obtain a pass.

The source-edge helper cases pass roughly 45–59% of sampled pupil area wide open at the anchors. This is an estimated stop-area passage fraction, **not measured relative illumination** and not verification of the brochure's qualitative illumination language. Exact source-edge chiefs and production illumination remain aperture-evidence limitations.

At the fixed inferred plane, axial D80 is 6.43–11.19 µm over the dense wide-open zoom sample, versus 22.44–29.32 µm at the literal plane. The literal-plus-candidate independent analytic sphere/plane/vector-Snell replay agrees with **all 71,904 accepted rays**, maximum position error 9.60e-14 mm. Seven native noBracket failures occur only after an independently found physical cap exclusion; none is an unexplained accepted-beam failure.

All 30 candidate source-reference MTF field/aperture cases converge through 50 lp/mm, plus all 10 explicit native-corner cases. Wide-open axial 30 lp/mm is approximately 0.79–0.85; source-edge sagittal/tangential values fall to about 0.51/0.29 at tele. These are model calculations, not reproduced factory curves.

Strict TypeScript, exact canonical JSON/TS parity, all signed rows/anchors/e-line tags and 401 scoped regressions pass. Real local desktop (1440 px) and compact (390 px) Lens Builder imports, zoom 0/0.5/1 with changed SVG geometry, exact JSON exports and reload identity pass. The existing UI exposes a redundant focus slider because the zoom gaps have duplicate infinity columns; it authors no finite optical movement. No retail 4 ft focus behavior is simulated.

## Remaining qualifications

Exact factory melts, iris/cap dimensions, transmission/illumination, finite focus and independent production MTF are unverified. Parent source/contour custody is explicit; no original packet recovery is claimed. Current main/live/open PR and known local archive checks found no exact authored duplicate, but all remote generic ZIP contents and historical room deliveries were not exhaustively read. This is eligible only as a transparently scoped private provisional infinity candidate, not a public-release or exact-retail claim.

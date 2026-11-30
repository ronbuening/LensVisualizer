# Canon EF 50mm f/1.8 AFD (March 1987) — private draft

## Disposition and identity
Native geometry/import/trace checks pass within the documented scope. This is a production-correlated **draft**, not a claim of factory-exact clear apertures, calibrated illumination or release approval. Original 1987 AFD only; not 1990 II, STM, FD or RF. There is one canonical native input. Two other image-plane inputs are diagnostic controls, not additional catalog lenses. No external upload, repository/catalog edit, commit, PR or publication was made.

Parent's independent factory V-1 comparison selects examined JP H05-039284 B2 Example 1: signed 35.22 mm optical stack equals the exact original service sheet. At one scale based on OEM 37.8 mm back focus (173/37.8 px/mm), axial RMS for Examples 1/2/3/4 is 0.236/1.174/0.605/0.828 px; orthogonal contour hold-outs 0.368/1.505/0.728/0.956 px. These are parent-verified comparisons, not a fresh local overlay. The primary PDF/service original are not bundled or falsely claimed inspected locally.

## Sources and custody
- Examined J-PlatPat seven-page publication, native pp3–4 Example 1: https://www.j-platpat.inpit.go.jp/gazette_work2/domestic/B/405039000/405039200/405039280/405039284/E06DC84D2637CB4DDB6D1EFF5BC7F31FA2ED26011F85ED04742527C7C4B5254F/JPB%201993039284-000000.pdf
- Original application JP S60-228428; A publication JPS6287922A; inventor native name 田中常文. Romanization is not established here, so native authors[] is empty rather than fabricated. Canon assignee is recorded. Author's native name remains in literal-source.json.
- Canon exact original service, V-1/V-2, physical PDF31/32: https://allphotolenses.com/public/files/pdfs/1dfd26774a1de05523441b71f0cd7c5d.pdf
- Canon exact model: https://global.canon/ja/c-museum/product/ef259.html (locally web-read: March1987, six/five, five blades, min f22, .45m, .15x,52mm filter).

Official patent web fetch was inaccessible; the single direct attempt returned proxy403 and was not retried. Parent then supplied the full visually audited signed rows. The earlier Drive research intake was read-only history, not model input and did not contain this prescription. literal-source.json is the exact source transcription plus clearly separate attestations.

## Literal optics and references
All eleven signed spherical radii and ten intersurface distances, six n_d/V_d pairs and media assignments are preserved in mm, with no focal scaling or retune. R8 is the cement interface. Sum R1-to-R11 track=35.22mm.

Independent reduced-angle ABCD gives EFL51.568349515mm and Gaussian BFL37.929529615mm. Patent heading f51.6, F/1.85,2omega45.5deg,BFL38.81mm is retained as printed. OEM service drawing says37.8mm. The three planes are not conflated:

| Reference | Last vertex to plane | Relative to calculated Gaussian |
|---|---:|---:|
| Native operating plane, calculated |37.929529615mm|0|
| Service V-1 reference |37.8mm|-0.129529615mm|
| Patent heading, unresolved |38.81mm|+0.880470385mm|

No evidence here resolves the header discrepancy. Nor does real-ray best focus alone reconcile the OEM datum: f/1.85 axial best-RMS shift is approximately -0.028559mm from Gaussian, still +0.100971mm behind37.8. It is not legitimate to label all0.129530mm as a simple Gaussian/best-focus equivalence.

At 812 equal-stop-area axial samples, geometric d-line D80 at source f1.85 is26.674um at the derived plane,58.251um at OEM,453.353um at the printed-header plane. At f2.8 those are23.405/19.156/312.708um; at f8,1.555/13.153/101.534um. There is no uniformly best plane across aperture/field. Retain the stable, explicitly calculated Gaussian running reference and both fixed controls; no hidden per-field/aperture refocus. Per-bundle best-RMS diagnostics in validation.json are comparisons only.

## Aperture and clear radii
Native wide-open f/1.85 follows the signed design; title/catalog retain marketed f/1.8. This distinction is visible in metadata and analysis. Tests of a wider f1.8 iris are retained separately, not mislabeled as a certified retail opening. In the first default rim estimate f1.8 lost a small axial ring at R4; a diagnostic R4-only enlargement moved first clipping to R5, proving it would require paired rim/guard reconsideration. No such source-unsupported enlargement or allowance is adopted merely to advertise full f1.8 transmission.

The estimated iris lies54% through signed D6=11.70mm: R6+6.318mm, R1-coordinate19.888mm, remainder5.382mm to R7. This is an art-based estimate, not a numerical patent stop. Derived physical radius9.707120532mm at f1.85 corresponds to a paraxial entrance-pupil diameter27.874783522mm. Neither diameter was measured on a factory lens. Iris remains the same physical opening with focus. Exact axial marginal geometric 1/(2NA) is about1.84655 at infinity,1.95355 at model midpoint and2.09652 at nearest state; these are ray-cone diagnostics, not factory marked/photometric f-stops.

Estimated optical semi-diameters R1–11 are [16,16,14,11.5,11.5,11.5,11.5,13,13,14,14]mm. They are heuristic caps, not factory bores. Default guards pass, independent co-radial minimum0.092358641mm, zero render trim, no per-model/global override, no baffles. No cap has been altered to conceal a signed optical gap or force edge pass.

## Focus and fixed film
Factory V-2 documents whole-unit extension7.62mm, .45m and .15x. With the chosen derived reference, literal matrix plus7.62mm gives object-to-front371.838892mm, object-to-film452.608422mm, m=-.147765055. This is distinct from rounded retail450mm and0.15x. With the service37.8 reference, that same extension instead gives458.513812mm/m=-.145253250; both are retained independently.

The camera film coordinate is fixed at R1(infinity)+73.149529615mm. At extension e, front vertex is -e, last35.22-e, sensor unchanged. Native coordinates reset the front vertex and increase only the terminal gap by e: an equivalent coordinate choice, not sensor travel. Every signed internal gap and estimated stop/rim is unchanged.

Two endpoints alone lead to focus-label interpolation residual. Final input uses33 calculated rigid-unit conjugate keyframes, not33 factory measurements. They solve the same optical prescription at the inverse-distance labels, keep zero and7.62mm endpoints exact, and are monotonic with no internal group motion or collision. Native piecewise-linear interpolation over256 tested positions has worst Gaussian image residual0.000839919mm. No measured motor/helicoid cam, focus breathing specification or unsupported closer endpoint is claimed. Real rays were checked at infinity, model0.905216843m midpoint and nearest0.452608422m. These derived intermediate positions are explicitly labeled.

## Fields and real-ray scope
24x36 format is retained. Direct chief aim solves the actual corner radius sqrt(18^2+12^2)=21.633307653mm, requiring infinity angle23.1302835deg; signed22.75deg is tested separately rather than cropped or called the full frame. Positive and negative corners were checked. Finite fields aim an actual object height to that same fixed-plane image radius; no ideal rectilinear substitution.

65 field/aperture/focus cases use208 samples each;9 plane controls use812 each:20828 ray evaluations. All transmitted points agree with independent spherical intersection/vector Snell within7.17e-14mm. No unaimed/unexplained numerical failure or internal blocked pupil hole in the sampled lattices.302 raw native failed traces in the field tests were explicitly marked blocked-before-launch by the aimer; independent intersections place them outside the same front clear cap. Their raw counts remain recorded and are categorized as physical cap losses, never silently dropped or claimed transmitted.

At source f1.85 center/70%-radius/corner retained equal-stop-area weights are1.000/0.750/0.471 at infinity,1.000/0.788/0.519 at midpoint,1.000/0.817/0.596 nearest. These are model-dependent geometric pupil fractions, not measured illumination or relative exposure. Corner D80 at fixed native plane is approximately244.8um infinity,164.8um midpoint,155.4um nearest; center25.96/49.18/65.23um. Wide-open full-field performance is materially limited. At sampled f5.6,8,22 pupils clear at all tested fields; this does not certify real barrel transmission. No diffraction, broadband, measured factory MTF or bokeh-blade calibration claim.

## Native checks and reproduction
Exact code pin d5022ae86df553f0706bdc1180bed11114ffff3e, isolated checkout. Strict standalone TS, validateDraft, JSON parse/export/storage restore and exact signed-row assertions pass. All1251 catalog data modules imported for signed/global-scale radius-sequence dedup; no match. Exact main aliases/patent and checked open PR searches negative. Parent supplied live/private negative evidence; not an exhaustive extraction of every inaccessible historical ZIP.

Fresh desktop1440x1100 and compact390x844 local unmodified LensBuilderPage on127.0.0.1:5176 passed JSON import, export-object equality, reload persistence, focus0/.5/1, aperture min/max, actual SVG changes, no NaN/errors/overflow/external requests. This is headless Chromium local entry-path QA, not a physical phone or public-site upload. No repo app/source files modified. Two clean CLI replays are hash compared in REPLAY_RECEIPT.json.

Commands from checkpoint root, with exact repo linked as ./repo and dependencies installed/linked:

```sh
python source-first-order.py
python build.py
node --import ./repo/scripts/ts-js-specifier-hook-register.mjs verify.mjs
node --import ./repo/scripts/ts-js-specifier-hook-register.mjs aperture-witness.mjs
python replay.py
```

Browser harness/replay under browser/. Integration copy uses confirmed ../../types/lensDataV2.js import for src/lens-data/canon/ placement; object/JSON is identical to standalone input. Only the canonical CanonEF50mmf18AFD pair represents the candidate. Diagnostic plane controls and wider retail-opening reference belong in evidence, not a second catalog entry. No external delivery/upload authorized or performed.

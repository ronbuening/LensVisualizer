# smc Pentax 67 55mm F4, late 8/7 — provisional infinity candidate

The sole canonical model is `model/Pentax67_55f4_Late_E3_InferredIris090_INFINITY.import.json` with its exact TS export. This is a provisional patent-based infinity integration candidate under the approved database-attribution fallback, not independently established exact retail optics or measured illumination. The earlier nine-element/eight-group 55/4 is excluded. No finite or floating-focus state is active.

## Source fidelity and identity

Original US4660940A Example3 (PDFp12) and claim6 (p15) visually agree. All15 signed interfaces, glass nd/Vd, thicknesses and air separations are retained at exactly0.55 scale from normalizedf100. R14 is plane; the shared R12 interface retains both glasses. Computed EFL54.999915523mm, optical stack80.09705mm and paraxial BF75.005609852mm. BF is derived, not printed and not the84.95mm mount flange register. No image-plane shift or powered geometry tuning was applied.

Original Ricoh67II catalog p6 confirms the late lens8elements/7groups,78°,0.35m,77mm filter,92.5×78.5mm/725g. The period1990catalog confirms8/7 but gives75° and72.5mm; that unresolved source difference is retained. No exact production optical section was recovered. E1/E2 are also plausible8/7 designs; PtP's exact E3 attribution supports provisional scope only.

Parent source packet1VvNJYFWhLMvmKSIpY3k0MpTWFWdZFt-Z was actually downloaded and verified:4,012,431bytes; SHA256aed950a9f18d13394bc2eab27f82d4ff28a1f2f2d2b3d9972ec1e9ec6b8bd4c6;13unique members/12payload hashes and CRC pass. Original fullUS scan, relevant unaltered source renders and an extracted original OEM catalog spread are included here. The complete original maker PDFs remain unchanged in that owner-private source checkpoint; SOURCE_PACKET_REFERENCE records all original hashes and custody without duplicating the full catalog.

## Iris inference: new joint source constraint

The parent0.55D10 iris hypothesis matches approximate Fig6 distortion, but its edge astigmatism shifts+0.855/+1.194mm do not match the printed source curves. It is preserved in diagnostics. A bounded seat sweep within the same20.647mm source air gap used the source sagittal/tangential curves as an additional constraint; all glass and source separations stayed fixed.

Selected representative seat:0.90D10,18.5823mm behindS10,2.0647mm beforeS11; globalz63.9463mm. Source astigmatism calibration: originalp4.png,±1normalized-mm ticksx730/814,42px/normalizedmm, physicalscale0.55; tilted zero axis and raw solid/dashed samples retained. Four tan-field-height samples have approximate3px horizontal and8px vertical uncertainty; edge curves turn sharply. Independent differential Snell estimates agree with native parabasal focus calculations. Joint S/T RMS source differences:0.55seat0.586mm;0.85seat0.051mm;0.90seat0.040mm;0.95seat0.056mm. Thus0.85–0.95 is a supported region, not a uniquely measured factory seat. Approximate distortion RMS is0.111percentage points at0.90 versus0.093 at0.55, within coarse digitization uncertainty. Source-native edge distortion−1.4475%; spherical longitudinal shifts at incoming-pupil fractions.25/.5/.75/1 are−0.02685/−0.09900/−0.17246/−0.05912mm, independently reproducing the source-based scalar calculation.

App ordinary-prime aperture convention derives physical stop radius9.731238794mm for first-order entrance-pupil radius6.707306771mm and signedf/4.1. This is not an authored factory opening. The parent's earlier10.5844mm estimate used a real marginal ray at the earlier0.55seat; at0.90 that real-marginal construction gives9.9612mm. These pupil-aberration/convention differences are disclosed rather than silently authoring an unsigned diameter or forcing marketedf/4.

## Geometry and field

All SDs are estimates from patent Fig5 and normal physical checks, not certified production apertures: [32,32,25.5,18.1,20.5,20.5,20,20,20,20,11,11,11,10.5,10.5]mm in original surface order. S4 has an opaque rim extension to25.5mm to separate the shorter powered face from the drawn outer bevel. No optical opening is increased by the extension. No gap-sag/rim-angle override, hidden trim, invented plate or field trim is used. Independently sampled physical clearances are positive; smallest axial air gap0.1947mm.

The signed native field remains76.8° (half38.4°), distinct from retail78° and the actual55×70mm corner. At38.4°, chief image radius42.9614mm; at39°,43.9585mm. The actual frame radius44.511234537mm is reached at39.324510484°. The latter is an explicitly tested extension beyond the patent field, not proof of a retail angle specification. Metadata preserves signed native field; the catalog frame remains55×70.

68angles through39.6° ×2apertures ×198stop-area samples =26,928rays.24,704pass;2,224clip at inferred physical caps; zero failed/unaimed rays and all136chiefs pass. Every accepted ray is independently replayed using analytic signed sphere/plane intersections and vector Snell: max position difference1.053e-13mm, no mismatches. No unresolved in-beam loss is concealed.

At native38.4°: passage86/198 atf/4.1 and166/198 atf/8; geometricD80 axis/edge34.12/195.18µm atf/4.1 and9.09/45.44µm atf/8. At the exact55×70corner:71/198 and151/198 passage; D80196.32µm and61.47µm. These are sampled pupil passage and geometric spots, not radiometric illumination or factory performance. Wide-open corners are weak and the estimates must remain visible during integration review.

All six native d-line diffraction MTF field/aperture calculations converge with zero unresolved rays, including the actual44.511mm corner. At30lp/mm axis/corner S/T: f/4.1 axis0.213,corner0.059/0.089; f/8 axis0.782,corner0.119/0.147. No best-focus optimization or claim of factory polychromatic MTF parity; source C/g curves require measured dispersion beyond the printed nd/Vd.

## Acceptance and provenance limits

Pinned fresh main6cec6adfc73b8d043c9410eacb05a3fa26068efb. StrictTS, exactJSON/TS parity and401focused tests pass, including rerun after the iris inference changed. Genuine local Builder1440desktop and390compact import/exact export/reload pass, with focus disabled. No public site import or repository changes.

Current main/registry, openPR patent/variant query and live catalog had no exact model.146available localZIPs/38,417small textual members were checked; the only two patent-number hits were accidental digits inside an unrelated floating-point number, not lens records. A prior Pentax survey is discovery-only and parent records Nov18 family research with no E3 build. Generic remote archive/delivery reconciliation is not exhaustive. Parent separately confirmed Nikkor105f1.8 E4 was already delivered in legacyBatch6: that prior checkpoint is revalidation only and excluded from new-lens counts.

## Integration checklist

Retain nativef/4.1,76.8° and exact scaled source geometry. Keep iris0.90 explicitly inferred and retain0.55 comparison; do not describe it as factory positioning. Keep SDs/opaque bevel estimated, weak corner contrast and vignette visible, and native-versus-frame field distinction. Do not activate retail0.35m floating focus without new numeric evidence. Do not infer a Macro/earlier nine-element alias or exact production selection from this family alone. No standalone user delivery or public release authorized.

Primary sources: https://patents.google.com/patent/US4660940A/en ; https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4660940 ; https://www.ricoh-imaging.co.jp/japan/products/catalog/pdf/67ii.pdf .

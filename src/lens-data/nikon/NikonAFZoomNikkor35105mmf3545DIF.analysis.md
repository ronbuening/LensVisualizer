# Nikon AF Zoom-Nikkor35–105mm f/3.5–4.5D IF — service-rim private candidate v2

Status: suitable as a clearly labeled private implementation candidate. No public release, batch qualification or exact retail illumination claim. The former collapsed wide-corner coverage was predominantly a poor inferred r6 clear radius; it is not reproduced by the service-derived estimates. Field passage is now consistent with ordinary aperture vignetting, rather than a missing chief or solver hole. The stated-angle versus actual image-height discrepancy below remains an explicit production-correlation limitation.

## What changed and what stayed fixed

The original v1 archive remains byte-identical, including its held status and conservative caps. This separate v2 retains every signed/corrected radius, glass nd/V, asphere coefficient, glass thickness and source zoom/near row. It retains all81×33 inferred compensation rows byte-for-byte in the gap arrays; no image-plane or optical retuning occurred. r19 remains an omitted unpowered air reference with d18+d19 combined, not an aperture. Iris remains signed r13, one millimetre before r14, nominal service diameter16.60mm.

The parent independently measured both sides of Nikon JAA74851 F1, wide, with the existing17.261nativepx/mm scale. Those smaller visible per-face edge radii are preserved in measured-rims.json. These are glass/seat drawing edges, not certified clear apertures or mechanical blanks. This executor still cannot see the parent shared source folder; the numerical handoff is the measurement provenance, not a locally inspected image. Prior source links and original transcription/correction audit are retained.

## Geometry and bevel interpretation

Treating all measured edges as full, co-radial spherical optical faces is invalid. At the shared8.76mm radius r7/r8 consumes5.053055mm of the5.10mm air gap (99.08%, only .046945mm remaining). At11.31mm r23/r24 consumes2.470060mm of its2.40mm gap: an actual .070060mm intersection. This is direct evidence that drawn edges cannot all be interpreted as symmetric clear spherical caps.

Two separately named estimates were tested:

| Estimate | r7 clear radius | r24 clear radius | gapSagFrac | Native geometry |
|---|---:|---:|---:|---|
| DefaultGuard_ClearCaps |8.39mm|10.67mm|default .90|PASS|
| Selected bounded estimate |8.62mm|10.96mm|.957|PASS|

The selected radii differ from the smaller visible edges by−.14 and−.35mm, respectively, within the supplied uncertain-edge sensitivity. The default guard was tried first; it requires a .64mm inset at r24. A .95 guard cannot accept the10.96mm cap; its exact required intrusion fraction is .9566628, hence the smallest rounded passing stage .957, below the standing .97 ceiling. This is documented geometry allowance, not a waiver of physical intersection. Selected r7/r8 and r23/r24 physical clearances are .228759/.104009mm; the minimum over the sampled complete assembly is .100000mm (signed r21–r22 on-axis air gap). No negative clearance or hidden field trim. Bevel dimensions are not claimed measured. Every other selected clear radius is the supplied smaller visible-edge estimate.

## Field definitions and comparison

193 approximately area-uniform physical stop samples; d-line exact Snell/sag. Infinity field is an object-side angle. Actual full-frame corner is solved by chief intercept to radius21.63330765mm on the fixed signed image plane, not a forced ideal f·tan angle. At finite states an object point is solved at the declared object-to-image distance to the same actual image radius. A sampled pupil fraction is not measured illumination or an MTF value.

| Model | Wide official31° | Wide actual corner32.17348° | Tele official11°40′ | Tele actual corner11.43843° |
|---|---:|---:|---:|---:|
|old-baseline|19/193|8/193|106/193|112/193|
|old-relief|94/193|81/193|112/193|120/193|
|service-default|102/193|94/193|124/193|126/193|
|service-bounded|116/193|108/193|124/193|126/193|

Old baseline chief is clipped at r6 at the wide edge; the new service estimates pass it. Selected official wide first rejects42 samples at r7,16 at r20,11 at r16,4 each at r18/r21. At the actual wide corner:35 r7,18 r20,13 r1,13 r16,4 r18 and2 r21. Tele official rejects31 before-stop rays at r1 and38 further rays at r1/r3/r4/r16/r18/r20/r21. All are explicitly classified, not discarded from the denominator. There are no unaimed samples in the selected model; blocked before-stop samples are physical estimated-aperture outcomes, distinct from convergence failure.

Official62° wide maps to a chief image diameter41.367628mm, less than43.266615mm full-frame diagonal. Actual diagonal requires64.346959° total. Official23°20′ tele maps to44.239590mm, beyond the diagonal, which requires22.876855°. The optics were not rescaled to erase this difference. Native default rectilinear field framing and a distortion-corrected real image-height target are distinct. Full camera diagonal is physically traced in this audit, including the slightly larger wide angle; the claimed exact retail field-angle mapping remains unverified.

## Aperture, focus and uncertainty checks

| Endpoint / field | Service open | f/5.6 | f/8 |
|---|---:|---:|---:|
|Wide official|116/193|184/193|193/193|
|Wide actual diagonal|108/193|176/193|193/193|
|Wide .85m actual diagonal|98/193|164/193|190/193|
|Tele official|124/193|160/193|182/193|
|Tele actual diagonal|126/193|162/193|186/193|
|Tele .85m actual diagonal|132/193|168/193|193/193|

The service iris yields nominal infinity f/3.52333–4.49936. A separate8.12mm iris-radius comparison yieldsf/3.60144–4.59910, close to the patent headerf/3.6–4.6, and changes official-edge passage116→118 wide /124→128 tele; the small aperture convention difference does not explain the old collapsed wide pupil. Iris location was not moved. f/5.6/f/8 are commanded settings relative to the same physical stop, not claimed finite working f-numbers.

Uncertain edge sensitivity uses all other service edges ±.20 and±.35mm, retaining physically safe r7/r24 upper caps rather than tracing overlapping glass. Official wide passage spans92–122/193; tele112–130/193. Actual wide diagonal81–112/193; tele122–136/193. This bounds a model estimate; it is not manufacturing tolerance. The selected comparison transmits108/193 at the actual wide corner and126/193 tele. Full-pupil support is not required to model ordinary edge falloff, and no zero-support or blocked-chief region was found. The counts do not certify production illumination.

The wider service aperture admits more aberrated rays, so smaller D80 from the old heavily clipped model is not evidence of better optical performance. Selected official-edge D80 is216.5/173.3µm wide/tele at service-open, improving69.1/126.4 atf/5.6 and18.2/71.6 atf/8. Actual-corner D80 is261.2/162.6µm open,71.5/119.9 atf/5.6 and25.3/67.2 atf/8. Axis D80 remains exactly the source-baseline values54.76→26.66µm across infinity zoom; all axis pupil samples pass. No sensor shift or signed optical adjustment was made to improve these numbers. The patent field/spot curves have not been independently digitized here, so these are modeled results, not a claimed numerical patent-plot match.

## Native and independent validation

Independent vector Snell/sag replay agrees on 31897 selected transmitted rays, largest coordinate difference 9.61e-12mm, with zero accepted-ray classification disagreements. No selected cap-free aimed-ray failures occurred. Default/old estimates did produce a few cap-free noBracket failures at the farther wide actual-diagonal field; they were already physically clipped in those estimates and are separately logged, not hidden.

A bounded continuous check covers17 zoom values ×3 focus values (infinity, reciprocal halfway1.7m, near.85m) ×axis/actual-diagonal =102 fields. All axis counts193/193, minimum edge98/193, every chief passes, all51 inverse field solves converge and no unaimed sample occurs. This tests the actual native interpolation, not just source rows. Previous33,345-position first-order replay remains applicable because gaps/glasses/aspheres are identical; worst7.58046µm is the preserved signed tele near residual. No new retail cam is inferred beyond the already labeled calculated rows.

Fresh strict candidate TypeScript passes. Six scoped suites rerun on pin cb07bde04991d90b24877dec2dc2651ec6301f87:578 tests pass. The source-anchor and81×33 motion models remain source-identified; no engine, registry, catalog or public code change. Desktop1440×1000 and compact390×844 local Lens Builder import, byte-exact JSON export, reload, reset and re-import pass with no page errors. A transient local-server shutdown interrupted an initial browser replay; restarting the same private entry point resolved it without model/app changes. Full corpus/regression suite was not run.

## Recommendation and remaining limits

The geometry and field-support blocker from the old estimated caps is resolved for a labeled private implementation candidate. Ordinary estimated-aperture edge vignetting remains visible and is not a numerical beam hole. This is not a claim of exact factory clear apertures, measured illumination, exact retail field angles, measured MTF or the physical retail focus cam. Retain the field-angle discrepancy, clear-cap/bevel assumptions, .957 rule and inherited source-correction audit in review. Parent decides any batch eligibility; nothing is published or delivered here. No requirement for laboratory illumination data is imposed.

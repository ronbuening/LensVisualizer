# Pentax DA★ 60–250 mm f/4 ED [IF] SDM — provisional Example 1 representative

This is an infinity-only, patent-derived production-associated representative, not a verified retail prescription. It preserves US7489452B2 Example1's signed spherical radii, thicknesses, glasses, three zoom anchors, iris position and image-plane distances. Nominal60–250/f4 labels are marketing context: supported signed anchors are61.50/129.98/242.22mm at f/4.1; there is no extrapolation to250mm or forced f/4 aperture.

## Source and production evidence

Original patent PDFp17 and Fig1p2 were independently inspected in the new source packet; original PDF, rendered pages, exact OEM section and original transcriptions are included unchanged. Construction15/13 and low-dispersion L2/L8 agree with the maker. Endpoint/S7 registration gives17 held-out axial marks E1 RMS2.545px vs E2 8.313px. A new66-point off-axis local screen gives E1 2.484px vs E2 8.353px. The low-resolution drawing retains meaningful differences at S20/S21, up to7.63px off-axis; optical surfaces were not moved to hide these. This supports a provisional association and discriminates E2, not exact manufacturing identity. See provenance.md for custody and limitations.

## Source geometry, aperture and registration

The signed stop is1.00mm before S14. D13 is split into D13−1.00, a zero-thickness iris and1.00mm to S14. Its paraxial f/4.1 radii are13.370663/15.172302/16.369415mm. No stop relocation. Surface clear semi-diameters are explicitly estimated from Figure1, OEM outlines and on-axis ray envelopes; they are not published factory apertures. See rim-basis.json and guard-sensitivity.json for all values.

The tightest interface is S17→S18: signed vertex gap2.20mm, common estimated rim17.3mm, sag intrusion2.082775mm and physical clearance0.117225mm. Required fractional guard0.94671575; smallest three-decimal allowance0.947 is used, below0.97. Default0.9 permits only16.874593mm at that interface, below sampled on-axis f/4.1 envelopes17.068597/17.042731mm. The adopted value preserves a physically positive, source/OEM-plausible common cell rim and all axial rays. No radii, spacings, glass or field altered; maximum rim angle37.381°; no automatic geometry trim. Minimum glass edge1.60mm. This estimate is not proof of the production rim.

Each anchor is given in source S1 coordinates. To compare physical motion with a fixed film plane, subtract the full source vertex-to-film track from all vertices; this is coordinate registration, not refocusing. Wide S1-to-film208.42mm minus standard K flange45.46mm gives162.96mm from first vertex to flange, compatible in scale with167.5mm maker mechanical length (first glass is recessed; no exact mechanical claim). The maker describes nonlinear zoom motion.

## Inferred continuous zoom

Naive linear interpolation of the signed gaps gives up to3.95475mm defocus. The canonical model instead has257 knots: PCHIP interpolation of D6/D13/D19/BF, plus a bounded translation of source focusing group G2 (S7–S13), D6+=delta and D13−=delta, to preserve a smooth interpolation of the original signed residuals. Maximum adjustment0.420770mm; all signed anchors are exactly retained. This is an inferred infinity cam, not a measured mechanical cam or new published state. Only the three original anchors are marked published.

An independent1025-position matrix sweep gives maximum absolute focus residual8.695µm, additional inter-knot interpolation error0.334µm. Source EFL61.504315/129.973530/242.249716mm; literal BF errors+5.393/−8.328/+8.695µm. No image-plane shift. G1/G3/G4 move objectward and G2 imageward when film registered, consistent with the source description. G2 finite focus is not calibrated; retail1.1m/.15× remains context and focus is disabled.

## Native field and performance

Retail APS-C scope uses14.2mm corner radius. Source21.64mm full-frame half diagonal is a separate diagnostic, not a production full-frame coverage claim. The computed half angles at source21.64mm are19.83764/9.23589/4.96687°, within0.038° of rounded source19.8/9.2/5.0°. Signed-plane longitudinal spherical aberration and barrel-to-pincushion trend were checked qualitatively against the source figures; no factory MTF equality asserted.

Thirty-three zoom positions were traced at f/4.1 and f/8, image heights0/7.1/14.2mm and separately21.64mm:264 cases,198 stop-grid paths including chief each. All chiefs passed, all sampled native on-axis paths passed at f/4.1. At the native corner W/M/T wide open,197/179/120 of198 paths pass; at f/8,198/198/197 pass. Edge vignetting is retained. These uniform stop-grid counts are not measured illumination or entrance-pupil area. Source21.64mm field clips more strongly and is not promoted as retail coverage. Some uncapped native paths fail a later sphere bracket; independent scalar replay shows every rejected launch is already outside an earlier physical cap, so no accepted ray is excused or silently dropped.

Including source-anchor controls,51,537 accepted paths independently replay to1.30e−13mm maximum final position difference and1.98e−15 direction difference;5,487 rejected paths each encounter a physical cap first. No independent accepted-ray mismatch.

Sixty reference d-line diffraction MTF fields across10 zoom positions,0/half/full native field and f/4.1/f8 converge by grid128 with zero unknown flux. Simulated axial10/30lp/mm contrast W/M/T is roughly.955/.794, .934/.639, .898/.425 at f/4.1; f/8 gives.939/.815,.933/.783,.928/.763. These are reference-wavelength circular-iris simulations at the signed plane, not measured OEM polychromatic performance or transmission. No refocus to optimize results.

## Application and engineering checks

The exact canonical JSON/TS pair validates, strictly compiles and agrees physically with the tested257-knot cam. Both actual local Lens Builder layouts (1440px/390px) import, operate zoom with changing geometry, operate aperture, export exact JSON and reload; infinity-only focus is disabled.421 scoped tests in6 files pass. The existing unchanged-main full-suite receipt381files/8064tests is included and explicitly reused, not represented as a new full run. Pinned main49a5279c93c5501d443059ca385098a0f24f1ba1 remains tracked-clean.

No finite focus, exact retail iris/rim/cam, coating/transmission, factory MTF parity, 250mm extrapolation or retail full-frame claim. Private staging only; Ron's delivery hold remains active.

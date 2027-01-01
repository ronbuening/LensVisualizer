# Audit Log - KONICA HEXANON 38mm f/2.8

Patent: US 3,615,126, Embodiment I / Claim 2

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US3615126.pdf`. The patent publishes the normalized Embodiment I prescription and Fig. 1 section, but no clear-aperture or semi-diameter table.
- Fig. 1 shows a compact Tessar-like four-element layout with the front element largest, two smaller central elements, and a rear positive meniscus behind the stop.
- Stored SDs match that hierarchy: the front element is 7.25-8.7 mm, the middle elements are about 6.1-6.95 mm, the rear element returns to 6.75-7.0 mm, and the stop is kept separate at 4.927 mm.
- No SD values changed. Current values remain inferred from the patent figure, f/2.8 stop geometry, ray-envelope clearance, edge thickness, and cross-gap sag checks.

## 2026-11-17 — Aperture slider limit

- `aperture.maxFNumber`: unset (default 16) → 22. `fStops` lists f/22, which the slider cut off at the default 16. No optical value changed.

## 2027-01-01 — Diaphragm specifications and section review

US 3615126 Embodiment I Fig. 1 infinity. Konica C35 Features PDF 9 identifies 38 mm, rear combined shutter and diaphragm with normal EE ending at f/14.3 and 1/650 s. The multilingual p. 58 likewise gives f/14.3 with two leaves despite a 35 mm label error. Do not infer flash limits from the programmed endpoint. No proof of cemented rim geometry.

Update the stop-down limit from f/22 to f/14.3 in normal EE mode. The design opening, surface geometry and traced wide-open aperture are unchanged.

[Konica C35 instructions, PDF p. 9](https://www.cameramanuals.org/konica/konica_c35.pdf#page=9) · [Konica C35 instructions, PDF p. 59](https://cameramanuals.org/konica/konica_c35-lang.pdf#page=59)

## 2027-01-01 — Additional production evidence

US 3615126 Embodiment I Fig. 1 infinity. Japanese C35 restoration identifies 38 mm 4/3. DSCN1471 shows the shutter and aperture in place, DSCN1474 the two curved blades removed. Independent physical confirmation of the combined mechanism. No regular polygon or axial cemented edge follows.

[endoscopy.jp](https://endoscopy.jp/moto/camera/camera_repair/c35/index.htm) · [endoscopy.jp](https://endoscopy.jp/moto/camera/camera_repair/c35/pic/DSCN1474.jpg)

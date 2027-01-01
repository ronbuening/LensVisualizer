# Audit Log - Rodenstock Geronar 210mm f/6.8

Patent: DE 28 18 394 B1, sole numerical example

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/DE_2818394_B1.pdf`. The drawing sheet shows the sole three-element example.
- The patent normalizes the prescription to f' = 100 at the e-line and does not publish clear-aperture semi-diameters.
- The figure shows two smaller front elements and a much larger rear element behind the stop. Stored SDs preserve that asymmetry: 16.9/15.5 mm before the stop, a 13.342 mm stop, and 28.0 mm at the rear element.
- No SD values changed. Current values remain inferred from the patent drawing, the normalized scaling, and large-format coverage constraints.

## 2026-12-31 — Cross-section and traced aperture

DE 28 18 394 B1, PDF p. 3, optical section in `patents/DE_2818394_B1.pdf`. The axial fit is approximately 8.501 px/mm on a sheet rendered at 870 pixels along its long side. The rim dimensions are estimates.

Scaling by the glass span gives roughly 21 mm at the last lens. Its outline remains taller than the front pair.

The centered, wide-open infinity trace remained at f/6.800. The chief ray reached 100.00% of the format corner before and 100.00% after. The geometry validator passed. Radii, axial gaps, glass and stop position are unchanged.

## 2027-01-01 — Diaphragm specifications and section review

DE 2818394 B1 sole section at infinity. Rodenstock dimensions p. 22 lists M49, 195.3 mm flange, Copal 1 and terminal f/64. The 1982 BMC Rodenstock Division sheet 564RK282 p. 11 independently specifies 160-204 at f/6.8–64 in three separate elements. Supports f/64 for this shutter. Neither table measures the middle bevel.

Update the stop-down limit from f/45 to f/64. The design opening, surface geometry and traced wide-open aperture are unchanged.

[manuals.plus, PDF p. 11](https://manuals.plus/m/951cdb7ee8667a37848f36b78dd89cc5226ccc7a478c61c8382faa816d0e073a.pdf#page=11) · [pacificrimcamera.com, PDF p. 22](https://www.pacificrimcamera.com/rl/00817/00817.pdf#page=22)

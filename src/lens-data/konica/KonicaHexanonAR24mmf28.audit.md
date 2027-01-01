# 2026-09-05 UTC audit

- Source: `patents/JPA 1980087117-000000.pdf`, PDF page 5, Fig. 1, Example 1; rendered at 600 dpi.
- SD decision: Retained all SDs. Dense leader lines corrupt automated ENV/RIM results (several repeated 16.08 mm values); manual inspection of the clear optical outlines supports the existing apertures, including the cross-gap-limited L6/L7 pair.
- Glass: 8/8 physical elements resolve to coordinate-compatible catalog curves; all patent nd/vd values retained and no production supplier inferred.
- Display: manufacturer/HEXANON AR identity retained; explicit diagram labels follow the patent component numbering. Zoom range typography uses an en dash.
- Verification: surface and image-circle audits passed before editing; final results and shared quality gates are recorded in [the batch record](../../../agent_docs/records/konica-ar-september5-audit.md).
- Visual check: inspected the patent crop and rasterized paths produced by the production SVG geometry helper. Live browser verification was unavailable (`No browser is available`).

Coverage improves from 4/8 to 8/8: L2/L3 use qualified S-BAL35 curves, L7 uses J-LAK7R, and L4 resolves through the newly sourced PBH23 `785262` catalog row. The two ESLint precision failures were redundant digits in standalone `fl` literals; canonical numeric spelling preserves identical JavaScript values.

## 2026-12-31 — Production geometry follow-up

JP S55-87117 A Example 1, Fig. 1 at infinity. Sheet 703-169 gives eight singles, 84° and f/16 minimum. The paired archive diagrams associate the nested front trio, waisted fourth element and thin, almost flat final positive with the f/22 variant. The older f/16 section shows an early gap, a shorter rectangular fourth element and a compact rear cell. Leave the minimum aperture attribution open pending an original sheet for this later section.

[Production reference](https://www.buhla.de/Foto/Konica/Objektive/e24_28.html) · [Konica specifications](https://www.pacificrimcamera.com/rl/02831/02831.pdf)

## 2026-12-31 — Production variant evidence

JP S55-87117 A Example 1 Fig. 1 infinity. The Konica Hexanon Project diagram for the compact 36 mm, 205 g AE f/22 shows the tall L2 shoulder, L4 annular relief and slender separate last positive. The patent likewise depicts a notch, absent from the modeled cylindrical L4. The secondary drawing favors f/22 over the 54 mm f/16 predecessor but there is no identified original sheet or cut specification. Keep this variant decision open.

[buhla.de](https://buhla.de/Foto/Konica/eHexanonUebersicht.html) · [tinglilin.com](https://tinglilin.com/konicahexanon/wide-angle/hexanon-ar-24mm-f2-8/) · [tinglilin.com](https://tinglilin.com/wp-content/uploads/2011/10/Diagram27.png)

## 2027-01-01 — Production specifications and optical evidence

JP S55-87117 A Example 1 Fig. 1 infinity. Konica TC-X multilingual instructions, Hexanon Interchangeable Lenses p. 46 first row, establish f/2.8–22 for the 36 mm, 205 g, 24 mm with eight singlets. That is the compact version whose L2 shoulder, L4 waist and last slender positive distinguish Fig. 1 from the earlier 54 mm, f/16 design. Adopt f/22 for this model. The table gives no dimensions for the annular notch.

Update the stop-down limit from f/16 to f/22. The design opening, surface geometry and traced wide-open aperture are unchanged.

[cameramanuals.org, PDF p. 46](https://cameramanuals.org/konica/konica_tc-x-lang.pdf#page=46) · [tinglilin.com](https://tinglilin.com/konicahexanon/wide-angle/hexanon-ar-24mm-f2-8/)

## 2027-01-01 — Production section and aperture review

JP S55-87117 A Example 1 Fig. 1 infinity. The Japanese specimen report distinguishes the 36 mm, 205 g f/22 revision from the 54 mm, 280 g original and specifically reports six blades when viewed from the rear. AllPhotoLenses separately lists six for version 2. These exterior views cannot measure the L4 recess.

Record 6 diaphragm blades. The design opening, surface geometry and traced wide-open aperture are unchanged.

[allphotolenses.com](http://allphotolenses.com/lenses/item/c_3266.html#prettyPhoto) · [allphotolenses.com](https://allphotolenses.com/lenses/item/c_4307.html)

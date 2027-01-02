# Audit Log - Rodenstock Grandagon-N 90mm f/4.5

Patent: DE 2444954 A1, Patentanspruch 2

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/DE_2444954_A1.pdf`. The drawing sheet shows the symmetric eight-element wide-angle section.
- The patent publishes e-line prescription data but no clear-aperture semi-diameters.
- Stored SDs follow the same patent silhouette at the 90 mm scale: 25.2 mm at the outer front and rear, 12.2-13.0 mm around the central groups, and a 10.63 mm stop.
- No SD values changed. Current values remain inferred from the patent drawing, exact-ray stop geometry, and large-format coverage constraints.

## 2026-07-30 - SK3 catalog recovery

- Verified SUMITA SK3 in the vendor's 2025-11-07 all-glass catalog at `1.60881 / 58.9`.
- Relabeled L6 from the broader `SK3 / H-ZK4 class` wording to the coefficient-backed SK3 catalog equivalent; the patent-derived `58.86` Abbe value differs only by rounding.
- The historical production supplier remains unspecified. No prescription geometry changed.

## 2026-08-11 - FEL3 e-line recovery

- Rendered local `patents/DE_2444954_A1.pdf` page 7 and visually confirmed Claim 2's 90 mm prescription lists L4 at
  `ne = 1.5629`, `ve = 46.88`.
- HOYA FEL3's polynomial evaluates to `ne = 1.56295`, `ve = 46.79`, replacing the weaker LLF3/QF2 d-code inference
  with an independently reproduced native e-line coordinate.
- Relabeled L4 as an FEL3 catalog equivalent while leaving the historical production supplier unspecified. No
  prescription or semi-diameter values changed.

## 2026-11-03 — Close-focus endpoint relabel

`focus.closeFocusM` 1 → 1.135 m. The close-focus distance now records where the authored close row focuses — its paraxial in-focus object-to-image distance — so the close-focus label and `closeFocusM` agree within 2 %. The old value was up to 13.5 % from that row. No gap, keyframe, published flag or other optical value changed.

- Why the old value differed: bellows focus; the 1 m endpoint is a UI extension, not a maker MFD.

## 2026-12-31 — Diaphragm specifications and section review

DE 2444954 A1 claim 2 common figure at infinity. LINOS distinguishes 90/4.5 size 1, 82 mm filter and 105° from 90/6.8 size 0, 67 mm filter and 102°. Different six and eight glass versions. No basis to import the inner steps of the slower version. Rodenstock and both equipment tables give f/45 as final stop. Use the 90 mm f/4.5 row with the M82 filter and 98 mm flange distance. The f/45 limit applies to the Copal 1 shutter.

Change the smallest selectable aperture from f/64 to f/45. The design opening, surface geometry and traced wide-open aperture are unchanged.

[Rodenstock Grandagon-N, PDF p. 1](https://arca-swiss-magasin.com/contents/fr/rodenstock_grandagon-n.pdf#page=1) · [Rodenstock Grandagon-N, PDF p. 2](https://arca-swiss-magasin.com/contents/fr/rodenstock_grandagon-n.pdf#page=2) · [Rodenstock Grandagon-N, PDF p. 4](https://nielspn.dk/files/apo-grandagon%20grandagon-n.pdf#page=4) · [cambo.com, PDF p. 2](https://www.cambo.com/download/161#page=2) · [pacificrimcamera.com, PDF p. 8](https://www.pacificrimcamera.com/rl/02097/02097.pdf#page=8)

# Audit Log - Olympus Zuiko Digital ED 150mm f/2.0

Patent: US 7,408,719 B2, Example 1

## 2026-07-04 - Semi-diameter patent-diagram review

### Phase 2 - Retained-information audit

- Reviewed local `patents/US7408719.pdf`. Example 1 maps to FIGS. 1A-1B.
- The patent publishes the telephoto prescription and focus data, but no full clear-aperture table. The three rear plane-parallel plates are treated as camera-body cover/filter plates and are omitted from the rendered lens data.
- FIG. 1 shows a large fixed front train, a smaller moving/focus group near the stop, and a compact rear G4. Stored SDs follow that hierarchy: 41.0-31.0 mm across the front G1/G2 run, about 17.6-24.0 mm in G3, a 14.025 mm stop, and 14.5-15.0 mm in G4.
- No SD values changed. Current values remain inferred from FIG. 1, the patent focus path, and edge/sag constraints.


## 2026-12-31 — Cross-section and traced aperture

US 7,408,719 B2, Fig. 1A, PDF p. 2 at infinity. The [Olympus E-System brochure, PDF p. 9](https://www.biofos.com/esystem/_img/e1/esystem_bro.pdf#page=9) confirms the front stack, two moving groups and small rear pair. The barrel drawing is too small to dimension the shoulders. The 3,300 px patent scan gives about 8.10 px/mm across the glass vertices. The stroke is about 4–5 pixels thick, so the rounded blank estimates carry about ±0.3 mm of reading uncertainty.

The S5 land preserves the 35.5 mm clear radius and extends the blank to 37.7 mm. Running the curve all the way to that edge violates clearance across the 3.06 mm gap. S14 retains the tapered edge at the adjacent narrow air space. The film-side blank pair is taller than the paraxial estimate.

| Face | Cap / edge in native pixels | Ratio with one-pixel bounds | Uncut beam reach, mm | Cut depth, mm | Final cap, mm |
| --- | --- | --- | --- | --- | --- |
| S6 | 280 / 305 | 0.918 ± 0.0063 | 34.132 | 5.36 | 34.794 |
| S11 | 227 / 266 | 0.853 ± 0.0070 | 27.843 | 5.16 | 28.300 |
| S19 | 110 / 151 | 0.728 ± 0.0115 | 14.833 | 2.97 | 14.896 |

These inferred cuts allow for the beam envelope across focus. In particular, the literal S19 scale reading of 13.6 mm would intercept the close-focus beam. All three final cuts clear the repository margin. Infinity remains f/2.000 with 100% corner reach. No change to the optical surfaces, media, gaps or stop.

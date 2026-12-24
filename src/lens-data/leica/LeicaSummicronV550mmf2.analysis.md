# Leica Summicron-M 50mm f/2 (Version IV/V) — Patent Analysis

**Patent:** US 4,123,144 — "Four-Member Gauss Objective"
**Inventors:** Walter Mandler, Garry Edwards, Erich Wagner (all of Midland, Canada, as printed)
**Assignee:** Ernst Leitz Wetzlar GmbH, Wetzlar (as printed; catalogued under Ernst Leitz GmbH)
**Filed:** May 16, 1977 (DE priority May 18, 1976, DE 2621981)
**Granted:** October 31, 1978
**Leica computation number:** C368 (design circa 1974; attribution from Leica literature, not the patent)
**Example details:** FIG. 2 configuration, planar r₁₀
**Index reference:** the patent tables are headed n_e / ν_e (mercury e-line, 546.07 nm); the data file stores these native values with `indexReference: "e"`
**Production era:** Summicron-R 50mm f/2 II (R-mount, 1976–2009); Summicron-M 50mm f/2 (M-mount, 1979–present)

---

## 1. Overview

The Summicron-M 50mm f/2, designed at Leitz Canada under the direction of Walter Mandler, is one of the most celebrated and longest-lived lens designs in photographic history. Its optical formula — six elements in four groups, all spherical — has been in continuous production since 1976 and remains current in the Leica M-mount lineup. The lens is internally designated C368 and was first realized as the Summicron-R 50mm f/2 II for Leica's R-mount SLR system in 1976, then adapted for the M-mount rangefinder in 1979. The M-mount Version IV (1979–1994, order no. 11819) and Version V (1994–present, order no. 11826) differ only in barrel design and coatings; the optical cell is identical.

The patent presents nine worked examples, all sharing the same basic Gauss-type topology but differing in glass selection. Example 9, the final embodiment, is taken here as the production lens; the patent itself names no production example, so the attribution rests on Leica literature and on the fit of Example 9's form to the production lens (six elements in four groups, f/2, ±22.5°, a planar-fronted plano-convex rear element and a back focus that suits the M mount). It follows the FIG. 2 configuration, distinguished by a plano-convex sixth element (flat surface facing the object). This gives the design three flat optical surfaces in total (the two cemented bonds and the L6 object-facing surface), in addition to the flat surfaces implicit in the plano-convex and plano-concave element forms — a remarkable feature that was central to Mandler's manufacturing-cost strategy.

The design achieves an aperture ratio of 1:2, a field angle of ±22.5° (45° total, covering the 24×36mm format), and a back focal distance of approximately 29.4 mm at f = 50 mm — well-suited to the M-mount's 27.8 mm flange distance. The patent prescription is given at f = 100 mm; all production dimensions are scaled by a factor of ≈0.50.

---

## 2. Aspherical Surfaces

**There are no aspherical surfaces in this design.** Every optical surface is either spherical or flat (infinite radius). The patent makes no mention of aspherical coefficients, conic constants, or polynomial departures anywhere in the text or prescription tables.

This is a defining characteristic of the Summicron-M 50/2: Mandler achieved its exceptional correction status through glass selection and the exploitation of symmetry, rather than through aspherical surfaces or floating-element focusing mechanisms. The absence of aspherics was also central to the patent's stated goal of minimizing production costs — aspherical surface fabrication in the late 1970s was prohibitively expensive for volume production.

---

## 3. Optical Prescription (Example 9, f = 100 mm)

The patent tabulates refractive index and Abbe number at the e-line (column headings n_e,i and ν_e,i). The values below are transcribed as printed; they are not d-line numbers, and the data file keeps them native rather than converting them.

| Surface | Radius (r) | Spacing (a) | Lens | n_e | ν_e | Element Shape |
|---------|-----------|-------------|------|-------|-------|---------------|
| 1 | 59.94 | 9.57 | L1 | 1.79227 | 47.15 | Positive meniscus, front |
| 2 | 167.31 | 0.38 | — | 1.0 | — | L1 rear → air |
| 3 | 40.30 | 14.35 | L2 | 1.67133 | 41.64 | Plano-convex, front |
| 4 | ∞ | 2.87 | L3 | 1.73430 | 28.19 | Cemented bond (flat) |
| 5 | 25.67 | 10.81 | — | 1.0 | — | L3 rear → air |
| 6 | (diaphragm) | 13.39 | — | 1.0 | — | Aperture stop |
| 7 | −27.69 | 1.91 | L4 | 1.63003 | 35.45 | Plano-concave, front |
| 8 | ∞ | 7.65 | L5 | 1.72055 | 47.69 | Cemented bond (flat) |
| 9 | −40.30 | 0.38 | — | 1.0 | — | L5 rear → air |
| 10 | ∞ | 8.61 | L6 | 1.72055 | 47.69 | Plano-convex, front (flat) |
| 11 | −59.94 | s' | — | 1.0 | — | L6 rear → air |

**Back focal length:** s' = 58.88 mm (at f = 100). The diaphragm is a tabulated surface (No. 6), so its position is published, not inferred from the drawing.

### Computed verification (paraxial ray trace)

- **EFL (computed):** 100.03 mm — consistent with patent's stated f = 100 ✓
- **BFD (computed):** 58.91 mm — consistent with patent's stated s' = 58.88 ✓
- **Total track (vertex-to-vertex):** 69.92 mm; overall length (to image): 128.83 mm
- **At the stored s = 0.50 scale:** EFL 50.015 mm, BFD 29.457 mm, track 34.96 mm; the stop semi-diameter of 7.8 mm reproduces f/2.005 on axis

The vertex-to-vertex total track is only 70% of the focal length, resulting in a physically compact optical cell. However, the overall optical length — from first vertex to the image plane — is 128.83 mm, or approximately 1.29× the effective focal length. By the standard definition (overall length / EFL), this is not a telephoto design; rather, the rear principal plane H' lies approximately 20.5 mm ahead of the last vertex (at production scale), which shortens the back focal distance to roughly 59% of the EFL. This large H'-to-vertex offset is what permits the relatively compact BFD of ≈29.4 mm at f = 50 mm — sufficient for the M-mount's 27.8 mm flange distance — despite the design not being formally telephoto.

---

## 4. Group and Element Analysis

### 4.1 Group I — Front Positive Meniscus (L1)

**Element:** L1 (surfaces r₁, r₂)
**Shape:** Positive meniscus, concave toward the diaphragm
**Glass:** n_e = 1.79227, ν_e = 47.15 (lanthanum flint, LaFN21 class)
**Thick-lens focal length:** +113.4 mm (at f = 100); +56.7 mm at production scale

L1 is the front collector element. Its meniscus form — convex toward the object, concave toward the diaphragm — is characteristic of the outer elements in a Gauss-type design. The high refractive index (nearly 1.80) provides strong refracting power while keeping the surface curvatures moderate, which reduces both spherical aberration and higher-order monochromatic aberrations. The moderate Abbe number (47.15) places this glass in the lanthanum crown family, providing adequate chromatic correction without requiring extreme dispersion compensation elsewhere.

In the patent's symmetry scheme, r₁ = +59.94 is paired with r₁₁ = −59.94 on L6, forming one of the two matched-radius pairs that reduce tooling costs.

**Glass identification:** Read at the e-line, as the patent tabulates it, the pair 1.79227 / 47.15 matches the discontinued Schott LaFN21, whose catalog curve evaluates to n_e = 1.79226, ν_e = 47.23; Sumita K-LaSFn16 fits as closely. The current N-LAF21 is slightly lower in index at n_e = 1.79195, ν_e = 47.25, as are Hoya TAF4 and Ohara S-LAH64. The apparent Δn ≈ −0.004 residual quoted in earlier versions of this note came from comparing the patent's e-line index against d-line catalog values; it is not evidence of a special melt. The patent does not name a supplier, so the data file labels the element as a LaFN21 catalog equivalent.

### 4.2 Group II — Front Cemented Doublet (L2 + L3)

**Elements:** L2 (surfaces r₃, r₄) cemented to L3 (surfaces r₄, r₅)
**Bond surface:** r₄ = ∞ (flat, planar cement joint)
**Component shape:** Meniscus, concave toward the diaphragm
**Doublet focal length:** −141.5 mm (weakly negative); −70.8 mm at production scale

#### L2 — Plano-Convex Positive

**Shape:** Convex front (r₃ = +40.30), flat rear (r₄ = ∞)
**Glass:** n_e = 1.67133, ν_e = 41.64
**Element focal length:** +60.0 mm (at f = 100); +30.0 mm at production scale

L2 is the positive element of the front doublet. Its strong convex front surface (r₃ = 40.30) provides the primary converging power in this group. The flat rear surface simultaneously serves as the cemented bond face and eliminates one curved surface from fabrication. The glass has moderate index and dispersion, placing it in the barium flint range: at the e-line the pair is an exact match for the BaSF6 family (Hikari J-BASF6 evaluates to n_e = 1.67133, ν_e = 41.60), so the data file uses that catalog entry as its dispersion proxy.

In the symmetry scheme, r₃ = +40.30 is paired with r₉ = −40.30 on L5.

#### L3 — Plano-Concave Negative

**Shape:** Flat front (r₄ = ∞, the bond surface), concave rear (r₅ = +25.67; center of curvature to the right, so the surface is concave toward the diaphragm)
**Glass:** n_e = 1.73430, ν_e = 28.19 (dense flint)
**Element focal length:** −35.0 mm (at f = 100); −17.5 mm at production scale

L3 is the negative flint element of the front doublet. Its high dispersion (ν_e = 28.19) provides the chromatic correction needed to achromatize the front group. The refractive index step at the cemented bond — Δn = n₃ − n₂ = 1.73430 − 1.67133 = +0.063 — satisfies the patent's condition 0.05 ≤ n₃ − n₂ ≤ 0.20.

The flat bond surface itself has zero optical power (since φ = Δn/R = 0 when R = ∞), so the doublet's net refracting power comes entirely from the two curved surfaces, r₃ and r₅. However, the index step at the bond is not optically inert: converging rays passing from L2 glass (n = 1.671) into L3 glass (n = 1.734) are refracted toward the normal at the flat interface, changing their convergence angle. This alters the wavefront curvature and affects the aberration contributions of the downstream surface r₅. The deliberate choice of index contrast is thus a subtle but real correction lever, distinct from surface power.

At the e-line the L3 pair is an exact match for Schott SF10 (published dispersion gives n_e = 1.73430, ν_e = 28.19, agreeing to the last digit); the ±0.006 residuals quoted previously were again a d-line versus e-line comparison. Ohara S-TIH10, Hoya E-FD10 and Hikari J-SF10 sit on the same point, so the family is certain even though the supplier is not.

The overall doublet power is weakly negative (f ≈ −141.5 mm), consistent with the patent's description that "each of the doublet components has either a low positive power of refraction or a negative power of refraction."

### 4.3 Aperture Stop

The diaphragm is located in the air space between Groups II and III — surface r₆ in the patent's notation, with 10.81 mm of clearance behind the front doublet and 13.39 mm before the rear doublet. The total distance from the first surface to the stop is 37.98 mm; from the stop to the last surface, 31.94 mm. This slight asymmetry in stop placement (closer to the front) helps balance the residual odd-order aberrations that the lens's near-symmetry leaves uncorrected.

The production lens uses an 8-blade diaphragm in most examples, though both 8- and 10-blade variants have appeared across the production run. The Summicron-R II uses a 6-blade diaphragm. All versions are adjustable from f/2 to f/16.

### 4.4 Group III — Rear Cemented Doublet (L4 + L5)

**Elements:** L4 (surfaces r₇, r₈) cemented to L5 (surfaces r₈, r₉)
**Bond surface:** r₈ = ∞ (flat, planar cement joint)
**Component shape:** Meniscus, concave toward the diaphragm
**Doublet focal length:** −386.4 mm (very weakly negative); −193.2 mm at production scale

#### L4 — Plano-Concave Negative

**Shape:** Concave front (r₇ = −27.69; center of curvature to the left, so the surface is concave toward the diaphragm), flat rear (r₈ = ∞)
**Glass:** n_e = 1.63003, ν_e = 35.45
**Element focal length:** −44.0 mm (at f = 100); −22.0 mm at production scale

L4 is the negative element of the rear doublet, positioned immediately behind the diaphragm. Its concave front surface faces the stop, creating the classic Gauss "air lens" between the inner concave surfaces of the two doublets (r₅ and r₇). This strongly diverging air space is the primary corrector for spherical aberration and coma in the Gauss design. The close spacing of r₅ and r₇ — with only the 10.81 + 13.39 = 24.20 mm diaphragm gap between them — and their similar but deliberately non-identical radii (25.67 vs. 27.69) is where the core Gauss correction mechanism operates.

The glass has moderate index and intermediate dispersion. At the e-line the pair is an exact match for the F1 flint family (Hoya E-F1 evaluates to n_e = 1.63003, ν_e = 35.48; Ohara S-TIM1 and Sumita F1 coincide), not F2. The Δn ≈ 0.010 "non-standard melt" residual quoted previously was a d-line comparison artifact.

#### L5 — Plano-Convex Positive

**Shape:** Flat front (r₈ = ∞, the bond surface), convex rear (r₉ = −40.30; center of curvature to the left, so the surface is convex toward the image)
**Glass:** n_e = 1.72055, ν_e = 47.69 (lanthanum flint, LaF3 class)
**Element focal length:** +55.9 mm (at f = 100); +27.9 mm at production scale

L5 is the positive element of the rear doublet. The refractive index step at the cemented bond — Δn = n₅ − n₄ = 1.72055 − 1.63003 = +0.091 — satisfies the patent's condition 0.05 ≤ n₅ − n₄ ≤ 0.15. As with the front doublet bond, the flat surface has zero power, but the index step refracts converging rays passing from L4 glass into L5 glass, modifying wavefront curvature and the downstream aberration balance.

The glass is identical to that used in L6 (n_e = 1.72055, ν_e = 47.69). At the e-line this is an exact LaF3-class point: Hoya LAF3 evaluates to n_e = 1.72056, ν_e = 47.73 and Ohara S-LAM3 to 1.72056 / 47.64. Schott LaF3 (d-line 1.717 / 48.0) is the same family seen at the d-line; LaF10 is not a candidate once the reference line is respected.

### 4.5 Group IV — Rear Positive Element (L6)

**Element:** L6 (surfaces r₁₀, r₁₁)
**Shape:** Plano-convex, flat surface facing the object
**Glass:** n_e = 1.72055, ν_e = 47.69 (same glass as L5)
**Thick-lens focal length:** +83.2 mm (at f = 100); +41.6 mm at production scale

L6 is the final collecting element. Its plano-convex form — flat front (r₁₀ = ∞), convex rear (r₁₁ = −59.94) — is the distinguishing feature of the FIG. 2 configuration. The flat object-facing surface satisfies the patent's preferred condition that r₁₀ "is greater than six times the focal length" (infinity being obviously greater than 600 mm). This third flat optical surface maximizes the cost advantages described in the patent: fewer diamond-tool setups, simpler alignment in Leitz's precision mounting system (referenced as German Offenlegungsschrift 2,364,621), and reduced fabrication time.

The use of the same glass type for L5 and L6 is another cost-reduction measure — it reduces the number of distinct glass types from six to five. Matching the rear pair's dispersion also improves lateral color correction through approximate material symmetry about the stop.

In the symmetry scheme, r₁₁ = −59.94 is paired with r₁ = +59.94 on L1.

---

## 5. Symmetry and Manufacturing Philosophy

The patent's central thesis is that a high-performance Gauss objective can be designed with enough symmetry and flat surfaces to drastically reduce manufacturing costs without sacrificing optical correction. Example 9 achieves this through:

**Matched-radius pairs (symmetric about the diaphragm):**

1. |r₁| = |r₁₁| = 59.94 mm — outer surfaces of L1 and L6
2. |r₃| = |r₉| = 40.30 mm — L2 front and L5 rear
3. r₄ = r₈ = ∞ — cemented bond surfaces (trivially matched)

**Flat optical surfaces (three):**

1. r₄ = ∞ — front doublet bond
2. r₈ = ∞ — rear doublet bond
3. r₁₀ = ∞ — L6 object-facing surface

The only radii that lack a symmetric partner are r₂ = +167.31 (L1 rear), r₅ = +25.67 (L3 rear), and r₇ = −27.69 (L4 front). Note that r₅ and r₇ are close but deliberately not identical (25.67 vs. 27.69), providing the asymmetry needed to correct odd-order aberrations (coma, distortion, lateral color) that pure symmetry cannot address.

This arrangement means the entire lens can be fabricated with only **five distinct curved radii** — r₁ (= |r₁₁|), r₂, r₃ (= |r₉|), r₅, and r₇ — plus flat surfaces that share common tooling. For a six-element lens, this is an exceptionally low number of unique tool setups.

---

## 6. Patent Conditional Expressions — Verification

The patent specifies several relationships between glass properties that must be satisfied. All are verified computationally for Example 9:

| Condition | Required Range | Computed Value | Status |
|-----------|---------------|---------------|--------|
| v₁ : v₆ | 0.58 – 1.0 | 0.989 | ✓ |
| v₂ : v₅ | 0.8 – 0.9 | 0.873 | ✓ |
| v₃ : v₄ | 0.74 – 0.8 | 0.795 | ✓ |
| n₃ − n₂ | 0.05 – 0.20 | 0.063 | ✓ |
| n₅ − n₄ | 0.05 – 0.15 | 0.091 | ✓ |
| r₁₀ / f | > 6 | ∞ | ✓ |

The near-unity ratio v₁ : v₆ = 0.989 in Example 9 reflects the choice to use nearly identical dispersion values for the outer elements (47.15 vs. 47.69), which enhances lateral color symmetry. The v₂ : v₅ ratio of 0.873 and v₃ : v₄ ratio of 0.795 are both near the center of their allowed ranges, suggesting Example 9 represents a well-balanced compromise within the design space.

---

## 7. Petzval Sum and Field Curvature

The Petzval sum is computed surface-by-surface using Σ (n' − n) / (R · n' · n). Flat surfaces (R = ∞) contribute zero to the sum.

| Surface | R | Contribution |
|---------|------|-------------|
| 1 | +59.94 | +0.00737 |
| 2 | +167.31 | −0.00264 |
| 3 | +40.30 | +0.00997 |
| 5 | +25.67 | −0.01649 |
| 7 | −27.69 | −0.01396 |
| 9 | −40.30 | +0.01039 |
| 11 | −59.94 | +0.00699 |

**Petzval sum:** 0.00163 mm⁻¹
**Petzval radius:** 615 mm ≈ 6.15 × EFL

The Petzval sum is positive and small, indicating mild inward (undercorrected) field curvature that is partially compensated by astigmatism. A Petzval radius of roughly six times the focal length is typical for well-corrected standard lenses and produces the characteristic gentle field curvature that many photographers describe as the "Leica look" — center sharpness with a smooth roll-off toward the corners at wide apertures, resolving to near-uniform sharpness by f/4.

---

## 8. Chromatic Correction

The design uses a classical achromatic strategy: high-dispersion flint elements (L3 and L4, ν_e ≈ 28–35) are paired with lower-dispersion positive elements within each cemented doublet. The approximate symmetry about the stop provides the primary lateral color correction.

However, the achromatic correction is conventional — not apochromatic. Erwin Puts, the pre-eminent independent analyst of Leica optics, noted that Mandler's designs exhibited under-correction in the blue portion of the spectrum. During the film era, this was an acceptable compromise because silver-halide emulsions had relatively low sensitivity to blue and violet wavelengths. On modern digital sensors, which have more uniform spectral response, this under-correction manifests as purple fringing on high-contrast edges — a known characteristic of the Summicron-M 50/2 that reviewers consistently observe.

This limitation was ultimately one of the motivations for Peter Karbe's APO-Summicron-M 50/2 ASPH (2012), which uses anomalous partial dispersion glasses and an aspherical surface to bring the blue wavelengths into much tighter correction.

---

## 9. Focusing Mechanism

The Summicron-M 50/2 uses **unit focusing** — the entire optical cell translates forward as a rigid unit to focus from infinity to the minimum focus distance. There are no internal focusing groups or floating elements. The only variable gap is the back focal distance between the last surface (r₁₁) and the image plane (film or sensor).

**Production specifications (M-mount):**
- Minimum focus distance: 0.7 m (2.3 ft), taken as the object-to-image distance in the usual Leica convention
- Maximum reproduction ratio: 1:11.5 (Leica published)
- Focus extension at 0.7 m (paraxial thick-lens solve on the scaled Example 9; derived, not published): 4.13 mm
- BFD at infinity (scaled to f = 50 mm): 29.46 mm
- BFD at 0.7 m: 33.59 mm (object 631.5 mm in front of r₁; magnification −0.0826, i.e. 1:12.1)

The patent publishes only the infinity state, so this close-focus state is a calculation, not patent data. It reproduces Leica's 1:11.5 to within about 5 %; the remainder is consistent with the production lens being slightly re-optimized from Example 9 and with paraxial versus real conjugate geometry. (An earlier version of this note measured the 0.7 m from the front principal plane, which gave 3.85 mm and about 1:13; the object-to-image convention used now is the one the distance scale is engraved to.) The Summicron-R II version uses a shorter minimum focus distance of 0.5 m, made possible by the SLR's longer flange distance accommodating greater lens extension.

The absence of floating elements means that aberration correction is optimized for a single object distance (infinity). At closer focus distances, performance degrades gently — particularly field curvature and spherical aberration increase — but the overall correction remains excellent within the lens's intended use range.

---

## 10. Glass Selection Philosophy

The six glass positions in Example 9 (five distinct types) can be organized into three functional pairs that mirror each other across the stop. Values are the patent's e-line coordinates; the catalog family is the exact C′/e/F′ match:

| Position | Element | n_e | ν_e | Catalog family (e-line match) | Role |
|----------|---------|------|------|------|------|
| Front outer | L1 | 1.79227 | 47.15 | LaFN21 class | High-index collector |
| Rear outer | L6 | 1.72055 | 47.69 | LaF3 class | High-index collector |
| Front positive | L2 | 1.67133 | 41.64 | BaSF6 class | Moderate-index barium flint |
| Rear positive | L5 | 1.72055 | 47.69 | LaF3 class (shared with L6) | Lanthanum flint |
| Front negative | L3 | 1.73430 | 28.19 | SF10 (exact) | Dense flint (chromatic corrector) |
| Rear negative | L4 | 1.63003 | 35.45 | F1 class | Light/medium flint (chromatic corrector) |

Several patterns emerge from this arrangement:

**Dispersion pairing:** The outer elements (L1, L6) have nearly matched Abbe numbers (47.15, 47.69), providing excellent lateral color symmetry. The inner doublet negatives (L3, L4) have low Abbe numbers (28.19, 35.45) that provide the chromatic correcting power.

**Index contrasts at the cemented bonds:** The patent explicitly requires that the negative element in each doublet has a higher refractive index than its positive partner (n₃ > n₂ and n₅ > n₄). Although the flat bond surfaces have zero optical power, the index step refracts converging or diverging wavefronts at the interface, altering the aberration contributions of downstream surfaces. This is the mechanism by which the patent's index-difference conditions (n₃ − n₂ and n₅ − n₄) influence the correction balance — not through surface power, but through wavefront reshaping.

**High-index outer elements:** The use of lanthanum-containing glasses with n_e > 1.72 for all elements outside the negative flints keeps surface curvatures gentle throughout, which is essential for controlling higher-order aberrations at f/2.

**Economy of types:** By sharing the same glass (n_e = 1.72055, ν_e = 47.69) for both L5 and L6, the design reduces the number of distinct glass procurements from six to five — another manufacturing cost optimization.

**Glass identification:** Once the patent's e-line coordinates are compared with catalog dispersion evaluated at C′/e/F′, every one of the five glass types lands on a standard family to within Δn ≤ 0.00002 and Δν ≤ 0.1: SF10 exactly, and the LaFN21, BaSF6, F1 and LaF3 families. The earlier reading of this table — residuals of 0.003–0.010 pointing to proprietary Leitz melts — was an artifact of comparing e-line numbers with d-line catalog values. What the patent does not say is which supplier's glass was melted; the data file therefore labels each element as a coordinate-compatible catalog proxy (Schott LaFN21 and SF10, Hikari J-BASF6, Hoya E-F1 and LAF3) with the supplier marked unconfirmed. No partial-dispersion data are published, so no element is flagged as anomalous-dispersion.

---

## 11. Production Scaling

The patent prescription is stated at f = 100 mm. The production Summicron-M 50mm f/2 has a nominal focal length of approximately 50 mm, requiring a uniform scale factor of ≈0.50 applied to all linear dimensions (radii, thicknesses, spacings, and semi-diameters). Angular quantities (field angle, f-number) are scale-invariant and remain unchanged.

| Parameter | Patent (f = 100) | Production (f ≈ 50) |
|-----------|-----------------|-------------------|
| EFL | 100.0 mm | ≈50.0 mm |
| BFD | 58.88 mm | ≈29.4 mm |
| Total track | 69.92 mm | ≈35.0 mm |
| Overall length | 128.8 mm | ≈64.4 mm |
| Field angle | ±22.5° | ±22.5° (≈45° diagonal) |
| F-number | f/2 | f/2 |

The production M-mount lens weighs 240 g, accepts 39mm (E39) filters, and measures approximately 43.5 × 53 mm (diameter × length). The close focus distance is 0.7 m with a maximum reproduction ratio of 1:11.5. The Summicron-R II version is slightly larger (E55 filters, 250–300 g) with a closer MFD of 0.5 m.

**Semi-diameters.** The patent publishes no clear apertures, and its FIG. 2 is the generic schematic shared by all nine examples (its a₅ : a₆ proportion does not match Example 9), so the drawn rims are only a guide. Measured against the vertex spacing (27.3 px/mm at production scale), FIG. 2 draws L1 and L6 at equal rim heights (≈13 mm) and the two doublets at equal rim heights (≈11.3 mm). The stored front group is a ray-based estimate (f/2 marginal ray plus full-field chief ray with clearance: 15.0 / 14.0 / 13.0 / 12.5 / 11.0 mm, stop 7.8 mm) and sits within 15 % of the figure. The rear group is set toward the figure proportion — 10.0 / 10.5 / 10.5 mm for the rear doublet and 12.5 / 12.5 mm for L6 — with r₉ capped at 10.5 mm because L5's edge thickness falls to 0.87 mm there (0.56 mm at 11 mm). With these values the f/2 axial beam clears every surface by at least 16 %, the full-field chief ray (23.4° for Y = 21.6 mm) passes everywhere, and the geometric corner transmission at f/2 is about 44 % (roughly 1.7 EV including cos⁴), which is in the range expected of a 50 mm f/2 Gauss with a compact rear group.

---

## 12. Historical and Optical Significance

The Summicron-M 50/2 represents a masterclass in balancing optical performance against manufacturing pragmatism. Mandler's genius lay not in pushing the boundaries of optical complexity — as Zeiss's Erhard Glatzel was doing contemporaneously with computer-optimized designs of far greater element counts — but in extracting maximum performance from a minimum of optical surfaces, with deliberate attention to producibility.

The patent explicitly frames the design problem in economic terms: material costs, fabricating costs, and tooling costs. The strategy of maximizing flat surfaces and matched radii addresses all three — flat surfaces need no specialized diamond tools, matched radii share tooling, and the use of only five distinct glass types reduces procurement complexity. The patent even references a specific mounting arrangement (German Offenlegungsschrift 2,364,621) that takes particular advantage of planar surfaces for simplified assembly.

The design's longevity speaks for itself. Over four decades later, the same optical formula remains in production, and many reviewers consider it to outperform more complex modern designs in subjective image quality — particularly in the organic rendering of micro-contrast and the smooth transition from in-focus to out-of-focus regions. Peter Karbe, Leica's current head of optical design, acknowledged Mandler's enduring contribution after his death in 2005.

The lens was eventually complemented (not replaced) in 2012 by the APO-Summicron-M 50/2 ASPH — an eight-element, five-group design with aspherical and anomalous-dispersion elements, designed by Karbe. That the two lenses continue to be sold side by side, at vastly different price points, testifies to the enduring appeal of Mandler's 1974 design: a lens whose carefully chosen compromises have, for many photographers, aged into virtues.

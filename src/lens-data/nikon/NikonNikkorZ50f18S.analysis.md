# Optical Design Analysis: Nikon NIKKOR Z 50mm f/1.8 S

## Patent Reference and Design Identification

**Patent:** WO 2019/220618 A1
**Inventors:** Saburo Masugi, Tomoyuki Sashima
**Applicant:** Nikon Corporation
**Filed:** May 18, 2018 (PCT/JP2018/019269)
**Title:** Optical System, Optical Apparatus, and Method of Manufacturing Optical System
**Example details:** 第9実施例

This analysis is based on **Example 9 (第9実施例)** of international patent publication **WO 2019/220618 A1**, filed by Nikon Corporation on May 18, 2018 (PCT/JP2018/019269), with inventors Saburo Masugi and Tomoyuki Sashima. The patent covers an optical system, optical apparatus, and method of manufacturing the optical system, classified under IPC G02B 13/00 and G02B 13/18.

Example 9 corresponds to the production NIKKOR Z 50mm f/1.8 S based on the following confirmation criteria:

- **Element/group count**: 12 elements in 9 air-separated groups, matching Nikon's published specification exactly.
- **Special elements**: 2 aspherical elements and 2 ED (Extra-low Dispersion) elements, again matching the published specification.
- **Minimum focus distance**: The patent's close-focus object distance computes to exactly 400.0 mm, identical to the production lens's published 0.4 m minimum focus distance.
- **Focal length and aperture**: f = 51.60 mm at f/1.85, consistent with the marketed 50 mm f/1.8 (nominal values are routinely rounded for marketing purposes).
- **Field of view**: 2ω = 45.8°, consistent with Nikon's published specification.

The optical system designated as LS(9) in the patent comprises three functional lens groups arranged from the object side: a first lens group G1 with positive refractive power, a second lens group G2 with positive refractive power (the focusing group), and a third lens group G3 with negative refractive power.

---

## System-Level Specifications

| Parameter | Value |
|-----------|-------|
| Focal length (f) | 51.60 mm |
| F-number (FNO) | 1.85 |
| Half angle of view (ω) | 22.9° |
| Full angle of view (2ω) | 45.8° |
| Image height (Y) | 21.70 mm (full-frame 43.4 mm diagonal) |
| Total length (TL) | 92.330 mm |
| Back focus, air equivalent (BFa) | 12.554 mm |
| Total length, air equivalent (TLa) | 91.784 mm |

The 16 mm Z-mount flange distance and 55 mm inner diameter afforded the designers significant freedom compared to F-mount constraints, particularly in allowing larger rear elements and a short back focus — enabling the negative-power rear group that is central to this design's aberration correction strategy.

---

## Lens Group Architecture

### First Lens Group (G1) — Positive Power, Fixed

**Focal length**: 73.63 mm
**Role**: Primary light-gathering and initial aberration correction. G1 is fixed during focusing.

G1 consists of six elements arranged from the object side:

1. **L11 + L12 — Cemented Doublet** (Surfaces 1–3)
   - L11: Biconcave negative meniscus (nd = 1.67270, νd = 32.2)
   - L12: Positive meniscus, convex toward object (nd = 1.94595, νd = 18.0)

   This front cemented doublet serves as an **aberration pre-corrector**. The leading negative element, placed at the very front of the system, is unusual for a lens of this type — most traditional double-Gauss derivatives begin with a positive element. The patent (paragraph 0054) specifically notes that placing a negative lens at the front of G1 enables effective coma correction. L12 uses the coefficient-backed HOYA FDS18 / 946180 ultra-high-index, high-dispersion short flint family (nd = 1.94595, νd = 18.0), the highest refractive index in the system. This provides strong chromatic correction in a compact cemented pair, and the large index difference between L11 and L12 at the cemented interface creates a powerfully correcting buried surface.

2. **L13 — Positive Meniscus** (Surfaces 4–5)
   - Concave toward object (nd = 1.72916, νd = 54.6)

   A lanthanum crown glass element that provides positive power and continues the light convergence initiated by the cemented pair. Its meniscus shape helps control the angle of incidence on subsequent surfaces, reducing higher-order spherical aberration.

3. **L14 — Composite Aspherical Element** (Surfaces 6–8)
   - Thin aspherical layer on object side (nd = 1.56093, νd = 36.6, thickness = 0.100 mm) — composition unspecified; see discussion below
   - Lanthanum dense flint glass body, meniscus convex toward object (nd = 1.80400, νd = 46.6)

   This is the **first of two aspherical elements**. Table 9 gives a 0.100 mm layer (nd = 1.56093, νd = 36.6) followed by a 5.622 mm substrate (nd = 1.80400, νd = 46.6). Paragraph 0125 identifies the object-side asphere but does not name the layer's chemistry, supplier or manufacturing process. Composite construction is inferred from the thin bonded layer. The model renders and traces that layer separately, retaining its published dispersion; it does not identify a particular UV-curing resin. The extra modeled medium does not change the production count of twelve lens elements.

   The aspherical surface primarily targets **spherical aberration and coma** at wide apertures, operating on the converging marginal ray bundle before the aperture stop. The aspherical coefficients for surface 6 are (note: the model interprets κ = 1 as a spherical base; see the source limitation in the Aspherical Surface Analysis section):

   - κ = 1.00000 (sphere)
   - A4 = −4.74106 × 10⁻⁷
   - A6 = −3.40824 × 10⁻¹⁰
   - A8 = 2.15394 × 10⁻¹²
   - A10 = −1.54492 × 10⁻¹⁵

   The negative A4 coefficient indicates that the surface becomes less curved (flatter) toward the periphery compared to its base sphere, which is the classic correction profile for reducing positive spherical aberration in a converging beam.

4. **L15 + L16 — Cemented Doublet** (Surfaces 9–11)
   - L15: Biconvex positive (nd = 1.59319, νd = 67.9) — **low-dispersion glass, inferred ED candidate**
   - L16: Biconcave negative (nd = 1.64769, νd = 33.7)

   This is the inner cemented doublet positioned immediately before the aperture stop, playing a critical role in **axial chromatic aberration correction**. L15 has the low-dispersion 1.59319 / 67.9 coordinate, now modeled by the closer Hikari J-PSKH1 catalog curve; the patent does not identify its supplier or chemistry. When paired with L16's S-TIM22-class dense flint glass (high dispersion, νd = 33.7), the doublet achieves chromatic correction superior to what normal crown-flint pairs can provide. The J-PSKH1 proxy supplies an inferred anomalous-dispersion model; the patent does not publish partial dispersion for this element.

**Aperture Stop (S)** — Located at Surface 12, between G1 and G2. The patent (paragraph 0026) notes that placing the stop on the image side of G1 enables good correction of coma and astigmatism at close focus distances.

### Second Lens Group (G2) — Positive Power, Focusing Group

**Focal length**: 48.76 mm
**Role**: Internal focusing group. Moves 7.911 mm toward the object when focusing from infinity to closest distance.

G2 consists of three elements:

5. **L21 — Biconcave Negative Lens** (Surfaces 14–15)
   - nd = 1.64769, νd = 33.7

   This is a diverging element placed at the front of the focusing group. The patent (paragraph 0024) emphasizes that placing a negative lens at the object-most position of G2 is desirable for correcting field curvature. As the focusing group moves, the ray geometry through this element changes, and its negative power helps maintain a flat field across the image plane at varying focus distances. Table 9 places virtual surface 13 in air 2.700 mm ahead of the front vertex of L21. It moves with G2.

6. **L22 — Biconvex Positive Lens, Double Aspherical** (Surfaces 16–17)
   - nd = 1.77377, νd = 47.2

   This is the **second aspherical element** and the most optically sophisticated single element in the system. Both surfaces are aspherical, making it a double-asphere — a particularly expensive element to manufacture, requiring precise alignment of both aspherical profiles to a common optical axis.

   **Surface 16 (object side) aspherical coefficients:**
   - κ = 1.00000
   - A4 = −1.95205 × 10⁻⁷
   - A6 = 1.94342 × 10⁻⁸
   - A8 = −8.61846 × 10⁻¹¹
   - A10 = −2.07763 × 10⁻¹³

   **Surface 17 (image side) aspherical coefficients:**
   - κ = 1.00000
   - A4 = 1.47643 × 10⁻⁵
   - A6 = 2.08671 × 10⁻⁸
   - A8 = 8.44852 × 10⁻¹¹
   - A10 = −6.93210 × 10⁻¹³

   The image-side surface (17) carries significantly larger aspherical departure than the object side (A4 is roughly 75× larger), meaning it does the heavy lifting of the aspherical correction. This element, sitting within the focusing group, primarily corrects **spherical aberration, coma, and their variation during focusing**. Placing the asphere in the moving group is a deliberate design choice: as the group shifts, the aspherical correction tracks with the changing ray geometry, maintaining image quality across the focus range. The high-index lanthanum glass (nd = 1.77377) enables strong optical power in a thin element, reducing the group's mass and thereby the load on the stepping motor (STM) autofocus actuator.

7. **L23 — Positive Meniscus, Concave Toward Object** (Surfaces 18–19)
   - nd = 1.49782, νd = 82.6 — **very-low-dispersion glass, inferred ED candidate**

   This low-dispersion element is an inferred ED candidate, modeled with the source-coordinate-matched Hikari J-FKH1 dispersion curve. Its supplier and chemistry are not identified by the patent. With νd = 82.6, it is a very-low-dispersion glass, but the audit value does not match Ohara S-FPL53 or Hoya FCD100. Its placement within the focusing group means it provides **in-situ chromatic correction that tracks with focus position**, preventing longitudinal chromatic aberration (LoCA) from degrading as the lens focuses closer. This is a 6.400 mm thick element — the thickest in G2 — which provides substantial positive power to maintain the group's overall converging function while keeping dispersion minimal.

   Together, the three G2 elements form a modified triplet: negative-positive-positive. The negative leading element controls field curvature; the double-aspherical middle element handles monochromatic aberrations; and the trailing ED element suppresses chromatic errors. This combination allows the focusing group to maintain high optical performance from infinity to close focus while remaining compact and lightweight enough for responsive autofocus.

### Reconstructed clear apertures

Table 9 gives radii of curvature and axial spacings but no clear diameters. The ends of the meridional ray fans
in Figure 18 show how much of each off-axis beam reaches the image. Tracing those beams at infinity and 0.4 m
suggests two effective openings. The model limits the rear face of L13 (surface 5) to a radius of **16 mm**
while retaining the curved glass out to 19 mm. It also limits the beam at virtual surface 13 to a radius of
**10 mm**. Light passes through that plane without bending. The iris remains at surface 12.

These radii are estimates. The drawings do not establish the construction or exact position of a physical
mask. A restriction near the curved front of L21 gives similar ray fans. The model keeps the outline and flat
rim of that element as drawn. The inferred openings exclude peripheral rays, increasing off-axis vignetting
and changing the simulated MTF. At 0.4 m the rear opening also clips part of the axial beam.

### Focusing Mechanics

| Parameter | Infinity | Close Focus (β = −0.1565) |
|-----------|----------|---------------------------|
| Object distance (D0) | ∞ | 307.67 mm |
| Stop to virtual surface 13 (D12) | 10.320 mm | 2.409 mm |
| Virtual surface 13 to L21 (D13) | 2.700 mm | 2.700 mm |
| Stop-to-G2 optical gap (D12 + D13) | 13.020 mm | 5.109 mm |
| G2-to-G3 gap (D19) | 6.356 mm | 14.267 mm |
| Total focus travel | — | 7.911 mm |
| Overall object distance | ∞ | 400.0 mm (0.40 m) |

During focusing from infinity to close range, G2 moves 7.911 mm toward the object along the optical axis. The gap between the aperture stop and G2 contracts from 13.020 mm to 5.109 mm, while the gap between G2 and G3 expands correspondingly. G1 and G3 remain fixed. This inner-focus architecture eliminates any change in the lens's physical length and prevents the front element from rotating — both important for filter use and weather sealing.

### Third Lens Group (G3) — Negative Power, Fixed

**Focal length**: −81.76 mm
**Role**: Field flattening, final aberration correction, and telecentricity control.

G3 consists of three elements:

8. **L31 + L32 — Cemented Doublet** (Surfaces 20–22)
   - L31: Positive meniscus, concave toward object (nd = 1.94595, νd = 18.0)
   - L32: Negative meniscus, concave toward object (nd = 1.64769, νd = 33.7)

   This cemented pair uses the same HOYA FDS18 / 946180 ultra-high-index short flint family (nd = 1.94595, νd = 18.0) seen in L12, now functioning in a different context. L31's positive power combined with L32's negative power creates a net weakly-negative doublet that performs **lateral chromatic aberration correction** and contributes to field flattening. The cemented interface between two relatively high-dispersion glasses with different partial dispersions provides a buried surface for fine-tuning color correction independent of monochromatic power. The patent (paragraph 0025) confirms that having both positive and negative elements in G3 enables good correction of chromatic aberration and other residual aberrations.

9. **L33 — Plano-Concave Negative Lens** (Surfaces 23–24)
   - Concave toward object, flat on the image side (nd = 1.64769, νd = 33.7)

   The final optical element is a simple plano-concave diverging lens. Its flat rear surface (R = ∞) simplifies manufacturing and mounting. This element acts as a **field flattener**, counteracting the natural Petzval curvature of the positive-power system. The negative rear group is a hallmark of modern mirrorless lens design made possible by the short flange distance — with F-mount SLR lenses, the mirror box precluded placing negative elements this close to the image plane. The close proximity to the sensor means L33 operates on nearly-focused ray bundles, allowing it to flatten the field without introducing significant new aberrations.

**Optical Filter (FL)** — Source surfaces 25–26 describe the removable, interchangeable filter FL: a 1.600 mm plate of nd = 1.51680 and νd = 64.1, 10.500 mm behind L33 with D26 = 1.000 mm to the image plane at both focus states. The model carries it in `rearPlates` as a J-BK7A-class plate: every analysis traces it, but the diagram does not draw it. Its paraxial equivalent is the patent's air-equivalent back focus, 10.5 + 1.6/1.5168 + 1 = 12.555 mm (BFa 12.554), and the modeled physical track equals the patent's 92.330 mm. At close focus, D0 = 307.67 mm therefore gives the source's 400 mm object-to-image distance.

---

## Aspherical Surface Analysis

The lens contains three aspherical surfaces distributed across two elements:

| Surface | Element | Location | A4 Magnitude | Primary Correction Role |
|---------|---------|----------|-------------|------------------------|
| 6 | L14 (probable composite) | G1, before stop | 4.74 × 10⁻⁷ | Spherical aberration, coma |
| 16 | L22 (object side) | G2, focusing group | 1.95 × 10⁻⁷ | Fine spherical, focus tracking |
| 17 | L22 (image side) | G2, focusing group | 1.48 × 10⁻⁵ | Primary spherical, coma, focus tracking |

Surface 17 carries by far the largest aspherical departure (its A4 coefficient is roughly 30× and 75× larger than surfaces 6 and 16, respectively). This makes it the primary aspherical corrector in the system. Its placement on the image side of L22 within the focusing group is strategically important: as G2 translates during focusing, the aspherical correction automatically adapts to the changing ray geometry.

The model retains the following even-polynomial interpretation of the patent coefficients:

X(y) = (C·y²) / [1 + √(1 − κ·C²·y²)] + A₄y⁴ + A₆y⁶ + A₈y⁸ + A₁₀y¹⁰

where X(y) is the sag at height y from the axis, C = 1/R is the paraxial curvature, κ is the conic constant, and Aᵢ are the aspherical coefficients. **Convention limitation:** The model assumes κ appears directly under the radical (not as 1+κ). In this convention, κ = 1 denotes a spherical base surface and κ = 0 a paraboloid. All three aspherical surfaces in Example 9 list κ = 1.00000; the retained interpretation makes them polynomial departures from a spherical base. This differs from the Zemax/ISO convention where K = 0 is a sphere; the conversion is K_Zemax = κ_patent − 1. The inspected WO 2019/220618 A1 pp19–20 and national grant JP 7131609 B2 pp11–12 refer to equation (A) in ¶0061, but the equation itself is absent from both inspected publications. The numerical coefficients were verified against Table 9; the conic convention remains a source-verification follow-up, not a newly verified patent fact.

---

## Glass Selection and Chromatic Correction Strategy

The design employs 8 distinct glass types across 12 elements (several types are reused). The chromatic correction strategy is layered across all three groups:

### ED Glass Pair

The two ED elements work in concert despite being in different groups:

- **L15** (G1, nd = 1.59319, νd = 67.9): A low-dispersion glass modeled with the coordinate-matched J-PSKH1 spectral proxy; its APD designation is inferred. Located in G1's inner cemented doublet before the stop, it corrects axial chromatic aberration for the primary convergence of the entrance pupil.

- **L23** (G2, nd = 1.49782, νd = 82.6): A very-low-dispersion glass modeled with the coordinate-matched J-FKH1 spectral proxy; its APD designation is inferred. The patent value is not an S-FPL53/FCD100 match. Its position within the focusing group means it provides chromatic correction that tracks with focus, preventing LoCA from degrading at close distances.

### Ultra-High-Index Elements (nd = 1.94595)

Two elements use this extreme refractive index (L12 in G1 and L31 in G3). The patent gives nd = 1.94595 and νd = 18.0, corresponding to 946180 code glass. HOYA FDS18 is a coefficient-backed public match for this code and nd/νd pair; the patent itself does not prove the production vendor. Its extremely high refractive index allows strong optical power from gentle surface curvatures, while its high dispersion helps create a chromatic correction lever in cemented doublets. The symmetric placement of these elements near the front and rear of the system contributes to overall chromatic balance.

### Dense Flint Group (nd = 1.64769, νd = 33.7)

This glass type appears in four elements: L16, L21, L32, and L33. Its moderate-high dispersion makes it useful as the negative-power partner in achromatic combinations. The repeated coordinate does not identify procurement arrangements or production glass suppliers.

### Complete Glass Map

| Element | nd | νd | Glass Class | Optical Role |
|---------|-----|-----|-------------|-------------|
| L11 | 1.67270 | 32.2 | Dense flint (S-TIM25 class) | Front negative corrector |
| L12 | 1.94595 | 18.0 | FDS18 / 946180 ultra-high-index short flint | Chromatic correction, high-power cemented surface |
| L13 | 1.72916 | 54.6 | Lanthanum crown (S-LAL18 class) | Positive convergence |
| L14 layer | 1.56093 | 36.6 | Thin-layer medium; composition unspecified | Aspherical layer on glass substrate |
| L14 glass | 1.80400 | 46.6 | Lanthanum dense flint (S-LAH65V class) | Aspherical convergence element |
| L15 | 1.59319 | 67.9 | J-PSKH1 spectral proxy (inferred ED) | Primary chromatic correction |
| L16 | 1.64769 | 33.7 | Dense flint (S-TIM22 class) | Achromatizing partner to L15 |
| L21 | 1.64769 | 33.7 | Dense flint (S-TIM22 class) | Field curvature control in focus group |
| L22 | 1.77377 | 47.2 | M-TAF401 spectral proxy (774472 coordinate) | Double-aspherical corrector |
| L23 | 1.49782 | 82.6 | J-FKH1 spectral proxy (inferred ED) | Focus-tracking chromatic correction |
| L31 | 1.94595 | 18.0 | FDS18 / 946180 ultra-high-index short flint | Rear chromatic balance |
| L32 | 1.64769 | 33.7 | Dense flint (S-TIM22 class) | Lateral color correction |
| L33 | 1.64769 | 33.7 | Dense flint (S-TIM22 class) | Field flattener |

---

## Conditional Expression Compliance

The patent defines ten conditional expressions that constrain the design space. Example 9 satisfies all of them, and the values below have been independently recalculated and verified against the patent's stated values:

| Expression | Formula | Computed Value | Patent Value | Range |
|------------|---------|---------------|--------------|-------|
| (1) | FNO × (f1/f) | 2.640 | 2.645 | 0.50–5.50 |
| (2) | TLa / f | 1.779 | 1.779 | 0.50–5.00 |
| (3) | f2 / (−f3) | 0.596 | 0.596 | 0.20–1.20 |
| (4) | f / f2 | 1.058 | 1.058 | 0.010–5.000 |
| (5) | f1 / f2 | 1.510 | 1.510 | 0.010–5.000 |
| (6) | BFa / f | 0.243 | 0.243 | 0.100–0.500 |
| (7) | fF / fR | 0.748 | 0.748 | 0.10–3.00 |
| (8) | TLa / (−f3) | 1.123 | 1.123 | 0.30–4.00 |
| (9) | TLa / f1 | 1.247 | 1.247 | 0.50–4.00 |
| (10) | 2ω | 45.8° | 45.8° | 15.0°–85.0° |

The slight discrepancy in condition (1) (2.640 computed vs. 2.645 stated) is attributable to intermediate rounding in the patent's group focal length values, which are given to only two decimal places.

**Interpretation of key conditions:**

- **Condition (1)** effectively constrains the F-number contribution of G1 alone. At 2.645, G1 operates at roughly f/2.6 — fast enough to require careful coma correction (hence the front negative element and aspherical L14) but not so fast as to demand extreme glass curvatures.

- **Condition (3)** at 0.596 represents the balance between G2 and G3 power. Values in the range of 0.5–0.7 indicate that G2's focusing power is well-matched to G3's field-flattening power, minimizing aberration variation during focusing (paragraph 0021–0023).

- **Condition (6)** at 0.243 means the back focus is roughly a quarter of the focal length — short enough to exploit the Z-mount's close flange distance, but long enough to accommodate the sensor stack and filter.

---

## Design Philosophy and Context

The NIKKOR Z 50mm f/1.8 S represents a fundamental departure from the double-Gauss designs that dominated Nikon's 50mm lens lineup for over 50 years. Where the classic AI Nikkor 50mm f/1.8 achieved its performance with 6 elements in 4 groups and no special glass, this Z-mount successor uses twice as many elements with ED glass and aspherical surfaces.

The positive-positive-negative (G1-G2-G3) group structure with inner focusing through G2 is an architecture well-suited to mirrorless systems. The fixed negative rear group acts as a permanent field flattener sitting close to the sensor — a position that was physically impossible in SLR designs due to the mirror box. This architectural freedom is the primary reason mirrorless 50mm lenses have achieved performance levels that were previously the exclusive domain of exotic designs like the Zeiss Otus.

The inner-focus design also means the lens maintains a constant physical length and the front element does not rotate, facilitating the weather-sealed construction that earned the lens its S-Line designation. The three-element focusing group includes a very-low-dispersion positive element; its production glass density is not supplied by the patent. A stepping motor drives the group for autofocus.

---

## References

1. WO 2019/220618 A1. "Optical System, Optical Apparatus, and Method for Manufacturing Optical System." Nikon Corporation. Filed 2018-05-18, Published 2019-11-21.
2. JP 2012-234169 A. Referenced as prior art (inner-focus single focal length optical system).
3. Nikon Corporation. "NIKKOR Z 50mm f/1.8 S" product specifications. Nikon Imaging.

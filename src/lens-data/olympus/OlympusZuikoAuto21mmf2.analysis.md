# Olympus OM Zuiko Auto-W 21mm f/2 — Optical Design Analysis

## Patent Source

**Patent:** US 4,210,388
**Inventor:** Yoshitsugi Ikeda
**Assignee:** Olympus Optical Company Limited, Tokyo
**Priority:** JP 52/27700, March 14, 1977
**Filed:** March 8, 1978
**Granted:** July 1, 1980
**Title:** Large-Aperture Wide-Angle Lens System for Photographic Cameras

The data file corrects two values in the US table. The radii r₁₇ and r₂₀ are printed without their minus signs; the German grant of the same application, DE 28 11 023 C2, prints both (§8).

This analysis covers the single numerical example given in the patent, which describes the optical design underlying the production Olympus OM Zuiko Auto-W 21mm f/2 lens.

---

## 1. Production Lens Overview

The Olympus OM Zuiko Auto-W 21mm f/2 was introduced circa 1978–1979 as the world's first 21mm-focal-length SLR lens with an f/2 maximum aperture. It was designed for the Olympus OM bayonet mount (46 mm flange-to-film distance) and remained in production until the OM system was discontinued. Key manufacturer specifications:

- **Focal length:** 21 mm
- **Maximum aperture:** f/2
- **Minimum aperture:** f/16
- **Angle of view:** 92°
- **Optical construction:** 11 elements in 9 groups (production)
- **Minimum focus distance:** 0.20 m (7.9 in.)
- **Focus method:** Straight helicoid with floating elements
- **Filter thread:** 55 mm
- **Aperture blades:** 6
- **Weight:** 250–266 g
- **Length:** 49 mm (from mount flange)
- **Aspherical surfaces:** None — entirely spherical design

The production lens uses a floating-element close-focus correction system described in Olympus literature as a "close distance aberration correction mechanism." Olympus also advertised the use of "new type of optical glass," referring to the high-index lanthanum crown and dense flint glasses that appear extensively in the prescription.

---

## 2. Patent vs. Production: Element Count

The patent describes a design of **"eight components of ten lens elements"** — but this count treats the split fourth component (L4a + L4b) as a single element. Counting each physical glass piece individually yields **11 elements in 9 air-separated groups**, which matches the production lens's specification of **11 elements in 9 groups**. The patent and production optical designs are therefore likely identical in element count, and the "discrepancy" is purely a counting convention: the inventor counted the conceptually-divided component 4 as one element rather than two.

The production lens additionally features a floating-element close-focus system described in Olympus literature, but this may be implemented through variable air gaps within the existing 11-element layout rather than requiring additional glass elements. The patent provides only the infinity-focus prescription.

For the data file, L4a and L4b are modeled as separate elements (11 entries in the elements array), consistent with the production lens element count.

---

## 3. Design Architecture

The lens is a **retrofocus (inverted telephoto)** design, necessary for SLR cameras to provide sufficient back focal distance for mirror clearance. The patent organizes the system into three major groups:

**L₁ — Front Diverging Group** (Elements 1, 2, 3): Three meniscus lenses with strong net negative power (f ≈ −15.8 mm at production scale). This group diverges the incoming beam, increasing the back focal distance well beyond the system focal length. The group's combined power is dominated by the two strongly negative menisci (L2 and L3), with L1 providing weak positive power for aberration balancing.

**L₂ — Front Converging Group** (Elements 4a, 4b, 5, 6): Four elements with net positive power (f ≈ +23.9 mm at production scale). This group begins reconverging the diverged beam. Component 4 (L4a + L4b) is the divided element containing the patented flare stop E. The cemented doublet (L5 + L6) provides chromatic correction within the group.

**L₃ — Rear Converging Group** (Elements 7, 8, 9, 10): Four elements with net positive power (f ≈ +36.4 mm at production scale). This group completes the convergence of light toward the focal plane. It contains a negative cemented doublet (L7 + L8) followed by two positive singlets of nearly equal power, the meniscus L9 and the biconvex L10.

The aperture stop S is located in the large air gap between the front converging and rear converging groups (d₁₃ = 17.67 mm at patent scale, 3.71 mm at production scale), consistent with the patent's description: "an aperture stop S is arranged in the airspace formed between the front converging lens group L₂ and the rear converging lens group L₃." The patent does not tabulate the position. Fig. 7 draws the stop close behind L6, 18% of the way into the gap, and the data file uses that measurement.

---

## 4. Aspherical Surfaces

**There are no aspherical surfaces in this design.** All 20 optical surfaces are spherical. This is consistent with mid-to-late 1970s manufacturing technology, when precision aspherical molding was not yet practical for mass-production photographic lenses. The design achieves its aberration correction through the sheer element count (11 elements), judicious glass selection, and the careful placement of the flare stop and aperture stop.

---

## 5. The Flare Stop — The Patent's Central Innovation

The most distinctive feature of this patent is the **flare stop E**, a fixed ring inside the front converging group that controls coma flare in off-axis pencils. It is distinct from the main aperture stop S.

In a retrofocus wide-angle design, the effective aperture of off-axis (oblique) pencils is often larger than the paraxial aperture because the front diverging group bends marginal off-axis rays inward. This can cause the aperture efficiency to exceed 100% at intermediate image heights, producing excessive lower-rim coma flare that degrades image contrast — particularly at maximum aperture.

The inventor's solution was to identify the point where the paraxial marginal ray l₀ intersects the outermost ray l₂ of the most oblique (marginal field) pencil. A ring stop with radius equal to the distance from the optical axis to this intersection point is placed at that position. This selectively intercepts the excessive lower rays of zonal oblique pencils without significantly reducing the aperture ratio or the marginal-field illumination.

In the patent prescription (col. 4), this intersection falls within the fourth lens component of the front converging group. Since it would be impractical to place a stop inside a solid glass element, Ikeda divided this component along a flat plane into two elements (L4a and L4b), creating a narrow air gap (d₈ = 3.26 mm at patent scale, 0.685 mm at production scale) in which the flare stop ring is fitted. Both elements use the same glass (nd = 1.61659, vd = 36.6) and have flat mating surfaces (r₈ = r₉ = ∞), so the division introduces no additional optical power and minimal aberration impact.

The patent applies the same rule a second time. Column 4 and claim 6 add a stop E′ in the rear converging group, which trims the upper rays of the marginal pencil. Fig. 7 draws it in the narrow air space between L9 and L10.

**Sizes in the data file.** The patent prints neither diameter, but its rule fixes both: each ring has the radius at which the on-axis f/2 ray passes it. An exact trace puts that ray at 6.85 mm at the plane where Fig. 7 draws E, and at 9.99 mm at E′. The data file carries rings of 6.86 mm and 10.0 mm. The ray ends plotted in Fig. 8 confirm them. At 8.6 mm image height the lower ray stops at 6.80–6.93 mm in the plane of E, and the upper ray at 9.97 mm in the plane of E′. At 21.6 mm the upper ray stops at 10.10 mm there.

**Effect.** Fig. 8 shows the long lower tail of coma at 8.6 mm image height cut off by E, while Fig. 10B shows the gain in tangential MTF. Fig. 9 plots the cost: with E, the aperture efficiency falls to about 79% at 8.6 mm, against 97% without it, and the two curves meet at about 40% in the corner. The ring therefore removes light from the middle of the field and leaves the corner alone.

---

## 6. Element-by-Element Analysis

### Prescription Data

The patent normalizes all dimensions to a stated focal length of f = 100. For the data file, all R, d, and sd values are scaled ×0.21 to the production focal length of 21 mm. An independent ABCD-matrix paraxial ray trace of the corrected table yields f = 99.99 at patent scale and 21.00 mm at production scale.

All focal lengths reported below are thick-lens (ABCD matrix) values at production scale (×0.21). Patent-scale values can be recovered by dividing by 0.21.

| Surface | R (patent) | R (prod.) | d (patent) | d (prod.) | nd | Element | Notes |
|---------|-----------|-----------|-----------|-----------|-----|---------|-------|
| S1 | +205.67 | +43.191 | 18.60 | 3.906 | 1.639 | L1 front | |
| S2 | +529.30 | +111.153 | 0.60 | 0.126 | 1.0 | air | |
| S3 | +101.53 | +21.321 | 6.28 | 1.319 | 1.734 | L2 front | |
| S4 | +52.977 | +11.125 | 23.26 | 4.885 | 1.0 | air | |
| S5 | +227.95 | +47.870 | 5.63 | 1.182 | 1.7725 | L3 front | |
| S6 | +62.233 | +13.069 | 10.70 | 2.247 | 1.0 | air | |
| S7 | +640.47 | +134.499 | 15.86 | 3.331 | 1.61659 | L4a front | |
| S8 | ∞ (flat) | ∞ | 3.26 | 0.685 | 1.0 | air | Flare stop E |
| S9 | ∞ (flat) | ∞ | 23.26 | 4.885 | 1.61659 | L4b front | |
| S10 | −2015.3 | −423.213 | 0.47 | 0.099 | 1.0 | air | |
| S11 | +110.65 | +23.237 | 6.98 | 1.466 | 1.6968 | L5 front | |
| S12 | +68.419 | +14.368 | 36.28 | 7.619 | 1.5934 | L5/L6 junction | Cemented |
| S13 | −170.19 | −35.740 | 17.67 | 3.711 | 1.0 | air | Aperture stop S, 0.668 mm behind S13 |
| S14 | −1046.5 | −219.765 | 17.58 | 3.692 | 1.72 | L7 front | |
| S15 | −88.372 | −18.558 | 6.98 | 1.466 | 1.84666 | L7/L8 junction | Cemented |
| S16 | +212.47 | +44.619 | 10.00 | 2.100 | 1.0 | air | |
| S17 | −232.47 | −48.819 | 13.95 | 2.930 | 1.713 | L9 front | US table prints +232.47 |
| S18 | −88.093 | −18.500 | 0.47 | 0.099 | 1.0 | air | Flare stop E′ |
| S19 | +459.95 | +96.590 | 13.95 | 2.930 | 1.72 | L10 front | |
| S20 | −199.86 | −41.971 | — | — | 1.0 | air → image | US table prints +199.86 |

### Element Details

**Element 1 (L1) — Positive Meniscus**
Glass: nd = 1.639, vd = 44.9 [639/449] — code-labeled as **639449 LAC14 / BaLF5-class** because no exact public coefficient-backed catalog match is available. Thick-lens focal length: f ≈ +108.1 mm. Shape: positive meniscus with convex side toward the object (R₁ = +205.67, R₂ = +529.30). As the first element of the front diverging group, L1 acts as a weak positive collector. Its positive power partially offsets the strong negative power of L2 and L3, moderating the total group divergence for aberration control. The relatively low refractive index and moderate Abbe number place it in the lanthanum crown family — a good choice for managing lateral color in the front group.

**Element 2 (L2) — Negative Meniscus**
Glass: nd = 1.734, vd = 51.5 [734/515] — **OHARA S-LAL59 / LaK9-class** catalog match. Thick-lens focal length: f ≈ −33.5 mm. Shape: negative meniscus with concave side toward the image (R₃ = +101.53, R₄ = +52.977). This is the first of two strongly negative menisci that create the retrofocus effect. The high refractive index (1.734) allows strong curvatures at manageable surface slopes. The negative power diverges the beam, extending the back focal distance beyond the system's focal length to provide clearance for the SLR mirror.

**Element 3 (L3) — Negative Meniscus**
Glass: nd = 1.7725, vd = 49.6 [772/496] — **OHARA S-LAH66**. Thick-lens focal length: f ≈ −23.6 mm. Shape: negative meniscus with concave side toward the image (R₅ = +227.95, R₆ = +62.233). The strongest negative element of the front group. Together with L2, it provides the dominant diverging power of the front group. Using the highest-index glass in the front group (nd = 1.7725) minimizes the curvatures needed for strong negative power, helping control higher-order aberrations. The lanthanum crown glass family (vd ≈ 49.6) provides good color correction properties.

**Elements 4a and 4b (L4a + L4b) — Split Plano-Convex Pair**
Glass: nd = 1.61659, vd = 36.6 [617/366] — **SUMITA F4 catalog equivalent**, code 617366; production supplier unspecified. L4a (R₇ = +640.47, R₈ = flat): f ≈ +218.1 mm. L4b (R₉ = flat, R₁₀ = −2015.3): f ≈ +686.4 mm. Originally a single thick positive element, this component was divided along a flat plane to accommodate the flare stop E. Both halves use the same patent glass. The flat mating surfaces mean the split introduces no additional refractive power.

**Elements 5 and 6 (L5 + L6) — Cemented Doublet (D1, Positive)**
L5: nd = 1.6968, vd = 55.5 [697/555] — **OHARA S-LAL14 / LaK8-class** catalog match. L6: nd = 1.5934, vd = 34.8 [593/348] — **593348 LF7-class** code label with no exact public Sellmeier match. Combined thick-lens focal length: f ≈ +26.8 mm. L5 is a negative meniscus (R₁₁ = +110.65, R₁₂ = +68.419; f ≈ −58.0 mm) and L6 is biconvex positive (R₁₂ = +68.419, R₁₃ = −170.19; f ≈ +18.3 mm). The doublet has a non-standard arrangement: the crown element (L5, higher vd) carries negative power while the flint element (L6, lower vd) carries positive power. This "reversed" achromat configuration is employed in retrofocus designs specifically to correct lateral chromatic aberration, which in a standard achromat arrangement would be overcorrected by the strongly negative front group.

**Elements 7 and 8 (L7 + L8) — Cemented Doublet (D2, Negative)**
L7: nd = 1.72, vd = 43.7 [720/437] — **OHARA S-LAM52 / LaF3-class** catalog match. L8: nd = 1.84666, vd = 23.9 [847/239] — **OHARA S-NPH53 / SF57-class** catalog match. Combined thick-lens focal length: f ≈ −34.0 mm. L7 is a positive meniscus (R₁₄ = −1046.5, R₁₅ = −88.372; f ≈ +27.9 mm) and L8 is biconcave negative (R₁₅ = −88.372, R₁₆ = +212.47; f ≈ −15.3 mm). This is the primary achromatic corrector in the rear group. L8 uses the highest-index (nd = 1.84666) and most dispersive (vd = 23.9) glass in the entire system — a dense flint chosen specifically for its high dispersion, which provides strong chromatic correction. The net negative power of this doublet works in combination with the two positive singlets behind it for overall chromatic balance.

**Element 9 (L9) — Positive Meniscus**
Glass: nd = 1.713, vd = 53.9 [713/539] — **713539 LaK21 / LAC11-class** code label with no exact public Sellmeier match. Thick-lens focal length: f ≈ +40.2 mm. Shape: positive meniscus with its concave side toward the object (R₁₇ = −232.47, R₁₈ = −88.093), as claim 7 states. The weak concave front faces the concave rear of L8 across an air space, and Fig. 7 draws the two elements meeting at the rim. The steeper rear face carries the positive power.

**Element 10 (L10) — Biconvex Positive**
Glass: nd = 1.72, vd = 50.2 [720/502] — **OHARA S-LAL10 / LaK14-class** catalog match. Thick-lens focal length: f ≈ +41.0 mm. Shape: biconvex, with the stronger curve toward the image (R₁₉ = +459.95, R₂₀ = −199.86). Claim 7 names it a positive lens. L9 and L10 share the final convergence almost equally. Dividing that power between two high-index crowns keeps the ray bending at each face moderate at f/2.

---

## 7. Glass Selection and Chromatic Strategy

The design makes extensive use of lanthanum-series glasses, which were considered "new" optical materials in the late 1970s. Of the ten distinct glass types used across the eleven elements (L4a and L4b share the same glass), seven are lanthanum crowns or lanthanum flints:

| Glass Family | Elements | nd Range | vd Range | Role |
|-------------|----------|----------|----------|------|
| La Crown (LAC/LaK) | L1, L2, L3, L5, L9, L10 | 1.639–1.7725 | 44.9–55.5 | High-index positive/negative elements |
| La Flint (LAF/LaF) | L7 | 1.72 | 43.7 | Moderate-dispersion positive in rear doublet |
| Dense Flint (SF/FDS) | L8 | 1.84666 | 23.9 | Primary chromatic corrector |
| SUMITA F4 catalog equivalent | L4a, L4b | 1.61659 | 36.6 | Split element; code 617366, production supplier unspecified |
| Light Flint (LF/FF) | L6 | 1.5934 | 34.8 | Positive element in reversed achromat |

The chromatic correction strategy is noteworthy. The front diverging group uses only lanthanum crown glasses with relatively high vd values (44.9–51.5), keeping lateral color manageable despite the strong negative powers. The front converging group pairs these with a "reversed" achromatic doublet (crown negative + flint positive) to correct the lateral color specifically induced by the retrofocus configuration. The rear group uses a more conventional approach for axial chromatic correction: a lanthanum-flint positive paired with a dense-flint negative, followed by two lanthanum-crown positives.

The Petzval sum, computed surface-by-surface using Σ(n′−n)/(n·n′·R), is +0.00130 at patent scale. The corresponding Petzval radius is about 768 at patent scale and 161 mm at production scale, or 7.7 times the focal length in both cases. This is a flat field for a large-aperture wide-angle design. The strong negative front group offsets most of the positive contribution of the rear groups.

---

## 8. Prescription Check and Source Corrections

The US table (col. 3, repeated in claim 7) prints r₁₇ = 232.47 and r₂₀ = 199.86. Both lack a minus sign. An ABCD-matrix paraxial trace shows the effect:

| Parameter | As printed (f = 100 scale) | Corrected (f = 100 scale) | Corrected, production scale (×0.21) |
|-----------|---------------------------:|--------------------------:|------------------------------------:|
| Focal length | 135.67 | 99.99 | 21.00 mm |
| Back focal distance (BFD) | 218.05 | 177.34 | 37.24 mm |
| BFD / focal length | 1.607 | 1.774 | 1.774 |
| First to last vertex | 231.78 | 231.78 | 48.67 mm |

Four kinds of evidence from the source support the correction:

1. **Stated focal length.** The patent gives f = 100. Only the corrected table reproduces it.
2. **The same application in German.** DE 28 11 023 C2 prints r₁₇ = −232.47 and r₂₀ = −199.86, and every other radius, thickness, index and Abbe number agrees with the US table. These values were read from the Google Patents text of the grant, not from a page image.
3. **The claims and the drawing.** Claim 7 calls component 7 a "positive meniscus" and component 8 a "positive lens component". Both descriptions fit only the negative radii. Fig. 7 draws the rim of L9 about 0.8 mm thick at 10 mm from the axis, where the printed radii would leave no glass at all.
4. **The aberration plots.** An exact trace of the corrected table follows Fig. 11 (values at f = 100):

| Fig. 11 curve | Printed | Traced |
|---|---:|---:|
| Spherical aberration, largest negative value | −0.53 | −0.51 |
| Spherical aberration, f/2 margin | +0.47 | +0.45 |
| Sagittal field curve, largest negative value | −1.24 | −1.31 |
| Sagittal field curve, 46° | +0.9 | +1.2 |
| Meridional field curve, largest negative value | −1.0 | −1.1 |
| Meridional field curve, 46° | −0.7 | −0.4 |
| Distortion, largest value | −3.1% | −3.1% |
| Distortion, 46° | −2.3% | −2.2% |

The two field curves agree least at 46°. Both turn steeply there: the traced sagittal curve rises by 1.3 over the last two degrees.

**Aperture.** The data file states f/2 and sizes the iris from the paraxial marginal ray, 8.47 mm. The real ray that enters at the paraxial f/2 height reaches the stop plane at 9.47 mm, because the front group has strong pupil aberration. The modeled lens therefore admits an on-axis beam of about f/2.2. Fig. 7 draws the stop at 8.95 mm.

---

## 9. Focus Mechanism

The patent provides only the infinity-focus prescription and does not describe the focusing mechanism. However, manufacturer literature for the production lens specifically highlights "floating elements" and a "close distance aberration correction mechanism" that enables the remarkably short minimum focus distance of 0.20 m (7.9 inches).

In a floating-element design, two or more element groups move independently during focusing, with their relative spacing changing as a function of focus distance. This corrects aberrations — particularly field curvature, astigmatism, and coma — that would otherwise degrade severely at close conjugates in a wide-angle retrofocus design.

Without the close-focus prescription data, the data file uses a **unit-focus approximation** (only the BFD changes) with the close-focus BFD solved for an object 0.20 m from the image plane: 40.92 mm, an extension of 3.68 mm. This is a modeling choice. The production lens moves its groups by different amounts, which the patent does not describe.

---

## 10. Semi-Diameters

The patent does not list semi-diameters. The data file takes them from Fig. 7, at a scale of 19.38 px/mm set by the drawn distance from r₁ to r₂₀. The largest is the 18.7 mm of L1. L4 through L8 share one rim height of 10.5 mm, L9 reaches 10.0 mm and L10 reaches 11.0 mm.

**Elements that touch at the rim.** Fig. 7 draws three pairs meeting at their edges: L2 with L3, L3 with L4a, and L8 with L9. The tabulated radii and air spaces put these contacts at 9.82, 7.65 and 9.84 mm from the axis. The modeled faces end just inside contact, at 9.8, 7.6 and 9.8 mm. Fig. 8 gives an independent check on the second pair: the plotted lower ray ends cross r₆ at 7.65–7.70 mm, where the rear face of L3 meets L4a.

**Flat lands.** The concave rear faces of L2 and L3 are much smaller than their rims. Fig. 7 draws L2 with a flat land from the edge of the curve out to 13.4 mm, and L3 with a sloping one out to 11.4 mm. The data file draws both lands flat, so the rear edge of L3 looks squarer than in the patent. The lands do not affect the ray trace.

---

## 11. Summary of Key Findings

1. **No aspherical surfaces.** The design is entirely spherical, achieving its performance through 11 elements, careful glass selection, and the flare-stop innovation.

2. **Extensive use of lanthanum glasses.** Seven of the ten distinct glass types are lanthanum crowns or lanthanum flints — the "new optical glass" referenced in Olympus marketing materials.

3. **Novel flare stop (E).** The patent's central contribution is a ring-shaped flare stop inserted between the two halves of a divided positive element, placed at the intersection of the paraxial marginal ray and the outermost off-axis ray. This limits coma flare in off-axis pencils without reducing the f-number or the corner illumination. A second ring, E′, does the same for the upper rays in the rear group. The data file models both.

4. **"Reversed" achromat in the front converging group.** The cemented doublet L5+L6 uses a crown-negative/flint-positive arrangement (opposite to the standard achromat) to correct lateral chromatic aberration specific to the retrofocus configuration.

5. **Dense flint SF57 for chromatic correction.** Element 8 (nd = 1.84666, vd = 23.9) provides the strongest chromatic dispersion in the system, essential for balancing the multiple high-index positive elements.

6. **Element count resolved.** The patent's "10 elements" count treats the split component 4 (L4a + L4b) as one element; counting each physical glass piece yields 11 elements in 9 groups, matching the production lens specification exactly.

7. **Two misprinted signs.** The US table lacks the minus signs of r₁₇ and r₂₀. With them the prescription reaches the stated f = 100, matches the shapes named in claim 7 and reproduces Fig. 11. The data file carries the corrected values.

8. **Close-focus approximation.** The data file uses unit-focus (BFD-only) approximation since the patent does not provide floating-element close-focus data.

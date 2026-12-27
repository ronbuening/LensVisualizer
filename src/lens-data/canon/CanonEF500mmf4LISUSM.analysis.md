# CANON EF 500mm f/4 L IS USM

## Patent Reference and Design Identification

**Patent:** US 6,115,188 A  
**Application Number:** 09/172,164  
**Priority:** 1997-10-16; 1997-12-01; 1998-09-11  
**Filed:** 1998-10-14  
**Granted:** 2000-09-05  
**Inventors:** Akihiro Nishio; Hideki Ogawa; Makoto Misaka  
**Assignee:** Canon Kabushiki Kaisha  
**Title:** _Optical System and Optical Apparatus Having the Same_

Numerical Example 24 is the fixed prescription used for this model. The patent gives a design focal length of
490.56 mm, an f-number of 4.1, and a full field angle of 5.0°. Figure 87 identifies the front protection plate HG,
the three-part first lens unit L1, the axially movable focus unit L2, aperture stop SP, the three-part third lens unit
L3, transverse motion of L3b for image stabilization, rear filter FL, flare cutter FC, and image plane IP. Figure 91
shows the corresponding aberration plots at Fno/4.1 and a 2.5° half-field.

The correlation to the production Canon EF 500mm f/4L IS USM is based on convergent evidence rather than on focal
length alone:

1. The patent's 490.56 mm, f/4.1, 5.0° design is consistent with a marketed 500 mm f/4 full-frame supertelephoto while
   preserving the distinction between exact design and rounded product specifications.
2. The raw Example 24 path contains 17 media elements in 13 air-separated groups when HG and FL are counted. Canon
   independently specifies 17 elements in 13 groups and states that the protection glass and rear filter are included
   in that count.
3. The prescription contains two elements at the 1.496999 / 81.5 low-dispersion coordinate and one unique
   1.433870 / 95.1 coordinate. Canon independently specifies two UD elements and one fluorite element in the production
   lens. The assignment of these patent coordinates to the production special elements is a correlation inference, not
   a material declaration by the patent.
4. The patent places focusing in the compact negative L2 unit and stabilization in the transversely movable L3b
   subunit. Canon independently identifies image stabilization and a lightweight focusing-lens group as product
   features.
5. The patent's 1997-1998 priority/filing sequence precedes Canon's July 1999 market introduction.

Canon does not identify US 6,115,188 as the production prescription on the product page. The production-to-patent link
therefore remains an author/modeling correlation supported by the independent product specifications above.

The data file uses the native patent scale. No dimensional scale factor is applied. The marketed values are stored as
500 mm and f/4, while the design values remain 490.56 mm and f/4.1.

## Optical Architecture

Example 24 is a positive-negative-positive inner-focus telephoto system. The first unit L1 is itself divided into a
positive front subunit L1a, a negative middle subunit L1b, and a positive rear subunit L1c. The negative L2 unit moves
axially for focus. The third unit L3 is divided into positive L3a, negative L3b, and positive L3c, with L3b moving
transversely for image stabilization.

The physical Example 24 design contains 17 elements in 13 air-separated groups when the plane HG protection plate and
plane FL rear filter are counted, matching Canon's published production count. The active LensVisualizer prescription
now contains all 17 source media / 13 air-separated groups, including integral HG and required drawn FL.
The flare-cut stop FC is traced but is not an element. Catalog 17/13 counts therefore describe the
actual selected source configuration as well as the retained production count.

The computed net focal lengths below describe the actual multi-element subunits in air; they are not simple sums of the
standalone element powers listed later. The final row describes the complete active prescription.

| Unit                  | Construction               | Net focal length (mm) | Function in the system                                  |
| --------------------- | -------------------------- | --------------------: | ------------------------------------------------------- |
| L1a                   | 1 positive element         |             +344.3304 | Front collection and initial convergence                |
| L1b                   | 2 air-spaced elements      |             -939.5798 | Weak net-negative correction within L1                  |
| L1c                   | 2 air-spaced elements      |             +346.6979 | Restores positive power behind L1b                      |
| L1 overall            | L1a + L1b + L1c            |             +225.5145 | Strong positive front unit                              |
| L2                    | cemented doublet           |             -198.0387 | Axially translating inner-focus unit                    |
| L3a                   | cemented doublet           |             +152.7805 | Converges the beam before L3b                           |
| L3b                   | cemented doublet + singlet |              -43.9002 | Negative transverse image-stabilization subunit         |
| L3c                   | singlet + cemented doublet |              +68.6765 | Positive rear subunit                                   |
| L3 overall            | L3a + L3b + L3c            |            +3970.7843 | Weak net-positive rear unit after internal cancellation |
| Complete active model | L1 + L2 + L3               |             +491.3568 | Full-system Gaussian EFL from the rounded arrays        |

The physical track from the first powered surface to the image plane is 405.24 mm (404.57 mm with the printed rear gap).
The rear filter FL is now traced with D29=30.00 mm, thickness 2.20 mm, $n_d = 1.516330$,
$\nu_d = 64.1$, and 70.950443 mm of trailing air (printed D31+D32=31.34+38.94=70.28 mm). FC is a fixed stop
31.34 mm behind FL with a 19 mm radius, scaled from Figure 87 by the drawn iris; the FC-to-image leg is re-solved to
39.610443 mm. It trims only the extreme corner. The front protection plate
HG is traced ahead of L1a, and the previously normalized finite-object reference is retained.

All powered R/d/index values match Numerical Example 24 (PDF p.79, columns 33–34).
The source prescription gives EFL 491.356789 mm versus the printed 490.56 mm, and
physical back focus 103.150443 mm versus its 102.48 mm image distance. No single source-supported misprint
resolves either discrepancy. The radii, glass and source focal-length mismatch are retained; the final air gap
behind FL is re-solved by +0.670443 mm so the image plane lies at paraxial infinity focus (2026-11-03).

The patent publishes the aperture-stop location explicitly as surface 16. The model therefore does not infer the stop
position. It does infer the physical stop semi-diameter, because Example 24 gives no stop diameter; the f/4.1 pupil
calibration gives 17.719982840 mm.

All powered surfaces in Example 24 are spherical. There are no aspherical or diffractive surfaces in the selected
embodiment.

## Element-by-Element Analysis

The focal length on each element line is the standalone thick-element focal length in air stored by the final data file.
Where elements form a cemented or air-spaced functional unit, the unit's net power is stated separately; this avoids
confusing individual element power with the behavior of the compound group.

### HG — Plane-Parallel Protection Glass

**$n_d = 1.516330$, $\nu_d = 64.1$. Glass: S-BSL7 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified).**

The selected numerical source explicitly includes this integral flat front member with 5.00 mm thickness
and 1.50 mm following air. It has no infinity power but changes the finite object reference when traced
physically. Its restoration and the c-7 wording are documented below.

### L1a — Biconvex Positive

**$n_d = 1.496999$, $\nu_d = 81.5$. Glass: S-FPL51 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = +344.3304 mm.**

L1a is the single-element positive front subunit identified as L1a in the patent's third embodiment. It supplies the
first strong convergence while using the same low-dispersion coordinate that appears again in L1b-1. The production
correlation maps those two occurrences to Canon's published pair of UD elements; the patent itself gives only refractive
index and Abbe number.

### L1b-1 — Biconvex Positive

**$n_d = 1.496999$, $\nu_d = 81.5$. Glass: S-FPL51 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = +230.7498 mm.**

This positive element begins L1b. Its standalone positive power is paired with the following high-index negative
member. The two elements are air-spaced, and their combined subunit focal length is -939.5798 mm; the subunit is
therefore only weakly negative despite the much stronger standalone powers of its constituents.

### L1b-2 — Biconcave Negative

**$n_d = 1.834807$, $\nu_d = 42.7$. Glass: TAFD5G (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = -174.6660 mm.**

L1b-2 supplies the negative power that reverses the sign of the L1b subunit. In the architecture described by the
patent, the negative middle subunit helps moderate the aberration burden created by the positive front subunit while
allowing L1 as a whole to remain strongly positive.

### L1c-1 — Biconvex Positive

**$n_d = 1.433870$, $\nu_d = 95.1$. Glass: CaF2 (fluorite spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = +217.8146 mm.**

This is the unique extremely low-index, high-Abbe coordinate in Example 24. The patent does not name the material as
fluorite, but Canon states that the production lens contains one fluorite element; the production correlation therefore
retains a qualified association to L1c-1. Supplier, melt and chemistry remain unspecified. The element provides strong positive power in the rear part of L1 while minimizing the
dispersion associated with that positive contribution.

### L1c-2 — Negative Meniscus

**$n_d = 1.516330$, $\nu_d = 64.1$. Glass: S-BSL7 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = -488.4803 mm.**

L1c-2 is a weak negative meniscus following the fluorite-correlated positive element. The pair is air-spaced and forms a
net-positive L1c subunit with a focal length of +346.6979 mm. Its negative standalone power tempers the positive
contribution without changing the sign of L1c.

### L2-1 — Biconvex Positive

**$n_d = 1.805181$, $\nu_d = 25.4$. Glass: S-TIH6 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = +209.1537 mm.**

L2-1 is the positive front member of the cemented focusing doublet. Its relatively high index and low Abbe number are
paired directly with the following negative element at the cemented interface.

### L2-2 — Biconcave Negative

**$n_d = 1.834807$, $\nu_d = 42.7$. Glass: TAFD5G (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = -100.9907 mm.**

L2-2 is the stronger negative member of the cemented pair. The completed L2 doublet has a net focal length of
-198.0387 mm. In the complete system this compact negative unit lies in a converging beam and translates toward the
image side as object distance decreases; its in-situ role is therefore governed by both its negative group power and its
position between the positive L1 and L3 units.

### L3a-1 — Negative Meniscus

**$n_d = 1.846658$, $\nu_d = 23.9$. Glass: PBH53 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = -72.4610 mm.**

L3a-1 is the negative front member of the first rear cemented doublet. Its strong standalone negative power should not
be read as the sign of the compound group: the cemented partner that follows is still stronger in positive power.

### L3a-2 — Biconvex Positive

**$n_d = 1.834807$, $\nu_d = 42.7$. Glass: TAFD5G (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = +49.0812 mm.**

L3a-2 converts the L3a cemented pair to a net-positive subunit with a focal length of +152.7805 mm. The patent's design
logic places this positive subunit ahead of the transverse stabilizer so that the beam is further converged before it
reaches L3b.

### L3b-1 — Biconvex Positive

**$n_d = 1.846658$, $\nu_d = 23.9$. Glass: PBH53 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = +77.3004 mm.**

L3b-1 is the positive member at the front of the image-stabilization subunit. It is cemented to L3b-2, but that cemented
pair is followed by an additional negative singlet; the behavior of the stabilization unit therefore cannot be inferred
from the first doublet alone.

### L3b-2 — Biconcave Negative

**$n_d = 1.677900$, $\nu_d = 55.3$. Glass: S-LAL12 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = -48.0730 mm.**

L3b-2 is the negative cemented partner to L3b-1. Together with L3b-3, it makes the complete L3b stabilization subunit
net negative.

### L3b-3 — Biconcave Negative

**$n_d = 1.733997$, $\nu_d = 51.5$. Glass: S-LAL59 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = -65.4005 mm.**

L3b-3 is an air-spaced negative singlet behind the cemented pair. The complete L3b subunit has a net focal length of
-43.9002 mm. The patent uses this negative subunit as the transversely movable image-displacement group rather than as
an axial focusing group.

### L3c-1 — Biconvex Positive

**$n_d = 1.696797$, $\nu_d = 55.5$. Glass: S-LAL14 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = +151.3467 mm.**

L3c-1 begins the final positive subunit. It is followed by a cemented positive/negative pair, so the rear unit
distributes
positive power across more than one positive element rather than concentrating it in a single surface pair.

### L3c-2 — Biconvex Positive

**$n_d = 1.517417$, $\nu_d = 52.4$. Glass: S-NSL36 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = +61.7463 mm.**

L3c-2 is the strongest standalone positive element in the final cemented pair. Its rear surface is the cemented junction
to L3c-3.

### L3c-3 — Negative Meniscus

**$n_d = 1.720000$, $\nu_d = 43.7$. Glass: S-LAM52 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified). f = -118.8387 mm.**

L3c-3 is the negative cemented partner that moderates the strong positive L3c-2. The entire L3c subunit remains strongly
positive at +68.6765 mm. The literal source pair is preserved; no catalog chemistry or supplier identity is assigned.

### FL — Required Rear Filter

**$n_d = 1.516330$, $\nu_d = 64.1$. Glass: S-BSL7 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified).**

The source R30/R31 filter remains a drawn 2.20 mm plate, with 30.00 mm air before it and
31.34 + 39.610443 mm after it (printed 31.34 + 38.94 = 70.28 mm). Its revised 25 mm clear semi-diameter follows the optical rectangle
in Fig. 87. It belongs to the lens’s working source configuration and is included in the 17/13 count;
no camera-side plate or additional filter medium is invented.

## Glass Content and Reference Qualification

The original third-embodiment numerical introduction (PDF p. 78, col. 32) defines Ni and νi as refractive
index and Abbe number without naming a spectral line or numerical wavelength. The complete third-embodiment
prose (PDF pp. 76–78), Example 24 table (PDF p. 79, cols. 33–34), Table 3 (PDF pp. 79–80), Fig. 91
(PDF p. 61) and certificate (PDF pp. 82–83) were inspected on 2026-10-30. The d/C/F/g labels on the
aberration figure identify plotted wavelengths, not per-medium index values or a material-reference anchor.

The patent names no spectral line. 17 of 17 printed pairs, including HG and drawn FL, match catalog
d-line coordinates and none match the e-line, so the table is read as d-line. 17 media use catalog curves as
spectral proxies; supplier, melt and chemistry stay unspecified. No per-element C/F/g index, partial
dispersion or APD evidence is published for this example, and no per-lens spectral override is authored.

| Printed nd / νd | Media              | Catalog curve                           |
| --------------- | ------------------ | --------------------------------------- |
| 1.516330 / 64.1 | HG, L1c-2, FL      | S-BSL7                                  |
| 1.496999 / 81.5 | L1a, L1b-1         | S-FPL51; product UD association only    |
| 1.834807 / 42.7 | L1b-2, L2-2, L3a-2 | TAFD5G                                  |
| 1.433870 / 95.1 | L1c-1              | CaF2; product fluorite association only |
| 1.805181 / 25.4 | L2-1               | S-TIH6                                  |
| 1.846658 / 23.9 | L3a-1, L3b-1       | PBH53                                   |
| 1.677900 / 55.3 | L3b-2              | S-LAL12                                 |
| 1.733997 / 51.5 | L3b-3              | S-LAL59                                 |
| 1.696797 / 55.5 | L3c-1              | S-LAL14                                 |
| 1.517417 / 52.4 | L3c-2              | S-NSL36                                 |
| 1.720000 / 43.7 | L3c-3              | S-LAM52                                 |

The catalog curves are spectral proxies, not proof of chemistry, historical supplier or melt. Product
fluorite/UD research is a qualified correlation. There is no separately modeled cement, resin, aspheric or
hybrid layer.

## Focus Mechanism

The patent explicitly makes L2 the axial focusing unit and states that it moves toward the image side as the object
distance decreases. Numerical Example 24 does not, however, publish a finite-object spacing row. The data file therefore
uses a **CONSTRAINED_RECONSTRUCTION**, not a purported patent-published close-focus state.

The reconstruction has one mechanical degree of freedom: translating the cemented L2 doublet changes only the air gaps
immediately before and after it while preserving their sum.

| Gap                       | Infinity (mm) | Reconstructed close (mm) |   Change (mm) |
| ------------------------- | ------------: | -----------------------: | ------------: |
| Surface 12 / L2 front gap |  20.520000000 |             37.160657000 | +16.640657000 |
| Surface 15 / L2 rear gap  |  93.550000000 |             76.909343000 | -16.640657000 |
| Sum                       | 114.070000000 |            114.070000000 |             0 |

The single external scalar constraint is Canon's marketed 4.5 m closest focusing distance, measured to the focal plane.
With the source HG and FL traced physically and the final gap re-solved for infinity focus, the close row is
re-solved (2026-11-03) so it images a 4.500000 m object-to-image conjugate; the earlier 16.833981615 mm travel
belonged to the printed rear gap. This is a reconstruction, not a source finite-distance table. Recalculation from
the final arrays gives a close-focus lateral magnification of -0.121871174, whose absolute value is consistent with
Canon's rounded 0.12× product specification.

No additional floating motion is reconstructed. In particular, L3b is not moved axially with focus; its patent-defined
motion is transverse and belongs to image stabilization.

## Chromatic Correction Strategy

The chromatic strategy is visible first in the distribution of Abbe numbers rather than in any claimed apochromatic
classification. The two 1.496999 / 81.5 positive elements occur in L1a and L1b, while the unique 1.433870 / 95.1
positive
element occurs in L1c. Against these low-dispersion positive powers, the design uses higher-index, lower-Abbe negative
partners in L1b and the focus/rear groups.

Canon independently states that the production lens uses two UD elements and one fluorite element. The production
correlation maps those three special elements to the two 497816-class positives and the unique L1c-1 coordinate. That
mapping is consistent with the count and optical position, but it remains a correlation inference because the patent
prescription itself supplies only $n_d$ and $\nu_d$ values.

The patent's conditions 22-25 specifically constrain the index and Abbe number of the positive elements in L1a and L1b.
Those conditions are satisfied by the authored coordinates. Because no element-level line indices or partial-dispersion
numbers are present in the patent, the analysis does not infer secondary-spectrum performance from catalog substitutes.

## Conditional Expressions

The third embodiment defines conditions 18-29 for the L1 subunits, the L2 focus unit, and the L3 subunits. The table
below uses the narrowed preferred bands and values recomputed from the rounded Example 24 prescription. Ratios use the
patent's stated f = 490.56 mm as the normalization, matching the patent's condition table convention.

| Condition | Quantity    | Recomputed value | Preferred band  | Result |
| --------- | ----------- | ---------------: | --------------- | ------ |
| 18a       | f1a / f     |         0.701913 | 0.5 < x < 0.9   | Pass   |
| 19a       | D1ab / f    |         0.099580 | 0.05 < x < 0.11 | Pass   |
| 20a       | \|f1b / f\| |         1.915321 | 1.2 < x < 2.5   | Pass   |
| 21a       | f1c / f     |         0.706739 | 0.55 < x < 1.0  | Pass   |
| 22a       | ν1ap        |             81.5 | x > 80          | Pass   |
| 23a       | N1ap        |         1.496999 | x > 1.49        | Pass   |
| 24a       | ν1bp        |             81.5 | x > 80          | Pass   |
| 25a       | N1bp        |         1.496999 | x > 1.49        | Pass   |
| 26a       | \|f2 / f\|  |         0.403699 | 0.3 < x < 0.45  | Pass   |
| 27a       | f3a / f     |         0.311441 | 0.2 < x < 0.45  | Pass   |
| 28a       | \|f3b / f\| |         0.089490 | 0.06 < x < 0.13 | Pass   |
| 29a       | f3c / f     |         0.139996 | 0.1 < x < 0.18  | Pass   |

The patent's Table 3 carries more displayed precision for conditions 22 and 24 (81.540) than the prescription rows
(81.5), and the rounded prescription recomputation of condition 21 differs from the printed table by approximately
0.000239. The extra displayed Abbe precision is retained as source evidence without replacing the literal pairs.
Condition (21) remains a source inconsistency of unresolved cause; no prescription value is changed to
force agreement.

## Image Stabilization

The patent assigns image stabilization to L3b, the negative middle subunit of L3. Figure 87 marks its motion with the
transverse arrow LT, and the third-embodiment text states that L3b moves perpendicular to the optical axis to displace
the image on the focal plane. Its computed net focal length is -43.9002 mm, while the preceding L3a and following L3c
subunits are positive.

This division of power is central to the patent's stabilization concept: positive L3a converges the beam before the
compact negative stabilizer, and positive L3c follows it. The patent conditions 27-29 constrain those three subunit
powers; Example 24 satisfies the preferred ranges listed above.

The data file represents the centered optical state. It does not author a numerical transverse L3b decenter because
Example 24 does not publish an image-stabilization travel range suitable for a quantitative movement state. No invented
IS displacement is therefore introduced.

## Verification Summary

The rounded active arrays recompute to an infinity EFL of 491.356789096 mm, 0.796789096 mm or 0.1624% above the patent's
printed 490.56 mm. The sequential reduced-angle trace and an independent ABCD chain agree to machine precision at the
reported tolerance, so the discrepancy is retained as unresolved source evidence. A specific rounding or printing cause
has not been established; no radius or spacing is fitted to the summary.

The derived stop recovers the project’s paraxial f/4.1 convention. A separate real collimated-beam
solve gives an input radius of 59.100027227 mm and EFL/diameter f/4.156992917, with the same iris.
This convention-dependent diagnostic does not establish a source physical iris diameter. The stop axial position is patent-published; only its
17.719982840 mm semi-diameter is inferred. Example 24 also publishes no clear semi-diameters. The modeled surface
semi-diameters were therefore derived from exact spherical traces using the d-line indices at infinity and reconstructed close focus,
then checked for element edge thickness, actual rim slope, shared-band cross-gap intrusion, and off-axis ray
containment.

The surface-by-surface Petzval sum, evaluated as φ/(n·n′), is +3.084662783316×10^-5 mm^-1, corresponding to
-32,418.454471 mm under the project's -1/P radius convention. This is a first-order field-curvature quantity and is not
substituted for the patent's full aberration plots.

No scaling is applied, so no radius, spacing, image-plane coordinate, or polynomial coefficient is transformed. There
are no aspherical coefficients in Example 24 in any event. The patent's Certificate of Correction changes other text and
numerical examples but does not alter the Example 24 numeric prescription; no silent source correction is present in the
modeled surfaces.

The model traces HG, FL and the fixed stop FC physically at the selected source positions. The powered prescription is
unchanged.
The source physical R29-to-image path is 30.00 + 2.20 + 31.34 + 38.94 = 102.48 mm, while the literal
array’s paraxial infinity focus is 103.150443 mm behind R29. The printed plane was therefore 0.670443 mm
ahead of focus; the model re-solves the FC-to-image gap to 39.610443 mm. The focal-length/condition discrepancy
remains an unresolved `source.errata` entry.

## Original Figure and Runtime Review — 2026-10-30

The exact local original is `patents/US6115188.pdf`. Numerical Example 24 is on PDF p. 79, cols. 33–34;
matching Fig. 87 is on PDF p. 58, sheet 56. Its embedded native raster is 2320 × 3408 px at 300 ppi.
The 2530 × 1000 rotated optical crop is unresampled. The approximately 2419 px HG-front-to-image span
across the 411.07 mm physical source track gives about 5.89 px/mm (0.170 mm/px). Practical rim
uncertainty is ±0.8 mm. The 3× detail crops are reading enlargements and add no source resolution.

### Integral source HG

Example 24 explicitly tabulates HG as R1/R2, a 5.00 mm flat plate with N1 = 1.516330 / ν1 = 64.1,
followed by 1.50 mm air to R3, and Fig. 87 includes it. Third-embodiment c-7 (PDF p. 78, col. 32) says:

> To protect the exposed lens surface to the outside and to prevent occurrence of a change of the position
> of the sharp focus owing to the expansion or contraction of the lens elements with change of the ambient
> temperature, use may be made of a flat glass plate or transparent member or a lens of weak refractive power
> on the object side of the lens system.

This describes alternative integral front members for protection and thermal-focus behavior. It does not
call the selected numerical HG an optional, removable or free-location accessory filter. The optional-accessory
exclusion therefore does not apply. HG is restored physically, consistently with the already included HG
of Example 25. Media IDs are shifted into ordinary front-to-rear source order; their numeric values are unchanged.
Both HG and required FL count in the selected source’s 17 elements / 13 groups, matching the retained maker count.

The restored source R1 origin is 6.50 mm ahead of the old R3 origin, and the physical source track becomes
411.07 mm. EFL, powered R/d, stop rule, L2 gap keyframes and 16.833981615 mm cam travel are unchanged.
(The 2026-11-03 image-plane re-solve later set the track to 411.740443 mm and the travel to 16.640657 mm.)
The derived close conjugate changes from 4498.297435 to 4500.000000 mm because the physical HG replaces
its prior omission normalization; `closeFocusM` is synchronized to that existing 4.5 m reconstruction constraint.
No finite-focus prescription is claimed as published.

### Figure rims and constraints

| Surfaces                       | Adopted clear sd (mm) | Resolved outer sd (mm) |
| ------------------------------ | --------------------- | ---------------------- |
| 1–2, HG                        | 60                    | —                      |
| 3–4, L1a                       | 61                    | —                      |
| 5–6, L1b-1                     | 49.8                  | —                      |
| 7 / 8, L1b-2                   | 48.8 / 46.2           | S8: 48.8               |
| 9–10, L1c-1                    | 43.6                  | —                      |
| 11 / 12, L1c-2                 | 38.5 / 34.9           | S12: 38.5              |
| 13 / 14 / 15, L2               | 30.3 / 30.3 / 28.9    | S15: 30.3              |
| 17–19, L3a                     | 15.8                  | —                      |
| 20 / 21 / 22, first L3b pair   | 15.2 / 15.2 / 14.0    | S22: 15.2              |
| 23 / 24, separate L3b negative | 14.0 / 15.0           | S23: 15.0              |
| 25–26, first L3c positive      | 16.5                  | —                      |
| 27–29, final L3c doublet       | 17.5                  | —                      |
| 30–31, FL                      | 25                    | —                      |

Twenty-three existing caps change; five `rimExtensionSd` fields preserve clear aperture below visible
outer shoulders. Every element, concave end, four cemented interfaces and both plates was inspected.
Bracket, leader, stop and mechanical strokes are excluded from optical heights. No bonded-interface land,
disconnected resin, inferred cut or unsupported full compound blank is authored. The actual SVG at roughly
native figure scale reproduces the resolved shoulders and source hierarchy.

A full spherical-cap trial reaching all blank heights passed geometry but was rejected where it erased the
resolved source shoulders. A clear S7 = 49.8 mm trial needs 1.77 mm sag intrusion across D6 = 1.78 mm,
exceeding the unchanged 0.96 guard allowance of 1.7088 mm; S7 remains 48.8. No tolerance is relaxed.
Physical residuals are 0.081117 mm at S6–S7 and 0.817689 mm at the capped S22–S23 shoulders.

### Runtime scope

Surface validation, the source infinity aperture criterion, image-circle floor and ≥99% corner-field
coverage pass. The 201-position focus render census has 17 finite closed connected contours in every
state and zero hidden trimming. The source infinity axial pupil clears all 97 sampled rays.

Before the 2026-11-03 image-plane re-solve, the printed rear gap created a near-infinity interval without a
positive real object conjugate (at focus 0.01 the derived object-to-image conjugate was −6,732,679 mm), and
the actual-conjugate census had three unseeded field bundles there. Its other 100 controls × three fields ×
97 pupils (29,100 traced rays) had clear chiefs and no axial clipping, aim failure or trace failure after HG
restoration. With the re-solved gap every focus control has a positive real conjugate.

A separate 101-control positive-object probe uses object-to-image distance 4500/focus mm and the full
paraxial stop-centered chief mapping for the three field heights. All 29,391 sampled rays have valid
aiming and tracing, all 101 axial bundles and all chiefs clear. This establishes sampled clearance
in those geometry states; it does not establish a production focus cam. Centered IS only is represented, and displaced IS or attached-converter clearance remains
unverified. Source fidelity, sampled runtime clearance and production correlation are separate findings.

## Sources and References

1. Akihiro Nishio, Hideki Ogawa, and Makoto Misaka, **US 6,115,188 A, “Optical System and Optical Apparatus Having the
   Same,”** granted 2000-09-05. Numerical Example 24; Figure 87; Figure 91; Table 3; Certificate of Correction.
2. Canon Camera Museum, **EF500mm f/4L IS USM**, Canon Inc.,
   <https://global.canon/en/c-museum/product/ef351.html>. Product identity, July 1999 market date, 17 elements in 13
   groups, eight diaphragm blades, f/32 minimum aperture, 4.5 m closest focusing distance, 0.12× maximum magnification,
   146 × 387 mm dimensions, one fluorite element, two UD elements, image stabilization, and inclusion of protection
   glass and rear filter in the element count.

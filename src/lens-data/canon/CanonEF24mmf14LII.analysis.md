# CANON EF 24mm f/1.4 L II USM — Numerical Example 3

## Patent Reference and Design Identification

**Patent:** US 2010/0033848 A1  
**Application Number:** 12/536,307  
**Priority:** 7 August 2008, JP 2008-204028  
**Filed:** 5 August 2009  
**Published:** 11 February 2010  
**Inventor:** Takahiro Hatada  
**Assignee:** Canon Kabushiki Kaisha  
**Title:** _Optical System and Image Pickup Apparatus Having the Same_\
**Example details:** Numerical Example 3 (third exemplary embodiment); Figures 5–6; ¶¶0104–0106 and ¶0120; prescription on PDF pages 13–14

The publication does not name a commercial lens. The identification of Numerical Example 3 with the Canon EF 24mm f/1.4 L II USM is therefore a convergent correlation rather than an explicit patent statement.

1. **Focal length and aperture.** The patent gives 24.54 mm and f/1.45. Canon markets the production lens as 24 mm f/1.4. The numerical prescription is retained without scaling; patent and marketed values remain separate.
2. **Construction.** Numerical Example 3 contains 13 elements in 10 air-separated groups. Canon publishes the same 13-element/10-group construction.
3. **Special-element positions.** Patent surfaces 4 and 23 are aspherical, placing the aspheres on E2 and E13. The repeated 1.49700/81.5 pair occurs in E4 and E9. Canon's official block diagram marks the second and thirteenth elements as aspherical and the fourth and ninth as UD. The order and positions coincide, not merely the totals.
4. **Format and field.** The patent image height is 21.64 mm, corresponding to a 43.28 mm image circle. The computed rectilinear paraxial field is 82.8166° diagonal; the patent gives 41.4° half-field and Canon publishes 84° diagonal.
5. **Focus behavior.** The patent keeps L1 fixed and translates the complete L2 unit toward the object for closer focus (¶0096). A rigid-L2 paraxial solution constrained to Canon's 0.25 m minimum focusing distance gives 4.2166 mm objectward travel and 0.1685× magnification, consistent with Canon's 0.17× specification. This is a consistency test, not a published barrel cam law.
6. **Timing.** The Japanese priority date precedes Canon's 2008 introduction of the production lens. Timing is compatible with a production-related design but is not sufficient evidence on its own.

Numerical Examples 1 and 2 are approximately 35 mm designs (34.59 and 34.81 mm) with 12 elements in 9 groups. They do not reproduce the 24 mm focal length, construction, or special-element positions of the production lens.

## Optical Architecture

The prescription is a large-aperture rectilinear **retrofocus wide-angle** for an SLR image space. The computed infinity back focal distance is 38.4759 mm and the effective focal length is 24.5386 mm, giving $BF/f=1.567973$. Because $BF>f$, the design has the long rear clearance characteristic of a retrofocus SLR lens. The surface-1-to-image track is 129.36 mm, or 5.2717 times the EFL; it is not a telephoto construction.

The optical train contains 13 elements in 10 air-separated groups:

- **First unit L1:** E1–E9, surfaces 1–16, computed focal length $+116.6815$ mm.
- **Aperture stop:** surface 17, 3.40 mm behind surface 16 and 6.64 mm ahead of surface 18 at infinity.
- **Second unit L2:** E10–E13, surfaces 18–24, computed focal length $+37.3801$ mm.

Example 3 is not a simple negative-front/positive-rear thin-lens split. The patent states that L1 is positive in this embodiment (¶0105), and the independent trace confirms it. Retrofocus behavior instead arises from the principal-plane locations and from strong negative elements and negative cemented subgroups embedded within the two positive units.

The chromatic design is distributed through L1. E4 is the negative anomalous-dispersion lens GNF, E8 is the negative lens GN, and E9 is the positive anomalous-dispersion lens GP. Their different chief-ray heights relative to the stop are central to the patent's axial- and lateral-color correction argument (¶¶0046–0064 and ¶¶0081–0093).

## Element-by-Element Analysis

The focal lengths below are standalone in-air thick-lens values. For cemented components, these values do not describe the power of the assembled cemented group.

### E1 — Negative meniscus, convex to object

**$n_d=1.83481$, $\nu_d=42.7$. Glass: S-LAH55V-class qualified spectral proxy; historical supplier/melt unspecified. $f=-58.097$ mm.**

Both radii are positive, and their curvature ordering gives a negative meniscus with the convex face toward the object. E1 begins the angular redistribution required for the long-back-focus layout while carrying the largest clear aperture in the system.

OHARA S-LAH55V reproduces the patent pair to the displayed precision ($n_d=1.83481$, $\nu_d=42.73$). The patent does not identify a supplier, so this is a catalog-class match rather than a vendor attribution.

### E2 — Negative meniscus, convex to object; rear asphere

**$n_d=1.58373$, $\nu_d=59.0$. Glass: K-SKLD200-M qualified spectral proxy; historical supplier/melt/process unspecified. $f=-70.490$ mm.**

E2 is the second negative front meniscus. Its rear surface, 4A, is aspherical. The position corresponds to the first glass-molded asphere shown in Canon's official production block diagram.

The October 31 catalog followup selects the manufacturer-published K-SKLD200(M) reference curve as a qualified proxy, named K-SKLD200-M in the application. Its coefficients evaluate to 1.583552504/58.831363, versus source 1.58373/59.0: residuals −0.000177496/−0.168637. Both coordinates are closer than the previously considered S-BAL42. This is not an exact material identity or proof of Canon molding, supplier, melt or process; no source partial dispersion is printed for E2.

### E3 — Biconvex positive

**$n_d=1.88300$, $\nu_d=40.8$. Glass: S-LAH58-class qualified spectral proxy; historical supplier/melt unspecified. $f=+60.091$ mm.**

E3 begins the strong positive core of L1 after the two front negative menisci. Its high refractive index supplies positive power without requiring still steeper surface curvatures. OHARA S-LAH58 reproduces the displayed pair ($n_d=1.88300$, $\nu_d=40.76$).

### E4 — Biconcave negative GNF; cemented to E5

**$n_d=1.49700$, $\nu_d=81.5$. Glass: S-FPL51 qualified spectral proxy; source partial retained. $f=-56.733$ mm.**

The patent designates E4 as GNF (¶¶0084–0092 and ¶0104): a negative lens with high Abbe number and positive anomalous partial dispersion, located well ahead of the stop where the chief ray has substantial height. Canon's production block diagram marks the same fourth element as UD.

E4 is cemented to E5. Its standalone negative power must not be confused with the assembled E4–E5 pair, whose computed net focal length is $+232.932$ mm.

### E5 — Biconvex positive; cemented to E4

**$n_d=1.83481$, $\nu_d=42.7$. Glass: S-LAH55V-class qualified spectral proxy; historical supplier/melt unspecified. $f=+46.509$ mm.**

The large dispersion contrast between E4 and E5 gives the cemented pair chromatic leverage while leaving only weak positive net power. The patent discusses the correction at the GNF and unit levels rather than assigning complete correction to a single refracting surface.

### E6 — Biconvex positive; cemented to E7

**$n_d=1.83400$, $\nu_d=37.2$. Glass: S-LAH60V-class qualified spectral proxy; historical supplier/melt unspecified. $f=+25.775$ mm.**

E6 is a strong positive component. OHARA S-LAH60V reproduces the patent pair to the displayed precision ($n_d=1.83400$, $\nu_d=37.21$). It is cemented to E7.

### E7 — Biconcave negative; cemented to E6

**$n_d=1.60342$, $\nu_d=38.0$. Glass: S-TIM5-class qualified spectral proxy; historical supplier/melt unspecified. $f=-22.732$ mm.**

E7 nearly cancels E6's paraxial power. The computed E6–E7 cemented net is $f=-2551.887$ mm, nearly afocal despite the large and opposite standalone powers of its components. OHARA S-TIM5 reproduces the displayed pair ($n_d=1.60342$, $\nu_d=38.03$).

### E8 — Biconcave negative GN

**$n_d=1.65412$, $\nu_d=39.7$. Glass: BPH5 (qualified historical catalog spectral proxy; source supplier/melt unspecified). $f=-58.423$ mm.**

The patent identifies E8 as GN (¶¶0081–0082 and ¶0105). Patent Table 1 gives $\theta_{gF}=0.57$, which is 0.0070246 below the patent reference line and satisfies condition (1b). OHARA's discontinued BPH5 row reproduces $n_d=1.654115$, $\nu_d=39.687638$, and $P_{gF}=0.570882$, matching all three published coordinates after rounding. The patent does not disclose a vendor, so this is a catalog-spectrum match rather than a procurement claim.

### E9 — Biconvex positive GP

**$n_d=1.49700$, $\nu_d=81.5$. Glass: S-FPL51 qualified spectral proxy; source partial retained. $f=+38.995$ mm.**

The patent designates E9 as GP (¶¶0046–0063 and ¶0105). Its rear surface is only 3.40 mm ahead of the stop, where the off-axis chief-ray height is comparatively small. This placement supports the patent's strategy of using positive anomalous dispersion principally for axial-color correction while limiting lateral-color growth. Canon's block diagram marks E9 as the second UD element.

### E10 — Positive meniscus, concave to object; cemented to E11

**$n_d=1.48749$, $\nu_d=70.2$. Glass: S-FSL5-class qualified spectral proxy; historical supplier/melt unspecified. $f=+138.452$ mm.**

E10 begins the moving rear unit L2. Its two negative radii and curvature ordering produce a positive meniscus with the concave face toward the object, agreeing with ¶0106. OHARA S-FSL5 reproduces the displayed pair ($n_d=1.48749$, $\nu_d=70.23$).

### E11 — Negative meniscus, convex to image; cemented to E10

**$n_d=1.84666$, $\nu_d=23.8$. Glass: S-TIH53-class qualified spectral proxy; historical supplier/melt unspecified. $f=-29.408$ mm.**

E11 is the high-dispersion negative partner to E10. The cemented E10–E11 assembly has a computed net focal length of -34.441 mm and forms the negative front subgroup of the otherwise positive L2 unit. OHARA S-TIH53 reproduces the displayed pair ($n_d=1.84666$, $\nu_d=23.78$).

### E12 — Biconvex positive

**$n_d=1.61800$, $\nu_d=63.4$. Glass: short-crown class, catalog code 618634; vendor not disclosed. $f=+36.740$ mm.**

E12 supplies strong positive power in L2. CDGM H-ZPK1A has $n_d=1.618000$ and $\nu_d=63.39$, reproducing the patent's displayed 1.61800/63.4 pair after rounding. OHARA S-PHM52 shares the index but has $\nu_d=63.33$, which rounds to 63.3 rather than 63.4. The patent does not identify a supplier, and matching $n_d/\nu_d$ alone does not establish a unique spectral model; the current S-PHM52 label remains a qualified compatible spectral proxy, rather than an exact material identification or an authored set of per-element catalog line indices.

### E13 — Positive meniscus, convex to image; front asphere

**$n_d=1.85100$, $\nu_d=40.4$. Glass: Q-LASFH58S qualified spectral proxy; historical material and supplier unspecified. $f=+54.099$ mm.**

E13 is the final positive meniscus. Its front surface, 23A, is aspherical, matching the position of the second glass-molded asphere in Canon's official block diagram.

Hikari Q-LASFH58S supplies a qualified proxy: its official nine-term coefficients evaluate to 1.851080023/40.123706, giving residuals +0.000080023/−0.276294. No element-specific partial or line indices are printed for E13. The reference material does not establish Canon’s production supplier, melt, molding state or process.

## Glass Identification and Selection

Paragraph 0116 (PDF page 12, printed page 6) explicitly defines the d-line reference. Numerical Example 3 supplies $n_d$, $\nu_d$, and—only for GP, GN, and GNF—the rounded $\theta_{gF}$ values in Table 1 (PDF page 14, printed page 8). No individual C/F/g line indices are printed. The three derived partial-dispersion values are retained as source-supported calculations, with rounding uncertainty from the two-decimal θ values; they are not catalog-derived per-lens overrides. It does not identify glass suppliers. The catalog comparisons below were checked against manufacturer-published OHARA and CDGM data; they establish glass classes or nearby catalog equivalents, not Canon's actual melt sources.

| Element(s) | Patent $n_d/\nu_d$ | Representative identification                | Residual or qualification                                                          |
| ---------- | -----------------: | -------------------------------------------- | ---------------------------------------------------------------------------------- |
| E1, E5     |     1.83481 / 42.7 | S-LAH55V class                               | OHARA 1.83481 / 42.73                                                              |
| E2         |     1.58373 / 59.0 | K-SKLD200-M qualified spectral proxy         | Vendor reference state; coefficient residuals −0.000177496/−0.168637               |
| E3         |     1.88300 / 40.8 | S-LAH58 class                                | OHARA 1.88300 / 40.76                                                              |
| E4, E9     |     1.49700 / 81.5 | S-FPL51-class anomalous low-dispersion crown | Patent $\theta_{gF}=0.54$ retained independently of catalog spectra                |
| E6         |     1.83400 / 37.2 | S-LAH60V class                               | OHARA 1.83400 / 37.21                                                              |
| E7         |     1.60342 / 38.0 | S-TIM5 class                                 | OHARA 1.60342 / 38.03                                                              |
| E8         |     1.65412 / 39.7 | BPH5 (historical OHARA)                      | Exact rounded coordinate and $P_{gF}$ match; source supplier unresolved            |
| E10        |     1.48749 / 70.2 | S-FSL5 class                                 | OHARA 1.48749 / 70.23                                                              |
| E11        |     1.84666 / 23.8 | S-TIH53 class                                | OHARA 1.84666 / 23.78                                                              |
| E12        |     1.61800 / 63.4 | 618634 short-crown class                     | CDGM H-ZPK1A 1.618000 / 63.39; OHARA S-PHM52 is 1.61800 / 63.33 and rounds to 63.3 |
| E13        |     1.85100 / 40.4 | Q-LASFH58S qualified spectral proxy          | Coefficient residuals +0.000080023/−0.276294                                       |

The E8 spectral proxy uses a catalog row that agrees with the patent’s rounded $n_d$, $\nu_d$, and $\theta_{gF}$; it does not identify historical supplier, melt or chemistry. E4 and E9 now use the source-compatible S-FPL51 curve for the remaining spectral shape, while their published partial-dispersion evidence remains authoritative. Its coefficient $P_{gF}=0.537459539$ lies inside the rounding interval 0.535–0.545 for printed 0.54, so the source partial does not contradict this proxy. Their existing $dPgF=+0.033283$ values are unchanged; catalog coefficients do not replace the published g-line constraint.

## Focus Mechanism

The patent states that focusing from infinity to a short distance is performed by moving the entire L2 unit toward the object while L1 remains fixed (¶0096). The stop is fixed with L1 in the numerical model; the source gives no numerical finite-focus stop/movement schedule that would independently establish this reconstruction.

The publication gives only the infinity prescription. Close-focus dimensions below are therefore an independent first-order reconstruction constrained to Canon's official 0.25 m minimum focusing distance, measured from the object to the image plane.

| Quantity                       |     Infinity |  Paraxial 0.25 m state |
| ------------------------------ | -----------: | ---------------------: |
| Surface 16 to stop             |  3.400000 mm |            3.400000 mm |
| Stop to surface 18             |  6.640000 mm |            2.423365 mm |
| Surface 24 to image plane      | 38.480000 mm |           42.696635 mm |
| L2 translation                 |            0 | 4.216635 mm objectward |
| Finite-conjugate magnification |            — |              -0.168485 |
| Magnification magnitude        |            — |                0.1685× |

The moved configuration has a collimated-input Gaussian EFL of 23.969965 mm and a collimated-input BFD of 38.658053 mm from surface 24. These are configuration diagnostics, not finite-object focal-distance specifications.

Conversely, imposing exactly 0.1700× paraxial magnification gives an object-to-image-plane distance of 248.72 mm and L2 travel of 4.25368 mm. The agreement with Canon's 0.25 m/0.17× pair supports the patent-to-product correlation, but it does not disclose the production lens's detailed floating cam. Canon describes the commercial lens as using rear focusing and a floating mechanism; the numerical example provides only rigid L2 translation.

The retained reconstruction has a physical stop/cap limitation. At the close state the front spherical cap of S18 reaches the fixed stop plane at radius 9.1747 mm and projects ahead of it at larger radii, below its 11.825 mm clear cap. A proposed outer shoulder on S18 is rejected because its 4.249 mm axial depth exceeds the 2.423365 mm stop gap. No stop movement, inferred cut or altered focus travel is invented to remove that mismatch.

A sampled real working-ray check across twenty-one focus positions and nine apertures gives identical baseline and revised results: 176 traced cases and thirteen vignetted wide-open positions. Clipping begins at normalized focus 0.40 (S21), progresses through S20/S19 and reaches S18 from 0.55 onward. Stopped-down samples trace. Thus the product-MFD reconstruction is not certified as a fully illuminated physical close-focus prescription. The source-supported infinity state and sampled chief-ray coverage remain separate conclusions.

## Aspherical Surfaces

Surfaces 4A and 23A are aspherical. The patent defines

$$
x(h)=\frac{h^2/R}{1+\sqrt{1-(h/R)^2}}+C_4h^4+C_6h^6+C_8h^8+C_{10}h^{10}.
$$

The base term is a sphere. In the standard LensVisualizer conic form this corresponds to $K=0$. The patent does not tabulate a separate conic parameter, and only even polynomial orders are present.

| Surface |                  $A_4$ |                  $A_6$ |                   $A_8$ |                $A_{10}$ |
| ------- | ---------------------: | ---------------------: | ----------------------: | ----------------------: |
| 4A      | $-5.6034\times10^{-6}$ | $-8.8149\times10^{-9}$ | $+3.9223\times10^{-12}$ | $-2.2756\times10^{-14}$ |
| 23A     | $-1.1961\times10^{-5}$ | $-2.8659\times10^{-9}$ | $-7.0647\times10^{-12}$ | $-1.3455\times10^{-14}$ |

At the patent's published semi-diameters:

| Surface | Semi-diameter | Spherical-base sag | Polynomial departure |    Total sag |
| ------- | ------------: | -----------------: | -------------------: | -----------: |
| 4A      |     19.645 mm |       +8.671647 mm |         -1.449044 mm | +7.222603 mm |
| 23A     |     16.415 mm |       -1.160826 mm |         -0.980842 mm | -2.141667 mm |

Sag is positive toward the image under the extracted coordinate convention. Both polynomial departures are negative at the quoted rim heights, placing the aspherical profile objectward of its spherical base there. Canon's block diagram identifies the elements carrying these surfaces as the two production glass-molded aspheres.

## Chromatic Correction Strategy

The patent defines the partial-dispersion reference line as

$$
\theta_{gF,\mathrm{normal}}=0.6438-0.001682\nu_d.
$$

For Example 3, Table 1 assigns GP to E9, GN to E8, and GNF to E4:

| Patent role | Element | $\nu_d$ | Patent $\theta_{gF}$ | Deviation from patent reference line |
| ----------- | ------- | ------: | -------------------: | -----------------------------------: |
| GP          | E9      |    81.5 |                 0.54 |                           +0.0332830 |
| GN          | E8      |    39.7 |                 0.57 |                           -0.0070246 |
| GNF         | E4      |    81.5 |                 0.54 |                           +0.0332830 |

E9 is close to the stop, where the patent places the positive anomalous-dispersion element at comparatively small chief-ray height to emphasize axial-color correction without proportionately increasing lateral color (¶¶0056–0063 and ¶¶0076–0078). E4 lies farther forward, where chief-ray height is larger; the patent uses the negative anomalous-dispersion lens there for chromatic aberration of magnification (¶¶0084–0092). E8 supplies the opposite-sign partial-dispersion condition nearer the stop.

These are group-level ray-height arguments from the patent. They do not justify attributing complete correction of an aberration to any single surface, nor do they by themselves establish apochromatic performance.

## Conditional Expressions

Distances re-derived from the surface table are $Lp=3.40$ mm, $Ln=10.15$ mm, $LnF=34.60$ mm, and $LR=26.39$ mm. The positive lenses in L2 are E10, E12, and E13, giving $N_p=1.652163333$.

| Condition | Published expression                               | Re-derived value | Patent Table 2 | Result    |
| --------- | -------------------------------------------------- | ---------------: | -------------: | --------- |
| (1a)      | $\theta_{gF,GP}-(0.6438-0.001682\nu_{d,GP})>0.005$ |       +0.0332830 |        Table 1 | Satisfied |
| (2a)      | $60<\nu_{d,GP}$                                    |             81.5 |           81.5 | Satisfied |
| (1b)      | $\theta_{gF,GN}-(0.6438-0.001682\nu_{d,GN})<0$     |       -0.0070246 |        Table 1 | Satisfied |
| (2b)      | $50>\nu_{d,GN}$                                    |             39.7 |           39.7 | Satisfied |
| (1c)      | $\theta_{gF,GNF}-(0.6438-0.001682\nu_{d,GNF})>0$   |       +0.0332830 |        Table 1 | Satisfied |
| (3)       | $1.0<BF/f<3.0$                                     |         1.567973 |           1.57 | Satisfied |
| (4)       | $1.6<N_p$                                          |         1.652163 |           1.65 | Satisfied |
| (5)       | $0.01<Lp/f<0.80$                                   |         0.138557 |           0.14 | Satisfied |
| (6)       | $0.01<Ln/f<0.80$                                   |         0.413634 |           0.41 | Satisfied |
| (7)       | $0.5<LR/f<1.5$                                     |         1.075448 |           1.08 | Satisfied |
| (8)       | $0.80<LnF/f<2.00$                                  |         1.410023 |           1.41 | Satisfied |
| (9)       | $1.0<f_2/f<2.0$                                    |         1.523317 |           1.52 | Satisfied |

All values reproduce Table 2 after rounding. Direct inspection of the publication confirms that the specification uses $LnF$ for condition (8), although one OCR rendering reads $LnP$.

Claim 5 narrows the ratio to $1.0<f_2/f<1.5$. Example 3 gives 1.523317 and therefore does not fall within that dependent claim, even though it satisfies descriptive condition (9) and preferred condition (9a), whose upper limits are 2.0 and 1.8 respectively. This is a claim-scope distinction, not evidence of a prescription error.

## Verification Summary

An independent d-line $y$–$\nu$ trace used

$$
R_i=\begin{bmatrix}1&0\\-(n_i'-n_i)/r_i&1\end{bmatrix},\qquad
T_i=\begin{bmatrix}1&d_i/n_i'\\0&1\end{bmatrix}.
$$

Through surface 24, before the final image-space translation, the system matrix is

$$
\begin{bmatrix}
1.5679731891 & 61.2332262213\\
-0.0407521050 & -0.9537043570
\end{bmatrix}.
$$

Thus $f=-1/C=24.53860975$ mm and $BF=-A/C=38.47588218$ mm.

| Quantity                      |    Independently computed |             Patent or source value | Difference / interpretation         |
| ----------------------------- | ------------------------: | ---------------------------------: | ----------------------------------- |
| System EFL, infinity          |              24.538610 mm |                           24.54 mm | -0.001390 mm                        |
| Back focal distance, infinity |              38.475882 mm |                           38.48 mm | -0.004118 mm                        |
| L1 focal length               |             116.681535 mm |                           116.7 mm | -0.018465 mm                        |
| L2 focal length               |              37.380074 mm |                            37.4 mm | -0.019926 mm                        |
| Surface-1-to-image track      |                129.360 mm |                          129.35 mm | +0.010 mm; table rounding           |
| Paraxial diagonal field       |                  82.8166° | 82.8° from patent $h/f$; Canon 84° | Consistent with distortion/rounding |
| Petzval sum                   | +0.003680100619 mm$^{-1}$ |                      not tabulated | Surface-by-surface $\Phi/(nn')$     |
| Signed Petzval radius         |              -271.7317 mm |                      not tabulated | $R_P=-1/P$                          |

The current derived iris radius is 11.846408 mm under the project's marked/paraxial f/1.45 convention. A real aimed infinity marginal ray gives a separate working f-number near 1.47723. Paraxially imaging the generic 24.16 mm source effective-diameter entry through L1 instead gives an entrance-pupil diameter of 17.2569 mm and f/1.42196. That is a diagnostic source-envelope scenario rather than proof of a physical iris schedule; the existing derived stop authority and marked aperture are preserved. Canon's marketed maximum aperture remains f/1.4.

The standalone element and cemented-group calculations are:

| Component            | Focal length |
| -------------------- | -----------: |
| E1                   |   -58.097 mm |
| E2                   |   -70.490 mm |
| E3                   |   +60.091 mm |
| E4                   |   -56.733 mm |
| E5                   |   +46.509 mm |
| E6                   |   +25.775 mm |
| E7                   |   -22.732 mm |
| E8                   |   -58.423 mm |
| E9                   |   +38.995 mm |
| E10                  |  +138.452 mm |
| E11                  |   -29.408 mm |
| E12                  |   +36.740 mm |
| E13                  |   +54.099 mm |
| E4–E5 cemented net   |  +232.932 mm |
| E6–E7 cemented net   | -2551.887 mm |
| E10–E11 cemented net |   -34.441 mm |

The Petzval sum was evaluated at every refracting surface using $\Phi_i/(n_i n_i')$; air spaces do not enter it. The rigid L2 focus translation therefore leaves the Petzval sum unchanged.

### Data-file implementation note

The radii, thicknesses, refractive indices, Abbe numbers, stop location, and aspherical coefficients are transcribed at native patent scale. No focal-length scaling is applied.

Most semi-diameters are exactly half the patent's published effective diameters. Three rounded values would exceed the project's signed 90% cross-gap sag allowance by small amounts: surfaces 3, 7, and 12 give 0.9124, 0.9124, and 0.9074 of their adjacent gaps. The data file therefore uses 21.600, 19.160, and 11.440 mm instead of 21.745, 19.345, and 11.520 mm. The reductions are 0.67%, 0.96%, and 0.69%, respectively, and do not alter first-order power.

With those values, tested element-to-element signed cross-gap intrusions are below 90%, every $sd/|R|$ ratio is below 0.9, the maximum clear front/rear semi-diameter ratio of any element is below 1.25, and the minimum computed edge thickness is 1.537 mm. These checks do not certify the near-focus fixed-stop/front-cap ordering described above.

The close-focus `var` entries are explicitly inferred from the rigid-L2 paraxial solution because the patent publishes no finite-focus spacing table.

### Original-figure outer shoulders

Native Figure 5 on PDF page 4 (sheet 3 of 5) is a 2560 × 3300 one-bit page at 300 ppi. Its approximately 1096-native-pixel optical vertex span over 90.88 mm gives about 12.06 px/mm, with practical rim uncertainty around ±0.3 mm; enlarged viewing adds no native resolution. The printed effective diameters remain the clear-aperture authority. Leaders for GNF/GN/GP, stop blades and unit brackets are excluded from rim picks.

The source resolves rear shoulders on S2 and aspherical S4A; the model adds external semi-heights 27.27 and 21.6 mm while preserving clear caps 21.895 and 19.645 mm. Resolved rear shoulders on S9 and S12 conservatively extend to existing bonded-cap heights 17.965 and 13.055 mm, preserving clear caps 17.62 and 11.44 mm. Their full schematic blank outlines are taller; the model does not inflate curved bonded interfaces or add opaque interface lands to reproduce them. S18's shoulder trial is rejected at the close-focus stop-plane constraint described above. No distinct additional shoulder is resolved on the continuous S23A profile, so its published cap is retained.

All thirteen elements, all concave ends and the three cemented interfaces were checked against the original. The selected source includes no hybrid/resin layer, separately specified cement medium, filter or camera-side rear plate. Actual SVGs at infinity, intermediate and reconstructed close focus have finite connected closed paths and no hidden renderer trimming. Sampled aimed circular-pupil passing counts are unchanged by the external shoulders; the sampled chiefs aim and trace successfully, while off-axis pupil vignetting remains. Those runtime observations do not validate the retained close-focus stop geometry or establish production dimensions.

## Image Stabilization

No optical image-stabilization group is present. The patent describes only axial translation of L2; all prescription surfaces remain centered, and the claims contain no decentering or angular compensation mechanism. Canon's production specifications likewise do not list optical image stabilization for this model.

## Design Heritage and Context

Canon's 1997 EF 24mm f/1.4 L USM used 11 elements in 9 groups. The 2008 EF 24mm f/1.4 L II USM increased the construction to 13 elements in 10 groups and used two UD elements, two glass-molded aspheres, and Subwavelength Structure Coating. The numerical example's special-element positions and long SLR back focus correspond to that second-generation architecture.

The later RF 24mm f/1.4 L VCM is a different short-flange mirrorless design and should not be treated as a continuation of this numerical prescription.

## Sources

1. Takahiro Hatada, _Optical System and Image Pickup Apparatus Having the Same_, US 2010/0033848 A1, published 11 February 2010; Figures 5–6, ¶¶0041–0120, Tables 1–2, and claims 1–9.
2. Canon Camera Museum, [EF24mm f/1.4 L II USM](https://global.canon/en/c-museum/product/ef400.html): production construction, minimum focus, magnification, special-element positions, drive system, and introduction date.
3. Canon Europe, [EF24mm f/1.4 L II USM specifications](https://www.canon-europe.com/lenses/ef-24mm-f-1-4l-ii-usm-lens/specifications/): angle of view, construction, 0.25 m minimum focus, 0.17× magnification, and ring USM.
4. Canon U.S.A., [Canon lens history](https://www.usa.canon.com/pro/rf-lens-world/history): two glass-molded aspheres, two UD elements, SWC, and floating-mechanism description.
5. Canon Camera Museum, [EF24mm f/1.4 L USM](https://global.canon/en/c-museum/product/ef341.html): predecessor construction.
6. OHARA, official optical-glass product pages for [S-LAH55V](https://oharacorp.com/glass/s-lah55v/), [S-LAH58](https://oharacorp.com/glass/s-lah58/), [S-LAH60V](https://oharacorp.com/glass/s-lah60v/), [S-TIM5](https://oharacorp.com/glass/s-tim5/), [S-NBH5](https://oharacorp.com/glass/s-nbh5/), [S-FPL51](https://oharacorp.com/glass/s-fpl51/), [S-FSL5](https://oharacorp.com/glass/s-fsl5/), [S-TIH53](https://oharacorp.com/glass/s-tih53/), [S-PHM52](https://oharacorp.com/glass/s-phm52/), [S-BAL42](https://oharacorp.com/glass/s-bal42/), [S-LAH89](https://oharacorp.com/glass/s-lah89/), and [L-LAH85V](https://oharacorp.com/glass/l-lah85v/).
7. CDGM, [H-ZPK1A optical-glass data sheet](https://www.cdgmgd.com/webapp/pdf/H-ZPK1A.pdf): $n_d=1.618000$, $\nu_d=63.39$, and catalog code 618634.

## Runtime Launch Qualification - 2026-10-30

This is a runtime-only supplement to the dated source/shape/glass review above. No original PDF was reinspected for this supplement; source review dates, prescription values, controls and review counts remain unchanged. Earlier pupil/chief grids labeled near or close sampled **collimated rays through focus-adjusted geometry**. Those labels identify the control geometry, not finite-object illumination. Independently computed finite paraxial residuals and exact-working-f-number probes remain separate; the latter place the object at the close-focus distance divided by the focus position.

The explicit finite-object supplement samples 20 positive focus positions. The complete current ABCD matrix, including any rear plates, supplies the real Gaussian object plane. A paraxial entrance-stop seed and inverse chief solve target actual image heights 0, 10.8250 and 21.6500 mm; paraxial object-height scaling alone is not accepted as the actual image-edge solve. Geometric roots are solved before current-aperture classification. The 21.6500 mm edge is the viewer format corner, which may exceed the selected source's image height; these probes do not establish production illumination or source support for an inferred continuous cam.

Of 20 positive-real-object geometries, 60/60 target chiefs converge: 60 clear the current caps and 0 clip. Across the converged fields, 193 current-iris samples per field give 8,141 passed, 2,659 clipped, 780 failed and 0 unaimed rays. Minimum sampled axial transmission is 169/193. Failed traces are retained numerical/path outcomes, separately from clipping: `noBracket @ ?` (780). No clear aperture, R/d, stop, cam, tolerance or source field is altered to clear those diagnostics.

Selected current close geometries, with Gaussian conjugates and their exact aimed bundle counts:

| Zoom control | Aberration control | Gaussian object-to-image (m) | Distance label (m) | Axis / half / edge passing of 193 | Chief result          |
| -----------: | -----------------: | ---------------------------: | -----------------: | --------------------------------- | --------------------- |
|            0 |                  0 |                  0.250000007 |           0.250000 | 169 / 153 / 89                    | clear / clear / clear |

The distance label solves the same gaps as the positive Gaussian object-to-image conjugate and differs only by the infinity row's small residual, which the label removes. The largest sampled relative difference is 1.80% at focus 0.05: Gaussian 3.027314 m versus label 3.082930 m. These are first-order model distances, not a new production-distance measurement. Nominal infinity controls remain in their separate collimated checks; their small rounding residual is not converted into a finite-source claim.

## October 31, 2026 — Scoped Positive Glass-Catalog Followup

The October 30 completed original shape/glass review and all retained geometry/control limitations keep their actual date. This followup inspects the original material evidence and manufacturer coefficients only; it claims no fresh shape or whole-lens inspection. US 2010/0033848 A1 Numerical Example 3, PDF pp. 13–14, confirms E2 1.58373/59.0, E4/GNF and E9/GP 1.49700/81.5, and E13 1.85100/40.4. Paragraph 0116 establishes d-line coordinates; Table 1 on p. 14 prints rounded θgF 0.54/0.57/0.54 for GP/GN/GNF. No source index, Abbe number, partial value, APD tag, powered surface, clear cap, rim field, stop or focus control changes.

Four formerly unresolved positions gain qualified sourceable curves, taking catalog coverage from 9/13 to 13/13 after the shared row is integrated. E2 uses the new K-SKLD200-M row. The official SUMITA all-glass Zemax download dated August 26, 2026 (file header August 21) names K-SKLD200(M), with reference nd/νd 1.58355/58.8 and native formula-1 polynomial coefficients [2.4692880, −1.0920270e−2, 1.3964277e−2, 1.7615739e−4, 9.1016177e−6, −3.9848031e−7]. The equation is n²=A0+A1λ²+A2λ⁻²+A3λ⁻⁴+A4λ⁻⁶+A5λ⁻⁸, with λ in micrometres. Evaluated nd/νd are 1.583552504/58.831363 and PgF 0.541696240, passing the existing 1e−4/0.15 catalog round-trip guards without coefficient fitting. The vendor reuses base code 587590, which does not encode this molding-state coordinate; the new row omits that code rather than creating a false alias.

SUMITA’s preform page separately publishes after-molding 1.58355/58.8. The manufacturer qualifies such values as reference data dependent on lens shape and molding process. That qualification stays attached to this spectral proxy; neither the vendor state nor the production-asphere correlation identifies how Canon made E2.

E4/E9 use existing S-FPL51. Current official OHARA_260701.AGF coefficients exactly match the existing catalog constants; their evaluated nd/νd/PgF are 1.496999289/81.545888/0.537459539. The source θgF rounds to 0.54, and its original dPgF remains active. E13 uses existing Q-LASFH58S; the official Nikon/Hikari archive supplies the same nine-term coefficients already stored, evaluating to 1.851080023/40.123706/0.568496703. No further partial constraint is printed at E13. These existing rows are reused rather than duplicated to enlarge the catalog.

Primary manufacturer sources, accessed October 31, 2026: [SUMITA all-glass AGF](https://www.sumita-opt.co.jp/download_files/en/data/zemax.agf), [SUMITA preform reference states](https://www.sumita-opt.co.jp/en/products/preform.html), [OHARA July 2026 all-products archive](https://oharacorp.com/wp-content/uploads/catalogs/OHARA_260701_CATALOG.zip), and [Nikon/Hikari official AGF archive](https://www.nikon.com/business/components/lineup/materials/optical-glass/assets/pdf/nikon-hikari20220701.zip). None establishes historical supplier, melt or chemistry. All source numbers and the three published partial constraints are retained; spectral-proxy coverage is separate from source fidelity and the prior sampled runtime limits.

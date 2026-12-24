# PENTAX SMC DA 18-135mm f/3.5-5.6 ED AL [IF] DC WR

## Patent Reference and Design Identification

**Patent:** US 2012/0002298 A1\
**Title:** High zoom-ratio zoom lens system\
**Inventor:** Koji Kato\
**Assignee:** Hoya Corporation\
**Application Number:** 13/170,612\
**Filed:** 28 June 2011\
**Priority:** 1 July 2010 (JP 2010-151280)\
**Published:** 5 January 2012\
**Example details:** Tables 21–24, optical sections in Fig. 31 (telephoto) and Fig. 34 (wide), aberration plots in Figs. 32, 33, 35 and 36, zoom paths in Fig. 43.

The link between Embodiment 6 and the production lens is probable. The points in its favor are:

1. Pentax specifies 13 elements in 11 groups with one ED element, one hybrid aspherical element and one glass-molded aspherical element. Embodiment 6 has the same count, and its cemented pairs, aspherical elements and low-dispersion element stand where Pentax's section drawing shows them. [Pentax product page](https://www.ricoh-imaging.co.jp/english/products/lens/k/standard/smcpentax-da18-135/)
2. The design covers 18.60–131.83 mm at f/3.60–5.81 with an angle of view from 76.7° to 12.0°. Pentax states 18–135 mm, f/3.5–5.6 and 76° to 11.9°.
3. Hoya's PENTAX Imaging Systems Division announced the lens on 21 September 2010, twelve weeks after Hoya's Japanese application of 1 July 2010. [Pentax announcement, Japanese](https://www.ricoh-imaging.co.jp/japan/news/2010/201020.html)

Pentax's drawing does not settle which embodiment was built. After one scale and one axial offset are applied to it, its surface vertices differ from Embodiment 3 by 0.165 mm RMS and from Embodiment 6 by 0.190 mm RMS. That difference is too small to separate the two, and the drawing matches neither exactly. Embodiment 6 is shown here because its focal lengths and angles of view are nearer the marketed ones: Embodiment 3 ends at 131.33 mm and covers 76.9° to 12.1°. Embodiment 7 reaches 134.90 mm but lies further from the drawing, at 0.360 mm RMS.

The lens was announced for sale from mid-November 2010. It takes a 62 mm filter and has a rounded seven-blade diaphragm. The smallest aperture is f/22 at the wide end and f/38 at telephoto, and the closest focus is 0.4 m throughout the zoom range. [Pentax announcement, Japanese](https://www.ricoh-imaging.co.jp/japan/news/2010/201020.html) · [Pentax announcement, English](https://www.ricoh-imaging.co.jp/english/news/2010/201020.html)

## Optical Architecture

The zoom has four moving groups with positive, negative, positive and positive power. Table 24 gives their focal lengths as 81.918, −12.392, 43.682 and 45.748 mm. G1 converges the incoming beam. The strong negative G2 changes the magnification and also focuses. G3 and G4 share the positive power behind the iris, which stands 0.7 mm ahead of G3 and travels with it.

From wide to telephoto the lens grows from 116.95 to 168.45 mm. G1 moves 51.5 mm toward the subject, G2 9.9 mm, G3 27.3 mm and G4 32.8 mm. The G1–G2 gap opens from 2.500 to 44.107 mm, the gap from G2 to the iris closes from 19.392 to 1.946 mm, and the G3–G4 gap closes from 7.397 to 1.900 mm. The back focus is never shorter than 36.82 mm. The patent sets out to combine a zoom ratio of about 7 with a compact lens and enough back focus for an SLR camera (¶0007).

The patent compares this layout with five-group zooms, whose extra components make the lens larger and mechanically more complex (¶0005). It also limits G4 to three elements to keep that group short (¶0086).

Table 22 prints spacings at 18.60, 70.08 and 131.83 mm. The 23 positions between them are calculated for a fixed image plane. They follow the patent's statement that all four groups move monotonically toward the subject and that G1 moves furthest (¶0068). G2 and the G3–G4 gap take smooth curves through the printed values, and the positions of G1 and G4 are solved for focal length and focus. The exact production path is not published. One iris radius of about 6.6 mm produces all three printed f-numbers, so the iris is modeled with a constant opening.

The clear radii are measured on Fig. 34, except in G2. The patent's lateral aberration plots cover only the beam that the lens passes, and at the wide end that beam is slightly wider than the drawn edges of G2 allow. The model therefore makes those edges 0.07 to 0.23 mm larger. At full aperture the axial beam passes and the chief ray reaches the 14.24 mm corner at every zoom position. Estimated geometric corner transmission is about 54% at 18.6 mm, 58% at 70 mm and 61% at 131.8 mm. It is lowest near 30 mm, at about 48%.

## Element-by-Element Analysis

The patent numbers the elements 11–13, 21–24, 31–33 and 41–43. The letter L is added here. Focal lengths are calculated for each element in air.

### L11 and L12 — front cemented doublet in G1

- **L11, negative meniscus.** nd = 1.84666, νd = 23.8. Glass equivalent S-TIH53 (Ohara). f = −131.02 mm. The convex front surface meets the incoming light, and the dense flint provides the dispersion needed to correct the color of G1.
- **L12, biconvex positive.** nd = 1.51680, νd = 64.2. Glass equivalent BSC7 (Hoya). f = +104.87 mm. The crown partner of L11. The pair is only weakly positive, with a focal length of about 528 mm.

### L13 — positive meniscus

nd = 1.77250, νd = 49.6. Glass equivalent S-LAH66 (Ohara). f = +96.25 mm. L13 supplies most of the power of G1. Condition (3) ties its rear radius to the wide-end gap behind it, which keeps G1 small while controlling off-axis coma and field curvature (¶0083–0085).

### L21r and L21 — front hybrid asphere of G2

- **L21r, bonded aspherical resin.** nd = 1.52972, νd = 42.7. Resin unidentified. f = −364.73 mm. The 0.2 mm layer forms the aspherical front surface at S6A.
- **L21, negative meniscus.** nd = 1.83481, νd = 42.7. Glass equivalent S-LAH55 (Ohara). f = −16.15 mm. The steep 12.54 mm rear radius makes this the strongest negative element in the lens. With its resin layer it has a focal length of −15.44 mm.

### L22 — biconcave negative

nd = 1.83481, νd = 42.7. Glass equivalent S-LAH55 (Ohara). f = −25.96 mm. L22 shares the negative power of G2 with L21, so that neither element carries all of it.

### L23 — biconvex positive

nd = 1.84666, νd = 23.8. Glass equivalent S-TIH53 (Ohara). f = +17.79 mm. The only positive element in G2 uses the same dense flint as L11. Its high dispersion offsets the color of the three negative elements around it. Both faces have a radius of 29.258 mm.

### L24 — negative meniscus

nd = 1.77250, νd = 49.6. Glass equivalent S-LAH66 (Ohara). f = −31.00 mm. L24 is concave toward the subject and sits 0.685 mm behind L23. The thin air space between their facing surfaces lets the two radii differ, as a cemented joint would not.

### L31 — biconvex positive

nd = 1.48749, νd = 70.4. Glass equivalent FC5 (Hoya). f = +59.66 mm. This equiconvex singlet begins the converging group directly behind the iris.

### L32 — biconvex positive

nd = 1.48749, νd = 70.4. Glass equivalent FC5 (Hoya). f = +41.59 mm. L32 is the strongest element of G3. Its front surface has the shorter radius.

### L33 — biconcave negative

nd = 1.70154, νd = 41.2. Glass equivalent S-BAH27 (Ohara). f = −49.75 mm. The one negative element of G3 follows L32 across a 0.657 mm air space and balances part of the group's spherical aberration and color.

### L41 — biconvex positive ED element

nd = 1.49700, νd = 81.6. Glass equivalent S-FPL51 (Ohara). f = +28.86 mm. L41 has the highest Abbe number in the lens and corresponds to the ED element marked in Pentax's drawing. The patent uses this one positive element where earlier designs used two (¶0086). Condition (4) sets its focal length relative to the telephoto focal length to limit spherical aberration and sensitivity to assembly errors (¶0089–0091).

### L42 and L43 — rear cemented doublet with the second asphere

- **L42, biconcave negative.** nd = 1.80440, νd = 39.6. Glass equivalent S-LAH63 (Ohara). f = −16.96 mm. It provides the negative power of G4 through the 14.905 mm cemented surface.
- **L43, biconvex positive.** nd = 1.58913, νd = 61.2. Glass equivalent L-BAL35 (Ohara), a glass for molding. f = +23.18 mm. Its rear surface, S26A, is aspherical. Pentax lists one glass-molded asphere, and its drawing marks this position.

Cementing the two lowers the sensitivity of the strongly curved surface between them to assembly errors (¶0087). The pair as a whole is negative, with a focal length of about −67 mm.

## Glass Identification and Selection

Table 21 gives d-line indices and Abbe numbers without glass names. The equivalents below match those values and supply estimated dispersion curves. Both Hoya and Ohara list glasses with most of these values. The Ohara types are used wherever they match, because with them the calculated g-line curves follow the patent's spherical aberration plots at both ends of the zoom range (Figs. 32A and 35A). The glass suppliers used in production and the resin are undocumented.

| Glass equivalent   |      nd |   νd | Positions        |
| ------------------ | ------: | ---: | ---------------- |
| Ohara S-TIH53      | 1.84666 | 23.8 | L11, L23         |
| Hoya BSC7          | 1.51680 | 64.2 | L12              |
| Ohara S-LAH66      | 1.77250 | 49.6 | L13, L24         |
| Unidentified resin | 1.52972 | 42.7 | L21r             |
| Ohara S-LAH55      | 1.83481 | 42.7 | L21, L22         |
| Hoya FC5           | 1.48749 | 70.4 | L31, L32         |
| Ohara S-BAH27      | 1.70154 | 41.2 | L33              |
| Ohara S-FPL51      | 1.49700 | 81.6 | L41 (ED)         |
| Ohara S-LAH63      | 1.80440 | 39.6 | L42              |
| Ohara L-BAL35      | 1.58913 | 61.2 | L43 (aspherical) |

Dense flint is used for the negative element of positive G1 and for the positive element of negative G2, where its dispersion offsets the color of the rest of the group. Behind the iris, the three main positive elements use low-dispersion glasses with νd from 70.4 to 81.6.

## Focus Mechanism

G2 moves toward the subject for closer focus while the other groups and the iris stay in place (¶0074). The patent chooses G2 to avoid moving the large G1. This eases the load on the autofocus drive, keeps the front of the lens small and limits the loss of corner light at close range. Pentax describes the lens as internally focusing with a built-in DC motor. [Pentax product page](https://www.ricoh-imaging.co.jp/english/products/lens/k/standard/smcpentax-da18-135/)

The patent prints spacings for infinity only. The close-focus values below are calculated for Pentax's 0.4 m minimum distance, measured from subject to image plane, with the image plane held fixed.

| Zoom position | G1–G2 gap, infinity | G1–G2 gap, 0.4 m (calculated) | Travel of G2 | Reproduction ratio at 0.4 m |
| ------------- | ------------------: | ----------------------------: | -----------: | --------------------------: |
| 18.60 mm      |            2.500 mm |                      1.597 mm |      0.90 mm |                      0.058× |
| 70.08 mm      |           32.793 mm |                     29.834 mm |      2.96 mm |                      0.172× |
| 131.83 mm     |           44.107 mm |                     38.278 mm |      5.83 mm |                      0.238× |

Pentax states a maximum magnification of 0.24×, in agreement with the calculated telephoto value.

## Aspherical Surfaces

The two aspherical surfaces are the resin front of L21 (S6A) and the rear of L43 (S26A). The patent's K is the standard conic constant, with K = 0 for a sphere, and both surfaces have K = 0 (¶0102–0104 and Table 23). The model uses the coefficients as printed.

| Surface    |           A₄ |            A₆ |            A₈ |            A₁₀ |
| ---------- | -----------: | ------------: | ------------: | -------------: |
| S6A (L21r) | 3.278 × 10⁻⁵ | −8.984 × 10⁻⁸ | 2.257 × 10⁻¹⁰ | −1.012 × 10⁻¹³ |
| S26A (L43) | 5.045 × 10⁻⁵ |  1.998 × 10⁻⁷ | 5.180 × 10⁻¹⁰ |              0 |

S6A is almost flat at its center, with a radius of 5919 mm. Its polynomial bends the edge about 0.43 mm toward the image. At the wide end the beams for the outer field cross this surface far from the axis, so the asphere acts mainly on distortion and other off-axis errors. The patent does not state its purpose, and this reading is an interpretation.

On S26A the polynomial works against the base sphere. At the clear edge it moves the surface about 0.24 mm toward the image and more than cancels the 0.21 mm sag of the base sphere, so the rim is nearly flat. The patent places an asphere here to correct higher-order spherical aberration and off-axis coma and to make G4 less sensitive to assembly errors (¶0088).

## Conditional Expressions

The patent states five conditions, and Table 29 lists the values for each embodiment. Embodiment 6 satisfies all five. The values recalculated from its prescription round to the printed ones.

| Condition            | Required range                 | Embodiment 6 |
| -------------------- | ------------------------------ | -----------: |
| (1) $f_3/f_4$        | $0.9 < f_3/f_4 < 1.3$          |         0.95 |
| (2) $f_{123t}/f_4$   | $-3.85 < f_{123t}/f_4 < -3.04$ |        −3.82 |
| (3) $R_{1b}/d_{1-2}$ | $55 < R_{1b}/d_{1-2} < 70$     |        59.84 |
| (4) $f_{4p1}/f_t$    | $0.15 < f_{4p1}/f_t < 0.35$    |         0.22 |
| (5) $\beta_{2t}$     | $-0.67 < \beta_{2t} < -0.62$   |       −0.651 |

- (1) divides the positive power behind the iris between G3 and G4, balancing length at the wide end against coma, spherical aberration and back focus.
- (2) compares the combined focal length of G1–G3 at telephoto with that of G4. It keeps the axial beam entering G4 close to parallel, which reduces sensitivity to assembly errors.
- (3) relates the rear radius of L13 to the wide-end gap between G1 and G2.
- (4) relates the focal length of L41 to the telephoto focal length.
- (5) limits the magnification of G2 at telephoto, which affects spherical aberration in G3 and the focusing travel of G2.

## Sources

- Embodiment 6, Tables 21–24 and 29, Figs. 31–36 and 43. [US 2012/0002298 A1, _High zoom-ratio zoom lens system_](https://patents.google.com/patent/US20120002298A1/en)
- Section drawing, construction, ED and aspherical elements, angle of view and internal focusing. [Pentax (Ricoh Imaging), smc PENTAX-DA 18-135mm product page](https://www.ricoh-imaging.co.jp/english/products/lens/k/standard/smcpentax-da18-135/)
- Announcement of 21 September 2010, diaphragm, aperture range, filter, closest focus and magnification. [Pentax (Ricoh Imaging), English announcement](https://www.ricoh-imaging.co.jp/english/news/2010/201020.html)
- Issuing division and planned start of sales in mid-November 2010. [Pentax (Ricoh Imaging), Japanese announcement](https://www.ricoh-imaging.co.jp/japan/news/2010/201020.html)

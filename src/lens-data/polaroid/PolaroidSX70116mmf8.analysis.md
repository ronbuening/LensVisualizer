# POLAROID 116mm f/8 (Polaroid SX-70)

## Patent Reference and Design Identification

**Patent:** US 3,695,750, _Compact Four Element Objective Lens_\
**Inventor:** James G. Baker\
**Assignee:** Polaroid Corporation\
**Filed:** July 28, 1971\
**Application Number:** 166,933\
**Granted:** October 3, 1972\
**Example details:** Fig. 2 and the table in column 5. The lengths are scaled by 116 mm from F = 1.

The documents strongly identify Baker's sole example with the taking lens of the SX-70, introduced in April 1972. Polaroid optical engineer W. T. Plummer cites this patent and describes the same moving plano-convex front element, four-element construction and fixed shutter aperture between the third and fourth elements. Polaroid's SX-70 and SX-70 Sonar guides specify a four-element 116 mm f/8 lens. The service manual gives 115 mm, and the scaled prescription traces to 115.94 mm at infinity. The service illustration is schematic and supplies no factory radii or spacings for a dimensional comparison. [IEEE Spectrum, SX-70 introduction](https://spectrum.ieee.org/polaroid-sx-70) · [Plummer, _Beyond Raytracing_](https://www.wtpoptics.com/BRdocB.html) · [Polaroid SX-70 User Guide, pp. 6–7](https://support.polaroid.com/hc/en-us/article_attachments/360002937468/Polaroid_SX-70_-_User_Guide.pdf#page=4) · [Polaroid SX-70 Sonar User Guide, p. 5](https://support.polaroid.com/hc/en-us/article_attachments/360003014647#page=5) · [SX-70 service manual, § II](https://cellphone.manualsonline.com/manuals/mfg/polaroid/sx70_1.html?p=15)

The earlier US 3,619,036 claims a related four-element design with the same glass pairs and a plano rear face on element I. Plummer cites the later grant for the SX-70. [US 3,619,036, claim 7](https://patents.google.com/patent/US3619036A/en#claims) · [Plummer's account](https://www.wtpoptics.com/BRdocB.html)

## Optical Architecture

Four air-spaced singlets alternate in power as positive, negative, negative and positive. All curved surfaces are spherical. The fixed rear three elements surround the stop gap, with the stop between III and IV. At infinity the glass vertices occupy only 10.962 mm along the axis, and the fixed paraxial image plane lies 115.626 mm behind the last vertex. Baker combines the short barrel with unequal dispersions in the two negative elements, and says the front surface of II, R3, governs much of the chromatic spherical aberration and the off-axis aberrations of the lower rim rays.

## Element-by-Element Analysis

### I — Plano-Convex Positive

nd = 1.678, νd = 55.2. Glass equivalent to S-LAL12 (Ohara). f = +37.33 mm.

The strongly curved front surface supplies the first positive power. The plane rear face bounds the air space that changes as the element travels.

### II — Biconcave Negative

nd = 1.511, νd = 60.4. Glass equivalent to K7 (Sumita). f = −47.22 mm.

The first fixed singlet has the lower dispersion of the two negative elements. Baker raises its Abbe number to reduce the chromatic error that its front surface, R3, gives the lower rim rays. The steeper rear surface, R4, faces the narrow fixed gap to III.

### III — Biconcave Negative

nd = 1.626, νd = 35.7. Glass equivalent to F1 (Sumita). f = −38.15 mm.

The more dispersive negative singlet has stronger negative power than II. Its rear face bounds the air space that houses the stop.

### IV — Biconvex Positive

nd = 1.651, νd = 55.9. Glass equivalent to N-LAK22 (Schott). f = +38.54 mm.

Behind the stop, the last singlet converges the rays toward the film. Most of its positive power comes from its more strongly curved rear face.

## Glass Identification and Selection

Baker specifies the helium d line and gives no glass trade names. The catalog glasses for all four elements agree at the printed index precision and provide dispersion curves for the model. The production melts are unknown. The larger Abbe number of II and the lower Abbe number of I give a Baker's ratio of 0.914, consistent with the printed 0.91. The two negative elements' different dispersions are part of Baker's method for balancing longitudinal and lateral color in a short lens.

## Focus Mechanism

Element I alone moves toward the subject, increasing s1 by 6.264 mm. The shutter aperture and the other three elements remain fixed. The patent gives both limits of s1 and singles out a subject 9.2 focal lengths from the objective for optimum correction. Solving for that distance gives an intermediate gap of 2.0145 mm. The other intermediate gaps follow the same paraxial condition at the fixed image plane. [US 3,695,750, cols. 4–6](https://patents.google.com/patent/US3695750A/en) · [Plummer's account](https://www.wtpoptics.com/BRdocB.html)

| Setting                 | Front air gap s1 | Object to image |
| ----------------------- | ---------------: | --------------: |
| Infinity, printed gap   |        0.6612 mm |        Infinity |
| 9.2 F, calculated gap   |        2.0145 mm |         1.195 m |
| Near limit, printed gap |        6.9252 mm |         0.393 m |

At the printed near gap, the subject is about 260 mm from the front vertex and the calculated magnification is −0.521×. Polaroid gives the camera's closest subject distance as 10.4 inches (0.264 m), where the print shows the subject at half its actual size. The printed near gap agrees with both figures. [Polaroid SX-70 Sonar User Guide](https://support.polaroid.com/hc/en-us/article_attachments/360003014647)

## Conditional Expressions

Baker's ratio compares the lowest Abbe number of the two positive outer elements (I and IV) with the highest of the two negative inner elements (II and III). The other limits constrain the normalized Petzval sum, the length from R1 to R8 at infinity, and the range of the front air gap. [US 3,695,750, Fig. 2 and cols. 3–6](https://patents.google.com/patent/US3695750A/en)

| Condition                                             | Required value                  |          Example value |
| ----------------------------------------------------- | ------------------------------- | ---------------------: |
| $\min(\nu_{d,1},\nu_{d,4})/\max(\nu_{d,2},\nu_{d,3})$ | $< 1.2$                         |                   0.91 |
| Normalized Petzval sum $P$                            | $< 0.225$                       |                  0.199 |
| Overall length at infinity                            | $\leq F/8$                      |              $0.0945F$ |
| Front air gap $s_1$                                   | $0.0057F \leq s_1 \leq 0.0597F$ | $0.0057F$ to $0.0597F$ |

The prescription gives a Baker's ratio of 0.9139 and a normalized Petzval sum of 0.1989. The overall length and both gap limits match at the printed precision.

## Field and Aperture

The patent describes a useful image circle one focal length in diameter. Polaroid's guide gives the pictures as 3⅛ × 3⅛ inches. At 116 mm the circle covers this nominal 79 × 79 mm frame, whose corners are 55.86 mm from the axis. The f/8 chief ray clears the glass at the corner throughout the modeled focus range. Figure 1 guides the estimated clear radii and stop placement. [US 3,695,750, Fig. 1 and cols. 3–5](https://patents.google.com/patent/US3695750A/en) · [Polaroid SX-70 User Guide, pp. 6–7](https://support.polaroid.com/hc/en-us/article_attachments/360002937468/Polaroid_SX-70_-_User_Guide.pdf#page=4)

The model shows the taking objective through to its image plane along a straight axis. The camera folds that path with a mirror. Its automatic exposure system varies the aperture, from f/8 to f/74 on the Sonar model, and the lens has no manual diaphragm. Two shutter blades with shaped cutouts form the opening, so it is not a polygon iris. The model uses a circular aperture from f/8 to f/74. [SX-70 service manual, shutter description](https://cellphone.manualsonline.com/manuals/mfg/polaroid/sx70_1.html?p=9), [§ II](https://cellphone.manualsonline.com/manuals/mfg/polaroid/sx70_1.html?p=15) and [Fig. 2-2](https://cellphone.manualsonline.com/manuals/mfg/polaroid/sx70_1.html?p=16) · [Polaroid SX-70 Sonar User Guide, p. 5](https://support.polaroid.com/hc/en-us/article_attachments/360003014647#page=5)

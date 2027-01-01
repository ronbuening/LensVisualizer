---
slug: diffractive-optics-technical
title: "Diffraction by Design: How Diffractive Optics Reshape Photographic Lenses"
summary: A rigorous treatment of how diffractive surfaces correct color, shorten telephoto lenses, and trade efficiency and flare for compactness, with patent-grounded studies of Nikon PF and Canon DO designs.
tag: article
series: diffractive-optics
seriesOrder: 2
toc: true
---

# Diffraction by Design: How Diffractive Optics Reshape Photographic Lenses

> **This is the technical version.** For a shorter, photographer-focused explanation without equations, read [Diffractive Optics for Photographers](/articles/diffractive-optics-essentials/). The [series introduction](/articles/diffractive-optics/) links both versions.

Photographers usually meet diffraction as a penalty. Stop a lens down far enough and fine detail softens, because light spreading at the edge of the aperture sets a floor under the size of every image point. Yet a small group of telephoto lenses carries, by design, an optical surface covered with dozens of concentric microscopic steps whose only purpose is to diffract light. This article explains what that surface does, what it lets a lens designer do, and what the rest of the lens must do to pay for it. It then tests the explanation against seven patent-derived models associated with production lenses from Nikon and Canon.

In Nikon's 300, 500, and 800 mm patent examples, the diffractive surface has a focal length of about twelve meters. Its contribution to the separation of the blue and red foci more than triples across the three designs. To understand why, follow the beam to the surface, then follow it through the rest of the lens.

> **About the figures.** Explanatory figures are simplified schematics and are not computed from named prescriptions. Patent-grounded figures are computed from Surface & Stop catalog models and say so in their captions. Flare figures show the *geometry* of non-design-order light predicted from those models; they do not show its brightness, and the site has not photographed the effect. Lens pages are patent-derived simulations, not production-sample measurements.

> **At a glance.** Four ideas organize the article: a diffractive surface's power is set by zone spacing and grows in proportion to wavelength, so that its focal length varies inversely with wavelength; that reversed dispersion lets a weak surface cancel a great deal of a lens's color; telephoto shortening magnifies front-group color, which is where the diffractive surface earns its place; and the light it fails to send into the design order goes somewhere predictable, which the designer must keep out of the picture.

> **Working terms.** The *design order* is the diffraction order the surface is built to use. *Diffraction efficiency* is the fraction of the transmitted light that goes into it, and the *unwanted orders* take the remainder of that transmitted light. The *blaze* is the relief profile that concentrates light into the design order. $T$ is the telephoto ratio, the length of the lens from front vertex to image divided by its focal length. $m_2$ is the magnification of everything behind the front group, and the *convergence ratio* extends it to any air space in the lens.

## 1. The Useful Kind of Diffraction

Diffraction is what a wave does when something restricts or restructures it. At a lens aperture the restriction is unwanted but unavoidable: at f/4 in green light a uniformly filled circular pupil spreads every image point into a pattern whose central disk is about 5 µm across at its first dark ring, and the disk grows in proportion to the f-number. A diffractive lens element uses the same physics on purpose. It restructures the wave inside the aperture so that diffraction itself bends the light toward a focus.

Three questions follow. What is the element doing? What does it make possible? And what penalties must the rest of the lens manage? Before any of them can be answered, four phenomena that share a vocabulary have to be separated.

| Phenomenon | Primary cause | Relevance |
| --- | --- | --- |
| Aperture diffraction | A finite entrance pupil | Limits resolution as the lens is stopped down |
| Refractive Fresnel lens | A stepped approximation to a thick refractive profile | Saves material while working principally by refraction |
| Diffractive phase element | A microstructured phase profile | Produces optical power through controlled diffraction |
| Hybrid refractive–diffractive lens | A diffractive element combined with conventional elements | The subject of this series |

![Figure 1. Three meanings of "diffraction" in photography: spreading at the aperture, a refractive Fresnel lens whose rings each refract, and a diffractive phase structure whose ring spacing sets its power. Schematic; not to scale.](/diagrams/diffractive-optics/01-three-meanings.svg)

A Phase Fresnel (PF) or Diffractive Optics (DO) element does nothing about aperture diffraction. A 300mm f/4 lens with a uniformly filled circular pupil has the same diffraction-limited spot with an ideal diffractive surface as without one, because that limit comes from the size of the pupil. Nor is the element a Fresnel lens in the lighthouse sense. The rings of a refractive Fresnel lens are small prisms, and each one refracts; their spacing is a manufacturing convenience. In a diffractive element the spacing is the design. The rings are placed so that light from each one reaches the focus exactly one wavelength behind light from its inner neighbor, and it is that spacing, not the slope of the glass, that fixes the focal length.

The [Nikon AF-S NIKKOR 300mm f/4E PF ED VR](/lens/nikon-af-s-nikkor-300mm-f4e-pf-ed-vr/), which Nikon describes as the first NIKKOR to use a PF element,[^1] is the running example in the sections that follow. Its patent example has 16 elements. One of them carries a diffractive surface with a focal length of about 12 m, some forty times longer than that of the lens it belongs to, and most of this article is about why so weak a surface matters so much.

> **Inset: A note on terminology and evidence.** A *diffractive optical element* is any component that shapes a wavefront with a microstructured phase profile. A *zone plate* is its oldest form, with alternating opaque and clear rings. A *kinoform* or *phase Fresnel lens* has a smooth, sawtooth-like relief in each zone, and a *multi-layer* element stacks two or three such reliefs in different materials. *DO* (Canon) and *PF* (Nikon) are manufacturers' names for hybrid lenses built around such elements; they are not interchangeable with one another or with the generic terms. The article draws on four kinds of source and names the kind where it matters: general optical theory; the manufacturers' technical statements ("Canon states"); patents ("the patent gives"); and traces of the Surface & Stop catalog's patent-derived models ("the traced model gives"). A patent example is not a factory prescription, and tracing a model in its design order says nothing about how much light misses that order.

## 2. What a Diffractive Optical Element Is

### 2.1 Optical Path and Phase Delay

A lens focuses by delaying light. Glass that is thicker at the center than at the edge holds back the middle of a flat wavefront, and the wavefront leaves curved, converging on a point. Refraction at the two surfaces is one way to describe the result. Delay across the aperture is another, and it is the one that generalizes: any component that imposes the right pattern of delay will focus, whatever its shape.

For a thin element of focal length $f_0$ the pattern is simple. Relative to the center, the optical path at height $h$ must change by

$$
W(h)=-\frac{h^2}{2f_0}
$$

to second order in $h$. For a positive lens the path decreases away from the center. The Surface & Stop catalog stores a diffractive surface in exactly this form, as a polynomial $W(h)=C_2h^2+C_4h^4+\cdots$ in millimeters, so that the surface's paraxial power at its reference wavelength is $\phi_D=-2C_2$.[^2] For the 300mm PF the patent gives a leading coefficient of −4.058 × 10⁻⁵ mm⁻¹,[^3] which makes the surface a positive lens with a focal length of 12.3 m. At the edge of the axial beam, 29.7 mm from the axis in the traced model, the full polynomial calls for a path shorter than at the center by about 39 µm, or 66 wavelengths of yellow light.

### 2.2 Wrapping the Phase

Light of a single wavelength cannot tell a delay of $W$ from a delay of $W$ plus a whole number of wavelengths. The profile can therefore be cut back to zero each time the delay reaches one design wavelength $\lambda_0$, which turns a smooth dome tens of micrometers high into a set of concentric zones, each a wavelength or so of path deep. The zone boundaries fall where $|W|$ is a whole number of wavelengths:

$$
r_j\approx\sqrt{2j\lambda_0 f_0}.
$$

The first zone of the 300mm PF's surface has a radius of 3.8 mm. Because the radii grow as the square root of the zone number, the zones crowd together toward the edge, where the width of a zone at radius $r$ is close to $\lambda_0 f_0/r$.

![Figure 2. From an ideal focusing phase to a manufactured zone profile: the continuous profile, the same profile wrapped at each wavelength of path, a multilevel approximation, a blazed profile, and the zones seen from the front. Schematic; the relief is greatly exaggerated.](/diagrams/diffractive-optics/02-phase-to-zones.svg)

### 2.3 Practical Profiles and Zone Scale

How each zone is shaped decides where the light goes. Alternating opaque and clear zones, the classical zone plate, put about 10% of the incident light into the primary focus and block half of it outright. Replacing the opaque zones with clear ones that reverse the phase raises this to about 40%, and a continuous relief that delivers the ideal delay within each zone sends, in principle, all of the transmitted light there at its design wavelength.[^4] Staircase approximations with $N$ levels fall in between, at 81% for four levels, 95% for eight, and 98.7% for sixteen (Appendix A); they are the basis of the lithographic "binary optics" approach.[^5] A sawtooth relief of this kind is called a *blazed* profile, because it concentrates the transmitted light into one order instead of spreading it among several.[^6] Photographic elements are blazed, and they are built from more than one layer, for reasons that Section 7 takes up.

The zones of a photographic element are coarse by the standards of a spectrometer grating. With the catalog's coefficients, the diffractive focal lengths of the six fixed-focal-length designs studied here lie between 9.3 and 12.4 m. In the 300mm PF model the axial beam covers 66 zones, the finest about 208 µm wide, which is some 353 wavelengths; out to the modeled edge of the surface there are 83 zones and the finest is 181 µm. The quadratic term alone would give 61 zones in the axial beam. The remainder come from the higher-order coefficient, which makes the surface a weak asphere as well as a lens. Zone widths are measured radially, perpendicular to the axis, except where the text says along the surface.

Periods hundreds of wavelengths wide are what justify the simple scalar model used in the rest of the article, in which each zone acts as a thin phase step. That model fails at the vertical walls between zones and wherever oblique light is shadowed by them, which is where one of the stray-light mechanisms of Section 6.2 lives.

### 2.4 Diffraction Orders

A periodic structure sends light into a discrete set of directions, its *orders*. Where the zones have local pitch $\Lambda$ along the surface, a ray in order $m$ satisfies $|n'\sin\theta'-n\sin\theta|=|m|\lambda/\Lambda$, with $n$ and $n'$ the indices on the two sides, the angles measured from the normal, and $\lambda$ the wavelength in air (signs in Appendix A.1). Each order therefore adds a power of its own,

$$
\phi_m(\lambda)=m\,\frac{\lambda}{\lambda_0}\,\phi_D .
$$

The zero order has no diffractive power at all. It is refracted by the surface that carries the zones, as by any ordinary surface, and nothing more. The first order is the design order in every lens discussed here. The second order has twice its diffractive power. The blaze decides how the light divides among them, and the fraction that reaches the design order is the *diffraction efficiency*.

Light in the other orders does not vanish. It goes through the rest of the lens with the wrong power and arrives at the sensor far out of focus, as a broad disk centered near the image of its source. Spread over a scene, such light lowers contrast.[^7] Around a very bright source it is a candidate for the ring-shaped colored flare that Nikon describes as a possible characteristic of PF lenses.[^1]

![Figure 3. Diffraction orders and blaze efficiency. Each order is one of the discrete directions into which a periodic structure can send light; the zero order receives no diffractive deflection, the first order is the design order, and the second receives twice the design order's change in the tangential component of the ray vector. An ideal blaze sends all the light of one wavelength into the design order. Schematic.](/diagrams/diffractive-optics/03-orders-and-blaze.svg)

### 2.5 What Geometrical Ray Tracing Can Show

Everything in the patent studies below comes from ray tracing, whose limits have to be stated before any model is used as evidence.

- **Geometry, yes.** A geometrical model represents each order as a wavelength-dependent change in ray direction. It gives paraxial power, focus as a function of wavelength, chromatic correction, the field behavior of the design order, and the effect of the surface on telephoto ratio and element powers. It also locates the images formed by the unwanted orders, which are out-of-focus images of the same scene and can be traced exactly as the design order is.[^7]
- **Energy, parametric only.** How much light each order carries depends on production profiles and materials that the lens patents do not disclose. Where this article gives an efficiency it is for an idealized surface under stated assumptions, and it is a demonstration of mechanism.
- **Wall and coherent effects, no.** Scattering from the step walls, shadowing, interference between orders, and the consequences of fabrication error are outside the model.

The catalog's own data specification draws the same line (Appendix B).[^2]

![Figure 4. What is traced, and by what. The site's lens pages trace the design order only; this article adds its own paraxial traces of the zero and second orders; neither models the energy in each order; wall scattering and coherent effects are outside both. Schematic.](/diagrams/diffractive-optics/04-model-scope.svg)


## 3. Why Diffractive Color Runs Backward

### 3.1 Ordinary Refractive Dispersion

The refractive index of optical glass rises toward shorter wavelengths, so a positive glass lens is stronger in blue light than in red and brings blue to a focus nearer the lens. The Abbe number, $\nu_d=(n_d-1)/(n_F-n_C)$, measures the effect: between the red C line and the blue F line the power of a thin lens changes by $1/\nu_d$ of its value. For optical glasses $\nu_d$ runs from about 20 to about 95, and it is always positive. [From Achromat to APO](/articles/achromat-apochromat/) develops the consequences in full. Only the sign is needed here.

### 3.2 Diffractive Dispersion

The pattern itself has no index to vary. Its action is fixed by geometry, one extra wavelength of path per zone, so the paraxial power it adds is proportional to the wavelength (Appendix A.2), whatever the interface beneath it does. Its focal length, stated for air, therefore varies inversely with wavelength:

$$
f(\lambda)=f_0\,\frac{\lambda_0}{\lambda}.
$$

That line is the whole of "color runs backward." The surface in the 300mm PF, with a focal length of 12.3 m in yellow d light, has a focal length of 11.0 m at the red C line and 14.9 m at the blue F line. Red is focused more strongly than blue, the reverse of glass. Canon and Nikon both explain their elements in these terms: the diffractive element forms its colors in the opposite order to a refractive lens, and the two are combined so that the errors cancel.[^8] [^9]

![Figure 5. Opposite chromatic behavior. A positive refractive element focuses blue nearer the lens than red; a positive diffractive element focuses red nearer than blue; a hybrid sets one against the other. Schematic; the focal shifts are exaggerated.](/diagrams/diffractive-optics/05-reversed-color.svg)

### 3.3 The Diffractive "Glass" and the Hybrid Achromat

The inverse-wavelength law gives the surface an equivalent Abbe number that depends on nothing but the wavelengths of the Fraunhofer lines:

$$
\nu_{\mathrm{diff}}=\frac{\lambda_d}{\lambda_F-\lambda_C}\approx-3.453,\qquad P_{g,F}^{\mathrm{diff}}=\frac{\lambda_g-\lambda_F}{\lambda_F-\lambda_C}\approx0.296 .
$$

Neither number depends on what the element is made of. The resins or glasses that form the relief decide its efficiency (Section 7), not the dispersion of its power. On a map of partial dispersion against Abbe number the diffractive surface sits far from every glass, with a negative Abbe number about a twentieth the size of a crown glass's and a partial dispersion roughly half that of any glass. Canon's patent behind the RF 600 and RF 800 uses the same figure, giving −3.453 as the Abbe number of its diffractive surface.[^10]

![Figure 6. The diffractive "glass" on the partial-dispersion map. Ordinary glasses, ED glasses, fluorite, and short-wavelength-refractive (SR) material occupy a narrow band at positive Abbe number; the diffractive surface lies at an Abbe number of −3.453 and a partial dispersion of 0.296, whatever it is made of. The highlighted glasses are the 15 catalog types with an Abbe number of 80 or more, excluding CaF₂. That threshold is a plotting choice, and some elements the catalog identifies as ED fall below it. Computed from the Fraunhofer wavelengths and catalog glass data.](/diagrams/diffractive-optics/06-dispersion-map.svg)

The magnitude is the point. Two thin lenses in contact are achromatic when their powers satisfy $\phi_1/\nu_1+\phi_2/\nu_2=0$. A crown and a flint with the Abbe numbers of Schott N-BK7 and F2 (64.17 and 36.37) need powers of 2.31 and −1.31 times the power of the pair: two strong elements working against each other. Replace the flint with a diffractive surface and the same condition is met with the glass carrying 94.9% of the power and the surface 5.1%. Both are positive, so nothing is spent on opposition, and the glass curvatures are correspondingly gentle. The numbers for these two glasses are this article's own illustration. The principle, and the gentler curvatures that follow from it, were set out for hybrid lenses by Stone and George in 1988.[^11]

![Figure 7. The hybrid power budget. Left: N-BK7 with F2, an ordinary achromat. Center: N-BK7 with a diffractive surface. Right: N-BK7, F2, and a diffractive surface corrected at three wavelengths. Bars show each component's share of the total power. Computed for thin lenses in contact.](/diagrams/diffractive-optics/07-hybrid-power-budget.svg)

> **Inset: Why "negative dispersion" can mislead.** The phrase describes the sign of the wavelength dependence, not the sign of the power. The diffractive surfaces in all seven designs studied here are positive lenses. What is negative is the Abbe number: their power falls toward the blue where the power of a positive glass lens rises. A negative glass lens also opposes the color of a positive one, which is how an ordinary achromat works, but it subtracts power to do so. A positive diffractive surface opposes the color while adding power.

### 3.4 What Remains Uncorrected, and How the Residual Becomes an Advantage

An achromat brings two wavelengths together. What happens to the others depends on partial dispersion. For two components in contact, the change in power between the g and F lines, per unit power, is $(P_1-P_2)/(\nu_1-\nu_2)$. For N-BK7 with F2 it is −0.0017: the violet focuses slightly long, which is the familiar secondary spectrum of a glass doublet. For N-BK7 with a diffractive surface it is +0.0035, twice as large and of the opposite sign. The comparison belongs to these two glasses and this pair of lines: two components of equal partial dispersion would leave no such residual. A diffractive surface does not by itself make a lens apochromatic. With this crown it needs another degree of freedom.

The opposite sign is the opportunity. Add a weak diffractive surface to an ordinary crown and flint, and the three can bring three wavelengths to a common focus, because the surface's secondary spectrum opposes the glass pair's. With the same two glasses the powers become 1.862, −0.879, and 0.017. The surface carries less than 2% of the power, the crown is about a fifth weaker than in the plain doublet, and the flint about a third weaker. Weaker elements have shallower curves, which can ease the correction of spherical aberration and coma, although bending, stop position, and conjugates matter as well. Stone and George describe hybrid three-color achromats with greatly reduced glass curvatures,[^11] and Canon describes its DO correction as exceeding that of fluorite.[^12]

These are thin-lens results for three chosen wavelengths and two illustrative glasses. A real telephoto spreads the contributions among separated groups, where no contact condition applies. Section 9 shows what takes its place. In the six fixed-focal-length designs, the glass's contributions to g–F and to F–C stand in nearly the same ratio as the surface's own two contributions, so the two budgets nearly balance and one weak surface nearly cancels both.

What the surface cannot remove is left to the rest of the design: higher-order axial color, lateral color (to which the surface adds a large term of its own, opposed by the glass), the variation of spherical aberration with wavelength, field-dependent color, and the wavelength dependence of its own efficiency. The diffractive surface brings a great deal of corrective authority, but it is one variable in a coupled optimization.

## 4. From Zone Plates to Photographic Objectives

That concentric rings can focus light has been known for a century and a half. Rayleigh made a zone plate in 1871 without publishing it, and Soret described the device in print in 1875.[^4] A plate of alternating opaque and clear rings wastes most of its light. Rayleigh saw in 1888 that reversing the phase of alternate zones, instead of blocking them, would do better, and R. W. Wood demonstrated it about ten years later.[^4]

The step from two phase levels to a continuous relief gave the element its present name. In 1960 and 1961 Kenro Miyamoto of Nippon Kogaku, the company now called Nikon, proposed inserting a "phase Fresnel lens" in the pupil of an optical system to reshape its wavefront: an element that shifts the wave by less than one wavelength within each zone and is nonetheless equivalent to the full deformation.[^13] [^14] At the end of that decade a group at IBM introduced the *kinoform*, a computed relief that acts on phase alone.[^15]

Design methods and fabrication followed. In 1977 Sweatt showed that a diffractive element can be handed to ordinary lens-design software as a lens of very high refractive index and very small curvature, a model that becomes exact as the index goes to infinity.[^16] In the 1980s lithography offered a way to make the profiles, as the multi-level "binary optics" developed at MIT Lincoln Laboratory.[^5] Stone and George's 1988 analysis of hybrid achromats supplied the color theory used in Section 3.[^11] Buralli and Morris showed that a diffractive lens contributes nothing to the Petzval sum and worked out how light in the wrong orders degrades the transfer function,[^17] [^7] and Faklis and Morris showed that blazing a lens for a higher order changes its spectral behavior enough to make achromatic singlets possible.[^18]

White light was the obstacle for photography. A single relief is fully efficient at one wavelength only, and the remainder becomes flare. An award summary written by five Canon engineers for the Japan Society of Mechanical Engineers states the position plainly: diffractive elements had been regarded as unsuitable for photographic lenses because of diffraction flare, and what changed was a multi-layer structure in which two diffractive layers control the unwanted light across the visible spectrum.[^19]

Products followed in two families. Canon's EF 400mm f/4 DO IS USM, marketed in December 2001, was its first DO lens,[^20] [^21] and Nakai and Ogawa of Canon reported the multi-layer element and its use in that lens at a conference the following year.[^22] The EF 70–300mm f/4.5–5.6 DO IS USM followed in June 2004 with a three-layer element.[^23] Nikon used a PF element that same year in the TC-E3PF, a 3× teleconverter for Coolpix cameras, described at its announcement as a glass-molded Fresnel lens bonded to a resin lens with no air gap.[^24] A 2007 paper by a Nikon optical designer reports the development of that dual-contact element, and notes that test pictures of night scenes with bright lights still showed some flare, at an overall quality it judged practical.[^25] Canon announced its gapless third-generation element in September 2014 with the EF 400mm f/4 DO IS II USM.[^20] Nikon's AF-S NIKKOR 300mm f/4E PF ED VR followed in January 2015,[^1] and the 500mm f/5.6E PF in August 2018.[^26] Canon announced the RF 600mm and RF 800mm F11 in July 2020.[^27] Nikon's NIKKOR Z 800mm f/6.3 VR S brought PF to the Z mount in April 2022,[^28] and a Z 600mm f/6.3 with a PF element followed in October 2023.[^29] Appendix C lists them.

Which company did what first is not the interesting part. The useful story is the passage from an attractive physical idea to a broadband, durable, manufacturable photographic component. It took forty years from Miyamoto's paper, and it turned almost entirely on materials and layer structure.


## 5. Diffractive Optics as a Design Degree of Freedom

A diffractive surface is best understood as one more variable handed to the designer, with an unusual exchange rate: a great deal of color correction for very little power. This section follows what that variable buys.

### 5.1 Chromatic Correction With Less Dependence on Conventional Solutions

Without a diffractive surface, a long lens gets its color correction from some combination of low-dispersion positive elements in ED glass or fluorite, strongly powered cemented pairs, additional corrective groups, and steep bendings. Each costs mass, thickness, or sensitivity to error. A diffractive surface supplies correction of the same kind at almost no cost in power, so it reduces what the others must deliver. It does not remove them. The 500mm PF combines its PF element with three ED elements,[^30] and the Z 800 with three ED elements and one SR element.[^31] The three-color result of Section 3.4 is the reason: the surface is most valuable alongside dispersive glass, not in place of it.

### 5.2 Shortening a Telephoto: The Magnification Mechanism

A telephoto lens is shorter than its focal length. A positive front group converges the light more steeply than the focal length alone would require, and a negative rear group then slows the convergence, so the image forms at full scale within a shorter length. The *telephoto ratio* $T$ is the length from the front vertex to the image divided by the focal length.

Nikon explains why shortening is hard: a lower telephoto ratio is needed, and in a design that uses refraction alone the chromatic aberration of the front convex group is magnified by the rear concave group.[^9] Canon likewise says that making a conventional lens smaller worsens its chromatic aberration.[^8]

The mechanism can be made quantitative. If the rear of the lens magnifies the front group's image by $m_2$, a small longitudinal focus error $\delta$ in that image becomes $m_2^2\,\delta$ at the sensor, both images being in air. For a fixed system focal length $f$, the front group's focal length is $f/m_2$, and its own color scales with its focal length, so the color delivered to the sensor grows roughly in proportion to $m_2$. Shortening a lens of this kind usually asks for more convergence at the front, and the penalty grows with it. A diffractive surface in the front group relieves the penalty where it is generated.

A lens with many groups needs an operational definition of $m_2$. In any air space of the lens, the *convergence ratio* is the slope of the paraxial marginal ray there divided by its slope at the image. It equals the focal length of the lens divided by the focal length of everything ahead of that space. Taken just behind the group a patent names as the front group, it is that patent's $m_2$. Its largest magnitude over the air spaces inside the lens, the *peak convergence ratio*, requires no choice of dividing point, and Section 9 uses it to compare designs.

For the 300mm PF the traced model gives $T$ = 0.648. The patent divides its first group in two. The front part, G1a, is the four elements up to and including the one that carries the diffractive surface. It has a focal length of 106.69 mm against the system's 294 mm,[^3] so $m_2$ taken behind it is 2.75 and $m_2^2$ is 7.6. The patent itself remarks that at a telephoto ratio near 0.65 this focal length should be about 35% of the system's.[^3] The peak convergence ratio is 2.92, reached behind the cemented pair that follows, G1b, which completes the patent's first group. In the traced model the glass of G1a contributes −7.29 mm to the difference between the F and C foci at the sensor. Referred to G1a's own focus, that is only about 0.96 mm. The rear of the lens multiplies it 7.6 times.

![Figure 8. Conventional and hybrid telephoto packaging. Shortening a telephoto raises the magnification of the rear group, marked as the ratio of marginal-ray slopes ahead of and behind it, and with it the front group's color at the sensor; a diffractive surface in the front group offsets that color at its source. Schematic.](/diagrams/diffractive-optics/08-telephoto-packaging.svg)

### 5.3 Reducing Mass and Changing Balance

A prescription can show a shorter track, weaker glass powers, and smaller diameters where the beam has already converged. The things a photographer feels, less mass at the front, a less front-heavy balance, lower inertia in a pan, a lighter focusing group, and a smaller support, are mechanical. They follow from the production package, not from the prescription, and the figures for them belong to the manufacturers. Nikon states that the 300mm PF is about 545 g lighter and about 75 mm shorter than the AF-S Nikkor 300mm f/4D IF-ED.[^1] Canon's engineers give 232.7 mm and 2,080 g for the EF 400mm f/4 DO against 317 mm and 3,000 g for a conceptual all-refractive design.[^19] Canon's specification for the product gives the same length and 1,940 g, and calls the lens 26% shorter and 36% lighter than a comparable refractive design.[^21] The sources consulted do not explain the two masses. Canon describes the EF 70–300 DO as 28% shorter than comparable conventional lenses.[^23] The 2007 paper on Nikon's TC-E3PF reports glass 48% lighter than that of the ED-glass converter before it, and a product 33% lighter.[^25] Each compares products or concepts that differ in more than the diffractive element, and none isolates its contribution.

### 5.4 Correcting More Than Longitudinal Color, and Adding No Petzval Curvature

The higher-order coefficients of the phase polynomial make the surface an asphere of a kind. Canon notes that varying the grating spacing produces an aspherical effect.[^8] The surface can therefore take part in correcting [spherical aberration](/articles/spherical-aberration/) and its variation with wavelength, astigmatism, and distortion, as well as axial color.

Field curvature needs a more careful statement. A diffractive surface can move the tangential and sagittal field curves through astigmatism, as any asphere can. In this model the added phase contributes nothing to the Petzval sum, although the curved surface that carries it contributes as any refracting surface does. In Sweatt's model the surface is a thin lens whose refractive index tends to infinity,[^16] a thin lens contributes its power divided by its index to the Petzval sum, and that quotient tends to zero. Buralli and Morris state the result directly.[^17]

This is one of the surface's attractions. A thin positive glass lens in air adds its power divided by its index to the Petzval sum, and the phase term adds power without adding to that sum. In the 300mm PF model a thin crown-glass lens with the surface's power would add 0.54 × 10⁻⁴ mm⁻¹, about 29% of the design's refractive Petzval sum of +1.83 × 10⁻⁴ mm⁻¹. The surface adds none.

### 5.5 Enabling an Unusually Compact Zoom

A zoom multiplies the difficulty, because the correction has to hold while the groups move. Canon describes the element in the EF 70–300mm f/4.5–5.6 DO IS USM as a three-layer type developed for zoom optics that corrects both chromatic and spherical aberration, in a lens 28% shorter than comparable conventional designs.[^23] Section 9.5 examines the patent example and explains why a zoom asks more of the element than a fixed focal length does.

## 6. The Price of Using Diffraction

None of this is free. This section sets out the costs, and Section 7 covers what is done about each.

### 6.1 Broadband Efficiency

A relief step delays light by a fixed thickness of material. Measured in wavelengths, the delay of a single layer against air is $\alpha(\lambda)=h\,[n(\lambda)-1]/\lambda$, and scalar theory gives the efficiency of order $m$ as[^18]

$$
\eta_m(\lambda)=\mathrm{sinc}^2\!\left[m-\alpha(\lambda)\right],\qquad \mathrm{sinc}\,x=\frac{\sin\pi x}{\pi x}.
$$

The step can make $\alpha$ exactly 1 at one wavelength only. Elsewhere $\alpha$ drifts, mostly because of the $1/\lambda$, and light leaks into the neighboring orders. Take the higher-index resin of the 500mm PF's patent as a single layer in air, about 1.1 µm deep so as to be exact at the d line. For that idealized surface the first-order efficiency is 96% at the C line, 84% at F, and 60% at g.

Light that misses the design order is the raw material of flare, and because the loss varies with wavelength, what leaks is not white. A Canon patent on layered elements makes the photographic point: bright sources are overexposed, so even a few percent of leakage around them shows, and unequal leakage across the spectrum gives it a tint.[^32]

### 6.2 Three Stray-Light Mechanisms, Not Two

Stray light from a diffractive element is usually described as one thing. It is at least three, apart from the ordinary ghost reflections that any lens can produce.

1. **Light in non-design orders.** Its quantity follows the wavelength- and angle-dependent efficiency. Its location follows from tracing: each unwanted order forms a defocused image.[^7]
2. **Light meeting the step walls.** Nikon's patent for the 300mm PF describes it: strong light striking the element obliquely (the patent takes 45° as its example) is scattered and diffracted into high orders at the walls, and reaches the image as flare even when its source is far outside the field.[^3] Canon holds patents directed at the walls of gapless gratings in particular, one of which adds a thin high-index layer to them.[^33]
3. **Reflection at internal interfaces.** Canon attributes the ring flare of its first-generation element to the air layer between its gratings and to their material, and states that the gapless third-generation element transmits more light and produces less ring flare.[^20]

The visible results overlap: veiling flare, colored halos, ring-shaped flare, lower contrast around intense sources, and a faint out-of-focus second image.

![Figure 9. Three stray-light mechanisms specific to a diffractive element: light in non-design orders, light scattered or shadowed at the step walls, and light reflected at the internal interfaces of a separated multi-layer element. Schematic.](/diagrams/diffractive-optics/09-stray-light-mechanisms.svg)

One inference connects the first two. As Section 7.2 explains, the remedy for the broadband problem is to form the relief between two materials of nearly equal index, which makes the step much deeper: about 1 µm for a single layer in air, about 20 µm in the patent for the 300mm PF. Deeper steps mean more wall. A Nikon patent on contact elements says as much from the other direction, warning that too small an index difference forces tall gratings and can produce shadowing and stray light from the walls.[^34] A geometric estimate gives the scale. For walls of height $h$ standing normal to the surface, a ray traveling at angle $\theta$ to that normal inside the material meets a wall within a strip of width $h\tan\theta$, which is a fraction $h\tan\theta/\Lambda$ of a zone of width $\Lambda$ measured along the surface. In the 300mm PF model, the steepest ray of a corner-field fan that the modeled apertures admit (Appendix B) meets the surface 30.6 mm from the axis and 5.5° from the normal, where the zones are 209 µm wide along the surface. With a 20 µm step that is 0.9%. It is a projected fraction of the zone and not a loss of energy, because a transparent wall redirects light and does not absorb it. For light arriving from far outside the field the angle, and the fraction, are much larger. Canon's first DO lens patent makes the same connection between depth and shading in its own terms (Section 7.2).

### 6.3 Incident-Angle Sensitivity

Efficiency depends on angle as well as wavelength, because oblique light sees a different effective step, and the design of a multi-layer element has to account for both.[^35] Canon gives the photographic version: its third-generation element sits further inside the lens, where less light from outside the frame reaches it and the angle of incidence is smaller.[^20]

In the traced 300mm PF model the axial marginal ray meets the phase surface 2.2° from the normal, the chief ray for the corner of the frame 4.7°, and the steepest ray of the admitted corner-field fan 5.5°. The small angles are deliberate. The patent prefers the radius of the diffractive surface to be between 1.02 and 1.35 times its distance from the focus of the group ahead of it, and gives 1.21 for this example. A ratio of exactly 1 would put the paraxial axial beam at normal incidence everywhere on the surface. The patent explains that staying near 1 allows a constant grating height across the surface, and that staying off 1 avoids ghost images.[^3]

### 6.4 Manufacturing Tolerances

Zone spacing, step height, relief shape, layer thickness, centration, resin index, uniformity of the bond, decenter and tilt of the finished element, and fidelity of replication all affect the result. Fleming and Hutley compare the fabrication methods available for blazed elements and their limitations.[^6] In scalar terms an error in step height is an error in $\alpha$, and it moves light out of the design order: a 5% error leaves 99.2% in the first order at the design wavelength, and a 10% error leaves 96.8%. On a 20 µm step, 5% is 1 µm.

### 6.5 Materials and Environmental Stability

Replicated resin layers have to release from the mold, adhere to glass and to each other, and keep their index and shape through moisture, ultraviolet exposure, and temperature cycling. Nikon's account of its PF resins lists the requirements it designs for: performance across a wide wavelength range, reduced grating flare, ease of manufacture and robustness, weather resistance, and mold transfer, adhesion, and release.[^9]

### 6.6 Rendering Claims

Not every ring is a diffractive ring. Concentric structure in out-of-focus highlights can come from the tool marks of molded aspheres, the shape of the aperture, spherical aberration, reflections between the sensor and the rear of the lens, and processing. Step-wall scatter is a further ring-like source within the diffractive element itself, distinct from unwanted-order light. An artifact should be assigned to the diffractive element on the strength of mechanism: an unwanted-order footprint has a geometric extent that grows with the aperture (Section 9.2), while wall scatter depends on where the source is and need not behave the same way. Where this article connects an artifact with a diffractive element, it does so from the model and from the manufacturers' statements, not from observation.


## 7. How Designers Manage the Liabilities

### 7.1 Blazed Profiles

The first defense is the blaze itself. A sawtooth step one wavelength of path deep sends, in principle, all the light of the design wavelength into a single order.[^6] Everything else in this section is about holding that condition across the visible spectrum, across the range of angles the element sees, and in production.

### 7.2 Multiple Layers and the Two-Material Blaze Condition

For a relief formed at the interface between two materials, the step in wavelengths is

$$
\alpha(\lambda)=\frac{h\,[n_1(\lambda)-n_2(\lambda)]}{\lambda}.
$$

Holding $\alpha$ at 1 across the visible spectrum requires the index difference to grow in proportion to the wavelength. Index differences do not ordinarily do that, since every index falls as the wavelength increases. The difference can rise only if the lower index falls faster than the higher one, which is to say only if the higher-index material is the less dispersive of the two. That one condition is why the history of DO and PF is a history of materials.

![Figure 10. Layer structures: a single relief in air, a separated dual layer with an air gap, a triple layer, and a gapless or bonded contact pair. Terminology: a *Fresnel lens* refracts at each ring; a *zone plate* blocks or reverses alternate zones; a *kinoform* or *phase Fresnel* element has a continuous relief within each zone. Schematic; the relief is greatly exaggerated.](/diagrams/diffractive-optics/10-layer-structures.svg)

> **Inset: Canon's two-depth route.** Canon's first DO elements reach the same end by a different route. A stack of two reliefs with different depths has a second free parameter, so it can hold the blaze across the spectrum with an ordinary pairing of materials. The patent behind the EF 400mm f/4 DO gives two examples. In one, resins of $n_d$ = 1.499 with $\nu_d$ = 54 and $n_d$ = 1.598 with $\nu_d$ = 28 are in close contact, with grating thicknesses of 13.8 and 10.5 µm, for an efficiency of 95% or more across the useful spectrum. In the other, the one applied to its telephoto design, two gratings ($n_d$ = 1.6685 with $\nu_d$ = 19.7, and $n_d$ = 1.5240 with $\nu_d$ = 50.8) face each other across a thin air layer and are 5 and 7.5 µm thick. The depth a grating needs is inversely proportional to the index step across it, so the version with an air layer is shallower in total and shades fewer rays at its walls, and it is the one the patent prefers.[^36] That fits Canon's statement that its gratings are a few micrometers thick.[^8] A later Canon patent on gapless elements gives an example with a 10 µm grating height between resins of index 1.57 and 1.62.[^33] These are patent examples. The sources consulted here do not say which values Canon's production elements use.

The patents show the condition being met. The patent for the 500mm PF lists its two diffractive layers as $n_d$ = 1.5278 with $\nu_d$ = 33.41 and $n_d$ = 1.5571 with $\nu_d$ = 49.74,[^37] the higher index paired with the lower dispersion. The 300mm PF's patent lists 1.5278 with 33.4 and 1.5572 with 50.0,[^3] and the Z 800's lists 1.5295 with 36.27 and 1.5498 with 50.91.[^38] Table 1 gives the scalar consequences. With the step set to one wave at the d line, the idealized first-order efficiency stays above 98% at both the C and F lines in all three. For the 500mm PF, whose patent also prints the partial dispersions of the two layers (0.6329 and 0.5625), the same calculation gives 99.8% at the g line. The single layer of Section 6.1 managed 84% at F and 60% at g.

**Table 1. Scalar first-order efficiency of the Nikon patent material pairs (idealized: normal incidence, perfect profile, step of one wave at the d line).**

| Design | Resin indices (n_d) | Δn at d | Step (µm) | η at C (%) | η at F (%) |
| --- | ---: | ---: | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | 1.5278 / 1.5572 | 0.029 | 20 | 98.6 | 98.4 |
| AF-S 500mm f/5.6E PF | 1.5278 / 1.5571 | 0.029 | 20 | 98.6 | 98.3 |
| Z 800mm f/6.3 | 1.5295 / 1.5498 | 0.020 | 29 | 98.9 | 99.3 |

The step heights are the price. An index difference of 0.02 to 0.03 needs a step of 20 to 29 µm where a single layer in air needs about 1 µm. The 300mm PF's patent states a grating height of about 20 µm for its element,[^3] in agreement with the 20 µm computed from its indices. A Nikon patent on contact elements for eyepieces shows the same pattern in its examples, an index difference of 0.038 at the d line that rises from 0.0358 at F to 0.0392 at C, and it explains the constraint in both directions: a larger difference makes the element more sensitive to manufacturing error, and a smaller one makes the gratings too tall.[^34]

![Figure 11. The two-material blaze condition. First-order scalar efficiency against wavelength for a single layer in air and for the material pair listed in the 500mm PF's patent, each set to one wave at the d line. Idealized: normal incidence, perfect profile, and indices interpolated between the four spectral lines from the published constants, including the two partial dispersions the patent prints for the layers.](/diagrams/diffractive-optics/11-blaze-condition.svg)

All of these figures are for an idealized surface. A multi-layer design improves the usable efficiency across wavelength and angle, and it adds materials, thicknesses, and alignments that all have to be controlled.[^35]

### 7.3 Close-Contact or Bonded Structures

Both companies arrived at contact structures. Canon describes its first-generation element as a dual-layer structure with an air layer and its third generation as a gapless pair made with a new material, announced in September 2014.[^20] Nikon describes the PF element as high- and low-index resins bonded in close contact,[^9] and its contact-element patent gives the attraction: when the two materials satisfy the index condition the two grating heights can be made equal, and the contact form is less sensitive to errors of grating height and surface roughness than a separated pair.[^34] [^25] Canon's announcement came about four months before the 300mm PF's. Close contact is not what distinguishes PF from DO.

One difference does appear in the documents: where the bonded layers are put. The 300mm PF's patent prefers to form the element on one face of a single lens, on the ground that between two cemented glass lenses stress alters the index of the layers and lowers the efficiency.[^3] In all three Nikon models the layers sit on a surface that faces air. In the catalog's Canon models the phase surface lies on an interface between two glass elements. For the EF 400 DO the patent says what that interface is: one lens divided into two parts of nearly the same curvature, with a grating on each of the facing surfaces and a thin air layer between them. It notes that surfaces of equal curvature contribute almost nothing to the aberrations, so their curvature can be chosen for diffraction efficiency alone.[^36] The patents behind the other Canon models tabulate the surface only, so those models cannot say how the element is built.

### 7.4 Placement Within the Optical System

Where the element sits is a trade. Its contribution to axial color scales as $y^2\phi/\nu$ and its contribution to lateral color as $y\bar{y}\phi/\nu$, where $y$ and $\bar{y}$ are the heights of the marginal and chief rays at the surface (Appendix A). In the front group of a telephoto $y$ is at its largest, so the surface has the most leverage for its power. That is also where the element is largest and most exposed to light from outside the field. Moving it rearward loses leverage as $y^2$ and gains a smaller diameter and more shelter.

The designs studied here span the range (Figure 21). In the EF 400mm f/4 DO model the phase surface is the second surface of the lens, 0.04 of the way along the track, and keeps 0.94 of the leverage it would have at the front vertex. In the Z 800 model it is 0.30 of the way along, where the beam has narrowed to 0.58 of its entrance height and the leverage is 0.33. Canon says that it moved the element deeper into the lens for the 400 DO II.[^20]

Nikon's patents turn placement into explicit conditions. The 300mm PF's requires the diffractive surface to lie between 0.075 and 0.125 of the focal length behind the front vertex: any further forward and strong direct light scatters at the surface, with a hood giving only limited help, and any further back and the element's optical effect becomes too limited.[^3] The Z 800's requires the surface to lie between 0.10 and 0.40 of the way along the track, with preferred bounds as tight as 0.18 and 0.33. It ties the position to secondary axial color, which it says is under-corrected beyond the upper bound and over-corrected below the lower one, and to the ease of making the element.[^38]

Canon's patents argue both ends of the trade. The one behind the EF 400 DO shapes the surface to the beam. Its radius is chosen so that rays reach the grating close to the surface normal, on axis and off, which reduces shading at the walls over the whole image and so reduces the color flare that unwanted orders produce around a very bright subject. In its telephoto example the focus formed ahead of the grating lies within 0.026 of the radius from the grating's center of curvature,[^36] and the traced model gives a marginal-ray incidence of 0.6°. By a similar measure the 300mm PF's surface is offset by about 0.18, deliberately (Section 6.3). The patent behind the RF 600 and RF 800 argues for the front. The heights of the axial and chief rays are greatest at the object end, so a diffractive surface there corrects the most color, and one placed further back would need more glass elements to make up the difference. It requires the surface to lie within 0.13 of the focal length from the front vertex.[^10]

![Figure 12. Why placement matters. A diffractive surface near the front of a telephoto sees the full beam height and has the most chromatic leverage, and is exposed to oblique light from outside the field; the same surface further back is sheltered and smaller, with less leverage. Schematic.](/diagrams/diffractive-optics/12-placement.svg)

### 7.5 Conventional Corrective Elements

A PF or DO design still uses the conventional tools: ED glass, fluorite, materials of anomalous partial dispersion, high-index glass, aspheres, cemented groups, and moving groups for focus and stabilization. Nikon lists three ED elements and one SR element among the Z 800's 22.[^31] Its patent makes the partial dispersion of the positive element with the lowest Abbe number in the first group a stated condition for correcting secondary color.[^38] The catalog identifies that element as the SR element from Nikon's construction diagram. The patent does not use the term. PF adds a mechanism of correction. It does not retire the others.

### 7.6 Coatings, Baffling, and Mechanical Design

Coatings reduce reflection at surfaces, which addresses the third mechanism of Section 6.2 and ordinary ghosts. They cannot redirect light that has already entered an unwanted order, and they do not stop scatter from the walls. Baffles, the stop, and the hood work on the geometry instead, intercepting displaced light and keeping light from outside the field away from the element; the 300mm PF's patent notes that a hood helps less when the element is too far forward.[^3] Nikon credits the shape and location chosen for the Z 800's PF element, together with Nano Crystal Coat, with reducing ghosting.[^31]

## 8. Canon DO and Nikon PF as Implementation Families

The two families can be set side by side from the companies' own documents, with the caution that a statement about one generation or one lens is not a statement about all of them.

| Question | Canon DO | Nikon PF |
| --- | --- | --- |
| Broad physical principle | Hybrid refractive–diffractive correction [^8] | Hybrid refractive–diffractive correction [^9] |
| Public terminology | DO; multi-layer, later gapless dual-layered (EF 400 DO II) and gapless double-layer (RF 600, RF 800) [^20] [^39] [^40] | PF (Phase Fresnel); resins bonded in close contact [^9] |
| Documented structural lineage | Dual-layer element with an air layer (EF 400 DO, 2001); three-layer element for a zoom (2004); gapless dual-layer element with a new material (2014); gapless double-layer elements at a fixed f/11 (2020) [^20] [^23] [^27] | Glass-molded relief bonded to resin in a converter (2004); high- and low-index resins bonded in close contact; new PF materials with the 500mm PF (2018) [^24] [^25] [^9] [^26] |
| Principal stated benefit | Chromatic correction with reduced length and weight [^8] [^19] | Chromatic correction in compact, light telephotos [^9] [^1] |
| Acknowledged liability | Ring flare from bright sources with the first-generation element; its occurrence stated as about one-fourth of the earlier level in the EF 400 DO II [^20] [^12] | Ring-shaped colored flare from strong sources in or near the frame [^1] |
| Documented mitigation | New grating material, removal of the air gap, and placement farther inside the lens [^20] | Material development; the shape and location of the PF element (Z 800); PF Flare Control software [^9] [^31] [^41] |
| Role in this series | EF 70–300 DO (case study); EF 400 DO, RF 600, RF 800 (synthesis data) | 300mm PF, 500mm PF, and Z 800 (case studies) |

Each cell cites the pages it rests on. Canon's figure of one-fourth describes how often ring flare occurs, as the company states it, and is not a measurement of intensity or of efficiency.

The table supports one conclusion and forbids several. PF and DO are not opposite technologies. They are two manufacturers' implementations of the same physical opportunity, and on the documented evidence they have converged on bonded multi-layer structures. In the Nikon examples and the EF 400 DO example studied below, the surface also sits where the paraxial angles of incidence are small. In the RF and zoom models they are not. What the documents do not establish is that the two use the same groove profiles, layer counts, materials, relief depths, fabrication processes, or optimization priorities. The patent studies that follow compare what can be compared: where each design puts its diffractive surface, how strong it is, and what the surrounding glass is asked to do.


## 9. Patent-Grounded Design Studies

The four studies that follow use the Surface & Stop catalog's patent-derived models.[^2] Each model was traced paraxially at the C, d, F, and g lines at infinity focus, with the dispersion of every glass normalized so that it reproduces the Abbe number its patent prints, and with the violet index taken from the patent's partial dispersion wherever one is printed (Appendix B). Four conventions hold throughout.

- **"F–C"** means the paraxial focal position at the F line minus that at the C line. A negative value means that blue focuses short of red, as in an uncorrected positive lens. "g–F" is defined the same way.
- Every such difference is split exactly, element by element, into contributions that sum to it (Appendix A). "The glass contributes" always refers to those terms.
- Two diagnostics isolate the phase term and leave the surface under it refracting as before. *Frozen* holds the diffractive power at its d-line value. *Removed* sets it to zero. Neither is a redesign (Section 9.2). "The surface's power" here is the diffractive power.
- **Lateral color** is the signed difference between the heights at which one incoming ray, traced at the F line and at the C line, crosses the d-line image plane. The ray is the d-line chief ray for the corner of the 35mm frame, 21.63 mm from the axis, so only its d-line trace passes through the center of the stop. The difference is split element by element in the same way.

Net residuals of a few hundredths of a millimeter are no larger than the differences between the dispersion treatments compared in Appendix B, and their signs should not be relied on.

![Figure 13. The four case-study designs drawn at a common track length: the Nikon 300mm PF, 500mm PF, and Z 800, and the Canon EF 70–300 DO at its long end, with the phase surface and the stop marked. Patent-derived simulations from the Surface & Stop catalog models.](/diagrams/diffractive-optics/13-designs-normalized-track.svg)

![Figure 14. The same four designs drawn at a common focal-length scale, so that track length reads directly as telephoto ratio. Patent-derived simulations from the Surface & Stop catalog models.](/diagrams/diffractive-optics/14-designs-common-scale.svg)

![Figure 15. Special-element map for the four case-study designs: the diffractive surface, ED and SR elements as the catalog assigns them, and the focusing and stabilizing groups. Patent-derived simulations; element assignments follow the catalog.](/diagrams/diffractive-optics/15-special-elements.svg)

### 9.1 NIKON AF-S NIKKOR 300mm f/4E PF ED VR: The Baseline PF Telephoto

The [catalog model](/lens/nikon-af-s-nikkor-300mm-f4e-pf-ed-vr/) is Example 1 of JP 2015-102852 A, unscaled, and the catalog calls it a strong production match: it has 16 elements in 10 groups with one ED element and one diffractive element, as Nikon specifies for the lens.[^3] [^42] The patent gives a focal length of 294 mm at f/4.08, a total length of 190.5 mm, and a back focus of 54.00 mm. The traced model gives 293.92 mm, 190.45 mm, and 54.02 mm, for a telephoto ratio of 0.648.

The patent does not present the design as a color-correction scheme. Its stated aim is an optical system that suppresses flare while keeping high performance, and its first condition is the position of the diffractive surface (Section 7.4).[^3] The front part of the first group, which the patent calls G1a, has four elements: a single positive lens, a cemented pair containing the ED element, and a positive meniscus whose rear surface carries the two resin layers with the relief between them. A cemented pair, G1b, follows after a 26 mm air space and completes the first group. Then comes the rear group, which begins with the focusing pair and the stop.

The phase surface is the eighth surface, 0.15 of the way along the track and well ahead of the stop at 0.51. It is a positive surface with a focal length of 12.3 m, and its power is 2.4% of the lens's. The marginal ray reaches it at 0.83 of its entrance height, so the surface has 0.68 of the leverage it would have at the front vertex.

**The chromatic budget.** The glass of G1a contributes −7.29 mm to F–C, the cemented pair G1b behind it +4.07 mm, and the rear group +1.82 mm. The glass total is −1.40 mm. The phase surface contributes +1.38 mm, and the net is −0.017 mm.

Two things stand out. First, the glass alone is far from achromatic. With the surface's dispersion frozen, F–C is −1.40 mm, or 4.8 parts per thousand of the focal length. As an illustrative benchmark, a single crown lens would show about 15.6 parts per thousand, so the frozen model carries about 30% of a singlet's color.

Second, the surface is small beside the terms it balances. The individual glass elements contribute +28 mm and −29 mm in total. The largest are the high-index negative element behind the diffractive surface at +8.9 mm, the ED element at −6.7 mm, and its cemented partner at +6.4 mm. The surface's +1.38 mm is about 5% of the positive terms. Its importance lies in having the sign, and the partial dispersion, that the glass sum lacks.

![Figure 16. Axial-color contributions by element for the three Nikon models, with the phase surface, ED elements, and SR element distinguished. Bars are the exact element terms of the F–C and g–F focal differences; each model's bars sum to its net residual, and each model has its own vertical scale. Patent-derived simulations from the Surface & Stop catalog models, at infinity focus.](/diagrams/diffractive-optics/16-chromatic-contributions.svg)

**Secondary color.** The glass contributes −0.35 mm to g–F and the surface +0.41 mm. The ratio of the glass's g–F to its F–C is 0.251, and the ratio of the surface's two terms is 0.295. The ratios are close enough that both budgets nearly balance, with a net of +0.057 mm in g–F. Relative to the d-line focus, the model's residual is 0.000 mm at C, −0.017 mm at F, and +0.040 mm at g. The span of the four foci, largest minus smallest, is 0.057 mm, or 1.9 × 10⁻⁴ of the focal length.

**Lateral color.** The placement has a cost here. Because the surface is far ahead of the stop, the chief ray for the corner of the 35mm frame crosses it 20.2 mm from the axis, and the surface's own term in lateral F–C at that corner is −115 µm. The glass's term is +137 µm, and the net is +21 µm. In lateral color the surface and the glass oppose one another, and the residual is what is left of two much larger terms.

**The surface as a lens.** With the phase term removed, the d-line focus moves 4.9 mm and the focal length becomes 302.8 mm. The surface's fourth-order coefficient shows that it is given aspheric work too, though a paraxial analysis cannot apportion spherical aberration among the surfaces.

**What the model cannot say.** The zero order of this surface focuses 4.9 mm behind the sensor and the second order 4.6 mm in front of it. For light that fills the same diaphragm, their footprints on the sensor are about 1.15 and 1.19 mm across at the d line (Section 9.2 explains the convention). How bright those footprints are depends on the efficiency of the production element, which the patent does not give beyond its materials and grating height.

![Figure 17. The diagnostic perturbation. Paraxial focus against wavelength for each of the six fixed-focal-length models, as designed and with the phase surface's dispersion frozen at its d-line value, all on one scale. The lower strip under each panel repeats the as-designed curve alone on a scale ten times finer. Line segments are guides between the four traced wavelengths. The gap between the curves is the change that the surface's dispersion makes; the frozen curve is not a conventional design. Patent-derived simulations from the Surface & Stop catalog models.](/diagrams/diffractive-optics/17-dispersion-frozen.svg)

The surface's exact term and the change produced by freezing its dispersion are close but not the same number. The term assigns part of the difference to the surface with the rays as they are. Freezing the dispersion also moves the rays. In the RF 600 model the term is +7.930 mm, while F–C changes by +7.875 mm between the frozen case and the active one. Removing the surface's power, the third diagnostic, changes the monochromatic lens as well.

### 9.2 NIKON AF-S NIKKOR 500mm f/5.6E PF ED VR: PF at Supertelephoto Scale

The [500mm PF](/lens/nikon-af-s-nikkor-500mm-f56e-pf-ed-vr/) has the firmest model of the three Nikon designs: Example 2 of JP 2018-017857 A, unscaled, with three published focus states and 19 elements in 11 groups, as Nikon specifies.[^37] [^30] The patent gives a focal length of 489.70 mm at f/5.75 and a total length of 279.32 mm, for a telephoto ratio of 0.570.

The patent divides the lens into a positive first group with a focal length of 158.7 mm, a negative focusing group, and a negative third group,[^37] which makes its $m_2$ 3.09; the peak convergence ratio in the traced model is 3.24. Unlike the 300mm PF's patent, this one is about color. Its first claim requires the focal length of the lens to be between 0.030 and 0.050 of the diffractive element's focal length, explaining that a weaker element under-corrects axial color and a stronger one over-corrects it, and it requires a negative element of moderate dispersion ahead of the diffractive element. As a preferred condition, that element's glass should have, in effect, a partial dispersion below the normal line of ordinary glasses, the signature of a short flint. A second independent claim requires at least two of the negative elements behind the stabilizer to have partial dispersions well above that line.[^37]

The phase surface is again the eighth surface, 0.15 of the way along the track with the stop at 0.51. Its focal length is 11.8 m, its power is 4.2% of the lens's, and the model's ratio of focal lengths is 0.0417. The patent's own table of condition values prints 0.038 for this example. Appendix D lists that entry and five others which the prescription does not reproduce, and the prescription's values are used here.[^2] The recomputed ratio still lies inside the range of the first claim.

**The chromatic budget.** The first group's glass contributes −4.67 mm to F–C, the focusing group +2.67 mm, and the third group −1.97 mm. The surface contributes +3.97 mm, and the net is −0.001 mm. With the surface's dispersion frozen, F–C is −3.95 mm, or 8.1 parts per thousand of the focal length, about 52% of the crown-singlet benchmark.

**How the ED elements share the work.** The three elements the catalog identifies as ED are all negative elements in the rear group, an unusual place for low-dispersion glass. Together they contribute +7.02 mm to F–C and +3.82 mm to g–F, a ratio of 0.54. The rest of the glass contributes −10.99 mm and −4.98 mm, a ratio of 0.45. Their sum has a ratio of 0.292, against 0.295 for the surface's own two terms. The two budgets nearly balance, and the unusual glass choices are part of how. The largest single terms are in the front group: the short-flint negative element at +22.4 mm, the high-index negative meniscus behind the diffractive surface at +19.7 mm, and the positive element cemented to the short flint at −15.7 mm. Relative to the d-line focus the residual is −0.025 mm at C, −0.027 mm at F, and −0.014 mm at g. The span of the four foci is 0.027 mm, or 0.5 × 10⁻⁴ of the focal length.

**Lateral color.** The surface's term at the corner of the frame is −173 µm and the glass's is +176 µm, for a net of +3 µm.

**The phase term removed.** Setting the diffractive power to zero moves the d-line focus 15.1 mm and lengthens the focal length to 539 mm. That power is only 4.2% of the lens's, yet removing it lowers the power of the lens by about 9%. In a lens of separated groups the ratio of two powers is not an additive share. Two exercises that are easily confused should be separated here.

> **Prescription perturbation:** alter or suppress the modeled diffractive contribution while leaving the rest of the patent design unchanged.
>
> **Hypothetical conventional redesign:** replace the diffractive correction with refractive elements and reoptimize the entire lens.

Only the first follows from the prescription. It shows the role of the phase surface in this design and is not a conventional competitor: no designer would leave the glass arranged for a surface that is no longer there.

**The predicted geometry of unwanted-order light.** The other orders can be traced like the design order (Section 2.5), and the surface under the zones refracts the same in each. At the d line the zero order adds no diffractive power and focuses 15.1 mm behind the sensor. The second order adds twice the design order's diffractive power and focuses 12.6 mm in front. Table 2 gives the resulting out-of-focus footprint of an axial point source at infinity under two assumptions.

The first keeps the same incoming bundle as the design order, which isolates what the change of power does. With that bundle the two footprints are the same size, 2.39 mm at the d line. The equality is built in, because orders zero and two differ from order one by equal and opposite amounts of power. The second assumption holds the physical diaphragm fixed, which is what a lens does. Because the surface is ahead of the stop, light of another order that fills the same diaphragm arrives as a different incoming bundle. The stop's radius in the model is 11.61 mm, and the incoming semi-heights that fill it are 41.44, 42.58, and 43.79 mm for orders zero, one, and two. With the diaphragm fixed the footprints are 2.32 and 2.45 mm across at the d line. Neither calculation includes clipping by the barrel or by the clear apertures of the elements, the efficiency of the surface, real-ray aberrations, or the response of the sensor.

**Table 2. Predicted unwanted-order footprints for the 500mm PF model (paraxial geometry only; no energy, no clipping). The last four columns hold the physical diaphragm fixed.**

| Order | Line | Focus from image plane (mm) | Footprint, same incoming bundle (mm) | Footprint at f/5.75 (mm) | At f/8 (mm) | At f/11 (mm) | Center factor |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| m = 0 | C | +17.1 | 2.66 | 2.58 | 1.86 | 1.35 | 0.970 |
| m = 0 | d | +15.1 | 2.39 | 2.32 | 1.67 | 1.21 | 0.973 |
| m = 0 | F | +12.2 | 1.97 | 1.92 | 1.38 | 1.01 | 0.978 |
| m = 0 | g | +10.9 | 1.76 | 1.73 | 1.24 | 0.90 | 0.980 |
| m = 2 | C | −13.9 | 2.67 | 2.76 | 1.98 | 1.44 | 1.032 |
| m = 2 | d | −12.6 | 2.39 | 2.45 | 1.76 | 1.28 | 1.028 |
| m = 2 | F | −10.6 | 1.98 | 2.02 | 1.45 | 1.06 | 1.024 |
| m = 2 | g | −9.5 | 1.77 | 1.80 | 1.30 | 0.94 | 1.021 |

The table supports four statements about geometry. The site has tested none of them photographically.

- In this point-source model the red footprint extends farther than the blue or violet one, in a ratio of 1.50 between the C and g lines in the zero order. The visible color depends on the spectrum of the source, the light sent into each order, clipping, and the camera's spectral response. A broad patch, an arc, or no detectable feature could all be consistent with this geometry.
- A footprint shrinks in proportion as the diaphragm closes, to about 1.67 mm at f/8 and 1.21 mm at f/11 for the zero order at the d line.
- The footprints are not centered exactly on the source's image. The zero-order footprint is centered 2.7% closer to the axis and the second-order one 2.8% farther, about 0.6 mm at the corner of the frame. The factor in the table's last column maps image height to the height of the footprint's center and has no meaning on the axis.
- Extrapolated beyond the nominal field, a source just outside the frame could still put part of a footprint inside it. In this paraxial model, with the stop as its only aperture, the zero-order footprint at the C line still touches the frame when the source's nominal image position lies 1.7 mm outside the long edge, or 2.0 mm outside a corner. Those figures do not survive clipping. A meridional fan of real rays clipped at every modeled semi-diameter gives 1.3 and 1.2 mm, with the order of the two reversed, while the axial footprints change by a few percent (Table B4). The catalog estimates those semi-diameters, so neither pair is a limit for the production lens.

Brightness can be given only against an assumption. Suppose that 1% of the light from a point source went into one such footprint and filled it evenly, and that the source's focused image were 10 µm across. The mean irradiance of the footprint would then be about 22 stops below that of the focused image. This compares mean values and not peaks, it supplies no threshold of visibility, and for a real source the angular size matters. It is a demonstration of mechanism, consistent with an effect that is reported around strong sources. It is not a prediction for the production lens.

![Figure 18. Predicted non-design-order geometry for the 500mm PF model: the zero-order and second-order foci of an axial point source at the C, d, F, and g lines, the geometric boundaries of the footprints they imply at the sensor with the diaphragm fixed, their scaling with f-number, and the distance outside the frame within which a source could still place part of a footprint in the picture. Model prediction from a patent-derived simulation; geometry only, without brightness and without clipping.](/diagrams/diffractive-optics/18-unwanted-order-geometry.svg)

**A caution about materials.** Nikon reports developing the materials used in the 500mm PF's element to reduce flare.[^26] The two patent examples give nearly coincident values for the two layers (Section 7.2): the d-line indices agree to within 0.0001 and the Abbe numbers to within 0.3. Those values neither identify a formulation nor measure flare, and the patents are not evidence for or against Nikon's statement.

### 9.3 NIKON NIKKOR Z 800mm f/6.3 VR S: A Modern Hybrid Synthesis

The [catalog model](/lens/nikon-nikkor-z-800mm-f63-vr-s/) is Example 6 of JP 2023-23323 A, and the catalog calls it an inferred production match. Its 22 elements in 14 groups agree with Nikon's specification, and its assignment of ED and SR elements is taken from Nikon's construction diagram, not from the patent.[^38] [^31] [^2] The patent gives a focal length of 780.0 mm at f/6.42 and a total length of 393.45 mm. The telephoto ratio of 0.504 is the subject of the patent's central condition, which requires it to lie between 0.40 and 0.65.[^38]

**An air space ahead of the element.** Two positive crown elements stand at the front. Behind them is an air space of 89 mm, 23% of the length of the lens, and only then the element that carries the PF surface. Two of the patent's conditions bear on the arrangement. One, on the largest air space in the first group, is said to reconcile the correction of spherical aberration with a reduction in weight. The other, on the position of the diffractive surface (Section 7.4), is said to make the element easier to manufacture while color is corrected.[^38] The traced model shows what the space does to the beam. By the time the axial beam reaches the PF surface its half-height has fallen from 60.7 mm to 35.0 mm, so the axial beam is about 70 mm across there, in a lens whose entrance pupil is 121 mm across. In the 500mm PF model the axial beam at the surface is the same 70 mm across, for an 85 mm pupil. That is a statement about the axial beam and not about the diameter of either element, which the patents do not give.

The price is leverage. The surface sits 0.30 of the way along the track, where it has 0.33 of the leverage of a surface at the front vertex, against 0.67 in the 500. Its focal length is 12.4 m, much the same as in the other two Nikon designs, but its power is now 6.3% of the lens's.

**The chromatic budget.** The first group's glass contributes −7.77 mm to F–C, the single-element focusing group +4.38 mm, and the rear group −1.25 mm. The surface contributes +4.68 mm and the net is +0.045 mm. With the surface's dispersion frozen, F–C is −4.60 mm, 5.9 parts per thousand of the focal length.

**PF, ED, and SR together.** Table 3 divides the budget by element class for all three Nikon models. In the Z 800 the three ED elements contribute −5.76 mm to F–C. The SR element, a positive element of high dispersion at the rear of the first group, contributes −39.1 mm, the second-largest term in the lens. The largest is the dense negative element ahead of it in the same group at +68.5 mm. The glass terms total +152 mm and −156 mm, so the net is what remains after cancellation to about 3 parts in ten thousand. The patent treats this element's role as essential. The partial dispersion of the positive element with the lowest Abbe number in the first group is one of its conditions, with secondary axial color over-corrected above the range and under-corrected below it.[^38]

**Table 3. Contributions to F–C / g–F by element class in the three Nikon models (axial focal-position differences in image space, in mm; infinity focus). Class assignments follow the catalog.**

| Design | Phase surface | ED elements | SR element | All other glass and the resin layers | Net F–C | Net g–F |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | +1.38 / +0.41 | −6.75 / −3.63 | — | +5.35 / +3.28 | −0.017 | +0.057 |
| AF-S 500mm f/5.6E PF | +3.97 / +1.17 | +7.02 / +3.82 | — | −10.99 / −4.98 | −0.001 | +0.013 |
| Z 800mm f/6.3 | +4.68 / +1.36 | −5.76 / −2.89 | −39.1 / −24.4 | +40.20 / +25.87 | +0.045 | −0.040 |

Relative to the d-line focus, the Z 800 model's residual is −0.019 mm at C, +0.026 mm at F, and −0.014 mm at g. The span of the four foci is 0.045 mm, or 0.6 × 10⁻⁴ of the focal length. In lateral color the surface's term at the corner of the frame is −219 µm and the glass's is +217 µm, for a net of −2 µm.

**The element.** The axial marginal ray meets the surface 2.4° from the normal, the chief ray for the corner of the frame 3.1°, and the steepest ray of the admitted corner-field fan 4.1°. The axial beam covers 84 zones, the finest 206 µm wide. The patent describes the element as two members of different materials bonded together with the relief at the bonded surface, and says that this corrects axial color over a wide range of wavelengths and suppresses unwanted-order flare over a wide range.[^38]

**What is secure.** The geometry and the powers of Example 6 follow from the prescription as printed, and the first-order color from that geometry with the dispersion assumptions of Appendix B. The identification of Example 6 with the production lens, the labeling of particular elements as ED or SR, and everything about efficiency are interpretation. The lesson survives both: a current PF design is still a hybrid, in which the diffractive surface is one of three special means of color correction working together.


### 9.4 Interlude: What the Three Nikon Designs Share

Set side by side, the three Nikon models answer the question the opening posed. The surface itself hardly changes. Its focal length is 12.3, 11.8, and 12.4 m, the axial beam covers 66, 88, and 84 zones, and the finest of them stays near 200 µm. Its contribution to F–C nonetheless grows from 1.38 to 3.97 to 4.68 mm. To leading order (Appendix A.6), a surface of focal length $f_D$ that the axial beam meets at height $y$ contributes

$$
\delta l'_{F-C}\approx\frac{f^2}{3.453\,f_D}\left(\frac{y}{y_1}\right)^2,
$$

where $f$ is the focal length of the lens, in the units of $f_D$, and $y_1$ the height of the beam at its first surface.

| Design | f (mm) | f_D (m) | (y ÷ y₁)² | Estimate (mm) | Exact term (mm) |
| --- | ---: | ---: | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | 293.9 | 12.3 | 0.681 | +1.38 | +1.38 |
| AF-S 500mm f/5.6E PF | 489.7 | 11.8 | 0.673 | +3.97 | +3.97 |
| Z 800mm f/6.3 | 780.0 | 12.4 | 0.332 | +4.70 | +4.68 |

The 500 and the 800 pass axial beams 70 mm across through surfaces of nearly equal power, yet the surface contributes 3.97 mm in one and 4.68 mm in the other. What differs is the lens behind the surface: the same change of ray direction moves the focus farther when the beam converges more slowly at the image, which is the $f^2$ of the estimate. From the 300 to the 800 the square of the focal length grows by a factor of 7.0 and the relative-height factor falls to 0.49 of its value. With the small change in the surface's own power, that gives the factor of 3.4. The estimate is of leading order. The last column comes from the exact split, which is additive under its stated convention, as the ratio of two powers is not.

Around the surface, the telephoto ratio falls from 0.648 to 0.504 as the peak convergence ratio rises from 2.92 to 3.68. Nothing here shows that one design was derived from another.

### 9.5 CANON EF 70–300mm f/4.5–5.6 DO IS USM: A Diffractive Zoom

A zoom asks more of a diffractive element than a fixed focal length does. The element's power is fixed, but the groups around it move, so the height of the beam on it, the height of the chief ray, and the angles of incidence all change with focal length. Its weight in axial color follows the square of the beam height and the final cone, and its weight in lateral color the product of the two heights, while the color generated by the glass varies in its own way. The correction has to hold at every setting, and the efficiency of the element has to remain useful over a wider range of angles.

The [catalog model](/lens/canon-ef-70-300mm-f45-56-do-is-usm/) is Numerical Example 1 of JP 2004-317867 A, traced at the patent's printed wide, intermediate, and telephoto states.[^43] [^2] Four cautions come before any number. The patent concerns the focusing cam of a rear-focus zoom, with the stated aim of a very compact 70–300mm f/4.5–5.6 lens; it mentions diffraction only where it defines the phase formula, and says nothing about what the element is for.[^43] The catalog titles the model a prototype design: it has 17 elements in 14 air-spaced assemblies where Canon specifies 18 elements in 12 groups,[^23] and the three-layer production element is represented by a single phase surface. The patent's phase formula is problematic as printed, and the catalog reads the tabulated coefficients as a polynomial in optical path, a reading the example's own focal lengths support (Appendix D). And the patent prints no aberration plots against which the color results below could be checked.

The diffractive surface is the fourth surface, a cemented interface inside the positive first group, which moves toward the object as the lens zooms to its long end.[^43] Its focal length is 6.9 m, shorter than that of any of the six fixed-focal-length designs.

**Table 4a. The Canon EF 70–300 DO model at its three printed states: geometry (infinity focus).**

| State | f (mm) | N | Track (mm) | DO power ÷ lens power | Axial beam height on DO (mm) | y ÷ y₁ | Marginal incidence | Zones in axial beam |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Wide | 72.1 | 4.6 | 143.8 | 1.05% | 7.6 | 0.97 | 5.6° | 7 |
| Middle | 139.5 | 5.2 | 184.0 | 2.03% | 13.0 | 0.97 | 9.6° | 21 |
| Tele | 290.1 | 5.8 | 208.9 | 4.22% | 24.3 | 0.97 | 18.1° | 76 |

**Table 4b. The same model: color (lateral color at an image height of 21.63 mm).**

| State | F–C: DO (mm) | F–C: glass (mm) | F–C: net (mm) | Lateral F–C: DO (µm) | Lateral F–C: glass (µm) | Lateral F–C: net (µm) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Wide | +0.21 | −0.46 | −0.25 | −28 | +1 | −27 |
| Middle | +0.77 | −0.84 | −0.06 | −111 | +88 | −23 |
| Tele | +3.33 | −2.76 | +0.57 | −226 | +208 | −18 |

**The surface's axial contribution grows toward the long end.** The ratio of its power to the lens's grows from 1.05 to 4.22% as the lens gets weaker, and the half-height of the axial beam on it grows from 7.6 to 24.3 mm. At all three settings that is 97% of the beam's height at the front of the lens. The elements ahead of the surface move with it, so the surface keeps its relative place in the front beam. What grows is the beam. The square of its height at the surface rises 10.2-fold from the wide end to the long end. The weight that sets a longitudinal shift, that square divided by the square of the final slope, rises 16.2-fold, and the surface's contribution to F–C follows it, from +0.21 to +3.33 mm. At the wide end the surface already offsets nearly half the glass's term of −0.46 mm, for a net of −0.25 mm. At the long end the surface's term exceeds the glass's, for a net of +0.57 mm, so the net changes sign across the range.

**The glass tracks a growing lateral term.** The surface's lateral term grows eightfold, from −28 to −226 µm, and the glass's from +1 to +208 µm. At the three printed settings the net is −27, −23, and −18 µm. Over the 21 settings of the catalog's cam model it runs from −35 µm near 89 mm to −12 µm near 228 mm. The settings between the printed three depend on that cam model and are not independent prescriptions.

**The angles are larger than in the Nikon primes.** The axial marginal ray meets the surface 5.6° from the normal at the wide end and 18.1° at the long end, and the chief ray for the corner of the frame 2.6° and 11.5°. The surface is a strongly curved cemented interface, with a radius of 49.8 mm, inside the front group, not a gently curved surface nearly concentric with the beam. The model shows only that the angles are there, not how the element copes with them. The axial beam uses 7 zones at the wide end and 76 at the long end, of the 96 within the modeled surface.

![Figure 19. The Canon EF 70–300 DO model at its wide, intermediate, and telephoto states, with the motion of each group and the diffractive surface marked. Patent-derived simulation from the Surface & Stop catalog model.](/diagrams/diffractive-optics/19-zoom-states.svg)

**Two contemporary 70–300mm designs.** Canon states that the lens is 28% shorter than comparable conventional lenses, without naming one.[^23] The catalog has a model of the [EF 70–300mm f/4–5.6 IS USM](/lens/canon-ef-70-300mm-f4-56-is-usm/), Numerical Example 1 of JP 2007-003600 A,[^44] which matches the DO lens in maker, zoom range, format, stabilization, and era. Pairing the two is this article's choice, not Canon's, and the match is not complete: their apertures at the wide end differ (f/4.6 and f/4.1), and so do their intermediate focal lengths. Table 5 compares their packaging at infinity focus.

**Table 5. Packaging of the DO example and the conventional example (paraxial, infinity focus). Track lengths are as prescribed, and the conventional example's final gap is the catalog's reconstruction. Back focus is traced.**

| State | f (mm), DO / conventional | Track (mm), prescribed | T | Back focus (mm), traced | DO track shorter by |
| --- | ---: | ---: | ---: | ---: | ---: |
| Wide | 72.1 / 72.4 | 143.8 / 182.8 | 1.99 / 2.53 | 38.6 / 42.5 | 21% |
| Middle | 139.5 / 135.0 | 184.0 / 213.6 | 1.32 / 1.58 | 38.6 / 54.1 | 14% |
| Tele | 290.1 / 290.0 | 208.9 / 237.2 | 0.72 / 0.82 | 38.6 / 66.0 | 12% |

The DO example is shorter at each of the three settings compared, and it is the more strongly compressed design: its peak convergence ratio runs from 2.40 to 2.98 against 1.90 to 2.38. At those settings its traced back focus stays between 38.56 and 38.62 mm, where the conventional example's grows by more than 20 mm. The intermediate states are not at the same focal length, so the middle row is approximate. Canon's 28% compares products, and these differences of 21, 14, and 12% compare two patent examples, so the two sets of figures answer different questions.

The comparison stops at packaging. Appendix D gives the paraxial color of both examples and the reasons neither can be called the better corrected.

![Figure 20. Two contemporary 70–300mm designs: the Canon EF 70–300 DO model and the EF 70–300 IS USM model at their wide, intermediate, and telephoto states, drawn to the same scale. Patent-derived simulations from the Surface & Stop catalog models; the pairing is this article's choice of comparator.](/diagrams/diffractive-optics/20-like-for-like.svg)

### 9.6 Cross-Case Synthesis

Tables 6a and 6b collect the six fixed-focal-length designs: the three Nikon case studies and three Canon designs traced for this purpose only, the [EF 400mm f/4 DO IS USM](/lens/canon-ef-400mm-f4-do-is-usm/), the [RF 600mm F11 IS STM](/lens/canon-rf600mmf11-is-stm/), and the [RF 800mm F11 IS STM](/lens/canon-rf-800mm-f11-is-stm/).[^36] [^10] [^2] All are at infinity focus. Three of the models carry qualifications that bear on the numbers.

- **EF 400 DO.** The infinity prescription follows Numerical Example 1 as two later grants in the patent's family print it.[^45] [^46] The first U.S. publication differs at three radii (Table D5). The model supplies the final distance to the image, which the example's table does not give, and assumes a phase reference of 587.6 nm. It has 15 refracting elements and a rear plate where Canon specifies 17 elements in 13 groups for the product,[^21] so its correspondence with the marketed lens is an inference. Only infinity focus is modeled.
- **RF 600 and RF 800.** In both examples the patent's printed pair of air gaps is inconsistent with the example's own focal length. The catalog adjusts each pair, keeping its sum, until the focal length is reproduced. Agreement with the patent's focal length is therefore a consequence of the adjustment and not a check on it. The adjusted gaps also bring the back focus and the entrance-pupil position close to the patent's values, which the adjustment did not target, though the RF 800's entrance pupil remains 0.4 mm short (Table D6).

**Table 6a. Six diffractive designs compared: geometry (traced catalog models; infinity focus; d line).**

| Design | f (mm) | T | Peak convergence ratio in air | Surface focal length (m) | Surface power ÷ lens power | Position ÷ track | (y ÷ y₁)² | Marginal incidence |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | 293.9 | 0.648 | 2.92 | 12.3 | 2.4% | 0.15 | 0.68 | 2.2° |
| AF-S 500mm f/5.6E PF | 489.7 | 0.570 | 3.24 | 11.8 | 4.2% | 0.15 | 0.67 | 2.3° |
| Z 800mm f/6.3 | 780.0 | 0.504 | 3.68 | 12.4 | 6.3% | 0.30 | 0.33 | 2.4° |
| EF 400mm f/4 DO | 392.0 | 0.654 | 3.73 | 11.8 | 3.3% | 0.04 | 0.94 | 0.6° |
| RF 600mm F11 | 581.6 | 0.493 | 4.36 | 10.6 | 5.5% | 0.04 | 0.86 | 17.3° |
| RF 800mm F11 | 776.4 | 0.470 | 4.10 | 9.3 | 8.4% | 0.16 | 0.47 | 20.6° |

**Table 6b. The same six designs: color, and the zero-order footprint with the diaphragm fixed.**

| Design | F–C, dispersion frozen (mm) | F–C, active (mm) | Phase term in F–C (mm) | Glass (g–F) ÷ (F–C) | Phase (g–F) ÷ (F–C) | Zero-order footprint, d line (mm) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | −1.40 | −0.017 | +1.38 | 0.251 | 0.295 | 1.15 |
| AF-S 500mm f/5.6E PF | −3.95 | −0.001 | +3.97 | 0.292 | 0.295 | 2.32 |
| Z 800mm f/6.3 | −4.60 | +0.045 | +4.68 | 0.303 | 0.291 | 2.44 |
| EF 400mm f/4 DO | −3.49 | +0.047 | +3.54 | 0.282 | 0.296 | 2.86 |
| RF 600mm F11 | −7.54 | +0.332 | +7.93 | 0.295 | 0.296 | 2.35 |
| RF 800mm F11 | −8.70 | +0.101 | +8.87 | 0.310 | 0.293 | 2.60 |

**Shortening and convergence often go together.** In this family, lower telephoto ratios tend to come with higher peak convergence ratios: 0.648 with 2.92 in the 300mm PF at one end, and 0.493 and 0.470 with 4.36 and 4.10 in the two f/11 Canon designs at the other (Figure 22). It is a tendency and not a law. The RF 800 is the shorter of the two RF designs by ratio and has the smaller peak, and the EF 400 DO model combines the longest telephoto ratio of the six with a peak ratio of 3.73.

**One surface, many lenses.** The diffractive focal length lies between 9.3 and 12.4 m in all six, across focal lengths from 300 to 800 mm and both makers. The ratio of the surface's power to the lens's runs from 2.4 to 8.4%, mostly because longer lenses are weaker. The zoom is outside this pattern, with a surface of 6.9 m.

**How much color the frozen models carry.** With the surface's dispersion frozen, F–C runs from −1.40 to −8.70 mm. Against the illustrative benchmark of a crown singlet of the same focal length, that is 30% for the 300mm PF and 83 and 72% for the RF 600 and RF 800. The two RF designs are simple lenses of 10 and 11 elements. Their patent states the aim directly: the diffractive surface lets the number of positive elements in the front unit be kept to a minimum.[^10] The Nikon designs use many more glass elements, and their frozen models carry less color. These are different strategies. The tables do not rank them, and they do not say in what order a designer arrived at the glass and the surface.

**The two chromatic budgets nearly balance.** In all six designs the ratio of the glass's g–F contribution to its F–C contribution lies between 0.251 and 0.310. The ratio of the surface's own two contributions lies between 0.291 and 0.296. That is not exactly the 0.296 of the surface's power, because the two pairs of wavelengths weight the rays slightly differently, but it is far from the 0.5 to 0.65 of an ordinary glass element. This is the multi-group counterpart of Section 3.4's three-color condition. Some of the agreement is to be expected whenever both residuals are small, and the ratios cannot by themselves establish what the designers intended.

**Placement is a choice.** The surface sits anywhere from 0.04 to 0.30 of the way along the track, with leverage from 0.94 down to 0.33 (Figure 21). The marginal ray meets it at 0.6° in the EF 400 DO model and about 2° in the three Nikon models. In the two RF models the angle is 17.3° and 20.6°, because the surface is modeled on a strongly curved cemented interface.

**In every design the surface and the glass oppose one another in lateral color.** Table 7 shows the surface's term between −115 and −279 µm of lateral F–C at the corner of the frame, and the glass's term canceling it to within about 20 µm.

**Table 7. Lateral color and axial residual in the six designs (traced catalog models; lateral values at an image height of 21.63 mm; the span is the largest minus the smallest of the four foci at C, d, F, and g).**

| Design | Lateral F–C: phase surface (µm) | Lateral F–C: glass (µm) | Lateral F–C: net (µm) | Lateral g–F: net (µm) | Axial focus vs d: C / F / g (mm) | Span ÷ f (10⁻⁴) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | −115 | +137 | +21 | −16 | 0.000 / −0.017 / +0.040 | 1.9 |
| AF-S 500mm f/5.6E PF | −173 | +176 | +3 | −2 | −0.025 / −0.027 / −0.014 | 0.5 |
| Z 800mm f/6.3 | −219 | +217 | −2 | +1 | −0.019 / +0.026 / −0.014 | 0.6 |
| EF 400mm f/4 DO | −248 | +261 | +14 | −15 | −0.098 / −0.051 / +0.009 | 2.8 |
| RF 600mm F11 | −198 | +202 | +4 | −9 | −0.277 / +0.055 / +0.163 | 7.6 |
| RF 800mm F11 | −279 | +294 | +15 | −5 | −0.193 / −0.092 / −0.209 | 2.7 |

**Unwanted-order geometry is similar everywhere.** With the diaphragm fixed at full aperture, the zero-order footprint of an axial point source is between 1.15 and 2.86 mm across in all six.

![Figure 21. Phase-surface location and ray heights for the seven diffractive designs: position along the track, with the marginal-ray and chief-ray heights at the surface that set its leverage on axial and lateral color. Chief-ray values are magnitudes for the standard image height of 21.63 mm, and neither height is the radius of an element. The zoom appears at its three states. Patent-derived simulations from the Surface & Stop catalog models.](/diagrams/diffractive-optics/21-phase-surface-leverage.svg)

![Figure 22. Telephoto ratio against peak convergence ratio in air for the six fixed-focal-length designs, with the three states of the Canon zoom and of its conventional comparator. Lines join successive zoom states and are not a fitted trend. Patent-derived simulations from the Surface & Stop catalog models; infinity focus.](/diagrams/diffractive-optics/22-telephoto-ratio-convergence.svg)

> **Sidebar: One patent, two lenses.** JP 2020-173349 A has five numerical examples and names no product. The catalog matches its Example 1 to the RF 600mm F11 and its Example 2 to the RF 800mm F11,[^10] [^2] two lenses that Canon sells with a fixed f/11 aperture.[^39] [^40] The two are a family, not a pair of unrelated designs. Both work at f/11.31, both have a back focus of about 138 mm, both have a rear unit with a focal length of −86.51 mm, and both place a positive diffractive surface on a cemented interface in the front unit. What changes is the front. The 600 has 10 elements, with the surface 0.04 of the way along the track, a diffractive focal length of 10.6 m, and 5.5% of the lens's power. The 800 has 11 elements, with the surface at 0.16, a focal length of 9.3 m, and 8.4%. In both, the frozen model carries most of the benchmark singlet's color, and the phase terms assigned by the exact split are +7.93 and +8.87 mm of F–C. Both models use the catalog's adjusted air gaps (Table D6). A patent can record a design family as well as a single lens, and more than one product can come out of it.

## 10. What the Photographer Encounters

**The benefits are size and weight.** Nikon gives about 755 g and 147.5 mm for the 300mm PF,[^42] about 1,460 g and 237 mm for the 500mm PF,[^26] and about 2,385 g and 385 mm for the Z 800.[^31] Canon gives 720 g and 99.9 mm for the EF 70–300 DO.[^23] A shorter, lighter lens may be easier to hold and support, though handling also depends on balance, which these figures do not give. The prescriptions show where the saving comes from, a shorter track and weaker, smaller glass. The production figures also reflect barrels, motors, and stabilizers, and are not the diffractive element's contribution alone.

**The costs appear around intense light.** The conditions that expose a diffractive element are those that put a very bright source in or near the picture: the sun in the frame or just outside it, stadium lights, streetlights at night, and specular highlights against a dark background. In the model of Section 9.2, light in the unwanted orders reaches the sensor as an out-of-focus footprint a millimeter or two across, centered close to the source's own image and larger at wide apertures. Because the footprint is centered near the source and not confined to it, a source just outside the frame could put part of it inside. How far outside is not known for any production lens, because the model's margin depends on apertures it does not have. This is geometry from a patent-derived model, and it is consistent with Nikon's description of when the flare occurs: with a strong source in the frame, or with light entering from outside it.[^1] The 300mm PF's patent describes a second route, scattering at the step walls of light from far outside the field, and addresses it by moving the element back.[^3] The models cannot apportion a given artifact between the two.

Nikon's own description confines the flare to strong sources.[^1] The mean-irradiance example of Section 9.2 is consistent with that description, but it sets no threshold. Across an extended scene the footprints of neighboring points overlap, and what the unwanted orders then do to contrast depends on the scene and on the efficiency of the element.[^7] This article has no observation to offer.

**Examining a lens in hand.** This series publishes no sample images, and the site has not tested the geometry above.

- Never use the sun as the source. Photograph a distant, compact light against a dark background from a tripod, and bracket exposures at each aperture.
- Hold focus and framing fixed within each series. Keep one frame with the source unsaturated, as a reference, and a longer one for faint structure.
- Measure in linear data with the same black-level correction throughout, normalized for exposure. Choose one edge criterion above the noise and report it.
- With an adjustable diaphragm, compare the diameters at successive apertures. A defocused geometric boundary should scale approximately as $1/N$ while the other apertures of the lens stay clear. The RF 600mm and RF 800mm F11 have fixed apertures and cannot be tested this way.[^39] [^40]
- Repeat with the source near an edge of the frame, and then just outside it, with a second light inside the frame to fix the position of the first.
- As controls, make the same exposures with a conventional lens of similar focal length, and process the same files with the manufacturer's flare reduction off and on, where offered.

Several causes can produce a blur that shrinks with the aperture, so the trend alone cannot identify a diffraction order. Nor does a footprint that fails to contract clear the diffractive element, because scatter at the step walls need not shrink as a defocused order does.

> **Inset: Can software remove PF flare?** In part. Nikon documents ring-shaped colored flare as a possible artifact of PF lenses when a strong source is in the frame or just outside it,[^1] [^42] and its NX Studio software has a PF Flare Control setting. Nikon's manual says that the setting reduces ring-shaped or circular flare from bright sources in pictures taken with compatible lenses, that the result depends on the type and shape of the source, and that the control is hidden when HDR adjustment is enabled.[^41] The same page lists Diffraction Compensation as a separate setting, which concerns the softening of small apertures. Nikon documents a reduction and makes no claim of removal. A channel clipped in the exposure is a separate limit on what processing can restore. No software is needed to form the image: the diffractive element is an optical component and would work the same way on film.

## 11. Misconceptions and Evidentiary Limits

| Misconception | What the article shows | Where |
| --- | --- | --- |
| A PF or DO element cancels aperture diffraction | The diffraction limit is set by the pupil; the element uses diffraction for a different purpose | Section 1 |
| "Phase Fresnel" means a refractive Fresnel lens | A Fresnel lens refracts at each ring; in a diffractive element the ring spacing sets the power | Section 1; Figure 1 |
| A diffractive element makes a lens apochromatic | With N-BK7 and F2, a plain hybrid achromat has about twice the g–F secondary spectrum of the glass doublet; the gain comes from combining the surface with suitable glass | Section 3.4 |
| Lightweight construction implies lower optical quality | Weight and correction are separate questions. The modeled paraxial residual color is small, and the models say nothing else about image quality | Sections 5 and 9 |
| A colored flare ring shows that the design order is poorly corrected | Light in other orders is a separate matter from the correction of the design order | Sections 2.5 and 6.2 |
| Every concentric highlight artifact comes from a diffractive element | Aspheres, apertures, sensor reflections, and step walls can all produce rings, and assigning a cause takes a test | Sections 6.6 and 10 |
| Diffractive optics are digital, or need software to form an image | The element is an optical component; software only reduces one artifact | Inset in Section 10 |
| A PF or DO lens is mainly a diffractive lens | The surface's power is 2.4 to 8.4% of the lens's in the six fixed-focal-length designs, and as little as 1.05% in the zoom | Sections 5, 7.5, and 9.6 |
| Removing the phase term gives a plausible conventional lens | It gives the same glass and the same refracting surfaces, without the phase term they were designed around | Section 9.2 |
| A patent embodiment is the exact factory prescription | Each model carries a stated correspondence, and several are qualified | Inset in Section 1; Appendix D |
| A diffractive surface adds Petzval curvature like any powered element | In this model the phase adds nothing to the Petzval sum; the curved surface that carries it contributes as any refracting surface does | Section 5.4 |
| A lens with no patent-grounded model can be reconstructed for balance | Lenses without a catalog model are given no prescription-level analysis | Appendix C |

Two limits apply to every row. The numbers in this article describe patent examples as the catalog has transcribed them, not measured production lenses. And nothing in the models gives the brightness of flare, which depends on production elements that no patent cited here describes in enough detail.

## 12. Conclusion: Controlled Diffraction, Not Escaped Diffraction

The article began with a paradox: photographers know diffraction as a loss, and some lenses include it on purpose. The resolution is that the two are different uses of the same physics. Diffraction at the aperture is the price of having a finite lens. Diffraction at a zone structure is a way of bending light whose strength depends on wavelength in exactly the opposite sense to glass, and in a fixed, known proportion.

That one property explains the rest. Because the surface's dispersion is nearly twenty times stronger than a crown glass's and reversed, a surface with a focal length of ten meters can remove several millimeters of longitudinal color from a telephoto lens. Because a shortened telephoto magnifies the color of its front group, that is where the surface is most valuable. Because the surface's partial dispersion is as unlike glass as its Abbe number, the color of the glass can be balanced against it so that one surface balances both the primary and the secondary error. The patent examples show all three at work in lenses from 300 to 800 mm, and the six fixed-focal-length examples each carry a weak surface, between 9.3 and 12.4 m in focal length.

The costs are as specific as the benefits. Light that misses the design order goes to predictable places. Step walls scatter. The surface adds a lateral-color term that the glass opposes. Each has been met by engineering that the same documents record: two materials chosen so that the blaze holds across the spectrum, bonded layers, a placement that in several of the designs keeps the angles small, and conventional special glasses used alongside the surface and not replaced by it.

The designers of these lenses did not defeat diffraction. They made it predictable enough to give it a job. A PF or DO lens is a demonstration of *controlled diffraction, not escaped diffraction*.


## Appendix A. Mathematical Treatment

### A.1 Path, Phase, and the Catalog Convention

The catalog describes a diffractive surface by a rotationally symmetric path function in millimeters,

$$
W(h)=\sum_p C_p h^p=C_2h^2+C_4h^4+\cdots,
$$

together with a design order $m_0$, which is 1 in every model used here, and a reference wavelength $\lambda_0$.[^2] Here $h$ is the distance from the optical axis, measured perpendicular to it. Traced in order $m$ at wavelength $\lambda$, the surface adds an optical path of $m(\lambda/\lambda_0)\,W(h)$ to a ray crossing at height $h$. Its effect on a ray is a change in the component of the ray vector that lies in the surface, the "phase kick." With $\hat{s}$ and $\hat{s}'$ the unit vectors along the ray before and after the surface, $\hat{n}$ the unit normal there, and $\hat{e}_h$ the unit vector pointing radially away from the axis,

$$
P_T\,(n'\hat{s}'-n\hat{s})=m\,\frac{\lambda}{\lambda_0}\,\nabla_S W,\qquad P_T=I-\hat{n}\hat{n}^{T},\qquad \nabla_S W=W'(h)\,P_T\,\hat{e}_h .
$$

The projection $P_T$ onto the tangent plane is needed because the surface that carries the zones is curved. In a meridional section the equation reads $n'\sin\theta'-n\sin\theta=m(\lambda/\lambda_0)\,dW/ds$, with the angles measured from the normal and $s$ the arc length along the surface. The sign follows the catalog's convention, in which a negative $C_2$ bends rays toward the axis. In the zero order the right-hand side vanishes: the ray receives no diffractive deflection and is refracted as at any ordinary surface. The quantity $\lambda_0/|W'(h)|$ is the local period of the wrapped profile projected onto a plane perpendicular to the axis. On a curved surface it differs from the pitch measured along the surface, and the periods quoted in this article are the projected ones, except in the wall estimate of Section 6.2.

### A.2 Paraxial Power and Dispersion

Keeping the quadratic term only,

$$
\phi_m(\lambda)=-2C_2\,m\,\frac{\lambda}{\lambda_0},\qquad f(\lambda)=\frac{1}{\phi_1(\lambda)}=f_0\,\frac{\lambda_0}{\lambda}.
$$

Here $f_0=-1/(2C_2)$ is the focal length in the first order at the reference wavelength, stated as an equivalent focal length in air, and $\phi_D$ in the main text is $\phi_1(\lambda_0)$. Because the power is proportional to the wavelength, the equivalent Abbe number and partial dispersion follow from the wavelengths of the spectral lines alone. With the C, d, F, and g lines at 656.2725, 587.5618, 486.1327, and 435.8343 nm,

$$
\nu_{\mathrm{diff}}=\frac{\phi_d}{\phi_F-\phi_C}=\frac{\lambda_d}{\lambda_F-\lambda_C}=-3.453,\qquad P_{g,F}^{\mathrm{diff}}=\frac{\phi_g-\phi_F}{\phi_F-\phi_C}=\frac{\lambda_g-\lambda_F}{\lambda_F-\lambda_C}=0.296 .
$$

### A.3 Zones

A zone boundary falls wherever $|W|$ reaches a whole number of design wavelengths. The boundaries belong to the surface and do not depend on which order is being traced. With $f_0$ the focal length in the first order, the quadratic term gives

$$
r_j\approx\sqrt{2j\lambda_0f_0},\qquad \Lambda(r)\approx\frac{\lambda_0f_0}{r}.
$$

The zone counts and periods quoted in the article use the full polynomial, with the number of zones inside radius $r$ taken as $|W(r)|/\lambda_0$ and the local projected period as $\lambda_0/|W'(r)|$. The counts are phase cycles rounded to the nearest whole number: the 88 zones of the 500mm PF's axial beam are 87.53 cycles.

### A.4 The Sweatt Model

A diffractive surface of power $\phi_D$ can be represented as a thin lens of refractive index $n_s$ whose two curvatures differ by $\phi_D/(n_s-1)$, with $n_s-1$ proportional to the wavelength. As $n_s\to\infty$ the curvatures vanish and the representation becomes exact.[^16] The Petzval contribution of a thin lens is $\phi/n$, which for the Sweatt lens is $\phi_D/n_s\to0$.

### A.5 Thin Hybrid Achromats

For thin components in contact with total power $\phi$, uniting the F and C foci requires

$$
\sum_i\phi_i=\phi,\qquad\sum_i\frac{\phi_i}{\nu_i}=0 .
$$

For two components, $\phi_1=\phi\,\nu_1/(\nu_1-\nu_2)$ and $\phi_2=-\phi\,\nu_2/(\nu_1-\nu_2)$. If the second is a diffractive surface, $\nu_2$ is negative and both powers are positive. The residual between the g and F lines is

$$
\frac{\phi_g-\phi_F}{\phi}=\frac{P_1-P_2}{\nu_1-\nu_2},
$$

where $P$ is the partial dispersion $P_{g,F}$. Uniting g as well requires a third component and the further condition $\sum_i\phi_iP_i/\nu_i=0$. The worked values in Section 3 use N-BK7 ($\nu_d$ = 64.17, $P_{g,F}$ = 0.5349) and F2 ($\nu_d$ = 36.37, $P_{g,F}$ = 0.5829) as the catalog records them.[^2] They give powers of 2.31 and −1.31 for the glass doublet, 0.949 and 0.051 for N-BK7 with a diffractive surface, and 1.862, −0.879, and 0.017 for the three-component solution, with residual coefficients of −0.0017 and +0.0035 for the two doublets. Both coefficients are for these glasses and for the g and F lines.

### A.6 An Exact Element-by-Element Split of Paraxial Color

The chromatic budgets in Section 9 do not use the first-order surface-contribution formulas, which assume small differences between wavelengths. They use an identity that is exact for paraxial rays.

Write a paraxial ray at surface $i$ as its height $y_i$ and its reduced angle $\omega_i=n_iu_i$. Refraction and transfer are

$$
\omega_i'=\omega_i-y_iK_i,\qquad y_{i+1}=y_i+\tau_i\,\omega_i',
$$

with $K_i=c_i(n_i'-n_i)+\phi_{D,i}$ the total power of the surface, refractive plus diffractive, and $\tau_i=d_i/n_i'$ the reduced thickness that follows it. Trace the marginal ray from an axial object point at two wavelengths, $a$ and $b$, and form the cross quantity $H_i=\omega_i^ay_i^b-\omega_i^by_i^a$. It is zero in object space. Substituting the two equations shows that each refraction changes it by $-y_i^ay_i^b\,\delta K_i$ and each transfer by $-{\omega_i'}^{a}{\omega_i'}^{b}\,\delta\tau_i$, where $\delta K_i=K_i^a-K_i^b$ and $\delta\tau_i=\tau_i^a-\tau_i^b$. In image space, in air, the back focal distance is $l'=-y_k/\omega_k'$, so

$$
{l'}^{a}-{l'}^{b}=-\frac{1}{{\omega_k'}^{a}\,{\omega_k'}^{b}}\sum_i\left[y_i^ay_i^b\,\delta K_i+{\omega_i'}^{a}{\omega_i'}^{b}\,\delta\tau_i\right].
$$

Each term belongs to one surface or one thickness. To give each medium its own share, the refraction term at a surface between two media is divided. With curvature $c$, the change $c(\delta n_{\mathrm{out}}-\delta n_{\mathrm{in}})$ is split into $+c\,\delta n_{\mathrm{out}}$ for the medium the ray enters and $-c\,\delta n_{\mathrm{in}}$ for the medium it leaves, with the same ray weight. A thickness term goes to the medium traversed, and a phase surface's term is the part of $\delta K$ that comes from $\phi_D$. This convention is the article's own. It is one consistent way of assigning the difference and not the only one.

The same construction with the chief ray at wavelength $a$ and the marginal ray at wavelength $b$ gives the lateral color, as the difference between the heights at which the two chief rays cross the paraxial image plane of wavelength $b$:

$$
\bar{y}^a-\bar{y}^b=\frac{1}{{\omega_k'}^{b}}\sum_i\left[\bar{y}_i^ay_i^b\,\delta K_i+{\bar{\omega}_i'}^{a}{\omega_i'}^{b}\,\delta\tau_i\right].
$$

Both chief rays enter the lens along the same line, so the object-space value of the cross quantity is the same for the two wavelengths and drops out. The lateral color tabulated in this article is the separation of the F and C chief rays at the d-line image plane. It is the difference of two such identities with $b$ at the d line, $(\bar{y}^F-\bar{y}^d)-(\bar{y}^C-\bar{y}^d)$, each split term by term. For the phase surface of the 300mm PF the two terms are −68.6 and +46.5 µm, and their difference is the −115 µm of Table 7.

In the traced models the sums reproduce the directly traced differences to about 10⁻¹² mm. That agreement checks the bookkeeping and nothing more.

To first order the longitudinal term of a thin component of power $\phi$ and Abbe number $\nu$ reduces to $-y^2\phi/(\nu {u_k'}^{2})$, and the lateral term to $+y\bar{y}\phi/(\nu u_k')$, in which the final slope $u_k'$ is negative for a converging beam. These are the leverage factors of Section 7.4. For a diffractive surface carrying a fraction $s$ of the system power at relative beam height $y/y_1$, the longitudinal term is

$$
\delta l'_{F-C}\approx\frac{f\,s\,(y/y_1)^2}{3.453},
$$

which gives 1.38, 3.97, and 4.70 mm for the three Nikon models against the exact 1.38, 3.97, and 4.68 mm.

### A.7 Telephoto Magnification

If everything behind a front section of focal length $f_1$ images that section's focus with magnification $m_2$, then $f=m_2f_1$, and a small longitudinal displacement $\delta$ of the intermediate focus appears as $m_2^2\,\delta$ in the final image when both images are in air. For a unit ray parallel to the axis, the convergence ratio in the air space after surface $j$ is $u_j'/u_k'=f/f_{1..j}$, where $f_{1..j}$ is the focal length of surfaces 1 through $j$. Inside glass the corresponding quantity is the ratio of reduced angles, $n_j'u_j'/u_k'$. The peak convergence ratio is the largest magnitude over the air spaces inside the lens, $\max_{j<k:\,n_j'=1}|u_j'/u_k'|$, which is how the program computes it. The primary color of a thin front section, F minus C, is $-f_1/\nu_{\mathrm{eff}}$ at its own focus and therefore $-m_2^2f_1/\nu_{\mathrm{eff}}=-m_2f/\nu_{\mathrm{eff}}$ at the image, which is the proportionality to $m_2$ used in Section 5.2.

### A.8 Scalar Efficiency

For a blazed profile whose step delays the wave by $\alpha$ wavelengths, the amplitude in order $m$ is the Fourier coefficient of a linear phase ramp across one zone, $a_m=\int_0^1 e^{2\pi i(\alpha-m)t}\,dt$. Its squared magnitude is the fraction of the transmitted light in that order, for an element that absorbs nothing:[^18]

$$
\eta_m=\mathrm{sinc}^2(m-\alpha),\qquad\alpha_{\mathrm{single}}=\frac{h\,[n(\lambda)-1]}{\lambda},\qquad\alpha_{\mathrm{pair}}=\frac{h\,[n_1(\lambda)-n_2(\lambda)]}{\lambda}.
$$

The step that makes $\alpha=m$ at the design wavelength is $h=m\lambda_0/\Delta n(\lambda_0)$. A relative error $\varepsilon$ in step height leaves $\mathrm{sinc}^2(\varepsilon)$ in the first order at the design wavelength. A staircase of $N$ equal levels in place of the continuous blaze leaves $\mathrm{sinc}^2(1/N)$: 40.5% for two levels, 81 for four, 95 for eight, and 98.7 for sixteen. At oblique incidence the step is commonly taken as $h\,(n_1\cos\theta_1-n_2\cos\theta_2)$ in place of $h\,(n_1-n_2)$; the article's efficiencies are all for normal incidence.

For Table 1 the indices of each material at the C and F lines were reconstructed from the patent's $n_d$ and $\nu_d$ by the catalog's dispersion model, and for the 500mm PF the g line was reconstructed from the printed partial dispersions, 0.6329 and 0.5625, as well. The two indices and Abbe numbers alone would not fix the violet end. An index and an Abbe number fix the span between the C and F indices but not where the d line sits within it, which the dispersion model supplies.

### A.9 Limits of the Scalar Model

The scalar model treats each zone as a thin phase step and ignores the walls. It is adequate for the division of light among the low orders when the period is many wavelengths and the incidence is near normal. It says nothing about light scattered or shadowed at the walls, about polarization, or about the departure of a manufactured profile from the ideal blaze, and it cannot give the appearance of flare.

## Appendix B. Modeling Diffractive Surfaces in Surface & Stop

**Data.** A diffractive surface is a refracting surface that also carries a phase description of the radial-polynomial kind: a reference wavelength, a non-zero integer diffraction order, and a list of coefficients by radial power.[^2] Bonded elements are entered with their thin resin layers as separate media where the patent tabulates them, which is why the three Nikon models have two more media than Nikon's element counts.

**Tracing.** The engine applies the phase kick of Appendix A.1 at the surface in addition to refraction, with the projection onto the curved surface that the section describes, and its paraxial power is $-2C_2m\lambda/\lambda_0$. For every model and state used here, an independent paraxial trace written for this article reproduces the engine's focal length and back focus to all printed digits.

**Dispersion.** The patents give $n_d$ and $\nu_d$ for each glass, and some give a partial dispersion. Where the catalog matches an element to a catalog glass, the engine anchors that glass's dispersion curve at the patent's $n_d$. The six resin layers of the three Nikon models have no catalog match, and the engine estimates their dispersion from the Abbe number, with the partial dispersion where the lens file supplies one. For this article every curve was also scaled so that $n_F-n_C$ equals the patent's $(n_d-1)/\nu_d$ exactly. Every departure from $n_d$ is multiplied by one factor, and the factors lie between 0.9974 and 1.0036. Table B1 shows that the two treatments differ by between 0.009 and 0.053 mm in net F–C. That is a sensitivity comparison. It implies no error bars, but it is the reason the article does not rely on net residuals of that size.

**Table B1. Net F–C under the two dispersion treatments (traced catalog models, infinity focus).**

| Design | Net F–C, engine dispersion (mm) | Net F–C, normalized dispersion (mm) | Range of scale factors |
| --- | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | −0.031 | −0.017 | 0.9990 to 1.0036 |
| AF-S 500mm f/5.6E PF | −0.012 | −0.001 | 0.9998 to 1.0007 |
| Z 800mm f/6.3 | +0.036 | +0.045 | 0.9974 to 1.0002 |
| EF 400mm f/4 DO | +0.072 | +0.047 | 0.9984 to 1.0007 |
| RF 600mm F11 | +0.357 | +0.332 | 0.9995 to 1.0005 |
| RF 800mm F11 | +0.154 | +0.101 | 0.9995 to 1.0005 |

**The violet channel.** At the g line the article follows the engine's rule. Where a lens file carries a partial dispersion for an element, taken from its patent, the g-line index is rebuilt from it as $n_g=n_F+P_{g,F}\,(n_F-n_C)$. Elsewhere the curve of the assigned catalog glass stands. The 300mm PF's file carries such data for 16 media and the 500mm PF's for 21, including its two resin layers. The Z 800's carries it for the SR element alone, and the Canon files carry none. Table B2 shows what the choice is worth, by repeating the net g–F with the catalog curve used at g for every matched glass.

**Table B2. Net g–F under the two treatments of the violet channel (normalized dispersion; infinity focus).**

| Design | Media with a partial dispersion in the lens file | Net g–F, patent partials where printed (mm) | Net g–F, catalog curve at g for matched glasses (mm) |
| --- | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | 16 | +0.0567 | +0.0573 |
| AF-S 500mm f/5.6E PF | 21 | +0.0132 | +0.0170 |
| Z 800mm f/6.3 | 1 | −0.0405 | −0.0413 |

**Field and lateral color.** Lateral color is evaluated for one incoming ray, chosen at the d line to pass through the center of the stop and to reach an image height of 21.63 mm, the corner of the 35mm frame, and not at the half-field angle stored with each model. The same incoming ray is traced at every wavelength, so only its d-line trace is a chief ray in the strict sense. The quantity reported is the signed difference of its F and C heights at the d-line paraxial image plane (Appendix A.6).

**Angles of incidence.** The marginal and chief angles in Table D2a come from two rays aimed paraxially and then traced to the phase surface with exact intersections on the spherical surfaces. The third angle is the largest found in a meridional fan of real rays for the corner field, traced through the whole lens with the phase equation of Appendix A.1 and kept only where a ray passes every semi-diameter in the model. The zone counts use paraxial beam heights. The catalog estimates the semi-diameters, the fan samples one meridian, and no aspheric terms are included, so the third angle is a sensitivity check and not a bound for the production lens.

**The Petzval sum.** The engine takes the Petzval sum over the refracting surfaces alone and adds nothing for phase data, in keeping with Section 5.4. Table B3 gives that sum for each model, which the article's own trace reproduces, and for comparison what a thin N-BK7 lens of the same power would add.

**Table B3. Petzval sums (traced catalog models, d line).**

| Design | Petzval sum (10⁻⁴ mm⁻¹) | Sum × f | Thin N-BK7 lens of the same power (10⁻⁴ mm⁻¹) |
| --- | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | +1.83 | +0.054 | +0.54 |
| AF-S 500mm f/5.6E PF | −2.08 | −0.102 | +0.56 |
| Z 800mm f/6.3 | +2.43 | +0.190 | +0.53 |
| EF 400mm f/4 DO | −0.10 | −0.004 | +0.56 |
| RF 600mm F11 | −8.31 | −0.483 | +0.62 |
| RF 800mm F11 | −5.20 | −0.403 | +0.71 |

**Other orders.** The data specification requires a non-zero order, so the zero-order footprints were computed by the article's own trace, with the diffractive power set to zero and the surface's refraction kept. The second-order footprints were computed the same way with twice the design order's diffractive power. Each is evaluated at the d-line paraxial image plane under two pupil conventions: the same incoming bundle as the design order, and the bundle that fills the same physical diaphragm, with the chief ray re-aimed through the center of the stop. Outside Table 2 the article quotes the second. These are paraxial results for an axial object point and, for the centers, a chief ray, and no aperture other than the stop is considered. The omission matters off axis: at the corner of the frame the chief-ray and marginal-ray heights at the 500mm PF's phase surface add to 52.4 mm, against a modeled semi-diameter of 41 mm. Table B4 shows what the omissions are worth in that model, by repeating the calculation with the modeled semi-diameters applied at every surface and with real rays in one meridian. The axial footprints are stable to a few percent. The margins outside the frame are not, and even their order changes.

**Table B4. Unwanted-order geometry of the 500mm PF model under four sets of assumptions (fixed diaphragm; d-line image plane). The footprints are for orders 0 and 2. The margins are for order 0 at the C line and are nominal field coordinates beyond the long edge and beyond the corner of a 36 × 24 mm frame.**

| Assumptions | Footprint at d, order 0 (mm) | Footprint at d, order 2 (mm) | Margin at the long edge (mm) | Margin at the corner (mm) |
| --- | ---: | ---: | ---: | ---: |
| Paraxial, stop only (Table 2) | 2.32 | 2.45 | 1.70 | 2.00 |
| Paraxial, every modeled semi-diameter | 2.23 | 2.25 | 1.29 | 1.32 |
| Real rays in one meridian, stop only | 2.30 | 2.43 | 1.61 | 1.73 |
| Real rays in one meridian, every modeled semi-diameter | 2.30 | 2.37 | 1.32 | 1.23 |

**What the model omits.** The specification states its own scope: the design order is modeled geometrically, and blaze efficiency, phase wrapping, the division of energy among orders, coatings, scatter, and flare are not.[^2] This is why unwanted-order light never appears in the ray fans or spot diagrams on a lens page: every traced ray is assigned to the design order. It is also why the *removed* diagnostic is not a conventional lens. Removing the phase term leaves every refracting surface, the one under the zones included, exactly as it was drawn up to work with it.

## Appendix C. Production PF and DO Chronology

Lenses without a catalog model appear here for chronology and for the manufacturers' statements about them. They receive no prescription-level treatment.

| Maker | Product | Date | Documented diffractive construction | Role in this series | Sources |
| --- | --- | --- | --- | --- | --- |
| Canon | EF 400mm f/4 DO IS USM | Dec. 2001 | First-generation dual-layer DO with an air layer; 17 elements in 13 groups | Synthesis data | [^20] [^21] |
| Canon | EF 70–300mm f/4.5–5.6 DO IS USM | Jun. 2004 | Three-layer DO for zoom optics; 18 elements in 12 groups | Case study | [^23] |
| Nikon | TC-E3PF 3× converter for Coolpix cameras | Announced Sep. 2004; released Dec. 2004 | Glass-molded relief bonded to a resin lens, with no air gap | Documentation only | [^24] [^25] |
| Canon | EF 400mm f/4 DO IS II USM | Announced Sep. 2014; marketed Nov. 2014 | Gapless dual-layer DO placed deeper in the lens; the occurrence of ring flare stated as about one-fourth of the earlier model's | Documentation only | [^20] [^12] |
| Nikon | AF-S NIKKOR 300mm f/4E PF ED VR | Jan. 2015 | First NIKKOR with a PF element; 1 PF and 1 ED element in 16 elements and 10 groups | Case study | [^1] [^42] |
| Nikon | AF-S NIKKOR 500mm f/5.6E PF ED VR | Aug. 2018 | 1 PF and 3 ED elements in 19 elements and 11 groups; new PF materials to reduce PF flare | Case study | [^26] [^30] |
| Canon | RF 600mm F11 IS STM | Announced Jul. 9, 2020 | Gapless double-layer DO; 10 elements in 7 groups; fixed f/11 aperture | Synthesis data | [^27] [^39] |
| Canon | RF 800mm F11 IS STM | Announced Jul. 9, 2020 | Gapless double-layer DO; 11 elements in 8 groups; fixed f/11 aperture | Synthesis data | [^27] [^40] |
| Nikon | NIKKOR Z 800mm f/6.3 VR S | Announced Apr. 6, 2022 | First NIKKOR Z lens with a PF element; 3 ED, 1 SR, and 1 PF in 22 elements and 14 groups | Case study | [^28] [^31] |
| Nikon | NIKKOR Z 600mm f/6.3 VR S | Announced Oct. 11, 2023 | 2 ED, 1 SR, and 1 PF in 21 elements and 14 groups | Documentation only | [^29] [^47] |

## Appendix D. Patent and Product Correspondence

**Table D1. Models and their sources.** The wording in the fourth column is the catalog's own.[^2]

| Production lens | Patent publication | Example | Catalog's wording for the correspondence | Focal length, model / patent (mm) |
| --- | --- | --- | --- | --- |
| Nikon AF-S NIKKOR 300mm f/4E PF ED VR | JP 2015-102852 A [^3] | Example 1 | Strong production match; unscaled patent design | 293.92 / 294 |
| Nikon AF-S NIKKOR 500mm f/5.6E PF ED VR | JP 2018-017857 A [^37] | Example 2 | Unscaled Phase Fresnel prescription | 489.71 / 489.70 |
| Nikon NIKKOR Z 800mm f/6.3 VR S | JP 2023-23323 A [^38] | Example 6 | Inferred production match | 780.01 / 780.00 |
| Canon EF 70–300mm f/4.5–5.6 DO IS USM | JP 2004-317867 A [^43] | Numerical Example 1 | Prototype design; patent-cam focus model | 72.10–290.07 / 72.16–290.26 |
| Canon EF 400mm f/4 DO IS USM | US 2002/0015231 A1 [^36]; three radii as in US 6,791,754 B2 [^45] and US 6,825,979 B2 [^46] | Example 1 | Qualified nonliteral model; radius provenance unresolved | 392.03 / 392.00 |
| Canon RF 600mm F11 IS STM | JP 2020-173349 A [^10] | Numerical Example 1 | Production match; focus status: constrained reconstruction | 581.64 / 581.65 |
| Canon RF 800mm F11 IS STM | JP 2020-173349 A [^10] | Numerical Example 2 | Constrained infinity-focus reconstruction | 776.38 / 776.37 |
| Canon EF 70–300mm f/4–5.6 IS USM (comparator) | JP 2007-003600 A [^44] | Numerical Example 1 | No qualifier in the catalog | 72.40–289.98 / 72.4–290.0 |

**Notes on individual models.**

- **300mm PF.** The patent's phase formula indexes its coefficients by radial power ($C_2h^2+C_4h^4$), while its data table and its expression for the surface's power number them $C_1$ and $C_2$; the catalog stores the printed $C_1$ as the $h^2$ coefficient. The patent does not print a design wavelength for the diffractive surface; it identifies the d line as 587.6 nm for its aberration plots, and the catalog uses that value. The patent prints no partial dispersion for the two resin layers.[^3] The patent divides its first group into G1a, the four elements through the one that carries the diffractive surface, and G1b, the cemented pair that follows. The $m_2$ of 2.75 in Section 5.2 is taken behind G1a, and the peak ratio of 2.92 is reached behind G1b. The patent's 87.77 mm for the distance from the diffractive surface to the focus of G1a is reproduced by the model from the ninth surface, the rear of the second resin layer (87.77 mm). From the phase surface itself, 0.3 mm ahead, the distance is 88.07 mm, and the ratio quoted in Section 6.3 rounds to 1.21 either way.
- **500mm PF.** The patent's table of condition values for Example 2 disagrees with the example's own prescription in at least four places. It prints 0.038 for the ratio of the system's focal length to the diffractive element's, 0.315 for the ratio of the first group's focal length to the system's, 0.582 for the ratio of total length to focal length, and 0.012 for the ratio of the first group's focal length to the diffractive element's. The prescription and the printed focal lengths give 0.0417, 0.3241, 0.570, and 0.0135. The table also prints the total-length ratio a second time, as 0.57. Two further entries fail to reproduce at the printed precision: condition (2-6) is printed as 0.042 where the example's own values give 0.639, and (2-12) as 33.72 where the lens table gives 33.73.[^37] Neither bears on the prescription.
- **Z 800.** The patent application was filed on Aug. 5, 2021. The correspondence with the production lens is the catalog's inference, and the ED and SR assignments follow Nikon's construction diagram.[^38] [^31] The patent's condition on the position of the diffractive surface, between 0.10 and 0.40 of the track, is separate from its condition on the largest air space in the first group. The term SR is Nikon's and does not appear in the patent.
- **EF 70–300 DO.** The patent's subject is the focusing cam, and its text does not discuss the diffractive element. The model has 17 elements in 14 air-spaced assemblies against Canon's 18 elements in 12 groups, and represents the three-layer element as one phase surface on a cemented glass interface.[^43] [^23] The phase formula in the patent's ¶0054 is problematic as printed, with the reference wavelength multiplying the polynomial. The catalog reads the tabulated coefficients as a polynomial in optical path, in the first order, and records that the example's focal lengths and back focus support that reading.[^2] The model's final spacing is 38.63 mm at all three states, and the traced back focus is 38.57, 38.62, and 38.56 mm.
- **EF 400 DO.** The patent's Numerical Example 1 gives a focal length of 392.00 mm at f/4.12, with second- and fourth-order phase coefficients of −4.22716 × 10⁻⁵ and 4.71244 × 10⁻¹⁰ on its second surface.[^36] The catalog's prescription follows the example as two later grants print it, and Table D5 shows where each of the three differing radii is printed. In the first publication all three are positive, the first grant changes two signs, and the two later grants print all three modeled values.[^48] [^45] [^46] The example's table gives no distance after its last surface, and the model supplies 63.34 mm. The phase reference wavelength of 587.6 nm is the catalog's modeling inference. The model has 15 refracting elements and a rear plate, against Canon's 17 elements in 13 groups,[^21] and exists at infinity focus only. At the cited commit the catalog still calls the model nonliteral and the provenance of a radius unresolved, a note written before the comparison in Table D5.[^2] The later grants were read on a patent database for Numerical Example 1 only.
- **RF 600 and RF 800.** Both come from one patent, which gives focal lengths of 581.65 and 776.37 mm at f/11.31, total lengths of 286.87 and 365.06 mm, and back focus of 138.06 and 138.30 mm.[^10] The patent names no product, and the correspondence is the catalog's. In each example the printed pair of air gaps at infinity is inconsistent with the example's own focal length, and the catalog adjusts the pair while keeping its sum.[^2] Table D6 adds the back focus and the entrance-pupil position, which the patent prints and the adjustment did not target. It quotes the RF 800's modeled gaps to four decimals, because the same gaps rounded to two give 776.44 mm and not the model's 776.38 mm. The model's focal length differs from the patent's in the last digit because it evaluates the phase at the d line, 587.56 nm, against a reference of 587.6 nm; with the two set equal it is 776.37 mm. The catalog's labels, a production match for the RF 600 and a constrained reconstruction for the RF 800, describe different things: one is about the product, the other about the numbers. Both models contain reconstructed gaps.
- **EF 70–300 IS USM.** The patent's Numerical Example 1 has 15 elements and gives 72.4–290.0 mm at f/4.1–5.9, with index and Abbe number at the d line only. Its stated aim is the correction of chromatic aberration through the choice of glass in the first group.[^44] The model has no reconstructed finite-focus state, and its glasses are recorded as six-digit classes. The final gap to the image is the catalog's reconstruction.

The eight publications in Table D1 were consulted directly for this article. The prescriptions traced are the catalog's transcriptions, which were spot-checked against the patents and not verified surface by surface.

**Features not represented in any model.** The relief itself, its step height and profile, the number of layers in the Canon elements, coatings, baffles, and mechanical vignetting are absent. The third angle in Table D2a is a sample under the modeled apertures and not an upper bound (Appendix B).

**Table D2a. Phase surfaces in the six fixed-focal-length models: position and rays (d line, infinity focus).**

| Design | Surface | f_diff (m) | Surface power ÷ lens power | Position ÷ track | Stop ÷ track | y ÷ y₁ | (y ÷ y₁)² | Incidence: marginal / chief / steepest admitted corner ray |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | 8 | 12.3 | 2.4% | 0.15 | 0.51 | 0.83 | 0.68 | 2.2° / 4.7° / 5.5° |
| AF-S 500mm f/5.6E PF | 8 | 11.8 | 4.2% | 0.15 | 0.51 | 0.82 | 0.67 | 2.3° / 3.1° / 4.3° |
| Z 800mm f/6.3 | 7 | 12.4 | 6.3% | 0.30 | 0.62 | 0.58 | 0.33 | 2.4° / 3.1° / 4.1° |
| EF 400mm f/4 DO | 2 | 11.8 | 3.3% | 0.04 | 0.52 | 0.97 | 0.94 | 0.6° / 2.2° / 2.5° |
| RF 600mm F11 | 2 | 10.6 | 5.5% | 0.04 | 0.40 | 0.93 | 0.86 | 17.3° / 10.8° / 21.2° |
| RF 800mm F11 | 4 | 9.3 | 8.4% | 0.16 | 0.53 | 0.69 | 0.47 | 20.6° / 15.9° / 24.6° |

**Table D2b. The same surfaces: zones and convergence.** Zone counts are phase cycles rounded to the nearest whole number, and zone periods are projected onto a plane perpendicular to the axis. The last two columns give $m_2$ taken behind the group or part-group that the patent names, and behind the front positive section of the traced model. For the 300mm PF the patent's value is taken behind G1a, and the front positive section is the whole first group, G1. The EF 400 DO patent's grouping is not used.

| Design | Zones; finest projected period, axial beam | Zones; finest projected period, modeled semi-diameter | m₂, patent's named group | m₂, front positive section |
| --- | ---: | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | 66; 208 µm | 83; 181 µm | 2.75 (G1a) | 2.92 (G1) |
| AF-S 500mm f/5.6E PF | 88; 201 µm | 120; 173 µm | 3.09 | 3.09 |
| Z 800mm f/6.3 | 84; 206 µm | 101; 188 µm | 3.29 | 3.29 |
| EF 400mm f/4 DO | 150; 158 µm | 207; 137 µm | — | 1.45 |
| RF 600mm F11 | 41; 321 µm | 58; 277 µm | 1.51 | 2.74 |
| RF 800mm F11 | 48; 259 µm | 82; 215 µm | 1.29 | 2.74 |

**Table D3. Axial-color budget in the six models (normalized dispersion; infinity focus).**

| Design | F–C: all glass (mm) | F–C: phase surface (mm) | F–C: net, dispersion active (mm) | F–C: dispersion frozen (mm) | Frozen ÷ f (parts per thousand) | Gross glass terms, + / − (mm) | d-line focus shift, power removed (mm) | f with power removed (mm) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| AF-S 300mm f/4E PF | −1.40 | +1.38 | −0.017 | −1.40 | 4.8 | +28 / −29 | +4.9 | 303 |
| AF-S 500mm f/5.6E PF | −3.97 | +3.97 | −0.001 | −3.95 | 8.1 | +74 / −78 | +15.1 | 539 |
| Z 800mm f/6.3 | −4.64 | +4.68 | +0.045 | −4.60 | 5.9 | +152 / −156 | +17.9 | 859 |
| EF 400mm f/4 DO | −3.50 | +3.54 | +0.047 | −3.49 | 8.9 | +36 / −40 | +12.9 | 413 |
| RF 600mm F11 | −7.60 | +7.93 | +0.332 | −7.54 | 13.0 | +100 / −108 | +31.8 | 674 |
| RF 800mm F11 | −8.77 | +8.87 | +0.101 | −8.70 | 11.2 | +130 / −139 | +35.9 | 907 |

**Table D4. Paraxial color of the DO zoom example and its conventional comparator. The span is the largest minus the smallest of the four foci at C, d, F, and g.**

| Design and state | (F–C) ÷ f (10⁻⁴) | (g–F) ÷ f (10⁻⁴) | Span ÷ f (10⁻⁴) | Lateral F–C at 21.63 mm (µm) | Lateral g–F (µm) |
| --- | ---: | ---: | ---: | ---: | ---: |
| EF 70–300 DO, wide | −35.3 | +3.1 | 35.3 | −27 | +4 |
| EF 70–300 IS USM, wide | −21.5 | +6.0 | 21.5 | −18 | +9 |
| EF 70–300 DO, middle | −4.6 | −4.5 | 9.2 | −23 | +8 |
| EF 70–300 IS USM, middle | −12.1 | +1.5 | 12.1 | +1 | −4 |
| EF 70–300 DO, tele | +19.8 | −9.7 | 19.8 | −18 | +5 |
| EF 70–300 IS USM, tele | −6.0 | +5.6 | 6.2 | +32 | −23 |

Table D4 completes the comparison of Section 9.5 and should be read with three cautions. The values are paraxial and say nothing about spherochromatism, the variation of color across the field, or image quality. The DO example is a prototype from a patent about a focusing cam, with no aberration plots against which these values could be checked. And neither patent prints indices at the spectral lines, so both columns depend on the catalog's glass assignments. Only the dispersion of the surface's own power is independent of them. Its contribution to the focus still depends on the glass, through the ray heights. The table does not support calling either design the better corrected.

**Table D5. Three radii of the EF 400 DO example in four publications.** The last column is the focal length of the catalog model with that row's radii substituted.

| Publication | r17 (mm) | r19 (mm) | r22 (mm) | Focal length with these radii (mm) |
| --- | ---: | ---: | ---: | ---: |
| US 2002/0015231 A1, Feb. 7, 2002 [^36] | +87.040 | +59.203 | +131.344 | 1088.5 |
| US 6,473,232 B2, Oct. 29, 2002 [^48] | −87.040 | −59.203 | +131.344 | 392.52 |
| US 6,791,754 B2, Sep. 14, 2004 [^45] | −87.040 | −59.203 | +131.844 | 392.03 |
| US 6,825,979 B2, Nov. 30, 2004 [^46] | −87.040 | −59.203 | +131.844 | 392.03 |

**Table D6. Air gaps at infinity in the two RF examples, with three first-order quantities of the catalog model.** Each quantity is given with the patent's printed gaps, with the model's gaps, and in parentheses as the patent prints it. Only the focal length was a target of the adjustment.

| Example | Printed gaps (mm) | Modeled gaps (mm) | Focal length (mm) | Back focus (mm) | Entrance pupil from the front vertex (mm) |
| --- | ---: | ---: | ---: | ---: | ---: |
| RF 600 (Example 1), d5 / d7 | 16.25 / 22.19 | 18.44 / 20.00 | 551.51 → 581.64 (581.65) | 127.13 → 138.06 (138.06) | 404.20 → 399.70 (399.66) |
| RF 800 (Example 2), d7 / d9 | 35.90 / 21.43 | 38.4272 / 18.9028 | 725.60 → 776.38 (776.37) | 124.36 → 138.32 (138.30) | 961.36 → 950.64 (951.06) |

## Appendix E. Glossary

**Blaze.** The sawtooth relief within each zone that directs light into one diffraction order.

**Binary optical element.** A diffractive element whose relief is a staircase of discrete levels made by lithographic steps.

**Close-contact (bonded) structure.** A multi-layer element in which two materials meet at the relief with no air between them.

**Convergence ratio.** The slope of the paraxial marginal ray in an air space of the lens divided by its slope at the image; the focal length of the lens divided by the focal length of everything ahead of that space. The *peak convergence ratio* is its largest magnitude over the air spaces inside the lens.

**Design order.** The diffraction order an element is built to use; the first order in every design studied here.

**Diffraction efficiency.** The fraction of the transmitted light that goes into the design order.

**Diffraction order.** One of the discrete directions into which a periodic structure sends light, numbered by the whole number of wavelengths by which neighboring periods differ in path.

**Diffractive optical element.** A component that shapes a wavefront by a microstructured phase profile.

**Gapless dual-layer element.** Canon's term for its third-generation DO element, two gratings in contact with no air layer. Canon's specification sheets for the RF 600 and RF 800 say gapless double-layer.

**Hybrid lens.** A lens that combines refractive elements with a diffractive surface.

**Kinoform.** A phase-only diffractive element with a continuous relief within each zone.

**$m_2$.** The magnification with which the rear of a telephoto lens images the focus of its front group.

**Optical path difference.** The difference in optical path, physical length times refractive index, between two routes through an element.

**Phase wrapping.** Reducing a continuous phase profile by whole wavelengths so that it never exceeds one wavelength of path, which produces zones.

**Step height.** The physical depth of the relief at a zone boundary.

**Sweatt model.** The representation of a diffractive surface as a thin lens of very high refractive index, used to design with ordinary lens software.

**Telephoto ratio.** The distance from the front vertex to the image divided by the focal length.

**Unwanted order.** Any diffraction order other than the design order.

**Zero order.** The order in which the diffractive structure adds no deviation.

**Zone plate.** A set of concentric zones that focuses by diffraction, in its original form with alternate zones opaque.

## Bibliography

[^1]: Nikon Corp., "AF-S NIKKOR 300mm f/4E PF ED VR," Nikon news release, Jan. 6, 2015. [Online]. Available: https://www.nikon.com/company/news/2015/0106_lens_02/. [Accessed: Dec. 24, 2026].

[^2]: R. Buening, "LensVisualizer: Source repository for Surface & Stop," GitHub, commit 3ba6082f607c2fb3ce5cf67c9c6c08725399eae9, Dec. 25, 2026. [Online]. Available: https://github.com/ronbuening/LensVisualizer/tree/3ba6082f607c2fb3ce5cf67c9c6c08725399eae9. [Accessed: Dec. 25, 2026].

[^3]: M. Fujimoto, "Optical system, optical instrument, and method for manufacturing an optical system" (in Japanese), Japan Patent Appl. Publ. 2015-102852 A, Jun. 4, 2015, paras. 0020–0037, 0042, and Table 1.

[^4]: G. K. Skinner, "Diffractive X-ray telescopes," preprint submitted to *X-Ray Opt. Instrum.*, Feb. 19, 2010. NASA Technical Reports Server, document 20100015394. [Online]. Available: https://ntrs.nasa.gov/api/citations/20100015394/downloads/20100015394.pdf. [Accessed: Dec. 24, 2026].

[^5]: G. J. Swanson, "Binary optics technology: The theory and design of multi-level diffractive optical elements," MIT Lincoln Lab., Lexington, MA, USA, Tech. Rep. 854, Aug. 14, 1989. [Online]. Available: https://apps.dtic.mil/sti/pdfs/ADA213404.pdf. [Accessed: Dec. 24, 2026].

[^6]: M. B. Fleming and M. C. Hutley, "Blazed diffractive optics," *Appl. Opt.*, vol. 36, no. 20, pp. 4635–4643, Jul. 1997, doi: 10.1364/AO.36.004635.

[^7]: D. A. Buralli and G. M. Morris, "Effects of diffraction efficiency on the modulation transfer function of diffractive lenses," *Appl. Opt.*, vol. 31, no. 22, pp. 4389–4396, Aug. 1992, doi: 10.1364/AO.31.004389.

[^8]: Canon Hong Kong, "DO lens," *Canon Hong Kong*. The page displays the date Dec. 1, 2019, and its text refers to July 2020. [Online]. Available: https://hk.canon/en/consumer/DO-Lens/article. [Accessed: Dec. 24, 2026].

[^9]: Nikon Corp., "Resin for Phase Fresnel lenses," *Nikon Technology Fields*. [Online]. Available: https://www.nikon.com/company/technology/technology_fields/materials/phase_fresnel_lens/. [Accessed: Dec. 24, 2026].

[^10]: M. Yokoya and T. Ino, "Imaging optical system and imaging apparatus" (in Japanese), Japan Patent Appl. Publ. 2020-173349 A, Oct. 22, 2020, claim 1, paras. 0019–0024, and Numerical Examples 1 and 2.

[^11]: T. Stone and N. George, "Hybrid diffractive-refractive lenses and achromats," *Appl. Opt.*, vol. 27, no. 14, pp. 2960–2971, Jul. 1988, doi: 10.1364/AO.27.002960.

[^12]: Canon Inc., "EF400mm f/4 DO IS II USM," *Canon Camera Museum*. [Online]. Available: https://global.canon/en/c-museum/product/ef435.html. [Accessed: Dec. 24, 2026].

[^13]: K. Miyamoto, "Phase Fresnel lens" (in Japanese), *Oyo Buturi*, vol. 29, no. 3, pp. 158–161, 1960. Bibliographic record with author affiliation. [Online]. Available: https://cir.nii.ac.jp/crid/1390282679605751552?lang=en. [Accessed: Dec. 24, 2026].

[^14]: K. Miyamoto, "The phase Fresnel lens," *J. Opt. Soc. Am.*, vol. 51, no. 1, pp. 17–20, Jan. 1961, doi: 10.1364/JOSA.51.000017.

[^15]: L. B. Lesem, P. M. Hirsch, and J. A. Jordan, Jr., "The kinoform: A new wavefront reconstruction device," *IBM J. Res. Develop.*, vol. 13, no. 2, pp. 150–155, Mar. 1969, doi: 10.1147/rd.132.0150.

[^16]: W. C. Sweatt, "Describing holographic optical elements as lenses," *J. Opt. Soc. Am.*, vol. 67, no. 6, pp. 803–808, Jun. 1977, doi: 10.1364/JOSA.67.000803.

[^17]: D. A. Buralli and G. M. Morris, "Design of a wide field diffractive landscape lens," *Appl. Opt.*, vol. 28, no. 18, pp. 3950–3959, Sep. 1989, doi: 10.1364/AO.28.003950.

[^18]: D. Faklis and G. M. Morris, "Spectral properties of multiorder diffractive lenses," *Appl. Opt.*, vol. 34, no. 14, pp. 2462–2468, May 1995, doi: 10.1364/AO.34.002462.

[^19]: M. Saito, M. Nakabayashi, T. Imanari, Y. Miyoshi, and A. Yokoyama, "Research on manufacturing technology for multi-layer diffractive optical element and applications in camera lenses," JSME award summary, The Japan Society of Mechanical Engineers. [Online]. Available: https://www.jsme.or.jp/archive/eng/awards/awardsn03-4.html. [Accessed: Dec. 24, 2026].

[^20]: Canon Hong Kong, "The 3rd generation DO lens: Gapless dual-layered diffractive optical elements," *Canon Professional Exchange (CPX)*. [Online]. Available: https://www.canon.com.hk/cpx/en/technical/pa_The_3rd_Generation_DO_Lens.html. [Accessed: Dec. 24, 2026].

[^21]: Canon Inc., "EF400mm f/4 DO IS USM," *Canon Camera Museum*. [Online]. Available: https://global.canon/en/c-museum/product/ef366.html. [Accessed: Dec. 25, 2026].

[^22]: T. Nakai and H. Ogawa, "Research on multi-layer diffractive optical elements and their application to camera lenses," in *Diffractive Optics and Micro-Optics*, R. Magnusson, Ed., OSA Trends in Optics and Photonics, vol. 75, 2002, paper DMA2, doi: 10.1364/DOMO.2002.DMA2. Abstract.

[^23]: Canon Inc., "EF70-300mm f/4.5-5.6 DO IS USM," *Canon Camera Museum*. [Online]. Available: https://global.canon/en/c-museum/product/ef378.html. [Accessed: Dec. 24, 2026].

[^24]: "Nikon TC-E3PF Phase Fresnel lens," *DPReview*, Sep. 16, 2004. [Online]. Available: https://www.dpreview.com/?p=318872. [Accessed: Dec. 24, 2026].

[^25]: K. Suzuki, "The dual-contact phase Fresnel lens" (in Japanese), *Rev. Laser Eng.*, vol. 35, no. 5, pp. 327–332, May 2007, doi: 10.2184/lsj.35.327.

[^26]: Nikon Corp., "Nikon releases the AF-S NIKKOR 500mm f/5.6E PF ED VR, a fixed focal length super-telephoto lens compatible with the Nikon FX format," Nikon news release, Aug. 23, 2018. [Online]. Available: https://www.nikon.com/news/2018/0823_nikkor-f_01.htm. [Accessed: Dec. 24, 2026].

[^27]: Canon U.S.A., Inc., press release announcing the EOS R5 and EOS R6 cameras with the RF600mm F11 IS STM and RF800mm F11 IS STM lenses, Jul. 9, 2020. [Online]. Available: https://www.usa.canon.com/newsroom/2020/20200709-camera. [Accessed: Dec. 25, 2026].

[^28]: Nikon Corp., "Nikon releases the NIKKOR Z 800mm f/6.3 VR S, a super-telephoto prime lens for the Nikon Z mount system," Nikon news release, Apr. 6, 2022. [Online]. Available: https://www.nikon.com/company/news/2022/0406_lens_01/. [Accessed: Dec. 25, 2026].

[^29]: Nikon Corp., "Nikon releases the NIKKOR Z 600mm f/6.3 VR S, a super-telephoto prime lens compatible with the Nikon Z mount system," Nikon news release, Oct. 11, 2023. [Online]. Available: https://www.nikon.com/company/news/2023/1011_lens_01/. [Accessed: Dec. 24, 2026].

[^30]: Nikon Corp., "AF-S NIKKOR 500mm f/5.6E PF ED VR," *Nikon Imaging*. [Online]. Available: https://imaging.nikon.com/imaging/lineup/lens/f-mount/singlefocal/telephoto/af-s_500mmf_56e_pf_ed_vr/. [Accessed: Dec. 24, 2026].

[^31]: Nikon Corp., "NIKKOR Z 800mm f/6.3 VR S," *Nikon Imaging*. [Online]. Available: https://imaging.nikon.com/imaging/lineup/lens/z-mount/z_800mmf63_vr_s/. [Accessed: Dec. 24, 2026].

[^32]: T. Nakai, "Diffractive optical element and photographic optical system having the same," U.S. Patent 6,507,437 B1, Jan. 14, 2003.

[^33]: K. Iwata, "Diffractive optical element," U.S. Patent 10,845,516 B2, Nov. 24, 2020.

[^34]: K. Suzuki, "Diffractive optical system and eyepiece optical system," U.S. Patent 7,990,615 B2, Aug. 2, 2011.

[^35]: S. Mao and J. Zhao, "Design and analysis of a hybrid optical system containing a multilayer diffractive optical element with improved diffraction efficiency," *Appl. Opt.*, vol. 59, no. 20, pp. 5888–5895, Jul. 2020, doi: 10.1364/AO.392025.

[^36]: H. Ogawa, "Optical system having a diffractive optical element, and optical apparatus," U.S. Patent Appl. Publ. 2002/0015231 A1, Feb. 7, 2002, paras. 0041–0053, 0073–0084, and 0104 (Numerical Example 1).

[^37]: S. Miwa and H. Yabumoto, "Optical system, optical instrument, and method for manufacturing an optical system" (in Japanese), Japan Patent Appl. Publ. 2018-017857 A, Feb. 1, 2018, claims 1 and 4, and Tables 5–8.

[^38]: M. Ito, S. Miwa, and F. Ohtake, "Optical system and optical apparatus" (in Japanese), Japan Patent Appl. Publ. 2023-23323 A, Feb. 16, 2023, claims 2 and 5, paras. 0015, 0019, 0024, 0032, and Tables 16–18.

[^39]: Canon U.S.A., Inc., "RF600mm F11 IS STM," specification sheet. [Online]. Available: https://downloads.canon.com/nw/camera/products/lenses/rf600/RF600mm_ISSTM_specifications.pdf. [Accessed: Dec. 24, 2026].

[^40]: Canon U.S.A., Inc., "RF800mm F11 IS STM," specification sheet. [Online]. Available: https://downloads.canon.com/nw/camera/products/lenses/rf800/RF800mm_ISSTM_specifications.pdf. [Accessed: Dec. 25, 2026].

[^41]: Nikon Corp., "The Lens Corrections tool," *NX Studio Online Help*. [Online]. Available: https://nikonimglib.com/nxstdo/onlinehelp/en/the_lens_corrections_tool_44.html. [Accessed: Dec. 25, 2026].

[^42]: Nikon Corp., "AF-S NIKKOR 300mm f/4E PF ED VR," *Nikon Imaging*. [Online]. Available: https://imaging.nikon.com/imaging/lineup/lens/f-mount/singlefocal/telephoto/af-s_300mmf_4e_pf_ed_vr/. [Accessed: Dec. 24, 2026].

[^43]: H. Endo, "Zoom lens" (in Japanese), Japan Patent Appl. Publ. 2004-317867 A, Nov. 11, 2004, para. 0054 and Numerical Example 1.

[^44]: T. Shirasuna, "Zoom lens and imaging apparatus having the same" (in Japanese), Japan Patent Appl. Publ. 2007-003600 A, Jan. 11, 2007, Numerical Example 1.

[^45]: H. Ogawa, "Optical system having a diffractive optical element, and optical apparatus," U.S. Patent 6,791,754 B2, Sep. 14, 2004, Numerical Example 1. [Online]. Available: https://patents.justia.com/patent/6791754. [Accessed: Dec. 25, 2026].

[^46]: H. Ogawa, "Optical system having a diffractive optical element, and optical apparatus," U.S. Patent 6,825,979 B2, Nov. 30, 2004, Numerical Example 1. [Online]. Available: https://patents.justia.com/patent/6825979. [Accessed: Dec. 24, 2026].

[^47]: Nikon Corp., "NIKKOR Z 600mm f/6.3 VR S," *Nikon Imaging*. [Online]. Available: https://imaging.nikon.com/imaging/lineup/lens/z-mount/z_600mmf63_vr_s/. [Accessed: Dec. 25, 2026].

[^48]: H. Ogawa, "Optical system having a diffractive optical element, and optical apparatus," U.S. Patent 6,473,232 B2, Oct. 29, 2002, Numerical Example 1. [Online]. Available: https://patents.justia.com/patent/6473232. [Accessed: Dec. 25, 2026].

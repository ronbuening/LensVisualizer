---
slug: diffractive-optics-essentials
title: "Diffractive Optics for Photographers"
summary: A concise, plain-language explanation of how diffractive elements correct color, shorten telephoto lenses, and can give rise to colored flare around bright lights.
tag: guide
series: diffractive-optics
seriesOrder: 1
toc: true
---

# Diffractive Optics for Photographers

> **This is the concise version.** It explains the photographic consequences without equations. For the optics of phase and diffraction orders, the chromatic mathematics, the patent-grounded case studies, and the modeling appendices, read [Diffraction by Design](/articles/diffractive-optics-technical/). The [series introduction](/articles/diffractive-optics/) links both versions.

Photographers usually meet diffraction as a penalty. Stop a lens down far enough and fine detail softens. Yet a small group of telephoto lenses carries, by design, a surface covered with dozens of microscopic concentric steps whose only purpose is to diffract light.

That surface lets a designer bring different colors to nearly the same focus while adding little focusing power. This can make a telephoto lens shorter and lighter. The price is a small amount of misdirected light, which can show as a colored ring around a very bright source. Nikon calls its version Phase Fresnel (PF), and Canon calls its version Diffractive Optics (DO).[^1] [^2]

## 1. Diffraction at the Aperture and Inside the Lens

Three ideas are easy to confuse, especially when two of them involve a pattern of rings.

**Aperture diffraction** is the familiar one. Light spreads as it passes through the lens opening. Even a perfect lens would show a point of light as a tiny spot, and the spot grows as the aperture closes.

A **refractive Fresnel lens**, the kind seen in a lighthouse, is a thick lens collapsed into rings to save material. Each ring is a small prism that bends light by refraction, and the spacing of the rings is a manufacturing convenience.

A **diffractive surface** also has rings. Here their spacing determines how strongly the pattern bends the light. The designer chooses the spacing so that waves from neighboring rings arrive in step at the intended focus for one chosen color.

A PF or DO element does nothing about aperture diffraction. At the same wavelength, two ideal 300mm f/4 lenses with the same evenly lit circular opening have the same diffraction limit, even if only one has a diffractive surface.

![Three ideas that are easy to confuse. Light spreads at the aperture. Each ring of a refractive Fresnel lens bends light by refraction. The ring spacing on a diffractive surface sets its power. Simplified conceptual diagram.](/diagrams/diffractive-optics/01-three-meanings.svg)

## 2. What a Diffractive Surface Is

A lens focuses by delaying some parts of a light wave more than others. A positive glass lens is thicker at the center, so the middle of the wave falls behind the edges. The wave leaves the glass curved and converges on a point.

Now consider just one color. Delay a wave by one full cycle and its crests still line up with the crests of the original wave. The designer can start the delay over at each full cycle and still bring the light to the same focus. The smooth profile becomes a pattern of concentric rings, or *zones*, that crowd together toward the edge. One cycle describes the delay. The physical depth of the steps depends on the materials.

![Starting the delay over at each full cycle turns a smooth focusing profile into a thin ringed surface. The relief is greatly exaggerated. Simplified conceptual diagram.](/diagrams/diffractive-optics/02-phase-to-zones.svg)

In the patent example matched to the [Nikon AF-S NIKKOR 300mm f/4E PF ED VR](/lens/nikon-af-s-nikkor-300mm-f4e-pf-ed-vr/), light from a distant point in the center of the picture fills about 66 zones at full aperture, and the narrowest of those zones is about a fifth of a millimeter wide.[^3] [^4] The pattern alone acts like a weak lens with a focal length of about 12 m.

The pattern can send light in several distinct directions, called *orders*. Each order gives a different focusing effect. The sawtooth profile of the zones, the *blaze*, directs most of the light into the chosen order. The fraction of transmitted light it receives is the *diffraction efficiency*.

![Diffraction orders. A diffractive pattern can send light in several discrete directions, and the blaze concentrates it in the chosen one. Simplified conceptual diagram.](/diagrams/diffractive-optics/03-orders-and-blaze.svg)

## 3. Why Its Color Runs Backward

A positive glass lens bends blue light more strongly than red, so blue comes to a focus closer to the lens. A positive diffractive surface reverses that order. The red waves are longer, and the same spacing between zones bends them more. The focusing power of the pattern increases in proportion to the wavelength.

In the 300mm PF model, the diffractive pattern alone has a focal length of 11.0 m in red light, 12.3 m in yellow, and 14.9 m in blue.[^3] [^4] Canon and Nikon combine the two effects so that the color errors largely cancel.[^1] [^2]

![Opposite color behavior. A positive glass element focuses blue nearer the lens than red, a positive diffractive surface focuses red nearer than blue, and a hybrid sets one against the other. The shifts are exaggerated. Simplified conceptual diagram.](/diagrams/diffractive-optics/05-reversed-color.svg)

For the same focusing power in yellow light, the change in power from red to blue is nearly twenty times as large as for a typical crown glass, and in the opposite direction. A surface that carries only a few percent of a lens's power can therefore cancel the primary color error of the glass around it. In the six fixed-focal-length patent models studied in the technical article, the pattern's focusing power is between 2.4% and 8.4% of the lens's.[^4]

Where does violet focus once red and blue meet? In the technical article's example, a crown glass paired with a diffractive surface brings violet to a focus a little too close. Paired with a flint glass instead, the same crown focuses violet too far away, with about half the error. The ratio depends on the glasses chosen. Together, the two glasses and the diffractive surface can bring all three colors to one focus. A diffractive surface alone does not make a lens [apochromatic](/articles/achromat-apochromat/).

## 4. What Diffraction Buys

In a classic telephoto focused at infinity, the distance from the front of the lens to the sensor is shorter than the focal length. A positive front group converges the light steeply, and a negative rear group then slows the convergence so that the image reaches the desired size in less space. Making the lens shorter usually means bending the light more sharply at the front. The rear group magnifies any separation between the red and blue foci. Nikon gives that magnification as the reason shortening is hard with refraction alone, and Canon likewise says that making a conventional lens smaller worsens its chromatic aberration.[^1] [^2]

The 300mm PF model shows why this matters. Consider the glass in the first four elements. At the focus of that front section, the glass accounts for about 1 mm of separation between red and blue. The rest of the lens magnifies that contribution more than sevenfold at the sensor. The remaining glass cancels most of that contribution, leaving 1.40 mm of separation. The diffractive pattern offsets 1.38 mm of it.[^3] [^4] Sections 5.2 and 9.1 of the technical article explain the magnification and the final balance.

![Conventional and hybrid telephoto packaging. In this example, shortening the lens raises the magnification of the rear group and with it the front group's color at the sensor. A diffractive surface in the front group offsets that color at its source. Simplified conceptual diagram.](/diagrams/diffractive-optics/08-telephoto-packaging.svg)

Nikon says the 300mm PF is about 545 g lighter and about 75 mm shorter than the 300mm f/4D lens before it.[^5] Canon describes the EF 70–300mm DO as 28% shorter than comparable conventional lenses.[^6] These figures compare whole products. A prescription can show a shorter distance to the sensor and smaller glass elements, but weight and balance also depend on the barrel, motors, and stabilizer, and neither comparison isolates the diffractive element's share.

## 5. What It Costs

Most of the transmitted light goes into the chosen order. Light in other orders can come to focus well in front of or behind the sensor. A point of light can then produce a broad patch near its sharp image. Across a scene, many such patches overlap. How much contrast is lost depends on the scene and on how much light goes astray.

Nikon warns that a bright light in the frame, or light entering from outside it, can produce colored rings.[^5] Canon describes ring flare from its first-generation element and states that its later gapless element produces less.[^2]

Two other routes can bring stray light to the sensor. Light reaching the steps at a steep angle can scatter from their walls, even from a source far outside the picture.[^3] Light can also reflect inside a layered element. Canon links the rings in its first DO lens to the air gap between the layers and the materials used.[^2]

![Stray light can travel in unwanted orders, scatter at the step walls, or reflect inside a layered element with an air gap. Simplified conceptual diagram.](/diagrams/diffractive-optics/09-stray-light-mechanisms.svg)

Stadium lights, streetlights at night, and bright reflections against a dark background can make flare conspicuous. A ring by itself cannot identify the cause.

In Table 2 of the technical article, the 500mm PF model turns a point of yellow light at the center of the picture into a patch in the zero order, where the pattern adds no bending. Its predicted diameter nearly halves, from 2.32 mm wide open to 1.21 mm at f/11. Even a light just outside the frame can put part of a patch inside it. The model predicts location and size. It cannot predict brightness or visibility.

## 6. How Designers Manage the Costs

Designers tackle several problems at once.

- **Layered materials.** Sections 6.1 and 7.2 of the technical article use two resins described in the 500mm PF patent.[^7] For light arriving straight on, an ideal single layer of the higher-index resin in air sends 96% of the light into the chosen order at one red wavelength, 84% at one blue, and 60% at one violet. With both resins together, the calculated efficiency exceeds 98% at all three wavelengths. Both designs are tuned for yellow light.
- **Bonded construction.** Nikon bonds two resins in close contact, and Canon's later elements are gapless, which removes the air layer it associates with ring flare.[^1] [^2]
- **Placement.** Canon placed the element farther inside the EF 400mm f/4 DO II. Less light from outside the frame reaches it, and rays strike it more nearly head-on.[^2]
- **Conventional glass.** Two types of special glass, ED and SR, help bring the colors together. Nikon lists three ED elements and one SR element alongside the PF element in the Z 800.[^8]
- **Coatings and baffles.** These reduce reflections and intercept stray light. They cannot redirect light that has already entered the wrong order.
- **Software.** In Nikon's NX Studio, PF Flare Control can reduce rings around bright lights in pictures from compatible lenses. Results depend on the source. Diffraction Compensation is a separate setting for the softening that comes with small apertures.[^9]

![The diagrams compare a single relief in air, two layers separated by an air gap, three layers, and a gapless or bonded pair. The relief is greatly exaggerated. Simplified conceptual diagram.](/diagrams/diffractive-optics/10-layer-structures.svg)

## 7. Canon DO and Nikon PF

Nikon and Canon use the same physical idea. Their engineers faced the same problem of keeping light in the chosen order across a range of colors.

Canon used two layers with an air gap in the original EF 400mm f/4 DO in 2001.[^2] The EF 70–300mm DO zoom followed in 2004 with three layers.[^6] Canon introduced a gapless design in 2014.[^2] Nikon used a PF element in the TC-E3PF converter for compact cameras in 2004. The 300mm PF followed in 2015.[^5] Nikon introduced new PF materials with the 500mm PF in 2018.[^10] The Z 800mm and Z 600mm came later. Appendix C of the technical article lists each product with its sources.

Both manufacturers now describe bonded layers and acknowledge ring flare. The published descriptions leave open how closely the two makers' materials, profiles, and manufacturing methods resemble each other.

## 8. Four Lenses Compared

The technical article examines four patent models associated with production lenses and compares them with three Canon DO primes. Each name below links to the corresponding catalog page.

| Lens | Manufacturer's specification | What the model shows |
| --- | --- | --- |
| [NIKON AF-S NIKKOR 300mm f/4E PF ED VR](/lens/nikon-af-s-nikkor-300mm-f4e-pf-ed-vr/) | 16 elements in 10 groups; 1 PF, 1 ED[^11] | A pattern with 2.4% of the lens's power corrects most of the remaining red-to-blue focus error. |
| [NIKON AF-S NIKKOR 500mm f/5.6E PF ED VR](/lens/nikon-af-s-nikkor-500mm-f56e-pf-ed-vr/) | 19 elements in 11 groups; 1 PF, 3 ED[^12] | The model predicts where misdirected light lands, even from just outside the picture. |
| [NIKON NIKKOR Z 800mm f/6.3 VR S](/lens/nikon-nikkor-z-800mm-f63-vr-s/) | 22 elements in 14 groups; 1 PF, 3 ED, 1 SR[^8] | A hybrid in which PF, ED, and SR elements share the color correction. |
| [CANON EF 70–300mm f/4.5–5.6 DO IS USM](/lens/canon-ef-70-300mm-f45-56-do-is-usm/) | 18 elements in 12 groups; three-layer DO[^6] | The pattern affects the distance between the red and blue foci most at the long end. |

The manufacturers supply the construction figures. The last column describes patent-derived simulations, not measurements of production lenses. The distinction matters most for the Canon zoom. The catalog models a prototype with 17 elements in 14 air-spaced assemblies, one fewer element than in the production lens.[^4]

![The four patent models drawn so that each focal length occupies the same distance on the page. The zoom is at its long end. The drawings compare length relative to focal length. Patent-derived simulations from the Surface & Stop catalog models.](/diagrams/diffractive-optics/14-designs-common-scale.svg)

In all three Nikon models the pattern alone has a focal length close to 12 m. Yet its contribution to correcting red and blue focus more than triples, from 1.38 mm in the 300mm model to 4.68 mm in the 800mm. The explanation lies partly in how the light reaches the sensor. When the rays come together more gradually, a small change in direction moves their meeting point farther along the lens axis.

## 9. Related, but Different

A **refractive Fresnel lens** and a phase Fresnel element share a name and a ringed appearance. The first saves glass by dividing a thick lens into rings that bend light by refraction. The second uses the spacing between rings to bend light by diffraction. The colors come to a focus in the opposite order.

Section 4 of the technical article traces the name to Kenro Miyamoto of Nippon Kogaku, now Nikon. In 1960 and 1961 he described a phase Fresnel lens for reshaping a light wave inside an optical system.

**Metalenses** and other metasurfaces are outside the scope of this series.

## 10. A Practical Way to Examine a PF or DO Lens

This series publishes no sample images, and the site has not tested these predictions. Never use the sun for this exercise. Use a tripod and a distant streetlight against a dark background at night.

- Center the light and focus on it. Hold focus and framing fixed within each series.
- Start wide open. Take a short exposure that keeps the light unclipped and a longer one for faint flare.
- With an adjustable aperture, repeat at smaller openings. The Canon RF 600mm and RF 800mm F11 have fixed apertures.
- Repeat with the light near an edge, then just outside the frame. Compare with a conventional lens of similar focal length.
- Where offered, process the same file with flare reduction off and on.[^9]

Compare frames of similar brightness. With the light in the frame, does a patch near its image shrink as the aperture closes? Other blurs can shrink too, and light scattered by the steps need not. Section 10 of the technical article explains the measurement. Not every ring around a highlight comes from a diffractive element.

## 11. The Main Point

Aperture diffraction still softens fine detail as the lens is stopped down. Inside a PF or DO lens, the designer puts diffraction to work. The ring pattern bends red light more strongly than blue and helps the surrounding glass bring both to nearly the same focus. That can make a telephoto lens shorter and lighter. The remaining challenge is to keep stray light out of the picture. A PF or DO lens is a demonstration of *controlled diffraction, not escaped diffraction*.

For the full treatment, continue to [Diffraction by Design: How Diffractive Optics Reshape Photographic Lenses](/articles/diffractive-optics-technical/).

## Bibliography

[^1]: Nikon Corp., "Resin for Phase Fresnel lenses," *Nikon Technology Fields*. [Online]. Available: https://www.nikon.com/company/technology/technology_fields/materials/phase_fresnel_lens/. [Accessed: Dec. 24, 2026].

[^2]: Canon Hong Kong, "The 3rd generation DO lens: Gapless dual-layered diffractive optical elements," *Canon Professional Exchange (CPX)*. [Online]. Available: https://www.canon.com.hk/cpx/en/technical/pa_The_3rd_Generation_DO_Lens.html. [Accessed: Dec. 24, 2026].

[^3]: M. Fujimoto, "Optical system, optical instrument, and method for manufacturing an optical system" (in Japanese), Japan Patent Appl. Publ. 2015-102852 A, Jun. 4, 2015, paras. 0020–0037, 0042, and Table 1.

[^4]: R. Buening, "LensVisualizer: Source repository for Surface & Stop," GitHub, commit 3ba6082f607c2fb3ce5cf67c9c6c08725399eae9, Dec. 25, 2026. [Online]. Available: https://github.com/ronbuening/LensVisualizer/tree/3ba6082f607c2fb3ce5cf67c9c6c08725399eae9. [Accessed: Dec. 25, 2026].

[^5]: Nikon Corp., "AF-S NIKKOR 300mm f/4E PF ED VR," Nikon news release, Jan. 6, 2015. [Online]. Available: https://www.nikon.com/company/news/2015/0106_lens_02/. [Accessed: Dec. 24, 2026].

[^6]: Canon Inc., "EF70-300mm f/4.5-5.6 DO IS USM," *Canon Camera Museum*. [Online]. Available: https://global.canon/en/c-museum/product/ef378.html. [Accessed: Dec. 24, 2026].

[^7]: S. Miwa and H. Yabumoto, "Optical system, optical instrument, and method for manufacturing an optical system" (in Japanese), Japan Patent Appl. Publ. 2018-017857 A, Feb. 1, 2018, claims 1 and 4, and Tables 5–8.

[^8]: Nikon Corp., "NIKKOR Z 800mm f/6.3 VR S," *Nikon Imaging*. [Online]. Available: https://imaging.nikon.com/imaging/lineup/lens/z-mount/z_800mmf63_vr_s/. [Accessed: Dec. 24, 2026].

[^9]: Nikon Corp., "The Lens Corrections tool," *NX Studio Online Help*. [Online]. Available: https://nikonimglib.com/nxstdo/onlinehelp/en/the_lens_corrections_tool_44.html. [Accessed: Dec. 25, 2026].

[^10]: Nikon Corp., "Nikon releases the AF-S NIKKOR 500mm f/5.6E PF ED VR, a fixed focal length super-telephoto lens compatible with the Nikon FX format," Nikon news release, Aug. 23, 2018. [Online]. Available: https://www.nikon.com/news/2018/0823_nikkor-f_01.htm. [Accessed: Dec. 24, 2026].

[^11]: Nikon Corp., "AF-S NIKKOR 300mm f/4E PF ED VR," *Nikon Imaging*. [Online]. Available: https://imaging.nikon.com/imaging/lineup/lens/f-mount/singlefocal/telephoto/af-s_300mmf_4e_pf_ed_vr/. [Accessed: Dec. 24, 2026].

[^12]: Nikon Corp., "AF-S NIKKOR 500mm f/5.6E PF ED VR," *Nikon Imaging*. [Online]. Available: https://imaging.nikon.com/imaging/lineup/lens/f-mount/singlefocal/telephoto/af-s_500mmf_56e_pf_ed_vr/. [Accessed: Dec. 24, 2026].

# PETRI C.C. AUTO 100mm f/2.8

## Source Reference and Design Identification

**Source:** Petri's optical data sheet, table headed “F No 2.8, f = 100 mm”.\
**Manufacturer:** Petri Camera Co., Inc. (ペトリカメラ株式会社).\
**Source dated:** Undated.\
**Published:** petri @ wiki archive, [page 308](https://w.atwiki.jp/petri/pages/308.html), [sheet image](https://img.atwiki.jp/petri/attach/308/1701/img210.jpg).\
**Use:** Interchangeable lens for Petri 35 mm single-lens reflex cameras, 24 × 36 mm.

The numbers come from an undated sheet kept by a former Petri engineer and published on the petri @ wiki archive. It
prints radii, spacings, clear diameters, glass diameters and glass names below a section of the lens drawn at about life size, and then a
focal length of 99.953 mm, a back focus of 52.176 mm and a front focus of 105.582 mm.

Petri's instruction book for the FT camera lists a 100 mm f/2.8 with automatic diaphragm, five elements, a 24°25′
field, a smallest aperture of f/16, a minimum distance of 4 ft and a 52 mm filter. The sheet shows five elements, and
Petri's own patent for the design prints the same 24°25′ field, so the identification is strong. [Petri FT instruction
book, p. 31](https://www.pacificrimcamera.com/rl/03017/03017.pdf). Petri's accessory guide recommends the lens for
portraits in available light, but leaves it out of its own lens table. [Petri accessory guide, pp. 2 and
9](https://cameramanuals.org/lenses/petri_accessories.pdf). Petri's 1971 price list does not offer it either. [Petri
price list, p. 2](https://www.pacificrimcamera.com/rl/02972/02972.pdf).

Few examples are known. The petri @ wiki archive shows No. 471010, engraved “C.C Auto petri 1:2.8 f=100mm” and “PETRI
CAMERA CO., INC.” ([lens page](https://w.atwiki.jp/petri/pages/245.html)).

## Optical Architecture

Five separate spherical elements form a modified Ernostar. Three converging crown elements stand close together at the
front with a combined focal length of 38.56 mm. A dense flint negative follows, and a weak flint positive stands 19.16
mm behind it. The distance from the first surface to the film is 94.48 mm, or 0.945 of the focal length, so the lens
is slightly shorter than its focal length.

The classic Ernostar has one strongly curved meniscus behind the front element. Petri's patent for the design explains
that the strong curve of its front face causes the zonal spherical aberration that limits the type to about f/3.5. Splitting the meniscus into
two weaker ones allows f/2.8 with thin elements throughout.
[JP S46-6144 B, p. 1](https://img.atwiki.jp/petri/attach/13/10/JPB_1971006144.pdf).

## Element-by-Element Analysis

The focal lengths below describe each element in air.

| Element | Form              | Focal length | Optical role                                                                |
| ------- | ----------------- | -----------: | --------------------------------------------------------------------------- |
| L1      | Positive meniscus |    +75.39 mm | Collects the axial beam. Its weakly curved rear face keeps zonal error low. |
| L2      | Positive meniscus |   +151.21 mm | First half of the divided Ernostar meniscus.                                |
| L3      | Positive meniscus |   +151.21 mm | Second half, identical to L2. Both also correct astigmatism.                |
| L4      | Negative meniscus |    −29.15 mm | Dense flint. The deep rear face corrects distortion and field curvature.    |
| L5      | Positive meniscus |    +97.70 mm | Nearly flat behind. Its distance from L4 serves to correct distortion.      |

The patent gives these reasons for the curvatures. It also credits the strong rear face of L4 with shortening the lens.

## Glass Identification and Selection

The sheet names the glasses without giving indices. The values used here are those of Sumita's glass catalog. The
patent prints the same five index and Abbe number pairs for Example 2. The printed focal length, back focus and front
focus confirm the indices to 0.001 mm. A change of 0.00001 in one index is enough to miss them.

| Element    | Glass on the sheet |      nd |   νd | Dispersion curve            |
| ---------- | ------------------ | ------: | ---: | --------------------------- |
| L1, L2, L3 | SK5                | 1.58913 | 61.2 | SK5, Sumita                 |
| L4         | SF18               | 1.72151 | 29.3 | PBH18, Ohara (νd 29.24)     |
| L5         | SF3                | 1.74000 | 28.2 | FD3, Hoya (νd 28.25)        |

All positive power at the front is in one dense crown with a high Abbe number. Both elements behind it are dense
flints. The negative L4 corrects the color of the front elements, and L5 returns a little of that correction.

Flint glasses of the 1960s contained lead. Their lead-free successors have the same index and Abbe number but refract
violet light slightly more strongly. L4 and L5 therefore use the dispersion curves of two discontinued leaded glasses,
PBH18 and FD3. They reproduce the distance between the g-line (435.8 nm) and d-line (587.6 nm) curves plotted in the
patent to 0.02 mm RMS, about twice as closely as the lead-free glasses. For paraxial rays the g focus lies 0.12 mm
ahead of the d focus.

## Relation to JP S46-6144 B

The design is also published in a Petri patent, JP S46-6144 B, “five-element modified Ernostar-type long-focus lens”.
It was filed on 26 August 1967 and published on 16 February 1971, with Kunio Shimada (島田邦夫) as inventor. Its Example 2
is the sheet's table divided by 100 and rounded, with a focal length of 1, a back focus of 0.522, a total length of
0.945, a field of 24°25′ and an aperture ratio of 1:2.8. The sheet is the source used here because it gives the lens
at its real size, with its clear and glass diameters.

The patent's conditions, with the values of this lens:

| Condition                         | Value here         |
| --------------------------------- | ------------------ |
| r2 > 0.9f, or −r2 > 5f            | 1.10f              |
| 0.45f < r4 < f, and the same for r6 | 0.60f, 0.60f     |
| 0.28f < r3 < 0.5f, and the same for r5 | 0.37f, 0.37f  |
| 0.15f < r8 < 0.25f                | 0.20f              |
| d8 > 0.12f                        | 0.19f              |
| ν1, ν2, ν3 > 48                   | 61.2               |
| ν4, ν5 < 35                       | 29.3, 28.2         |

## Focus Mechanism

The sheet gives the infinity setting only. The model assumes that all five elements move forward together, because
neither the sheet nor the patent has a spacing that changes with distance. The patent adds that the aberrations of
Example 2 hardly change with distance. Petri states a minimum distance of 4 ft, about 1.2 m. The calculated movement to
that distance is 10.09 mm and the magnification there is 0.10. These near settings are calculated and are not Petri's
figures.

## Stop, Field and Clear Apertures

The sheet does not show the iris. Its position is inferred from the patent. For Example 1, a close relative of this
lens, the patent prints the position of the entrance pupil, 0.3236 of the focal length behind the first surface. That
pupil belongs to an iris 0.0332 of the focal length behind the rear face of the negative element. The aberration sums
printed for Example 2 lead to nearly the same place. The model therefore has the iris 3.32 mm behind L4, level with
the edge of its hollow rear face.

The clear diameters printed on the sheet follow an axial beam of f/2.9 from the first surface to the rear of L4. The
model uses f/2.9, one tenth of a stop less than the f/2.8 marked on the lens. The curves continue beyond the clear
openings to the glass edge, as the sheet draws them. At the corner of the 24 × 36 mm frame, 12.1° off the
axis, about 52% of the full beam passes at f/2.9. Distortion there is about +1.1%, close to the patent's curve.

## Sources

- Petri Camera Co., Inc., optical data sheet, F No 2.8, f = 100 mm, undated
  ([petri @ wiki archive](https://w.atwiki.jp/petri/pages/308.html), [sheet](https://img.atwiki.jp/petri/attach/308/1701/img210.jpg)).
- Petri Camera Co., Inc., [JP S46-6144 B](https://img.atwiki.jp/petri/attach/13/10/JPB_1971006144.pdf), Kunio Shimada, published 16 February 1971.
- Petri, [_Petri FT_ instruction book](https://www.pacificrimcamera.com/rl/03017/03017.pdf), p. 31.
- Petri, [accessory guide](https://cameramanuals.org/lenses/petri_accessories.pdf), pp. 2 and 9.
- Petri, [price list, 1971](https://www.pacificrimcamera.com/rl/02972/02972.pdf), p. 2.
- petri @ wiki, [C.C Auto 100 mm f/2.8](https://w.atwiki.jp/petri/pages/245.html), photographs of No. 471010.

# PETRI 55mm f/1.4 (Handa 2014)

## Source Reference and Design Identification

**Source:** _レンズ計算で見るペトリのレンズ_ (Petri lenses seen through lens calculation), petri @ ウィキ, “55mm F1.4” table\
**Data after:** Yoshiro Handa (半田善朗), former Petri engineer\
**Manufacturer:** Petri\
**Source dated:** 9 December 2014, last update

The unnamed editor transcribed the prescription from data supplied by Handa. The source gives the lens simply as
“55mm F1.4.” [Petri lens table][table]

The twelve glass-surface vertices agree with the section in Petri’s FA-1 booklet to 0.11 mm RMS, with a maximum
difference of 0.24 mm. Both show seven elements in five groups with a cemented pair on either side of the stop.
The FT and FA-1 manuals each list a seven-element, five-group 55 mm f/1.4 with a 55 mm filter. Petri’s accessory
guide lists the lens as an automatic version, and the FA-1 manual describes a 55 mm Electric Eye standard lens. Whether the 1967 C.C. Auto and the later EE lens for the FA-1
share this prescription remains unresolved. [FA-1 booklet][booklet] · [FT manual][ft] ·
[FA-1 manual][fa1] · [Petri accessory guide][accessories]

M42 MOUNT SPIRAL dates the C.C. Auto to 1967 and credits its design to Kunio Shimada (島田邦夫), citing the Petri wiki
and an interview with a former employee. It reports six aperture blades for the C.C. Auto. The blog’s section is
traced from the FA-1 booklet. [M42 MOUNT SPIRAL][spiral]
The FA-1 manual gives no blade count for the EE version. [FA-1 manual][fa1]

## Reconstruction Status

- **Values printed in the table.** The heading gives 55 mm and f/1.4. The table gives the radii, axial thicknesses
  and air spaces, glass names, stop position and 37.9738 mm back focus. The accompanying full-aperture plots cover
  incident angles from 0° to 20°.
- **Values chosen by the editor.** The editor says the radii and thicknesses follow Handa’s data and the editor
  selected the lens diameters, so the published drawings differ from the real lenses.
- **Values added to the model.** The d-line indices and Abbe numbers come from Sumita’s catalog data for the listed
  glasses. The clear radii were measured on the FA-1 booklet section. The aperture radius is calculated for f/1.4,
  and the f-stop list follows the f/1.4 column and shared stops in the FA-1 manual’s depth-of-field table.
  [Petri lens table][table] · [FA-1 booklet][booklet] · [FA-1 depth-of-field table][stops]

The prescription traces to an effective focal length of 56.61 mm at the nominal f/1.4 setting. Its paraxial back
focus is 37.9713 mm, 0.0025 mm shorter than the listed image-plane spacing. A chief ray at about 21.3° reaches the
corner of a 24 × 36 mm frame. At f/1.4, about 24% of the sampled pupil passes the rims at that field angle.

## Optical Architecture

The design is a modified double Gauss with two net-negative cemented groups flanking the central stop. The front
half starts with a positive meniscus. Behind the rear doublet, two separate positive elements supply the rear
converging power. The refracting surfaces are spherical or plane.

## Element-by-Element Analysis

The focal lengths in the table describe each thick element in air.

| Element | Listed glass |      nd |   νd | Focal length | Role                                                                                                                |
| ------- | ------------ | ------: | ---: | -----------: | ------------------------------------------------------------------------------------------------------------------- |
| L1      | BASF8        | 1.72342 | 38.0 |    +90.29 mm | The positive front meniscus begins converging the incoming beam.                                                    |
| L2      | LAK13        | 1.69350 | 53.4 |    +40.49 mm | The plano-convex crown supplies the positive power of the front doublet.                                            |
| L3      | SF2          | 1.64769 | 33.9 |    −25.60 mm | The plano-concave flint joins L2 at a plane interface and presents a strongly curved negative face toward the stop. |
| L4      | SF15         | 1.69895 | 30.0 |    −23.79 mm | The biconcave flint presents the opposing negative face on the image side of the stop.                              |
| L5      | LAKN12       | 1.73350 | 51.2 |    +36.92 mm | The positive crown mates with L4 and takes most of its own power from its rear surface.                             |
| L6      | LAKN10       | 1.69200 | 50.6 |    +64.26 mm | The positive meniscus supplies the stronger share of the final two elements’ converging power.                      |
| L7      | LAK13        | 1.69350 | 53.4 |   +117.17 mm | The weak positive rear singlet has a nearly flat exit face.                                                         |

## Glass Selection

The two doublets pair negative flints with higher-Abbe positive crowns. The positive BASF8 front meniscus is a
barium dense flint, and the two positive rear singlets use lanthanum crowns.

The model takes the dispersion of BASF8, LAK13, SF15, LAKN12 and LAKN10 from Sumita’s catalog and that of SF2 from
Schott’s.

## Focus

The table gives one set of spacings and the model traces it at infinity. Petri’s FA-1 manual describes manual
focusing and gives depth-of-field figures down to 0.6 m for the standard lenses.
[FA-1 depth-of-field table][stops]

Petri’s accessory guide gives a minimum focus distance of two feet for the automatic 55 mm f/1.4.
[Petri accessory guide][accessories]

## Sources

- [Petri @ ウィキ, “55mm F1.4” table, last updated 9 December 2014][table]
- [Petri FA-1 booklet, section on scan page 3][booklet]
- [Petri FA-1 instruction manual, specifications and depth-of-field table][fa1]
- [Petri FT instruction book, major specifications][ft]
- [Petri interchangeable lens and accessory guide, lens specifications][accessories]
- [M42 MOUNT SPIRAL, account of the C.C. Auto 55mm f/1.4][spiral]

[table]: https://w.atwiki.jp/petri/pages/243.html
[booklet]: https://www.cameramanuals.org/petri_pdf/petri_fa-1-booklet.pdf#page=3
[fa1]: https://www.cameramanuals.org/petri_pdf/petri_fa-1.pdf#page=4
[stops]: https://www.cameramanuals.org/petri_pdf/petri_fa-1.pdf#page=24
[ft]: https://www.cameramanuals.org/petri_pdf/petri_ft.pdf#page=4
[accessories]: https://cameramanuals.org/lenses/petri_accessories.pdf#page=9
[spiral]: https://spiral-m42.blogspot.com/2017/06/petri-camera-co-high-speed-petri-part-5.html

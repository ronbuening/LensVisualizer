# Lens Mount SVG Specifications

Generated from `src/mounts/*.mount.ts` (schema version 1.3).
**Refreshed on `main` after every merge; do not edit or commit this file.** Preview a branch's version with `npm run generate:mount-svgs`, then `npm run reports:diff`.
Coordinate convention: z = 0 at flange datum; +z toward lens; 0° at 12 o'clock as viewed from the camera front; clockwise positive.

## Methodology

All angles are stored in the camera-front world frame; the lens-rear view applies the mirror θ → (360 − θ) mod 360 at render time and never writes mirrored angles back. The transform is validated against the Nikon F mounting index (left-to-right reflection) in the mount test suite. 1 SVG user unit = 1 mm; each viewBox is the feature bounding box plus a 0.1 margin, rounded outward to whole mm; coordinates are rounded to 3 decimals so regeneration is byte-stable.

## MVP Policy

Headline dimensions (flange focal distance, throat, mechanism) are sourced; fine angular geometry is photo-scaled and drawn as labeled placeholders rather than guessed. Evolved mounts keep an invariant base profile plus named variant overlays; geometry is never averaged across eras.

## Coverage Matrix

| Mount | Mechanism | Flange focal distance | Throat | MVP status | Profiles |
|---|---|---|---|---|---|
| [`bronica-etr`](#bronica-etr--zenza-bronica-etr) | bayonet | 69 mm | unknown mm | `renderable` | 1 |
| [`bronica-gs`](#bronica-gs--zenza-bronica-gs) | bayonet | 85 mm | unknown mm | `renderable` | 1 |
| [`bronica-sq`](#bronica-sq--zenza-bronica-sq) | bayonet | 85 mm | unknown mm | `renderable` | 1 |
| [`canon-ef`](#canon-ef--canon-ef) | bayonet | 44 mm | 54 mm | `mvp_complete` | 1 |
| [`canon-ef-m`](#canon-ef-m--canon-ef-m) | bayonet | 18 mm | 47 mm | `mvp_complete` | 1 |
| [`canon-ef-s`](#canon-ef-s--canon-ef-s) | bayonet | 44 mm | 54 mm | `mvp_complete` | 1 |
| [`canon-fd`](#canon-fd--canon-fd) | breech_lock | 42 mm | 48 mm | `mvp_complete` | 1 |
| [`canon-fl`](#canon-fl--canon-fl) | breech_lock | 42 mm | 48 mm | `renderable` | 1 |
| [`canon-rf`](#canon-rf--canon-rf) | bayonet | 20 mm | 54 mm | `mvp_complete` | 1 |
| [`contax-rf`](#contax-rf--contax-rf) | hybrid | 34.85 mm | 36 mm | `renderable` | 3 |
| [`contax-yashica`](#contax-yashica--contax-yashica) | bayonet | 45.5 mm | 48 mm | `renderable` | 3 |
| [`exakta`](#exakta--exakta) | bayonet | 44.7 mm | 33.8 mm | `renderable` | 7 |
| [`fixed-lens-camera`](#fixed-lens-camera--fixed-lens-camera) | fixed_lens | 0 mm | 28 mm | `not_applicable` | 1 |
| [`four-thirds`](#four-thirds--four-thirds) | bayonet | 38.67 mm | 44 mm | `mvp_complete` | 1 |
| [`fujifilm-g`](#fujifilm-g--fujifilm-g) | bayonet | 26.7 mm | 65 mm | `mvp_complete` | 1 |
| [`fujifilm-x`](#fujifilm-x--fujifilm-x) | bayonet | 17.7 mm | 44 mm | `mvp_complete` | 1 |
| [`hasselblad-h`](#hasselblad-h--hasselblad-h) | bayonet | 61.63 mm | 67.5 mm | `renderable` | 1 |
| [`hasselblad-v`](#hasselblad-v--hasselblad-v) | bayonet | 74.9 mm | 69 mm | `renderable` | 2 |
| [`hasselblad-xcd`](#hasselblad-xcd--hasselblad-xcd) | bayonet | 18.14 mm | 61 mm | `renderable` | 1 |
| [`l-mount`](#l-mount--l-mount) | bayonet | 20 mm | 51.6 mm | `mvp_complete` | 1 |
| [`leica-ltm`](#leica-ltm--leica-ltm-m39) | threaded | 28.8 mm | 39 mm | `mvp_complete` | 1 |
| [`leica-m`](#leica-m--leica-m) | bayonet | 27.8 mm | 44 mm | `mvp_complete` | 2 |
| [`leica-r`](#leica-r--leica-r) | bayonet | 47 mm | 49 mm | `renderable` | 6 |
| [`m42`](#m42--m42) | threaded | 45.46 mm | 42 mm | `mvp_complete` | 1 |
| [`micro-four-thirds`](#micro-four-thirds--micro-four-thirds) | bayonet | 19.25 mm | 38 mm | `mvp_complete` | 1 |
| [`minolta-sr`](#minolta-sr--minolta-sr) | bayonet | 43.5 mm | 44.97 mm | `renderable` | 4 |
| [`nikon-1`](#nikon-1--nikon-1) | bayonet | 17 mm | 40 mm | `mvp_complete` | 1 |
| [`nikon-f`](#nikon-f--nikon-f) | bayonet | 46.5 mm | 44 mm | `mvp_complete` | 6 |
| [`nikon-s`](#nikon-s--nikon-s) | hybrid | 34.85 mm | 36.5 mm | `renderable` | 3 |
| [`nikon-z`](#nikon-z--nikon-z) | bayonet | 16 mm | 55 mm | `mvp_complete` | 1 |
| [`olympus-om`](#olympus-om--olympus-om) | bayonet | 46 mm | 47 mm | `mvp_complete` | 1 |
| [`pentax-110`](#pentax-110--pentax-110) | bayonet | 27 mm | 20.6 mm | `renderable` | 1 |
| [`pentax-645`](#pentax-645--pentax-645) | bayonet | 70.87 mm | 61.2 mm | `renderable` | 4 |
| [`pentax-67`](#pentax-67--pentax-67) | bayonet | 84.95 mm | 72 mm | `renderable` | 1 |
| [`pentax-k`](#pentax-k--pentax-k) | bayonet | 45.46 mm | 44 mm | `mvp_complete` | 7 |
| [`samsung-nx`](#samsung-nx--samsung-nx) | bayonet | 25.5 mm | 42 mm | `renderable` | 1 |
| [`sigma-sa`](#sigma-sa--sigma-sa) | bayonet | 44 mm | 44.4 mm | `renderable` | 3 |
| [`sony-a`](#sony-a--sony-a) | bayonet | 44.5 mm | 49.7 mm | `mvp_complete` | 1 |
| [`sony-fe`](#sony-fe--sony-e) | bayonet | 18 mm | 46.1 mm | `mvp_complete` | 1 |
| [`zeiss-contarex`](#zeiss-contarex--zeiss-contarex) | bayonet | 46 mm | 46 mm | `renderable` | 1 |

## Mount Sections

### `bronica-etr` — Zenza Bronica ETR

| Field | Value |
|---|---|
| Mount ID | `bronica-etr` |
| Display label | Zenza Bronica ETR |
| Project note | Bronica ETR 6x4.5 medium-format SLR mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `bronica-etr/base` |
| Selected MVP profile | `bronica-etr/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `bronica-etr/base` | base | Bronica ETR / ETRS / ETRSi 6x4.5 leaf-shutter lenses and bodies | four-claw bayonet; spring-loaded lock pin and fixed stop pin; two shutter drive pins on a rotating body ring; six electrical contact pins in two groups of three | separate mechanical aperture coupling (aperture values are passed through the contacts) | the ETRSi repair manual says the ETRS body mount ring is not interchangeable with the ETRSi ring (two holes are 2.3 mm against 2.0 mm); no source shows a difference in the lens-facing geometry, so no variant profile is drawn |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 69 (`service_manual`) | mm |
| Nominal throat diameter | unknown (`unknown`) | mm |
| Effective clear aperture | unknown (`unknown`) | mm |
| Camera mount outer diameter | 84 (`photo_scaled`) | mm |
| Lens mount outer diameter | unknown (`unknown`) | mm |
| Contact count | 6 (`secondary`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | counterclockwise (`official`) | — |

#### Figures (selected profile `bronica-etr/base`)

**Camera-side front view** — viewBox `-51 -54 102 105` · 50 elements in 5 layers · hash `11223f5d` ([standalone SVG](mounts/bronica-etr-camera-front.svg))

**Lens-side rear view** — viewBox `-34 -36 68 70` · 50 elements in 5 layers · hash `a58860c8` ([standalone SVG](mounts/bronica-etr-lens-rear.svg))

**Axial / register schematic** — viewBox `-78 -55 87 106` · 10 elements in 2 layers · hash `e7941b62` ([standalone SVG](mounts/bronica-etr-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `bronica-etr/base` | 0° | 0° | 360° | 0 | unknown |
| `body-mount-ring` | mount_ring | `bronica-etr/base` | 0° | 0° | 360° | unknown | 42 |
| `body-slot-1` | bayonet_receiving_slot | `bronica-etr/base` | 45° | 22° | 68° | unknown | unknown |
| `body-slot-2` | bayonet_receiving_slot | `bronica-etr/base` | 136° | 111° | 161° | unknown | unknown |
| `body-slot-3` | bayonet_receiving_slot | `bronica-etr/base` | 224° | 202° | 246° | unknown | unknown |
| `body-slot-4` | bayonet_receiving_slot | `bronica-etr/base` | 315° | 292° | 338° | unknown | unknown |
| `body-index-mark` | index_mark | `bronica-etr/base` | 0° | unknown | unknown | unknown | 42 |
| `body-lock-pin` | lock_pin | `bronica-etr/base` | 121° | unknown | unknown | unknown | unknown |
| `body-stop-pin` | alignment_pin | `bronica-etr/base` | 209° | unknown | unknown | unknown | unknown |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `bronica-etr/base` | 0° | 0° | 360° | 0 | unknown |
| `lens-mount-ring` | lens_mount_ring | `bronica-etr/base` | 0° | 0° | 360° | unknown | unknown |
| `lens-lug-1` | bayonet_lug | `bronica-etr/base` | 45° | 22° | 68° | unknown | unknown |
| `lens-lug-2` | bayonet_lug | `bronica-etr/base` | 136° | 111° | 161° | unknown | unknown |
| `lens-lug-3` | bayonet_lug | `bronica-etr/base` | 224° | 202° | 246° | unknown | unknown |
| `lens-lug-4` | bayonet_lug | `bronica-etr/base` | 315° | 292° | 338° | unknown | unknown |
| `lens-index-mark` | index_mark | `bronica-etr/base` | 0° | unknown | unknown | unknown | unknown |
| `lens-lock-notch` | lock_notch | `bronica-etr/base` | 121° | unknown | unknown | unknown | unknown |
| `lens-stop-pin` | alignment_pin | `bronica-etr/base` | 209° | unknown | unknown | unknown | unknown |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `bronica-etr/base` | 322° | unknown |  |
| body | 2 | `bronica-etr/base` | 330° | unknown |  |
| body | 3 | `bronica-etr/base` | 338° | unknown |  |
| body | 4 | `bronica-etr/base` | 22° | unknown |  |
| body | 5 | `bronica-etr/base` | 30° | unknown |  |
| body | 6 | `bronica-etr/base` | 38° | unknown |  |
| lens | 1 | `bronica-etr/base` | 322° | unknown |  |
| lens | 2 | `bronica-etr/base` | 330° | unknown |  |
| lens | 3 | `bronica-etr/base` | 338° | unknown |  |
| lens | 4 | `bronica-etr/base` | 22° | unknown |  |
| lens | 5 | `bronica-etr/base` | 30° | unknown |  |
| lens | 6 | `bronica-etr/base` | 38° | unknown |  |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `shutter-drive-pin-1` | both | `bronica-etr/base` | fixed pin 21 with retractable pin 22 drives lens connecting pin 11 on the lens shutter drive ring 10 (cocks and trips the leaf shutter) |
| `shutter-drive-pin-2` | both | `bronica-etr/base` | fixed pin 20 drives lens connecting pin 12 on the lens shutter drive ring 10 (cocks and trips the leaf shutter) |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 84 |
| `sensor_film_plane` | -69 | 69.6 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/bronica-etr.mount.ts` (49085 bytes, content hash `4aa58981`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `betr-1` | secondary | “Flange focal distance,” Wikipedia. Accessed 2026-06-06. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `betr-2` | secondary | “Zenza Bronica ETRSi,” Lunar Stage. Accessed 2026-06-06. | [snapshot](https://lunarstage.com/bronica-etrsi/) | 2026-06-06 | medium |
| `betr-p1` | patent | US4063264A, “Means for mounting an interchangeable lens on a single lens reflex camera,” Zenza Bronica Industries, filed 1976-07-26, granted 1977-12-13. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4063264A/en) | 2026-06-06 | medium |
| `betr-p1f` | patent_figure | US4063264A, FIG. 2 (drawing sheet 1 of 3): front view of the camera body. Angles scaled by hand from the figure, 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/ff/03/60/00c9f2bed7855b/US4063264.pdf) | 2026-11-21 | low |
| `betr-sm` | service_manual | Zenza Bronica, ETRSi Repair Manual, March 1990, pp. P-16, P-18 and P-29. | [snapshot](https://www.cameramanuals.org/bronica/bronica_etrsi_repair_manual.pdf) | 2026-11-21 | high |
| `betr-om1` | official | Zenza Bronica ETR instruction manual, specifications and section 7, “Exchanging Lenses.” | [snapshot](https://www.cameramanuals.org/prof_pdf/bronica_etr-scan.pdf) | 2026-11-21 | high |
| `betr-om2` | official | Zenza Bronica ETRSi instruction manual, specifications, p. 22 “Exchanging Lenses,” and p. 39 “Shutter cocking pins” photographs. | [snapshot](https://www.cameramanuals.org/bronica/bronica_etr_si.pdf) | 2026-11-21 | medium |
| `betr-mp` | secondary | “World's Best Cameras,” Bronica ETRS article reprinted from the Fall 1980 issue of Modern Photography (reprint 10M-11/83), Pacific Rim Camera reference library. | [snapshot](https://www.pacificrimcamera.com/rl/02213/02213.pdf) | 2026-11-21 | medium |

#### Open questions

- No dimensioned drawing of the ETR bayonet was found. Claw, lock pin, stop pin and drive pin angles are scaled from US4063264A FIG. 2, which has no stated angles or scale. Claw radii and depth, the length of the lens claws, and the radii of the lock pin, stop pin and drive pins are unknown. The earlier three lugs at 20°, 140° and 260°, the 1.2 mm lug engagement plane and the aperture coupler at 320° had no source and are removed. _(Needs a factory lens-mount drawing or a measured body and lens. Checked: US4063264A, its Japanese counterpart JPS5221036A, connector utility model JPS5850335Y2, the ETRSi repair manual, the ETR and ETRSi owner manuals, and the Modern Photography 1980 reprint. Pass 2 (2026-12-03): US4063264A has no US or foreign family member with other figures (JPS5221036A was granted as JPS6039212B2, same figures); Google Patents searches under Zenza Bronica / ゼンザブロニカ / ZENZABURONIKA with bayonet, mount, connector and shutter-charge terms found no other Bronica mount filing; the ETRSi repair manual was re-read page by page (P-27 operating ring, P-29 mount ring sketches) and shows no claw outline; the Petersen's PHOTOgraphic ETRSi report (Mar. 1989) and Tamron's Japanese ETR, ETRS and ETRSi specification pages give only “four-claw bayonet”; Wikimedia Commons has no open-mount ETR-series photograph. No ETR or ETRS repair manual is freely online (only paid listings of unknown content).)_
- Throat diameter, clear aperture and lens flange diameter have no source; the earlier 54, 64 and 62 mm figures were unsourced stand-ins and are removed. The 84 mm body ring diameter is scaled from an oblique manual photograph and is good to about ±5 mm. _(Measure a body and lens, or find a dimensioned mount drawing. Pass 2: the repair manual's body-back gauge lays a ø80 mm plate on the mount (P-29, Figure 69), which bounds the lens-seating face to lie at least partly inside ø80 mm but states no mount diameter.)_
- The lock rotation angle is not stated anywhere. Comparing the perspective lens view (FIG. 1) with FIG. 2 suggests roughly 30°, too loose to store. The earlier 60° was an unsourced stand-in. _(Measure on a body, or find a manual or drawing that states the angle.)_
- Contact pin angles are scaled from oblique photographs; pin circle radius, pin size and the function of each pin are unknown. The count of six comes from ETRSi-era sources and is not separately confirmed for the 1976 ETR. JPS5850335Y2 describes radially sprung body pins against fixed lens pins but shows four or eight, not six. _(Needs an ETR lens wiring diagram or a measured lens rear.)_
- The nine mount screws have no sourced positions or pitch circle and are not drawn. The repair manual says the ETRS mount ring is not interchangeable with the ETRSi ring and tells them apart by two holes of 2.3 mm or 2.0 mm, without saying what the holes are. _(An ETRS repair manual or parts list would show whether this difference needs separate ETRS and ETRSi profiles. Pass 2: the two P-29 outline sketches draw 12 holes on the ETRSi ring and 14 on the ETRS ring (two more near the bottom), counting the two marked holes, so the nine screw positions cannot be picked out from them. The marked holes sit at about 119° and 232° from the top of the sketches (about 4 and 7½ o'clock; the manual does not say whether the sketches are drawn from the front); FIG. 2 of US4063264A puts the lock pin at about 121°, but the manual does not say what the holes are. The hole and ring difference is body-internal and no source shows a lens-facing difference, so the base-only profile stands.)_

### `bronica-gs` — Zenza Bronica GS

| Field | Value |
|---|---|
| Mount ID | `bronica-gs` |
| Display label | Zenza Bronica GS |
| Project note | Bronica GS-1 6x7 medium-format SLR mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `bronica-gs/base` |
| Selected MVP profile | `bronica-gs/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `bronica-gs/base` | base | Bronica GS-1 6x7 leaf-shutter lenses and bodies | four-claw bayonet; lens release button; shutter cocking pins on body and lens | — | the claws, the lock and the cocking pins have no sourced position, so they are listed here but not drawn; lens-to-body electrical contacts are expected for the electronically timed shutter but no source consulted gives their count or layout, so none are drawn; the cited Bronica patent is an ETR-era filing and supplies no GS value |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 85 (`secondary`) | mm |
| Nominal throat diameter | unknown (`unknown`) | mm |
| Effective clear aperture | unknown (`unknown`) | mm |
| Camera mount outer diameter | unknown (`unknown`) | mm |
| Lens mount outer diameter | unknown (`unknown`) | mm |
| Contact count | unknown (`unknown`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | counterclockwise (`official`) | — |

#### Figures (selected profile `bronica-gs/base`)

**Camera-side front view** — viewBox `-34 -36 68 70` · 16 elements in 3 layers · hash `381dfa7a` ([standalone SVG](mounts/bronica-gs-camera-front.svg))

**Lens-side rear view** — viewBox `-34 -36 68 70` · 16 elements in 3 layers · hash `8053afe8` ([standalone SVG](mounts/bronica-gs-lens-rear.svg))

**Axial / register schematic** — viewBox `-95 -58 105 112` · 10 elements in 2 layers · hash `3b2d443e` ([standalone SVG](mounts/bronica-gs-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `bronica-gs/base` | 0° | 0° | 360° | 0 | unknown |
| `body-mount-ring` | mount_ring | `bronica-gs/base` | 0° | 0° | 360° | unknown | unknown |
| `body-index-mark` | index_mark | `bronica-gs/base` | 0° | unknown | unknown | unknown | unknown |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `bronica-gs/base` | 0° | 0° | 360° | 0 | unknown |
| `lens-mount-ring` | lens_mount_ring | `bronica-gs/base` | 0° | 0° | 360° | unknown | unknown |
| `lens-index-mark` | index_mark | `bronica-gs/base` | 0° | unknown | unknown | unknown | unknown |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | unknown |
| `sensor_film_plane` | -85 | 88.6 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/bronica-gs.mount.ts` (18180 bytes, content hash `5925c898`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `bgs-1` | secondary | “Flange focal distance,” Wikipedia. Accessed 2026-06-06. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `bgs-2` | secondary | “Bronica GS-1,” Camera-wiki.org. Accessed 2026-06-06. | [snapshot](https://camera-wiki.org/wiki/Bronica_GS1) | 2026-06-06 | medium |
| `bgs-p1` | patent | US4063264A, “Means for mounting an interchangeable lens on a single lens reflex camera,” Zenza Bronica Industries, filed 1976-07-26. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4063264A/en) | 2026-06-06 | low |
| `bgs-om` | official | Zenza Bronica GS-1 instruction manual: specifications, p. 4 “Parts of the Zenza Bronica GS-1,” p. 22 “Exchanging Lenses,” and p. 36 “Cocking pins.” | [snapshot](https://www.cameramanuals.org/bronica/bronica_gs-1.pdf) | 2026-11-21 | high |

#### Open questions

- No source gives the clock positions, spans or radii of the four bayonet claws, the position of the lock, or the positions of the shutter cocking pins, so none of them is drawn; they are recorded in the profile only. The earlier three lugs at 20°, 140° and 260°, lock at 270°, cocking coupler at 40° and aperture coupler at 320° were unsourced and are removed. _(Needs a GS-1 service manual, a factory mount drawing or a measured body and lens. Checked: the GS-1 owner manual and the Modern Photography January 1984 GS-1 reprint. No GS-specific Bronica patent was found. Pass 2 (2026-12-03): Petersen's Photographic, January 1986 (Pacific Rim Camera reprint 04746) and Tamron's Japanese GS-1 specification page state only a four-claw bayonet; no GS-1 repair manual is online (a Photrio thread reports none, and butkus.org and the Pacific Rim Camera library hold none); Wikimedia Commons and camera-wiki have no open-mount GS-1 photograph or lens-rear view. The owner manual's p. 36 “Cocking pins” photograph shows an open body and a lens rear, but both are small oblique halftones: the body leader points to the upper right of the mount, roughly 1 to 2 o'clock, and the pin itself cannot be resolved, so no angle is taken. Google Patents searches (Zenza Bronica / ゼンザブロニカ / ZENZABURONIKA with bayonet, mount and shutter-charge terms) found no Bronica filing after the ETR-era US4063264A family; a J-PlatPat applicant search for GS-era (1981–1984) filings is still open.)_
- No mount diameter is sourced: throat, clear aperture, body ring and lens flange are all unknown, so the figures use the renderer's default size. The earlier 57, 70 and 68 mm figures matched the SQ stand-ins and had no source. The 85 mm register still rests on secondary listings. _(Measure a body and lens, or find a dimensioned mount drawing or repair manual.)_
- The lens-to-body electrical contacts are not documented in any source consulted: their count, layout and functions are unknown and none is drawn. Whether the GS mount has any mechanical aperture coupling is also unconfirmed. _(Needs a clear photograph of a PG lens rear and GS-1 body mount from a citable source, or a wiring diagram. Pass 2: the GS-1 reports in Modern Photography (Jan. 1984) and Petersen's Photographic (Jan. 1986) describe the finder and film-back contacts but not the lens contacts; the one dealer listing that could be opened showed the lens mounted.)_
- The lock rotation angle and the mount screw count and positions are unknown; the earlier 60° and four screws were unsourced stand-ins and are removed. _(Measure on a body, or find a GS-1 repair manual. Pass 2: none is freely online.)_

### `bronica-sq` — Zenza Bronica SQ

| Field | Value |
|---|---|
| Mount ID | `bronica-sq` |
| Display label | Zenza Bronica SQ |
| Project note | Bronica SQ 6x6 medium-format SLR mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `bronica-sq/base` |
| Selected MVP profile | `bronica-sq/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `bronica-sq/base` | base | Bronica SQ / SQ-A / SQ-Ai 6x6 leaf-shutter lenses and bodies | four-claw bayonet; pivoted lens-release catch; two shutter cocking lugs on a rotating body ring; six electrical contacts in two groups of three at the top of the mount | separate mechanical aperture coupling (three of the six contacts carry the f-stop) | sources cover the SQ (1980) and SQ-A (1982); SQ-Ai and SQ-B bodies were not separately checked; the cited Bronica patent is an ETR-era filing and supplies no SQ value |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 85 (`secondary`) | mm |
| Nominal throat diameter | unknown (`unknown`) | mm |
| Effective clear aperture | unknown (`unknown`) | mm |
| Camera mount outer diameter | 76 (`conflicting`) | mm |
| Lens mount outer diameter | unknown (`unknown`) | mm |
| Contact count | 6 (`secondary`) | count |
| Lock rotation | 20 (`secondary`) | deg |
| Lock direction | counterclockwise (`official`) | — |

#### Figures (selected profile `bronica-sq/base`)

**Camera-side front view** — viewBox `-46 -49 92 95` · 38 elements in 5 layers · hash `ba41ff88` ([standalone SVG](mounts/bronica-sq-camera-front.svg))

**Lens-side rear view** — viewBox `-34 -36 68 70` · 38 elements in 5 layers · hash `fe74793b` ([standalone SVG](mounts/bronica-sq-lens-rear.svg))

**Axial / register schematic** — viewBox `-94 -52 103 100` · 10 elements in 2 layers · hash `f82b6d84` ([standalone SVG](mounts/bronica-sq-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `bronica-sq/base` | 0° | 0° | 360° | 0 | unknown |
| `body-mount-ring` | mount_ring | `bronica-sq/base` | 0° | 0° | 360° | unknown | 38 |
| `body-index-mark` | index_mark | `bronica-sq/base` | 0° | unknown | unknown | unknown | unknown |
| `body-lock-pin` | lock_pin | `bronica-sq/base` | 135° | unknown | unknown | unknown | unknown |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `bronica-sq/base` | 0° | 0° | 360° | 0 | unknown |
| `lens-mount-ring` | lens_mount_ring | `bronica-sq/base` | 0° | 0° | 360° | unknown | unknown |
| `lens-index-mark` | index_mark | `bronica-sq/base` | 0° | unknown | unknown | unknown | unknown |
| `lens-lock-notch` | lock_notch | `bronica-sq/base` | 135° | unknown | unknown | unknown | unknown |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `bronica-sq/base` | 331° | unknown |  |
| body | 2 | `bronica-sq/base` | 338° | unknown |  |
| body | 3 | `bronica-sq/base` | 346° | unknown |  |
| body | 4 | `bronica-sq/base` | 27° | unknown |  |
| body | 5 | `bronica-sq/base` | 34° | unknown |  |
| body | 6 | `bronica-sq/base` | 42° | unknown |  |
| lens | 1 | `bronica-sq/base` | 331° | unknown |  |
| lens | 2 | `bronica-sq/base` | 338° | unknown |  |
| lens | 3 | `bronica-sq/base` | 346° | unknown |  |
| lens | 4 | `bronica-sq/base` | 27° | unknown |  |
| lens | 5 | `bronica-sq/base` | 34° | unknown |  |
| lens | 6 | `bronica-sq/base` | 42° | unknown |  |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `shutter-cocking-lug-1` | both | `bronica-sq/base` | tensions and trips the leaf shutter in the lens |
| `shutter-cocking-lug-2` | both | `bronica-sq/base` | tensions and trips the leaf shutter in the lens |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 76 |
| `sensor_film_plane` | -85 | 78.6 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/bronica-sq.mount.ts` (38343 bytes, content hash `5539f2e9`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `bsq-1` | secondary | “Flange focal distance,” Wikipedia. Accessed 2026-06-06. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `bsq-2` | secondary | “Bronica SQ,” Camera-wiki.org. Accessed 2026-06-06. | [snapshot](https://camera-wiki.org/wiki/Bronica_SQ-Ai) | 2026-06-06 | medium |
| `bsq-p1` | patent | US4063264A, “Means for mounting an interchangeable lens on a single lens reflex camera,” Zenza Bronica Industries, filed 1976-07-26. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4063264A/en) | 2026-06-06 | low |
| `bsq-om` | official | Zenza Bronica SQ-A instruction manual: specifications, “Exchanging Lenses,” and the “Cocking pin” care note. | [snapshot](https://www.cameramanuals.org/bronica/bronica_sq-a.pdf) | 2026-11-21 | high |
| `bsq-mt` | secondary | Modern Photography “Modern Tests” report on the Bronica SQ (headed “Bronica SQ: Pro 2¼ SLR System”), reprint 5M/11-83, Pacific Rim Camera reference library. Original issue date not printed on the reprint. | [snapshot](https://www.pacificrimcamera.com/rl/01117/01117.pdf) | 2026-11-21 | medium |
| `bsq-pp` | secondary | N. Goldberg and M. A. Frank, lab report on the Bronica SQ-A, Popular Photography, vol. 90, no. 5, May 1983, reprint 10M/12-83, Pacific Rim Camera reference library. | [snapshot](https://www.pacificrimcamera.com/rl/01116/01116.pdf) | 2026-11-21 | medium |
| `bsq-ph1` | field_photo | Fg2, “Bronica SQ M3361.jpg” (Zenza Bronica SQ body with the lens and film back removed and the mirror up), Wikimedia Commons, 2006-05-27, public domain. Accessed 2026-12-03. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/d/d3/Bronica_SQ_M3361.jpg) | 2026-12-03 | medium |
| `bsq-ph2` | field_photo | Fg2, “Bronica SQ M3358.jpg” (Zenza Bronica SQ with a Zenzanon-S 150 mm f/3.5 shown from the lens rear), Wikimedia Commons, 2006-05-26, public domain. Accessed 2026-12-03. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/8/80/Bronica_SQ_M3358.jpg) | 2026-12-03 | low |

#### Open questions

- No source gives the clock positions, spans or radii of the four bayonet claws, so no claw is drawn; the four-claw count is recorded in the profile only. The earlier three lugs at 20°, 140° and 260° were unsourced and are removed. _(Needs an SQ service manual, a factory mount drawing or a measured body and lens. Checked: SQ and SQ-A owner manuals, the SQ-A sales brochure, the Modern Photography SQ report and the Popular Photography SQ-A report. No SQ-specific Bronica patent was found. Pass 2 (2026-12-03): no SQ, SQ-A or SQ-Ai repair manual is online (butkus.org and the Pacific Rim Camera library hold only the ETRSi repair manual; forum threads report none); the Modern Photography SQ-A report (Nov. 1982), the Photomethods SQ-A report (Dec. 1986) and Tamron's Japanese SQ specification page give no claw geometry. The bsq-ph1 photograph shows the chrome ring and its inner lips, but the chrome reflections do not allow the claw ends to be read reliably. Google Patents searches (Zenza Bronica / ゼンザブロニカ / ZENZABURONIKA with bayonet, mount and shutter-charge terms) found only the ETR-era US4063264A / JPS5221036A (JPS6039212B2) family and JPS5850335Y2; a J-PlatPat applicant search for SQ-era (1979–1982) filings is still open.)_
- Mount diameters are unresolved. The only stated figure is “3 in.” for the body mount, while the same report's front photograph scales to about 83 mm against the 92 mm body width. Throat, clear aperture and lens flange diameter have no source; the earlier 57, 70 and 68 mm figures were unsourced stand-ins and are removed. _(Measure a body and lens, or find a dimensioned mount drawing. Pass 2: the square-on bsq-ph1 photograph has no reliable scale in the mount plane (the edges of the body front cannot be located well enough to use the 92 mm body width), so it was not used for diameters.)_
- Cocking lug and release catch positions are clock-face descriptions (about ±15° and ±25°), and their radii are unknown. The rectified SQ lens-rear photograph (bsq-ph2) puts the cocked lens studs at about 118–128° and 294–299°, which supports the 4 and 10 o'clock statement; the first pass's 104° and 286° from the halftone lens-rear view are superseded. In the open-body photograph (bsq-ph1, mirror up, shutter state not known) a body pin stands at about 91° at about 0.79 of the chrome-ring radius, with a green dot at about 71° on the inner rim; it sits inside the lens studs' red travel arcs, so it may be the body cocking lug in the released position, but this is not confirmed and nothing is drawn for it. The 20° lock rotation is the report's “about 20°”; the lens red dot in bsq-ph2 reads about 342° once the lens contacts are registered on the body contacts, which implies a lock turn of about 18°. _(Needs an SQ service drawing or a measured sample. The release catch was not identified in bsq-ph1.)_
- Contact angles are read from the square-on bsq-ph1 photograph (about ±2°); pin circle radius and pin size are unknown, and no source says which of the six contacts carries which signal. In the photograph the pin radius steps outward clockwise within each group, so the pins may sit in straight blocks rather than on one circle. The rectified lens-rear photograph (bsq-ph2) puts the two lens groups about 62° apart against 56° on the body, inside its ±5° error. _(Needs an SQ lens or body wiring diagram, or a measured lens rear.)_
- The eight mount screws are counted on the SQ-A; their positions, pitch circle and size are unknown and they are not drawn. The 85 mm register still rests on secondary listings. _(An SQ repair manual would give both, as the ETRSi manual does for the ETR. Pass 2: bsq-ph1 shows small screw-like recesses near the inner edge of the ring at roughly 110, 141, 161, 217, 245 and 276°, but not all eight could be found or told apart from other holes, so none is drawn; Tamron's Japanese SQ page and the SQ-A reports give no register figure.)_

### `canon-ef` — Canon EF

| Field | Value |
|---|---|
| Mount ID | `canon-ef` |
| Display label | Canon EF |
| Project note | Canon EF SLR mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `canon-ef/base` |
| Selected MVP profile | `canon-ef/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `canon-ef/base` | base | all Canon EF lenses and EOS bodies, 1987–present | three unsymmetrical straight-edged bayonet prongs; locking pin/notch at 9 o'clock; red-dot mounting index; electrical contact block at the bottom (5–7 o'clock) | all mechanical aperture/AF couplings (vs the prior FD breech-lock system) | original seven contacts grew to eight on later lenses |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 44 (`official`) | mm |
| Nominal throat diameter | 54 (`official`) | mm |
| Effective clear aperture | 54 (`official`) | mm |
| Camera mount outer diameter | 65 (`photo_scaled`) | mm |
| Lens mount outer diameter | 63 (`photo_scaled`) | mm |
| Contact count | 8 (`secondary`) | count |
| Lock rotation | 60 (`photo_scaled`) | deg |
| Lock direction | clockwise (`secondary`) | — |

#### Figures (selected profile `canon-ef/base`)

**Camera-side front view** — viewBox `-40 -42 80 82` · 54 elements in 4 layers · hash `fa292b81` ([standalone SVG](mounts/canon-ef-camera-front.svg))

**Lens-side rear view** — viewBox `-38 -40 76 78` · 46 elements in 4 layers · hash `d7291545` ([standalone SVG](mounts/canon-ef-lens-rear.svg))

**Axial / register schematic** — viewBox `-51 -44 60 84` · 14 elements in 2 layers · hash `c9102df1` ([standalone SVG](mounts/canon-ef-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `canon-ef/base` | 0° | 0° | 360° | 0 | 27 |
| `body-mount-ring` | mount_ring | `canon-ef/base` | 0° | 0° | 360° | 27 | 32.5 |
| `body-slot-1` | bayonet_receiving_slot | `canon-ef/base` | 30° | 6° | 54° | 27 | 30 |
| `body-slot-2` | bayonet_receiving_slot | `canon-ef/base` | 150° | 128° | 172° | 27 | 30 |
| `body-slot-3` | bayonet_receiving_slot | `canon-ef/base` | 292° | 272° | 312° | 27 | 30 |
| `body-index-mark` | index_mark | `canon-ef/base` | 0° | unknown | unknown | unknown | 33 |
| `body-lock-pin` | lock_pin | `canon-ef/base` | 270° | unknown | unknown | unknown | 28 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `canon-ef/base` | 0° | 0° | 360° | 0 | 26 |
| `lens-mount-ring` | lens_mount_ring | `canon-ef/base` | 0° | 0° | 360° | 26 | 31.5 |
| `lens-lug-1` | bayonet_lug | `canon-ef/base` | 30° | 6° | 54° | 27 | 30 |
| `lens-lug-2` | bayonet_lug | `canon-ef/base` | 150° | 128° | 172° | 27 | 30 |
| `lens-lug-3` | bayonet_lug | `canon-ef/base` | 292° | 272° | 312° | 27 | 30 |
| `lens-index-mark` | index_mark | `canon-ef/base` | 0° | unknown | unknown | unknown | 30 |
| `lens-lock-notch` | lock_notch | `canon-ef/base` | 270° | unknown | unknown | unknown | 28 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `canon-ef/base` | 152° | 25 | VBAT |
| body | 2 | `canon-ef/base` | 160° | 25 | P-GND |
| body | 3 | `canon-ef/base` | 168° | 25 | VDD |
| body | 4 | `canon-ef/base` | 176° | 25 | DCL |
| body | 5 | `canon-ef/base` | 184° | 25 | DLC |
| body | 6 | `canon-ef/base` | 192° | 25 | LCLK |
| body | 7 | `canon-ef/base` | 200° | 25 | D-GND |
| body | 8 | `canon-ef/base` | 208° | 25 | COM (added on later lenses) |
| lens | 1 | `canon-ef/base` | 152° | 25 | VBAT |
| lens | 2 | `canon-ef/base` | 160° | 25 | P-GND |
| lens | 3 | `canon-ef/base` | 168° | 25 | VDD |
| lens | 4 | `canon-ef/base` | 176° | 25 | DCL |
| lens | 5 | `canon-ef/base` | 184° | 25 | DLC |
| lens | 6 | `canon-ef/base` | 192° | 25 | LCLK |
| lens | 7 | `canon-ef/base` | 200° | 25 | D-GND |
| lens | 8 | `canon-ef/base` | 208° | 25 | COM (added on later lenses) |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 65 |
| `bayonet_lug_engagement` | 1.2 | 60 |
| `electrical_contact_plane` | 0.5 | 50 |
| `sensor_film_plane` | -44 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/canon-ef.mount.ts` (39164 bytes, content hash `0b9dc789`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `ef-official-1` | official | Canon, “EOS R System White Paper,” EOS system history section. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20251117083223/http://downloads.canon.com/nw/camera/misc-pages/eos-r/pdf/canon_eos_r_white_paper.pdf) | 2025-11-17 | high |
| `ef-1` | secondary | “Canon EF lens mount,” Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20260604022746/https://en.wikipedia.org/wiki/Canon_EF_lens_mount) | 2026-06-04 | high |
| `ef-2` | secondary | “Lens Mounts: Canon EF,” JAPB (japb.net). Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20260521090927/https://japb.net/theory/lensmounts/canon-ef/) | 2026-05-21 | medium |
| `ef-p1` | patent | JPS62195633A, Canon EF-era bayonet/contact connector family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/JPS62195633A/en) | 2026-06-06 | low |
| `ef-p2` | patent | US4999659A, Canon EF-era camera/lens connector patent. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4999659A/en) | 2026-06-06 | low |

#### Open questions

- The EF interface began with seven contacts; an eighth was added on later lenses. contactCount records the modern eight-contact set. _(Model per-lens contact counts if a generation selector is added.)_
- Per-prong angular spans and per-contact clock positions are photo-scaled within the documented bands (lock at 9 o'clock, contacts 5–7 o'clock); the mounting-index clock position is photo-scaled. _(Upgrade to an official Canon EF mount drawing or measured sample.)_

### `canon-ef-m` — Canon EF-M

| Field | Value |
|---|---|
| Mount ID | `canon-ef-m` |
| Display label | Canon EF-M |
| Project note | Canon EF-M APS-C mirrorless mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `canon-ef-m/base` |
| Selected MVP profile | `canon-ef-m/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `canon-ef-m/base` | base | Canon EOS M / EF-M lenses and bodies, 2012–2023 | short-register APS-C mirrorless bayonet; three bayonet pawls; nine-contact electrical interface; lock pin/notch and mounting index | all mechanical aperture/AF couplings | 47 mm throat and 18 mm register vs EF/EF-S 54 mm and 44 mm |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 18 (`secondary`) | mm |
| Nominal throat diameter | 47 (`secondary`) | mm |
| Effective clear aperture | 47 (`secondary`) | mm |
| Camera mount outer diameter | 56 (`patent`) | mm |
| Lens mount outer diameter | 54 (`patent`) | mm |
| Contact count | 9 (`secondary`) | count |
| Lock rotation | 60 (`patent`) | deg |
| Lock direction | clockwise (`secondary`) | — |

#### Figures (selected profile `canon-ef-m/base`)

**Camera-side front view** — viewBox `-35 -36 70 71` · 54 elements in 4 layers · hash `045aec3d` ([standalone SVG](mounts/canon-ef-m-camera-front.svg))

**Lens-side rear view** — viewBox `-34 -35 68 69` · 48 elements in 4 layers · hash `5ecbfd23` ([standalone SVG](mounts/canon-ef-m-lens-rear.svg))

**Axial / register schematic** — viewBox `-24 -38 32 72` · 14 elements in 2 layers · hash `e63b191a` ([standalone SVG](mounts/canon-ef-m-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `canon-ef-m/base` | 0° | 0° | 360° | 0 | 23.5 |
| `body-mount-ring` | mount_ring | `canon-ef-m/base` | 0° | 0° | 360° | 23.5 | 28 |
| `body-slot-1` | bayonet_receiving_slot | `canon-ef-m/base` | 32° | 11° | 53° | 23.5 | 26 |
| `body-slot-2` | bayonet_receiving_slot | `canon-ef-m/base` | 150° | 129° | 171° | 23.5 | 26 |
| `body-slot-3` | bayonet_receiving_slot | `canon-ef-m/base` | 292° | 271° | 313° | 23.5 | 26 |
| `body-index-mark` | index_mark | `canon-ef-m/base` | 0° | unknown | unknown | unknown | 28.5 |
| `body-lock-pin` | lock_pin | `canon-ef-m/base` | 270° | unknown | unknown | unknown | 24.5 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `canon-ef-m/base` | 0° | 0° | 360° | 0 | 22.5 |
| `lens-mount-ring` | lens_mount_ring | `canon-ef-m/base` | 0° | 0° | 360° | 22.5 | 27 |
| `lens-lug-1` | bayonet_lug | `canon-ef-m/base` | 32° | 11° | 53° | 23.5 | 26 |
| `lens-lug-2` | bayonet_lug | `canon-ef-m/base` | 150° | 129° | 171° | 23.5 | 26 |
| `lens-lug-3` | bayonet_lug | `canon-ef-m/base` | 292° | 271° | 313° | 23.5 | 26 |
| `lens-index-mark` | index_mark | `canon-ef-m/base` | 0° | unknown | unknown | unknown | 27.5 |
| `lens-lock-notch` | lock_notch | `canon-ef-m/base` | 270° | unknown | unknown | unknown | 24.5 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `canon-ef-m/base` | 154° | 21.5 |  |
| body | 2 | `canon-ef-m/base` | 160° | 21.5 |  |
| body | 3 | `canon-ef-m/base` | 166° | 21.5 |  |
| body | 4 | `canon-ef-m/base` | 172° | 21.5 |  |
| body | 5 | `canon-ef-m/base` | 178° | 21.5 |  |
| body | 6 | `canon-ef-m/base` | 184° | 21.5 |  |
| body | 7 | `canon-ef-m/base` | 190° | 21.5 |  |
| body | 8 | `canon-ef-m/base` | 196° | 21.5 |  |
| body | 9 | `canon-ef-m/base` | 202° | 21.5 |  |
| lens | 1 | `canon-ef-m/base` | 154° | 21.5 |  |
| lens | 2 | `canon-ef-m/base` | 160° | 21.5 |  |
| lens | 3 | `canon-ef-m/base` | 166° | 21.5 |  |
| lens | 4 | `canon-ef-m/base` | 172° | 21.5 |  |
| lens | 5 | `canon-ef-m/base` | 178° | 21.5 |  |
| lens | 6 | `canon-ef-m/base` | 184° | 21.5 |  |
| lens | 7 | `canon-ef-m/base` | 190° | 21.5 |  |
| lens | 8 | `canon-ef-m/base` | 196° | 21.5 |  |
| lens | 9 | `canon-ef-m/base` | 202° | 21.5 |  |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 56 |
| `bayonet_lug_engagement` | 1.2 | 51 |
| `electrical_contact_plane` | 0.5 | 43 |
| `sensor_film_plane` | -18 | 28.35 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/canon-ef-m.mount.ts` (46128 bytes, content hash `838778d4`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `efm-1` | secondary | “Canon EF-M lens mount,” Wikipedia. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260513020332/https://en.wikipedia.org/wiki/Canon_EF-M_lens_mount) | 2026-05-13 | medium |
| `efm-p1` | patent | US8830607B2, “Image pickup apparatus capable of interchanging lenses and lens mount therefor.” Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US8830607B2/en) | 2026-06-06 | medium |
| `efm-p2` | patent | US9638987B2, “Camera and camera accessory.” Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US9638987B2/en) | 2026-06-06 | medium |

#### Open questions

- EF-M bayonet span, screw PCD, lock/index clock positions, and per-contact pitch are photo-scaled from public photos/patent figures rather than production drawings. _(Upgrade to an official Canon EF-M mount drawing or measured sample.)_

### `canon-ef-s` — Canon EF-S

| Field | Value |
|---|---|
| Mount ID | `canon-ef-s` |
| Display label | Canon EF-S |
| Project note | Canon EF-derived APS-C DSLR mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `canon-ef-s/base` |
| Selected MVP profile | `canon-ef-s/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `canon-ef-s/base` | base | Canon EF-S APS-C DSLR lenses and compatible EOS bodies, 2003–present | EF bayonet/register geometry; white-square EF-S mounting index; rear projection/short-back-focus compatibility guard; EF-family electrical contact block | full-frame EF body compatibility for EF-S lenses | APS-C image circle and shorter permissible rear element clearance vs EF |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 44 (`official`) | mm |
| Nominal throat diameter | 54 (`official`) | mm |
| Effective clear aperture | 54 (`official`) | mm |
| Camera mount outer diameter | 65 (`photo_scaled`) | mm |
| Lens mount outer diameter | 63 (`photo_scaled`) | mm |
| Contact count | 8 (`secondary`) | count |
| Lock rotation | 60 (`photo_scaled`) | deg |
| Lock direction | clockwise (`secondary`) | — |

#### Figures (selected profile `canon-ef-s/base`)

**Camera-side front view** — viewBox `-40 -42 80 82` · 54 elements in 4 layers · hash `7a4f283e` ([standalone SVG](mounts/canon-ef-s-camera-front.svg))

**Lens-side rear view** — viewBox `-39 -40 78 79` · 49 elements in 4 layers · hash `ec7c6d58` ([standalone SVG](mounts/canon-ef-s-lens-rear.svg))

**Axial / register schematic** — viewBox `-51 -44 60 84` · 14 elements in 2 layers · hash `5dc8ef1a` ([standalone SVG](mounts/canon-ef-s-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `canon-ef-s/base` | 0° | 0° | 360° | 0 | 27 |
| `body-mount-ring` | mount_ring | `canon-ef-s/base` | 0° | 0° | 360° | 27 | 32.5 |
| `body-slot-1` | bayonet_receiving_slot | `canon-ef-s/base` | 30° | 8° | 52° | 27 | 29.5 |
| `body-slot-2` | bayonet_receiving_slot | `canon-ef-s/base` | 150° | 128° | 172° | 27 | 29.5 |
| `body-slot-3` | bayonet_receiving_slot | `canon-ef-s/base` | 292° | 270° | 314° | 27 | 29.5 |
| `body-index-mark` | index_mark | `canon-ef-s/base` | 0° | unknown | unknown | unknown | 33 |
| `body-lock-pin` | lock_pin | `canon-ef-s/base` | 270° | unknown | unknown | unknown | 28 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `canon-ef-s/base` | 0° | 0° | 360° | 0 | 26 |
| `lens-mount-ring` | lens_mount_ring | `canon-ef-s/base` | 0° | 0° | 360° | 26 | 31.5 |
| `lens-lug-1` | bayonet_lug | `canon-ef-s/base` | 30° | 8° | 52° | 27 | 29.5 |
| `lens-lug-2` | bayonet_lug | `canon-ef-s/base` | 150° | 128° | 172° | 27 | 29.5 |
| `lens-lug-3` | bayonet_lug | `canon-ef-s/base` | 292° | 270° | 314° | 27 | 29.5 |
| `lens-index-mark` | index_mark | `canon-ef-s/base` | 0° | unknown | unknown | unknown | 32 |
| `lens-lock-notch` | lock_notch | `canon-ef-s/base` | 270° | unknown | unknown | unknown | 28 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `canon-ef-s/base` | 152° | 25 | VBAT |
| body | 2 | `canon-ef-s/base` | 160° | 25 | P-GND |
| body | 3 | `canon-ef-s/base` | 168° | 25 | VDD |
| body | 4 | `canon-ef-s/base` | 176° | 25 | DCL |
| body | 5 | `canon-ef-s/base` | 184° | 25 | DLC |
| body | 6 | `canon-ef-s/base` | 192° | 25 | LCLK |
| body | 7 | `canon-ef-s/base` | 200° | 25 | D-GND |
| body | 8 | `canon-ef-s/base` | 208° | 25 | COM |
| lens | 1 | `canon-ef-s/base` | 152° | 25 | VBAT |
| lens | 2 | `canon-ef-s/base` | 160° | 25 | P-GND |
| lens | 3 | `canon-ef-s/base` | 168° | 25 | VDD |
| lens | 4 | `canon-ef-s/base` | 176° | 25 | DCL |
| lens | 5 | `canon-ef-s/base` | 184° | 25 | DLC |
| lens | 6 | `canon-ef-s/base` | 192° | 25 | LCLK |
| lens | 7 | `canon-ef-s/base` | 200° | 25 | D-GND |
| lens | 8 | `canon-ef-s/base` | 208° | 25 | COM |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 65 |
| `bayonet_lug_engagement` | 1.2 | 60 |
| `electrical_contact_plane` | 0.5 | 50 |
| `sensor_film_plane` | -44 | 28.35 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/canon-ef-s.mount.ts` (43227 bytes, content hash `b97fa3c0`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `efs-official-1` | official | Canon, “EOS R System White Paper,” EOS system history section. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20251117083223/http://downloads.canon.com/nw/camera/misc-pages/eos-r/pdf/canon_eos_r_white_paper.pdf) | 2025-11-17 | high |
| `efs-1` | secondary | “Canon EF-S lens mount,” Wikipedia. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260525113504/https://en.wikipedia.org/wiki/Canon_EF-S_lens_mount) | 2026-05-25 | medium |
| `efs-2` | secondary | “Lens Mounts: Canon EF,” JAPB (japb.net). Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260521090927/https://japb.net/theory/lensmounts/canon-ef/) | 2026-05-21 | medium |
| `efs-p1` | patent | JPS62195633A, Canon camera/lens bayonet and contact connector family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/JPS62195633A/en) | 2026-06-06 | low |
| `efs-p2` | patent | US4999659A, Canon camera accessory/contact connector family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4999659A/en) | 2026-06-06 | low |

#### Open questions

- EF-S shares the EF bayonet/register envelope, but the rear projection and exact white-square/index geometry are not dimensioned by the available sources. _(Upgrade with an official EF-S body/lens mount drawing or measured EF-S sample.)_

### `canon-fd` — Canon FD

| Field | Value |
|---|---|
| Mount ID | `canon-fd` |
| Display label | Canon FD |
| Project note | Canon FD manual-focus SLR breech-lock mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `breech_lock` (lock `breech_collar`) |
| Base profile | `canon-fd/base` |
| Selected MVP profile | `canon-fd/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `canon-fd/base` | base | Canon FD breech-lock lenses and bodies, 1971–1979 | FD/FL breech-lock bayonet; lens-side rotating locking collar; stop-down lever; aperture indicator lever | electrical contacts | adds selected-aperture reporting over the earlier FL interface |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 42 (`secondary`) | mm |
| Nominal throat diameter | 48 (`secondary`) | mm |
| Effective clear aperture | 48 (`secondary`) | mm |
| Camera mount outer diameter | 58 (`photo_scaled`) | mm |
| Lens mount outer diameter | 56 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 90 (`secondary`) | deg |
| Lock direction | clockwise (`secondary`) | — |

#### Figures (selected profile `canon-fd/base`)

**Camera-side front view** — viewBox `-36 -37 72 73` · 38 elements in 4 layers · hash `7d26f453` ([standalone SVG](mounts/canon-fd-camera-front.svg))

**Lens-side rear view** — viewBox `-35 -36 70 71` · 33 elements in 4 layers · hash `b300599e` ([standalone SVG](mounts/canon-fd-lens-rear.svg))

**Axial / register schematic** — viewBox `-49 -40 57 76` · 12 elements in 2 layers · hash `87603fef` ([standalone SVG](mounts/canon-fd-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `canon-fd/base` | 0° | 0° | 360° | 0 | 24 |
| `body-mount-ring` | mount_ring | `canon-fd/base` | 0° | 0° | 360° | 24 | 29 |
| `body-slot-1` | bayonet_receiving_slot | `canon-fd/base` | 30° | 10° | 50° | 24 | 26.5 |
| `body-slot-2` | bayonet_receiving_slot | `canon-fd/base` | 150° | 130° | 170° | 24 | 26.5 |
| `body-slot-3` | bayonet_receiving_slot | `canon-fd/base` | 270° | 250° | 290° | 24 | 26.5 |
| `body-index-mark` | index_mark | `canon-fd/base` | 0° | unknown | unknown | unknown | 29.5 |
| `body-lock-pin` | lock_pin | `canon-fd/base` | 0° | unknown | unknown | unknown | 25 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `canon-fd/base` | 0° | 0° | 360° | 0 | 23 |
| `lens-mount-ring` | lens_mount_ring | `canon-fd/base` | 0° | 0° | 360° | 23 | 28 |
| `lens-lug-1` | bayonet_lug | `canon-fd/base` | 30° | 10° | 50° | 24 | 26.5 |
| `lens-lug-2` | bayonet_lug | `canon-fd/base` | 150° | 130° | 170° | 24 | 26.5 |
| `lens-lug-3` | bayonet_lug | `canon-fd/base` | 270° | 250° | 290° | 24 | 26.5 |
| `lens-index-mark` | index_mark | `canon-fd/base` | 0° | unknown | unknown | unknown | 28.5 |
| `lens-lock-notch` | lock_notch | `canon-fd/base` | 0° | unknown | unknown | unknown | 25 |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `stop-down-lever` | both | `canon-fd/base` | camera stops the aperture down at exposure |
| `aperture-indicator-lever` | both | `canon-fd/base` | reports selected aperture from lens to body |
| `breech-lock-collar` | lens | `canon-fd/base` | clamps the lens to the body without rotating the lens barrel |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 58 |
| `bayonet_lug_engagement` | 1.2 | 53 |
| `sensor_film_plane` | -42 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/canon-fd.mount.ts` (30572 bytes, content hash `0f75e587`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `fd-1` | secondary | “Canon FD lens mount,” Wikipedia. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260513020333/https://en.wikipedia.org/wiki/Canon_FD_lens_mount) | 2026-05-13 | medium |
| `fd-2` | secondary | “Lens mounts: Canon FD,” JAPB (japb.net). Accessed 2026-06-06. | [snapshot](https://japb.net/theory/lensmounts/canon-fd/) | 2026-06-06 | medium |
| `fd-p1` | patent | US3906534A, “Device for mounting and dismounting an interchangeable lens.” Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US3906534A/en) | 2026-06-06 | low |
| `fd-p2` | patent | US4251134A, Canon interchangeable-lens safety/mechanism patent. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4251134A/en) | 2026-06-06 | low |

#### Open questions

- FD/FL breech-lock sector spans, collar ramp details, and lever clock positions are photo-scaled; the patent leads are related mechanism patents, not a full production mount drawing. _(Upgrade to Canon service drawings or measured FD body/lens samples.)_

### `canon-fl` — Canon FL

| Field | Value |
|---|---|
| Mount ID | `canon-fl` |
| Display label | Canon FL |
| Project note | Canon FL manual-focus SLR breech-lock mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `breech_lock` (lock `breech_collar`) |
| Base profile | `canon-fl/base` |
| Selected MVP profile | `canon-fl/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `canon-fl/base` | base | Canon FL breech-lock lenses and bodies (FX, FP, Pellix, FT QL, TL), 1964–1971 | fixed body flange with three outward bayonet lugs; lens-side rotating breech ring with three inward claws; lens guide pin and body notch at 12 o'clock; automatic diaphragm lever | FD aperture-signal lever and full-aperture signal pin; electrical contacts | predecessor to FD on the same 42 mm / 48 mm three-lug body flange |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 42 (`official`) | mm |
| Nominal throat diameter | 48 (`official`) | mm |
| Effective clear aperture | unknown (`unknown`) | mm |
| Camera mount outer diameter | 54 (`photo_scaled`) | mm |
| Lens mount outer diameter | 65 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `canon-fl/base`)

**Camera-side front view** — viewBox `-41 -41 82 82` · 29 elements in 4 layers · hash `44df6909` ([standalone SVG](mounts/canon-fl-camera-front.svg))

**Lens-side rear view** — viewBox `-40 -42 80 82` · 32 elements in 4 layers · hash `90c85e78` ([standalone SVG](mounts/canon-fl-lens-rear.svg))

**Axial / register schematic** — viewBox `-48 -37 54 70` · 10 elements in 2 layers · hash `ac132d99` ([standalone SVG](mounts/canon-fl-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `canon-fl/base` | 0° | 0° | 360° | 0 | 24 |
| `body-mount-ring` | mount_ring | `canon-fl/base` | 0° | 0° | 360° | 24 | 26 |
| `body-lug-1` | bayonet_lug | `canon-fl/base` | 359° | 325° | 33° | 26 | 27 |
| `body-lug-2` | bayonet_lug | `canon-fl/base` | 122.5° | 100.5° | 144.5° | 26 | 27 |
| `body-lug-3` | bayonet_lug | `canon-fl/base` | 237.5° | 215.5° | 259.5° | 26 | 27 |
| `body-index-mark` | index_mark | `canon-fl/base` | 0° | unknown | unknown | unknown | 33.8 |
| `body-positioning-notch` | positioning_notch | `canon-fl/base` | 0° | 357.5° | 2.5° | 24.4 | 27 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `canon-fl/base` | 0° | 0° | 360° | 0 | 23.6 |
| `lens-mount-ring` | lens_mount_ring | `canon-fl/base` | 0° | 0° | 360° | 27.7 | 32.5 |
| `lens-claw-1` | breech_ring_claw | `canon-fl/base` | 67° | 39.5° | 95.5° | 26.5 | 27.7 |
| `lens-claw-2` | breech_ring_claw | `canon-fl/base` | 180° | 149° | 212° | 26.5 | 27.7 |
| `lens-claw-3` | breech_ring_claw | `canon-fl/base` | 292° | 263.5° | 320.5° | 26.5 | 27.7 |
| `lens-index-mark` | index_mark | `canon-fl/base` | 0° | unknown | unknown | unknown | 32.5 |
| `lens-positioning-pin` | alignment_pin | `canon-fl/base` | 0° | unknown | unknown | unknown | 25.7 |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `automatic-diaphragm-lever-lens` | lens | `canon-fl/base` | lens automatic-diaphragm lever: the body lever moves it at exposure to stop the lens down |
| `automatic-diaphragm-lever-body` | body | `canon-fl/base` | body automatic-diaphragm lever: drives the lens lever at exposure |
| `breech-lock-collar` | lens | `canon-fl/base` | clamps the lens to the body without rotating the lens barrel |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 54 |
| `sensor_film_plane` | -42 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/canon-fl.mount.ts` (41855 bytes, content hash `34baebe2`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `fl-1` | secondary | “Canon FL lens mount,” Wikipedia, revision 1330472194 of 2025-12-31. Accessed 2026-06-06; revision re-read 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Canon_FL_lens_mount&oldid=1330472194) | 2026-12-03 | low |
| `fl-o1` | official | Canon Inc., “Canon FX,” Canon Camera Museum, Film Cameras (marketed April 1964), Lens Mount specification. Accessed 2026-11-21. Second copy: Canon's Japanese-language page for the same camera. | [snapshot](https://global.canon/ja/c-museum/product/film49.html) | 2026-11-21 | high |
| `fl-o2` | official | Canon Inc., “Canon F-1,” Canon Camera Museum, Film Cameras (marketed March 1971), Lens Mount specification. Accessed 2026-11-21. Second copy: Canon's Japanese-language page for the same camera. | [snapshot](https://global.canon/ja/c-museum/product/film78.html) | 2026-11-21 | high |
| `fl-m1` | official | Canon Camera Co., Canon FT QL Instructions, “Uses of Lenses: Changing Lenses,” p. 30 (PDF p. 32 of the cameramanuals.org scan). Accessed 2026-11-21. Second copy: ManualsLib, page 30 of 44. | [snapshot](https://www.manualslib.com/manual/3384540/Canon-Ft-Ql.html?page=30) | 2026-11-21 | high |
| `fl-p1` | patent | T. Shirasaki (Canon K.K.), US3906534A, “Device for mounting and dismounting an interchangeable lens,” filed 1973-08-29 (Japanese priority 1972), granted 1975-09-16. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/8c/87/1b/6bcdb04f3d405e/US3906534.pdf) | 2026-11-21 | medium |
| `fl-p1f` | patent_figure | US3906534A, FIG. 2 (drawing sheet 2 of 2): rear end view of the lens with the body mounting washer in section. Undimensioned drawing, scaled for this spec. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/4b/ee/ec/ef91431b848a50/US3906534-drawings-page-3.png) | 2026-11-21 | low |
| `fl-ph1` | secondary | H. W. Robeck, “Rear of Canon FL 28mm Lens and Super-Canomatic Lens R 50mm,” photograph, Wikimedia Commons, 2020-02-09, CC BY-SA 4.0. Accessed 2026-11-21. Second copy: the original file on upload.wikimedia.org. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/f/f0/Rear_of_Canon_FL_28mm_Lens_and_Super-Canomatic_Lens_R_50mm.jpg) | 2026-11-21 | low |
| `fl-ph2` | secondary | E. Lowe (Commons uploader pointnshoot), “Detailed view on middle part of body and mirror of SLR camera Canon FT-QL without lens,” photograph, Wikimedia Commons, taken 2006-10-29, CC BY 2.0. Accessed 2026-12-03. Second copy: the original file on upload.wikimedia.org. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/3/36/Detailed_view_on_middle_part_of_body_and_mirror_of_SLR_camera_Canon_FT-QL_without_lens.jpg) | 2026-12-03 | low |

#### Open questions

- No dimensioned drawing of the FL (or common R/FL/FD) body flange or breech ring was found. Lug, claw, notch and pin angles and radii are scaled from US3906534A FIG. 2, which carries no dimensions and shows an FD-era lens; only the body flange is common with FL by Canon's own statement. The lensless FT QL photograph [fl-ph2] reproduces lugs 2 and 3, the anticlockwise edge of lug 1 and the guide-pin notch on an FL-era body within about 2 degrees, but it is a photograph, so the values stay photo-scaled; the clockwise end of lug 1 is ambiguous on it (about 8 or 24 degrees against 33 on FIG. 2). The FL 28 mm photograph confirms the same wide-plus-two-narrow relief pattern on an FL ring, but only to about ±7 degrees. _(Replace with a Canon service drawing of the FX / FT QL / Pellix mount flange or an FL breech ring, or a calibrated measurement of a body and lens. Searched without result: Canon patents US3906534A, US3051067A, US3081680A and US2826118A, Canon Camera Museum FX, FT QL, FTb and F-1 pages, Canon FT QL instructions, and web searches for FL / FT / Pellix service manuals and dimensioned mount drawings. Pass 2 (2026-12-03): Google Patents searches for Canon Camera Co. 1959 to 1965 mount and automatic-diaphragm patents, and a Japanese search (キヤノン FDマウント FLマウント 寸法 図面 爪 角度 内径48mm), found nothing new; the later Canon FD mount patents citing US3906534A (US4322154A read in full; US4251134A, US4230403A by title) state no dimensions or angles; FT QL, FTb and Pellix service manuals exist only as paid copies (high5cameras.com and similar, not obtained). Lead not open to agents: the Japanese priority of US3906534A, utility model application 1972-103739 (JPS544981Y2), and pre-1971 Canon JP utility models for the Canonflex R and FL breech lock, all on J-PlatPat only.)_
- The ring's lock rotation is not stated by any source. The earlier 90 degree figure was a stand-in and is withdrawn; the scaled lug and claw arcs would give full overlap after roughly 49 to 61 degrees of clockwise ring travel, which is an inference from an undimensioned drawing, not a sourced value. _(Take the ring travel from a service manual or a measured lens on a body.)_
- The lens automatic-diaphragm lever is placed from a single oblique photograph of one FL lens (FL 28 mm) and the body lever from a single lensless FT QL photograph, about 10 degrees apart as photographed. The travel of either lever, the direction of travel, which face of the lens lever the body lever bears on, and any lens-to-lens variation are not sourced. _(Use a Canon FL lens or FX / FT QL body service manual, or the Canon FL automatic diaphragm patent if one can be identified (pass 2 found none on Google Patents).)_
- Lug thickness and the axial position of the claw engagement are unknown. US3906534A says the ring claws come to the rear of the body lugs, so the engagement lies on the camera side of the flange face, but gives no depth. The earlier lug-engagement plane (a stand-in drawn 1.2 mm on the lens side) is withdrawn, and no engagement plane is drawn until its depth is sourced. _(Take lug thickness and claw depth from a service drawing or a measured flange.)_
- Pellix variant not modelled: a Wikipedia footnote [fl-1] says the FL P 38 mm f/2.8 carries a longer index pin that fits a deeper cut-out at the top of the Pellix's lens mount, so the Pellix guide-pin notch is deeper than on other FL bodies. No source gives its depth, and the lens's longer pin is not drawn. _(Find a Pellix mount photograph or service drawing that shows the notch depth, then add a Pellix variant profile.)_
- Values still resting on fl-1 are stand-ins that the cited page does not carry: the 43.3 mm film-plane diameter (the 24 x 36 mm frame diagonal) and the schematic breech-collar marker. The effective clear aperture, earlier a 48 mm stand-in marked secondary, is now unknown: only the 48 mm bore is sourced. Body mount screws are set to unknown: the earlier four-screw 54 mm circle fell on the lug edge and had no source, and the lensless FT QL photograph shows no identifiable screw head on the flange face at its resolution (one dark speck near 249 degrees, 25 mm, is not clearly a screw). _(Source each from a service manual or measured sample, or drop the stand-ins.)_

### `canon-rf` — Canon RF

| Field | Value |
|---|---|
| Mount ID | `canon-rf` |
| Display label | Canon RF |
| Project note | Canon RF mirrorless mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `canon-rf/base` |
| Selected MVP profile | `canon-rf/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `canon-rf/base` | base | all Canon RF lenses and EOS R bodies (full-frame and RF-S), 2018–present | three bayonet tabs; locking pin/notch at 9 o'clock; red-dot mounting index; twelve-contact electrical block at the bottom (5–7 o'clock), tiered | all mechanical couplings (fully electronic) | denser 12-pin interface vs EF's 8 |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 20 (`official`) | mm |
| Nominal throat diameter | 54 (`official`) | mm |
| Effective clear aperture | 54 (`official`) | mm |
| Camera mount outer diameter | 65 (`photo_scaled`) | mm |
| Lens mount outer diameter | 63 (`photo_scaled`) | mm |
| Contact count | 12 (`official`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | unknown (`unknown`) | — |

#### Figures (selected profile `canon-rf/base`)

**Camera-side front view** — viewBox `-40 -42 80 82` · 62 elements in 4 layers · hash `dc858a2c` ([standalone SVG](mounts/canon-rf-camera-front.svg))

**Lens-side rear view** — viewBox `-38 -40 76 78` · 54 elements in 4 layers · hash `9f581cc8` ([standalone SVG](mounts/canon-rf-lens-rear.svg))

**Axial / register schematic** — viewBox `-27 -44 36 84` · 14 elements in 2 layers · hash `e2d76571` ([standalone SVG](mounts/canon-rf-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `canon-rf/base` | 0° | 0° | 360° | 0 | 27 |
| `body-mount-ring` | mount_ring | `canon-rf/base` | 0° | 0° | 360° | 27 | 32.5 |
| `body-slot-1` | bayonet_receiving_slot | `canon-rf/base` | 30° | 8° | 52° | 27 | 30 |
| `body-slot-2` | bayonet_receiving_slot | `canon-rf/base` | 150° | 128° | 172° | 27 | 30 |
| `body-slot-3` | bayonet_receiving_slot | `canon-rf/base` | 292° | 272° | 312° | 27 | 30 |
| `body-index-mark` | index_mark | `canon-rf/base` | 0° | unknown | unknown | unknown | 33 |
| `body-lock-pin` | lock_pin | `canon-rf/base` | 270° | unknown | unknown | unknown | 28 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `canon-rf/base` | 0° | 0° | 360° | 0 | 26 |
| `lens-mount-ring` | lens_mount_ring | `canon-rf/base` | 0° | 0° | 360° | 26 | 31.5 |
| `lens-lug-1` | bayonet_lug | `canon-rf/base` | 30° | 8° | 52° | 27 | 30 |
| `lens-lug-2` | bayonet_lug | `canon-rf/base` | 150° | 128° | 172° | 27 | 30 |
| `lens-lug-3` | bayonet_lug | `canon-rf/base` | 292° | 272° | 312° | 27 | 30 |
| `lens-index-mark` | index_mark | `canon-rf/base` | 0° | unknown | unknown | unknown | 30 |
| `lens-lock-notch` | lock_notch | `canon-rf/base` | 270° | unknown | unknown | unknown | 28 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `canon-rf/base` | 150° | 25 | tiered: deeper bank [rf-2] |
| body | 2 | `canon-rf/base` | 155° | 25 | tiered: deeper bank [rf-2] |
| body | 3 | `canon-rf/base` | 160° | 25 | tiered: deeper bank [rf-2] |
| body | 4 | `canon-rf/base` | 165° | 25 | tiered: deeper bank [rf-2] |
| body | 5 | `canon-rf/base` | 170° | 25 | tiered: deeper bank [rf-2] |
| body | 6 | `canon-rf/base` | 175° | 25 | tiered: deeper bank [rf-2] |
| body | 7 | `canon-rf/base` | 180° | 25 | tiered: deeper bank [rf-2] |
| body | 8 | `canon-rf/base` | 185° | 25 | tiered: deeper bank [rf-2] |
| body | 9 | `canon-rf/base` | 190° | 25 | tiered: shallower bank [rf-2] |
| body | 10 | `canon-rf/base` | 195° | 25 | tiered: shallower bank [rf-2] |
| body | 11 | `canon-rf/base` | 200° | 25 | tiered: shallower bank [rf-2] |
| body | 12 | `canon-rf/base` | 205° | 25 | tiered: shallower bank [rf-2] |
| lens | 1 | `canon-rf/base` | 150° | 25 | tiered: deeper bank [rf-2] |
| lens | 2 | `canon-rf/base` | 155° | 25 | tiered: deeper bank [rf-2] |
| lens | 3 | `canon-rf/base` | 160° | 25 | tiered: deeper bank [rf-2] |
| lens | 4 | `canon-rf/base` | 165° | 25 | tiered: deeper bank [rf-2] |
| lens | 5 | `canon-rf/base` | 170° | 25 | tiered: deeper bank [rf-2] |
| lens | 6 | `canon-rf/base` | 175° | 25 | tiered: deeper bank [rf-2] |
| lens | 7 | `canon-rf/base` | 180° | 25 | tiered: deeper bank [rf-2] |
| lens | 8 | `canon-rf/base` | 185° | 25 | tiered: deeper bank [rf-2] |
| lens | 9 | `canon-rf/base` | 190° | 25 | tiered: shallower bank [rf-2] |
| lens | 10 | `canon-rf/base` | 195° | 25 | tiered: shallower bank [rf-2] |
| lens | 11 | `canon-rf/base` | 200° | 25 | tiered: shallower bank [rf-2] |
| lens | 12 | `canon-rf/base` | 205° | 25 | tiered: shallower bank [rf-2] |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 65 |
| `bayonet_lug_engagement` | 1.2 | 60 |
| `electrical_contact_plane` | 0.5 | 52 |
| `sensor_film_plane` | -20 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/canon-rf.mount.ts` (46547 bytes, content hash `0b5c4722`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `rf-official-1` | official | Canon Latin America, “EOS RP,” RF mount overview. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260307033241/https://www.cla.canon.com/en/p/eos-rp) | 2026-03-07 | high |
| `rf-1` | secondary | “Canon RF mount,” Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20251201213626/https://en.wikipedia.org/wiki/Canon_RF_mount) | 2025-12-01 | high |
| `rf-2` | secondary | “Lens Mounts: Canon RF,” JAPB (japb.net). Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20251207024417/https://japb.net/theory/lensmounts/canon-rf/) | 2025-12-07 | medium |
| `rf-p1` | patent | US10613419B2, Canon RF-era body/accessory mount family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US10613419B2/en) | 2026-06-06 | medium |
| `rf-p2` | patent | US10620509B2, Canon RF-era accessory/contact terminal family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US10620509B2/en) | 2026-06-06 | medium |
| `rf-p3` | patent | US10627704B2, Canon RF-era claw/contact terminal family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US10627704B2/en) | 2026-06-06 | medium |
| `rf-p4` | patent | US10656504B2, Canon RF-era mount/accessory family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US10656504B2/en) | 2026-06-06 | medium |

#### Open questions

- Tab angular spans, the mounting-index clock position, and the lock rotation angle/direction are photo-scaled or undocumented; per-contact clock positions are interpolated within the documented 5–7 o'clock band. _(Upgrade to an official Canon RF mount drawing or measured sample.)_

### `contax-rf` — Contax RF

| Field | Value |
|---|---|
| Mount ID | `contax-rf` |
| Display label | Contax RF |
| Project note | Contax rangefinder double bayonet: an inner bayonet in the body's focusing helicoid for 5 cm lenses and a fixed outer bayonet for all other focal lengths. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `hybrid` (lock `sprung_detent`) |
| Base profile | `contax-rf/base` |
| Selected MVP profile | `contax-rf/outer-bayonet` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `contax-rf/base` | base | Zeiss Ikon Contax I, II, III, IIa and IIIa bodies and the Kiev copies of the pre-war mount | bore of the focusing helicoid (inner bayonet diameter); rotating helicoid ring with the distance scale; fixed outer ring with the depth-of-field scale; 34.85 mm register at the outer bayonet seat and 31.85 mm at the inner seat | electrical contacts; SLR mirror clearance | — |
| `contax-rf/inner-bayonet` | variant | 5 cm (2 inch) lenses, which have no helicoid and focus with the body's | three unequal lip segments (claws) in the helicoid bore, with entry gaps between them; spring catch on the helicoid ring that holds the lens's red-dot projection; red-dot mounting index on the catch spring; three unequal lugs on the lens's rear barrel | outer bayonet lugs and hooks (present on the body but not used by these lenses) | lens turns anti-clockwise, seen from the front, to lock; about 47 deg from the red dot to the catch on the Kiev photograph, against 90 deg for the outer bayonet |
| `contax-rf/outer-bayonet` | variant | all lenses other than 5 cm, which carry their own focusing helicoid | three fixed outward lugs on the outer ring; three inward hooks in the lens skirt; side catch on the lens; red-dot mounting index on the front plate; rear sleeve of the lens whose three prongs turn the body helicoid for rangefinder coupling | inner bayonet as a lens seat (the sleeve prongs still engage its entry gaps) | lens turns 90 deg anti-clockwise, seen from the front, to a stop; a catch on the lens then snaps in |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 34.85 (`secondary`) | mm |
| Nominal throat diameter | 36 (`secondary`) | mm |
| Effective clear aperture | 34.4 (`photo_scaled`) | mm |
| Camera mount outer diameter | 49 (`secondary`) | mm |
| Lens mount outer diameter | 50 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 90 (`official`) | deg |
| Lock direction | counterclockwise (`official`) | — |

#### Figures (selected profile `contax-rf/outer-bayonet`)

**Camera-side front view** — viewBox `-31 -32 62 63` · 26 elements in 3 layers · hash `cd085d77` ([standalone SVG](mounts/contax-rf-camera-front.svg))

**Lens-side rear view** — viewBox `-35 -32 66 63` · 33 elements in 4 layers · hash `192d2016` ([standalone SVG](mounts/contax-rf-lens-rear.svg))

**Axial / register schematic** — viewBox `-41 -34 48 64` · 14 elements in 2 layers · hash `a144def5` ([standalone SVG](mounts/contax-rf-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `contax-rf/base` | 0° | 0° | 360° | 0 | 18 |
| `body-helicoid-ring` | mount_ring | `contax-rf/base` | 0° | 0° | 360° | 18 | 21.6 |
| `body-mount-ring` | mount_ring | `contax-rf/base` | 0° | 0° | 360° | 21.6 | 22.9 |
| `body-slot-1` | bayonet_receiving_slot | `contax-rf/inner-bayonet` | 31° | 0° | 62° | 17.2 | 18 |
| `body-slot-2` | bayonet_receiving_slot | `contax-rf/inner-bayonet` | 144.5° | 107° | 182° | 17.2 | 18 |
| `body-slot-3` | bayonet_receiving_slot | `contax-rf/inner-bayonet` | 260.5° | 232° | 289° | 17.2 | 18 |
| `body-outer-lug-1` | outer_bayonet_lug | `contax-rf/outer-bayonet` | 359° | 331° | 27° | 22.9 | 24.5 |
| `body-outer-lug-2` | outer_bayonet_lug | `contax-rf/outer-bayonet` | 126.5° | 109° | 144° | 22.9 | 24.5 |
| `body-outer-lug-3` | outer_bayonet_lug | `contax-rf/outer-bayonet` | 234.5° | 217° | 252° | 22.9 | 24.5 |
| `body-index-mark` | index_mark | `contax-rf/inner-bayonet` | 71° | unknown | unknown | unknown | 20.3 |
| `body-outer-index-mark` | index_mark | `contax-rf/outer-bayonet` | 69° | unknown | unknown | unknown | 25.7 |
| `body-lock-pin` | lock_pin | `contax-rf/inner-bayonet` | 24.5° | 19° | 30° | 18.7 | 20.3 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `contax-rf/inner-bayonet` | unknown | unknown | unknown | unknown | unknown |
| `lens-lug-1` | bayonet_lug | `contax-rf/inner-bayonet` | 42° | 24° | 60° | 17.2 | 18 |
| `lens-lug-2` | bayonet_lug | `contax-rf/inner-bayonet` | 161° | 143° | 179° | 17.2 | 18 |
| `lens-lug-3` | bayonet_lug | `contax-rf/inner-bayonet` | 281° | 254° | 308.5° | 17.2 | 18 |
| `lens-index-mark` | index_mark | `contax-rf/inner-bayonet` | 71° | unknown | unknown | unknown | 20.3 |
| `lens-lock-notch` | lock_notch | `contax-rf/inner-bayonet` | 24.5° | 19° | 30.5° | 18.7 | 20.3 |
| `lens-outer-throat` | lens_throat | `contax-rf/outer-bayonet` | unknown | unknown | unknown | unknown | unknown |
| `lens-mount-ring` | lens_mount_ring | `contax-rf/outer-bayonet` | 0° | 0° | 360° | 22.9 | 25 |
| `lens-outer-hook-1` | outer_bayonet_hook | `contax-rf/outer-bayonet` | 356° | 318.5° | 34° | 22.9 | 24.5 |
| `lens-outer-hook-2` | outer_bayonet_hook | `contax-rf/outer-bayonet` | 109° | 76.5° | 141.5° | 22.9 | 24.5 |
| `lens-outer-hook-3` | outer_bayonet_hook | `contax-rf/outer-bayonet` | 221° | 184° | 258° | 22.9 | 24.5 |
| `lens-outer-catch` | lens_release_button | `contax-rf/outer-bayonet` | 96° | unknown | unknown | 25.5 | 28.5 |
| `lens-outer-index-mark` | index_mark | `contax-rf/outer-bayonet` | 69° | unknown | unknown | unknown | unknown |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `rangefinder-coupling-prong-1` | lens | `contax-rf/outer-bayonet` | turning the lens's own focusing ring turns the body helicoid through these prongs, and with it the rangefinder cam; a cam inside the lens matches its focal length to the body's 5 cm movement |
| `rangefinder-coupling-prong-2` | lens | `contax-rf/outer-bayonet` | turning the lens's own focusing ring turns the body helicoid through these prongs, and with it the rangefinder cam; a cam inside the lens matches its focal length to the body's 5 cm movement |
| `rangefinder-coupling-prong-3` | lens | `contax-rf/outer-bayonet` | turning the lens's own focusing ring turns the body helicoid through these prongs, and with it the rangefinder cam; a cam inside the lens matches its focal length to the body's 5 cm movement |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 49 |
| `inner_bayonet_seat` | -3 | 36 |
| `bayonet_lug_engagement` | 1.2 | 47 |
| `sensor_film_plane` | -34.85 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/contax-rf.mount.ts` (62705 bytes, content hash `6158be1e`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `crf-1` | secondary | “Flange focal distance,” Wikipedia, revision of 2026-12-01. Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `crf-2` | secondary | Contax rangefinder mount visual references. Accessed 2026-06-06. | [snapshot](unknown) | unknown | low |
| `crf-3` | secondary | “Байонет Contax RF,” Russian Wikipedia, revision of 2025-07-16; its dimensions cite V. Gutskin, “Kreplenie smennykh ob’ektivov,” Sovetskoe Foto, 1981, no. 4, p. 42. Accessed 2026-11-21. | [snapshot](https://ru.wikipedia.org/w/index.php?title=%D0%91%D0%B0%D0%B9%D0%BE%D0%BD%D0%B5%D1%82_Contax_RF&oldid=146423487) | 2026-11-21 | medium |
| `crf-4` | field_photo | Runner1616, “Kiev-Contax mount.jpg,” Wikimedia Commons, 2018-12-23, CC BY-SA 4.0 (captioned “Contax pre-war rangefinder lens mount”). Accessed 2026-11-21. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/c/c6/Kiev-Contax_mount.jpg) | 2026-11-21 | medium |
| `crf-5` | field_photo | “Lens Mounts: Contax / Kiev mount,” JAPB (Just Another Photo Blog), photograph “CKinnermount.jpg,” captioned “Jupiter-8M 53 mm f/2 (Contax / Kiev mount).” Accessed 2026-12-03. | [snapshot](https://japb.net/wp-content/uploads/2022/03/CKinnermount.jpg) | 2026-12-03 | medium |
| `crf-6` | field_photo | “Lens Mounts: Contax / Kiev mount,” JAPB (Just Another Photo Blog), photograph “CKoutermount.jpg,” captioned “Jupiter-9 85 mm f/2 (Lens' upside at 6 o'clock).” Accessed 2026-12-03. | [snapshot](https://japb.net/wp-content/uploads/2022/03/CKoutermount.jpg) | 2026-12-03 | medium |
| `crf-7` | field_photo | “Lens Mounts: Contax / Kiev mount,” JAPB (Just Another Photo Blog), photograph “camera-end-of-mount.jpg,” captioned “Kiev 4M.” Accessed 2026-12-03. | [snapshot](https://japb.net/wp-content/uploads/2022/03/camera-end-of-mount.jpg) | 2026-12-03 | medium |
| `crf-8` | secondary | N. D. Panfilov and A. A. Fomin (comp. and ed.), Kratkii spravochnik fotoliubitelia (Short handbook for the amateur photographer), 3rd ed., Moscow: Iskusstvo, 1985, Table II.1, p. 41; scan in the ImWerden library. Accessed 2026-12-03. | [snapshot](https://imwerden.de/pdf/kratky_spravochnik_fotolyubitelya_1985__ocr.pdf) | 2026-12-03 | medium |
| `crf-m1` | official | Zeiss Ikon, Contax II instruction book (English), section V, “Changing the lenses,” pp. 22–24; scan in M. Butkus’s camera manual library. Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/zeiss_ikon/zeiss_ikon_contax_ii.pdf) | 2026-11-21 | high |
| `crf-m2` | official | Zeiss Ikon, Contax IIa instruction book (English), “Changing the lenses,” pp. 28–29, figs. 36–38; scan in M. Butkus’s camera manual library. Accessed 2026-11-21. | [snapshot](https://cameramanuals.org/zeiss_ikon/zeiss_ikon_contax_iia.pdf) | 2026-11-21 | high |
| `crf-p1` | patent | H. Küppenbender, M. Nowicki, E. Goldberg and A. Mende, “Photographic camera with finder,” US1973213A, filed 1932-02-27 (Germany 1931-04-11), granted 1934-09-11. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/81/23/f8/e94f19bc0ae401/US1973213.pdf) | 2026-11-21 | medium |

#### Open questions

- Every body angle here comes from photographs of Kiev bodies, not from a dimensioned drawing or a Zeiss Ikon body. Lug ends, gap edges, the catch and the red dots are good to about 3 deg at best; a second Kiev photograph [crf-7] agrees on the outer lugs and the outer red dot within 5 deg. _(Replace with a Zeiss Ikon or Arsenal works drawing, a repair manual with a dimensioned mount, or a calibrated measurement of a Contax body. Searched without result: Zeiss Ikon patents (US1973213A has no front view; US2830513A is a later, different mount), Maizenberg's Soviet repair book, GOST 10332-63 (covers other mounts), Zeiss Historica Spring 2012. Pass 2 (2026-12-03): JAPB's Contax/Kiev page (two lens-rear and one body photograph, used here); the 1985 Kratkii spravochnik fotoliubitelia (registers only, no bayonet drawing); a Russian web search for the Sovetskoe Foto 1981 no. 4 article (Gutskin) found no scan.)_
- Lens-side angles come from one Jupiter-8M and one Jupiter-9, both Soviet lenses, read off JAPB's hand-drawn outlines; good to about 4 to 5 deg. The inner lugs are clocked by the lock pin at the body catch, the outer hooks by the caption's statement that the lens's top is at 6 o'clock in the photograph (the sleeve prongs, read the same way, fall within 4 deg of the inner entry gaps). The 50 mm lens flange diameter and the lug engagement plane in the axial view are still the earlier stand-in [crf-2], and no lug or hook thickness is sourced. _(Confirm on a Zeiss Ikon 5 cm Sonnar or Tessar and a Zeiss outer-mount lens, square-on and calibrated. Fig. 38 of the Contax IIa instruction book shows an outer-mount lens rear, but at an angle that cannot be scaled.)_
- The turn that locks a 5 cm lens in the inner bayonet is not stated; the instruction books say only a slight turn. The Kiev photograph gives about 47 deg, from the red dot at 71 deg to the catch at 24.5 deg; the Jupiter-8M lugs, placed with their pin at the red dot, then sit centred in the entry gaps within 4 deg, which supports it. _(Confirm on a body, or from a drawing of the helicoid ring.)_
- The 90 deg turn of the outer bayonet (Contax II book) does not fit the measured hooks. With the hooks where the Jupiter-9 photograph puts them on a locked lens, a turn of about 68 to 73 deg brings every hook clear of the body lugs at insertion, with each body lug inside a hook opening; at 90 deg each hook would overlap the next body lug by about 15 deg. Either the book's 90 deg is a round figure, the caption's clocking is off by about 15 deg (the sleeve prongs argue against that), or Soviet lenses differ from Zeiss ones. The stored lock geometry keeps the stated 90 deg. _(Measure the turn on a Contax body with a Zeiss outer-mount lens, or find a works drawing.)_
- The side catch of an outer-mount lens is now drawn from the Jupiter-9 photograph, but the body feature it engages is not sourced. The pin in the front plate beside the mount, near 47 deg on the Kiev photograph, is not drawn either, because no usable source states its function. _(Find a repair manual or parts drawing for the Contax II or IIa front plate and an outer-mount lens.)_
- The nominal throat was 44 mm; it is now the 36 mm inner bayonet. The 44 mm in general mount tables matches no opening on the photograph, where the bore scales to about 36 mm and the clear opening inside the lip to about 34.4 mm. _(Confirm the bore and lip diameters against a works drawing or a measured body.)_
- Sources disagree on the inner register. Russian Wikipedia gives 31.85 mm (3.00 mm behind the outer seat), and the 1985 Soviet handbook [crf-8] gives 31.85 ± 0.02 mm for the Kiev-4; a Japanese adapter review gives 31.75 mm. 31.85 mm is kept, but both printed figures are for Kiev bodies, not Zeiss Ikon ones. _(Confirm the Zeiss Ikon figure against a Zeiss Ikon drawing or the original Sovetskoe Foto table.)_

### `contax-yashica` — Contax / Yashica

| Field | Value |
|---|---|
| Mount ID | `contax-yashica` |
| Display label | Contax / Yashica |
| Project note | Contax/Yashica manual-focus SLR bayonet mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `contax-yashica/base` |
| Selected MVP profile | `contax-yashica/mm` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `contax-yashica/base` | base | every Contax/Yashica manual-focus SLR body and lens, 1975 to 2005 | three-claw bayonet with three unequal flanges and gaps; the body ring fixed by four screws, with three mount springs; body lock tab on a sprung lens lock lever, and lens claw notch; red-dot index at 12 o'clock; aperture-ring coupling to the body's F-stop connecting ring; maximum-aperture (aperture scale) pin; automatic diaphragm lever | electrical contacts | — |
| `contax-yashica/ae` | variant | AE lenses (1975 onward) and bodies without program modes (for example Contax RTS and RTS II, Yashica FR and FX-3) | — | program coupling pin | aperture-priority and manual exposure only; draws the base geometry unchanged |
| `contax-yashica/mm` | variant | MM lenses (introduced with the Contax 159MM, mid-1980s) on program-capable bodies | program coupling pin on the lens, read by the body's Theta lever outside the bayonet, under a cover on the front cover | — | program exposure modes, in which the body sets the aperture; MM lenses mark the minimum aperture in green; the body stops the diaphragm lever part-way by counting encoder pulses, eight per aperture step, so the lever stroke is equal per stop |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 45.5 (`secondary`) | mm |
| Nominal throat diameter | 48 (`secondary`) | mm |
| Effective clear aperture | 48 (`secondary`) | mm |
| Camera mount outer diameter | 59.5 (`photo_scaled`) | mm |
| Lens mount outer diameter | 56 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 72 (`secondary`) | deg |
| Lock direction | clockwise (`secondary`) | — |

#### Figures (selected profile `contax-yashica/mm`)

**Camera-side front view** — viewBox `-38 -38 76 76` · 40 elements in 4 layers · hash `a0f3e9ed` ([standalone SVG](mounts/contax-yashica-camera-front.svg))

**Lens-side rear view** — viewBox `-35 -36 70 71` · 34 elements in 4 layers · hash `f17bb2d9` ([standalone SVG](mounts/contax-yashica-lens-rear.svg))

**Axial / register schematic** — viewBox `-52 -41 60 78` · 12 elements in 2 layers · hash `a3bac492` ([standalone SVG](mounts/contax-yashica-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `contax-yashica/base` | 0° | 0° | 360° | 0 | 24 |
| `body-mount-ring` | mount_ring | `contax-yashica/base` | 0° | 0° | 360° | 24 | 29.75 |
| `body-slot-1` | bayonet_receiving_slot | `contax-yashica/base` | 347° | 316° | 18° | 22.3 | 24 |
| `body-slot-2` | bayonet_receiving_slot | `contax-yashica/base` | 107° | 67° | 147° | 22.3 | 24 |
| `body-slot-3` | bayonet_receiving_slot | `contax-yashica/base` | 225° | 198° | 252° | 22.3 | 24 |
| `body-index-mark` | index_mark | `contax-yashica/base` | 0° | unknown | unknown | unknown | 30.8 |
| `body-lock-pin` | lock_pin | `contax-yashica/base` | 15° | unknown | unknown | unknown | 22.7 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `contax-yashica/base` | 0° | 0° | 360° | 0 | 23 |
| `lens-mount-ring` | lens_mount_ring | `contax-yashica/base` | 0° | 0° | 360° | 23 | 28 |
| `lens-lug-1` | bayonet_lug | `contax-yashica/base` | 347° | 315° | 19° | 22.3 | 24 |
| `lens-lug-2` | bayonet_lug | `contax-yashica/base` | 107° | 82.5° | 131.5° | 22.3 | 24 |
| `lens-lug-3` | bayonet_lug | `contax-yashica/base` | 225° | 199.5° | 250.5° | 22.3 | 24 |
| `lens-index-mark` | index_mark | `contax-yashica/base` | 0° | unknown | unknown | unknown | 28.5 |
| `lens-lock-notch` | lock_notch | `contax-yashica/base` | 15° | unknown | unknown | unknown | 22.7 |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `aperture-ring-coupling` | both | `contax-yashica/base` | set-aperture input: a lug on the lens aperture ring positions the body's F-stop connecting ring |
| `maximum-aperture-pin` | both | `contax-yashica/base` | aperture scale coupling: tells the body the lens's maximum aperture for the finder aperture display |
| `automatic-diaphragm-lever` | both | `contax-yashica/base` | the body's automatic diaphragm action lever closes the lens diaphragm at exposure |
| `mm-program-coupling` | both | `contax-yashica/mm` | tells a program-capable body that an MM lens is mounted |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 59.5 |
| `bayonet_lug_engagement` | 1.2 | 53 |
| `sensor_film_plane` | -45.5 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/contax-yashica.mount.ts` (47563 bytes, content hash `e0181130`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `cy-1` | secondary | “Flange focal distance,” Wikipedia, revision of 2026-12-01. Accessed 2026-12-03. Second copy: the permanent link to that revision. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `cy-2` | secondary | Contax/Yashica mount visual references. Accessed 2026-06-06. | [snapshot](unknown) | unknown | low |
| `cy-3` | secondary | “Lens mount,” Wikipedia, revision of 2026-11-13. Accessed 2026-11-21. | [snapshot](https://en.wikipedia.org/w/index.php?title=Lens_mount&oldid=1385498741) | 2026-11-21 | medium |
| `cy-4` | secondary | “Contax/Yashica SLRs,” Wikipedia, revision of 2026-10-17, section “Lens mount”. Accessed 2026-11-21. | [snapshot](https://en.wikipedia.org/w/index.php?title=Contax/Yashica_SLRs&oldid=1380717752) | 2026-11-21 | medium |
| `cy-m1` | official | Yashica Co., Ltd., Contax RTS instruction manual, c. 1975 (scan hosted by M. Butkus). Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/contax/contax_rts.pdf) | 2026-11-21 | high |
| `cy-m2` | official | Yashica Co., Ltd., Yashica FR instruction manual, c. 1976 (scan hosted by M. Butkus). Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/yashica_pdf/yashica_fr.pdf) | 2026-11-21 | high |
| `cy-sm1` | service_manual | Contax 159MM Repair Manual, Kyocera, mid-1980s (scan listed on the Contax 139 Resource documents page). Accessed 2026-11-21. | [snapshot](https://drive.google.com/open?id=0B4O3Tuo7UDz3d1o1M29rLU9VZW8) | 2026-11-21 | high |
| `cy-sm2` | service_manual | Contax RTS II Quartz Repair Manual, Yashica Co., Ltd., c. 1982 (scan listed on the Contax 139 Resource documents page). Accessed 2026-11-21. | [snapshot](https://drive.google.com/open?id=0B4O3Tuo7UDz3Vk9uNWJPaE83cHc) | 2026-11-21 | high |
| `cy-sm3` | service_manual | Contax RTS Repair Manual with the Contax RTS Body Assembling Chart, Yashica Co., Ltd., c. 1975 (scan listed on the Contax 139 Resource documents page). Accessed 2026-12-03. | [snapshot](https://drive.google.com/file/d/13PXG6yF5QdU0vrML-MvwJc6zdNWGZhzG/view) | 2026-12-03 | high |
| `cy-sm4` | service_manual | Contax 167MT Assembling Chart, Kyocera Corporation, c. 1986 (scan listed on the Contax 139 Resource documents page). Accessed 2026-12-03. | [snapshot](https://drive.google.com/open?id=111fvpekkwkv5RaZqPQ0b4_uuPbZQY9w4) | 2026-12-03 | high |
| `cy-sm5` | service_manual | Contax 159MM Assembling Chart, Kyocera Corporation, mid-1980s (scan listed on the Contax 139 Resource documents page). Accessed 2026-12-03. | [snapshot](https://drive.google.com/open?id=0B4O3Tuo7UDz3Uk1wSGNXejdsWW8) | 2026-12-03 | medium |
| `cy-ph1` | field_photo | Mliu92, “Contax-Yashica mount, body.jpg” (mounting flange of a Yashica FX-3), Wikimedia Commons, 2026-06-30. Accessed 2026-11-21. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/f/f1/Contax-Yashica_mount%2C_body.jpg) | 2026-11-21 | medium |
| `cy-ph2` | field_photo | Mliu92, “Contax-Yashica mount, lens.jpg” (mounting flange of a Yashica ML 50 mm f/2), Wikimedia Commons, 2026-06-30. Accessed 2026-11-21. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/e/eb/Contax-Yashica_mount%2C_lens.jpg) | 2026-11-21 | low |

#### Open questions

- No dimensioned drawing of the bayonet was found. Flange edges are scaled from one FX-3 flange photo (about +/-2 deg), with the 159MM repair manual Fig. 21 drawing as an undimensioned cross-check; the lens claws are drawn behind the flanges at the width of the gaps they enter through, an upper bound, because their own spans were not measured. Searched: web and Google Patents for Yashica, Kyocera and Carl Zeiss bayonet or aperture-coupling patents (none found for the mount itself; JPS58100837A and JPS58216227A cover a multi-mode aperture ring and state no angles or dimensions), the Contax RTS, RTS II and 159MM and Yashica FR repair manuals, and the RTS and FR owner manuals. _(A factory mount drawing, a service manual with mount dimensions, or calibrated measurement of a body and lens. Searched on 2026-11-21: Google Patents for Yashica bayonet, mount and interchangeable-lens filings from 1971 to 1986 (28 results); none describes the bayonet itself. Pass 2 (2026-12-03): the other Contax 139 Resource scans were skimmed for a front view or mount dimensions (RTS repair manual and assembling chart, 167MT repair manual parts A and B and assembling chart, 159MM assembling chart, 137 MA repair manual, Yashica FX-3 repair manual); they give the four mount screws, three mount springs and the lock lever as exploded perspective views only. JPH0136923B2 (Kyocera, 1981, the grant of JPS58100837A) has no mount geometry, and a web search for 1975 to 1976 Yashica bayonet patents found none. No Zeiss C/Y lens repair manual was found online.)_
- The 159MM repair manual gives the body flange back as 45.42 +0.02/-0.03 mm from the body mount plane to the film rail plane (p. 48), against the 45.5 mm register in secondary tables. The stored value stays at the nominal 45.5 mm. _(A Zeiss or Kyocera statement of the nominal register and of how the body adjustment figure relates to it.)_
- Coupling angles are photo-scaled and their radii are the apparent ones in a front photo (the parts sit behind the flange). The maximum-aperture pin has no radius, and no source gives the aperture follower's travel per stop or the diaphragm lever's stroke. _(A lens or body service manual with coupling dimensions, or calibrated measurement. Pass 2: the RTS assembling chart shows the F Stop Connecting Ring on twelve steel balls with no travel or radius.)_
- The MM program coupling is placed only by the Wikipedia article's 'about 5 o'clock on the body, outside the bayonet'; its radius is unknown. The 159MM repair manual names the parts without a position, and its Fig. 21 draws an unlabelled lever outside the ring at about 138 deg. The MM stop-down lever's proportional stroke is not dimensioned by any source found. _(A Contax 159MM or 167MT service drawing of the Theta lever, or an MM lens repair manual. Pass 2: the 159MM assembling chart fixes the Theta Lever Cover to the front cover piece on the right of the mount seen from the front, which agrees with both candidates; the 167MT repair manual's mechanism and disassembly sections were skimmed without finding a Theta lever figure.)_
- The lock tab is placed by the Wikipedia article's clock position (about 12:30) and its radius by the FX-3 photo. The lens release button on the body front is not modelled. _(A service manual drawing of the lock tab and the notch in the lens claw. Pass 2: the RTS assembling chart draws the Lens Lock Lever at the top of the mount base and the 167MT chart lists a Lock Lever and a Mount Stopper, all as exploded perspective views without angles.)_
- Mount screw positions and pitch circle are photo-scaled from the FX-3 photo; the count of four is now from the RTS and 167MT parts lists, and the 159MM drawing shows four in similar positions. Screw diameter is a stand-in: the parts lists give part numbers but no sizes. _(A parts list or assembly chart with the screw size and positions.)_
- The label-only reference cy-2 still carries stand-in values no located source supports: lens mount outer diameter (56 mm), lens throat and flange radii, lug thickness and slot depth (1.8 mm), the lug engagement plane, the lens index radius and the screw diameter. _(Measurement of a C/Y lens rear and a body mount ring section, or a lens service manual. Pass 2: no Zeiss or Yashica lens repair manual was found; the Yashica ML 50 mm f/2 rear photo [cy-ph2] has no scale reference on the lens, so it was not used to scale these sizes.)_

### `exakta` — Exakta

| Field | Value |
|---|---|
| Mount ID | `exakta` |
| Display label | Exakta |
| Project note | Ihagee Exakta/Exa bayonet family, with Topcon, Mamiya and Exakta RTL 1000 variants. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `exakta/base` |
| Selected MVP profile | `exakta/varex` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `exakta/base` | base | every Exakta-mount body and lens, 1936 to the 1970s (Ihagee, Topcon, Mamiya, Pentacon) | three-lug inner bayonet on a 38 mm body bore; spring latch hook on the body and locking pin on the lens; red-dot index at 12 o'clock | electrical contacts | — |
| `exakta/kine` | variant | Kine Exakta bodies as drawn in US2136149A (1936 to about 1950), inner bayonet only | narrow fixing flange; latch lever pivot and knob as drawn in the patent | outer bayonet | all values are proportions scaled from undimensioned patent figures |
| `exakta/varex` | variant | Ihagee bodies with the double bayonet (Exakta Varex / VX onward; introduced 1951 per JAPB) with a standard inner-bayonet lens, including pod or rocker auto-diaphragm lenses | wide fixing flange with the release lever; three outward lugs on the bayonet ring rim (outer bayonet), unused by a standard lens; front shutter release reached by the lens's auto-diaphragm pod | — | fixing flange is wider than on the Kine Exakta |
| `exakta/outer-bayonet` | variant | long lenses that grip the outer bayonet of a Varex-era body (for example the 500 mm Telemegor) | three inward hooks on the lens mount; the body's outer lugs and wide fixing flange that they grip | inner lugs on the lens: an outer-mount lens has none, though the base still draws them | — |
| `exakta/topcon-re` | variant | Topcon RE Super / Super D and later RE bodies with RE Auto-Topcor lenses (1963 onward) | outer skirt around the mount; body-to-lens aperture stop-down lever in an arcuate slot; lens-to-body aperture feeler in an arcuate slot (full-aperture metering) | outer bayonet lugs; front shutter release for pod lenses | different release lever shape; mount screws clocked differently from Ihagee bodies |
| `exakta/rtl-1000` | variant | Exakta RTL 1000 (Pentacon, 1969 to 1973) and its inner-release lenses | aperture stop-down pin on the lens rear, worked from inside the body; flange cut-out that clears the release-lever knob of older bodies | — | right-hand body release; older external-release lenses use a coupling point on the camera's left side; outer bayonet rim retained |
| `exakta/mamiya-prismat` | variant | Mamiya Prismat Exakta-mount bodies (1961) | body pin at the right front that works a reversed pressure diaphragm on the lens | — | earliest bodies carried both bayonets, later ones dropped the outer one |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 44.7 (`secondary`) | mm |
| Nominal throat diameter | 33.8 (`secondary`) | mm |
| Effective clear aperture | 32.5 (`secondary`) | mm |
| Camera mount outer diameter | 56 (`photo_scaled`) | mm |
| Lens mount outer diameter | 47 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 60 (`photo_scaled`) | deg |
| Lock direction | clockwise (`patent`) | — |

#### Figures (selected profile `exakta/varex`)

**Camera-side front view** — viewBox `-35 -36 74 71` · 47 elements in 4 layers · hash `cb293bdf` ([standalone SVG](mounts/exakta-camera-front.svg))

**Lens-side rear view** — viewBox `-38 -32 68 62` · 31 elements in 4 layers · hash `d4dd897a` ([standalone SVG](mounts/exakta-lens-rear.svg))

**Axial / register schematic** — viewBox `-51 -38 59 72` · 12 elements in 2 layers · hash `77cbe2d7` ([standalone SVG](mounts/exakta-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `exakta/base` | 0° | 0° | 360° | 0 | 16.9 |
| `body-mount-ring` | mount_ring | `exakta/base` | 0° | 0° | 360° | 19 | 22 |
| `body-slot-1` | bayonet_receiving_slot | `exakta/base` | 345° | 325° | 5° | 16.9 | 19 |
| `body-slot-2` | bayonet_receiving_slot | `exakta/base` | 105° | 85° | 125° | 16.9 | 19 |
| `body-slot-3` | bayonet_receiving_slot | `exakta/base` | 225° | 205° | 245° | 16.9 | 19 |
| `body-index-mark` | index_mark | `exakta/base` | 0° | unknown | unknown | unknown | 27 |
| `body-lock-latch` | lock_receiver | `exakta/base` | 70° | unknown | unknown | unknown | 22.8 |
| `body-kine-fixing-flange` | mount_ring | `exakta/kine` | 0° | 0° | 360° | 19 | 24.2 |
| `body-fixing-flange` | mount_ring | `exakta/varex` | 0° | 0° | 360° | 19 | 28 |
| `body-outer-lug-1` | outer_bayonet_lug | `exakta/varex` | 40° | 20° | 60° | 22 | 23 |
| `body-outer-lug-2` | outer_bayonet_lug | `exakta/varex` | 160° | 140° | 180° | 22 | 23 |
| `body-outer-lug-3` | outer_bayonet_lug | `exakta/varex` | 280° | 260° | 300° | 22 | 23 |
| `body-fixing-flange-long-lens` | mount_ring | `exakta/outer-bayonet` | 0° | 0° | 360° | 19 | 28 |
| `body-outer-lug-1-long-lens` | outer_bayonet_lug | `exakta/outer-bayonet` | 40° | 20° | 60° | 22 | 23 |
| `body-outer-lug-2-long-lens` | outer_bayonet_lug | `exakta/outer-bayonet` | 160° | 140° | 180° | 22 | 23 |
| `body-outer-lug-3-long-lens` | outer_bayonet_lug | `exakta/outer-bayonet` | 280° | 260° | 300° | 22 | 23 |
| `body-topcon-mount-plate` | mount_ring | `exakta/topcon-re` | 0° | 0° | 360° | 19 | 29.9 |
| `body-topcon-skirt` | mount_ring | `exakta/topcon-re` | 0° | 0° | 360° | 29.9 | 30.9 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `exakta/base` | 0° | 0° | 360° | 0 | 16.25 |
| `lens-mount-ring` | lens_mount_ring | `exakta/base` | 0° | 0° | 360° | 16.25 | 23.5 |
| `lens-lug-1` | bayonet_lug | `exakta/base` | 345° | 312.5° | 17.5° | 16.9 | 18.75 |
| `lens-lug-2` | bayonet_lug | `exakta/base` | 105° | 72.5° | 137.5° | 16.9 | 18.75 |
| `lens-lug-3` | bayonet_lug | `exakta/base` | 225° | 192.5° | 257.5° | 16.9 | 18.75 |
| `lens-index-mark` | index_mark | `exakta/base` | 0° | unknown | unknown | unknown | 24 |
| `lens-lock-pin` | lock_pin | `exakta/base` | 70° | unknown | unknown | unknown | 21.2 |
| `lens-outer-hook-1` | outer_bayonet_hook | `exakta/outer-bayonet` | 40° | 23° | 57° | 22 | 23 |
| `lens-outer-hook-2` | outer_bayonet_hook | `exakta/outer-bayonet` | 160° | 143° | 177° | 22 | 23 |
| `lens-outer-hook-3` | outer_bayonet_hook | `exakta/outer-bayonet` | 280° | 263° | 297° | 22 | 23 |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `kine-release-lever-pivot` | body | `exakta/kine` | pivot of the spring-pressed locking latch on the fixing flange |
| `kine-release-lever-knob` | body | `exakta/kine` | releases the lens pin from the latch hook |
| `lens-release-lever-pivot` | body | `exakta/varex` | pivot of the lens release lever on the fixing flange |
| `lens-release-lever-knob` | body | `exakta/varex` | releases the lens pin from the latch hook |
| `body-front-shutter-release` | body | `exakta/varex` | pressed through the lens's auto-diaphragm pod or rocker, which stops the lens down first |
| `aperture-pod-pass-through` | lens | `exakta/varex` | two-stage pass-through: stops the diaphragm down, then trips the body release |
| `topcon-release-lever-pivot` | body | `exakta/topcon-re` | pivot of the lens release lever |
| `topcon-release-lever-tail` | body | `exakta/topcon-re` | releases the lens pin from the latch hook |
| `topcon-stop-down-lever` | both | `exakta/topcon-re` | body-to-lens aperture stop-down lever |
| `topcon-aperture-feeler` | both | `exakta/topcon-re` | lens-to-body feeler that reads the aperture ring for full-aperture metering |
| `rtl-internal-stop-down-pin` | lens | `exakta/rtl-1000` | internally operated pressure diaphragm, worked by the RTL 1000 body |
| `rtl-release-lever-cutout` | lens | `exakta/rtl-1000` | clears the release-lever knob when the lens goes on an older Exakta body |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 56 |
| `bayonet_lug_engagement` | 1.2 | 37.5 |
| `sensor_film_plane` | -44.7 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/exakta.mount.ts` (71030 bytes, content hash `014fdb82`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `exa-1` | secondary | “Flange focal distance,” Wikipedia. Accessed 2026-06-06. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `exa-2` | secondary | “Lens Mounts: Exakta,” JAPB (japb.net). Accessed 2026-06-06; photos re-read 2026-11-21. | [snapshot](https://japb.net/theory/lens-mounts/exakta/) | 2026-06-06 | medium |
| `exa-p1` | patent | K. Nuechterlein, “Lens mount,” US2136149A, assigned to Ihagee Kamerawerk Steenbergen & Co., filed 1937-06-04, granted 1938-11-08. | [snapshot](https://patentimages.storage.googleapis.com/db/83/3f/b6a3c99dd0fd5b/US2136149.pdf) | 2026-11-21 | high |
| `exa-p1f` | patent_figure | US2136149A, Figs. 1, 3 and 5 (drawing sheet). Undimensioned drawings, scaled for this spec. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/db/83/3f/b6a3c99dd0fd5b/US2136149.pdf) | 2026-11-21 | low |
| `exa-m1` | official | Ihagee Kamerawerk, “EXAKTA VX 1000” instruction manual, scan in M. Butkus's camera manual library. | [snapshot](https://www.butkus.org/chinon/exakta/exakta_vx1000/exakta_vx1000.pdf) | 2026-11-21 | high |
| `exa-m2` | official | “EXAKTA RTL 1000 with Internal Metering” brochure, scan in M. Butkus's camera manual library. | [snapshot](https://www.cameramanuals.org/exakta/exakta_rtl1000-02.pdf) | 2026-11-21 | medium |
| `exa-4` | secondary | S. H. Westin, “Camera Mounts Sorted by Register,” data from W.-J. Markerink, last modified 2016-02-11. | [snapshot](https://www.graphics.cornell.edu/~westin/misc/mounts-alphabetical.html) | 2026-11-21 | low |
| `exa-ph1` | secondary | Plenuska (Wikimedia Commons user), “Die Explosivdarstellung einer Spiegelreflexkamera EXAKTA Varex IIa 01,” photograph of the Exakta Varex IIa exploded-view display (Foto-Service B. Tröster, 2012) at the Technische Sammlungen Dresden, taken 2016-03-05, CC BY-SA 4.0. Accessed 2026-12-03. Second copy: the 3840 px rendition on upload.wikimedia.org. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Die_Explosivdarstellung_einer_Spiegelreflexkamera_EXAKTA_Varex_IIa_01.jpg/3840px-Die_Explosivdarstellung_einer_Spiegelreflexkamera_EXAKTA_Varex_IIa_01.jpg) | 2026-12-03 | low |

#### Open questions

- No dimensioned drawing of the bayonet was found. US2136149A states no angle, dimension or lug count, so every lug, slot, flange, latch and index angle is scaled from JAPB photos (about +/-5 deg) and rounded to 5 deg on a 120 deg pitch. The 38 mm bore and the 60 deg lock rotation (slot centre to flange centre; the lens pin reads 60 to 70 deg from the red dot to the hook) are derived from those readings, not stated anywhere read. The lens is drawn as mounted, with its lugs behind the body flanges and its pin in the latch hook; only the lens red dot is drawn at the body dot's angle, where the two line up for insertion. _(Find an Ihagee or Pentacon workshop drawing or repair manual (Upton's Exakta repair book and the Pentacon Exa repair manual were named in forums but not obtainable), or measure a body and lens. Pass 2 (2026-12-03), without result: German web search (Exakta Bajonett Maße Zeichnung Reparaturanleitung Varex), which returned museum-digital catalogue records and instruction manuals only; Google Patents searches for Ihagee bayonet patents and for VEB Pentacon Bajonett / Springblende / Innenauslösung patents (nothing beyond US2136149A; DE975518C is a Compur shutter-bayonet patent); de.wikipedia “Exakta-Bajonett” and exaktapages.com (no dimensions). The detached Varex IIa flange photo [exa-ph1] shows the second and third inward flanges only in part, about 87 to 118 and 212 to 233 deg, whose centres lie within about 3 deg of the stored 105 and 225 deg; it cannot check the 40 deg span or the top flange, so the values are unchanged.)_
- Lug and flange thickness (1.8 mm) and the axial position of the lug engagement plane are unsourced stand-ins from the first draft. US2136149A Figs. 2 and 4 show the body flanges inset toward the film side of the ring, with no dimension. _(Measure a lens bayonet tube and body ring, or find a sectioned service drawing.)_
- Outer bayonet: lug positions come from the hooks on one Telemegor rear photo, lug spans from a low-resolution outline, and the 46 mm lug circle from photo scaling supported only by an undefined “46” in the Westin/Markerink table. Introduction year conflicts between sources (1951 per JAPB; 1953 per Wrotniak, not cited). _(No Ihagee outer-bayonet patent was found by search; needs an Espacenet/DEPATISnet assignee search or a measured body. Pass 2 (2026-12-03): a Google Patents search (Ihagee, bayonet, lens mount, outer bayonet) again returned only US2136149A; German applications by Ihagee Kamerawerk (Dresden) or Ihagee West of about 1950 to 1953 are not indexed with text there and need DEPATISnet.)_
- Mount screws, fixing-flange diameters, release-lever pivot and knob, and the front shutter release are photo-scaled from one Varex VX body. Topcon RE bodies clock their four screws differently (about 55/125/235/305 deg on about 53 mm) and screws are not profile-scoped, so only the Ihagee pattern is drawn. The Kine profile is scaled from undimensioned patent figures. A detached Varex IIa flange [exa-ph1] reads the screws at about 52/131/229/310 deg on 0.90 of the flange radius (the stored 50 mm circle on a 56 mm flange is 0.89), the pivot boss at 85 to 90 deg and the index dot at 0.92 of the flange radius (27 mm stored is 0.96); the stored angles were not changed. On that photo the inward flange tips sit at about 0.65 and the front bore edge at 0.69 to 0.72 of the flange radius, which against JAPB's 33.8 mm throat would make the fixing flange about 52 to 55 mm across rather than 56 mm; the flange tips are seen through the bore at an angle, so this is a lead, not a correction. _(Measure sample bodies of each generation.)_
- Topcon RE: no Tokyo Kogaku patent showing the production mount was found (US3163097A describes a coaxial resistor ring coupled to the lens preset ring, not the RE Super's lever and feeler slots), so the skirt, stop-down lever and aperture feeler are photo-scaled. The earlier Topcon R / Auto-Topcor pod placement is not modeled. _(Find the RE Super repair manual or a Tokyo Kogaku mount patent (J-PlatPat assignee search). Pass 2 (2026-12-03): the Topcon Club site (topconclub.com), tried for Topcon service documents, no longer resolves; no other Topcon search was made.)_
- Exakta RTL 1000: the body-side internal release plunger and the RTL body's flange and outer-bayonet geometry were not seen; only the lens-side pin and cut-out are placed. Mamiya Prismat bodies are declared as a profile with no drawn geometry because no photo or drawing of their body pin was found. _(Find Pentacon RTL 1000 service documents and a Mamiya Prismat mount photo or patent. Pass 2 (2026-12-03): Camera-wiki's Mamiya Prismat page says firing the shutter makes a pin emerge from the body to trip a release on a lens outrigger, but gives no position and shows no bare mount; the Wikimedia Commons categories Mamiya SLR cameras and Exakta RTL 1000 list no file named or described as a lensless body (the files were not opened); a Google Patents search for VEB Pentacon internal-release patents found none. DD patents of 1968 to 1970 for the RTL 1000 release would need a DEPATISnet search.)_

### `fixed-lens-camera` — Fixed-lens Camera

| Field | Value |
|---|---|
| Mount ID | `fixed-lens-camera` |
| Display label | Fixed-lens Camera |
| Project note | Not an interchangeable mount; rendered as an integral lens/sensor schematic. |
| Research status | `partial` |
| MVP status | `not_applicable` |
| Mount mechanism | `fixed_lens` (lock `not_applicable`) |
| Base profile | `fixed-lens-camera/base` |
| Selected MVP profile | `fixed-lens-camera/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `fixed-lens-camera/base` | base | Cameras whose lens is permanently integrated with the body | integral lens module datum | interchangeable mount throat; bayonet lugs; thread; contacts | dimensions are deliberately not a generic mount standard |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 0 (`not_applicable`) | mm |
| Nominal throat diameter | 28 (`not_applicable`) | mm |
| Effective clear aperture | 28 (`not_applicable`) | mm |
| Camera mount outer diameter | 44 (`not_applicable`) | mm |
| Lens mount outer diameter | 44 (`not_applicable`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 0 (`not_applicable`) | deg |
| Lock direction | not_applicable (`not_applicable`) | — |

#### Figures (selected profile `fixed-lens-camera/base`)

**Camera-side front view** — viewBox `-27 -28 54 55` · 9 elements in 2 layers · hash `c5bcd4af` ([standalone SVG](mounts/fixed-lens-camera-camera-front.svg))

**Lens-side rear view** — viewBox `-27 -28 54 55` · 9 elements in 2 layers · hash `f1702ec2` ([standalone SVG](mounts/fixed-lens-camera-lens-rear.svg))

**Axial / register schematic** — viewBox `-13 -31 18 58` · 10 elements in 2 layers · hash `34850dbc` ([standalone SVG](mounts/fixed-lens-camera-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `integral-lens-module` | fixed_lens_module | `fixed-lens-camera/base` | 0° | 0° | 360° | 0 | 22 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `integral-lens-rear` | fixed_lens_rear_group | `fixed-lens-camera/base` | 0° | 0° | 360° | 0 | 20 |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `lens_module_datum` | 0 | 44 |
| `sensor_film_plane` | -8 | 28 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/fixed-lens-camera.mount.ts` (7473 bytes, content hash `622f749b`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|

#### Open questions

- Fixed-lens cameras do not share a standardized interchangeable mount; the diagram is a not-applicable placeholder. _(Create per-camera internal module drawings only when a fixed-lens camera has service-level data.)_

### `four-thirds` — Four Thirds

| Field | Value |
|---|---|
| Mount ID | `four-thirds` |
| Display label | Four Thirds |
| Project note | Olympus/Panasonic Four Thirds DSLR mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `four-thirds/base` |
| Selected MVP profile | `four-thirds/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `four-thirds/base` | base | Four Thirds DSLR lenses and bodies, 2003–2017 | three-pronged bayonet; 9-contact electronic interface; 9 o'clock lock groove | mechanical aperture/AF couplings | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 38.67 (`secondary`) | mm |
| Nominal throat diameter | 44 (`secondary`) | mm |
| Effective clear aperture | 44 (`secondary`) | mm |
| Camera mount outer diameter | 50 (`photo_scaled`) | mm |
| Lens mount outer diameter | 48 (`photo_scaled`) | mm |
| Contact count | 9 (`secondary`) | count |
| Lock rotation | 60 (`photo_scaled`) | deg |
| Lock direction | clockwise (`photo_scaled`) | — |

#### Figures (selected profile `four-thirds/base`)

**Camera-side front view** — viewBox `-31 -32 62 63` · 54 elements in 4 layers · hash `3c5709fe` ([standalone SVG](mounts/four-thirds-camera-front.svg))

**Lens-side rear view** — viewBox `-30 -31 60 61` · 48 elements in 4 layers · hash `c9de0f99` ([standalone SVG](mounts/four-thirds-lens-rear.svg))

**Axial / register schematic** — viewBox `-45 -35 52 66` · 14 elements in 2 layers · hash `5934d50c` ([standalone SVG](mounts/four-thirds-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `four-thirds/base` | 0° | 0° | 360° | 0 | 22 |
| `body-mount-ring` | mount_ring | `four-thirds/base` | 0° | 0° | 360° | 22 | 25 |
| `body-slot-1` | bayonet_receiving_slot | `four-thirds/base` | 30° | 11° | 49° | 22 | 24.5 |
| `body-slot-2` | bayonet_receiving_slot | `four-thirds/base` | 150° | 131° | 169° | 22 | 24.5 |
| `body-slot-3` | bayonet_receiving_slot | `four-thirds/base` | 292° | 273° | 311° | 22 | 24.5 |
| `body-index-mark` | index_mark | `four-thirds/base` | 0° | unknown | unknown | unknown | 25.5 |
| `body-lock-pin` | lock_pin | `four-thirds/base` | 270° | unknown | unknown | unknown | 23 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `four-thirds/base` | 0° | 0° | 360° | 0 | 21 |
| `lens-mount-ring` | lens_mount_ring | `four-thirds/base` | 0° | 0° | 360° | 21 | 24 |
| `lens-lug-1` | bayonet_lug | `four-thirds/base` | 30° | 11° | 49° | 22 | 24.5 |
| `lens-lug-2` | bayonet_lug | `four-thirds/base` | 150° | 131° | 169° | 22 | 24.5 |
| `lens-lug-3` | bayonet_lug | `four-thirds/base` | 292° | 273° | 311° | 22 | 24.5 |
| `lens-index-mark` | index_mark | `four-thirds/base` | 0° | unknown | unknown | unknown | 24.5 |
| `lens-lock-notch` | lock_notch | `four-thirds/base` | 270° | unknown | unknown | unknown | 23 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `four-thirds/base` | 150° | 20 |  |
| body | 2 | `four-thirds/base` | 157.5° | 20 |  |
| body | 3 | `four-thirds/base` | 165° | 20 |  |
| body | 4 | `four-thirds/base` | 172.5° | 20 |  |
| body | 5 | `four-thirds/base` | 180° | 20 |  |
| body | 6 | `four-thirds/base` | 187.5° | 20 |  |
| body | 7 | `four-thirds/base` | 195° | 20 |  |
| body | 8 | `four-thirds/base` | 202.5° | 20 |  |
| body | 9 | `four-thirds/base` | 210° | 20 |  |
| lens | 1 | `four-thirds/base` | 150° | 20 |  |
| lens | 2 | `four-thirds/base` | 157.5° | 20 |  |
| lens | 3 | `four-thirds/base` | 165° | 20 |  |
| lens | 4 | `four-thirds/base` | 172.5° | 20 |  |
| lens | 5 | `four-thirds/base` | 180° | 20 |  |
| lens | 6 | `four-thirds/base` | 187.5° | 20 |  |
| lens | 7 | `four-thirds/base` | 195° | 20 |  |
| lens | 8 | `four-thirds/base` | 202.5° | 20 |  |
| lens | 9 | `four-thirds/base` | 210° | 20 |  |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 50 |
| `bayonet_lug_engagement` | 1.2 | 46 |
| `electrical_contact_plane` | 0.5 | 40 |
| `sensor_film_plane` | -38.67 | 21.64 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/four-thirds.mount.ts` (44782 bytes, content hash `9a036e06`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `ft-1` | secondary | “Four Thirds system,” Wikipedia. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260601114631/https://en.wikipedia.org/wiki/Four_Thirds_system) | 2026-06-01 | medium |
| `ft-2` | secondary | “Lens Mounts: Four Thirds,” JAPB (japb.net). Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260307053302/https://japb.net/theory/lensmounts/fourthirds/) | 2026-03-07 | medium |
| `ft-p1` | patent | US6910814B2, Four Thirds digital camera system with lens/body mount portions. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US6910814B2/en) | 2026-06-06 | medium |

#### Open questions

- Four Thirds lug spans, contact pitch and screw positions are photo-scaled; core register and contact count are sourced. _(Upgrade to a Four Thirds standard drawing or measured body/lens sample.)_

### `fujifilm-g` — Fujifilm G

| Field | Value |
|---|---|
| Mount ID | `fujifilm-g` |
| Display label | Fujifilm G |
| Project note | Fujifilm G/GFX digital medium-format mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `fujifilm-g/base` |
| Selected MVP profile | `fujifilm-g/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `fujifilm-g/base` | base | all Fujifilm G/GFX lenses and bodies (44×33 medium format), 2017–present | three bayonet tabs; locking pin/notch at 4:30; mounting index; electrical block at the bottom | all mechanical couplings (fully electronic) | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 26.7 (`official`) | mm |
| Nominal throat diameter | 65 (`official`) | mm |
| Effective clear aperture | 65 (`official`) | mm |
| Camera mount outer diameter | 78 (`photo_scaled`) | mm |
| Lens mount outer diameter | 76 (`photo_scaled`) | mm |
| Contact count | 12 (`official`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | unknown (`unknown`) | — |

#### Figures (selected profile `fujifilm-g/base`)

**Camera-side front view** — viewBox `-48 -50 96 98` · 62 elements in 4 layers · hash `0eec3f02` ([standalone SVG](mounts/fujifilm-g-camera-front.svg))

**Lens-side rear view** — viewBox `-47 -49 94 96` · 54 elements in 4 layers · hash `9fa9e6c5` ([standalone SVG](mounts/fujifilm-g-lens-rear.svg))

**Axial / register schematic** — viewBox `-35 -52 45 100` · 14 elements in 2 layers · hash `b5c39255` ([standalone SVG](mounts/fujifilm-g-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `fujifilm-g/base` | 0° | 0° | 360° | 0 | 32.5 |
| `body-mount-ring` | mount_ring | `fujifilm-g/base` | 0° | 0° | 360° | 32.5 | 39 |
| `body-slot-1` | bayonet_receiving_slot | `fujifilm-g/base` | 30° | 10° | 50° | 32.5 | 36 |
| `body-slot-2` | bayonet_receiving_slot | `fujifilm-g/base` | 150° | 130° | 170° | 32.5 | 36 |
| `body-slot-3` | bayonet_receiving_slot | `fujifilm-g/base` | 290° | 270° | 310° | 32.5 | 36 |
| `body-index-mark` | index_mark | `fujifilm-g/base` | 0° | unknown | unknown | unknown | 39.5 |
| `body-lock-pin` | lock_pin | `fujifilm-g/base` | 135° | unknown | unknown | unknown | 33.5 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `fujifilm-g/base` | 0° | 0° | 360° | 0 | 31.5 |
| `lens-mount-ring` | lens_mount_ring | `fujifilm-g/base` | 0° | 0° | 360° | 31.5 | 38 |
| `lens-lug-1` | bayonet_lug | `fujifilm-g/base` | 30° | 10° | 50° | 32.5 | 36 |
| `lens-lug-2` | bayonet_lug | `fujifilm-g/base` | 150° | 130° | 170° | 32.5 | 36 |
| `lens-lug-3` | bayonet_lug | `fujifilm-g/base` | 290° | 270° | 310° | 32.5 | 36 |
| `lens-index-mark` | index_mark | `fujifilm-g/base` | 0° | unknown | unknown | unknown | 38.5 |
| `lens-lock-notch` | lock_notch | `fujifilm-g/base` | 135° | unknown | unknown | unknown | 33.5 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `fujifilm-g/base` | 150° | 30 |  |
| body | 2 | `fujifilm-g/base` | 155° | 30 |  |
| body | 3 | `fujifilm-g/base` | 160° | 30 |  |
| body | 4 | `fujifilm-g/base` | 165° | 30 |  |
| body | 5 | `fujifilm-g/base` | 170° | 30 |  |
| body | 6 | `fujifilm-g/base` | 175° | 30 |  |
| body | 7 | `fujifilm-g/base` | 180° | 30 |  |
| body | 8 | `fujifilm-g/base` | 185° | 30 |  |
| body | 9 | `fujifilm-g/base` | 190° | 30 |  |
| body | 10 | `fujifilm-g/base` | 195° | 30 |  |
| body | 11 | `fujifilm-g/base` | 200° | 30 |  |
| body | 12 | `fujifilm-g/base` | 205° | 30 | 12th per Wikipedia; JAPB counts 11 |
| lens | 1 | `fujifilm-g/base` | 150° | 30 |  |
| lens | 2 | `fujifilm-g/base` | 155° | 30 |  |
| lens | 3 | `fujifilm-g/base` | 160° | 30 |  |
| lens | 4 | `fujifilm-g/base` | 165° | 30 |  |
| lens | 5 | `fujifilm-g/base` | 170° | 30 |  |
| lens | 6 | `fujifilm-g/base` | 175° | 30 |  |
| lens | 7 | `fujifilm-g/base` | 180° | 30 |  |
| lens | 8 | `fujifilm-g/base` | 185° | 30 |  |
| lens | 9 | `fujifilm-g/base` | 190° | 30 |  |
| lens | 10 | `fujifilm-g/base` | 195° | 30 |  |
| lens | 11 | `fujifilm-g/base` | 200° | 30 |  |
| lens | 12 | `fujifilm-g/base` | 205° | 30 | 12th per Wikipedia; JAPB counts 11 |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 78 |
| `bayonet_lug_engagement` | 1.2 | 70 |
| `electrical_contact_plane` | 0.5 | 62 |
| `sensor_film_plane` | -26.7 | 54.8 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/fujifilm-g.mount.ts` (44894 bytes, content hash `6c77e633`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `fg-official-1` | official | FUJIFILM Exposure Center, “Pick the Best GF Lens for Your Photo Style,” G Mount section. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20250321093547/https://www.fujifilm-x.com/en-us/exposure-center/pick-the-best-gf-lens-for-your-photo-style/) | 2025-03-21 | high |
| `fg-1` | secondary | “Fujifilm G-mount,” Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20251219110027/https://en.wikipedia.org/wiki/Fujifilm_G-mount) | 2025-12-19 | high |
| `fg-2` | secondary | “Lens Mounts: Fujifilm G,” JAPB (japb.net). Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20250623124111/https://japb.net/theory/lensmounts/fujifilm-g/) | 2025-06-23 | medium |

#### Open questions

- Official Fujifilm material confirms twelve electronic contacts, while the JAPB teardown counts eleven visible contacts; the twelfth contact's production clocking remains schematic. _(Keep the official twelve-contact count; upgrade per-contact positions from a service drawing or measured sample.)_
- Tab angular spans, the mounting-index clock position, and the lock rotation angle/direction are photo-scaled or undocumented; per-contact clock positions are interpolated within the documented 5–7 o'clock band. _(Upgrade to an official Fujifilm G mount drawing or measured sample.)_

### `fujifilm-x` — Fujifilm X

| Field | Value |
|---|---|
| Mount ID | `fujifilm-x` |
| Display label | Fujifilm X |
| Project note | Fujifilm X APS-C mirrorless mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `fujifilm-x/base` |
| Selected MVP profile | `fujifilm-x/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `fujifilm-x/base` | base | all Fujifilm X lenses and bodies (APS-C), 2012–present | three straight-edged bayonet lugs; locking pin/notch at 4:30; mounting index; ten-contact electrical block at the bottom (4:30–7:30) | all mechanical couplings (fully electronic) | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 17.7 (`official`) | mm |
| Nominal throat diameter | 44 (`secondary`) | mm |
| Effective clear aperture | 44 (`secondary`) | mm |
| Camera mount outer diameter | 50 (`photo_scaled`) | mm |
| Lens mount outer diameter | 48 (`photo_scaled`) | mm |
| Contact count | 10 (`secondary`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | unknown (`unknown`) | — |

#### Figures (selected profile `fujifilm-x/base`)

**Camera-side front view** — viewBox `-31 -32 62 63` · 56 elements in 4 layers · hash `d318e3c7` ([standalone SVG](mounts/fujifilm-x-camera-front.svg))

**Lens-side rear view** — viewBox `-30 -31 60 61` · 50 elements in 4 layers · hash `3e5eb856` ([standalone SVG](mounts/fujifilm-x-lens-rear.svg))

**Axial / register schematic** — viewBox `-24 -35 31 66` · 14 elements in 2 layers · hash `2b87f13b` ([standalone SVG](mounts/fujifilm-x-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `fujifilm-x/base` | 0° | 0° | 360° | 0 | 22 |
| `body-mount-ring` | mount_ring | `fujifilm-x/base` | 0° | 0° | 360° | 22 | 25 |
| `body-slot-1` | bayonet_receiving_slot | `fujifilm-x/base` | 30° | 10° | 50° | 22 | 24.5 |
| `body-slot-2` | bayonet_receiving_slot | `fujifilm-x/base` | 150° | 130° | 170° | 22 | 24.5 |
| `body-slot-3` | bayonet_receiving_slot | `fujifilm-x/base` | 290° | 270° | 310° | 22 | 24.5 |
| `body-index-mark` | index_mark | `fujifilm-x/base` | 0° | unknown | unknown | unknown | 25.5 |
| `body-lock-pin` | lock_pin | `fujifilm-x/base` | 135° | unknown | unknown | unknown | 23 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `fujifilm-x/base` | 0° | 0° | 360° | 0 | 21 |
| `lens-mount-ring` | lens_mount_ring | `fujifilm-x/base` | 0° | 0° | 360° | 21 | 24 |
| `lens-lug-1` | bayonet_lug | `fujifilm-x/base` | 30° | 10° | 50° | 22 | 24.5 |
| `lens-lug-2` | bayonet_lug | `fujifilm-x/base` | 150° | 130° | 170° | 22 | 24.5 |
| `lens-lug-3` | bayonet_lug | `fujifilm-x/base` | 290° | 270° | 310° | 22 | 24.5 |
| `lens-index-mark` | index_mark | `fujifilm-x/base` | 0° | unknown | unknown | unknown | 24.5 |
| `lens-lock-notch` | lock_notch | `fujifilm-x/base` | 135° | unknown | unknown | unknown | 23 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `fujifilm-x/base` | 135° | 20.5 |  |
| body | 2 | `fujifilm-x/base` | 145° | 20.5 |  |
| body | 3 | `fujifilm-x/base` | 155° | 20.5 |  |
| body | 4 | `fujifilm-x/base` | 165° | 20.5 |  |
| body | 5 | `fujifilm-x/base` | 175° | 20.5 |  |
| body | 6 | `fujifilm-x/base` | 185° | 20.5 |  |
| body | 7 | `fujifilm-x/base` | 195° | 20.5 |  |
| body | 8 | `fujifilm-x/base` | 205° | 20.5 |  |
| body | 9 | `fujifilm-x/base` | 215° | 20.5 |  |
| body | 10 | `fujifilm-x/base` | 225° | 20.5 |  |
| lens | 1 | `fujifilm-x/base` | 135° | 20.5 |  |
| lens | 2 | `fujifilm-x/base` | 145° | 20.5 |  |
| lens | 3 | `fujifilm-x/base` | 155° | 20.5 |  |
| lens | 4 | `fujifilm-x/base` | 165° | 20.5 |  |
| lens | 5 | `fujifilm-x/base` | 175° | 20.5 |  |
| lens | 6 | `fujifilm-x/base` | 185° | 20.5 |  |
| lens | 7 | `fujifilm-x/base` | 195° | 20.5 |  |
| lens | 8 | `fujifilm-x/base` | 205° | 20.5 |  |
| lens | 9 | `fujifilm-x/base` | 215° | 20.5 |  |
| lens | 10 | `fujifilm-x/base` | 225° | 20.5 |  |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 50 |
| `bayonet_lug_engagement` | 1 | 46 |
| `electrical_contact_plane` | 0.5 | 42 |
| `sensor_film_plane` | -17.7 | 28.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/fujifilm-x.mount.ts` (40894 bytes, content hash `ff27dc67`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `fx-official-1` | official | FUJIFILM X Stories, “Allurement of M Mount Adapter.” Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20201004122717/https://fujifilm-x.com/global/stories/allurement-of-m-mount-adapter/) | 2020-10-04 | high |
| `fx-1` | secondary | “Fujifilm X-mount,” Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20251121080038/https://en.wikipedia.org/wiki/Fujifilm_X-mount) | 2025-11-21 | high |
| `fx-2` | secondary | “Lens Mounts: Fujifilm X,” JAPB (japb.net). Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20251016005946/https://japb.net/theory/lensmounts/fujifilm-x/) | 2025-10-16 | medium |

#### Open questions

- Lug angular spans, the mounting-index clock position, and the lock rotation angle/direction are photo-scaled or undocumented; per-contact clock positions are interpolated within the documented 4:30–7:30 band. _(Upgrade to an official Fujifilm X mount drawing or measured sample.)_

### `hasselblad-h` — Hasselblad H

| Field | Value |
|---|---|
| Mount ID | `hasselblad-h` |
| Display label | Hasselblad H |
| Project note | Hasselblad H-system medium-format autofocus bayonet mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `hasselblad-h/base` |
| Selected MVP profile | `hasselblad-h/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `hasselblad-h/base` | base | Hasselblad H-system bodies and HC/HCD lenses | large medium-format bayonet; nine-pin databus contact row at the bottom of the throat; leaf-shutter communication | — | single base interface: the H2 (2005) and H6D (2018) manuals give the same index position and clockwise attachment, and no source shows a mechanical change between body or lens generations; contact row, pin and index are scaled from maker figures; register and throat are chart values; lugs, ring diameters and screws remain stand-ins |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 61.63 (`secondary`) | mm |
| Nominal throat diameter | 67.5 (`secondary`) | mm |
| Effective clear aperture | 67.5 (`secondary`) | mm |
| Camera mount outer diameter | 80 (`photo_scaled`) | mm |
| Lens mount outer diameter | 78 (`photo_scaled`) | mm |
| Contact count | 9 (`conflicting`) | count |
| Lock rotation | 90 (`official`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `hasselblad-h/base`)

**Camera-side front view** — viewBox `-49 -51 98 100` · 54 elements in 4 layers · hash `1c1fac3a` ([standalone SVG](mounts/hasselblad-h-camera-front.svg))

**Lens-side rear view** — viewBox `-48 -50 96 98` · 48 elements in 4 layers · hash `0509e740` ([standalone SVG](mounts/hasselblad-h-lens-rear.svg))

**Axial / register schematic** — viewBox `-71 -53 81 102` · 14 elements in 2 layers · hash `abe3d89b` ([standalone SVG](mounts/hasselblad-h-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `hasselblad-h/base` | 0° | 0° | 360° | 0 | 33.75 |
| `body-mount-ring` | mount_ring | `hasselblad-h/base` | 0° | 0° | 360° | 33.75 | 40 |
| `body-slot-1` | bayonet_receiving_slot | `hasselblad-h/base` | 20° | 3° | 37° | 33.75 | 36.25 |
| `body-slot-2` | bayonet_receiving_slot | `hasselblad-h/base` | 140° | 123° | 157° | 33.75 | 36.25 |
| `body-slot-3` | bayonet_receiving_slot | `hasselblad-h/base` | 260° | 243° | 277° | 33.75 | 36.25 |
| `body-index-mark` | index_mark | `hasselblad-h/base` | 0° | unknown | unknown | unknown | 40.5 |
| `body-lock-pin` | lock_pin | `hasselblad-h/base` | 145° | unknown | unknown | unknown | 29 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `hasselblad-h/base` | 0° | 0° | 360° | 0 | 32.75 |
| `lens-mount-ring` | lens_mount_ring | `hasselblad-h/base` | 0° | 0° | 360° | 32.75 | 39 |
| `lens-lug-1` | bayonet_lug | `hasselblad-h/base` | 20° | 3° | 37° | 33.75 | 36.25 |
| `lens-lug-2` | bayonet_lug | `hasselblad-h/base` | 140° | 123° | 157° | 33.75 | 36.25 |
| `lens-lug-3` | bayonet_lug | `hasselblad-h/base` | 260° | 243° | 277° | 33.75 | 36.25 |
| `lens-index-mark` | index_mark | `hasselblad-h/base` | 0° | unknown | unknown | unknown | 39.5 |
| `lens-lock-notch` | lock_notch | `hasselblad-h/base` | 145° | unknown | unknown | unknown | 29 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `hasselblad-h/base` | 160° | 27 |  |
| body | 2 | `hasselblad-h/base` | 165° | 27 |  |
| body | 3 | `hasselblad-h/base` | 170° | 27 |  |
| body | 4 | `hasselblad-h/base` | 175° | 27 |  |
| body | 5 | `hasselblad-h/base` | 180° | 27 |  |
| body | 6 | `hasselblad-h/base` | 185° | 27 |  |
| body | 7 | `hasselblad-h/base` | 190° | 27 |  |
| body | 8 | `hasselblad-h/base` | 195° | 27 |  |
| body | 9 | `hasselblad-h/base` | 200° | 27 |  |
| lens | 1 | `hasselblad-h/base` | 160° | 27 |  |
| lens | 2 | `hasselblad-h/base` | 165° | 27 |  |
| lens | 3 | `hasselblad-h/base` | 170° | 27 |  |
| lens | 4 | `hasselblad-h/base` | 175° | 27 |  |
| lens | 5 | `hasselblad-h/base` | 180° | 27 |  |
| lens | 6 | `hasselblad-h/base` | 185° | 27 |  |
| lens | 7 | `hasselblad-h/base` | 190° | 27 |  |
| lens | 8 | `hasselblad-h/base` | 195° | 27 |  |
| lens | 9 | `hasselblad-h/base` | 200° | 27 |  |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 80 |
| `bayonet_lug_engagement` | 1.2 | 74 |
| `electrical_contact_plane` | 0.5 | 54 |
| `sensor_film_plane` | -61.63 | 69.7 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/hasselblad-h.mount.ts` (49000 bytes, content hash `7833b8de`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `hh-1` | secondary | Film and Digital Times / IB/E Optics mount chart. Accessed 2026-06-06. | [snapshot](https://www.fdtimes.com/wp-content/uploads/2017/05/81-82-FDTimes-IBE-Optics-Update.pdf) | 2026-06-06 | medium |
| `hh-2` | secondary | Hasselblad H mount body/lens visual references. Accessed 2026-06-06. | [snapshot](unknown) | unknown | low |
| `hh-3` | official | Victor Hasselblad AB, H2 User Manual, 2005, p. 6 (parts drawing, items 34, 42 and 44), p. 8 (step 8 and figures 5 and 8) and p. 30 (Attaching a lens). Accessed 2026-11-21. | [snapshot](https://www.manualslib.com/manual/66533/Hasselblad-H2.html) | 2026-11-21 | medium |
| `hh-4` | official | Victor Hasselblad AB, H6D User Guide, 2018, p. 51 (Change Lens) and p. 177 (Optional HC Lens Accessories, Macro Converter H photograph). The archive copy is a 192-page edition with the same sections on pp. 162 and 174. Accessed 2026-11-21. | [snapshot](https://www.manualslib.com/manual/1081614/Hasselblad-H6d.html) | 2026-11-21 | medium |
| `hh-5` | secondary | FUJIFILM Corporation, H MOUNT ADAPTER G Owner's Manual, pp. EN-5 (Parts of the Adapter) and EN-7 (Attaching Lenses). Accessed 2026-11-21. | [snapshot](https://www.manualslib.mx/manual/275971/Fujifilm-H-Mount-Adapter-G.html) | 2026-11-21 | medium |

#### Open questions

- Bayonet lug count, centre angles and spans, the ring outer diameters and the mount screws are stand-ins. No dimensioned H-mount drawing was found: searches for Victor Hasselblad AB and Fuji Photo Optical mount patents from 2000 to 2003 found only US 7,500,796 (accessory status detection, no mount geometry), no H service manual was located, and the H2 and H6D manuals print no mount dimensions. _(Needs Hasselblad or Fujifilm service data, a dimensioned third-party H-mount drawing, or a calibrated measurement of a body and lens. Searched again on 2026-11-21: Google Patents for Hasselblad lens-mount and bayonet filings from 1995 to 2020 (18 results); the only H-system hit is the US 7,500,796 family. Searched again on 2026-12-03: design patents of Victor Hasselblad AB (only the D443,632 adaptor frame of 2001 and the D400,226 viewfinder of 1998 surfaced; no H1 / H2 camera or HC lens design was found), Japanese publications of 富士写真光機 on interchangeable-lens mounts, contacts and bayonets around 2003 and Fujifilm mount-adapter patents for the H Mount Adapter G (no hit), and the H6D guide accessory photographs on pp. 177 and 178 (extension tubes, converters, Macro Converter H, CF Lens Adapter), which are about 400 px wide and too oblique to read claw ends. Japanese design registrations (意匠) for the GX645AF / H1 body and the Fujinon HC lenses, which would show front and rear elevations, were not searched.)_
- Contact row, pin and index positions are photo-scaled from oblique maker figures (about +/-8 degrees; contact radius 25.5 to 29 mm and pin radius 26.5 to 33 mm, depending on which ring edge the 67.5 mm chart diameter refers to). Contact pad size and pinout are not sourced, and the pin's lock function is inferred from its place beside the lens release control. _(Replace with dimensioned positions from service data or a measured sample.)_
- Contact count: three maker figures of body-side H mounts show nine pins (H2 manual p. 6 body drawing, Macro Converter H photograph, Fujifilm adapter drawing), but the H2 manual's lens-rear drawing on the same page shows ten pads. _(Count the pads on a straight-on photograph of an HC lens rear, or use a service pinout. Rechecked 2026-12-03: the H2 manual p. 6 lens drawing is a vector perspective too oblique to settle the count; no Wikimedia Commons photograph of an HC lens rear was found; a used-equipment product page with rear photographs (Kamerastore, HC 80 mm) refused the request (HTTP 429) and was not retried.)_
- Lock rotation is the H2 manual's wording, approximately one quarter turn; the exact detent angle is not sourced. The H6D guide gives the direction only. _(Upgrade from a service drawing or a measured rotation between the index marks.)_

### `hasselblad-v` — Hasselblad V

| Field | Value |
|---|---|
| Mount ID | `hasselblad-v` |
| Display label | Hasselblad V |
| Project note | Hasselblad V-system medium-format bayonet mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `hasselblad-v/base` |
| Selected MVP profile | `hasselblad-v/base` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `hasselblad-v/base` | base | Hasselblad 500-series, 2000-series and 200-series bodies with C, CF, CB, CFi, F and other V lenses, 1957 onward; not the 1600F / 1000F mount | four body retaining flanges; mounting index at 12 o'clock; rotation stop pin; lens release button; body drive shaft key and lens drive coupling | electrical contacts | F lenses have no leaf shutter but keep the same bayonet and drive coupling, so they need no profile of their own |
| `hasselblad-v/databus` | variant | FE lenses on 200-series bodies such as the 203FE; CFE lenses carry the same data-bus connections for the 200 series | four data-bus contact pins in the lens bayonet plate and matching body contacts | — | the lens reports its aperture setting to the body metering system |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 74.9 (`secondary`) | mm |
| Nominal throat diameter | 69 (`secondary`) | mm |
| Effective clear aperture | 69 (`secondary`) | mm |
| Camera mount outer diameter | 75.5 (`photo_scaled`) | mm |
| Lens mount outer diameter | 74.4 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 72 (`official`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `hasselblad-v/base`)

**Camera-side front view** — viewBox `-46 -48 92 94` · 42 elements in 4 layers · hash `29066b3b` ([standalone SVG](mounts/hasselblad-v-camera-front.svg))

**Lens-side rear view** — viewBox `-45 -48 90 93` · 29 elements in 4 layers · hash `1423d33a` ([standalone SVG](mounts/hasselblad-v-lens-rear.svg))

**Axial / register schematic** — viewBox `-84 -52 93 100` · 12 elements in 2 layers · hash `6e04e375` ([standalone SVG](mounts/hasselblad-v-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `hasselblad-v/base` | 0° | 0° | 360° | 0 | 34.5 |
| `body-mount-ring` | mount_ring | `hasselblad-v/base` | 0° | 0° | 360° | 34.5 | 37.8 |
| `body-slot-1` | bayonet_receiving_slot | `hasselblad-v/base` | 47° | 34° | 60° | 34.5 | 36.3 |
| `body-slot-2` | bayonet_receiving_slot | `hasselblad-v/base` | 136° | 121° | 151° | 34.5 | 36.3 |
| `body-slot-3` | bayonet_receiving_slot | `hasselblad-v/base` | 226° | 212° | 240° | 34.5 | 36.3 |
| `body-slot-4` | bayonet_receiving_slot | `hasselblad-v/base` | 314.5° | 300° | 329° | 34.5 | 36.3 |
| `body-index-mark` | index_mark | `hasselblad-v/base` | 0° | 0° | 0° | 33.6 | 33.6 |
| `body-stop-pin` | alignment_pin | `hasselblad-v/base` | 153° | 153° | 153° | 34.8 | 34.8 |
| `body-release-button` | lens_release_button | `hasselblad-v/base` | 135° | unknown | unknown | unknown | 47 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `hasselblad-v/base` | 0° | 0° | 360° | 0 | 34.3 |
| `lens-mount-ring` | lens_mount_ring | `hasselblad-v/base` | 0° | 0° | 360° | 34.3 | 37.2 |
| `lens-lug-1` | bayonet_lug | `hasselblad-v/base` | 29° | 5° | 53° | 34.3 | 36.1 |
| `lens-lug-2` | bayonet_lug | `hasselblad-v/base` | 122° | 97° | 147° | 34.3 | 36.1 |
| `lens-lug-3` | bayonet_lug | `hasselblad-v/base` | 209.5° | 185° | 234° | 34.3 | 36.1 |
| `lens-lug-4` | bayonet_lug | `hasselblad-v/base` | 300° | 275° | 325° | 34.3 | 36.1 |
| `lens-index-mark` | index_mark | `hasselblad-v/base` | 0° | unknown | unknown | unknown | unknown |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `hasselblad-v/databus` | 97° | 33.3 | data-bus line (signal assignment not published) |
| body | 2 | `hasselblad-v/databus` | 104° | 33.3 | data-bus line (signal assignment not published) |
| body | 3 | `hasselblad-v/databus` | 111° | 33.3 | data-bus line (signal assignment not published) |
| body | 4 | `hasselblad-v/databus` | 118° | 33.3 | data-bus line (signal assignment not published) |
| lens | 1 | `hasselblad-v/databus` | 97° | 33.3 | data-bus line (signal assignment not published) |
| lens | 2 | `hasselblad-v/databus` | 104° | 33.3 | data-bus line (signal assignment not published) |
| lens | 3 | `hasselblad-v/databus` | 111° | 33.3 | data-bus line (signal assignment not published) |
| lens | 4 | `hasselblad-v/databus` | 118° | 33.3 | data-bus line (signal assignment not published) |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `lens-drive-shaft` | both | `hasselblad-v/base` | winding turns the key to cock the lens shutter and open it for viewing; on release the key turns back to close the shutter, stop the lens down and fire it |
| `drive-shaft-index-dot` | body | `hasselblad-v/base` | the key slot points at this dot when the body is cocked |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 75.5 |
| `body_rear_plate` | -71.4 | unknown |
| `sensor_film_plane` | -74.9 | 79.2 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/hasselblad-v.mount.ts` (54925 bytes, content hash `4a16f602`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `hv-1` | secondary | “Flange focal distance,” Wikipedia, revision 1389053397 (2026-12-01). Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `hv-2` | secondary | Film and Digital Times / IB/E Optics mount chart. Accessed 2026-06-06. | [snapshot](https://www.fdtimes.com/wp-content/uploads/2017/05/81-82-FDTimes-IBE-Optics-Update.pdf) | 2026-06-06 | medium |
| `hv-3` | service_manual | Victor Hasselblad AB, Service Manual, Camera body 503CW (with 501C, 503CXi, 503CX, 500C/M and 501CM sections), October 1996, revised to January 2001: p. 4:6 (PDF p. 18); p. 5:1 Fig. 29 (PDF p. 19); pp. 5:2 and 5:3 (PDF pp. 20 and 21); p. 6:1 Figs. 55 and 56 (PDF p. 32); section 11 exploded view and parts list (PDF pp. 44 and 45). Accessed 2026-11-21. | [snapshot](https://www.scribd.com/document/496560651/Hasselblad-500-503-Sm-En) | 2026-11-21 | medium |
| `hv-4` | official | Victor Hasselblad AB, Hasselblad 503cx / 500C/M Instruction Manual: p. 6 (drive shaft and lens drive coupling illustration), p. 7 (attaching and removing the lens), p. 32 (Camera Body Dimensions). Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/hasselblad/hasselblad_503cx.pdf) | 2026-11-21 | medium |
| `hv-5` | official | Victor Hasselblad AB, Hasselblad 500C Instructions for Use, “Changing lenses” and “Shutter setting”: p. 21 with Figs. 20 and 21 in the later printing, p. 15 with Figs. 16 and 17 in the earlier printing. Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/hasselblad/hasselblad_500c.pdf) | 2026-11-21 | high |
| `hv-6` | official | Victor Hasselblad AB, Hasselblad 203FE Instruction Manual: p. 5 (Parts and Components, items 62 to 65), p. 30 (FE Lenses), p. 79 (troubleshooting) and the Lens Mount line of the specifications. Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/hasselblad/hasselblad_203fe.pdf) | 2026-11-21 | low |
| `hv-7` | official | Victor Hasselblad AB, Hasselblad CFi, CFE Lenses Instruction Manual: parts list item 8 and the closing description. Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/hasselblad/hasselblad_cfi_cfe_lenses.pdf) | 2026-11-21 | high |
| `hv-p1` | patent | A. P. Svensson, assignor to F. V. Hasselblad, US2526433A, “Mount for camera lenses” (Swedish priority 1944). Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US2526433A/en) | 2026-06-06 | low |
| `hv-p2` | patent | B. H. Hedén, assignor to F. V. Hasselblad, US2992602A, “Mirror reflex cameras” (Swedish priority 1957): col. 2, about lines 40 to 50, col. 3, about lines 35 to 47, and Figs. 6 to 12. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/dc/6c/c2/acd86cc4baf922/US2992602.pdf) | 2026-11-21 | high |
| `hv-p3` | patent | A. I. Alfredsson, assignor to F. V. Hasselblad, US3715965A, “Preset diaphragm for interchangeable lenses of single-lens mirror reflex cameras” (Swedish priority 1970). Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/6c/96/ea/4aa2458019574d/US3715965.pdf) | 2026-11-21 | medium |
| `hv-p4` | patent | R. G. Fransson, assignor to Victor Hasselblad AB, US4954092A, “Electrical contact unit” (Swedish priority 1987): col. 3, about lines 21 to 66, and col. 4, about lines 49 to 53. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/5d/3a/1e/6e137b6df2bc75/US4954092.pdf) | 2026-11-21 | medium |
| `hv-p4f` | patent_figure | US4954092A, FIGS. 4 and 5: camera-front view of the body mount and view of the mounting end of the lens. Undimensioned drawings, scaled for this spec. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/5d/3a/1e/6e137b6df2bc75/US4954092.pdf) | 2026-11-21 | medium |

#### Open questions

- The flange edges, the ring radii, index dot and release button are scaled from a small dimensioned drawing in the owner manual (about 0.5 deg and 0.3 mm per pixel; the four stated dimensions on that page give scales that differ by up to 1.5 percent). The flange centres read 47, 136, 226 and 314.5 deg, which may be a nominal 45, 135, 225 and 315. Flange thickness is not given anywhere. _(Replace with a dimensioned Hasselblad front-plate drawing (front bayonet plate 40403) or a measured body.)_
- The lens lugs are scaled from one undimensioned patent figure (US4954092 FIG. 5: four lugs of 48 to 50 deg with openings of 38 to 44 deg), which agrees with the one opening visible in the owner-manual lens drawing (503cx manual p. 6, 149 to 185 deg). Both drawings show the mounted lens, and both put each lug only 27 to 31 deg clockwise of a lug centred in a body gap, so they imply a turn of about 30 deg, not the 72 deg (1/5 of a revolution) the 500C manual states. A 72 deg turn would carry each lug past its flange. The lock rotation is left at the maker's stated figure; the reason for the single starting point is also unresolved, because the patent draws four near-equal lugs. _(Measure a V lens rear or find a Carl Zeiss C / CF lens service drawing of the bayonet plate (the CB / CFE / CFi lens service manual was not reachable).)_
- The point where lens catch lever 103440 engages the lens is not shown in the sources used, so no lock pin or lock notch is drawn; only the release button and the stop pin are placed. The stop pin is identified from the exploded-view leader, not from text. _(Read the lens catch position from a front-plate drawing or a photo taken square to the mount with the lens removed. Rechecked 2026-12-03 in the 503CW service manual [hv-3]: Fig. 55 (p. 6:1) and the section 11 exploded view draw lens catch 103440, cover plate 105107 and spring 816858 on the back of the front plate, but in oblique perspective with no front view, so the engagement angle cannot be read. Section 6:2 (Fig. 57) also states that locating pin 812202 sits in a 1.15 mm hole and stands 1.40 mm proud of the front bayonet plate; the pin drawn at 152.7 deg in Fig. 29 is about 1.1 mm across, which fits that hole as well as stop pin 836107, so which part it is stays open and no protrusion is assigned to it.)_
- Drive key and stop pin radii rest on service manual Fig. 29 scaled to the 69 mm throat; the owner-manual front view scales the key to 27.4 mm instead of 26.4 mm. The four upper flange screws are not placed. The lens-side radii are scaled through that same key radius. _(Upgrade from a dimensioned front gear / front plate drawing or a measured body and lens.)_
- Data-bus variant: the count of four is stated by Hasselblad, but the contact angles and pitch radius come from one perspective figure and are good to about 15 deg; contact size, protrusion and signal assignment are unknown, and no body-side view of the contacts was found. _(Read the contact positions from the 203FE / 205 service manual front-plate pages or a measured FE lens and 200-series body. No 200-series service manual was located in this pass (2026-12-03).)_
- The 74.9 mm register is still a secondary value. The factory gauges give 71.40 mm from the front bayonet to the body rear plate; the film magazine manual's 3.55 mm picture-frame distance would make 74.95 mm, but that manual has no second copy to cite. _(Cite a Hasselblad or Carl Zeiss statement of the flange focal distance. Searched 2026-12-03: the current Wikipedia revision (74.90 mm) and, in search results, Ken Rockwell's and lens-db's Zeiss C / CF lens pages give 74.9 mm without citing a maker document; the ZEISS historical-products download page lists no Hasselblad V lens data sheets.)_

### `hasselblad-xcd` — Hasselblad XCD

| Field | Value |
|---|---|
| Mount ID | `hasselblad-xcd` |
| Display label | Hasselblad XCD |
| Project note | Hasselblad XCD mirrorless medium-format bayonet mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `hasselblad-xcd/base` |
| Selected MVP profile | `hasselblad-xcd/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `hasselblad-xcd/base` | base | Hasselblad XCD lenses and X-system bodies (X1D, X1D II, X2D, 907X) | short-register mirrorless medium-format bayonet with three body claws; nine-contact row at the bottom of the throat | SLR mirror box spacing | single base interface: the maker lists XCD lenses for all X-system and 907X cameras, and no source shows a change in drawn geometry between bodies; body claws, ring, ring screws, lock pin and contact row are scaled from the US D829,800 front elevation and cross-checked on the X1D User Guide render; the lens lug arcs and the lens flange are not sourced |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 18.14 (`secondary`) | mm |
| Nominal throat diameter | 61 (`secondary`) | mm |
| Effective clear aperture | 61 (`secondary`) | mm |
| Camera mount outer diameter | 76.2 (`photo_scaled`) | mm |
| Lens mount outer diameter | unknown (`unknown`) | mm |
| Contact count | 9 (`secondary`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `hasselblad-xcd/base`)

**Camera-side front view** — viewBox `-47 -49 94 96` · 54 elements in 4 layers · hash `47b24c23` ([standalone SVG](mounts/hasselblad-xcd-camera-front.svg))

**Lens-side rear view** — viewBox `-46 -49 92 95` · 48 elements in 4 layers · hash `40700551` ([standalone SVG](mounts/hasselblad-xcd-lens-rear.svg))

**Axial / register schematic** — viewBox `-27 -51 36 98` · 14 elements in 2 layers · hash `dbba74d5` ([standalone SVG](mounts/hasselblad-xcd-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `hasselblad-xcd/base` | 0° | 0° | 360° | 0 | 30.5 |
| `body-mount-ring` | mount_ring | `hasselblad-xcd/base` | 0° | 0° | 360° | 32.1 | 38.1 |
| `body-slot-1` | bayonet_receiving_slot | `hasselblad-xcd/base` | 51.25° | 28° | 74.5° | 30.5 | 32.1 |
| `body-slot-2` | bayonet_receiving_slot | `hasselblad-xcd/base` | 167.25° | 127° | 207.5° | 30.5 | 32.1 |
| `body-slot-3` | bayonet_receiving_slot | `hasselblad-xcd/base` | 297.25° | 268° | 326.5° | 30.5 | 32.1 |
| `body-index-mark` | index_mark | `hasselblad-xcd/base` | 0° | unknown | unknown | unknown | 38.6 |
| `body-lock-pin` | lock_pin | `hasselblad-xcd/base` | 132.5° | unknown | unknown | unknown | 34.6 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `hasselblad-xcd/base` | 0° | 0° | 360° | 0 | unknown |
| `lens-mount-ring` | lens_mount_ring | `hasselblad-xcd/base` | 0° | 0° | 360° | unknown | unknown |
| `lens-lug-1` | bayonet_lug | `hasselblad-xcd/base` | 51.25° | 28° | 74.5° | 30.5 | 32.1 |
| `lens-lug-2` | bayonet_lug | `hasselblad-xcd/base` | 167.25° | 141° | 193.5° | 30.5 | 32.1 |
| `lens-lug-3` | bayonet_lug | `hasselblad-xcd/base` | 297.25° | 268° | 326.5° | 30.5 | 32.1 |
| `lens-index-mark` | index_mark | `hasselblad-xcd/base` | 0° | unknown | unknown | unknown | unknown |
| `lens-lock-notch` | lock_notch | `hasselblad-xcd/base` | 132.5° | unknown | unknown | unknown | 34.6 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `hasselblad-xcd/base` | 160.8° | 27.1 |  |
| body | 2 | `hasselblad-xcd/base` | 165.6° | 27.1 |  |
| body | 3 | `hasselblad-xcd/base` | 170.4° | 27.1 |  |
| body | 4 | `hasselblad-xcd/base` | 175.2° | 27.1 |  |
| body | 5 | `hasselblad-xcd/base` | 180° | 27.1 |  |
| body | 6 | `hasselblad-xcd/base` | 184.8° | 27.1 |  |
| body | 7 | `hasselblad-xcd/base` | 189.6° | 27.1 |  |
| body | 8 | `hasselblad-xcd/base` | 194.4° | 27.1 |  |
| body | 9 | `hasselblad-xcd/base` | 199.2° | 27.1 |  |
| lens | 1 | `hasselblad-xcd/base` | 160.8° | 27.1 |  |
| lens | 2 | `hasselblad-xcd/base` | 165.6° | 27.1 |  |
| lens | 3 | `hasselblad-xcd/base` | 170.4° | 27.1 |  |
| lens | 4 | `hasselblad-xcd/base` | 175.2° | 27.1 |  |
| lens | 5 | `hasselblad-xcd/base` | 180° | 27.1 |  |
| lens | 6 | `hasselblad-xcd/base` | 184.8° | 27.1 |  |
| lens | 7 | `hasselblad-xcd/base` | 189.6° | 27.1 |  |
| lens | 8 | `hasselblad-xcd/base` | 194.4° | 27.1 |  |
| lens | 9 | `hasselblad-xcd/base` | 199.2° | 27.1 |  |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 76.2 |
| `bayonet_lug_engagement` | unknown | 64.2 |
| `electrical_contact_plane` | unknown | 54.2 |
| `sensor_film_plane` | -18.14 | 54.78 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/hasselblad-xcd.mount.ts` (50773 bytes, content hash `95c94be6`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `xcd-1` | secondary | “Flange focal distance,” Wikipedia, revision 1389053397 (2026-12-01). Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `xcd-3` | official | Victor Hasselblad AB, X1D User Guide, version 1.8, 2017-12-19, p. 10 (sensor dimensions), pp. 51–52 (Remove and Attach a Lens) and p. 140 (Clean the Sensor Filter). The archive copy is an earlier 124-page edition with the same sections on pp. 51 and 123. Accessed 2026-12-03. | [snapshot](https://www.manualslib.com/manual/1232924/Hasselblad-X1d.html) | 2026-11-21 | medium |
| `xcd-4` | secondary | “Hasselblad XCD mount lenses,” ISO3200.org reference page. Accessed 2026-11-21. | [snapshot](https://iso3200.org/blog/?page_id=1085) | 2026-11-21 | low |
| `xcd-p1f` | patent_figure | P. Heyden, assignor to Hasselblad S.a.r.l., US D829,800 S, “Camera” (filed 2017-02-22, granted 2018-10-02; priority EM 003379072-0001 of 2016-09-14), FIG. 3 (front elevation view). Undimensioned design drawing, scaled for this spec. Accessed 2026-12-03. | [snapshot](https://patentimages.storage.googleapis.com/72/c4/84/eca0229caa621b/USD829800.pdf) | 2026-12-03 | medium |

#### Open questions

- Lens lug arcs, the lens flange and the lens rear opening are not sourced: no lens-rear figure, photograph with a second stable copy, or dimension was found. Each lens lug is drawn centred behind its claw at the shorter of the claw and its entry gap (46.5, 52.5 and 58.5 deg), an upper bound; claw 2 (80.5 deg) is longer than any entry gap (52.5 to 61.5 deg), so at least that lug is shorter than its claw. _(Needs a square-on XCD lens-rear photograph or a lens design drawing. Searched 2026-12-03: Google Patents design patents of Hasselblad S.a.r.l. and Victor Hasselblad AB (US D795,325 X1D camera, drawn with the body cap on; US D829,800 and D868,868 concept body; no XCD lens design found), XCD 2,5/38V and XCD 20-35 quick start guides (no rear view), X1D guide pp. 52 and 140 (no lens rear), Lensrentals blog search for an XCD teardown (none), Chinese search for 维克多哈苏 镜头 卡口 (no hit). Japanese design registrations (意匠, JP1587264S is the concept body) and EUIPO designs for XCD lenses were not searched.)_
- The lock rotation is not stated: the user guide gives only the clockwise direction. If each lug turns from the centre of the gap anticlockwise of its claw to the claw centre, the turn is about 54 deg (claw 1), 66 deg (claw 2) and 60 deg (claw 3), so the claw layout bounds it but does not fix it. The earlier 60 deg value was an unsourced stand-in. _(Upgrade from a lens-rear figure, service data or a measured rotation between the red marks.)_
- Every radius rests on taking the 61 mm throat of one secondary page as the claw-tip circle of US D829,800 FIG. 3. If 61 mm is instead the ring bore, all lengths shrink by 5 percent (claw tips 58 mm, ring outer 72.5 mm, screw circle 66.3 mm). The design figure is undimensioned, and its body is a concept, not the X1D; the claw ends (good to about 1 deg in the figure) agree with the oblique X1D render only within about 4 deg. _(Replace with Hasselblad service data, a dimensioned third-party X-mount drawing, or a calibrated measurement of a body. Claw thickness and the axial positions of the claw and contact planes are not given anywhere.)_
- Contact pad size, protrusion and pinout are not sourced; the nine contacts are counted on the body in both figures, and the lens pads are assumed to mate one to one. FIG. 3 also draws an unlabelled 2.3 mm circle at 0 deg and 27.2 mm radius inside the top of the throat, in the gap between claws 3 and 1, below the top ring screw; the X1D render shows a small feature at the same place. Its function is unknown and it is not drawn. _(Replace with service data or a measured sample.)_
- The user guide's red-mark callout and the top ring screw fall at the same place in the figures; whether the red mark is a separate dot beside that screw is not visible, and the design figure does not draw it. The pin scaled as the lock pin is not labelled in either source. _(Check against a straight-on photograph of the body mount with a known scale.)_
- The 18.14 mm register and 61 mm throat have no maker-stated value: Hasselblad's X1D guide, X2D II data sheet and XCD lens data sheets do not print them, and the adapter lengths Hasselblad lists (XH 53 mm, XV 64 mm, XPan 21.4 mm) are overall lengths, not register differences. Wikipedia now adds a +0.05/−0.00 tolerance to the register, also without a citation. _(Upgrade if Hasselblad publishes the mount dimensions or a service drawing is found.)_

### `l-mount` — L-Mount

| Field | Value |
|---|---|
| Mount ID | `l-mount` |
| Display label | L-Mount |
| Project note | Leica/Panasonic/Sigma L-Mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `l-mount/base` |
| Selected MVP profile | `l-mount/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `l-mount/base` | base | all L-Mount lenses and bodies (APS-C TL and full-frame SL), 2014–present | four bayonet lugs; locking pin/notch at 4:30; mounting index; ten-contact electrical block at the top (11–1 o'clock) | all mechanical couplings (fully electronic) | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 20 (`official`) | mm |
| Nominal throat diameter | 51.6 (`official`) | mm |
| Effective clear aperture | 51.6 (`official`) | mm |
| Camera mount outer diameter | 62 (`photo_scaled`) | mm |
| Lens mount outer diameter | 60 (`photo_scaled`) | mm |
| Contact count | 10 (`secondary`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | unknown (`unknown`) | — |

#### Figures (selected profile `l-mount/base`)

**Camera-side front view** — viewBox `-38 -40 76 78` · 60 elements in 4 layers · hash `24660a32` ([standalone SVG](mounts/l-mount-camera-front.svg))

**Lens-side rear view** — viewBox `-37 -39 74 76` · 52 elements in 4 layers · hash `343c976e` ([standalone SVG](mounts/l-mount-lens-rear.svg))

**Axial / register schematic** — viewBox `-27 -42 35 80` · 14 elements in 2 layers · hash `1b5ff790` ([standalone SVG](mounts/l-mount-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `l-mount/base` | 0° | 0° | 360° | 0 | 25.8 |
| `body-mount-ring` | mount_ring | `l-mount/base` | 0° | 0° | 360° | 25.8 | 31 |
| `body-slot-1` | bayonet_receiving_slot | `l-mount/base` | 45° | 28° | 62° | 25.8 | 28.8 |
| `body-slot-2` | bayonet_receiving_slot | `l-mount/base` | 135° | 118° | 152° | 25.8 | 28.8 |
| `body-slot-3` | bayonet_receiving_slot | `l-mount/base` | 225° | 208° | 242° | 25.8 | 28.8 |
| `body-slot-4` | bayonet_receiving_slot | `l-mount/base` | 315° | 298° | 332° | 25.8 | 28.8 |
| `body-index-mark` | index_mark | `l-mount/base` | 180° | unknown | unknown | unknown | 31.5 |
| `body-lock-pin` | lock_pin | `l-mount/base` | 135° | unknown | unknown | unknown | 26.5 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `l-mount/base` | 0° | 0° | 360° | 0 | 24.8 |
| `lens-mount-ring` | lens_mount_ring | `l-mount/base` | 0° | 0° | 360° | 24.8 | 30 |
| `lens-lug-1` | bayonet_lug | `l-mount/base` | 45° | 28° | 62° | 25.8 | 28.8 |
| `lens-lug-2` | bayonet_lug | `l-mount/base` | 135° | 118° | 152° | 25.8 | 28.8 |
| `lens-lug-3` | bayonet_lug | `l-mount/base` | 225° | 208° | 242° | 25.8 | 28.8 |
| `lens-lug-4` | bayonet_lug | `l-mount/base` | 315° | 298° | 332° | 25.8 | 28.8 |
| `lens-index-mark` | index_mark | `l-mount/base` | 180° | unknown | unknown | unknown | 30.5 |
| `lens-lock-notch` | lock_notch | `l-mount/base` | 135° | unknown | unknown | unknown | 26.5 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `l-mount/base` | 330° | 23.5 |  |
| body | 2 | `l-mount/base` | 336° | 23.5 |  |
| body | 3 | `l-mount/base` | 342° | 23.5 |  |
| body | 4 | `l-mount/base` | 348° | 23.5 |  |
| body | 5 | `l-mount/base` | 354° | 23.5 |  |
| body | 6 | `l-mount/base` | 0° | 23.5 |  |
| body | 7 | `l-mount/base` | 6° | 23.5 |  |
| body | 8 | `l-mount/base` | 12° | 23.5 |  |
| body | 9 | `l-mount/base` | 18° | 23.5 |  |
| body | 10 | `l-mount/base` | 24° | 23.5 |  |
| lens | 1 | `l-mount/base` | 330° | 23.5 |  |
| lens | 2 | `l-mount/base` | 336° | 23.5 |  |
| lens | 3 | `l-mount/base` | 342° | 23.5 |  |
| lens | 4 | `l-mount/base` | 348° | 23.5 |  |
| lens | 5 | `l-mount/base` | 354° | 23.5 |  |
| lens | 6 | `l-mount/base` | 0° | 23.5 |  |
| lens | 7 | `l-mount/base` | 6° | 23.5 |  |
| lens | 8 | `l-mount/base` | 12° | 23.5 |  |
| lens | 9 | `l-mount/base` | 18° | 23.5 |  |
| lens | 10 | `l-mount/base` | 24° | 23.5 |  |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 62 |
| `bayonet_lug_engagement` | 1 | 55 |
| `electrical_contact_plane` | 0.5 | 49 |
| `sensor_film_plane` | -20 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/l-mount.mount.ts` (42783 bytes, content hash `90e54dd8`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `lm-official-1` | official | L-Mount Alliance, “L-Mount | Overview.” Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20251116195834/https://l-mount.com/en/Overview) | 2025-11-16 | high |
| `lm-1` | secondary | “L-Mount,” Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20251203103305/https://en.wikipedia.org/wiki/L-Mount) | 2025-12-03 | high |
| `lm-2` | secondary | “Lens Mounts: L-Mount,” JAPB (japb.net). Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20250618064650/https://japb.net/theory/lensmounts/l-mount/) | 2025-06-18 | medium |

#### Open questions

- Lug angular spans, the mounting-index clock position, and the lock rotation angle/direction are photo-scaled or undocumented; per-contact clock positions are interpolated within the documented 11–1 o'clock (top) band. _(Upgrade to an official L-Mount drawing or measured sample.)_

### `leica-ltm` — Leica LTM / M39

| Field | Value |
|---|---|
| Mount ID | `leica-ltm` |
| Display label | Leica LTM / M39 |
| Project note | Leica thread mount 39 mm screw interface. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `threaded` (lock `friction_shoulder`) |
| Base profile | `leica-ltm/base` |
| Selected MVP profile | `leica-ltm/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `leica-ltm/base` | base | Leica screw-mount / M39 rangefinder lenses | 39 mm screw thread; friction seating shoulder | bayonet lugs; electrical contacts | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 28.8 (`secondary`) | mm |
| Nominal throat diameter | 39 (`secondary`) | mm |
| Effective clear aperture | 39 (`secondary`) | mm |
| Camera mount outer diameter | 46 (`photo_scaled`) | mm |
| Lens mount outer diameter | 44 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 360 (`secondary`) | deg |
| Lock direction | clockwise (`secondary`) | — |

#### Figures (selected profile `leica-ltm/base`)

**Camera-side front view** — viewBox `-28 -30 56 58` · 16 elements in 3 layers · hash `166e184e` ([standalone SVG](mounts/leica-ltm-camera-front.svg))

**Lens-side rear view** — viewBox `-27 -28 54 55` · 20 elements in 3 layers · hash `0c6b341f` ([standalone SVG](mounts/leica-ltm-lens-rear.svg))

**Axial / register schematic** — viewBox `-34 -32 41 60` · 12 elements in 2 layers · hash `7551ad0e` ([standalone SVG](mounts/leica-ltm-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-thread-throat` | body_throat | `leica-ltm/base` | 0° | 0° | 360° | 0 | 19.5 |
| `body-mount-ring` | mount_ring | `leica-ltm/base` | 0° | 0° | 360° | 19.5 | 23 |
| `body-thread-start` | thread_start | `leica-ltm/base` | 0° | unknown | unknown | 18.5 | 19.5 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `leica-ltm/base` | 0° | 0° | 360° | 0 | 18.5 |
| `lens-thread` | male_thread | `leica-ltm/base` | 0° | 0° | 360° | 18.5 | 19.5 |
| `lens-mount-ring` | lens_mount_ring | `leica-ltm/base` | 0° | 0° | 360° | 19.5 | 22 |
| `lens-thread-start` | thread_start | `leica-ltm/base` | 0° | unknown | unknown | 18.5 | 19.5 |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 46 |
| `bayonet_lug_engagement` | 1.2 | 39 |
| `sensor_film_plane` | -28.8 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/leica-ltm.mount.ts` (15635 bytes, content hash `285cfa96`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `ltm-1` | secondary | “Leica M39 lens mount,” Wikipedia. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260513020949/https://en.wikipedia.org/wiki/Leica_M39_lens_mount) | 2026-05-13 | medium |
| `ltm-2` | secondary | “Flange focal distance,” Wikipedia. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260526152456/https://en.wikipedia.org/wiki/Flange_focal_distance) | 2026-05-26 | medium |

#### Open questions

- Thread start clocking is not meaningful across generic screw-mount bodies and is diagrammed representatively. _(Keep as representative unless adding a specific camera-body thread-start variant.)_

### `leica-m` — Leica M

| Field | Value |
|---|---|
| Mount ID | `leica-m` |
| Display label | Leica M |
| Project note | Leica M bayonet rangefinder mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `leica-m/base` |
| Selected MVP profile | `leica-m/6-bit` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `leica-m/base` | base | all Leica M lenses and bodies, 1954–present | four bayonet lugs with one keyed lug/slot pair; tactile orientation notch/protuberance; mounting index; rangefinder-lever access / selected-lug control cam | electrical contacts (rangefinder mechanical interface) | — |
| `leica-m/6-bit` | variant | 6-bit-coded M lenses (digital M era) | 6-bit lens-identification coding (six white/black marks on the flange) | — | camera reads lens identity optically |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 27.8 (`secondary`) | mm |
| Nominal throat diameter | 44 (`secondary`) | mm |
| Effective clear aperture | 44 (`secondary`) | mm |
| Camera mount outer diameter | 52 (`photo_scaled`) | mm |
| Lens mount outer diameter | 50 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | unknown (`unknown`) | — |

#### Figures (selected profile `leica-m/6-bit`)

**Camera-side front view** — viewBox `-32 -33 64 65` · 39 elements in 4 layers · hash `c699e340` ([standalone SVG](mounts/leica-m-camera-front.svg))

**Lens-side rear view** — viewBox `-32 -32 64 64` · 34 elements in 4 layers · hash `06441574` ([standalone SVG](mounts/leica-m-lens-rear.svg))

**Axial / register schematic** — viewBox `-34 -36 41 68` · 12 elements in 2 layers · hash `26a77b15` ([standalone SVG](mounts/leica-m-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `leica-m/base` | 0° | 0° | 360° | 0 | 22 |
| `body-mount-ring` | mount_ring | `leica-m/base` | 0° | 0° | 360° | 22 | 26 |
| `body-slot-1` | bayonet_receiving_slot | `leica-m/base` | 45° | 23° | 67° | 22 | 25.5 |
| `body-slot-2` | bayonet_receiving_slot | `leica-m/base` | 135° | 121° | 149° | 22 | 25.5 |
| `body-slot-3` | bayonet_receiving_slot | `leica-m/base` | 225° | 211° | 239° | 22 | 25.5 |
| `body-slot-4` | bayonet_receiving_slot | `leica-m/base` | 315° | 301° | 329° | 22 | 25.5 |
| `body-index-mark` | index_mark | `leica-m/base` | 0° | unknown | unknown | unknown | 26.5 |
| `body-lock-pin` | alignment_pin | `leica-m/base` | 45° | 45° | 45° | 24.5 | 24.5 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `leica-m/base` | 0° | 0° | 360° | 0 | 21 |
| `lens-mount-ring` | lens_mount_ring | `leica-m/base` | 0° | 0° | 360° | 21 | 25.5 |
| `lens-lug-1` | bayonet_lug | `leica-m/base` | 45° | 23° | 67° | 22 | 25.5 |
| `lens-lug-2` | bayonet_lug | `leica-m/base` | 135° | 121° | 149° | 22 | 25.5 |
| `lens-lug-3` | bayonet_lug | `leica-m/base` | 225° | 211° | 239° | 22 | 25.5 |
| `lens-lug-4` | bayonet_lug | `leica-m/base` | 315° | 301° | 329° | 22 | 25.5 |
| `lens-index-mark` | index_mark | `leica-m/base` | 0° | unknown | unknown | unknown | 26 |
| `lens-lock-notch` | lock_notch | `leica-m/base` | 45° | 45° | 45° | 24.5 | 24.5 |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `rangefinder-coupling-cam` | both | `leica-m/base` | allows rangefinder-lever access and selected-lug control-cam actuation |
| `six-bit-coding` | lens | `leica-m/6-bit` | optical lens-identification coding |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 52 |
| `bayonet_lug_engagement` | 1 | 48 |
| `sensor_film_plane` | -27.8 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/leica-m.mount.ts` (29645 bytes, content hash `8f6e9792`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `leicam-1` | secondary | “Leica M mount,” Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20221225162235/https://en.wikipedia.org/wiki/Leica_M_mount) | 2022-12-25 | medium |
| `leicam-3` | secondary | Film and Digital Times / IB/E Optics mount chart. Accessed 2026-06-06. | [snapshot](https://www.fdtimes.com/wp-content/uploads/2017/05/81-82-FDTimes-IBE-Optics-Update.pdf) | 2026-06-06 | medium |
| `leicam-2` | secondary | “Lens Mounts: Leica M,” JAPB (japb.net). Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20250429113337/https://japb.net/theory/lensmounts/leica-m/) | 2025-04-29 | medium |
| `leicam-p1` | patent | US2618201A, “Apparatus for detachably attaching camera objectives to cameras.” Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US2618201A/en) | 2026-06-06 | high |

#### Open questions

- US2618201A supports the four-lug bayonet, keyed lug/slot, tactile notch/protuberance, selected-lug cam, and rangefinder-lever access recess; exact Leica M production lug clocking/spans, production sprung-lock details, the mounting-index clock position, and 6-bit-coding positions still need an official drawing or measured sample. _(Upgrade to an official Leica M mount drawing or measured sample.)_

### `leica-r` — Leica R

| Field | Value |
|---|---|
| Mount ID | `leica-r` |
| Display label | Leica R |
| Project note | Leica R SLR bayonet mount, Leicaflex (1964) to R9. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `leica-r/base` |
| Selected MVP profile | `leica-r/3-cam` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `leica-r/base` | base | every Leicaflex and Leica R body and lens, 1964 to the R9 | three-lug bayonet; 47 mm register; bayonet lock at 8 o'clock from the camera front, which is also the index the lens's red dot is set against; automatic-diaphragm lever at the lens rear, worked by a body lever linked to the mirror (position not sourced, not drawn) | rangefinder coupling; threaded LTM interface | — |
| `leica-r/1-cam` | variant | 1-cam lenses for the Leicaflex Standard, 1964 to 1968 | one sloped cam on the aperture ring | — | stop-down metering only on SL / SL2 and R bodies; Leica warns against use on the R8 / R9 |
| `leica-r/2-cam` | variant | 2-cam lenses for the Leicaflex SL and SL2, 1968 to 1976 | second sloped cam for the through-the-lens meter, opposite the first | — | first cam kept for the Leicaflex Standard |
| `leica-r/3-cam` | variant | 3-cam lenses, 1976 to 1988; fit every Leicaflex and Leica R body | stepped R cam just inside the second sloped cam; two R-cam followers in Leica R bodies | — | both Leicaflex cams kept |
| `leica-r/r-only` | variant | R-only lenses, 1988 to 1996; Leica R bodies from the R3 only | stepped R cam; two R-cam followers in Leica R bodies | both Leicaflex cams | bayonet altered slightly so the lens does not fit Leicaflex bodies; the altered geometry is not sourced and not drawn |
| `leica-r/rom` | variant | ROM lenses and R8 / R9 bodies, 1996 onward | electrical contact strip on the lens in the place of the first Leicaflex cam; matching contact strip in the R8 / R9 bayonet; stepped R cam; two R-cam followers in Leica R bodies | both Leicaflex cams | lens data such as focal length go to the body electrically; does not fit Leicaflex bodies |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 47 (`secondary`) | mm |
| Nominal throat diameter | 49 (`secondary`) | mm |
| Effective clear aperture | 49 (`secondary`) | mm |
| Camera mount outer diameter | 59 (`photo_scaled`) | mm |
| Lens mount outer diameter | 56 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 45 (`photo_scaled`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `leica-r/3-cam`)

**Camera-side front view** — viewBox `-36 -38 72 74` · 40 elements in 4 layers · hash `dcd3f00a` ([standalone SVG](mounts/leica-r-camera-front.svg))

**Lens-side rear view** — viewBox `-35 -36 70 71` · 33 elements in 4 layers · hash `7e4765d9` ([standalone SVG](mounts/leica-r-lens-rear.svg))

**Axial / register schematic** — viewBox `-54 -40 62 76` · 12 elements in 2 layers · hash `b8737a4c` ([standalone SVG](mounts/leica-r-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `leica-r/base` | 0° | 0° | 360° | 0 | 24.5 |
| `body-mount-ring` | mount_ring | `leica-r/base` | 0° | 0° | 360° | 24.5 | 29.5 |
| `body-slot-1` | bayonet_receiving_slot | `leica-r/base` | 14.5° | 347° | 42° | 24.5 | 27 |
| `body-slot-2` | bayonet_receiving_slot | `leica-r/base` | 136° | 114° | 158° | 24.5 | 27 |
| `body-slot-3` | bayonet_receiving_slot | `leica-r/base` | 253° | 232.5° | 273.5° | 24.5 | 27 |
| `body-index-mark` | index_mark | `leica-r/base` | 253.5° | unknown | unknown | unknown | 29.5 |
| `body-lock-pin` | lock_pin | `leica-r/base` | 253.5° | unknown | unknown | unknown | 28 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `leica-r/base` | 0° | 0° | 360° | 0 | 23.5 |
| `lens-mount-ring` | lens_mount_ring | `leica-r/base` | 0° | 0° | 360° | 23.5 | 28 |
| `lens-lug-1` | bayonet_lug | `leica-r/base` | 14.5° | 347° | 42° | 24.5 | 27 |
| `lens-lug-2` | bayonet_lug | `leica-r/base` | 136° | 114° | 158° | 24.5 | 27 |
| `lens-lug-3` | bayonet_lug | `leica-r/base` | 253° | 232.5° | 273.5° | 24.5 | 27 |
| `lens-index-mark` | index_mark | `leica-r/base` | 253.5° | unknown | unknown | unknown | 28.5 |
| `lens-lock-notch` | lock_notch | `leica-r/base` | 253.5° | unknown | unknown | unknown | 28 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `leica-r/rom` | 358.5° | unknown | contact strip in the R8 / R9 bayonet that reads the lens strip; stored at the lens strip's angle. One marker stands for the whole strip |
| lens | 1 | `leica-r/rom` | 358.5° | unknown | ROM contact strip on the lens, in the place of the first Leicaflex cam; arc of roughly 60 deg in the R9 instructions photo (p. 128). One marker stands for the whole strip |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `leicaflex-cam-1-1-cam` | lens | `leica-r/1-cam` | passes the preselected aperture to the Leicaflex Standard meter coupling |
| `leicaflex-cam-1-2-cam` | lens | `leica-r/2-cam` | passes the preselected aperture to the Leicaflex Standard meter coupling |
| `leicaflex-cam-2-2-cam` | lens | `leica-r/2-cam` | passes the preselected aperture to the Leicaflex SL / SL2 through-the-lens meter |
| `leicaflex-cam-1-3-cam` | lens | `leica-r/3-cam` | passes the preselected aperture to the Leicaflex Standard meter coupling |
| `leicaflex-cam-2-3-cam` | lens | `leica-r/3-cam` | passes the preselected aperture to the Leicaflex SL / SL2 through-the-lens meter |
| `r-cam-3-cam` | lens | `leica-r/3-cam` | passes the preselected aperture and the lens's maximum aperture to Leica R bodies (R3 onward) |
| `r-cam-meter-follower-3-cam` | body | `leica-r/3-cam` | follows the R-cam prong whose position is the same on every lens (metering) |
| `r-cam-aperture-follower-3-cam` | body | `leica-r/3-cam` | follows the R-cam prong whose position varies with the lens's maximum aperture |
| `r-cam-r-only` | lens | `leica-r/r-only` | passes the preselected aperture and the lens's maximum aperture to Leica R bodies (R3 onward) |
| `r-cam-meter-follower-r-only` | body | `leica-r/r-only` | follows the R-cam prong whose position is the same on every lens (metering) |
| `r-cam-aperture-follower-r-only` | body | `leica-r/r-only` | follows the R-cam prong whose position varies with the lens's maximum aperture |
| `r-cam-rom` | lens | `leica-r/rom` | passes the preselected aperture and the lens's maximum aperture to Leica R bodies (R3 onward) |
| `r-cam-meter-follower-rom` | body | `leica-r/rom` | follows the R-cam prong whose position is the same on every lens (metering) |
| `r-cam-aperture-follower-rom` | body | `leica-r/rom` | follows the R-cam prong whose position varies with the lens's maximum aperture |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 58 |
| `bayonet_lug_engagement` | 1.2 | 54 |
| `sensor_film_plane` | -47 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/leica-r.mount.ts` (60228 bytes, content hash `66b39436`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `lr-1` | secondary | “Flange focal distance,” Wikipedia, revision of 2026-12-01. Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `lr-4` | secondary | “Lens mount,” Wikipedia, revision of 2026-11-13, comparison table. Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Lens_mount&oldid=1385498741) | 2026-12-03 | medium |
| `lr-2` | secondary | Leica R mount visual references. Accessed 2026-06-06. | [snapshot](unknown) | unknown | low |
| `lr-3` | secondary | “Leica R bayonet,” Wikipedia, revision of 2026-06-03. Accessed 2026-11-21. | [snapshot](https://en.wikipedia.org/w/index.php?title=Leica_R_bayonet&oldid=1357537022) | 2026-06-03 | low |
| `lr-m1` | official | Leica Camera AG, “LEICA R9 Instructions,” fold-out front view and pp. 108, 127–129 and 197. Accessed 2026-11-21. | [snapshot](https://www.manualslib.com/manual/1968838/Leica-R9.html?page=133) | 2026-11-21 | medium |
| `lr-m2` | official | Ernst Leitz GmbH Wetzlar, “LEICAFLEX SL Instructions,” pp. 4, 12, 14 and 16. Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/leica_pdf/leicaflex_sl.pdf) | 2026-11-21 | medium |
| `lr-p1` | patent | W. Schlapp and W. Wiessner (Ernst Leitz Wetzlar GmbH), US4181419, “Interchangeable lens for SLR-cameras having TTL light metering,” 1980 (priority DE2651263, 1976). Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/f2/13/08/42f97eafb8047a/US4181419.pdf) | 2026-11-21 | medium |
| `lr-p1f` | patent_figure | US4181419, FIG. 1a: front elevation of the camera mount. Undimensioned drawing, scaled for this spec. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/f2/13/08/42f97eafb8047a/US4181419.pdf) | 2026-11-21 | low |
| `lr-ph1` | field_photo | HBR, “R-Mount of Leicaflex SL.JPG” (R-Bajonett einer Leicaflex SL), Wikimedia Commons, 2009-06-28. Accessed 2026-11-21. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/0/0c/R-Mount_of_Leicaflex_SL.JPG) | 2026-11-21 | medium |
| `lr-p4` | patent | P. Loseries, Ernst Leitz GmbH, DE1810353 (filed 1968-11-22; B2 1977, C3 1977), “Bajonettverriegelung”. Accessed 2026-11-21. | [snapshot](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=DE000001810353C3) | 2026-11-21 | low |
| `lr-p2` | patent | H. Broschke, W. Holle and W. Wiessner (Ernst Leitz GmbH), US3427946, “Single lens reflex cameras,” 1969 (German priority application L 51,782). Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/88/f6/bb/ea685e4f228feb/US3427946.pdf) | 2026-11-21 | high |
| `lr-p3` | patent | W. Schlapp and W. Wiessner (Ernst Leitz Wetzlar GmbH), US4504134, “Photographic objective with automatic diaphragm,” 1985. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/09/ce/2e/4b010ad69675dc/US4504134.pdf) | 2026-11-21 | medium |

#### Open questions

- No dimensioned drawing of the bayonet was found. The body flanges (347 to 42, 114 to 158 and 232.5 to 273.5 deg) are read off one straight-on photograph of a Leicaflex SL body mount, corrected for tilt with the six ring screws and good to about 3 deg; the ring diameter, screw circle and lock pin radius are scaled from the same photograph by taking the ring bore as the 49 mm throat. US4181419 FIG. 1a draws the same three flanges in a small sketch. DE1810353 (Leitz, 1968) Figs. 2 to 4 draw the stamped body bayonet ring with its openings at the top, right and left, the reverse of the photograph, so that schematic is not used. The lens lugs are drawn as the flange arcs they sit behind; their own lengths, every flange and lug radius, the lens flange diameter and all thicknesses are unsourced. _(Needs a Leitz service drawing, a Leicaflex or Leica R repair manual with the bayonet ring, or a calibrated measurement of a body and a lens rear. Searched: Google Patents (Leitz, bayonet, 1960 to 1985, 82 results) and the pages for US4181419, US3427946, US4504134, DE1810353, DE1772018, DE1282442, DE1220723, GB1096268; DEPATISnet for the DE1810353 figures; Wikimedia Commons; Leicaflex SL and R9 instructions; Wikipedia, apotelyt, JAPB, photoethnography. Only paid Leicaflex service manuals were located. Pass 2 (2026-12-03): Google Patents via web search for Leitz bayonet and reflex-camera patents of 1961 to 1967 (US3083627, the 1961 Leitz monocular reflex camera, describes the diaphragm levers but not the bayonet; US2643581 and US2826118 are earlier rangefinder mounts); Wikimedia Commons Category:Leica R lenses and Category:Leica Summicron-R 50mm (no lens-rear or square-on mount views); the R9 instructions p. 128 lens-rear photos are about 120 px across in the PDF, too small to scale lug lengths; the Leica R-Adapter L instructions draw the R side only in perspective. No DE number for the 1963 to 1966 Leicaflex bayonet was found.)_
- The turn to lock is stated by Leitz only as short or slight. 45 deg is scaled from one three-quarter view (Leicaflex SL instructions p. 4) and could be off by 10 deg or more; the earlier unsourced estimate was 60 deg. In the body photograph each entry gap is about 73 deg wide and a gap centre is 58 to 64 deg from the centre of the next flange clockwise, so a lug that starts centred in its gap and ends centred behind its flange would turn about 60 deg. Lug lengths are not sourced, so the photograph does not settle it. _(Measure on a body and lens, or find a service drawing.)_
- Cam, R-cam and contact-strip angles are scaled from two small lens-rear photos (R9 instructions p. 128) and clocked by the lock notch, placed at the 253.5 deg of the body pin in the Leicaflex SL photograph. Wikipedia instead rounds cam 1 to 12 o'clock and cams 2 and 3 to 6 o'clock, 20 to 45 deg from the scaled values. No radius, arc length or cam rise is sourced, so the radii are unknown and the markers sit at a placeholder radius. The two body followers come from a patent figure of a camera the patent presents as an example only; the Leicaflex and SL / SL2 body feelers are not placed at all. _(Needs a dimensioned Leitz drawing of the lens rear or a measured lens of each generation.)_
- The ROM strip is one marker per side. The number of contacts, their pitch, pad size and radius were not found in any source that could be cited; the R9 instructions call it only a contact strip. The 3-cam MVP profile has no contacts, so contactCount stays not_applicable. _(Find a Leica patent or service document for the R8 lens contacts (none located), or count and measure on a ROM lens and an R8 / R9 body. Pass 2 (2026-12-03): a Google Patents web search for Leica Camera lens-contact patents of 1995 to 1997 returned none (US4457608, "Interchangeable lens with electrical contacts", is Asahi Optical, not Leica); the Leica R-Adapter L instructions, which read ROM data, label only the L-side contact strip; the leica-camera.com R-lens compatibility PDF returned a 502 error.)_
- R-only and ROM lenses are said to have a slightly altered bayonet that keeps them off Leicaflex bodies. No source describes the alteration, so those profiles draw the base bayonet unchanged. The automatic-diaphragm lever and its body lever are documented (US4504134) but no source gives their angle, so they are not drawn. _(Compare an R-only lens flange with a 3-cam one, or find the Leitz conversion instructions. Pass 2 found no source that describes the alteration.)_

### `m42` — M42

| Field | Value |
|---|---|
| Mount ID | `m42` |
| Display label | M42 |
| Project note | M42 x 1 screw mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `threaded` (lock `friction_shoulder`) |
| Base profile | `m42/base` |
| Selected MVP profile | `m42/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `m42/base` | base | M42 x 1 SLR screw-mount lenses and bodies | 42 mm screw thread; automatic aperture stop-down pin on common variants | bayonet lugs; electrical contacts | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 45.46 (`secondary`) | mm |
| Nominal throat diameter | 42 (`secondary`) | mm |
| Effective clear aperture | 42 (`secondary`) | mm |
| Camera mount outer diameter | 50 (`photo_scaled`) | mm |
| Lens mount outer diameter | 48 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 360 (`secondary`) | deg |
| Lock direction | clockwise (`secondary`) | — |

#### Figures (selected profile `m42/base`)

**Camera-side front view** — viewBox `-31 -32 62 63` · 16 elements in 3 layers · hash `4bd13b9b` ([standalone SVG](mounts/m42-camera-front.svg))

**Lens-side rear view** — viewBox `-29 -31 58 60` · 23 elements in 4 layers · hash `a6b09ae1` ([standalone SVG](mounts/m42-lens-rear.svg))

**Axial / register schematic** — viewBox `-51 -35 58 66` · 12 elements in 2 layers · hash `90aa708e` ([standalone SVG](mounts/m42-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-thread-throat` | body_throat | `m42/base` | 0° | 0° | 360° | 0 | 21 |
| `body-mount-ring` | mount_ring | `m42/base` | 0° | 0° | 360° | 21 | 25 |
| `body-thread-start` | thread_start | `m42/base` | 0° | unknown | unknown | 20 | 21 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `m42/base` | 0° | 0° | 360° | 0 | 20 |
| `lens-thread` | male_thread | `m42/base` | 0° | 0° | 360° | 20 | 21 |
| `lens-mount-ring` | lens_mount_ring | `m42/base` | 0° | 0° | 360° | 21 | 24 |
| `lens-thread-start` | thread_start | `m42/base` | 0° | unknown | unknown | 20 | 21 |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `aperture-stop-down-pin` | lens | `m42/base` | stops the lens aperture down on automatic M42 lenses |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 50 |
| `bayonet_lug_engagement` | 1.2 | 42 |
| `sensor_film_plane` | -45.46 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/m42.mount.ts` (16256 bytes, content hash `09ea5151`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `m42-1` | secondary | “M42 lens mount,” Wikipedia. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260513021006/https://en.wikipedia.org/wiki/M42_lens_mount) | 2026-05-13 | medium |
| `m42-2` | secondary | “Flange focal distance,” Wikipedia. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260526152456/https://en.wikipedia.org/wiki/Flange_focal_distance) | 2026-05-26 | medium |

#### Open questions

- Aperture pin clocking and thread-start position vary by body/lens implementation. _(Add body-family variants if a specific M42 implementation needs exact clocking.)_

### `micro-four-thirds` — Micro Four Thirds

| Field | Value |
|---|---|
| Mount ID | `micro-four-thirds` |
| Display label | Micro Four Thirds |
| Project note | Micro Four Thirds mirrorless mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `micro-four-thirds/base` |
| Selected MVP profile | `micro-four-thirds/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `micro-four-thirds/base` | base | Micro Four Thirds lenses and bodies, 2008–present | three-pronged bayonet; 11-contact electronic interface; 3 o'clock lock groove | mechanical aperture/AF couplings | shorter register and two additional contacts vs Four Thirds |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 19.25 (`secondary`) | mm |
| Nominal throat diameter | 38 (`secondary`) | mm |
| Effective clear aperture | 38 (`secondary`) | mm |
| Camera mount outer diameter | 44 (`photo_scaled`) | mm |
| Lens mount outer diameter | 42 (`photo_scaled`) | mm |
| Contact count | 11 (`secondary`) | count |
| Lock rotation | 60 (`photo_scaled`) | deg |
| Lock direction | clockwise (`photo_scaled`) | — |

#### Figures (selected profile `micro-four-thirds/base`)

**Camera-side front view** — viewBox `-28 -28 56 56` · 58 elements in 4 layers · hash `2d574df2` ([standalone SVG](mounts/micro-four-thirds-camera-front.svg))

**Lens-side rear view** — viewBox `-26 -27 52 53` · 52 elements in 4 layers · hash `ac2bf37e` ([standalone SVG](mounts/micro-four-thirds-lens-rear.svg))

**Axial / register schematic** — viewBox `-25 -31 32 58` · 14 elements in 2 layers · hash `d21e78fb` ([standalone SVG](mounts/micro-four-thirds-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `micro-four-thirds/base` | 0° | 0° | 360° | 0 | 19 |
| `body-mount-ring` | mount_ring | `micro-four-thirds/base` | 0° | 0° | 360° | 19 | 22 |
| `body-slot-1` | bayonet_receiving_slot | `micro-four-thirds/base` | 30° | 11° | 49° | 19 | 21.5 |
| `body-slot-2` | bayonet_receiving_slot | `micro-four-thirds/base` | 150° | 131° | 169° | 19 | 21.5 |
| `body-slot-3` | bayonet_receiving_slot | `micro-four-thirds/base` | 292° | 273° | 311° | 19 | 21.5 |
| `body-index-mark` | index_mark | `micro-four-thirds/base` | 0° | unknown | unknown | unknown | 22.5 |
| `body-lock-pin` | lock_pin | `micro-four-thirds/base` | 90° | unknown | unknown | unknown | 20 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `micro-four-thirds/base` | 0° | 0° | 360° | 0 | 18 |
| `lens-mount-ring` | lens_mount_ring | `micro-four-thirds/base` | 0° | 0° | 360° | 18 | 21 |
| `lens-lug-1` | bayonet_lug | `micro-four-thirds/base` | 30° | 11° | 49° | 19 | 21.5 |
| `lens-lug-2` | bayonet_lug | `micro-four-thirds/base` | 150° | 131° | 169° | 19 | 21.5 |
| `lens-lug-3` | bayonet_lug | `micro-four-thirds/base` | 292° | 273° | 311° | 19 | 21.5 |
| `lens-index-mark` | index_mark | `micro-four-thirds/base` | 0° | unknown | unknown | unknown | 21.5 |
| `lens-lock-notch` | lock_notch | `micro-four-thirds/base` | 90° | unknown | unknown | unknown | 20 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `micro-four-thirds/base` | 315° | 17 |  |
| body | 2 | `micro-four-thirds/base` | 324° | 17 |  |
| body | 3 | `micro-four-thirds/base` | 333° | 17 |  |
| body | 4 | `micro-four-thirds/base` | 342° | 17 |  |
| body | 5 | `micro-four-thirds/base` | 351° | 17 |  |
| body | 6 | `micro-four-thirds/base` | 0° | 17 |  |
| body | 7 | `micro-four-thirds/base` | 9° | 17 |  |
| body | 8 | `micro-four-thirds/base` | 18° | 17 |  |
| body | 9 | `micro-four-thirds/base` | 27° | 17 |  |
| body | 10 | `micro-four-thirds/base` | 36° | 17 |  |
| body | 11 | `micro-four-thirds/base` | 45° | 17 |  |
| lens | 1 | `micro-four-thirds/base` | 315° | 17 |  |
| lens | 2 | `micro-four-thirds/base` | 324° | 17 |  |
| lens | 3 | `micro-four-thirds/base` | 333° | 17 |  |
| lens | 4 | `micro-four-thirds/base` | 342° | 17 |  |
| lens | 5 | `micro-four-thirds/base` | 351° | 17 |  |
| lens | 6 | `micro-four-thirds/base` | 0° | 17 |  |
| lens | 7 | `micro-four-thirds/base` | 9° | 17 |  |
| lens | 8 | `micro-four-thirds/base` | 18° | 17 |  |
| lens | 9 | `micro-four-thirds/base` | 27° | 17 |  |
| lens | 10 | `micro-four-thirds/base` | 36° | 17 |  |
| lens | 11 | `micro-four-thirds/base` | 45° | 17 |  |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 44 |
| `bayonet_lug_engagement` | 1.2 | 40 |
| `electrical_contact_plane` | 0.5 | 34 |
| `sensor_film_plane` | -19.25 | 21.64 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/micro-four-thirds.mount.ts` (45379 bytes, content hash `6a5536e9`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `mft-1` | secondary | “Lens Mounts: Micro Four Thirds,” JAPB (japb.net). Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260120020226/https://japb.net/theory/lensmounts/microfourthirds/) | 2026-01-20 | medium |
| `mft-p1` | patent | US6910814B2, Four Thirds predecessor mount patent lead. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US6910814B2/en) | 2026-06-06 | low |

#### Open questions

- Micro Four Thirds lug spans, contact pitch and screw positions are photo-scaled within the documented lock/contact bands. _(Upgrade to the MFT standard drawing or measured body/lens sample.)_

### `minolta-sr` — Minolta SR

| Field | Value |
|---|---|
| Mount ID | `minolta-sr` |
| Display label | Minolta SR |
| Project note | Minolta SR manual-focus SLR bayonet mount (SR, MC and MD generations). |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `minolta-sr/base` |
| Selected MVP profile | `minolta-sr/md` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `minolta-sr/base` | base | every Minolta SR-mount body and lens, 1958 to 2001 (SR, MC and MD generations) | three-lug bayonet on a 44.97 mm body bore, the body ring fixed by four screws; red mounting index; lens lock released by a button beside the mount at its upper right, seen from the front; automatic-diaphragm lever inside the mirror box | — | — |
| `minolta-sr/sr` | variant | SR bodies and Auto Rokkor lenses, 1958 to 1966 | — | — | automatic diaphragm only: no coupling lug on the aperture ring and no follower on the body, so the figure is the base alone |
| `minolta-sr/mc` | variant | MC (meter-coupled) lenses and full-aperture-metering bodies, 1966 to 1977 | meter-coupling lug on the aperture ring; its follower on a ring around the body mount | — | the lug reports how many stops the ring is set below full aperture; MC lenses still work as automatic-diaphragm lenses on earlier SR bodies |
| `minolta-sr/md` | variant | MD lenses and shutter-priority or program bodies (XD, X-700 and later), 1977 to 2001 | minimum-aperture lug on the aperture ring; its follower lever beside the meter-coupling follower on the body | — | keeps the meter-coupling lug unchanged; the second lug reaches its follower only with the ring at minimum aperture and reports whether that is f/16, f/22 or f/32 |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 43.5 (`secondary`) | mm |
| Nominal throat diameter | 44.97 (`secondary`) | mm |
| Effective clear aperture | 41.9 (`photo_scaled`) | mm |
| Camera mount outer diameter | 57.3 (`photo_scaled`) | mm |
| Lens mount outer diameter | 53 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 54 (`secondary`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `minolta-sr/md`)

**Camera-side front view** — viewBox `-35 -37 70 72` · 39 elements in 4 layers · hash `473728fa` ([standalone SVG](mounts/minolta-sr-camera-front.svg))

**Lens-side rear view** — viewBox `-33 -35 66 68` · 33 elements in 4 layers · hash `0203d1e3` ([standalone SVG](mounts/minolta-sr-lens-rear.svg))

**Axial / register schematic** — viewBox `-50 -39 58 74` · 12 elements in 2 layers · hash `86c74519` ([standalone SVG](mounts/minolta-sr-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `minolta-sr/base` | 0° | 0° | 360° | 0 | 22.485 |
| `body-mount-ring` | mount_ring | `minolta-sr/base` | 0° | 0° | 360° | 22.485 | 28.65 |
| `body-slot-1` | bayonet_receiving_slot | `minolta-sr/base` | 359° | 325° | 33° | 20.95 | 22.485 |
| `body-slot-2` | bayonet_receiving_slot | `minolta-sr/base` | 122° | 85° | 159° | 20.95 | 22.485 |
| `body-slot-3` | bayonet_receiving_slot | `minolta-sr/base` | 244.5° | 219° | 270° | 20.95 | 22.485 |
| `body-index-mark` | index_mark | `minolta-sr/base` | 1° | unknown | unknown | unknown | 25.5 |
| `body-lock-pin` | lock_pin | `minolta-sr/base` | 90° | unknown | unknown | unknown | 23.5 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `minolta-sr/base` | 0° | 0° | 360° | 0 | unknown |
| `lens-mount-ring` | lens_mount_ring | `minolta-sr/base` | 0° | 0° | 360° | unknown | 26.5 |
| `lens-lug-1` | bayonet_lug | `minolta-sr/base` | 359° | 331.5° | 26.5° | 20.95 | 22.485 |
| `lens-lug-2` | bayonet_lug | `minolta-sr/base` | 122° | 96° | 148° | 20.95 | 22.485 |
| `lens-lug-3` | bayonet_lug | `minolta-sr/base` | 244.5° | 214.5° | 274.5° | 20.95 | 22.485 |
| `lens-index-mark` | index_mark | `minolta-sr/base` | 1° | unknown | unknown | unknown | 27 |
| `lens-lock-notch` | lock_notch | `minolta-sr/base` | 90° | unknown | unknown | unknown | 23.5 |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `aperture-actuation-lever` | both | `minolta-sr/base` | holds the lens diaphragm open and lets it stop down at exposure |
| `meter-coupling-tab` | both | `minolta-sr/mc` | reports how many stops the aperture ring is set below full aperture |
| `meter-coupling-tab-md` | both | `minolta-sr/md` | reports how many stops the aperture ring is set below full aperture |
| `minimum-aperture-tab` | both | `minolta-sr/md` | signals that the ring is at minimum aperture and whether that is f/16, f/22 or f/32 |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 57.3 |
| `bayonet_lug_engagement` | 1.2 | 44.97 |
| `sensor_film_plane` | -43.5 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/minolta-sr.mount.ts` (51958 bytes, content hash `f2959913`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `msr-1` | secondary | “Flange focal distance,” Wikipedia, revision of 2026-12-01. Accessed 2026-12-03. Second copy: the permanent link to that revision. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `msr-2` | secondary | Minolta SR/MC/MD mount visual references. Accessed 2026-06-06. | [snapshot](unknown) | unknown | low |
| `msr-3` | secondary | “Lens mount,” Wikipedia, table of lens mounts, revision of 2026-11-13. Accessed 2026-11-21. Second copy: the permanent link to that revision. | [snapshot](https://en.wikipedia.org/w/index.php?title=Lens_mount&oldid=1385498741) | 2026-11-21 | low |
| `msr-4` | secondary | “Minolta SR-mount,” Wikipedia, revision of 2025-02-20. Accessed 2026-11-21. Second copy: the permanent link to that revision. | [snapshot](https://en.wikipedia.org/w/index.php?title=Minolta_SR-mount&oldid=1276636299) | 2026-11-21 | medium |
| `msr-5` | secondary | S. H. Westin, “Alphabetical List of Camera Mounts,” data from W.-J. Markerink, last modified 2016-02-11. Accessed 2026-11-21. Second copy: the same row on the site's by-register page. | [snapshot](https://www.graphics.cornell.edu/~westin/misc/mounts-by-register.html) | 2026-11-21 | low |
| `msr-p1` | patent | Y. Kuramoto, H. Ueda, and K. Uesugi (Minolta Camera K.K.), US4118726A, "Exchangeable lenses for use in internal light measuring type single lens reflex cameras," filed 1977-02-17, issued 1978-10-03. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/4f/58/80/5dae08a1eaedb7/US4118726.pdf) | 2026-11-21 | high |
| `msr-m1` | official | Minolta Camera Co., Ltd., Minolta X-700 instruction manual, “Mounting and care of lenses,” p. 11. Accessed 2026-11-21. Second copy: the scan hosted by cameramanuals.org (PDF page 14). | [snapshot](https://www.cameramanuals.org/minolta_pdf/minolta_x-700.pdf) | 2026-11-21 | high |
| `msr-m2` | official | Minolta, Dealer Notebook Pages, SLR Cameras, 1967 (printed in U.S.A.), “Precision Features of the Minolta SR-T 101” and “… of the Minolta SR-7 (Model V)” (scan in the Pacific Rim Camera reference library, item 01950). Accessed 2026-12-03. Second copy: the PDF on the same site; no independent mirror was found. | [snapshot](https://www.pacificrimcamera.com/rl/01950/01950.pdf) | 2026-12-03 | medium |
| `msr-m3` | official | Minolta, Dealer Notebook Pages, SLR Lenses, 1967 (printed in U.S.A.; scan in the Pacific Rim Camera reference library, item 01951). Accessed 2026-12-03. Second copy: the PDF on the same site; no independent mirror was found. | [snapshot](https://www.pacificrimcamera.com/rl/01951/01951.pdf) | 2026-12-03 | high |
| `msr-sm1` | service_manual | Minolta SLR repair manual, SR-T era, 68-page scan listed as “Romney Minolta SLR Repair Manual (SRT Era)” in the Pacific Rim Camera reference library (item 04459). Accessed 2026-12-03. Second copy: the PDF on the same site; butkus.org offers the same manual only by e-mail. | [snapshot](https://www.pacificrimcamera.com/rl/04459/04459.pdf) | 2026-12-03 | medium |
| `msr-c1` | secondary | Runner1616, “Minolta SR mount” (female mount of a Minolta SR-1), photograph, Wikimedia Commons, 2025-02-25, CC BY-SA 4.0. Accessed 2026-11-21. Second copy: the original file on upload.wikimedia.org. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/9/96/Minolta_SR_mount.jpg) | 2026-11-21 | low |
| `msr-c2` | secondary | M. Pettitt, “Close-up front view of Minolta X-700 SLR camera without lens,” photograph, Wikimedia Commons (from Flickr), 2022-04-15, CC BY 2.0. Accessed 2026-11-21. Second copy: the original file on upload.wikimedia.org. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/d/dc/Close-up_front_view_of_Minolta_X-700_SLR_camera_without_lens.jpg) | 2026-11-21 | low |
| `msr-c3` | secondary | smial, “Bajonett manual minolta” (Minolta XD-7 body and MC Rokkor 58 mm f/1.4 rear), photograph, Wikimedia Commons, 2005-12-09, CC BY-SA 2.0 DE. Accessed 2026-11-21. Second copy: the original file on upload.wikimedia.org. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/4/4b/Bajonett_manual_minolta.jpg) | 2026-11-21 | low |

#### Open questions

- No dimensioned source for the bayonet was found. The body flanges come from one SR-1 photograph (about +/-3 deg), and the lens lugs are drawn behind them at the width of the gaps they enter through, an upper bound, because no usable lens-rear photograph was found, so true lug arcs, lug thickness and the flange ramp are unknown. The 1.8 mm depth and the axial lug plane still rest on the unsourced first draft [msr-2]. The SR-T repair manual's front view of the bayonet ring (Fig. 42) is undimensioned; it matches the photo's anticlockwise flange ends within about 8 deg but puts the clockwise ends of flanges 2 and 3 at about 175 and 284 deg against the photo's 159 and 270 (the SR-1 diaphragm lever also sits at 159 deg and may hide that end). _(A Minolta mount drawing, a patent with stated angles, or a calibrated measurement of a body ring and a lens bayonet. Searched in pass 2 (2026-12-03): the Pacific Rim Camera reference library (SR-T-era repair manual 04459, SRT-101 exploded parts list 02023 pp. 13-14, 1967 dealer notebook pages 01950 and 01951); the repair manual and parts list give only exploded views and Fig. 42. Butkus lists an SR-T 101 service manual and parts list by e-mail only. A web search for a 1958 to 1961 Chiyoda Kogaku bayonet patent found none; J-PlatPat was not searched.)_
- Every photo-scaled millimetre value assumes the Wikipedia 44.97 mm throat is the bore the lugs pass through. The table row has no reference and does not define the diameter. On that scale the clear opening between the flanges is 41.9 mm and the ring is 57.3 mm across; Westin's list gives an undefined 41 mm. _(A sourced bore and flange diameter. Pass 2: neither the SR-T repair manual nor the SRT-101 parts list states a mount diameter.)_
- The 54 deg locking turn is known only from the unreferenced Wikipedia table, which shows the same figure for the Minolta A mount. The first draft used 60. The body photo allows roughly 51 to 63 deg, so it does not decide between them; the manual states the direction but no angle. _(A Minolta figure for the turn, or the angle between the red dot and the aperture index measured on a lens. Pass 2: the SR-T repair manual, the SRT-101 parts list and the 1967 dealer pages state no turn.)_
- The lock pin and notch position (90 deg, 23.5 mm) still rests only on the unsourced first draft [msr-2]. No source shows the latch itself. The release button that works it is placed at the upper right of the mount seen from the front in three sources: about 40 deg on the SR-T 101 and about 50 deg on the SR-7 (Minolta 1967 dealer pages), and about 56 deg on the X-700 photo; the SR-T repair manual shows the button in the front cover and a lock lever on the base plate, but no pin position. Two places would fit the flange geometry: the start of the right-hand flange at about 85 deg, and the pocket at the end of the top flange at about 30 to 35 deg, next to the buttons. _(A service-manual front view of the mount with the lock pin, or a photograph with the latch visible. Pass 2 looked at the SR-T repair manual's front-base-frame pages (Figs. 41 and 42 and the text around them), the SRT-101 exploded parts list (pp. 13-14, part numbers only, no names) and the 1967 dealer pages; a web search for an SR-T lens-lock repair description found only forum threads.)_
- Lens-side sizes still on the unsourced first draft [msr-2]: flange outer diameter 53 mm and index radius 27 mm. The lens rear opening is now unknown; its first-draft 21.5 mm radius could not pass the 41.9 mm clear opening. _(A square-on lens-rear photograph with a scale, or a lens service drawing. Pass 2: the SR-T repair manual shows the lens bayonet (1240 set, four screws) only in an exploded view (Fig. 18). The Wikimedia Commons category of Minolta 50 mm lenses has no file named as a rear view; checking further Commons files was stopped when upload.wikimedia.org began refusing downloads (HTTP 429).)_
- The meter-coupling and minimum-aperture followers are placed from one X-700 photograph at rest with no lens. The MC profile reuses that position: the SR-T repair manual's exploded view shows the SR-T follower pin on the aperture coupling ring at the upper left too, but gives no angle. Lug sizes, travel per stop and the three minimum-aperture offsets are not dimensioned; US4118726A states the scheme only. _(Minolta SR-T, XD or X-700 service-manual dimensions for the coupling ring and lever, or measured lenses.)_
- The 43.5 mm register is a Wikipedia table value. The Minolta X-700 service manual gives a body back of 43.72 +0.01/-0.02 mm measured to the pressure-plate contact surface, which is a different plane; it was not added as a source because no second copy on another host was found. _(A Minolta statement of the film-plane register. Pass 2: the X-700 service manual is ManualsLib manual 1044106 (191 pages, 'Body Back Adjustment' on p. 101), but the site served no page text, page image or PDF to check the figure or to archive, so it is still not cited.)_
- The body index is read from the X-700 only. The SR-1 photograph shows no index on the ring face, so its position on 1958-era bodies is not confirmed. _(A front photograph or manual figure of an SR-1, SR-2 or SR-7 showing the index. Pass 2: the 1967 dealer photographs of the SR-7 and SR-T 101 have a lens mounted, which hides it.)_

### `nikon-1` — Nikon 1

| Field | Value |
|---|---|
| Mount ID | `nikon-1` |
| Display label | Nikon 1 |
| Project note | Nikon 1 / CX-format mirrorless mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `nikon-1/base` |
| Selected MVP profile | `nikon-1/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `nikon-1/base` | base | Nikon 1 lenses and CX bodies, 2011–2018 | three-pronged bayonet; lock notch at 3 o'clock; 12-contact electronic interface | all mechanical aperture/AF couplings | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 17 (`secondary`) | mm |
| Nominal throat diameter | 40 (`photo_scaled`) | mm |
| Effective clear aperture | 40 (`photo_scaled`) | mm |
| Camera mount outer diameter | 48 (`photo_scaled`) | mm |
| Lens mount outer diameter | 46 (`photo_scaled`) | mm |
| Contact count | 12 (`secondary`) | count |
| Lock rotation | 60 (`photo_scaled`) | deg |
| Lock direction | clockwise (`photo_scaled`) | — |

#### Figures (selected profile `nikon-1/base`)

**Camera-side front view** — viewBox `-30 -31 60 61` · 60 elements in 4 layers · hash `c47372cd` ([standalone SVG](mounts/nikon-1-camera-front.svg))

**Lens-side rear view** — viewBox `-29 -30 58 59` · 54 elements in 4 layers · hash `10f99389` ([standalone SVG](mounts/nikon-1-lens-rear.svg))

**Axial / register schematic** — viewBox `-23 -34 30 64` · 14 elements in 2 layers · hash `17aba5b6` ([standalone SVG](mounts/nikon-1-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `nikon-1/base` | 0° | 0° | 360° | 0 | 20 |
| `body-mount-ring` | mount_ring | `nikon-1/base` | 0° | 0° | 360° | 20 | 24 |
| `body-slot-1` | bayonet_receiving_slot | `nikon-1/base` | 30° | 11° | 49° | 20 | 22.5 |
| `body-slot-2` | bayonet_receiving_slot | `nikon-1/base` | 150° | 131° | 169° | 20 | 22.5 |
| `body-slot-3` | bayonet_receiving_slot | `nikon-1/base` | 292° | 273° | 311° | 20 | 22.5 |
| `body-index-mark` | index_mark | `nikon-1/base` | 0° | unknown | unknown | unknown | 24.5 |
| `body-lock-pin` | lock_pin | `nikon-1/base` | 90° | unknown | unknown | unknown | 21 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `nikon-1/base` | 0° | 0° | 360° | 0 | 19 |
| `lens-mount-ring` | lens_mount_ring | `nikon-1/base` | 0° | 0° | 360° | 19 | 23 |
| `lens-lug-1` | bayonet_lug | `nikon-1/base` | 30° | 11° | 49° | 20 | 22.5 |
| `lens-lug-2` | bayonet_lug | `nikon-1/base` | 150° | 131° | 169° | 20 | 22.5 |
| `lens-lug-3` | bayonet_lug | `nikon-1/base` | 292° | 273° | 311° | 20 | 22.5 |
| `lens-index-mark` | index_mark | `nikon-1/base` | 0° | unknown | unknown | unknown | 23.5 |
| `lens-lock-notch` | lock_notch | `nikon-1/base` | 90° | unknown | unknown | unknown | 21 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `nikon-1/base` | 315° | 18 |  |
| body | 2 | `nikon-1/base` | 323.20000000000005° | 18 |  |
| body | 3 | `nikon-1/base` | 331.4° | 18 |  |
| body | 4 | `nikon-1/base` | 339.6° | 18 |  |
| body | 5 | `nikon-1/base` | 347.79999999999995° | 18 |  |
| body | 6 | `nikon-1/base` | 356° | 18 |  |
| body | 7 | `nikon-1/base` | 4.199999999999989° | 18 |  |
| body | 8 | `nikon-1/base` | 12.399999999999977° | 18 |  |
| body | 9 | `nikon-1/base` | 20.600000000000023° | 18 |  |
| body | 10 | `nikon-1/base` | 28.80000000000001° | 18 |  |
| body | 11 | `nikon-1/base` | 37° | 18 |  |
| body | 12 | `nikon-1/base` | 45.19999999999999° | 18 |  |
| lens | 1 | `nikon-1/base` | 315° | 18 |  |
| lens | 2 | `nikon-1/base` | 323.20000000000005° | 18 |  |
| lens | 3 | `nikon-1/base` | 331.4° | 18 |  |
| lens | 4 | `nikon-1/base` | 339.6° | 18 |  |
| lens | 5 | `nikon-1/base` | 347.79999999999995° | 18 |  |
| lens | 6 | `nikon-1/base` | 356° | 18 |  |
| lens | 7 | `nikon-1/base` | 4.199999999999989° | 18 |  |
| lens | 8 | `nikon-1/base` | 12.399999999999977° | 18 |  |
| lens | 9 | `nikon-1/base` | 20.600000000000023° | 18 |  |
| lens | 10 | `nikon-1/base` | 28.80000000000001° | 18 |  |
| lens | 11 | `nikon-1/base` | 37° | 18 |  |
| lens | 12 | `nikon-1/base` | 45.19999999999999° | 18 |  |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 48 |
| `bayonet_lug_engagement` | 1.2 | 43 |
| `electrical_contact_plane` | 0.5 | 38 |
| `sensor_film_plane` | -17 | 15.86 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/nikon-1.mount.ts` (63927 bytes, content hash `6568e816`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `n1-1` | secondary | “Nikon 1-mount,” Wikipedia. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260422235205/https://en.wikipedia.org/wiki/Nikon_1-mount) | 2026-04-22 | medium |
| `n1-2` | secondary | “Lens Mounts: Nikon 1,” JAPB (japb.net). Accessed 2026-06-06. | [snapshot](https://japb.net/theory/lensmounts/nikon-1/) | 2026-06-06 | medium |
| `n1-p1` | patent | US9075287B2, Nikon 1/CX-era camera accessory/body mount family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US9075287B2/en) | 2026-06-06 | medium |
| `n1-p2` | patent | US8430582B2, Nikon camera accessory mount family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US8430582B2/en) | 2026-06-06 | medium |
| `n1-p3` | patent | US9164360B2, Nikon camera accessory mount family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US9164360B2/en) | 2026-06-06 | medium |
| `n1-p4` | patent | US9645476B2, Nikon camera accessory mount family. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US9645476B2/en) | 2026-06-06 | medium |

#### Open questions

- Nikon 1 throat/outer diameters, lug spans and screw positions are photo-scaled; contact bank placement follows the documented 10:30–1:30 band. _(Upgrade to a Nikon service drawing or measured Nikon 1 body/lens mount sample.)_

### `nikon-f` — Nikon F

| Field | Value |
|---|---|
| Mount ID | `nikon-f` |
| Display label | Nikon F |
| Project note | Nikon F SLR mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `nikon-f/base` |
| Selected MVP profile | `nikon-f/af-i-af-s` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `nikon-f/base` | base | all Nikon F bodies and lenses, 1959–present | three non-symmetric bayonet lugs; lock pin/notch; mounting index; diaphragm lever | — | — |
| `nikon-f/non-ai` | variant | pre-AI ('F') lenses, 1959–1977 | metering coupling prong ('rabbit ears') / coupling shoe | — | maximum-aperture metering set by the prong/shoe |
| `nikon-f/ai` | variant | AI (Automatic Indexing) lenses, 1977+ | meter coupling ridge; lens speed indexing post; aperture direct readout (ADR) prong | — | maximum-aperture indexing automated vs the pre-AI prong |
| `nikon-f/ai-s` | variant | AI-S lenses, 1981+ (renders the AI/AI-S meter-coupling ridge introduced by AI) | AI-S lens-type signal notch; focal-length indexing ridge | — | linear aperture actuation for shutter-priority / program AE |
| `nikon-f/af-d` | variant | AF / AF-D screw-drive autofocus lenses | AF screw-drive coupler; five CPU contacts ('4+1'); subject-distance (D) encoding | — | electronic aperture/distance reporting added |
| `nikon-f/af-i-af-s` | variant | AF-I, AF-S and AF-P in-lens-motor lenses (incl. G and E aperture variants) | in-lens AF motor (AF-I coreless / AF-S SWM / AF-P stepping); CPU contact block (eight-contact representative; up to ten across later variants) | — | body AF screw coupler unused; AF driven in the lens; AF-P incompatible with many older bodies |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 46.5 (`secondary`) | mm |
| Nominal throat diameter | 44 (`secondary`) | mm |
| Effective clear aperture | 44 (`secondary`) | mm |
| Camera mount outer diameter | 54 (`photo_scaled`) | mm |
| Lens mount outer diameter | 50 (`photo_scaled`) | mm |
| Contact count | 8 (`photo_scaled`) | count |
| Lock rotation | 60 (`patent`) | deg |
| Lock direction | counterclockwise (`secondary`) | — |

#### Figures (selected profile `nikon-f/af-i-af-s`)

**Camera-side front view** — viewBox `-34 -35 68 69` · 56 elements in 5 layers · hash `96727b9b` ([standalone SVG](mounts/nikon-f-camera-front.svg))

**Lens-side rear view** — viewBox `-32 -32 64 64` · 56 elements in 5 layers · hash `eda151ca` ([standalone SVG](mounts/nikon-f-lens-rear.svg))

**Axial / register schematic** — viewBox `-53 -37 61 70` · 12 elements in 2 layers · hash `6318edcf` ([standalone SVG](mounts/nikon-f-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `nikon-f/base` | 0° | 0° | 360° | 0 | 22 |
| `body-mount-ring` | mount_ring | `nikon-f/base` | 0° | 0° | 360° | 22 | 27 |
| `body-slot-1` | bayonet_receiving_slot | `nikon-f/base` | 60° | 44° | 76° | 22 | 24.5 |
| `body-slot-2` | bayonet_receiving_slot | `nikon-f/base` | 180° | 164° | 196° | 22 | 24.5 |
| `body-slot-3` | bayonet_receiving_slot | `nikon-f/base` | 300° | 284° | 316° | 22 | 24.5 |
| `body-index-mark` | index_mark | `nikon-f/base` | 60° | unknown | unknown | unknown | 28 |
| `body-lock-pin` | lock_pin | `nikon-f/base` | 90° | 90° | 90° | 23 | 23 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `nikon-f/base` | 0° | 0° | 360° | 0 | 21 |
| `lens-mount-ring` | lens_mount_ring | `nikon-f/base` | 0° | 0° | 360° | 21 | 25 |
| `lens-lug-1` | bayonet_lug | `nikon-f/base` | 60° | 44° | 76° | 22 | 24.5 |
| `lens-lug-2` | bayonet_lug | `nikon-f/base` | 180° | 164° | 196° | 22 | 24.5 |
| `lens-lug-3` | bayonet_lug | `nikon-f/base` | 300° | 284° | 316° | 22 | 24.5 |
| `lens-index-mark` | index_mark | `nikon-f/base` | 60° | unknown | unknown | unknown | 26 |
| `lens-lock-notch` | lock_notch | `nikon-f/base` | 90° | 90° | 90° | 23 | 23 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `nikon-f/af-d` | 348° | 20 | VCC (power) |
| body | 2 | `nikon-f/af-d` | 354° | 20 | RW1 (tach) |
| body | 3 | `nikon-f/af-d` | 0° | 20 | SCK (clock) |
| body | 4 | `nikon-f/af-d` | 6° | 20 | SIO (data) |
| body | 5 | `nikon-f/af-d` | 12° | 20 | LGND (ground) |
| lens | 1 | `nikon-f/af-d` | 348° | 20 | VCC (power) |
| lens | 2 | `nikon-f/af-d` | 354° | 20 | RW1 (tach) |
| lens | 3 | `nikon-f/af-d` | 0° | 20 | SCK (clock) |
| lens | 4 | `nikon-f/af-d` | 6° | 20 | SIO (data) |
| lens | 5 | `nikon-f/af-d` | 12° | 20 | LGND (ground) |
| body | 1 | `nikon-f/af-i-af-s` | 340° | 20 | VCC (power) |
| body | 2 | `nikon-f/af-i-af-s` | 346° | 20 | RW / H-S |
| body | 3 | `nikon-f/af-i-af-s` | 352° | 20 | LCLK (clock) |
| body | 4 | `nikon-f/af-i-af-s` | 358° | 20 | LIO (data) |
| body | 5 | `nikon-f/af-i-af-s` | 4° | 20 | RW2 (teleconverter) |
| body | 6 | `nikon-f/af-i-af-s` | 10° | 20 | LBAT (AF-S) |
| body | 7 | `nikon-f/af-i-af-s` | 16° | 20 | PGND (ground) |
| body | 8 | `nikon-f/af-i-af-s` | 22° | 20 | PGND (AF-S) |
| lens | 1 | `nikon-f/af-i-af-s` | 340° | 20 | VCC (power) |
| lens | 2 | `nikon-f/af-i-af-s` | 346° | 20 | RW / H-S |
| lens | 3 | `nikon-f/af-i-af-s` | 352° | 20 | LCLK (clock) |
| lens | 4 | `nikon-f/af-i-af-s` | 358° | 20 | LIO (data) |
| lens | 5 | `nikon-f/af-i-af-s` | 4° | 20 | RW2 (teleconverter) |
| lens | 6 | `nikon-f/af-i-af-s` | 10° | 20 | LBAT (AF-S) |
| lens | 7 | `nikon-f/af-i-af-s` | 16° | 20 | PGND (ground) |
| lens | 8 | `nikon-f/af-i-af-s` | 22° | 20 | PGND (AF-S) |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `metering-prong` | both | `nikon-f/non-ai` | pre-AI maximum-aperture metering coupling |
| `ai-meter-coupling-ridge` | both | `nikon-f/ai-s` | open-aperture metering coupling (AI/AI-S) |
| `lens-speed-indexing-post` | body | `nikon-f/ai-s` | maximum-aperture indexing |
| `diaphragm-driving-lever` | both | `nikon-f/base` | mechanical diaphragm actuation |
| `af-screw-coupler` | both | `nikon-f/af-d` | mechanical AF drive |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 54 |
| `bayonet_lug_engagement` | 1.2 | 49 |
| `sensor_film_plane` | -46.5 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/nikon-f.mount.ts` (54564 bytes, content hash `e1a10aa8`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `nf-1` | secondary | “Nikon F-mount,” Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20260513020722/https://en.wikipedia.org/wiki/Nikon_F-mount) | 2026-05-13 | high |
| `nf-p1` | patent | US4766453A, Nikon AF-era F-mount bayonet/drive/contact arrangement. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4766453A/en) | 2026-06-06 | high |
| `nf-p2` | patent | US5185622A, Nikon AF-era F-mount/contact arrangement. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US5185622A/en) | 2026-06-06 | high |
| `nf-photo-1` | field_photo | User-supplied rear view of an AF-S G-type Nikon F lens (IMG_1872.jpeg), 2026-06-06. | [snapshot]() | unknown | high |

#### Open questions

- Bayonet lug/slot spans now carry patent-embodiment provenance, but exact production F-mount spans and the mounting-index clock position still need an official Nikon drawing or measured sample. _(Upgrade to an official Nikon mount drawing or measured sample.)_
- US4766453A supports the five-contact AF-D embodiment; US5185622A supports a later multi-contact connector layout but not the production per-contact service functions. AF-I/AF-S/AF-P carry up to ten contacts, while the eight-contact set modeled here remains representative. _(Model per-variant contact maps from an official Nikon service reference.)_

### `nikon-s` — Nikon S

| Field | Value |
|---|---|
| Mount ID | `nikon-s` |
| Display label | Nikon S |
| Project note | Nikon S rangefinder double bayonet: an inner bayonet in the body's focusing helicoid for 5 cm lenses and a fixed outer bayonet for wide-angle and telephoto lenses. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `hybrid` (lock `sprung_detent`) |
| Base profile | `nikon-s/base` |
| Selected MVP profile | `nikon-s/outer-bayonet` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `nikon-s/base` | base | Nikon I, M, S, S2, SP, S3, S4 and S3M bodies | bore of the focusing helicoid (internal bayonet diameter); rotating helicoid ring with the distance scale; fixed outer ring; red-dot mounting index on the front plate; 34.85 mm register | electrical contacts; SLR mirror clearance | — |
| `nikon-s/inner-bayonet` | variant | standard 5 cm lenses, which have no helicoid and focus with the body's | three unequal lip segments (claws) in the helicoid bore, with entry gaps between them; spring catch (lens release spring) on the helicoid ring that holds the lens's red-dot projection | outer bayonet lugs and hooks (present on the body but not used by these lenses) | lens turns counter-clockwise, seen from the front, until it clicks; about 41 deg from the red dot to the catch on the Nikon SP photograph |
| `nikon-s/outer-bayonet` | variant | wide-angle and telephoto lenses, which carry their own focusing helicoid | three fixed outward lugs on the outer ring; three inward hooks in the lens skirt; release claw (safety catch) on the lens barrel | inner bayonet as a lens seat | lens turns counter-clockwise, seen from the front, until it clicks and the release claw on the lens springs back; the angle of the turn is not stated |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 34.85 (`secondary`) | mm |
| Nominal throat diameter | 36.5 (`secondary`) | mm |
| Effective clear aperture | 34 (`secondary`) | mm |
| Camera mount outer diameter | 49 (`secondary`) | mm |
| Lens mount outer diameter | 50 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | counterclockwise (`official`) | — |

#### Figures (selected profile `nikon-s/outer-bayonet`)

**Camera-side front view** — viewBox `-32 -32 64 64` · 29 elements in 4 layers · hash `68dd7c35` ([standalone SVG](mounts/nikon-s-camera-front.svg))

**Lens-side rear view** — viewBox `-31 -32 62 63` · 31 elements in 4 layers · hash `b26eed8d` ([standalone SVG](mounts/nikon-s-lens-rear.svg))

**Axial / register schematic** — viewBox `-41 -34 48 64` · 12 elements in 2 layers · hash `222cb50d` ([standalone SVG](mounts/nikon-s-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `nikon-s/base` | 0° | 0° | 360° | 0 | 18.25 |
| `body-helicoid-ring` | mount_ring | `nikon-s/base` | 0° | 0° | 360° | 18.25 | 21.4 |
| `body-mount-ring` | mount_ring | `nikon-s/base` | 0° | 0° | 360° | 21.4 | 23.1 |
| `body-slot-1` | bayonet_receiving_slot | `nikon-s/inner-bayonet` | 30° | 0° | 60° | 17 | 18.25 |
| `body-slot-2` | bayonet_receiving_slot | `nikon-s/inner-bayonet` | 143.5° | 106° | 181° | 17 | 18.25 |
| `body-slot-3` | bayonet_receiving_slot | `nikon-s/inner-bayonet` | 260.5° | 233° | 288° | 17 | 18.25 |
| `body-outer-lug-1` | outer_bayonet_lug | `nikon-s/outer-bayonet` | 359° | 332° | 26° | 23.1 | 24.5 |
| `body-outer-lug-2` | outer_bayonet_lug | `nikon-s/outer-bayonet` | 125° | 109° | 141° | 23.1 | 24.5 |
| `body-outer-lug-3` | outer_bayonet_lug | `nikon-s/outer-bayonet` | 234° | 219° | 249° | 23.1 | 24.5 |
| `body-index-mark` | index_mark | `nikon-s/base` | 66° | unknown | unknown | unknown | 26.6 |
| `body-lock-pin` | lock_pin | `nikon-s/inner-bayonet` | 25.5° | 20° | 31° | 20.2 | 20.7 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `nikon-s/base` | unknown | unknown | unknown | unknown | unknown |
| `lens-index-mark` | index_mark | `nikon-s/base` | 66° | unknown | unknown | unknown | unknown |
| `lens-lug-1` | bayonet_lug | `nikon-s/inner-bayonet` | 42.5° | 26.5° | 58.5° | 17 | 18.25 |
| `lens-lug-2` | bayonet_lug | `nikon-s/inner-bayonet` | 166.5° | 150.5° | 182.5° | 17 | 18.25 |
| `lens-lug-3` | bayonet_lug | `nikon-s/inner-bayonet` | 283.5° | 267.5° | 299.5° | 17 | 18.25 |
| `lens-lock-notch` | lock_notch | `nikon-s/inner-bayonet` | 25.5° | unknown | unknown | 20.2 | 20.7 |
| `lens-mount-ring` | lens_mount_ring | `nikon-s/outer-bayonet` | 0° | 0° | 360° | 23.1 | 25 |
| `lens-outer-hook-1` | outer_bayonet_hook | `nikon-s/outer-bayonet` | 359° | 343° | 15° | 23.1 | 24.5 |
| `lens-outer-hook-2` | outer_bayonet_hook | `nikon-s/outer-bayonet` | 125° | 109° | 141° | 23.1 | 24.5 |
| `lens-outer-hook-3` | outer_bayonet_hook | `nikon-s/outer-bayonet` | 234° | 218° | 250° | 23.1 | 24.5 |
| `lens-outer-catch` | lens_release_button | `nikon-s/outer-bayonet` | 95° | unknown | unknown | unknown | unknown |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `rangefinder-focusing-coupler` | both | `nikon-s/base` | couples lens focus to rangefinder mechanism |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 49 |
| `bayonet_lug_engagement` | 1.2 | 47 |
| `sensor_film_plane` | -34.85 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/nikon-s.mount.ts` (50560 bytes, content hash `234e2032`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `ns-1` | secondary | “Flange focal distance,” Wikipedia, revision of 2026-12-01. Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `ns-2` | secondary | Nikon S rangefinder mount visual references. Accessed 2026-06-06. | [snapshot](unknown) | unknown | low |
| `ns-3` | secondary | “Nikon S-mount,” Wikipedia, revision of 2026-10-07. Accessed 2026-11-21. | [snapshot](https://en.wikipedia.org/w/index.php?title=Nikon_S-mount&oldid=1378943424) | 2026-11-21 | low |
| `ns-4` | secondary | “Lens mount,” Wikipedia, revision of 2026-11-13, comparison table. Accessed 2026-11-21. | [snapshot](https://en.wikipedia.org/w/index.php?title=Lens_mount&oldid=1385498741) | 2026-11-21 | medium |
| `ns-5` | field_photo | S. Shenoy, “Nikon-S-mount.jpg,” Wikimedia Commons, 2009-11-21, CC BY 3.0 (Nikon SP body without lens). Accessed 2026-11-21. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/3/3b/Nikon-S-mount.jpg) | 2026-11-21 | medium |
| `ns-m1` | official | Nippon Kogaku, Nikon SP Instructions, “Changing Lenses,” pp. 14–15, figs. 14–15; scan in M. Butkus’s camera manual library. Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/nikon_pdf/nikon_sp.pdf) | 2026-11-21 | high |
| `ns-m2` | official | Nikon Corporation, ニコンSP 復刻モデル 使用説明書 (Nikon SP Limited Edition instructions, Japanese), 2005, pp. 20, 32 and 42, figs. 17 and 37. Accessed 2026-12-03. | [snapshot](https://nij.nikon.com/support/manual/slr/SP_(10)02.pdf) | 2026-12-03 | high |
| `ns-m3` | official | Nikon Corporation, ニコンS3 2000年記念モデル 使用説明書 (Nikon S3 Year 2000 Limited Edition instructions, Japanese), pp. 12 and 31, figs. 6 and 36. Accessed 2026-12-03. | [snapshot](https://nij.nikon.com/support/manual/slr/S3_Jp_03.pdf) | 2026-12-03 | high |
| `ns-6` | secondary | “Байонет Contax RF,” Russian Wikipedia, revision of 2025-07-16; its Nikon passage cites K. Nakamura (Photoethnography) and S. Gandy (CameraQuest). Accessed 2026-11-21. | [snapshot](https://ru.wikipedia.org/w/index.php?title=%D0%91%D0%B0%D0%B9%D0%BE%D0%BD%D0%B5%D1%82_Contax_RF&oldid=146423487) | 2026-11-21 | medium |

#### Open questions

- Every body angle here comes from one photograph of a Nikon SP body, not from a dimensioned drawing. Outer lug ends, the catch and the red dot are good to about 3 deg; the inner gap edges sit in shadow and are good to about 5 deg. _(Replace with a Nippon Kogaku drawing, a repair manual with a dimensioned mount, or a calibrated measurement of a body. The Nikon SP repair manual compiled by E. Romney (1984) shows the focusing mount only in undimensioned exploded views and sets the flange distance with shims without stating it. Pass 2 (2026-12-03): Nikon's own S3 2000 and SP 2005 reissue instructions (nij.nikon.com) give procedure and direction only, and their mount photographs are oblique; Wikimedia Commons has only the one SP photograph in its Nikon S-mount category; Richard Haw's Nikkor-H.C 5 cm teardown has no square-on mount view.)_
- The instruction books give the direction of the locking turn but not its angle. The Zeiss Ikon Contax II book states 90 deg for outer-bayonet lenses, and the outer lugs measured here sit within about 3 deg of those on a Contax-pattern body, but no usable source states the Nikon angle. The inner bayonet's 40.5 deg turn (red dot to catch) also places the 5 cm lens's lugs, so an error in it moves them too. _(Confirm on a body or from Nippon Kogaku documentation; then set the lock angle from the 66 deg red dot.)_
- Lens-side lug and hook widths are a 32 deg stand-in from the earlier label-only reference [ns-2], as are the 50 mm lens flange diameter and the lug engagement plane in the axial view; the inner lugs are placed by assuming each is centred in its entry gap when the red dots meet. No square-on Nikkor lens-rear source was found. The release claw on wide-angle and telephoto lenses is now placed from an oblique manual photograph only (about 15 deg), at a placeholder radius. _(Measure or photograph square-on the rear of a 5 cm Nikkor and of an outer-mount Nikkor. Pass 2 searched Wikimedia Commons, Richard Haw's repair pages and Ken Rockwell's S-mount pages (the last refused the fetch).)_
- The register of the inner bayonet is not drawn. A Japanese adapter review gives 31.95 mm for Nikon S against 31.75 mm for Contax, and one mount list gives 34.54 mm instead of 34.85 mm for the outer register; neither could be added as a source. JAPB's Nikon S page says the Nikon body is 0.31 mm shallower than the Contax (34.85 - 0.31 = 34.54 mm), citing a zeisscamera.com article that no longer loads; that runs opposite to the 31.95 against 31.75 mm claim. Nikon's S3 2000 and SP 2005 instructions give no register. _(Confirm both registers from Nikon documentation or a measured body. The Soviet handbook that gives the Kiev registers (Kratkii spravochnik fotoliubitelia, 1985) has no Nikon figure.)_
- The nominal throat was 44 mm; it is now the 36.5 mm internal bayonet, with the 34 mm table throat as the clear opening. Both are uncited Wikipedia figures; on the photograph the bore scales to roughly 35.5 mm. _(Confirm the bore and lip diameters against a drawing or a measured body.)_
- What separates Nikon S from Contax is not drawn: the body helicoid is matched to a 5 cm lens of about 51.6 mm focal length against about 52.3 mm for Contax, so the two agree at infinity and drift apart at close range [ns-6]. No helicoid lead or rotation figure was found, and the rangefinder coupling marker is still the earlier stand-in position [ns-2]. _(Add the helicoid lead and the rangefinder cam travel from a repair manual if one states them.)_

### `nikon-z` — Nikon Z

| Field | Value |
|---|---|
| Mount ID | `nikon-z` |
| Display label | Nikon Z |
| Project note | Nikon Z mirrorless mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `nikon-z/base` |
| Selected MVP profile | `nikon-z/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `nikon-z/base` | base | all Nikon Z lenses and bodies (FX and DX), 2018–present | four straight-edged bayonet lugs; locking pin/notch at 3 o'clock; mounting index; eleven-contact electrical block at the top (11–1 o'clock) | all mechanical couplings (fully electronic) | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 16 (`official`) | mm |
| Nominal throat diameter | 55 (`official`) | mm |
| Effective clear aperture | 55 (`official`) | mm |
| Camera mount outer diameter | 66 (`photo_scaled`) | mm |
| Lens mount outer diameter | 64 (`photo_scaled`) | mm |
| Contact count | 11 (`patent`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | unknown (`unknown`) | — |

#### Figures (selected profile `nikon-z/base`)

**Camera-side front view** — viewBox `-41 -42 82 83` · 62 elements in 4 layers · hash `6e425bab` ([standalone SVG](mounts/nikon-z-camera-front.svg))

**Lens-side rear view** — viewBox `-39 -41 78 80` · 54 elements in 4 layers · hash `4e5bf093` ([standalone SVG](mounts/nikon-z-lens-rear.svg))

**Axial / register schematic** — viewBox `-23 -44 31 84` · 14 elements in 2 layers · hash `74eab9f8` ([standalone SVG](mounts/nikon-z-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `nikon-z/base` | 0° | 0° | 360° | 0 | 27.5 |
| `body-mount-ring` | mount_ring | `nikon-z/base` | 0° | 0° | 360° | 27.5 | 33 |
| `body-claw-29a` | body_bayonet_claw | `nikon-z/base` | 49° | 24° | 74° | 27.5 | 30.5 |
| `body-claw-29d` | body_bayonet_claw | `nikon-z/base` | 147° | 126° | 168° | 27.5 | 30.5 |
| `body-claw-29c` | body_bayonet_claw | `nikon-z/base` | 238° | 214° | 262° | 27.5 | 30.5 |
| `body-claw-29b` | body_bayonet_claw | `nikon-z/base` | 302° | 284° | 320° | 27.5 | 30.5 |
| `body-index-mark` | index_mark | `nikon-z/base` | 0° | unknown | unknown | unknown | 33.5 |
| `body-lock-pin` | lock_pin | `nikon-z/base` | 90° | 90° | 90° | 28.5 | 28.5 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `nikon-z/base` | 0° | 0° | 360° | 0 | 26.5 |
| `lens-mount-ring` | lens_mount_ring | `nikon-z/base` | 0° | 0° | 360° | 26.5 | 32 |
| `lens-lug-39a` | bayonet_lug | `nikon-z/base` | 44° | 14° | 74° | 27.5 | 30.5 |
| `lens-lug-39d` | bayonet_lug | `nikon-z/base` | 129° | 108° | 150° | 27.5 | 30.5 |
| `lens-lug-39c` | bayonet_lug | `nikon-z/base` | 218° | 194° | 242° | 27.5 | 30.5 |
| `lens-lug-39b` | bayonet_lug | `nikon-z/base` | 296° | 278° | 314° | 27.5 | 30.5 |
| `lens-index-mark` | index_mark | `nikon-z/base` | 0° | unknown | unknown | unknown | 31 |
| `lens-lock-notch` | lock_notch | `nikon-z/base` | 90° | 90° | 90° | 28.5 | 28.5 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `nikon-z/base` | 30° | 25.5 | HDATA hot-line data |
| body | 2 | `nikon-z/base` | 24° | 25.5 | HCLK hot-line clock |
| body | 3 | `nikon-z/base` | 18° | 25.5 | DATAL command-data input |
| body | 4 | `nikon-z/base` | 12° | 25.5 | CLK command-data clock |
| body | 5 | `nikon-z/base` | 6° | 25.5 | DATAB command-data output |
| body | 6 | `nikon-z/base` | 0° | 25.5 | RDY command-ready signal |
| body | 7 | `nikon-z/base` | 354° | 25.5 | GND circuit ground |
| body | 8 | `nikon-z/base` | 348° | 25.5 | V33 circuit power |
| body | 9 | `nikon-z/base` | 342° | 25.5 | PGND drive-power ground |
| body | 10 | `nikon-z/base` | 336° | 25.5 | VBAT drive power |
| body | 11 | `nikon-z/base` | 330° | 25.5 | LDET lens attachment detection |
| lens | 1 | `nikon-z/base` | 30° | 25.5 | HDATA hot-line data |
| lens | 2 | `nikon-z/base` | 24° | 25.5 | HCLK hot-line clock |
| lens | 3 | `nikon-z/base` | 18° | 25.5 | DATAL command-data input |
| lens | 4 | `nikon-z/base` | 12° | 25.5 | CLK command-data clock |
| lens | 5 | `nikon-z/base` | 6° | 25.5 | DATAB command-data output |
| lens | 6 | `nikon-z/base` | 0° | 25.5 | RDY command-ready signal |
| lens | 7 | `nikon-z/base` | 354° | 25.5 | GND circuit ground |
| lens | 8 | `nikon-z/base` | 348° | 25.5 | V33 circuit power |
| lens | 9 | `nikon-z/base` | 342° | 25.5 | PGND drive-power ground |
| lens | 10 | `nikon-z/base` | 336° | 25.5 | VBAT drive power |
| lens | 11 | `nikon-z/base` | 330° | 25.5 | LDET lens attachment detection |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 66 |
| `bayonet_lug_engagement` | 1 | 58 |
| `electrical_contact_plane` | 0.5 | 52 |
| `sensor_film_plane` | -16 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/nikon-z.mount.ts` (47939 bytes, content hash `bfe835f0`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `nz-official-1` | official | Nikon Corporation, “Nikon products receive the Good Design Award.” Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20241213094051/https://www.nikon.com/company/news/2019/1002_gooddesign_02.html) | 2024-12-13 | high |
| `nz-1` | secondary | “Nikon Z-mount,” Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20260422214312/https://en.wikipedia.org/wiki/Nikon_Z-mount) | 2026-04-22 | high |
| `nz-2` | secondary | “Lens Mounts: Nikon Z,” JAPB (japb.net). Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20251115002307/https://japb.net/theory/lensmounts/nikon-z/) | 2025-11-15 | medium |
| `nz-p1` | patent | US10831084B2, Nikon Z camera accessory/contact-terminal and body/lens-side mount structure. Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US10831084B2/en) | 2026-06-06 | high |

#### Open questions

- US10831084B2 supports the four-claw bayonet, lock-pin/receiving-groove relationship, and 11-terminal order, but it is a patent embodiment rather than an official Nikon service drawing; absolute production lug spans, mounting-index clock position, lock rotation angle/direction, and screw positions remain schematic/photo-scaled. _(Upgrade to an official Nikon Z mount drawing or measured sample.)_
- JAPB describes the Nikon Z contact bank at 5-7 o'clock, while US10831084B2 places both body-side and lens-side terminal holding units in the upper portion and shows the patent terminal order on the upper arc. The MVP follows the Nikon patent for contact clocking. _(Keep the patent upper-arc placement unless an official Nikon service drawing supersedes it.)_

### `olympus-om` — Olympus OM

| Field | Value |
|---|---|
| Mount ID | `olympus-om` |
| Display label | Olympus OM |
| Project note | Olympus OM manual-focus SLR mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `olympus-om/base` |
| Selected MVP profile | `olympus-om/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `olympus-om/base` | base | all Olympus OM manual-focus lenses and bodies, 1972–2002 | bayonet lugs; lock pin/notch; mounting index; automatic-diaphragm aperture coupling | electrical contacts (mechanical manual-focus interface) | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 46 (`secondary`) | mm |
| Nominal throat diameter | 47 (`photo_scaled`) | mm |
| Effective clear aperture | 47 (`photo_scaled`) | mm |
| Camera mount outer diameter | 51 (`photo_scaled`) | mm |
| Lens mount outer diameter | 49 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | unknown (`unknown`) | — |

#### Figures (selected profile `olympus-om/base`)

**Camera-side front view** — viewBox `-32 -33 64 65` · 37 elements in 4 layers · hash `11985a8c` ([standalone SVG](mounts/olympus-om-camera-front.svg))

**Lens-side rear view** — viewBox `-32 -32 64 64` · 31 elements in 4 layers · hash `2908d9f5` ([standalone SVG](mounts/olympus-om-lens-rear.svg))

**Axial / register schematic** — viewBox `-52 -35 59 66` · 12 elements in 2 layers · hash `31bab8d8` ([standalone SVG](mounts/olympus-om-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `olympus-om/base` | 0° | 0° | 360° | 0 | 23.5 |
| `body-mount-ring` | mount_ring | `olympus-om/base` | 0° | 0° | 360° | 23.5 | 25.5 |
| `body-slot-1` | bayonet_receiving_slot | `olympus-om/base` | 30° | 10° | 50° | 23.5 | 26 |
| `body-slot-2` | bayonet_receiving_slot | `olympus-om/base` | 150° | 130° | 170° | 23.5 | 26 |
| `body-slot-3` | bayonet_receiving_slot | `olympus-om/base` | 290° | 270° | 310° | 23.5 | 26 |
| `body-index-mark` | index_mark | `olympus-om/base` | 0° | unknown | unknown | unknown | 26 |
| `body-lock-pin` | lock_pin | `olympus-om/base` | 270° | unknown | unknown | unknown | 24.5 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `olympus-om/base` | 0° | 0° | 360° | 0 | 22.5 |
| `lens-mount-ring` | lens_mount_ring | `olympus-om/base` | 0° | 0° | 360° | 22.5 | 24.5 |
| `lens-lug-1` | bayonet_lug | `olympus-om/base` | 30° | 10° | 50° | 23.5 | 26 |
| `lens-lug-2` | bayonet_lug | `olympus-om/base` | 150° | 130° | 170° | 23.5 | 26 |
| `lens-lug-3` | bayonet_lug | `olympus-om/base` | 290° | 270° | 310° | 23.5 | 26 |
| `lens-index-mark` | index_mark | `olympus-om/base` | 0° | unknown | unknown | unknown | 25 |
| `lens-lock-notch` | lock_notch | `olympus-om/base` | 270° | unknown | unknown | unknown | 24.5 |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `aperture-coupling-lever` | both | `olympus-om/base` | automatic-diaphragm aperture actuation |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 51 |
| `bayonet_lug_engagement` | 1.2 | 46 |
| `sensor_film_plane` | -46 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/olympus-om.mount.ts` (23223 bytes, content hash `9febe918`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `om-1` | secondary | “Olympus OM system,” Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20221223144533/https://en.wikipedia.org/wiki/Olympus_OM_system) | 2022-12-23 | medium |

#### Open questions

- Olympus OM lacks an archived teardown with clock positions: the throat diameter, bayonet lug count, the aperture-coupling position, and the lock/index clock positions are photo-scaled. _(Upgrade to an official Olympus OM mount drawing or measured sample.)_

### `pentax-110` — Pentax 110

| Field | Value |
|---|---|
| Mount ID | `pentax-110` |
| Display label | Pentax 110 |
| Project note | Pentax Auto 110 miniature bayonet mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `pentax-110/base` |
| Selected MVP profile | `pentax-110/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `pentax-110/base` | base | Pentax Auto 110 and Auto 110 Super bodies and Pentax-110 lenses | two-tab miniature bayonet interface; in-body aperture/shutter system | lens aperture mechanism; electrical contacts | lock rotation (about 90° clockwise) and index clocking follow the maker manual; throat uses a published value that conflicts with a second published value; body ring outer diameter is scaled from the maker manual photograph as a ratio of the throat; lug sectors, lens ring diameter and lock-pin position are photo-scaled stand-ins |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 27 (`secondary`) | mm |
| Nominal throat diameter | 20.6 (`conflicting`) | mm |
| Effective clear aperture | 20.6 (`conflicting`) | mm |
| Camera mount outer diameter | 27.5 (`photo_scaled`) | mm |
| Lens mount outer diameter | 32 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 90 (`official`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `pentax-110/base`)

**Camera-side front view** — viewBox `-17 -18 34 35` · 26 elements in 3 layers · hash `f05319de` ([standalone SVG](mounts/pentax-110-camera-front.svg))

**Lens-side rear view** — viewBox `-20 -21 40 41` · 26 elements in 3 layers · hash `f356a507` ([standalone SVG](mounts/pentax-110-lens-rear.svg))

**Axial / register schematic** — viewBox `-31 -21 36 38` · 12 elements in 2 layers · hash `9019dda6` ([standalone SVG](mounts/pentax-110-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `pentax-110/base` | 0° | 0° | 360° | 0 | 10.3 |
| `body-mount-ring` | mount_ring | `pentax-110/base` | 0° | 0° | 360° | 10.3 | 13.75 |
| `body-slot-1` | bayonet_receiving_slot | `pentax-110/base` | 0° | 339° | 21° | 10.3 | 12.8 |
| `body-slot-2` | bayonet_receiving_slot | `pentax-110/base` | 180° | 159° | 201° | 10.3 | 12.8 |
| `body-index-mark` | index_mark | `pentax-110/base` | 270° | unknown | unknown | unknown | 12 |
| `body-lock-pin` | lock_pin | `pentax-110/base` | 90° | unknown | unknown | unknown | 11.3 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `pentax-110/base` | 0° | 0° | 360° | 0 | 9.3 |
| `lens-mount-ring` | lens_mount_ring | `pentax-110/base` | 0° | 0° | 360° | 9.3 | 16 |
| `lens-lug-1` | bayonet_lug | `pentax-110/base` | 0° | 339° | 21° | 10.3 | 12.8 |
| `lens-lug-2` | bayonet_lug | `pentax-110/base` | 180° | 159° | 201° | 10.3 | 12.8 |
| `lens-index-mark` | index_mark | `pentax-110/base` | 270° | unknown | unknown | unknown | 16.5 |
| `lens-lock-notch` | lock_notch | `pentax-110/base` | 90° | unknown | unknown | unknown | 11.3 |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 27.5 |
| `bayonet_lug_engagement` | 1.2 | 25.6 |
| `sensor_film_plane` | -27 | 21.4 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/pentax-110.mount.ts` (29720 bytes, content hash `89a0f63f`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `p110-1` | secondary | “Flange focal distance,” Wikipedia, revision 1389053397 (2026-12-01). Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `p110-2` | secondary | ISO3200.org, “Pentax 110 mount lenses.” Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20260508081500/https://iso3200.org/blog/references/pentax-110-mount-lenses/) | 2026-05-08 | medium |
| `p110-3` | official | Asahi Optical Co., Pentax Auto 110 operating manual, pp. 4 and 12 (scan in the M. Butkus camera manual library). Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/pentax_pdf/pentax_auto_110.pdf) | 2026-11-21 | high |
| `p110-4` | secondary | “Lens mount,” Wikipedia, list of lens mounts, revision of 2026-11-13. Accessed 2026-11-21. | [snapshot](https://en.wikipedia.org/w/index.php?title=Lens_mount&oldid=1385498741) | 2026-11-21 | low |

#### Open questions

- Throat diameter is unresolved. Wikipedia's lens-mount list carries two Auto 110 rows, 19.5 mm (uncited) and 20.6 mm (cited to a hobbyist adapter model); the earlier 25 mm value in this file was an unsourced photo-scale. The figure draws 20.6 mm with the conflicting stroke. No maker dimension, patent or service-manual value was found. _(Measure the body throat on an Auto 110, or find the dimension in the Asahi Auto 110 service manual or a dimensioned mount drawing. Pass 2 (2026-12-03): the cited Thingiverse adapter page (thing:6380505) refuses automated fetches (HTTP 403); the other Wikipedia citation (pages.mtu.edu, Shene, Pentax Auto 110 lenses) states only the 27 mm register; japb.net has no 110 page. The body ring diameter now scales with this throat.)_
- Tab geometry is a stand-in. The two-tab count is sourced, but tab centres (0°/180°), the 42° span, the 1.8 mm depth and the tab radii are not: the radii are generated from the throat radius plus a fixed 2.5 mm, not measured, and the lug-engagement plane uses that same stand-in tip circle (25.6 mm, earlier 30 mm). The body ring outer diameter is now 27.5 mm, scaled from the manual p. 12 photograph as 1.34 times the throat edge (the earlier 34 mm had no identified photograph). The lens ring outer diameter (32 mm) still has no identified photograph. The p. 12 photograph is a coarse halftone: the claws and entry gaps behind the ring face cannot be resolved in it. _(Measure an Auto 110 body and a Pentax-110 lens rear, or scale a straight-on photograph of each. The same p. 12 photograph shows three screw heads on the ring face at about 312, 238 and 182 degrees (the right side is hidden by the lens), too uneven to infer a pattern, so no screws are drawn.)_
- Lock-pin clock position (90°) and radius are photo-scaled. The manual only shows the release lever to the right of the mount seen from the front; it does not show where the pin meets the lens. _(Read the pin position from a service-manual exploded view or a measured lens-rear notch.)_
- Searched without result: Asahi Kogaku US/JP patents for the Auto 110 lens mount (web searches 1977 to 1980; US4032938A and US3956759A are earlier cassette-SLR optics/layout patents with no mount; US4251134A is Canon), and the Asahi Auto 110 service manual, which is listed online (manualzz, elektrotanya) but could not be read through plain page fetches. _(A readable service-manual copy, or the figures of DE2838823 (Asahi, Japanese priority 1977, a camera with a bayonet lens and a shutter-release interlock): a Google Patents assignee search on 2026-11-21 (Asahi, bayonet mount, 1960 to 1985, 36 results) found it, but its text names no camera model, Google Patents carries no figures for it, and J-PlatPat document display was under maintenance and Espacenet behind a bot check that day. Pass 2 (2026-12-03): its family is JP5440630A (JP 1977-107055) and GB2005430A/B, neither with figures or a full description on Google Patents; the text states a lens rotation angle larger than the lever's working angle but no number. The Auto 110 service manual (62 pages, Product No. 24100) is listed on elektrotanya.com, whose download and preview images return HTTP 403 to plain fetches, and sold by uscamera.com and service-manuals-pro; no free readable copy was found. Web searches for Asahi 110-cartridge SLR mount patents (1977 to 1980) returned only unrelated documents (Minolta US4260232A; the aperture-correction family JPS5520503U / US4266865A).)_

### `pentax-645` — Pentax 645

| Field | Value |
|---|---|
| Mount ID | `pentax-645` |
| Display label | Pentax 645 |
| Project note | Pentax 645 medium-format bayonet mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `pentax-645/base` |
| Selected MVP profile | `pentax-645/af` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `pentax-645/base` | base | all Pentax 645 bodies and lenses, 1984 onward | three-lug bayonet; 70.87 mm register; clockwise lock; mounting index; aperture coupling | — | — |
| `pentax-645/a` | variant | 645 A mount: Pentax 645 (1984) and 645 A lenses | seven lens information pins in two groups (four and three) inside the mount | — | manual focus only; no AF coupler |
| `pentax-645/af` | variant | 645 AF mount: Pentax 645N / 645NII (1997 onward) and FA 645 lenses | five more pins between the two 645 A groups, twelve on one arc; AF coupler | — | the seven 645 A pin positions are kept, so 645 A lenses and bodies still connect |
| `pentax-645/af2` | variant | 645 AF2 mount: Pentax 645D / 645Z and D FA 645 / DA 645 lenses | power contacts, which the maker names but does not locate; no contact group besides the twelve-pin arc is visible in the maker photograph | — | the maker lists AF coupler, lens information contacts and power contacts. The 645Z maker photograph shows twelve body pins on one arc at the top, so the body bank is drawn at the 645 AF pin angles; which pins carry power is not stated (three are gold-coloured: the 645 AF PGND, VLENS and CONTL/VDD positions). No lens-side 645 AF2 geometry is drawn |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 70.87 (`secondary`) | mm |
| Nominal throat diameter | 61.2 (`secondary`) | mm |
| Effective clear aperture | 61.2 (`secondary`) | mm |
| Camera mount outer diameter | 75 (`photo_scaled`) | mm |
| Lens mount outer diameter | 70 (`photo_scaled`) | mm |
| Contact count | 12 (`patent`) | count |
| Lock rotation | 60 (`photo_scaled`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `pentax-645/af`)

**Camera-side front view** — viewBox `-46 -48 92 94` · 64 elements in 5 layers · hash `1b79f577` ([standalone SVG](mounts/pentax-645-camera-front.svg))

**Lens-side rear view** — viewBox `-43 -45 86 88` · 58 elements in 5 layers · hash `b2ff6452` ([standalone SVG](mounts/pentax-645-lens-rear.svg))

**Axial / register schematic** — viewBox `-79 -50 89 96` · 12 elements in 2 layers · hash `5d9f667e` ([standalone SVG](mounts/pentax-645-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `pentax-645/base` | 0° | 0° | 360° | 0 | 30.6 |
| `body-mount-ring` | mount_ring | `pentax-645/base` | 0° | 0° | 360° | 30.6 | 37.5 |
| `body-slot-1` | bayonet_receiving_slot | `pentax-645/base` | 66° | 28° | 104° | 28.1 | 30.6 |
| `body-slot-2` | bayonet_receiving_slot | `pentax-645/base` | 188.75° | 163° | 214.5° | 28.1 | 30.6 |
| `body-slot-3` | bayonet_receiving_slot | `pentax-645/base` | 293° | 261.5° | 324.5° | 28.1 | 30.6 |
| `body-index-mark` | index_mark | `pentax-645/base` | 300° | 300° | 300° | not_applicable | 36.5 |
| `body-lock-pin` | lock_pin | `pentax-645/base` | 179.5° | 176° | 183° | 29.2 | 30.6 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `pentax-645/base` | 0° | 0° | 360° | 0 | 22.1 |
| `lens-mount-ring` | lens_mount_ring | `pentax-645/base` | 0° | 0° | 360° | 30.6 | 35 |
| `lens-lug-1` | bayonet_lug | `pentax-645/base` | 309° | 293.5° | 324.5° | 28.1 | 30.1 |
| `lens-lug-2` | bayonet_lug | `pentax-645/base` | 57.75° | 28° | 87.5° | 28.1 | 30.1 |
| `lens-lug-3` | bayonet_lug | `pentax-645/base` | 192.25° | 166.5° | 218° | 28.1 | 30.1 |
| `lens-index-mark` | index_mark | `pentax-645/base` | 300° | 300° | 300° | not_applicable | 35.5 |
| `lens-lock-notch` | lock_notch | `pentax-645/base` | 179.5° | 176° | 183° | 29.2 | 30.1 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `pentax-645/a` | 325° | 25.4 | pin a: Fmin2/DATA |
| body | 2 | `pentax-645/a` | 331.5° | 25.4 | pin b: Fmin1/SCK |
| body | 3 | `pentax-645/a` | 338° | 25.4 | pin c: Fmax1 |
| body | 4 | `pentax-645/a` | 344° | 25.4 | pin d: Fmax2 |
| body | 5 | `pentax-645/a` | 22.5° | 25.4 | pin j: LS/ACK |
| body | 6 | `pentax-645/a` | 28.5° | 25.4 | pin k: Fmin3/RES |
| body | 7 | `pentax-645/a` | 35° | 25.4 | pin l: A/M |
| lens | 1 | `pentax-645/a` | 325° | 25.4 | pin a: Fmin2/DATA |
| lens | 2 | `pentax-645/a` | 331.5° | 25.4 | pin b: Fmin1/SCK |
| lens | 3 | `pentax-645/a` | 338° | 25.4 | pin c: Fmax1 |
| lens | 4 | `pentax-645/a` | 344° | 25.4 | pin d: Fmax2 |
| lens | 5 | `pentax-645/a` | 22.5° | 25.4 | pin j: LS/ACK |
| lens | 6 | `pentax-645/a` | 28.5° | 25.4 | pin k: Fmin3/RES |
| lens | 7 | `pentax-645/a` | 35° | 25.4 | pin l: A/M |
| body | 1 | `pentax-645/af` | 325° | 25.4 | pin a: Fmin2/DATA |
| body | 2 | `pentax-645/af` | 331.5° | 25.4 | pin b: Fmin1/SCK |
| body | 3 | `pentax-645/af` | 338° | 25.4 | pin c: Fmax1 |
| body | 4 | `pentax-645/af` | 344° | 25.4 | pin d: Fmax2 |
| body | 5 | `pentax-645/af` | 350.5° | 25.4 | pin e: (dummy) |
| body | 6 | `pentax-645/af` | 356.5° | 25.4 | pin f: PGND |
| body | 7 | `pentax-645/af` | 3° | 25.4 | pin g: VLENS (VBATT) |
| body | 8 | `pentax-645/af` | 9° | 25.4 | pin h: LENS N/O |
| body | 9 | `pentax-645/af` | 15.5° | 25.4 | pin i: CONTL/VDD |
| body | 10 | `pentax-645/af` | 22.5° | 25.4 | pin j: LS/ACK |
| body | 11 | `pentax-645/af` | 28.5° | 25.4 | pin k: Fmin3/RES |
| body | 12 | `pentax-645/af` | 35° | 25.4 | pin l: A/M |
| lens | 1 | `pentax-645/af` | 325° | 25.4 | pin a: Fmin2/DATA |
| lens | 2 | `pentax-645/af` | 331.5° | 25.4 | pin b: Fmin1/SCK |
| lens | 3 | `pentax-645/af` | 338° | 25.4 | pin c: Fmax1 |
| lens | 4 | `pentax-645/af` | 344° | 25.4 | pin d: Fmax2 |
| lens | 5 | `pentax-645/af` | 350.5° | 25.4 | pin e: (dummy) |
| lens | 6 | `pentax-645/af` | 356.5° | 25.4 | pin f: PGND |
| lens | 7 | `pentax-645/af` | 3° | 25.4 | pin g: VLENS (VBATT) |
| lens | 8 | `pentax-645/af` | 9° | 25.4 | pin h: LENS N/O |
| lens | 9 | `pentax-645/af` | 15.5° | 25.4 | pin i: CONTL/VDD |
| lens | 10 | `pentax-645/af` | 22.5° | 25.4 | pin j: LS/ACK |
| lens | 11 | `pentax-645/af` | 28.5° | 25.4 | pin k: Fmin3/RES |
| lens | 12 | `pentax-645/af` | 35° | 25.4 | pin l: A/M |
| body | 1 | `pentax-645/af2` | 325° | 25.4 | pin at the 645 AF a position (645 AF role Fmin2/DATA) |
| body | 2 | `pentax-645/af2` | 331.5° | 25.4 | pin at the 645 AF b position (645 AF role Fmin1/SCK) |
| body | 3 | `pentax-645/af2` | 338° | 25.4 | pin at the 645 AF c position (645 AF role Fmax1) |
| body | 4 | `pentax-645/af2` | 344° | 25.4 | pin at the 645 AF d position (645 AF role Fmax2) |
| body | 5 | `pentax-645/af2` | 350.5° | 25.4 | pin at the 645 AF e position (645 AF role (dummy)) |
| body | 6 | `pentax-645/af2` | 356.5° | 25.4 | pin at the 645 AF f position (645 AF role PGND); gold-coloured in the 645Z maker photograph |
| body | 7 | `pentax-645/af2` | 3° | 25.4 | pin at the 645 AF g position (645 AF role VLENS (VBATT)); gold-coloured in the 645Z maker photograph |
| body | 8 | `pentax-645/af2` | 9° | 25.4 | pin at the 645 AF h position (645 AF role LENS N/O) |
| body | 9 | `pentax-645/af2` | 15.5° | 25.4 | pin at the 645 AF i position (645 AF role CONTL/VDD); gold-coloured in the 645Z maker photograph |
| body | 10 | `pentax-645/af2` | 22.5° | 25.4 | pin at the 645 AF j position (645 AF role LS/ACK) |
| body | 11 | `pentax-645/af2` | 28.5° | 25.4 | pin at the 645 AF k position (645 AF role Fmin3/RES) |
| body | 12 | `pentax-645/af2` | 35° | 25.4 | pin at the 645 AF l position (645 AF role A/M) |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `aperture-coupling` | both | `pentax-645/base` | aperture actuation and reporting |
| `af-coupler` | body | `pentax-645/af` | screw-drive autofocus from the body AF motor |
| `af-driven-coupler` | lens | `pentax-645/af` | receives the body AF coupler |
| `af-coupler-af2` | body | `pentax-645/af2` | screw-drive autofocus from the body AF motor |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 75 |
| `bayonet_lug_engagement` | 1.2 | 60.2 |
| `sensor_film_plane` | -70.87 | 69.7 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/pentax-645.mount.ts` (92498 bytes, content hash `19b9631e`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `p645-1` | secondary | “Flange focal distance,” Wikipedia, revision 1389053397 (2026-12-01). Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `p645-2` | secondary | Pentax 645 mount visual references. Accessed 2026-06-06. | [snapshot](unknown) | unknown | low |
| `p645-3` | secondary | “Lens mount,” Wikipedia, table row “Pentax 645”. Accessed 2026-11-21. | [snapshot](https://en.wikipedia.org/w/index.php?title=Lens_mount&oldid=1385498741) | 2026-11-21 | low |
| `p645-p1` | patent | US6341902B1, "Photographic lens recognition system for a camera body," Asahi Kogaku Kogyo K.K., priority JP 09-336028 (1997-12-05). Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/48/94/2c/fd55faa9c410d2/US6341902.pdf) | 2026-11-21 | high |
| `p645-p1f` | patent_figure | US6341902B1, FIGS. 2 to 5: lens rear and body front views of the pre-existing and new mounts. Undimensioned drawings, scaled for this spec. Accessed 2026-11-21. | [snapshot](https://patentimages.storage.googleapis.com/48/94/2c/fd55faa9c410d2/US6341902.pdf) | 2026-11-21 | medium |
| `p645-m1` | official | Pentax 645NII Operating Manual, Asahi Optical Co., Ltd. Accessed 2026-11-21. | [snapshot](https://www.manualslib.com/manual/259899/Pentax-645n2.html) | 2026-11-21 | high |
| `p645-m2` | official | PENTAX 645Z Menu Reference, main specifications, Ricoh Imaging Co., Ltd. Accessed 2026-11-21. | [snapshot](https://www.manualslib.com/manual/878377/Pentax-645-Z.html) | 2026-11-21 | high |
| `p645-m3` | official | PENTAX 645D Operating Manual, maker PDF hosted by Ricoh Imaging. Accessed 2026-11-21. | [snapshot](https://www.manualslib.com/manual/417746/Pentax-645d.html) | 2026-11-21 | medium |
| `p645-m4` | official | ペンタックス645 使用説明書 (Pentax 645 operating manual), Asahi Optical Co., Ltd. Accessed 2026-11-21. | [snapshot](https://www.ricoh-imaging.co.jp/japan/support/man-pdf/645-2.pdf) | 2026-11-21 | high |
| `p645-m5` | official | PENTAX 645Z product pages, “Externals” (nomenclature photograph of the body front without a lens), Ricoh Imaging Co., Ltd. Accessed 2026-12-03. | [snapshot](https://www.ricoh-imaging.co.jp/english/products/645z/appearance/img/bod_img_01.jpg) | 2026-12-03 | medium |

#### Open questions

- Claw and lug angles are scaled from US6341902B1 FIGS. 2 to 5, which state no angle or scale. Readings repeat to about 1 degree between the old and new figures except the narrow lug (lens-lug-1), drawn 31 degrees wide in FIG. 4 and 45.5 degrees in FIG. 2. Which sectors of the lens figures are lugs is inferred, not labelled: only the 59.5, 51.5 and 31 degree sectors fit through the 63.5, 59 and 47 degree body gaps. The bottom lug is drawn running 3.5 degrees past its claw (218 against 214.5 degrees), which is within the figure tolerance. _(A dimensioned Pentax bayonet drawing, a 645 / 645N service manual with mount-part drawings, or a measured lens and body. Searched: Google Patents pages for Asahi contact patents (US4653889A and JPS60243643A are K-mount; US5570153A is a joint Asahi/Nikon two-format bayonet), Ricoh manual downloads, Wikipedia, iso3200.org; a Google Patents search for Asahi bayonet-mount and lens-contact filings from 1960 to 2002 (136 results read by title). JPS60201328A (Asahi, 1984, mount locking device) is not tied to a camera model and Google Patents carries no figures for it; J-PlatPat document display was under maintenance on 2026-11-21. Pass 2 (2026-12-03): no 645 / 645N / 645NII service manual was found online (web search; the Ricoh download page carries operating manuals only); the 645Z maker photograph [p645-m5] shows the bottom claw ending near 6 o'clock, consistent with FIG. 5 within its resolution, but is too small to re-measure claw edges.)_
- Lock rotation angle is not stated by any source found. The 60 degree value is the earlier estimate; turning the locked lugs back until each clears its entry gap admits about 60 to 64 degrees on the patent-figure edges. Direction (clockwise from the front) is stated by the maker manuals. _(Maker service data or a measured sample.)_
- Lock pin and notch are placed at 176 to 183 degrees (centre 179.5) from the unlabelled notch that US6341902B1 FIGS. 2 and 4 cut into the outer edge of the bottom lens lug, measured from the lug tip in to 0.95 of the throat radius in both figures. Reading it as the lock notch is an inference: neither figure labels it, no source draws the body pin, and the 645Z maker photograph does not show a pin at its resolution (the step in the throat edge near 6 o'clock there is the bottom claw's edge). The other candidate is a pin near the lens unlock button (about 231 to 235 degrees). Pin depth and notch thickness are unknown. _(Service manual exploded view or a measured body and lens. DE3506554A1/C2 and JPS60201328A (Asahi, priority 1984-03-26, inventor T. Shono, “mount locking device”) describe a lock pin sliding radially into a groove of the lens mount, which would fit a notch in the lug's outer edge, but name no camera; Google Patents carries no figures for either. The DE3506554A1 drawings (DEPATISnet, pp. 13-14, viewed 2026-12-03) show only partial arcs and sections: lock lever 15 pivots at 16 along the lower part of the mount with release button 18 at its left end as drawn (the view direction is not stated) and hook 14 entering groove 12 of lens mount 11 (FIGS. 1, 2, 6, 7), and an axial-pin variant (FIGS. 3-5, 9, 10). That layout is consistent with a notch near the bottom of the mount and the button at the lower left, but no full mount view, angle or scale is drawn, so it neither fixes nor confirms the 179.5 deg reading.)_
- Throat 61.2 mm is an uncited Wikipedia table value; no maker, patent or service figure for it was found. Every radius scaled from the patent figures (lug root 28.1, lug tip 30.1, pin circle 25.4, rear opening 22.1 mm) is a ratio of that throat and moves with it. The 70.87 mm register is also still secondary: the Ricoh 645 lens line-up PDF Wikipedia cites for it no longer states a register. _(Maker drawing or calibrated measurement. Pass 2 (2026-12-03) found no new throat source: the Ricoh 645Z, 645D and 645NII manuals and the 645Z product pages state no mount dimension, japb.net has no 645 page, and no 645 service manual or adapter drawing turned up in web search.)_
- The body ring outer diameter (75 mm) is now scaled from the 645Z maker photograph as 1.20 to 1.25 times the throat edge, so it moves with the uncited 61.2 mm throat; the patent-figure ratio would give about 67 mm, so the outer circle of FIGS. 3 and 5 is probably not the chrome ring's edge. The lens ring outer diameter, the lens index radius, lug thickness, the lug-engagement plane, the aperture coupling (drawn outside the throat radius, which cannot be right) and the four mount screws still rest only on the unreferenced imagery source p645-2. The 645Z photograph shows no screw heads on the chrome ring face, so the drawn screws may not be visible from the front at all. _(Measured sample or service manual. US6341902B1 FIGS. 2 and 4 also show three unlabelled arc windows in the lens rear ring that may include the aperture lever slot. The maker's 645 (1984) manual photographs (pp. 10-11) are oblique and too coarse to place the aperture lever.)_
- 645 AF pin positions follow the patent embodiment; that the production 645N / 645NII and FA 645 lenses carry all twelve pins is not confirmed by a photograph or service document. The body-front figures (FIGS. 3 and 5) place pins j to l about 2 to 4 degrees further clockwise than the lens-rear figures used here. Pin diameter (1.3 mm) is a figure ratio and pin protrusion is unknown. _(645N service manual or a measured body and lens.)_
- 645 AF2 power contacts are named by the maker but not located. The 645Z maker photograph shows twelve body pins on one arc at the top (a screw closes its left end), the same count and arc as 645 AF, so the AF2 body bank is drawn at the 645 AF patent-figure angles; the photograph is too small to measure each pin. Its 6th, 7th and 9th pins from the left are gold-coloured, which are the 645 AF PGND, VLENS and CONTL/VDD positions; that these are the maker's power contacts is not stated. No lens-side 645 AF2 geometry is drawn, and which D FA 645 / DA 645 lenses omit the AF coupler or use an electromagnetic diaphragm was not sourced. _(A Hoya / Ricoh patent or service manual for the 645D or 645Z mount, or a lens-rear photograph of a D FA 645 lens. contactCount records the twelve pins of 645 AF and of the 645Z photograph. Not searched further in pass 2 beyond the Ricoh 645Z product and manual pages (the 645Z camera manual labels the same four parts and gives no positions).)_

### `pentax-67` — Pentax 67

| Field | Value |
|---|---|
| Mount ID | `pentax-67` |
| Display label | Pentax 67 |
| Project note | Pentax 6x7 / 67 medium-format dual bayonet mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `pentax-67/base` |
| Selected MVP profile | `pentax-67/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `pentax-67/base` | base | all Pentax 6x7, 67 and 67II bodies, 1969 onward, with inner-bayonet lenses (35 mm to 300 mm) and inner-bayonet accessories | 72 mm throat and body mount ring; 84.95 mm register; four-screw bayonet seat; three-lug inner bayonet; red-dot mounting index; body lock pin and lens notch; automatic-aperture coupling | — | lug sectors, lock rotation angle and aperture-lever position are photo-scaled; the same body ring also carries an outer four-lug bayonet for the 400 mm to 1000 mm lenses and their extension tubes. Its lugs are symmetric, so the body can be set in any of four positions, and those lenses have no automatic-aperture linkage (stop-down operation only). It is not drawn: no source gives its clocking, spans or radii |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 84.95 (`service_manual`) | mm |
| Nominal throat diameter | 72 (`secondary`) | mm |
| Effective clear aperture | 72 (`photo_scaled`) | mm |
| Camera mount outer diameter | 86 (`photo_scaled`) | mm |
| Lens mount outer diameter | 84 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 60 (`photo_scaled`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `pentax-67/base`)

**Camera-side front view** — viewBox `-53 -55 106 108` · 37 elements in 4 layers · hash `76cfdd27` ([standalone SVG](mounts/pentax-67-camera-front.svg))

**Lens-side rear view** — viewBox `-52 -54 104 106` · 31 elements in 4 layers · hash `916799f8` ([standalone SVG](mounts/pentax-67-lens-rear.svg))

**Axial / register schematic** — viewBox `-95 -59 106 114` · 12 elements in 2 layers · hash `10abe52f` ([standalone SVG](mounts/pentax-67-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `pentax-67/base` | 0° | 0° | 360° | 0 | 36 |
| `body-mount-ring` | mount_ring | `pentax-67/base` | 0° | 0° | 360° | 36 | 43 |
| `body-slot-1` | bayonet_receiving_slot | `pentax-67/base` | 20° | 3° | 37° | 36 | 38.5 |
| `body-slot-2` | bayonet_receiving_slot | `pentax-67/base` | 140° | 123° | 157° | 36 | 38.5 |
| `body-slot-3` | bayonet_receiving_slot | `pentax-67/base` | 260° | 243° | 277° | 36 | 38.5 |
| `body-index-mark` | index_mark | `pentax-67/base` | 285° | unknown | unknown | unknown | 43.5 |
| `body-lock-pin` | lock_pin | `pentax-67/base` | 90° | unknown | unknown | unknown | 37 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `pentax-67/base` | 0° | 0° | 360° | 0 | 35 |
| `lens-mount-ring` | lens_mount_ring | `pentax-67/base` | 0° | 0° | 360° | 35 | 42 |
| `lens-lug-1` | bayonet_lug | `pentax-67/base` | 20° | 3° | 37° | 36 | 38.5 |
| `lens-lug-2` | bayonet_lug | `pentax-67/base` | 140° | 123° | 157° | 36 | 38.5 |
| `lens-lug-3` | bayonet_lug | `pentax-67/base` | 260° | 243° | 277° | 36 | 38.5 |
| `lens-index-mark` | index_mark | `pentax-67/base` | 285° | unknown | unknown | unknown | 42.5 |
| `lens-lock-notch` | lock_notch | `pentax-67/base` | 90° | unknown | unknown | unknown | 37 |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `aperture-actuation-lever` | both | `pentax-67/base` | body-driven aperture stop-down actuation |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 86 |
| `bayonet_lug_engagement` | 1.2 | 80 |
| `sensor_film_plane` | -84.95 | 90.2 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/pentax-67.mount.ts` (33965 bytes, content hash `69843cf6`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `p67-1` | secondary | “Flange focal distance,” Wikipedia, revision 1389053397 (2026-12-01). Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `p67-2` | secondary | Pentax 67 mount visual references. Accessed 2026-06-06. | [snapshot](unknown) | unknown | low |
| `p67-3` | service_manual | Pentax 67II Service Manual, Product No. 27340, sections 2.16 and 6.15 (sheets 17/70, 42/70 and 43/70; viewer pages 18, 43 and 44). Accessed 2026-11-21. | [snapshot](https://www.scribd.com/document/269439309/Pentax67II-Service-Manual) | 2026-11-21 | high |
| `p67-4` | official | Pentax 67II Operating Manual, pp. 18 and 19. Ricoh Imaging. Accessed 2026-11-21. | [snapshot](https://www.manualslib.com/manual/121756/Pentax-67ii.html?page=20) | 2026-11-21 | high |
| `p67-5` | official | Asahi Optical Co., Asahi Pentax 6x7 operating manual, pp. 2, 14 and 15 (scan in the M. Butkus camera manual library). Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/pentax_pdf/pentax_6x7.pdf) | 2026-11-21 | high |
| `p67-6` | secondary | “Lens mount,” Wikipedia, list of lens mounts, revision of 2026-11-13. Accessed 2026-11-21. | [snapshot](https://en.wikipedia.org/w/index.php?title=Lens_mount&oldid=1385498741) | 2026-11-21 | low |
| `p67-7` | secondary | “Pentax 6×7,” Wikipedia, revision of 2026-11-09. Accessed 2026-11-21. | [snapshot](https://en.wikipedia.org/w/index.php?title=Pentax_6%C3%977&oldid=1384743181) | 2026-11-21 | medium |

#### Open questions

- Inner-bayonet lug sectors are photo-scaled from unidentified imagery [p67-2]: centres 20°/140°/260°, 34° spans, lug radii and depth. The three-lug count is sourced, the geometry is not. No patent, service-manual drawing with angles, or measured sample was found. _(Measure a 6x7/67 body mount and an inner-bayonet lens rear, or find a dimensioned bayonet drawing. Searched on 2026-11-21: Google Patents for Asahi bayonet-mount filings from 1960 to 1985 (36 results); US3388647A and US3439600A (1965) turned out to be screw-mount patents, and none of the rest describes the 6x7 double bayonet. Pass 2 (2026-12-03): web searches for Asahi double / inner-outer bayonet patents of 1966 to 1973 found only the Canon US3906534A / JPS4961529U / JPS544981Y2 family and the Asahi adapter family US4017878A / JPS518737U; Japanese utility models of that period carry no text or figures on Google Patents, so a J-PlatPat search (旭光学, バヨネット, 内側, 外側, 1966 to 1972) is still open. The pentaconsix.com page on Pentax 67 lenses on the Pentacon Six (TRA, 2020-21) has a near face-on photograph of a PENTAX 67-PK adapter's female 67 face (inner claws, lock button, red dot), but the adapter is screwed into an M68 thread so its clocking is arbitrary, its claw edges do not resolve at 850 px, and its maker is not stated; it gives no 67 dimension besides the 84.95 mm register. Commons File:Pentax 6×7.jpg shows a red dot at 12 o'clock on a chrome ring wearing a Hasselblad cap, apparently a lens adapter rather than the body mount; not used.)_
- Outer-bayonet geometry is unknown. Sources give only the count (four), the symmetry (four body positions) and the lens range (400 mm to 1000 mm). Clock position, spans, radii and how the outer lens locks are not sourced, so the outer bayonet is described in the profile notes and is not drawn. _(The Pentax 67 interchangeable-lens manual (cited by the 67II manual for outer-bayonet mounting), a service manual for an outer-bayonet lens, or a measured body and 400 mm-class lens. With a source, add the outer bayonet as its own profile.)_
- Throat is a published secondary value (72 mm, uncited in its table); the effective clear aperture, both ring outer diameters (86 mm body, 84 mm lens) and the 60° lock rotation are still photo-scaled from unidentified imagery [p67-2]. _(Measured body and lens samples, or a maker dimension drawing.)_
- Index, lock pin, aperture lever and mount screws are placed from undimensioned figures. The red-dot index (285°) is scaled from a perspective manual figure, about ±15°. The lock pin (90°) is known only to sit on the right-hand side seen from the front. The aperture stop-down lever (55°, 34 mm radius) and the screw pitch circle and clock angles rest on unidentified imagery [p67-2]; the four-screw count is from the service manual. The aperture-value coupler ring (O-K102) and the lens tab that drives it are not drawn. _(The Asahi Pentax 6x7 service manual (Product No. 23400) exploded views read page by page, or a measured body and lens rear. Pass 2: no online copy of the 6x7 service manual was found; the 67II service manual on manualslib renders its exploded illustrations (from viewer p. 73) only as page images, whose text layer lists part numbers without positions.)_
- The low-confidence imagery source [p67-2] still carries drawn features: the inner lug sectors, ring diameters, lock rotation angle, aperture lever, and screw pitch circle. Patent searches for the Asahi dual bayonet and its aperture coupling (1965 to 1972) found nothing; US4017878A and DE1900677A1 are Asahi screw-to-bayonet adapter patents that do not describe this mount. _(Replace [p67-2] once the values above have a dimensioned or measured source. Not replaced in pass 2: the images found (the pentaconsix.com adapter photograph and the maker manuals' oblique photographs and drawings) cannot place the inner claws to better than the existing estimate.)_

### `pentax-k` — Pentax K

| Field | Value |
|---|---|
| Mount ID | `pentax-k` |
| Display label | Pentax K |
| Project note | Pentax K mount family. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `pentax-k/base` |
| Selected MVP profile | `pentax-k/ka` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `pentax-k/base` | base | all Pentax K bodies and lenses, 1975–present | three-lug bayonet (two straight edges); lock pin/notch; mounting index | — | — |
| `pentax-k/k` | variant | original K (M-series era) lenses, 1975+ | aperture stop-down coupler; diaphragm release lever | — | mechanical aperture interface; KA retains these levers (rendered under the KA figure) |
| `pentax-k/ka` | variant | KA (A-series) bodies and lenses, 1983+ | six A-position information contacts (m1, m2, r1, r2, r3, *) | — | aperture automation via the contacts; retains the original mechanical levers |
| `pentax-k/kaf` | variant | KAF autofocus bodies and lenses | AF screw-drive coupler; seventh digital information contact | — | — |
| `pentax-k/kaf2` | variant | KAF2 power-zoom bodies and lenses | two power contacts inside the mounting ring | — | — |
| `pentax-k/kaf3` | variant | KAF3 lenses (SDM/DC in-lens motor) | — | body AF screw-drive coupler | autofocus driven in the lens |
| `pentax-k/kaf4` | variant | KAF4 lenses (electromagnetic diaphragm) | electromagnetic diaphragm control | mechanical aperture (diaphragm) lever | aperture actuated electronically |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 45.46 (`secondary`) | mm |
| Nominal throat diameter | 44 (`secondary`) | mm |
| Effective clear aperture | 44 (`secondary`) | mm |
| Camera mount outer diameter | 56 (`photo_scaled`) | mm |
| Lens mount outer diameter | 52 (`photo_scaled`) | mm |
| Contact count | 6 (`patent`) | count |
| Lock rotation | 70 (`secondary`) | deg |
| Lock direction | clockwise (`patent`) | — |

#### Figures (selected profile `pentax-k/ka`)

**Camera-side front view** — viewBox `-35 -36 70 71` · 52 elements in 5 layers · hash `11bc3a75` ([standalone SVG](mounts/pentax-k-camera-front.svg))

**Lens-side rear view** — viewBox `-33 -34 66 67` · 42 elements in 4 layers · hash `d958b335` ([standalone SVG](mounts/pentax-k-lens-rear.svg))

**Axial / register schematic** — viewBox `-52 -38 60 72` · 12 elements in 2 layers · hash `f8955533` ([standalone SVG](mounts/pentax-k-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `pentax-k/base` | 0° | 0° | 360° | 0 | 22 |
| `body-mount-ring` | mount_ring | `pentax-k/base` | 0° | 0° | 360° | 22 | 28 |
| `body-slot-1` | bayonet_receiving_slot | `pentax-k/base` | 30° | 12° | 48° | 22 | 24.5 |
| `body-slot-2` | bayonet_receiving_slot | `pentax-k/base` | 150° | 132° | 168° | 22 | 24.5 |
| `body-slot-3` | bayonet_receiving_slot | `pentax-k/base` | 270° | 252° | 288° | 22 | 24.5 |
| `body-index-mark` | index_mark | `pentax-k/base` | 0° | unknown | unknown | unknown | 29 |
| `body-lock-pin` | lock_pin | `pentax-k/base` | 112.5° | 112.5° | 112.5° | 23 | 23 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `pentax-k/base` | 0° | 0° | 360° | 0 | 21 |
| `lens-mount-ring` | lens_mount_ring | `pentax-k/base` | 0° | 0° | 360° | 21 | 26 |
| `lens-lug-1` | bayonet_lug | `pentax-k/base` | 30° | 12° | 48° | 22 | 24.5 |
| `lens-lug-2` | bayonet_lug | `pentax-k/base` | 150° | 132° | 168° | 22 | 24.5 |
| `lens-lug-3` | bayonet_lug | `pentax-k/base` | 270° | 252° | 288° | 22 | 24.5 |
| `lens-index-mark` | index_mark | `pentax-k/base` | 0° | unknown | unknown | unknown | 27 |
| `lens-lock-notch` | lock_notch | `pentax-k/base` | 112.5° | 112.5° | 112.5° | 23 | 23 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `pentax-k/ka` | 215° | 20.5 | * (A-position, recessed) |
| body | 2 | `pentax-k/ka` | 223° | 20.5 | m1 |
| body | 3 | `pentax-k/ka` | 231° | 20.5 | m2 |
| body | 4 | `pentax-k/ka` | 239° | 20.5 | r1 |
| body | 5 | `pentax-k/ka` | 247° | 20.5 | r2 |
| body | 6 | `pentax-k/ka` | 255° | 20.5 | r3 |
| lens | 1 | `pentax-k/ka` | 215° | 20.5 | * (A-position, recessed) |
| lens | 2 | `pentax-k/ka` | 223° | 20.5 | m1 |
| lens | 3 | `pentax-k/ka` | 231° | 20.5 | m2 |
| lens | 4 | `pentax-k/ka` | 239° | 20.5 | r1 |
| lens | 5 | `pentax-k/ka` | 247° | 20.5 | r2 |
| lens | 6 | `pentax-k/ka` | 255° | 20.5 | r3 |
| body | 7 | `pentax-k/kaf` | 263° | 20.5 | digital info (KAF) |
| lens | 7 | `pentax-k/kaf` | 263° | 20.5 | digital info (KAF) |
| body | 8 | `pentax-k/kaf2` | 200° | 23.5 | power (KAF2) |
| body | 9 | `pentax-k/kaf2` | 270° | 23.5 | power (KAF2) |
| lens | 8 | `pentax-k/kaf2` | 200° | 23.5 | power/data mating contact (KAF2) |
| lens | 9 | `pentax-k/kaf2` | 270° | 23.5 | power/data mating contact (KAF2) |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `aperture-stop-down-coupler` | body | `pentax-k/ka` | sense aperture-ring setting |
| `diaphragm-release-lever` | body | `pentax-k/ka` | hold open spring-loaded diaphragm |
| `af-screw-coupler` | body | `pentax-k/kaf` | mechanical AF drive |
| `af-driven-shaft` | lens | `pentax-k/kaf` | mechanical AF drive receiver |
| `af-screw-coupler-kaf2` | body | `pentax-k/kaf2` | mechanical AF drive |
| `af-driven-shaft-kaf2` | lens | `pentax-k/kaf2` | mechanical AF drive receiver |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 56 |
| `bayonet_lug_engagement` | 1.2 | 49 |
| `sensor_film_plane` | -45.46 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/pentax-k.mount.ts` (49534 bytes, content hash `92a0fb24`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `pk-1` | secondary | “Pentax K-mount,” Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20260512111817/https://en.wikipedia.org/wiki/Pentax_K-mount) | 2026-05-12 | high |
| `pk-2` | secondary | “Lens Mounts: Pentax K,” JAPB (japb.net). Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20260113064419/https://japb.net/theory/lensmounts/pentax-k/) | 2026-01-13 | medium |
| `pk-p1` | patent | US4017878A, "Bayonet mount adapter for a camera." Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4017878A/en) | 2026-06-06 | high |
| `pk-p2` | patent | US4357089A, "Electrical contact arrangement for photographic camera with interchangeable lens." Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4357089A/en) | 2026-06-06 | high |
| `pk-p3` | patent | US4939532A, "Mount apparatus of interchangeable lens camera." Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4939532A/en) | 2026-06-06 | high |

#### Open questions

- US4017878A supports the three-claw bayonet/lock embodiment, US4357089A supports the KA opposed contact bank, and US4939532A supports the AF joint shaft plus data/power contacts; exact production throat, lug spans, contact pad dimensions/clocking, and later KAF/KAF2 terminal functions remain normalized to secondary imagery. _(Upgrade to an official Pentax/Ricoh K-mount drawing or measured sample.)_
- Contact count grows across KA (6) → KAF (7) → KAF2 (9); contactCount records the KA baseline. _(Expose per-variant contact counts when variant selection drives the figure.)_

### `samsung-nx` — Samsung NX

| Field | Value |
|---|---|
| Mount ID | `samsung-nx` |
| Display label | Samsung NX |
| Project note | Samsung NX APS-C mirrorless bayonet mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `samsung-nx/base` |
| Selected MVP profile | `samsung-nx/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `samsung-nx/base` | base | Samsung NX lenses and APS-C NX bodies, 2010–2015 | three-sector short-register bayonet with unequal sectors; eight-contact fully electronic interface (five interface pins, three power pins); body-side sprung lock shaft and red mounting index on the mount plate face; spring-loaded lens-detect pin inside the throat | mechanical aperture and autofocus couplings | single base interface; NX Mini uses the separate, incompatible NX-M mount; NX10 (2010), NX200 (2011) and NX300 (2013) service manuals show the same four-screw plate, eight contacts, index and lock positions; only the plate screw thread differs by body |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 25.5 (`secondary`) | mm |
| Nominal throat diameter | 42 (`secondary`) | mm |
| Effective clear aperture | 42 (`secondary`) | mm |
| Camera mount outer diameter | 60 (`photo_scaled`) | mm |
| Lens mount outer diameter | 57 (`photo_scaled`) | mm |
| Contact count | 8 (`service_manual`) | count |
| Lock rotation | 60 (`photo_scaled`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `samsung-nx/base`)

**Camera-side front view** — viewBox `-37 -38 74 75` · 55 elements in 5 layers · hash `65c4a904` ([standalone SVG](mounts/samsung-nx-camera-front.svg))

**Lens-side rear view** — viewBox `-36 -37 71 72` · 46 elements in 4 layers · hash `36d2f8f8` ([standalone SVG](mounts/samsung-nx-lens-rear.svg))

**Axial / register schematic** — viewBox `-32 -41 40 78` · 14 elements in 2 layers · hash `5ec6867b` ([standalone SVG](mounts/samsung-nx-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `samsung-nx/base` | 0° | 0° | 360° | 0 | 21 |
| `body-mount-ring` | mount_ring | `samsung-nx/base` | 0° | 0° | 360° | 21 | 30 |
| `body-slot-1` | bayonet_receiving_slot | `samsung-nx/base` | 359° | 332° | 26° | 21 | 23.5 |
| `body-slot-2` | bayonet_receiving_slot | `samsung-nx/base` | 129.5° | 96° | 163° | 21 | 23.5 |
| `body-slot-3` | bayonet_receiving_slot | `samsung-nx/base` | 244° | 217° | 271° | 21 | 23.5 |
| `body-index-mark` | index_mark | `samsung-nx/base` | 300° | unknown | unknown | unknown | 26.5 |
| `body-lock-pin` | lock_pin | `samsung-nx/base` | 90° | unknown | unknown | unknown | 26.5 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `samsung-nx/base` | 0° | 0° | 360° | 0 | 20 |
| `lens-mount-ring` | lens_mount_ring | `samsung-nx/base` | 0° | 0° | 360° | 20 | 28.5 |
| `lens-lug-1` | bayonet_lug | `samsung-nx/base` | 2.7° | 333.9° | 31.5° | 20.6 | 21.9 |
| `lens-lug-2` | bayonet_lug | `samsung-nx/base` | 120.2° | 88.7° | 151.7° | 20.6 | 21.9 |
| `lens-lug-3` | bayonet_lug | `samsung-nx/base` | 249.1° | 225.3° | 272.9° | 20.6 | 21.9 |
| `lens-index-mark` | index_mark | `samsung-nx/base` | 300° | unknown | unknown | unknown | 29 |
| `lens-lock-notch` | lock_notch | `samsung-nx/base` | 90° | 87.8° | 92.1° | 25 | 28.2 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `samsung-nx/base` | 328.5° | 18 | interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established) |
| body | 2 | `samsung-nx/base` | 337.5° | 18 | interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established) |
| body | 3 | `samsung-nx/base` | 346.5° | 18 | interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established) |
| body | 4 | `samsung-nx/base` | 355.5° | 18 | interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established) |
| body | 5 | `samsung-nx/base` | 4.5° | 18 | interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established) |
| body | 6 | `samsung-nx/base` | 13.5° | 18 | power group: one of GND, DP, MP (per-pin order not established) |
| body | 7 | `samsung-nx/base` | 22.5° | 18 | power group: one of GND, DP, MP (per-pin order not established) |
| body | 8 | `samsung-nx/base` | 31.5° | 18 | power group: one of GND, DP, MP (per-pin order not established) |
| lens | 1 | `samsung-nx/base` | 327.3° | 18 | interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established) |
| lens | 2 | `samsung-nx/base` | 336.2° | 18 | interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established) |
| lens | 3 | `samsung-nx/base` | 345.2° | 18 | interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established) |
| lens | 4 | `samsung-nx/base` | 354.4° | 18 | interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established) |
| lens | 5 | `samsung-nx/base` | 3.4° | 18 | interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established) |
| lens | 6 | `samsung-nx/base` | 13.9° | 18 | power group: one of GND, DP, MP (per-pin order not established) |
| lens | 7 | `samsung-nx/base` | 24.3° | 18 | power group: one of GND, DP, MP (per-pin order not established) |
| lens | 8 | `samsung-nx/base` | 32.7° | 18 | power group: one of GND, DP, MP (per-pin order not established) |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `lens-detect-pin` | body | `samsung-nx/base` | pressed by the mounted lens so the body's lens-detect switch reports a lens is attached |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 60 |
| `bayonet_lug_engagement` | 1.2 | 43.8 |
| `electrical_contact_plane` | 0.5 | 36 |
| `sensor_film_plane` | -25.5 | 28.35 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/samsung-nx.mount.ts` (63608 bytes, content hash `b42df121`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `snx-1` | secondary | “Samsung NX-mount,” Wikipedia, revision of 2026-06-10 (oldid 1358645978). Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Samsung_NX-mount&oldid=1358645978) | 2026-12-03 | medium |
| `snx-2` | official | Samsung NX10 User Manual, version 1.3, pp. 17 and 21. Accessed 2026-08-02. | [snapshot](https://nxfiles.nx.tc/files/NX10/Manual/NX10_English.pdf) | 2026-08-02 | medium |
| `snx-3` | service_manual | Samsung Electronics, NX200 Service Manual (NX200_ENG_SM_110921), 2011: p. 3-13 (PDF p. 26) front photo “Remove the 4 screws”, M.SCREW(M1.7X5/NI), and the mount-plate exploded photo; p. 7-4 (PDF p. 66) flange-back adjust value; p. 8-8 (PDF p. 81) Inner Mount Holder Assy exploded view and parts list. Accessed 2026-11-21. | [snapshot](https://nxfiles.nx.tc/files/NX200/Service-Manual/NX200_ENG_SM_110921.pdf) | 2026-11-21 | medium |
| `snx-4` | service_manual | Samsung Electronics, NX300 Service Manual, 2013: p. 3-13 (PDF p. 27) Figs. 3-23 and 3-24, “Remove the 4 screws” and the PLATE-MOUNT LENS / MOUNT-INNER / SHAFT-LENS DETECT sequence; PDF p. 71 flange-back adjust specification; PDF pp. 9–10 body dimensions. Accessed 2026-11-21. | [snapshot](https://nxfiles.nx.tc/files/NX300/Service-Manual/Samsung_NX300_Service_manual.pdf) | 2026-11-21 | medium |
| `snx-5` | service_manual | Samsung Electronics, NX10 Service Manual: pp. 3-6 and 3-7 (PDF pp. 23–24) Mount Holder Assembly exploded view and parts list (MOUNT LENS, SCREW 2.0*6.0 PAN x4, SHAFT LENS LOCK, SHAFT LENS DETECT, ASSY-BASE IF PIN); p. 7-5 (PDF p. 53) Lens PCB signal names. Accessed 2026-11-21. | [snapshot](https://nxfiles.nx.tc/files/NX10/Service-Manual/Samsung_NX10_Service_manual.pdf) | 2026-11-21 | high |
| `snx-6` | service_manual | Samsung Electronics, NX Lens XL1103 (85 mm F1.4 ED SSA) Service Manual, 2011: p. 3-2 (PDF p. 11) Figs. 3-1 and 3-2, lens-rear photographs. Accessed 2026-11-21. | [snapshot](https://nxfiles.nx.tc/files/Lens/Service-Manual/XL1103_LENS_ENG_121024_85mm.pdf) | 2026-11-21 | medium |
| `snx-7` | service_manual | Samsung Electronics, NX Lens XL1012 (30 mm F2) Service Manual, 2011: p. 1-1 (PDF p. 3) “Max. Diameter x Length 61.5x21.5mm”; p. 2-1 (PDF p. 4) “Align the red mark on the lens with the red mark on the camera body … Rotate the lens clockwise until it locks into place”; p. 4-2 (PDF p. 14) lens-rear photograph. Accessed 2026-11-21. | [snapshot](https://nxfiles.nx.tc/files/Lens/Service-Manual/XL1012_LENS_ENG_121015_30mm.pdf) | 2026-11-21 | low |
| `snx-8` | patent_figure | K.-H. Noh (Samsung Electronics Co., Ltd.), “Camera lens,” US D718,361 S, filed 2013-07-05 (priority KR 30-2013-0000774, 2013-01-05), issued 2014-11-25: FIG. 7 bottom view, drawing sheet 7 of 7. Read from the 300 dpi sheet image, 2026-12-03. | [snapshot](https://patentimages.storage.googleapis.com/5c/35/75/9ad968b0830ef9/USD718361.pdf) | 2026-12-03 | medium |
| `snx-9` | patent_figure | Samsung Electronics Co., Ltd., “Camera lens,” US D718,362 S, filed 2013-07-05 (priority KR 30-2013-0000775, 2013-01-05), issued 2014-11-25: FIG. 7 bottom view, drawing sheet 5 of 5. Read from the 300 dpi sheet image, 2026-12-03. | [snapshot](https://patentimages.storage.googleapis.com/1c/f1/58/19c3df3ac74b9d/USD718362.pdf) | 2026-12-03 | medium |
| `snx-10` | patent_figure | Samsung Electronics Co., Ltd., “Camera lens,” US D721,121 S, filed 2013-11-26 (priority KR 30-2013-0030761, 2013-06-14), issued 2015-01-13: FIG. 7 bottom view, drawing sheet 4 of 6 (mount drawn in broken lines). Read from the 300 dpi sheet image, 2026-12-03. | [snapshot](https://patentimages.storage.googleapis.com/ea/6b/30/52fd8e2e7c8b5a/USD721121.pdf) | 2026-12-03 | low |
| `snx-11` | secondary | DPReview, “Samsung NX10 Preview,” 2010: Key Features list and the Samsung cross-section diagram comparing the NX10 with a DSLR. Accessed 2026-12-03. | [snapshot](https://www.dpreview.com/wp-content/uploads/2013/01/2092566163-Images-xsectNX.jpeg) | 2026-12-03 | medium |

#### Open questions

- No dimensioned drawing or patent with stated NX mount geometry was located. Body claw angles, lock rotation, body index, lock pin, lens-detect pin, body screw positions, body pin pitch and both outer diameters are scaled from service-manual photographs (angles about +/-3-4 deg, diameters about +/-2 mm). Lens lugs, lens pads and the lens lock slot are read from three undimensioned Samsung lens design-patent bottom views (snx-8 to snx-10, about +/-1 deg), so they stay photo_scaled. Searched in the first pass: Samsung NX10, NX200, NX300 and NX1 body service manuals and the 30 mm, 18-55 mm and 85 mm lens service manuals (parts lists and photos only, no mount drawings); Samsung patents KR10-2012-0138199 and KR10-2012-0138201 (lens communication, no geometry), KR101567816B1 / US8414204B2 lens adapter and US2010/0166417A1 (no dimensions or angles). _(Upgrade from a Samsung mechanical drawing, a mount patent with stated angles, or a measured NX body and lens. Searched in this pass (2026-12-03): Google Patents pages for Samsung lens and camera design patents (US D718,361 S, US D718,362 S and US D721,121 S used; US D709,119 S, US D721,752 S, US D700,230 S and US D635,604 S show no NX mount), web searches in English and Korean (삼성전자 교환렌즈 마운트 베이오넷 특허) for Samsung NX mount, lens-detect and contact patents (none found), DPReview's NX10 preview, the Wikipedia article's references, and searches for third-party NX adapter or body-cap drawings with dimensions (none found). A Samsung NX body design patent with a lens-off front view would put the body claws on the same footing as the lens lugs; none was identified.)_
- The body claw radial band (21 to 23.5 mm), lug depth and thickness (1.8 mm), lens rear opening (20 mm radius), body pin width, height and protrusion, lock-pin protrusion and the drawn screw diameter are unscaled stand-ins carried over from the first draft. The lens lug band (20.6 to 21.9 mm), lens pad sizes and lock-slot extent now come from US D718,361 S pixel ratios, but their absolute scale rests on the photo-scaled 18 mm contact radius (about +/-0.7 mm on the lug radii). The drawing's lock-slot and pad radii agree in ratio with the photo-scaled 26.5 mm lock-pin and 18 mm contact radii (1.48 vs 1.47). _(Measure a body mount plate, MOUNT-INNER ring and lens mount, or find a drawing.)_
- The commonly published 42 mm mount diameter is secondary-sourced and it is unclear which diameter it denotes; Wikipedia's comparison table gives it without a citation under the heading “Ext. diameter”, which cannot be the mount plate (photo-scaled near 60 mm). Photo scaling puts the mount-plate opening near 45 mm and the claw-to-claw diameter near 40-42 mm. Scaled from US D718,361 S, the lens barrel between the lugs is about 41.2 mm across and the lug tips about 43.8 mm, so the body claw opening lies between them and 42 mm fits a throat (claw-to-claw) diameter. _(Confirm whether 42 mm denotes the clear throat or another mount-diameter convention. Searched in this pass: DPReview's NX10 preview (gives 25.5 mm only), the Wikipedia article's references (none attached to the figure), Samsung newsroom NX articles (site did not answer).)_
- Lens lug 1 differs between the design-patent lenses: US D718,361 S and US D718,362 S (and the 85 mm and 30 mm photos) put it at about 334-31.5 deg, while US D721,121 S, a different lens, puts it at about 327-26.5 deg. Lugs 2 and 3, the pads and the lock slot agree within 2 deg across all three. Either lens lug 1 varies between NX lenses or one drawing is inexact; the stored lugs follow US D718,361 S. _(Compare the rears of several NX lenses, or find a Samsung mount drawing.)_
- The 25.5 mm register is secondary-sourced (Wikipedia, and DPReview's NX10 preview, which reproduces a Samsung diagram labelled 25.5 mm). The NX200 and NX300 service manuals give a mount-to-CMOS flange-back adjust value of 25.55 mm (-35/+15, printed “mm” but evidently micrometres), measured on a Kyoritsu RSM-5000; that band does not include 25.50 mm, so it may be a mechanical distance that allows for the sensor cover glass. _(Find a Samsung statement of the design register, or establish what the service adjust value measures.)_
- Contact functions are known only as groups: five interface pins (contacts 1-5) and three power pins (contacts 6-8, release-button side), with signal names from the NX10 Lens PCB. Which pin carries which signal is not established. The design-patent drawings show the lens pads unevenly pitched (9 deg over pads 1-5, then about 10.5, 10.4 and 8.4 deg) with pad 6 about 2.8 mm and pad 7 about 2.2 mm wide against 1.9 mm for the rest; the body pins keep the even 9 deg pitch read from the body photos, which leaves each pin within 2 deg of its pad, inside the photo error. No body drawing was found to settle the body pin spacing. _(Trace an NX body contact block or lens flex to assign each signal to its pin; read the body pin spacing from a straight-on body photograph or drawing. Searched in this pass: web searches for an NX lens pinout or protocol write-up (none found).)_
- Mount-plate screw thread differs by body: SCREW 2.0*6.0 PAN on the NX10, M1.7x5 on the NX200. The screw count (4) is from the parts lists; the pitch circle and 45 deg positions are photo-scaled, and the drawn diameter is a stand-in. _(Minor feature; settle with a measured body or drawing.)_

### `sigma-sa` — Sigma SA

| Field | Value |
|---|---|
| Mount ID | `sigma-sa` |
| Display label | Sigma SA |
| Project note | Sigma SA autofocus SLR/DSLR bayonet mount. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `sigma-sa/base` |
| Selected MVP profile | `sigma-sa/sa-ib` |
| Variant strategy | `variant_profiles_defined` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `sigma-sa/base` | base | all Sigma SA bodies and lenses, 1992-2018 | three-lug inner bayonet (SA-IB); axial lock pin and lock groove; 12 o'clock mounting index; seven electrical contacts in a 5 + 2 grouping | mechanical aperture and metering couplings (the mount is all-electronic) | — |
| `sigma-sa/sa-ib-ob` | variant | dual-bayonet bodies, 1992-2006: SA-300 through SD10 (the SD9 and SD10 manuals name both SA-IB and SA-OB) | outer bayonet (SA-OB) on the body mount ring periphery, never used by a Sigma lens; two extra body contact pins with no lens counterpart | — | outer bayonet geometry is not dimensioned by any source found |
| `sigma-sa/sa-ib` | variant | inner-bayonet-only bodies, 2007-2018 (SD14 through sd Quattro H), and late SA lenses | extra pads on late lenses, extending the five-pad group; no body pin meets them | outer bayonet (SA-OB); the two extra body contact pins | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 44 (`secondary`) | mm |
| Nominal throat diameter | 44.4 (`secondary`) | mm |
| Effective clear aperture | 44.4 (`secondary`) | mm |
| Camera mount outer diameter | 61 (`photo_scaled`) | mm |
| Lens mount outer diameter | 62 (`photo_scaled`) | mm |
| Contact count | 7 (`secondary`) | count |
| Lock rotation | 60 (`photo_scaled`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `sigma-sa/sa-ib`)

**Camera-side front view** — viewBox `-37 -39 74 76` · 50 elements in 4 layers · hash `b74ddcf5` ([standalone SVG](mounts/sigma-sa-camera-front.svg))

**Lens-side rear view** — viewBox `-38 -40 76 78` · 50 elements in 4 layers · hash `7a1b033f` ([standalone SVG](mounts/sigma-sa-lens-rear.svg))

**Axial / register schematic** — viewBox `-51 -41 58 78` · 16 elements in 2 layers · hash `9fcb77e0` ([standalone SVG](mounts/sigma-sa-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `sigma-sa/base` | 0° | 0° | 360° | 0 | 22.2 |
| `body-mount-ring` | mount_ring | `sigma-sa/base` | 0° | 0° | 360° | 22.2 | 30.5 |
| `body-slot-1` | bayonet_receiving_slot | `sigma-sa/base` | 26.5° | 3° | 50° | 22.2 | 23.6 |
| `body-slot-2` | bayonet_receiving_slot | `sigma-sa/base` | 157.5° | 132° | 183° | 22.2 | 23.6 |
| `body-slot-3` | bayonet_receiving_slot | `sigma-sa/base` | 263.5° | 241° | 286° | 22.2 | 23.6 |
| `body-index-mark` | index_mark | `sigma-sa/base` | 0° | unknown | unknown | unknown | 30.5 |
| `body-lock-pin` | lock_pin | `sigma-sa/base` | 252° | unknown | unknown | unknown | 26.5 |
| `body-outer-bayonet` | outer_bayonet_lug | `sigma-sa/sa-ib-ob` | unknown | unknown | unknown | unknown | unknown |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `sigma-sa/base` | 0° | 0° | 360° | 0 | 20.7 |
| `lens-mount-ring` | lens_mount_ring | `sigma-sa/base` | 0° | 0° | 360° | 20.7 | 31 |
| `lens-lug-1` | bayonet_lug | `sigma-sa/base` | 26.5° | 3° | 50° | 22.2 | 23.6 |
| `lens-lug-2` | bayonet_lug | `sigma-sa/base` | 157.5° | 132° | 183° | 22.2 | 23.6 |
| `lens-lug-3` | bayonet_lug | `sigma-sa/base` | 263.5° | 241° | 286° | 22.2 | 23.6 |
| `lens-index-mark` | index_mark | `sigma-sa/base` | 0° | unknown | unknown | unknown | 26.6 |
| `lens-lock-notch` | lock_notch | `sigma-sa/base` | 252° | unknown | unknown | unknown | 26.5 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `sigma-sa/base` | 159.6° | 20.2 |  |
| body | 2 | `sigma-sa/base` | 165.4° | 20.2 |  |
| body | 3 | `sigma-sa/base` | 171.1° | 20.2 |  |
| body | 4 | `sigma-sa/base` | 176.9° | 20.2 |  |
| body | 5 | `sigma-sa/base` | 182.6° | 20.2 |  |
| body | 6 | `sigma-sa/base` | 194.4° | 20.2 |  |
| body | 7 | `sigma-sa/base` | 202.9° | 20.2 |  |
| body | 8 | `sigma-sa/sa-ib-ob` | 211.2° | 20.5 |  |
| body | 9 | `sigma-sa/sa-ib-ob` | 215.6° | 18.1 |  |
| lens | 1 | `sigma-sa/base` | 159.6° | 20.2 |  |
| lens | 2 | `sigma-sa/base` | 165.4° | 20.2 |  |
| lens | 3 | `sigma-sa/base` | 171.1° | 20.2 |  |
| lens | 4 | `sigma-sa/base` | 176.9° | 20.2 |  |
| lens | 5 | `sigma-sa/base` | 182.6° | 20.2 |  |
| lens | 6 | `sigma-sa/base` | 194.4° | 20.2 |  |
| lens | 7 | `sigma-sa/base` | 202.9° | 20.2 |  |
| lens | 8 | `sigma-sa/sa-ib` | 153.5° | 20.1 |  |
| lens | 9 | `sigma-sa/sa-ib` | 147.6° | 20.1 |  |
| lens | 10 | `sigma-sa/sa-ib` | 141.7° | 20.1 |  |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 61 |
| `lens_locating_spigot` | -0.89 | 50.4 |
| `bayonet_lug_engagement` | -3.05 | 47.2 |
| `electrical_contact_plane` | unknown | 40.4 |
| `sensor_film_plane` | -44 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/sigma-sa.mount.ts` (59041 bytes, content hash `ad2eff38`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `ssa-1` | secondary | “Flange focal distance,” Wikipedia, revision of 2026-12-01 (oldid 1389053397). Accessed 2026-12-03. | [snapshot](https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397) | 2026-12-03 | medium |
| `ssa-2` | secondary | P. Buttler, “Lens Mounts: Sigma SA mount,” JAPB (japb.net), updated May 2025, with the annotated rear photograph of a Sigma 18-50mm 1:3.5-5.6 DC. Accessed 2026-11-21. | [snapshot](https://japb.net/wp-content/uploads/2025/05/ID-Sigma-SA.jpg) | 2026-11-21 | medium |
| `ssa-3` | secondary | P. Buttler, photograph of a Sigma SA-300 body mount, in “Lens Mounts: Sigma SA mount,” JAPB (japb.net), updated May 2025. Accessed 2026-11-21. | [snapshot](https://japb.net/wp-content/uploads/2025/05/Sigma-sa-300-dual-mount.jpg) | 2026-11-21 | low |
| `ssa-4` | secondary | P. Buttler, rear photograph of a Sigma 30 mm f/1.4 EX HSM, in “Lens Mounts: Sigma SA mount,” JAPB (japb.net), updated May 2025. Accessed 2026-11-21. | [snapshot](https://japb.net/wp-content/uploads/2025/05/SA-30f1.4-1-s-l1600.jpg) | 2026-11-21 | medium |
| `ssa-5` | secondary | S. H. Westin, “Comparison: Sigma SA mount vs. Pentax K,” dimensioned section drawing dated 28 May 2004, Cornell University Program of Computer Graphics. Accessed 2026-11-21. | [snapshot](https://www.graphics.cornell.edu/~westin/misc/pentax-sigma-compare.png) | 2026-11-21 | medium |
| `ssa-6` | official | Sigma Corporation, SD9 User's Manual (English), pp. 11 and 23-24. Accessed 2026-11-21. | [snapshot](https://www.sigma-global.com/en/support/download/SD9Users_Manual_Engl.pdf) | 2026-11-21 | high |
| `ssa-7` | official | Sigma Corporation, SD14 User's Manual (English), pp. 11 and 24-25. Accessed 2026-11-21. | [snapshot](https://www.sigma-global.com/en/support/download/SD14Users_Manual_en.pdf) | 2026-11-21 | high |
| `ssa-8` | field_photo | Morio, “Sigma sd Quattro front-left 2016 China P&E,” Wikimedia Commons, CC BY-SA 4.0, taken 2016-04-23. Accessed 2026-11-21. | [snapshot](https://upload.wikimedia.org/wikipedia/commons/c/cb/Sigma_sd_Quattro_front-left_2016_China_P%26E.jpg) | 2026-11-21 | medium |
| `ssa-p1` | patent | M. Katayama (Sigma Corp.), “Mount lock device for camera,” JP H04-242732 A, filed 1990-12-28, published 1992-08-31 (granted as JP 3062957 B2). Accessed 2026-11-21. | [snapshot](https://www.j-platpat.inpit.go.jp/c1801/PU/JP-H04-242732/11/en) | 2026-11-21 | low |

#### Open questions

- Lug and slot angles are photo-scaled from the bayonet outline JAPB drew on one lens rear photograph (about ±3°; the leading edge of lug 1 is hidden under an annotation marker). Body claw edges were not scaled. No Sigma drawing, service manual or patent with lug angles was found. _(Replace with a Sigma service drawing or a calibrated measurement of a body and lens. Searched: Google Patents (Sigma Corp, bayonet/mount, 1988-1996), J-PlatPat, Espacenet, Sigma support manuals, JAPB, Westin's mount pages, Wikimedia Commons. Searched in this pass (2026-12-03): Google Patents family, citation and similar-document lists of JP H04-242732 A / JP 3062957 B2 (no other Sigma mount filing listed), web searches in Japanese and English for a Sigma dual-bayonet patent (シグマ 内側バヨネット 外側バヨネット 爪; none found), Sigma SA-7/SA-9/SA-300/SD9/SD10/SD14 service or repair manuals (only an SD9 parts list on elektrotanya.com, whose download could not be fetched). JAPB's unmarked 30 mm F1.4 rear photograph shows the lug 1 edge that the 18-50 mm photo hides at about 48° camera-front (±3°), consistent with the stored 50°.)_
- Lock pin position (252°, radius 26.5 mm), the 60° lock rotation and the index position are photo-scaled. JP H04-242732 A describes the lock but gives no angles. Its Figs. 2 and 3, viewed on J-PlatPat on 2026-12-03, are an undimensioned schematic with the lock pin at about 90° and the claws at about 335-25, 80-140 and 220-280° camera-front; that layout does not match the production clocking, so the figures neither confirm nor move the lock pin. _(Confirm against a dimensioned drawing or measured sample.)_
- Contact pitch (about 5.8° in the five-group, 8.5° in the pair), radius (about 20.2 mm) and pad size are photo-scaled; the pinout is unknown. JAPB's text gives late lenses a 7 + 2 grouping, but its straight-on 30 mm f/1.4 EX HSM photograph [ssa-4], re-counted on an enlarged crop on 2026-12-03, clearly shows eight pads in the long group plus the pair (8 + 2 = 10), so the variant draws three extra pads. Whether every late lens carries ten pads, or some carry nine as JAPB's text says, is not settled by a second lens. The two extra SA-300 body pins are placed from one oblique photograph. _(Measure a body and an early and a late lens; document the signal on each contact. Searched in this pass for a second straight-on late SA lens rear photograph: Wikimedia Commons media search (no SA lens rear), Sigma's MC-11 and MC-21 converter pages (images not labelled), B&H (blocked).)_
- The outer bayonet (SA-OB) of the SA-300 to SD10 bodies has no dimensioned source. JAPB's SA-300 photograph shows relief around the ring periphery near 45-130°, 205-245° and 295-325°, but the view is too oblique to store as geometry. _(Measure a dual-bayonet body or find a Sigma drawing of the SA-OB flange. Searched in this pass: Sigma patents on the dual bayonet (none found on Google Patents or by web search), the Sigma SD9 parts list on elektrotanya.com (54 pages, download not fetchable), JTAT's SA-OB Nikon F adapter page cited by Wikipedia (live site has an expired certificate; only an archive.org copy exists, so it is not cited).)_
- The throat is entered as Westin's measured lens bayonet barrel diameter (44.4 mm, ±0.3 mm); 44 mm is the commonly listed figure but no source found here states it, and the body bore was not measured. _(Measure the opening between the body claws.)_
- Mount ring diameters and the screw pattern are photo-scaled: the body ring and its four screws from JAPB's oblique SA-300 photograph, the lens flange plate from two lens photographs. The sd Quattro photograph shows five screws, so the screw pattern is body-specific. _(Measure the ring of an SA-300-era body and of an SD14-or-later body.)_
- Westin's section records a fixed lug inside the lens rear, between radii 17.3 mm and 20.7 mm and reaching 7 mm behind the flange. It is not drawn because its angular position and purpose are not documented. _(Identify the part on a lens sample and record its angle.)_

### `sony-a` — Sony A

| Field | Value |
|---|---|
| Mount ID | `sony-a` |
| Display label | Sony A |
| Project note | Minolta/Sony A SLR/SLT mount. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `sony-a/base` |
| Selected MVP profile | `sony-a/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `sony-a/base` | base | all Minolta AF / Sony A lenses and bodies (full-frame and APS-C DT), 1985-present | bayonet lugs; lock pin/notch; mounting index; AF screw-drive coupler; mechanical aperture-control arm; electrical contact block | — | original Minolta 5-pin interface grew to eight contacts |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 44.5 (`secondary`) | mm |
| Nominal throat diameter | 49.7 (`secondary`) | mm |
| Effective clear aperture | 49.7 (`secondary`) | mm |
| Camera mount outer diameter | 57 (`photo_scaled`) | mm |
| Lens mount outer diameter | 55 (`photo_scaled`) | mm |
| Contact count | 8 (`patent`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | clockwise (`patent`) | — |

#### Figures (selected profile `sony-a/base`)

**Camera-side front view** — viewBox `-35 -37 70 72` · 57 elements in 5 layers · hash `11bb9ae0` ([standalone SVG](mounts/sony-a-camera-front.svg))

**Lens-side rear view** — viewBox `-35 -35 70 70` · 49 elements in 5 layers · hash `2a934ff4` ([standalone SVG](mounts/sony-a-lens-rear.svg))

**Axial / register schematic** — viewBox `-51 -39 59 74` · 14 elements in 2 layers · hash `157549a6` ([standalone SVG](mounts/sony-a-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `sony-a/base` | 0° | 0° | 360° | 0 | 24.85 |
| `body-mount-ring` | mount_ring | `sony-a/base` | 0° | 0° | 360° | 24.85 | 28.5 |
| `body-slot-1` | bayonet_receiving_slot | `sony-a/base` | 30° | 10° | 50° | 24.85 | 27.5 |
| `body-slot-2` | bayonet_receiving_slot | `sony-a/base` | 150° | 130° | 170° | 24.85 | 27.5 |
| `body-slot-3` | bayonet_receiving_slot | `sony-a/base` | 290° | 270° | 310° | 24.85 | 27.5 |
| `body-index-mark` | index_mark | `sony-a/base` | 0° | 0° | 0° | 28 | 29 |
| `body-lock-pin` | lock_pin | `sony-a/base` | 270° | 270° | 270° | 25.5 | 25.5 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `sony-a/base` | 0° | 0° | 360° | 0 | 23.85 |
| `lens-mount-ring` | lens_mount_ring | `sony-a/base` | 0° | 0° | 360° | 23.85 | 27.5 |
| `lens-lug-1` | bayonet_lug | `sony-a/base` | 30° | 10° | 50° | 24.85 | 27.5 |
| `lens-lug-2` | bayonet_lug | `sony-a/base` | 150° | 130° | 170° | 24.85 | 27.5 |
| `lens-lug-3` | bayonet_lug | `sony-a/base` | 290° | 270° | 310° | 24.85 | 27.5 |
| `lens-index-mark` | index_mark | `sony-a/base` | 0° | 0° | 0° | 27.5 | 28.5 |
| `lens-lock-notch` | lock_notch | `sony-a/base` | 270° | 270° | 270° | 25.5 | 25.5 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `sony-a/base` | 152° | 22.5 | circuit power |
| body | 2 | `sony-a/base` | 160° | 22.5 | motor power |
| body | 3 | `sony-a/base` | 168° | 22.5 | motor ground |
| body | 4 | `sony-a/base` | 176° | 22.5 | lens/circuit ground |
| body | 5 | `sony-a/base` | 184° | 22.5 | serial data output |
| body | 6 | `sony-a/base` | 192° | 22.5 | communication request |
| body | 7 | `sony-a/base` | 200° | 22.5 | serial clock |
| body | 8 | `sony-a/base` | 208° | 22.5 | serial data input |
| lens | 1 | `sony-a/base` | 152° | 22.5 | circuit power |
| lens | 2 | `sony-a/base` | 160° | 22.5 | motor power |
| lens | 3 | `sony-a/base` | 168° | 22.5 | motor ground |
| lens | 4 | `sony-a/base` | 176° | 22.5 | lens/circuit ground |
| lens | 5 | `sony-a/base` | 184° | 22.5 | serial data output |
| lens | 6 | `sony-a/base` | 192° | 22.5 | communication request |
| lens | 7 | `sony-a/base` | 200° | 22.5 | serial clock |
| lens | 8 | `sony-a/base` | 208° | 22.5 | serial data input |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `af-screw-coupler` | body | `sony-a/base` | mechanical (screw-drive) AF |
| `aperture-control-arm` | body | `sony-a/base` | mechanical aperture actuation |
| `lens-aperture-pin` | lens | `sony-a/base` | lens diaphragm pin actuated by the body aperture control member |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 57 |
| `bayonet_lug_engagement` | 1.2 | 52 |
| `electrical_contact_plane` | 0.5 | 46 |
| `sensor_film_plane` | -44.5 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/sony-a.mount.ts` (44001 bytes, content hash `28a65a55`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `sa-1` | secondary | "Minolta A-mount system," Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20221225232256/https://en.wikipedia.org/wiki/Minolta_A-mount_system) | 2022-12-25 | medium |
| `sa-p1` | patent | US4659203A, "Bayonet mount arrangement." Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US4659203A/en) | 2026-06-06 | high |
| `sa-p2` | patent | JPH01302238A, "Interchangeable lens exchanging electrical signal with camera main body." Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/JPH01302238A/en) | 2026-06-06 | high |
| `sa-p3` | patent | JPH09211645A, "Bayonet mount device of lens interchangeable camera." Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/JPH09211645A/en) | 2026-06-06 | high |

#### Open questions

- The current base renders the later eight-terminal A interface from JPH09211645A; the original five-terminal Minolta interface in JPH01302238A is not split into a separate variant. _(Add generation profiles if the application needs original 5-pin Minolta AF bodies/lenses separately.)_
- Fine production clock positions, AF screw-drive coupler position, mount-ring diameter, and screw pattern remain photo-scaled; the bayonet count, electrical contact count/functions, lock/index presence, clockwise engagement, and aperture-control member are patent-backed. _(Upgrade remaining photo-scaled values to measured/official when an authoritative production drawing is available.)_

### `sony-fe` — Sony E

| Field | Value |
|---|---|
| Mount ID | `sony-fe` |
| Display label | Sony E |
| Project note | Sony E mount; the sony-fe id covers both full-frame FE and APS-C E lenses. |
| Research status | `researched` |
| MVP status | `mvp_complete` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `sony-fe/base` |
| Selected MVP profile | `sony-fe/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `sony-fe/base` | base | all Sony E / FE lenses and bodies (APS-C and full-frame), 2010-present | bayonet lugs; lock pin/notch; mounting index; ten-contact electrical block along the bottom | all mechanical couplings (fully electronic) | — |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 18 (`official`) | mm |
| Nominal throat diameter | 46.1 (`secondary`) | mm |
| Effective clear aperture | 47 (`patent`) | mm |
| Camera mount outer diameter | 54 (`photo_scaled`) | mm |
| Lens mount outer diameter | 52 (`photo_scaled`) | mm |
| Contact count | 10 (`patent`) | count |
| Lock rotation | unknown (`unknown`) | deg |
| Lock direction | unknown (`unknown`) | — |

#### Figures (selected profile `sony-fe/base`)

**Camera-side front view** — viewBox `-34 -35 68 69` · 58 elements in 4 layers · hash `67767d85` ([standalone SVG](mounts/sony-fe-camera-front.svg))

**Lens-side rear view** — viewBox `-32 -33 64 65` · 50 elements in 4 layers · hash `41d28c2f` ([standalone SVG](mounts/sony-fe-lens-rear.svg))

**Axial / register schematic** — viewBox `-24 -37 31 70` · 14 elements in 2 layers · hash `4b09e9a0` ([standalone SVG](mounts/sony-fe-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `sony-fe/base` | 0° | 0° | 360° | 0 | 23.5 |
| `body-mount-ring` | mount_ring | `sony-fe/base` | 0° | 0° | 360° | 23.5 | 27 |
| `body-slot-1` | bayonet_receiving_slot | `sony-fe/base` | 60° | 38° | 82° | 23 | 25.5 |
| `body-slot-2` | bayonet_receiving_slot | `sony-fe/base` | 180° | 158° | 205° | 23 | 25.5 |
| `body-slot-3` | bayonet_receiving_slot | `sony-fe/base` | 290° | 268° | 312° | 23 | 25.5 |
| `body-contact-pin-holder` | contact_pin_holder | `sony-fe/base` | 180° | 145° | 215° | 18.5 | 22.5 |
| `body-index-mark` | index_mark | `sony-fe/base` | 0° | unknown | unknown | unknown | 27.5 |
| `body-lock-pin` | lock_pin | `sony-fe/base` | 270° | unknown | unknown | unknown | 24 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `sony-fe/base` | 0° | 0° | 360° | 0 | 20 |
| `lens-mount-ring` | lens_mount_ring | `sony-fe/base` | 0° | 0° | 360° | 20 | 26 |
| `lens-lug-1` | bayonet_lug | `sony-fe/base` | 60° | 38° | 82° | 23 | 25.5 |
| `lens-lug-2` | bayonet_lug | `sony-fe/base` | 180° | 158° | 205° | 23 | 25.5 |
| `lens-lug-3` | bayonet_lug | `sony-fe/base` | 290° | 268° | 312° | 23 | 25.5 |
| `lens-index-mark` | index_mark | `sony-fe/base` | 0° | unknown | unknown | unknown | 26.5 |
| `lens-lock-notch` | lock_notch | `sony-fe/base` | 270° | unknown | unknown | unknown | 24 |

#### Electrical contacts

| Side | No. | Profile | Center angle | Radius | Function |
|---|---|---|---|---|---|
| body | 1 | `sony-fe/base` | 152° | 20.5 | contact pin 1 |
| body | 2 | `sony-fe/base` | 158° | 20.5 | contact pin 2 |
| body | 3 | `sony-fe/base` | 164° | 20.5 | contact pin 3 |
| body | 4 | `sony-fe/base` | 170° | 20.5 | contact pin 4 |
| body | 5 | `sony-fe/base` | 176° | 20.5 | contact pin 5 |
| body | 6 | `sony-fe/base` | 182° | 20.5 | contact pin 6 |
| body | 7 | `sony-fe/base` | 188° | 20.5 | contact pin 7 |
| body | 8 | `sony-fe/base` | 194° | 20.5 | contact pin 8 |
| body | 9 | `sony-fe/base` | 200° | 20.5 | contact pin 9 |
| body | 10 | `sony-fe/base` | 206° | 20.5 | contact pin 10 |
| lens | 1 | `sony-fe/base` | 152° | 20.5 | contact pin 1 |
| lens | 2 | `sony-fe/base` | 158° | 20.5 | contact pin 2 |
| lens | 3 | `sony-fe/base` | 164° | 20.5 | contact pin 3 |
| lens | 4 | `sony-fe/base` | 170° | 20.5 | contact pin 4 |
| lens | 5 | `sony-fe/base` | 176° | 20.5 | contact pin 5 |
| lens | 6 | `sony-fe/base` | 182° | 20.5 | contact pin 6 |
| lens | 7 | `sony-fe/base` | 188° | 20.5 | contact pin 7 |
| lens | 8 | `sony-fe/base` | 194° | 20.5 | contact pin 8 |
| lens | 9 | `sony-fe/base` | 200° | 20.5 | contact pin 9 |
| lens | 10 | `sony-fe/base` | 206° | 20.5 | contact pin 10 |

#### Mechanical couplings

None — fully electronic.

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 54 |
| `bayonet_lug_engagement` | 1 | 49 |
| `electrical_contact_plane` | 0.5 | 44 |
| `sensor_film_plane` | -18 | 43.267 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/sony-fe.mount.ts` (44943 bytes, content hash `3fe5d167`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `se-official-1` | official | Sony, PXW-FX9V/PXW-FX9T operating instructions, specifications table. Accessed 2026-06-06. | [snapshot](http://web.archive.org/web/20241126221518/https://pro.sony/s3/2019/12/06134306/4735109151.pdf) | 2024-11-26 | high |
| `se-1` | secondary | "Sony E-mount," Wikipedia. Accessed 2026-06-04. | [snapshot](http://web.archive.org/web/20230522152822/https://en.wikipedia.org/wiki/Sony_E-mount) | 2023-05-22 | medium |
| `se-p1` | patent | US9392150B2, "Camera and optical apparatus." Accessed 2026-06-06. | [snapshot](https://patents.google.com/patent/US9392150B2/en) | 2026-06-06 | high |

#### Open questions

- US9392150B2 backs the E/FE body latch/contact-holder/full-frame geometry, but it does not document the production lock pin/notch, mounting-index clock, outer diameters, screw pattern, or exact production lug/contact clocking. _(Upgrade remaining photo-scaled/unknown fields when an authoritative production drawing or measured sample is available.)_

### `zeiss-contarex` — Zeiss Contarex

| Field | Value |
|---|---|
| Mount ID | `zeiss-contarex` |
| Display label | Zeiss Contarex |
| Project note | Zeiss Ikon Contarex SLR bayonet (1959 to 1972): lugs on the body, aperture set from the body. |
| Research status | `partial` |
| MVP status | `renderable` |
| Mount mechanism | `bayonet` (lock `sprung_detent`) |
| Base profile | `zeiss-contarex/base` |
| Selected MVP profile | `zeiss-contarex/base` |
| Variant strategy | `base_only` |

#### Base and variant profile matrix

| Profile ID | Type | Applies to | Adds | Removes | Changes |
|---|---|---|---|---|---|
| `zeiss-contarex/base` | base | Zeiss Ikon Contarex I (Bullseye), Special, Professional, Super and Super Electronic bodies and Carl Zeiss Contarex-mount lenses | three outward lugs on the body with a female bayonet on the lens; lock pin and release button on the body; body-driven aperture ring coupling; lens-speed indexing nose | aperture ring on the lens | every drawn angle and radius is photo-scaled; no dimensioned source was found |

#### Dimensional summary

| Field | Value | Unit |
|---|---|---|
| Flange focal distance | 46 (`secondary`) | mm |
| Nominal throat diameter | 46 (`photo_scaled`) | mm |
| Effective clear aperture | unknown (`unknown`) | mm |
| Camera mount outer diameter | 58 (`photo_scaled`) | mm |
| Lens mount outer diameter | 56 (`photo_scaled`) | mm |
| Contact count | not_applicable (`not_applicable`) | count |
| Lock rotation | 90 (`photo_scaled`) | deg |
| Lock direction | clockwise (`official`) | — |

#### Figures (selected profile `zeiss-contarex/base`)

**Camera-side front view** — viewBox `-36 -37 75 73` · 41 elements in 4 layers · hash `aa460970` ([standalone SVG](mounts/zeiss-contarex-camera-front.svg))

**Lens-side rear view** — viewBox `-35 -36 70 71` · 34 elements in 4 layers · hash `958b3184` ([standalone SVG](mounts/zeiss-contarex-lens-rear.svg))

**Axial / register schematic** — viewBox `-53 -40 61 76` · 12 elements in 2 layers · hash `d3fc61d3` ([standalone SVG](mounts/zeiss-contarex-axial.svg))

#### Camera-side front-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `body-throat` | body_throat | `zeiss-contarex/base` | 0° | 0° | 360° | 0 | 23 |
| `body-mount-ring` | mount_ring | `zeiss-contarex/base` | 0° | 0° | 360° | 23 | 29 |
| `body-lug-1` | bayonet_lug | `zeiss-contarex/base` | 51° | 34° | 68° | 23 | 25 |
| `body-lug-2` | bayonet_lug | `zeiss-contarex/base` | 172° | 155° | 189° | 23 | 25 |
| `body-lug-3` | bayonet_lug | `zeiss-contarex/base` | 303° | 286° | 320° | 23 | 25 |
| `body-index-mark` | index_mark | `zeiss-contarex/base` | 45° | unknown | unknown | unknown | 29.5 |
| `body-lock-pin` | lock_pin | `zeiss-contarex/base` | 82.5° | unknown | unknown | unknown | 26.5 |
| `body-release-button` | lens_release_button | `zeiss-contarex/base` | 73° | unknown | unknown | unknown | 33 |

#### Lens-side rear-view geometry

| Feature ID | Type | Profile | Center | Start | End | Inner r | Outer r |
|---|---|---|---|---|---|---|---|
| `lens-throat` | lens_throat | `zeiss-contarex/base` | 0° | 0° | 360° | 0 | 17.8 |
| `lens-mount-ring` | lens_mount_ring | `zeiss-contarex/base` | 0° | 0° | 360° | 23.5 | 28 |
| `lens-tab-1` | bayonet_tab | `zeiss-contarex/base` | 336° | 296° | 16° | 23.5 | 25 |
| `lens-tab-2` | bayonet_tab | `zeiss-contarex/base` | 87.5° | 52° | 123° | 23.5 | 25 |
| `lens-tab-3` | bayonet_tab | `zeiss-contarex/base` | 204° | 162° | 246° | 23.5 | 25 |
| `lens-stop-key` | rotation_stop_key | `zeiss-contarex/base` | 283.5° | 281° | 286° | 23 | 25 |
| `lens-index-mark` | index_mark | `zeiss-contarex/base` | 45° | unknown | unknown | unknown | 28.5 |
| `lens-lock-notch` | lock_notch | `zeiss-contarex/base` | 82.5° | unknown | unknown | unknown | 26.5 |

#### Mechanical couplings

| Feature | Side | Profile | Function |
|---|---|---|---|
| `aperture-drive-ring` | both | `zeiss-contarex/base` | the body's aperture wheel, preselection store and spring drive turn the lens diaphragm through a ring gear around the optical axis |
| `max-aperture-index` | both | `zeiss-contarex/base` | a nose on the lens mount, clocked by the lens's maximum aperture, moves a lever on the body's aperture index ring so the scale starts at that lens's speed |

#### Axial stack

| Plane | z (mm) | Diameter (mm) |
|---|---|---|
| `flange_datum` | 0 | 58 |
| `bayonet_lug_engagement` | 1.2 | 50 |
| `sensor_film_plane` | -46 | 43.3 |

#### Machine-readable mount block

Summarized, not embedded: the block is emitted by construction from `src/mounts/zeiss-contarex.mount.ts` (45155 bytes, content hash `81a75f4b`). Read the typed source for the diffable geometry, or regenerate the full JSON with `emitMountJsonString`.

#### Sources

| Ref | Type | Citation | Archive | Captured | Confidence |
|---|---|---|---|---|---|
| `zcx-man1` | official | Zeiss Ikon AG, “Contarex 35 mm: Instructions for Use,” pp. 24–25 with Figs. 12–13 and the nomenclature fold-out (items 9, 10). Scan hosted by M. Butkus. Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/zeiss_ikon/zeiss_ikon_contarex.pdf) | 2026-11-21 | medium |
| `zcx-man2` | official | Zeiss Ikon AG, “Contarex Special: Instructions for Use,” p. 19 with Figs. 12–13 (PDF pp. 22–24). Scan hosted by M. Butkus. Accessed 2026-11-21. | [snapshot](https://www.cameramanuals.org/zeiss_ikon/zeiss_ikon_contarex_special.pdf) | 2026-11-21 | medium |
| `zcx-man3` | official | Zeiss Ikon AG, “Contarex Professional” instructions, sections “Special flash lenses” and “Changing lenses” with Figs. 8–10 (PDF pp. 13–16). Scan hosted by M. Butkus. Accessed 2026-11-21. | [snapshot](https://cameramanuals.org/zeiss_ikon/zeiss_ikon_contarex_professional.pdf) | 2026-11-21 | medium |
| `zcx-man4` | official | Zeiss Ikon / Voigtländer, Contarex Super Electronic instructions, nomenclature fold-outs. Scan hosted by M. Butkus. Accessed 2026-11-21. | [snapshot](https://cameramanuals.org/contax/contarex_elextronic_diagrams.pdf) | 2026-11-21 | low |
| `zcx-p1` | patent | E. Sauer (Zeiss Ikon AG), DE1230309B, “Einäugige Spiegelreflexkamera mit Wechselobjektiven und mit einer kameraseitigen Blendeneinstell-, Vorwahl-, Speicher- und Abtasteinrichtung,” filed 1964-04-30, published 1966-12-08. Accessed 2026-11-21. | [snapshot](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=DE000001230309B) | 2026-11-21 | high |
| `zcx-p1f` | patent_figure | DE1230309B, Fig. 2: front view of the camera mount. Undimensioned drawing, scaled for this spec. Accessed 2026-11-21. | [snapshot](https://depatisnet.dpma.de/DepatisNet/depatisnet?action=pdf&docid=DE000001230309B) | 2026-11-21 | low |
| `zcx-japb` | secondary | P. Buttler, “Lens mounts: Contarex,” JAPB (japb.net), updated May 2025. Accessed 2026-11-21. | [snapshot](https://japb.net/wp-content/uploads/2025/05/ID-Contarex.jpg) | 2026-11-21 | medium |
| `zcx-westin` | secondary | S. H. Westin, “Alphabetical List of Camera Mounts” (after W.-J. Markerink), Cornell University, last modified 2016-02-11. Accessed 2026-11-21. | [snapshot](https://www.graphics.cornell.edu/~westin/misc/mounts-by-register.html) | 2026-11-21 | medium |

#### Open questions

- No source states any Contarex mount diameter. The 46 mm bore, 58 mm body ring and 56 mm lens rear ring are the first draft's stand-ins; JAPB's lens-rear photo only fixes proportions (tab bore 0.84, openings 0.89, aperture ring 0.64 to 0.77 of the rear ring's outer radius). The clear light opening is unknown. _(Needs the Zeiss Ikon factory service manual (a German-language Contarex service manual is sold by learncamerarepair.com; not obtained) or a calibrated measurement. Searched without result: Zeiss Ikon patents DE1230309B, DE1047005B, US2830513A, US3034411A, US2926576A, US3074331A, US3075442A, US3075444A; Carl Zeiss DE1179101B; Zeiss Ikon catalogues at pacificrimcamera.com (rl/00079, 00252, 02113, 02114); JAPB; Westin; Camera-wiki; Wikipedia. Pass 2 (2026-12-03), without result: a German web search (Contarex Bajonett Durchmesser mm Objektivanschluss Zeiss Ikon Reparatur Anleitung), which returned dealer listings and museum records; a Google Patents search for Zeiss Ikon 1955 to 1960 SLR bayonet and diaphragm-coupling patents (only the patents above, plus Compur's US3049065A, a lens-shutter camera with a body setting ring, and US2912913A / US2912914A, seen by title only); the English Wikipedia Contarex and Contarex lenses articles (no mount dimensions; their only repair-site reference, zeisscamera.com, survives only on archive.org and was not used); the Wikimedia Commons Contarex, Contarex I and Contarex Super categories (no lensless body or lens-rear photograph; the Professional photo has a lens fitted); lens-db.com timed out. A DEPATISnet search of Zeiss Ikon AG applications of 1956 to 1960 on the bayonet (Bajonettverschluss, Wechselobjektiv, Blendenkupplung) is still open.)_
- Lug, lock pin, release button and index dot angles are scaled from two manual photos taken from above the lens axis; tab, stop key and lock groove angles from one third-party lens-rear photo (about +/-5 deg overall, +/-2 deg within the lens photo). Body lug 2 is hidden in both manual photos and is placed from the lens openings. The two visible lugs read 116 deg apart on the manuals against 108.5 deg between the matching openings on the JAPB photo; the lugs stand forward of the screw plane used to take off the foreshortening, which would open the reading that way, but this was not measured. _(Replace with dimensioned service-manual or patent values, or a straight-on photo of a bare body.)_
- The lock rotation of about 90 deg is derived, not stated: the manuals give only the direction. It follows from the lock groove and openings on the JAPB photo against the lock pin and lugs on the manual photos (87.5 to 95 deg), and from the stop key reaching the next lug (89 to 91 deg). As stored, each body lug lies under only the spring-finger end of its tab (16, 27 and 24 deg of its 34 deg for lugs 1, 2 and 3) and stands partly in the next opening; that is what the measured edges give and it was not adjusted, so either the true turn is a few degrees short of 90 or the body angles are off by that much. _(Confirm on a camera or from the service manual.)_
- Aperture coupling: the stored angle is the notch as photographed on a detached lens (diaphragm closed), in the locked frame; the ring turns with the aperture setting and shutter cocking, and the body-side driver is not shown in any source used. The lens-speed nose is drawn at the body lever's mid position; its angle per lens speed is not dimensioned. _(Needs the service manual or a patent on the bayonet coupling itself; none was found, in pass 2 either (Google Patents; DEPATISnet not searched by agents).)_
- Flash (Blitz) lenses: DE1230309B puts a feeler pin through a recess in the lens mount face, working a lever that passes through the body's front wall. No source gives its angle or radius, and the Professional manual does not show whether production bodies carry the lever, so no variant profile is defined. The Super Electronic's differences seen in its manual are in the body electronics, not in the mount. _(Add a flash-lens variant profile once the pin and lever are located on a lens rear and a later body (Professional, Super).)_
- Mount screws: five are visible at about 30, 90, 210, 270 and 330 deg; a sixth at 150 deg is likely but hidden in both photos. The 54 mm pitch circle and 2 mm size are the first draft's stand-ins. Lug thickness and the axial engagement plane are unsourced stand-ins as well. _(Minor; confirm from a bare body or the service manual.)_

## Appendix — JSON Schema reference

The machine block of each mount validates against `src/mounts/lens-mount.schema.json` (schema version 1.3). In this project the contract is enforced through TypeScript (`src/types/mount.ts` + `satisfies MountSpecInput` + `validateMountSpec.ts`); the JSON is emitted from the typed object, so it conforms by construction. This report records each block's size and content hash rather than the full JSON — the diffable source of truth is `src/mounts/*.mount.ts`.

# Prescription Export

Read this for the export link and dialog on lens pages, and for how a published position of a lens translates into Zemax
`.zmx`, CODE V `.seq`, OSLO `.len` and CSV. Open work is in `PRESCRIPTION_EXPORT_PLAN.md`.

Complete files: `agent_docs/prescription-export/samples/`. Writers: `src/optics/export/`, one module per format, behind
`src/optics/prescriptionExport.ts`. Check them with `npm run audit:prescription-export`.

## Interface

| Module | Role |
| --- | --- |
| `controls/DiagramHeader.tsx` | The `export ↓` link in the lens title row, shown when `onOpenExport` is passed |
| `layout/LensDiagramPanel.tsx` | Holds whether the dialog is open and renders it; `showExport={false}` removes both (the lens builder) |
| `display/export/PrescriptionExportDialog.tsx` | The dialog, centred on a wide screen and a bottom sheet below 900 px |
| `display/export/usePrescriptionExport.ts` | The choices and the files they stand for; `packDownload` makes the download |
| `display/export/exportText.ts` | Words for formats, positions, refusal codes and note codes |
| `display/export/diagramImage.ts` | The dialog's diagram picture: the rendered SVG with a background and a caption |
| `src/utils/storedZip.ts`, `src/utils/downloadBlob.ts` | Zip without compression or a dependency; hand a file to the reader |

- The title row is the only per-lens row on desktop, on phones and in both comparison panes. Each pane exports its own
  lens, with its mounted teleconverter. The top bar knows only the lens key, and the phone's button row has no room.
- `DiagramHeader` is memoized: pass it a stable opener, never a slider value.
- Sensor glass a reader puts behind the lens is not part of the source, so the panel exports the lens without it and the
  dialog says so.
- The writers load with `import()` when the dialog opens. File text is English on every page; the dialog words the codes.
- The slider positions only choose which published position comes first. It can differ from the screen, so the menu names
  it. The stop and the aberration-control ring on screen do not reach a file.
- "With exact glass" adds `exportGlassCatalog(L)` to a Zemax download: the `.agf` and a `README.txt`, always in a zip. It is
  off at first, because such a `.zmx` opens correctly only where the reader has installed the catalog.
- One file downloads as it is and several as a zip. Lens files have no text type, because some phones rename a
  `text/plain` `.zmx` to `.txt`.
- The dialog's first group downloads a picture of the diagram as SVG or PNG. It copies the markup of the diagram on
  screen, found through the panel's `filterId`, so it shows that panel's lens with any sensor glass, at the sliders'
  state, with the rays and overlays switched on; the position and format below do not apply to it. The caption follows
  the page's language, like the MTF picture's, and both pictures share `src/utils/svgExport.ts`. The zoom mode hides the
  title row, so a zoomed diagram cannot be exported yet.
- The dialog keeps Escape to itself. The analysis drawer and the diagram's zoom mode listen for it on the document.
- Every lens format says it has not been checked in its program. Remove a program's `unchecked` text in
  `exportText.ts` only after a file has been opened there.

## Rules For Every Lens Format

- **Positions.** Only those `exportPositions(L)` lists: the zoom and focus stations the source publishes, wide open and
  with the aberration-control ring at neutral.
- **File names.** `<key>-<focal length>mm-<distance>m.<extension>` on a zoom, `<key>-<distance>m.<extension>` on a prime,
  with `inf` for infinity: `nikkor-z-24-70-f28-24.8mm-inf.zmx`, `nikkor-z50f12-0.63m.seq`. The focal length is the
  station's and the distance the viewer's label, object to image, each to two decimals or more if two would be equal. A
  mounted converter adds `-with-<converter key>`.
- **Source of numbers.** `prepareRuntimeState(L, focusT, zoomT)` at the station: gaps, cover plates and the image position
  are already resolved. Never read authored rows.
- **Frame.** Millimetres, light travelling toward +z, a positive radius with its centre toward the image. All three
  programs use the same signs, so nothing is negated.
- **Sag.** Ours is `c·r² / (1 + √(1 − (1 + K)·c²·r²)) + Σ A_n·r^n`. All three use the same conic constant, so `K` and
  every `A_n` are written unchanged.
- **Numbers.** The shortest text that reads back as the same double. Indices get eight decimals. Gaps are rounded to 13
  significant digits first, which gives the printed 0.555 back from the 0.5550000000000002 of station arithmetic.
- **Wavelengths.** Primary first in our model, then the short, long and g lines:

  | `indexReference` | Primary | Then |
  | --- | --- | --- |
  | `d` or left out | 587.5618 nm | F 486.1327, C 656.2725, g 435.8343 |
  | `D` | 589.2938 nm | F, C, g as above |
  | `e` | 546.074 nm | F′ 479.9914, C′ 643.8469, g 435.8343 |

- **Indices.** `anchoredIndexAtWavelength(state, surface, nm)`: the source's index at its own line, with the resolved
  glass's dispersion around it.
- **Text.** ASCII, CRLF. Accents are dropped (`Voigtländer` becomes `Voigtlander`) and common symbols spelled out; a run
  of characters with no equivalent, such as a Japanese name, becomes one `?`.
- **Fields.** 0, 0.7 and 1 of the half field at this zoom station, as angles, never above 89°.
- **Object.** Infinity at infinity focus. Otherwise the distance the source certifies for this station, and without one
  the distance the focus slider shows, with a note. A row in focus for no real object ahead of the lens is left out of
  the list of positions; no catalog lens has one.
- **Header.** Source and example, any teleconverter, that this is not the maker's production data, the license and
  credit lines, the position written, and one line per note.

## Field-By-Field Translation

| `LensDataV2Input` | Prepared state | `.zmx` | `.seq` | `.len` |
| --- | --- | --- | --- | --- |
| `surfaces[].R`, `"flat"` | `surface.R`, flat above 1e10 | `CURV` = 1/R, 0 when flat | First value of `S`, 0 when flat, with `RDM Y` | `RD`, left out when flat |
| `d`, `gaps` | `surface.d` | `DISZ` | Second value of `S` | `TH` |
| Last gap, `rearPlates` | `surface.d`, which ends on the image; plates are ordinary surfaces | `DISZ` | `S` | `TH` |
| `sd`, `clearSd`, `rimCutDepthMm` | `evaluateAperture(...).semiDiameter` | `DIAM r 1`; also `CLAP 0 r` with air on both sides | `CIR r` | `AP CHK r` |
| Cover plate with no printed rim | `semiDiameter` is null | `DIAM sd 0` | No `CIR` | `AP sd` |
| `STO` | Wide-open stop radius at the zoom station | `STOP`, `DIAM`, and `FLOA` in the header | `STO`, and `EPD`, the paraxial entrance pupil of the state | `AST`, and `EBR`, the axial beam's radius at surface 1 |
| `airAperture` | On its host surface | Extra flat air surface, splitting the gap | Same | Same |
| `asphere.K` | `surface.asphere.K` | `CONI` | `CON` or `ASP`, then `K` | `CC` |
| `A4`–`A16`, even only | Same | `EVENASPH`, `PARM n/2` | `A`–`G` | `AD`–`AG` to `A10`, else `ASP ASR` |
| `A18`, `A20`, even only | Same | `XASPHERE`, `XDAT` | `H`, `J` | `ASP ASR` |
| Any odd term | Same | `XOSPHERE`, `XDAT` | Refused | `ASP ARA` |
| `medium`, `elements`, `media` | Anchored index per line | `GLAS ___BLANK 1 0 nd vd dPgF` | Private glass in `PRV` | `GLA MOD name n n n` |
| `elements[].glass` | Same | In `COMM` | Comment in `PRV` | Not written |
| `focus.conjugates`, else the slider | Object distance from surface 1 | `DISZ` of surface 0 | `SO` | `TH` of surface 0 |
| `aberrationControl` | Neutral | Not written | Not written | Not written |
| `projection` (fisheye) | Same surfaces | Fields capped at 89° | Same | Same |
| `perspectiveControl` | Not applied | Lens written centered, with a note | Same | Same |
| `opticalPath`, `interaction`, `diffractive`, `imageSurface` | — | Refused | Refused | Refused |
| `rimExtensionSd`, `span`, `groups`, `doublets`, `layout`, `rays`, `checks` | Display only | Not written | Not written | Not written |
| `source` | — | `NOTE` lines | `!` comments | `//` comments |

Air apertures exist in eight lenses. Leave one out of a lens file, with a note, when its plane falls outside its gap.

A central hole or a tilted plane is refused with the mirror systems, as `folded-path`; no refractive lens has either.

## Zemax `.zmx`

Line-based text; each line is a keyword and its values, and surface lines are indented two spaces.

```text
VERS 140124 258 36214
MODE SEQ
NAME NIKON NIKKOR Z 50mm f/1.2 S
NOTE 0 Source: …                  text of the lens notes, up to 200 characters
NOTE 4                            ends that line of the notes
UNIT MM X W X CM MR CPMM
FLOA                              aperture set by the stop's size
ENVD 20 1 0                       20 °C, 1 atmosphere
FTYP 0 0 3 4 0 0 0                angle fields, 3 fields, 4 wavelengths
XFLN / YFLN / FWGN                12 values each
WAVM 1 0.5875618 1                number, micrometres, weight
PWAV 1                            primary wavelength
SURF 0 … SURF n                   object, lens surfaces, image
```

| Line in a surface | Meaning |
| --- | --- |
| `TYPE STANDARD` / `EVENASPH` / `XASPHERE` / `XOSPHERE` | Surface type |
| `CURV c 0 0 0 0 ""` | Curvature, not radius |
| `CONI k` | Conic constant, left out when 0 |
| `PARM i v` | `EVENASPH`: `i` = 1–8 multiplies r^(2i), so `A4` is `PARM 2` and `PARM 1` stays 0 |
| `XDAT i v 0 0 1 0 0 ""` | Extended types: 1 is the last term number, 2 the normalisation radius, then the terms |
| `DISZ t` | Gap to the next surface; `INFINITY` on surface 0 |
| `GLAS ___BLANK 1 0 nd vd dPgF 0 0 0 0 0` | Model glass |
| `DIAM r 1 0 0 1 ""` | Semi-diameter; the 1 makes it fixed, which stops rays at glass |

- Extended terms: `XDAT n+2` multiplies ρ^(2n) on `XASPHERE` and ρ^n on `XOSPHERE`, with ρ = r ÷ normalisation radius.
  A normalisation radius of 1 mm keeps our coefficients as they are. 24 lenses need `XASPHERE` and 59 `XOSPHERE`.
  `ODDASPHE` stops at r^8, and 54 of the 59 go past that.
- Model glass: take `nd`, `vd` and `P_gF` from our indices at the d, F, C and g lines, whatever the primary is.
  `dPgF = P_gF − (0.6438 − 0.001682·vd)`. The glass is exact at d and OpticStudio's own fit elsewhere.
- With a glass catalog, `GCAT <name>` follows `ENVD` and a glass is `GLAS LV1 0 0 nd vd 0 0 0 0 0 0`, looked up by name.
- Off-axis results need ray aiming switched on, as our own tracing aims at the real stop. Genuine files carry
  `RAIM 0 0 1 1 …` and `RAIM 0 2 1 1 …`, but nothing found says which value switches it on, so the notes say it in words.

### Glass catalog `.agf`

One catalog per lens, for all of its positions, named `<key>.agf`; `GCAT` takes a name without spaces or extension.

```text
CC Glass of NIKON NIKKOR Z 50mm f/1.2 S, fitted by Surface & Stop. CC BY-NC 4.0
NM LV1 1 1 1.64 60.078 1 3 1      name, formula 1 (Schott), placeholder, nd, vd, no substitution, special, melt
GC S-BSM81 (…); density and transmission not modeled
ED 0 0 0 -0.0057 1                expansion twice, density, dPgF, ignore expansion
CD a0 a1 a2 a3 a4 a5 0 0 0 0      always ten numbers
TD 0 0 0 0 0 0 20                 no thermal data; reference 20 °C, as in ENVD
OD -1 -1 -1 -1 -1 -1              no data
LD 0.435 0.657                    micrometres
IT 0.435 1 10                     micrometres, transmission, millimetres
IT 0.657 1 10
```

- `n² = a0 + a1·λ² + a2·λ⁻² + a3·λ⁻⁴ + a4·λ⁻⁶ + a5·λ⁻⁸`, λ in micrometres, fitted to `anchoredIndexAtWavelength` between the
  g and C lines (`dispersionFit.ts`). The constant is then set so that the source's own line is exact.
- OpticStudio computes from `CD` alone; nd and vd are for reference. A comment holds at most 140 characters.
- Every entry in three vendors' catalogs has `IT` lines, so ours do too, at full transmission.

## CODE V `.seq`

A command file. `!` starts a comment, `;` separates commands and `&` continues a line, so strip all three from titles
and comments: ray-optics looks for the `&` before it removes the comment.

```text
LEN NEW
RDM Y                             S lines give radii
TITLE 'NIKON NIKKOR Z 50mm f/1.2 S'
DIM M                             millimetres
EPD 41.698562879395645
WL 656.2725 587.5618 486.1327 435.8343
REF 2                             position of the primary in WL
WTW 1 1 1 1
YAN 0 16.8 24
PRV                               private glass catalog
  PWL 656.2725 587.5618 486.1327 435.8343
  'LV1' 1.63672977 1.64000000 1.64738254 1.65310325 ! S-BSM81
END
SO 0 1E+10                        object
S 280.6827 2.65 'LV1' ! 1         radius, thickness, glass
  CIR 31.5
SI 0 0                            image
GO
```

- CODE V sorts `WL` from long to short and then applies `REF` by position. Write it sorted, and give `PWL` and each
  glass row the same order.
- Glass names start with `LV`. ray-optics reads a private name that begins with `S`, `END` or another command as that
  command.
- Under its surface write, in order: `STO`; `ASP` or `CON`; `K`; the letters; `CIR`.
- Letters: `A` r⁴, `B` r⁶, `C` r⁸, `D` r¹⁰, `E` r¹², `F` r¹⁴, `G` r¹⁶, `H` r¹⁸, `J` r²⁰. There is no `I`.
- Odd-order terms need `SPS ODD` with `SCO` coefficients. The one description found says `C1` is K and `C(n+1)`
  multiplies r^n; it is second-hand, so the format refuses those lenses until E5.

## OSLO `.len`

A list of OSLO commands. Surface 0 is the object; `NXT` ends each surface.

```text
// OSLO 6.1 0 0 0
// Source: …                      comment
LEN NEW "NIKON NIKKOR Z 50mm f/1.2 S" 51.289 36     name, focal length, image surface number
EBR 20.849                        radius of the axial beam at surface 1
ANG 24                            half field in degrees; OBH, the object's height, for a finite object
DES "Surface & Stop"
UNI 1.0                           millimetres per unit
WV 0.5875618 0.4861327 0.6562725  micrometres, primary first
AIR
  TH 1.0E+20                      object at infinity
NXT
GLA MOD LV1 1.64000000 1.64738254 1.63672977
  RD 280.6827
  TH 2.65
  AP CHK 31.5                     CHK stops rays beyond it
NXT
…
AIR
WV 0.5875618 0.4861327 0.6562725
WW 1 1 1
END 36
```

- `GLA MOD` lists one index per wavelength in `WV` order, so `WV` comes before the first surface. Only three
  wavelengths are written.
- `AD`, `AE`, `AF` and `AG` are r⁴ to r¹⁰. Beyond that, `ASP ASR n` with `ASi` multiplying r^(2i), or `ASP ARA n` with
  `ASi` multiplying r^i. `n` is the highest `i`.
- `EBR` is not the entrance pupil. The two agree for an object at infinity; closer, the beam's height at surface 1 comes
  from the ray that leaves the axial object point and meets the stop's rim.
- `ANG` is defined for an object at infinity. For a finite one write `OBH`, the object's height in mm: the distance to
  surface 1 times the tangent of the half field, since our field angle is measured from the first vertex.
- An object distance of 1e8 units or more is infinite.
- OSLO EDU opens at most 10 surfaces.

## CSV

One file per lens, `<key>.csv`, holding every published position. UTF-8 with a byte-order mark so that spreadsheets show
accents. A cell or comment that holds a comma or a quote is quoted. In order:

1. A block of `#` comments.
2. One row per position: `position, focal_length_mm, f_number, object_distance_mm, object_distance_from,
   stop_semi_diameter_mm, half_field_deg`. `position` is the name used in file names. `object_distance_from` is `source`
   or `focus slider`, and empty at infinity. An air aperture that opens with the zoom adds `<label>_semi_diameter_mm`.
3. A blank line.
4. One row per surface: `surface, radius_mm, thickness_mm_<position> …, medium, glass, n_primary, vd,
   clear_semi_diameter_mm, stop, K, A3 … A20`, with one thickness column per position and only the asphere columns the
   lens uses. A clear semi-diameter that changes with the position is empty here and stands in the first table.

- An air aperture always has its row. Where its plane lies outside its gap, one of the two thicknesses beside it is
  negative, and a comment says why.
- A flat radius is `Infinity`. A cover plate without a stated rim has an empty clear semi-diameter.
- `n_primary` is the index at the line the source states. `vd` is the Abbe number at the d line from our index curve, so
  it can differ from the one the source prints.
- Every lens is allowed here. `interaction`, `inner_semi_diameter_mm` and `index_line` appear only where a lens reflects
  or diffracts, has a central hole, or mixes index lines; a comment gives a diffractive phase, a curved image and the
  start of a folded light path.

## How Sure Each Rule Is

| Rule | Evidence |
| --- | --- |
| Geometry, conics, even aspheres, stop, clear radii in all three | Read back by optiland and ray-traced over the catalog |
| OSLO `ASR`, `ARA`, `GLA MOD` | Same, and the OSLO Program Reference, pp. 72–74 |
| OSLO `EBR` at surface 1, for finite objects too | OSLO Program Reference, pp. 26 and 120; read back at close focus |
| OSLO `ANG` for infinite and `OBH` for finite objects | OSLO Program Reference, p. 121; `OBH` in optiland's sample `cox3_07.len` |
| OSLO infinity from 1e8 | OSLO Optics Reference, p. 151, as cited by optiland's reader |
| OSLO `//` comments | First line of saved files, and a source comment in optiland's sample `cox3_07.len` |
| Zemax `NOTE 0`, `NOTE 4`, `ENVD 20 1 0` | Genuine files in ray-optics 0.9.8, `zemax/tests/`: `US05831776-1.zmx`, `354710-C-Zemax(ZMX).zmx` and `HoO-V2C18Ex27.zmx` |
| Zemax `XASPHERE`, `XOSPHERE` powers | ZEMAX manual (2011), p. 298, and OpticStudio 2025 help; `XDAT` line layout from a genuine file with another surface type |
| CODE V letters, `PRV`, `WL` sorting | optiland's writer, which cites CODE V 2025.03, and ray-optics' reader |
| `.agf` records and the Schott formula | ZEMAX manual (2011), pp. 588–590 and 599–600; the HOYA, Ohara and Sumita catalogs; read back by optiland, with rays compared at every written line |
| `GLAS ___BLANK 1 0 …` | Read by optiland, rayopt and ray-optics; the same line, with a dPgF of 0, is in `HoO-V2C18Ex27.zmx` (`VERS 161019`) below |
| Zemax `dPgF` line | Agrees with the `dPgF` column of the Hoya, Ohara and Sumita `.agf` files to a median of 0.001, about 1e-5 in the g index; each vendor uses its own line |
| ANSI-only `.zmx` in OSLO and FRED | Both vendors' help pages |

## Sources

- Zemax: [ZEMAX manual, 2011](https://neurophysics.ucsd.edu/Manuals/Zemax/ZemaxManual.pdf);
  [Extended Asphere](https://ansyshelp.ansys.com/public/Views/Secured/Zemax/v251/en/OpticStudio_User_Guide/OpticStudio_Help/topics/Extended_Asphere.html)
  and [Extended Odd Asphere](https://ansyshelp.ansys.com/public/Views/Secured/Zemax/v251/en/OpticStudio_User_Guide/OpticStudio_Help/topics/Extended_Odd_Asphere.html)
- OSLO: [Program Reference](https://lambdares.com/hubfs/Support/support/oslo/oslo_releases/OSLOProgramReference.pdf);
  [Optics Reference](https://lambdares.com/hubfs/Support/support/OSLOOpticsReference_Sep21.pdf);
  [Zemax import encoding](https://lambdares.com/kb/problem-importing-zemax-files-into-oslo);
  [OSLO EDU](https://lambdares.com/oslo-edu-download)
- FRED: [lens import](https://help.photonengr.com/Topics/Menu_File_LensImport.htm)
- Open readers and writers: [optiland](https://github.com/optiland/optiland) (`optiland/fileio`),
  [ray-optics](https://github.com/mjhoptics/ray-optics) (`zemax/zmxread.py`, `codev/`),
  [rayopt](https://github.com/quartiq/rayopt) (`rayopt/zemax.py`, `rayopt/oslo.py`)
- `SPS ODD`: [Kestrova pull request 60](https://github.com/br24563/Kestrova/pull/60)
- Optical Bench: [help page](https://www.photonstophotos.net/GeneralTopics/Lenses/OpticalBench/OpticalBenchHelp.htm)

# Prescription Export Formats

How a prepared lens state translates into Zemax `.zmx`, CODE V `.seq`, OSLO `.len` and CSV. Reference for
`PRESCRIPTION_EXPORT_PLAN.md`; stage E2 turns it into `agent_docs/architecture/prescription-export.md`.

Complete files: `agent_docs/prescription-export/samples/`. Working code: `export-prototype.mjs` beside them.

## Rules For Every Lens Format

- **Source of numbers.** `prepareRuntimeState(L, focusT, zoomT, aberrationT)`: gaps, cover plates and the image position
  are already resolved. Never read authored rows.
- **Frame.** Millimetres, light travelling toward +z, a positive radius with its centre toward the image. All three
  programs use the same signs, so nothing is negated.
- **Sag.** Ours is `c·r² / (1 + √(1 − (1 + K)·c²·r²)) + Σ A_n·r^n`. All three use the same conic constant, so `K` and
  every `A_n` are written unchanged.
- **Numbers.** The shortest text that reads back as the same double. Indices get eight decimals.
- **Wavelengths.** Primary first in our model, then the short, long and g lines:

  | `indexReference` | Primary | Then |
  | --- | --- | --- |
  | `d` or left out | 587.5618 nm | F 486.1327, C 656.2725, g 435.8343 |
  | `D` | 589.2938 nm | F, C, g as above |
  | `e` | 546.074 nm | F′ 479.9914, C′ 643.8469, g 435.8343 |

- **Indices.** `anchoredIndexAtWavelength(state, surface, nm)`: the source's index at its own line, with the resolved
  glass's dispersion around it.
- **Text.** ASCII, CRLF. Accents are dropped (`Voigtländer` becomes `Voigtlander`).
- **Fields.** 0, 0.7 and 1 of the half field, as angles, never above 89°.

## Field-By-Field Translation

| `LensDataV2Input` | Prepared state | `.zmx` | `.seq` | `.len` |
| --- | --- | --- | --- | --- |
| `surfaces[].R`, `"flat"` | `surface.R`, flat above 1e10 | `CURV` = 1/R, 0 when flat | First value of `S`, 0 when flat, with `RDM Y` | `RD`, left out when flat |
| `d`, `gaps` | `surface.d` | `DISZ` | Second value of `S` | `TH` |
| Last gap, `rearPlates` | `imgZ − z` of the last surface; plates are ordinary surfaces | `DISZ` | `S` | `TH` |
| `sd`, `clearSd`, `rimCutDepthMm` | `evaluateAperture(...).semiDiameter` | `DIAM r 1`; also `CLAP 0 r` with air on both sides | `CIR r` | `AP CHK r` |
| Cover plate with no printed rim | `semiDiameter` is null | `DIAM sd 0` | No `CIR` | `AP sd` |
| `STO` | Current stop radius | `STOP`, `DIAM`, and `FLOA` in the header | `STO`, and `EPD` | `AST`, and `EBR` |
| `airAperture` | On its host surface | Extra flat air surface, splitting the gap | Same | Same |
| `asphere.K` | `surface.asphere.K` | `CONI` | `CON` or `ASP`, then `K` | `CC` |
| `A4`–`A16`, even only | Same | `EVENASPH`, `PARM n/2` | `A`–`G` | `AD`–`AG` to `A10`, else `ASP ASR` |
| `A18`, `A20`, even only | Same | `XASPHERE`, `XDAT` | `H`, `J` | `ASP ASR` |
| Any odd term | Same | `XOSPHERE`, `XDAT` | Refused | `ASP ARA` |
| `medium`, `elements`, `media` | Anchored index per line | `GLAS ___BLANK 1 0 nd vd dPgF` | Private glass in `PRV` | `GLA MOD name n n n` |
| `elements[].glass` | Same | In `COMM` | Comment in `PRV` | Not written |
| `focus.conjugates` | Object distance | `DISZ` of surface 0 | `SO` | `TH` of surface 0 |
| `aberrationControl` | Applied to the gaps | As gaps | As gaps | As gaps |
| `projection` (fisheye) | Same surfaces | Fields capped at 89° | Same | Same |
| `perspectiveControl` | Not applied | Lens written centered, with a note | Same | Same |
| `opticalPath`, `interaction`, `diffractive`, `imageSurface` | — | Refused | Refused | Refused |
| `rimExtensionSd`, `span`, `groups`, `doublets`, `layout`, `rays`, `checks` | Display only | Not written | Not written | Not written |
| `source` | — | `NOTE` lines | `!` comments | `DES` |

Air apertures exist in eight lenses. Leave one out, with a note, when its plane falls outside its gap.

## Zemax `.zmx`

Line-based text; each line is a keyword and its values, and surface lines are indented two spaces.

```text
VERS 140124 258 36214
MODE SEQ
NAME NIKON NIKKOR Z 50mm f/1.2 S
UNIT MM X W X CM MR CPMM
FLOA                              aperture set by the stop's size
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
- Off-axis results need ray aiming switched on, as our own tracing aims at the real stop. No confirmed `RAIM` line was
  found, so say it in the note.

## CODE V `.seq`

A command file. `!` starts a comment, `;` separates commands and `&` continues a line, so strip all three from titles.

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
LEN NEW "NIKON NIKKOR Z 50mm f/1.2 S" 51.289 36     name, focal length, image surface number
EBR 20.849                        entrance beam radius
ANG 24                            half field in degrees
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
- OSLO EDU opens at most 10 surfaces.

## CSV

One comment block, one row per surface, UTF-8 with a byte-order mark so that spreadsheets show accents. Columns:
`surface, radius_mm, thickness_mm, medium, glass, n_primary, vd, clear_semi_diameter_mm, stop, K, A3 … A20`, with only
the asphere columns the lens uses. Mirror and diffractive lenses are allowed here and get an `interaction` column.

## How Sure Each Rule Is

| Rule | Evidence |
| --- | --- |
| Geometry, conics, even aspheres, stop, clear radii in all three | Read back by optiland and ray-traced over the catalog |
| OSLO `ASR`, `ARA`, `GLA MOD` | Same, and the OSLO Program Reference, pp. 72–74 |
| Zemax `XASPHERE`, `XOSPHERE` powers | ZEMAX manual (2011), p. 298, and OpticStudio 2025 help; `XDAT` line layout from a genuine file with another surface type |
| CODE V letters, `PRV`, `WL` sorting | optiland's writer, which cites CODE V 2025.03, and ray-optics' reader |
| `GLAS ___BLANK 1 0 …` | Read by optiland, rayopt and ray-optics; no genuine sample seen |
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

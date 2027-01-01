# Lens Mount And Image-Format Backfill

Track progress for optional `lensMounts` and `imageFormat` metadata in `src/lens-data/**/*.data.ts`.

Canonical ids live in `src/utils/catalog/lensTaxonomy.ts`. Do not free-type labels in lens files. If a lens is ambiguous, leave
the fields unset and add a note here until a source check resolves it.

## Current Coverage

- Total lens data files, literature reconstructions excluded: **1262**
- Files with both `lensMounts` and `imageFormat`: **1165**
- Files missing `lensMounts`: **82** (62 public lenses, 7 hidden patent designs and 13 hidden reference fixtures)
- Files missing `imageFormat`: **77** (61 public lenses, 4 hidden patent designs and 12 hidden reference fixtures)
- Files missing both fields: **62**
- Formats currently in use: `1-1.7-inch-type`, `1-1.8-inch-type`, `1-2.3-inch-type`, `1-2.55-inch-type`,
  `1-2.7-inch-type`, `1-inch-type`, `1.25-inch-tube`, `1.5-inch-type`, `110`, `135-full-frame`,
  `16mm-cinema`, `2-3-inch-type`, `35mm-cinema`, `44x33`, `4x5`, `5x7`, `645`, `6x6`, `6x7`, `6x9`, `8x10`,
  `aps-c`, `aps-film`, `four-thirds`, `half-frame-135`, `normal-8`, `quarter-plate`, `super-35-1.9`, `super-35-cinema`, `super-8`
- Mounts currently in use: `agfa-ambi-silette`, `agfa-ambiflex`, `alpa`, `argus-c`, `arri-pl`, `arri-standard`, `c-mount`, `canon-7-bayonet`, `canon-ef`, `canon-ef-m`, `canon-ef-s`, `canon-fd`, `canon-fl`, `canon-r`, `canon-rf`, `contax-rf`, `contax-yashica`, `d-mount`, `dkl`, `enlarging-lens`, `exakta`, `fixed-lens-camera`, `four-thirds`, `fujica-x`, `fujifilm-g`, `fujifilm-x`, `graflex-xl`, `hasselblad-h`, `hasselblad-v`, `hasselblad-xcd`, `konica-ar`, `konica-f`, `l-mount`, `large-format-lens-board`, `leica-ltm`, `leica-m`, `leica-r`, `leica-visoflex`, `m42`, `mamiya-645`, `mamiya-7`, `mamiya-nc`, `mamiya-rb67`, `mamiya-ze`, `micro-four-thirds`, `minolta-sr`, `miranda-bayonet`, `nikon-1`, `nikon-f`, `nikon-ix`, `nikon-s`, `nikon-z`, `nikonos`, `nikonos-rs`, `olympus-om`, `olympus-pen-f`, `pentacon-six`, `pentax-110`, `pentax-645`, `pentax-67`, `pentax-k`, `pentax-q`, `praktica-b`, `praktina`, `projection-lens`, `samsung-nx`, `sigma-sa`, `sony-a`, `sony-fe`, `voigtlander-prominent`, `werra`, `wrayflex`, `zeiss-contaflex`, `zeiss-contarex`

## Source-Review Queue

### Remaining public mount questions

Every public record still missing `lensMounts` is listed below. A patent’s lens barrel, lens-cell thread or rear
spacing does not by itself identify a camera mount. Native production variants may be cataloged as a supported subset,
with remaining compatibility questions explained in the lens analysis.

| Records | Remaining source limitation |
|---------|-----------------------------|
| Zeiss Mirotar 500mm f/4.5 | The cited ZEISS sheet identifies a tube and bellows assembly, but the reviewed source set does not select the camera-side fitting of that assembly. Do not assign a Contax or Contarex mount from the family name. |
| Cooke Speed Panchro 1 in f/2 (US 1,955,591 Design); Cooke Speed Panchro Series II 75mm f/2 | Studio cine lenses were supplied in several camera fittings. Taylor-Hobson's LEN 45 leaflet and Cooke's Panchro history name none for these models, and the US 1,955,591 example is a 1-inch 16 mm design with no matching retail lens. |
| Angénieux Retrofocus R1 35mm; R11 28mm | Historical specimen and secondary references indicate several native fittings. A period manufacturer listing tied to these selected production variants is still needed before enumerating their mounts. |
| Zeiss Biotar 50mm f/1.4; Kodak Ektar 52mm f/1.5 | The scaled patent examples are not securely mapped to one factory installation. The Biotar family’s Kinamo and other cine contexts do not establish the fitting of this model. |
| Kodak Ektar 50mm f/3.5 | Kodak literature documents both Ektra and Retina same-name products. The selected patent correlation does not uniquely choose between their different installations. |
| Schneider Curtagon 35mm f/2.8, generation 2 | Period mount lists must be tied to the selected six-element generation, not inherited from a different Curtagon version. |
| Schneider Variogon 10–40mm f/2.8 | Manufacturer literature supports the Normal-8 product but does not identify a standardized camera fitting for the selected production correlation. |
| Schneider Variogon 8–40mm f/1.8 | Existing analysis identifies the Beaulieu C-mount context, but the cited manufacturer scan could not be retrieved during this review. Restore or independently inspect that exact brochure before filling the field; do not substitute the later 8–48mm lens. |
| Schneider TV-Variogon 20–600mm f/2.1 | The 1¼-inch tube application does not identify the lens-to-camera/prism mounting interface. Do not substitute a modern ⅔-inch B4 fitting. |
| Schneider Xenar 50mm f/2.8 | The source set does not select one historical mechanical variant for the scaled patent example. |
| Vivitar Series 1 70–210mm f/2.8–4 | The 1984 brochure supports the exact 14/10 production generation, but does not establish its complete mount list. The earlier f/3.5 service manual is not evidence for this version. |
| Tamron SP 70-150mm f/2.8 Soft (51A) | Adaptall-2 lens: the optical unit takes Tamron's interchangeable camera-side adapters, and the reviewed 1980 sources (Tamron's 51A page, the brochure) do not list the adapters issued for this model. Tie a period Adaptall-2 mount list to the 51A before assigning ids. |
| Vivitar Series 1 450mm f/4.5 | Secondary material describes T-mount, but the source set lacks a manufacturer mechanical specification for this rare production correlation. |
| Nikon Ultra-Micro-Nikkor 29.5mm | Photolithography installation; its optical back focus and reduction ratio do not identify a consumer camera mount. |
| Meyer Kino-Plasmat 100mm; Double-Plasmat 135mm | Historical barrel/specimen evidence and normalized patent scaling do not select a standard factory camera mount. |
| Canon Macrophoto 20mm f/3.5 | Barrel lens with a microscope-type screw thread for bellows use; Canon supplied adapters for its cameras, and no canonical mount id describes the thread. |
| Mamiya Macro 120mm f/4 (JP 2003-185916 A Design) | The example fits the Mamiya 645 AF 120mm f/4 Macro by specification only (9/8, 32°, 1:1); no maker section was found to confirm the product, so no mount is assigned. |
| 7ARTISANS 40mm f/5.6 (CN 221175107 U Design) | CN 221175107 U names no product and no 7Artisans lens with this prescription is documented, so no production mount is assigned. |
| Minor Photographic Objective 65mm f/2 | US 1,360,667 Figure 2 establishes no production manufacturer, mount, camera format, or image circle. The approximately 65° field and ambiguous focal distance do not establish a format. |
| Russar-21; Russar-22 | Experimental prescription sources lack a manufacturer-issued standardized production fitting. |
| Voigtländer Dynar | Normalized patent model lacks a selected commercial installation; leave mount and format unset. |
| Goerz Double Objective 240mm f/7.6 (GB 1898/12,859); Steinheil Orthostigmat Type II 493mm f/6.2 and 476mm f/4 (DE 88505); Voigtländer Collinear Type II 150mm f/6.9 (DE 90482) | 1890s view-camera objectives in barrel. The patents draw flanged cells but name no camera, plate size or lens board, and the Collinear Type II and the fast Orthostigmat were never sold; `large-format-lens-board` needs a period catalog that ties each example to a product. |
| Carl Zeiss Jena Anastigmat-Satzlinse 500mm f/13 (CH 6329) | A cemented single lens given in units of the focal length. The patent draws no cell and names no camera, plate size or lens board, and its 500 mm f/13 example is not a catalogued Series VI lens (rated 1:14.5). |
| Carl Zeiss Jena PI-Flektogon 30mm f/2.8 | The 1975 factory sheet names no fitting. Its archive host ties only a *similar* SO-4 2,8/30 to the Stasi HFK camera, which was screw-mounted but whose thread no source names. |
| Zeiss S-Biogon 40mm f/5.6 | Microfilm reduction lens installed in the Zeiss Mikrobox recorder. The sources give only an M50 × 0.75 rear thread, an industrial thread with no canonical mount id; do not assign a camera mount from the Biogon family name. |
| Voigtländer Cine-Tele-Anastigmat 100mm f/4.5 | No manufacturer or period source names this product. Voigtländer’s catalogue Nr. 1709.7.25 and its price list of about 1930 offer only the Tele-Dynar f/6.3 as a telephoto, so no camera fitting can be tied to the research-correlated name. |
| Sigma H.L. Wide 28mm f/2.8 | Sigma's lens booklet lists its mount options (Canon, Contax, Fujica, Konica, Minolta, Nikon, Olympus, Pentax K, Praktica, Ricoh, Rollei, Yashica) for the whole line, not per model. A per-model mount list is needed before assigning ids. |
| Voigtländer Tele-Dynar 100mm f/6.3 | The same two lists sell the Tele-Dynar only at 14–32 cm, as cells for the shutters of Voigtländer cameras or in Compur, shutterless and helical mountings. No 100 mm production variant exists to select, and none of those fittings is a canonical mount. |
| Carl Zeiss Jena US 886,416, US 895,045, Protarlinse US 1,021,337, Orthometar US 1,792,917, Sphaerogon US 2,126,126, Telephoto US 2,171,274 and US 2,141,733 designs; Bielicke US 1,540,752; Hasselkus & Richmond US 2,116,264 | Historical patent examples, normalised to f = 100 or kept at the patent's own scale. No source ties these tables to a production installation or camera fitting. |
| Cooke US 1,361,207 Example II, US 1,797,202, US 2,019,985 and US 2,130,760 designs; Goerz US 1,643,865 | Patent examples, normalised to f = 100 or kept at the patent's own scale. No product is documented for any of them, and no source ties them to a camera fitting. |
| Kodak US 2,231,699, US 2,158,179, US 1,352,028 and US 1,880,393 designs; Bausch & Lomb US 2,124,356; Booth US 1,421,156; Carl Zeiss Jena telephoto US 1,485,515, Topogon US 2,031,792 and Triotar US 1,892,162; Meyer Optik Görlitz US 1,812,717; Leitz US 1,899,934 Figures 1 and 2; Schneider-Kreuznach Xenar US 2,084,714; C. P. Goerz US 912,352 | Historical patent examples, normalised to f = 100 or kept at the patent's own scale. No source ties these examples to a production lens and fitting, and a family name (Topogon, Triotar, Xenar, Celor) does not select a camera mount. |

### Hidden reference fixtures

`src/lens-data/reference/*.data.ts` are synthetic mirror/folded fixtures and intentionally remain outside public
catalog mount/format taxonomy unless a separate reference-fixture convention is added.

The hidden Nikon 61mm f/2.88, Pentax 87.8mm f/2.9 and Tamron 45.3mm f/2.8 (US 7,286,303) macro patent designs match
no production lens, so no camera mount applies; each carries the image format its patent implies.

The hidden Cooke US 2,012,822 and US 2,194,413 patent designs are shown once a Cooke maker entry lands, and Cooke
US 1,926,569 and US 2,117,252 stay hidden over the correction doubts recorded in their audits. Like the shown patent
designs above, no source supplies a mount or format for any of the four.

### Literature reconstructions

`src/lens-data/literature/*.data.ts` models a book's normalized prescription, not a product, so it never takes mount or
format ids (the validator refuses them) and stays out of the counts and queues here. See
[Literature reconstructions](../src/lens-data/LENS_DATA_SPEC.md#literature-reconstructions-sourceliterature).

### Remaining public image-format questions

The source review covers every public record still lacking `imageFormat`. Do not turn a family resemblance, chosen
patent scaling, angular field, or circular image into an unsupported rectangular recording format.

| Records | Remaining source limitation |
|---------|-----------------------------|
| Nikon S-100 | [Nikon’s history](https://imaging.nikon.com/imaging/information/chronicle/cousins20-e/) confirms a pickup tube but gives no size. Tape widths and the unrelated COOLPIX S100/JVC S-100 do not establish its active format. |
| Apple iPhone 7 Wide; iPhone 12 Wide | Apple’s cited product specifications do not give active sensor dimensions or establish the patent’s production identity. The iPhone 12 patent image circle remains explicit; neither receives a guessed inch-type format. |
| Kinoptik Super-Tegea 1.9mm | Manufacturer brochures establish an 8.7 mm circular image and multiple applications, not a single rectangular capture frame. Keep `imageCircleMm`. |
| Nikon Ultra-Micro-Nikkor 29.5mm | Fixed-conjugate photolithography objective; its reduction ratio/field does not imply a consumer film or sensor class. |
| Goerz Double Objective 240mm f/7.6; Steinheil Orthostigmat Type II 493mm and 476mm; Voigtländer Collinear Type II 150mm | The patents give focal lengths and apertures but no plate size; their field angles and von Rohr's describe coverage, not a recording frame. A period catalog listing the plate size for the matching focal length is needed. |
| Goerz Doppel-Anastigmat Series III 240mm f/7.7 | A collector record lists the Series III No. 4 for whole-plate (6½ × 8½ in), which has no canonical format id; the Goerz catalogue's plate sizes for the series were not seen. |
| Carl Zeiss Jena Anastigmat-Satzlinse 500mm f/13 | The patent's "about 90°" field angle describes coverage, not a plate; no source ties the 500 mm example to a plate size. |
| Carl Zeiss Jena Apo-Germinar 375mm f/9 | Process lens for reproduction cameras; the 621 mm image circle at 1:1 covers many plate sizes and no source names one. Keep `imageCircleMm`. |
| Zeiss Biotar 50mm f/1.4; Kodak Ektar 52mm f/1.5; Schneider Xenar 50mm f/2.8 | The cited sources do not securely identify the selected scaled patent example with a production variant’s recording frame. Family listings alone do not resolve that boundary. |
| Russar-21; Russar-22 | Experimental/patent field evidence lacks a manufacturer-issued recording-frame specification for these exact prototypes. |
| Meyer Kino-Plasmat 100mm; Double-Plasmat 135mm | Exact production mapping and format are not established by the source set; chosen scales and historic specimen names do not supply them. |
| Fujinar 210mm | The manufacturer history and museum record establish the large-format family and 21 cm product, but no specific frame or image-circle class for this example. Do not substitute Fujinon/SC specifications. |
| Agfa Color-Magnolar II 100mm; Kodak Enlarging Ektar 100mm | Finite-conjugate enlarger objectives: Kodak’s cited brochure describes a negative up to 2¼ × 3¼ inches, not the modeled image-plane frame. A catalog format needs an explicit object/image-side convention; no arbitrary output-print format is assigned. |
| Voigtländer Dynar; symmetric Heliar; second asymmetric Heliar | Normalized patent examples are not tied to a uniquely chosen production focal length/frame combination. |
| Carl Zeiss Jena PI-Flektogon 30mm f/2.8 | The sheet gives a 29.5 mm image circle and 54° field. The related HFK camera exposed 24 × 24 mm (33.9 mm diagonal, larger than the circle), no canonical id exists for it, and its "Halbformat" name is not evidence for 18 × 24. Keep `imageCircleMm`. |
| The 14 patent designs in the mount-table row that starts with Kodak US 2,231,699; Kodak Anastigmat US 1,620,337; Carl Zeiss Jena US 2,170,428; Emil Busch US 759,537 | Normalised or patent-scale examples with no recording frame in the source. Where the patent states its field or picture diagonal, the file carries `imageCircleMm` instead (Kodak US 1,352,028 and Anastigmat US 1,620,337, Bausch & Lomb, Carl Zeiss Jena US 2,170,428, Topogon, Triotar, Xenar, Emil Busch); the projection objectives that are not 35 mm cinema lenses as built keep no format. |
| Polaroid 116mm f/8 (Polaroid SX-70) | [Polaroid's user guide](https://support.polaroid.com/hc/en-us/article_attachments/360002937468/Polaroid_SX-70_-_User_Guide.pdf#page=4) gives 3⅛ × 3⅛ inch pictures (nominally 79 × 79 mm, 111.7 mm diagonal), and no canonical id exists for that frame. Keep `imageCircleMm`; do not substitute `6x6`. |
| Zeiss S-Biogon 40mm f/5.6 | The only frame figure, 32 × 45 mm on 35 mm microfilm at 1:30, is a Zeiss staff forum post, not a Zeiss publication, and Cavina describes the Mikrobox output as microfiche. No canonical microfilm format id exists; do not substitute `135-full-frame`. |
| Voigtländer Cine-Tele-Anastigmat 100mm f/4.5 | No source ties the research-correlated name to a film gauge or gate. Do not infer a cinema format from the “Cine” name or the patent’s 100 mm f/4.5 scale. |
| Voigtländer Tele-Dynar 100mm f/6.3 | No 100 mm production variant exists in the period lists, and their 14–32 cm sizes are matched to the focal length of each camera’s lens, not specified for a recording format. |
| The 14 patent designs in the mount-table rows that start with Carl Zeiss Jena US 886,416 and Cooke US 1,361,207; Kodak US 1,658,365 and US 1,620,339 | Normalised or patent-scale examples with no recording frame in the source. Where the patent states its field, the file carries `imageCircleMm` instead (Kodak US 1,658,365, Carl Zeiss Jena US 2,141,733, Orthometar US 1,792,917 and Telephoto US 2,171,274). |

Source details and the product/patent qualifications remain in each lens’s analysis. Sources for completed compact-camera,
tube and cinema assignments are centralized in `src/lens-data/LENS_MOUNT_FORMAT_OPTIONS.md`; completed production
assignments also cite the manufacturer document in their analysis. Hidden synthetic fixtures remain intentionally unset.

Useful scan commands:

```bash
rg -n '^\s*"?(lensMounts|imageFormat)"?:' src/lens-data -g "*.data.ts"
rg --files-without-match '^\s*"?lensMounts"?:' src/lens-data -g "*.data.ts"
rg --files-without-match '^\s*"?imageFormat"?:' src/lens-data -g "*.data.ts"
```

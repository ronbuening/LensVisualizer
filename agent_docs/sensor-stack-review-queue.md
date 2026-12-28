# Sensor-Stack Review Queue

Lenses and mounts whose relation to camera sensor glass is still open. The viewer keeps unresolved sources intact and explains the evidence. Field rules: [`LENS_DATA_SPEC.md` § Sensor Stack](../src/lens-data/LENS_DATA_SPEC.md#sensor-stack).
Delete a row in the commit that settles it.

Run `npm run audit:sensor-stack -- --census` for the current totals. Add `--csv` for all plates or `--lenses --csv`
for every prescription. With `--lenses` the audit builds one distinct alternative per eligible lens and fails if
none works. The reported token is a test case chosen in profile order. It carries no recommendation about the camera.
`--unreviewed` checks the entire catalog, including hidden designs and lenses without mounts.
Reviews use the transcribed prescription, its notes, paraxial checks where applicable and targeted patent checks.
When revisiting a patent, check its back-focus definition even when the table lists no plate.

## Lenses reviewed and left unresolved

| Lens | What is open | What would settle it |
| --- | --- | --- |
| `nikkor-z-50f18s` | WO 2019/220618 A1 calls FL a filter that can be inserted and removed and lists no sensor glass. Its owner is not stated. | A sibling publication or prosecution document that says where FL sits |
| `laowa-180mm-f45-ultra-macro-apo`, `laowa-180mm-f45-ultra-macro-apo-af` | The plate stands 1 mm behind the last lens and 35.94 mm ahead of the image, yet the text calls it a filter to protect the sensor. | A teardown or a maker's drawing of the rear of the lens |
| `canon-efm-28mm-f35-macro-is-stm` | A 1 mm plate 12.28 mm ahead of the image that the text never mentions. | A teardown of the lens |
| `sony-sonnar-fe-35-f28-za`, `sony-fe-70-200mm-f4-g-oss` | No plate listed, and as printed the last gap misses the prescription's own paraxial focus by +0.47 and −0.81 mm. The files are re-solved to focus, but nobody can say what the printed gap counts. | The source error behind the printed offset; see each lens's `*.audit.md` |
| `meike-50mm-f095` | The tabulated gap falls 0.87 mm short of focus. Fig. 1 suggests an unlisted plate. | The datum for the 13.89 mm spacing and the sensor window prescription |
| `nikon-ai-zoom-nikkor-35-105mm-f3-5-4-5s` | The printed image plane and focal lengths disagree with the traced table. | A consistent example or a supported correction to the spacings |
| `sony-epz1650mmf3556oss` | Paragraph 0168 mentions a cover glass without dimensions and the printed D18 misses focus by up to 0.17 mm. | The glass dimensions and the reference plane of D18 |
| `viltrox-af-75mm-f12-pro` | The text calls GL plane-parallel but Table 1 prints a curved first face. | A reliable table or drawing resolving R29 |

`samyang-af-85mm-f14-ef` is resolved, but its source schedules the gap behind the plate with focus. A simulation refuses
it, because that movement belongs to the lens drive and cannot be carried over to other glass by itself.

## Lenses that fold listed plates into the last gap

Some `airEquivalent` sources include a listed plate as t/n. Their review notes distinguish these folds from a
published air-converted back focus. Where the original thickness, index, dispersion and physical gaps are known,
a separate prescription audit can migrate the fold to `rearPlates` and verify the change in aberrations.
Perspective-control models still require the fold.

## Mounts without a default

`SENSOR_STACK_MOUNTS_WITHOUT_DEFAULT` in `src/utils/catalog/sensorStackProfiles.ts` gives the conflict for each. Canon RF
and the L-Mount matter most: both carry many lenses for several mounts, such as the Sigma 23mm f/1.4 DC DN. A measured
stack that includes the bonded window, or patents that agree, would settle one.

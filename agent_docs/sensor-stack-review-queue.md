# Sensor-Stack Review Queue

Lenses and mounts whose relation to camera sensor glass is still open. The app shows their source prescription and says
why no camera can be simulated. Field rules: [`LENS_DATA_SPEC.md` § Sensor Stack](../src/lens-data/LENS_DATA_SPEC.md#sensor-stack).
Delete a row in the commit that settles it.

Current state from the data files: `npm run audit:sensor-stack -- --census` (add `--csv` or `--markdown` for every plate).

## Lenses reviewed and left unresolved

| Lens | What is open | What would settle it |
| --- | --- | --- |
| `nikkor-z-50f18s` | WO 2019/220618 A1 calls FL a filter that can be inserted and removed and lists no sensor glass. Its owner is not stated. | A sibling publication or prosecution document that says where FL sits |
| `laowa-180mm-f45-ultra-macro-apo`, `laowa-180mm-f45-ultra-macro-apo-af` | The plate stands 1 mm behind the last lens and 35.94 mm ahead of the image, yet the text calls it a filter to protect the sensor. | A teardown or a maker's drawing of the rear of the lens |
| `canon-efm-28mm-f35-macro-is-stm` | A 1 mm plate 12.28 mm ahead of the image that the text never mentions. | A teardown of the lens |
| `sigma-24mm-f14-art-dn`, `sony-sonnar-fe-35-f28-za`, `sony-fe-70-200mm-f4-g-oss` | No plate listed, and as printed the last gap misses the prescription's own paraxial focus by −1.05, +0.47 and −0.81 mm. The files are re-solved to focus, but nobody can say what the printed gap counts. | The source error behind the printed offset; see each lens's `*.audit.md` |

`samyang-af-85mm-f14-ef` is resolved, but its source schedules the gap behind the plate with focus. A simulation refuses
it, because that movement belongs to the lens drive and cannot be carried over to other glass by itself.

## Lenses nobody has reviewed

`npm run audit:sensor-stack -- --unreviewed` lists the lenses for all-digital mounts that have neither rear plates nor a
`sensorStack` entry. For each, read whether the source mentions a filter, a cover glass or an air-converted back focus,
check the last gap against the paraxial focus, and write `air`, `airEquivalent`, `unresolved` or `none` with its reason.

Lenses marked `air` were compared with the transcribed surface table, the notes in their file and their own paraxial
focus. Only the Sigma 23mm f/1.4 DC DN patent (JP 2024-035865 A) was read again in full for this. When an audit opens
another of these patents, look for wording that makes the printed back focus an air-converted value.

## Lenses that fold listed plates into the last gap

The lenses whose `sensorStack.note` says that the source lists plates and "the last gap holds them as air (t/n)" can be
migrated to `rearPlates` with the source's own thickness, glass and gaps (`grep -rl "holds them as air" src/lens-data`).
They can be simulated meanwhile, but their source view leaves out the plates' own aberrations.

## Mounts without a default

`SENSOR_STACK_MOUNTS_WITHOUT_DEFAULT` in `src/utils/catalog/sensorStackProfiles.ts` gives the conflict for each. Canon RF
and the L-Mount matter most: both carry many lenses for several mounts, such as the Sigma 23mm f/1.4 DC DN. A measured
stack that includes the bonded window, or patents that agree, would settle one.

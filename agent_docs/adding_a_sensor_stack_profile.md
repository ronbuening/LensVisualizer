# Adding a Sensor-Stack Profile

A profile is the glass ahead of one camera's sensor, or the plate that a mount's lenses are designed for. Readers can
put it behind any reviewed lens. How it is traced:
[Sensor Stack Simulation](architecture/optics-engine.md#sensor-stack-simulation). How a lens file states its own glass:
[`LENS_DATA_SPEC.md` § Sensor Stack](../src/lens-data/LENS_DATA_SPEC.md#sensor-stack).

## Evidence

Take the thicknesses from, in this order:

1. the camera maker's own document or a measurement of the physical camera;
2. the plate that the camera maker's own lens patents print for the mount, over several lenses;
3. other makers' patents for the mount, as support.

Do not take them from a lens's behaviour. A thickness that makes a simulated MTF curve meet a published chart is not
evidence, and neither is a table on a forum that cites no measurement.

| `kind` | Use it when |
| --- | --- |
| `measured` | Every layer thickness was read on a physical camera. |
| `patentEquivalent` | The value is what the mount's lens patents design for. One plate usually stands for all the glass. |
| `estimated` | At least one thickness is assumed or taken from other cameras. |

Check what a teardown counted. Published figures often cover only the removable filters and leave out the window bonded to
the sensor. Add that window as a layer of its own; if nobody has measured this camera's, use the shared typical window
and the kind `estimated`.

## Steps

1. Add the profile to `SENSOR_STACK_PROFILES` in `src/utils/catalog/sensorStackProfiles.ts`:
   - `id`: camera or design family, basis and version (`sony-a7r-teardown-v1`). An id is part of shared links. When the
     optics of a profile change, add a new version and remove the old one; a link to the old one then says that it is
     no longer available. A corrected citation or wording keeps the id.
   - `mounts`: only the mounts the glass represents. Use an empty list for a comparison reference with no interchangeable mount.
   - `layers`: in order from lens to image, with thickness, nd, νd, the catalog `glass` where the source names or
     clearly fits one, and the air behind each. The last gap reaches the image. For a high-Abbe material without
     catalog data, supply `dPgF` from published dispersion when available so spectral MTF can use it. Follow the
     same normal-line convention as for lens elements.
   - `sources`: full citations, each with what it establishes. Name publication numbers and links.
   - `assumptions`: everything the sources leave open: air gaps, an assumed index, whether a coating or filter glass is
     treated as clear glass.
2. Set a default in `SENSOR_STACK_MOUNT_DEFAULTS` only if the evidence for the mount agrees. Where sensor formats of one
   mount differ, use `byFormat`. If sources conflict, or the mount spans film and digital bodies, give the reason in
   `SENSOR_STACK_MOUNTS_WITHOUT_DEFAULT` and leave the choice to the reader.
3. For one lens alone, write the profile into the lens file (`sensorStack.profile` or `sensorStack.byMount`) and leave the registry as it is.
4. Run the shared tests; they check every registry entry. No test per profile is needed:

   ```bash
   npx vitest run __tests__/src/utils/catalog/sensorStackCatalog.test.ts
   ```

5. Look at what the profile does to a fast lens and a wide-angle lens for the mount:

   ```bash
   npm run audit:sensor-stack -- <lens-key> --stack=<mount>.<profile-id>
   ```

   A large change is information about the lens, not a reason to adjust the profile.
6. Add a changelog entry when readers can choose the profile (`changelog.md`).

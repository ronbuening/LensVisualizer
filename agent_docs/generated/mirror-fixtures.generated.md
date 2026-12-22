# Mirror Fixture Authoring Report (auto-generated)

Hidden/reference fixtures that exercise mirror, folded-path, annular, blocker, and image-plane metadata.

**Refreshed on `main` after every merge; do not edit or commit this file.** Preview a branch's version with `npm run generate:reports -- mirrorFixtureAuthoringReport`, then `npm run reports:diff`.
Preview the mirror report set with `npm run generate:mirror-reports`.

## Summary

- **11** hidden/reference fixtures scanned
- **1** fixtures include second-surface mirror metadata
- **2** fixtures include tilted meridional plane metadata
- **6** fixtures include annular aperture or obstruction metadata
- **0** fixtures currently report validation errors

## Fixture Matrix

| Fixture | Path | Hit order | Image plane | Reflect | Block | Annular | Second surface | Validation |
|---|---|---|---|---|---|---|---|---|
| [REFERENCE Annular Obscured Mirror](../../src/lens-data/reference/ReferenceAnnularObscuredMirror.data.ts) | explicit | `STO` -> `OBS` -> `M1` | IMG: z=0, y=0, n=(1, 0) | `M1` | `OBS` | `M1` -> `M1B` | None | OK |
| [REFERENCE Annular Ring Blocker](../../src/lens-data/reference/ReferenceAnnularRingBlocker.data.ts) | auto | `RING` | IMG: z=120, y=0, n=(1, 0) | None | `RING` | `RING` -> `RINGB` | None | OK |
| [REFERENCE Cassegrain Back Focus](../../src/lens-data/reference/ReferenceCassegrainBackFocus.data.ts) | auto | `M1` -> `SEC` | IMG: z=135, y=0, n=(1, 0) | `SEC` -> `M1` | None | `M1` -> `M1B` | None | OK |
| [REFERENCE Cassegrain Moving Focus](../../src/lens-data/reference/ReferenceCassegrainMovingFocus.data.ts) | explicit | `STO` -> `SEC` -> `M1` -> `SEC` | IMG: z=95, y=0, n=(1, 0) | `SEC` -> `M1` | None | `STO` -> `M1` -> `M1B` | None | OK |
| [REFERENCE Concentric Mirror Curved Focus](../../src/lens-data/reference/ReferenceConcentricMirrorCurvedFocus.data.ts) | explicit | `STO` -> `M1` | IMG: z=100, y=0, n=(1, 0) | `M1` | None | None | None | OK |
| [REFERENCE Folded Diffractive Plate](../../src/lens-data/reference/ReferenceFoldedDiffractivePlate.data.ts) | explicit | `STO` -> `PF` -> `FOLD` | IMG: z=120, y=-100, n=(0, 1) | `FOLD` | None | None | None | OK |
| [REFERENCE Gregorian Secondary](../../src/lens-data/reference/ReferenceGregorianSecondary.data.ts) | explicit | `M1` -> `SEC` | IMG: z=110, y=0, n=(1, 0) | `M1` -> `SEC` | None | `M1` -> `M1B` | None | OK |
| [REFERENCE Maksutov Cassegrain Meniscus](../../src/lens-data/reference/ReferenceMaksutovCassegrainMeniscus.data.ts) | explicit | `MEN1` -> `MEN2` -> `SEC` -> `M1` -> `SEC` | IMG: z=135, y=0, n=(1, 0) | `SEC` -> `M1` | None | `M1` -> `M1B` | None | OK |
| [REFERENCE Mangin Second-Surface Mirror](../../src/lens-data/reference/ReferenceManginSecondSurfaceMirror.data.ts) | explicit | `STO` -> `MG1` -> `MG2` -> `MG1` | IMG: z=35, y=0, n=(1, 0) | `MG2` | None | None | `MG2` | OK |
| [REFERENCE Newtonian Side Focus](../../src/lens-data/reference/ReferenceNewtonianSideFocus.data.ts) | auto | `M1` -> `SEC` | IMG: z=35, y=25, n=(0, 1) | `SEC` -> `M1` | None | None | None | OK |
| [REFERENCE Spherical Primary Mirror](../../src/lens-data/reference/ReferenceSphericalPrimaryMirror.data.ts) | explicit | `STO` -> `M1` | IMG: z=0, y=0, n=(1, 0) | `M1` | None | None | None | OK |

## Fixture Details

### [REFERENCE Annular Obscured Mirror](../../src/lens-data/reference/ReferenceAnnularObscuredMirror.data.ts)

- Key: `reference-annular-obscured-mirror`
- Path mode: explicit
- Hit order: `STO` -> `OBS` -> `M1`
- Image plane: IMG: z=0, y=0, n=(1, 0)
- Reflective surfaces: `M1`
- Blocking surfaces: `OBS`
- Annular surfaces: `M1` -> `M1B`
- Second-surface coatings: None
- Tilted planes: None
- Stop obstruction: blocked r=6, stop r=30, reference rays at ±20.67
- Half-field: 5° (declared)
- Validation: OK

### [REFERENCE Annular Ring Blocker](../../src/lens-data/reference/ReferenceAnnularRingBlocker.data.ts)

- Key: `reference-annular-ring-blocker`
- Path mode: auto
- Hit order: `RING`
- Image plane: IMG: z=120, y=0, n=(1, 0)
- Reflective surfaces: None
- Blocking surfaces: `RING`
- Annular surfaces: `RING` -> `RINGB`
- Second-surface coatings: None
- Tilted planes: None
- Stop obstruction: None
- Half-field: 4° (declared)
- Validation: OK

### [REFERENCE Cassegrain Back Focus](../../src/lens-data/reference/ReferenceCassegrainBackFocus.data.ts)

- Key: `reference-cassegrain-back-focus`
- Path mode: auto
- Hit order: `M1` -> `SEC`
- Image plane: IMG: z=135, y=0, n=(1, 0)
- Reflective surfaces: `SEC` -> `M1`
- Blocking surfaces: None
- Annular surfaces: `M1` -> `M1B`
- Second-surface coatings: None
- Tilted planes: None
- Stop obstruction: blocked r=8, stop r=30, reference rays at ±21.12
- Half-field: 4° (declared)
- Validation: OK

### [REFERENCE Cassegrain Moving Focus](../../src/lens-data/reference/ReferenceCassegrainMovingFocus.data.ts)

- Key: `reference-cassegrain-moving-focus`
- Path mode: explicit
- Hit order: `STO` -> `SEC` -> `M1` -> `SEC`
- Image plane: IMG: z=95, y=0, n=(1, 0)
- Reflective surfaces: `SEC` -> `M1`
- Blocking surfaces: None
- Annular surfaces: `STO` -> `M1` -> `M1B`
- Second-surface coatings: None
- Tilted planes: None
- Stop obstruction: blocked r=6, stop r=12.50, reference rays at ±9.63
- Half-field: 0.50° (declared)
- Validation: OK

### [REFERENCE Concentric Mirror Curved Focus](../../src/lens-data/reference/ReferenceConcentricMirrorCurvedFocus.data.ts)

- Key: `reference-concentric-mirror-curved-focus`
- Path mode: explicit
- Hit order: `STO` -> `M1`
- Image plane: IMG: z=100, y=0, n=(1, 0)
- Reflective surfaces: `M1`
- Blocking surfaces: None
- Annular surfaces: None
- Second-surface coatings: None
- Tilted planes: None
- Stop obstruction: None
- Half-field: 5° (declared)
- Validation: OK

### [REFERENCE Folded Diffractive Plate](../../src/lens-data/reference/ReferenceFoldedDiffractivePlate.data.ts)

- Key: `reference-folded-diffractive-plate`
- Path mode: explicit
- Hit order: `STO` -> `PF` -> `FOLD`
- Image plane: IMG: z=120, y=-100, n=(0, 1)
- Reflective surfaces: `FOLD`
- Blocking surfaces: None
- Annular surfaces: None
- Second-surface coatings: None
- Tilted planes: `FOLD` -> `FOLDB`
- Stop obstruction: None
- Half-field: 2° (declared)
- Validation: OK

### [REFERENCE Gregorian Secondary](../../src/lens-data/reference/ReferenceGregorianSecondary.data.ts)

- Key: `reference-gregorian-secondary`
- Path mode: explicit
- Hit order: `M1` -> `SEC`
- Image plane: IMG: z=110, y=0, n=(1, 0)
- Reflective surfaces: `M1` -> `SEC`
- Blocking surfaces: None
- Annular surfaces: `M1` -> `M1B`
- Second-surface coatings: None
- Tilted planes: None
- Stop obstruction: blocked r=9, stop r=12.50, reference rays at ±10.84
- Half-field: 4° (declared)
- Validation: OK

### [REFERENCE Maksutov Cassegrain Meniscus](../../src/lens-data/reference/ReferenceMaksutovCassegrainMeniscus.data.ts)

- Key: `reference-maksutov-cassegrain-meniscus`
- Path mode: explicit
- Hit order: `MEN1` -> `MEN2` -> `SEC` -> `M1` -> `SEC`
- Image plane: IMG: z=135, y=0, n=(1, 0)
- Reflective surfaces: `SEC` -> `M1`
- Blocking surfaces: None
- Annular surfaces: `M1` -> `M1B`
- Second-surface coatings: None
- Tilted planes: None
- Stop obstruction: blocked r=8.10, stop r=12.50, reference rays at ±10.46
- Half-field: 4° (declared)
- Validation: OK

### [REFERENCE Mangin Second-Surface Mirror](../../src/lens-data/reference/ReferenceManginSecondSurfaceMirror.data.ts)

- Key: `reference-mangin-second-surface-mirror`
- Path mode: explicit
- Hit order: `STO` -> `MG1` -> `MG2` -> `MG1`
- Image plane: IMG: z=35, y=0, n=(1, 0)
- Reflective surfaces: `MG2`
- Blocking surfaces: None
- Annular surfaces: None
- Second-surface coatings: `MG2`
- Tilted planes: None
- Stop obstruction: None
- Half-field: 4° (declared)
- Validation: OK

### [REFERENCE Newtonian Side Focus](../../src/lens-data/reference/ReferenceNewtonianSideFocus.data.ts)

- Key: `reference-newtonian-side-focus`
- Path mode: auto
- Hit order: `M1` -> `SEC`
- Image plane: IMG: z=35, y=25, n=(0, 1)
- Reflective surfaces: `SEC` -> `M1`
- Blocking surfaces: None
- Annular surfaces: None
- Second-surface coatings: None
- Tilted planes: `SEC` -> `SECB`
- Stop obstruction: None
- Half-field: 4° (declared)
- Validation: OK

### [REFERENCE Spherical Primary Mirror](../../src/lens-data/reference/ReferenceSphericalPrimaryMirror.data.ts)

- Key: `reference-spherical-primary-mirror`
- Path mode: explicit
- Hit order: `STO` -> `M1`
- Image plane: IMG: z=0, y=0, n=(1, 0)
- Reflective surfaces: `M1`
- Blocking surfaces: None
- Annular surfaces: None
- Second-surface coatings: None
- Tilted planes: None
- Stop obstruction: None
- Half-field: 5° (declared)
- Validation: OK


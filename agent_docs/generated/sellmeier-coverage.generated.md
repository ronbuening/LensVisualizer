# Sellmeier Coverage by Lens (auto-generated)

Completeness-ranked view of the lens catalog using trusted chromatic coverage.
Strict Sellmeier coverage is still reported: a surface counts when its `glass` annotation resolves to a catalog entry
and its catalog coordinates agree with the authored prescription within Δn ±0.003 and Δν ±2.
Default d-line rows compare C/d/F; historical D rows compare C/D/F; native e-line rows compare C′/e/F′. D/e rows require an explicit name or alias.
Trusted chromatic coverage additionally counts complete measured native-reference line tables, including measured g. Partial C/F tables with estimated g are not complete coverage.

**Refreshed on `main` after every merge; do not edit or commit this file.** Preview a branch's version with `npm run generate:reports -- sellmeierCoverageScan`, then `npm run reports:diff`.
Preview the full glass report set with `npm run generate:glass-reports`.

## Summary

- **1419** lenses scanned
- **1392** visible lenses scanned
- **900** lenses fully covered by trusted chromatic data
- **893** visible lenses fully covered by trusted chromatic data
- **891** lenses fully covered by strict Sellmeier data
- **884** visible lenses fully covered by strict Sellmeier data
- **9** lenses fully covered only after measured line-index data
- **9** visible lenses fully covered only after measured line-index data
- **13589 / 14979** non-air surfaces use strict catalog Sellmeier data
- **90.7%** strict Sellmeier surface coverage overall
- **13604 / 14979** non-air surfaces use trusted chromatic data
- **90.8%** trusted chromatic coverage overall
- **154 / 472** historical sodium D surfaces use name-verified catalog dispersion data
- **294 / 355** native e-line surfaces use name-verified catalog Sellmeier data

## Native E-Line Catalog Matches

These rows use explicit names or aliases whose catalog coefficients reproduce the authored C′/e/F′ coordinates.
Six-digit codes are not considered because their encoded coordinates are nd/νd.

| Lens | Surface | Element | Annotation | Catalog | Stored ne/νe | Catalog ne/νe |
|---|---|---|---|---|---|---|
| [CARL ZEISS JENA PRAKTICAR 50mm f/1.4](../../src/lens-data/carl-zeiss-jena/ZeissPlanar50mmf14Praktica.data.ts) | 1 | Element 1 | `LAKL12 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | LAKL12 | 1.68100 / 54.70 | 1.68084 / 54.69 |
| [CARL ZEISS JENA PRAKTICAR 50mm f/1.4](../../src/lens-data/carl-zeiss-jena/ZeissPlanar50mmf14Praktica.data.ts) | 3 | Element 2 | `LAFN2 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | LAFN2 | 1.70070 / 46.70 | 1.70042 / 48.17 |
| [CARL ZEISS JENA PRAKTICAR 50mm f/1.4](../../src/lens-data/carl-zeiss-jena/ZeissPlanar50mmf14Praktica.data.ts) | 5 | Element 3 | `FD3 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | FD3 | 1.74620 / 27.90 | 1.74619 / 28.03 |
| [CARL ZEISS JENA PRAKTICAR 50mm f/1.4](../../src/lens-data/carl-zeiss-jena/ZeissPlanar50mmf14Praktica.data.ts) | 7 | Element 4 | `S-TIH4 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | S-TIH4 | 1.76170 / 27.30 | 1.76167 / 27.29 |
| [CARL ZEISS JENA PRAKTICAR 50mm f/1.4](../../src/lens-data/carl-zeiss-jena/ZeissPlanar50mmf14Praktica.data.ts) | 8 | Element 5 | `N-LAF34 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | N-LAF34 | 1.77620 / 49.40 | 1.77621 / 49.38 |
| [CARL ZEISS JENA PRAKTICAR 50mm f/1.4](../../src/lens-data/carl-zeiss-jena/ZeissPlanar50mmf14Praktica.data.ts) | 10 | Element 6 | `N-LAF34 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | N-LAF34 | 1.77620 / 49.40 | 1.77621 / 49.38 |
| [CARL ZEISS JENA PRAKTICAR 50mm f/1.4](../../src/lens-data/carl-zeiss-jena/ZeissPlanar50mmf14Praktica.data.ts) | 12 | Element 7 | `N-LAF34 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | N-LAF34 | 1.77620 / 49.40 | 1.77621 / 49.38 |
| [CARL ZEISS JENA VARIO-PRAKTICAR 35-70mm f/2.7-3.5 MC](../../src/lens-data/carl-zeiss-jena/ZeissVarioPrakticar3570mmf2735.data.ts) | 1 | Element 1 | `S-LAL12 — compatible native e-line spectral proxy; historical Jena supplier and melt unconfirmed` | S-LAL12 | 1.68101 / 54.74 | 1.68082 / 55.08 |
| [CARL ZEISS JENA VARIO-PRAKTICAR 35-70mm f/2.7-3.5 MC](../../src/lens-data/carl-zeiss-jena/ZeissVarioPrakticar3570mmf2735.data.ts) | 3 | Element 2 | `LAC13 — compatible native e-line spectral proxy; historical Jena supplier and melt unconfirmed` | LAC13 | 1.69649 / 53.29 | 1.69660 / 53.12 |
| [CARL ZEISS JENA VARIO-PRAKTICAR 35-70mm f/2.7-3.5 MC](../../src/lens-data/carl-zeiss-jena/ZeissVarioPrakticar3570mmf2735.data.ts) | 5 | Element 3 | `SF2 — compatible native e-line spectral proxy; historical Jena supplier and melt unconfirmed` | SF2 | 1.65221 / 33.62 | 1.65222 / 33.60 |
| [CARL ZEISS JENA VARIO-PRAKTICAR 35-70mm f/2.7-3.5 MC](../../src/lens-data/carl-zeiss-jena/ZeissVarioPrakticar3570mmf2735.data.ts) | 7 | Element 4 | `N-SK14 — compatible native e-line spectral proxy; historical Jena supplier and melt unconfirmed` | N-SK14 | 1.60588 / 60.71 | 1.60548 / 60.34 |
| [CARL ZEISS JENA VARIO-PRAKTICAR 35-70mm f/2.7-3.5 MC](../../src/lens-data/carl-zeiss-jena/ZeissVarioPrakticar3570mmf2735.data.ts) | 8 | Element 5 | `E-FD4 — compatible native e-line spectral proxy; historical Jena supplier and melt unconfirmed` | E-FD4 | 1.76167 / 27.33 | 1.76167 / 27.31 |
| [CARL ZEISS JENA VARIO-PRAKTICAR 35-70mm f/2.7-3.5 MC](../../src/lens-data/carl-zeiss-jena/ZeissVarioPrakticar3570mmf2735.data.ts) | 12 | Element 7 | `J-BASF2 — compatible native e-line spectral proxy; historical Jena supplier and melt unconfirmed` | J-BASF2 | 1.66885 / 35.62 | 1.66884 / 35.60 |
| [CARL ZEISS JENA VARIO-PRAKTICAR 35-70mm f/2.7-3.5 MC](../../src/lens-data/carl-zeiss-jena/ZeissVarioPrakticar3570mmf2735.data.ts) | 14 | Element 8 | `N-SSK5 — compatible native e-line spectral proxy; historical Jena supplier and melt unconfirmed` | N-SSK5 | 1.66151 / 50.57 | 1.66152 / 50.59 |
| [CARL ZEISS JENA VARIO-PRAKTICAR 35-70mm f/2.7-3.5 MC](../../src/lens-data/carl-zeiss-jena/ZeissVarioPrakticar3570mmf2735.data.ts) | 16 | Plane plate | `N-BK7 — compatible native e-line spectral proxy; historical Jena supplier and melt unconfirmed` | N-BK7 | 1.51859 / 63.87 | 1.51872 / 63.96 |
| [ZEISS BATIS 40mm f/2 CF](../../src/lens-data/carl-zeiss-oberkochen/ZeissBatis240CF.data.ts) | 1A | Element 1 | `FCD1 (HOYA; catalog ne 1.49845, vd 81.61 as printed; supplier unconfirmed)` | FCD1 | 1.49845 / 81.61 | 1.49845 / 81.20 |
| [ZEISS BATIS 40mm f/2 CF](../../src/lens-data/carl-zeiss-oberkochen/ZeissBatis240CF.data.ts) | 5 | Element 3 | `FDS90-SG (HOYA; catalog ne 1.85505, vd 23.78 as printed; supplier unconfirmed)` | FDS90 | 1.85505 / 23.78 | 1.85505 / 23.60 |
| [ZEISS BATIS 40mm f/2 CF](../../src/lens-data/carl-zeiss-oberkochen/ZeissBatis240CF.data.ts) | 7A | Element 4 | `M-PCD51 (HOYA; catalog ne 1.59412, vd 67.02 as printed; supplier unconfirmed)` | M-PCD51 | 1.59412 / 67.02 | 1.59412 / 66.76 |
| [ZEISS BATIS 40mm f/2 CF](../../src/lens-data/carl-zeiss-oberkochen/ZeissBatis240CF.data.ts) | 12A | Element 6 | `M-FCD1 (HOYA; catalog ne 1.49856, vd 81.56 as printed; supplier unconfirmed)` | M-FCD1 | 1.49856 / 81.56 | 1.49856 / 81.16 |
| [ZEISS BATIS 40mm f/2 CF](../../src/lens-data/carl-zeiss-oberkochen/ZeissBatis240CF.data.ts) | 14 | Element 7 | `S-NBH56 (OHARA; catalog ne 1.86290, vd 24.80 as printed; supplier unconfirmed)` | S-NBH56 | 1.86290 / 24.80 | 1.86290 / 24.61 |
| [KMZ ZENITAR 50mm f/1.2 S](../../src/lens-data/kmz/KMZZenitar50mmf12S.data.ts) | 1 | Element 1 | `TK21 (LZOS)` | TK21 | 1.65996 / 50.81 | 1.65997 / 50.83 |
| [KMZ ZENITAR 50mm f/1.2 S](../../src/lens-data/kmz/KMZZenitar50mmf12S.data.ts) | 3 | Element 2 | `TK21 (LZOS)` | TK21 | 1.65996 / 50.81 | 1.65997 / 50.83 |
| [KMZ ZENITAR 50mm f/1.2 S](../../src/lens-data/kmz/KMZZenitar50mmf12S.data.ts) | 5 | Element 3 | `QF3 (CDGM; equivalent of GOST LF5; supplier unconfirmed)` | QF3 | 1.57833 / 41.05 | 1.57833 / 41.03 |
| [KMZ ZENITAR 50mm f/1.2 S](../../src/lens-data/kmz/KMZZenitar50mmf12S.data.ts) | 8 | Element 4 | `TF10 (LZOS)` | TF10 | 1.81377 / 25.17 | 1.81377 / 25.18 |
| [KMZ ZENITAR 50mm f/1.2 S](../../src/lens-data/kmz/KMZZenitar50mmf12S.data.ts) | 9 | Element 5 | `TK21 (LZOS)` | TK21 | 1.65996 / 50.81 | 1.65997 / 50.83 |
| [KMZ ZENITAR 50mm f/1.2 S](../../src/lens-data/kmz/KMZZenitar50mmf12S.data.ts) | 11 | Element 6 | `TK21 (LZOS)` | TK21 | 1.65996 / 50.81 | 1.65997 / 50.83 |
| [KMZ ZENITAR 50mm f/1.2 S](../../src/lens-data/kmz/KMZZenitar50mmf12S.data.ts) | 13 | Element 7 | `TK14 (LZOS)` | TK14 | 1.61551 / 60.34 | 1.61551 / 60.33 |
| [KMZ ZENITAR 50mm f/1.2 S](../../src/lens-data/kmz/KMZZenitar50mmf12S.data.ts) | 15 | Element 8 | `TK14 (LZOS)` | TK14 | 1.61551 / 60.34 | 1.61551 / 60.33 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 1A | Element 1 | `S-LAH89 (OHARA) — patent-named example; catalog ne 1.8565 / νe 40.5` | S-LAH89 | 1.85500 / 40.00 | 1.85646 / 40.53 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 2 | Element 2 | `N-KZFS5 (Schott) / S-NBH5 (OHARA) — catalog equivalents (ne 1.65803 / νe 39.5)` | S-NBH5 | 1.65800 / 39.00 | 1.65803 / 39.43 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 4 | Element 3 | `N-KZFS5 (Schott) / S-NBH5 (OHARA) — catalog equivalents (ne 1.65803 / νe 39.5)` | S-NBH5 | 1.65800 / 39.00 | 1.65803 / 39.43 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 5 | Element 4 | `S-LAH58 (OHARA) — catalog equivalent (ne 1.88815 / νe 40.5)` | S-LAH58 | 1.88800 / 41.00 | 1.88815 / 40.52 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 8 | Element 5 | `S-FPL51 (OHARA) — catalog equivalent (ne 1.49845 / νe 81.2)` | S-FPL51 | 1.49800 / 81.00 | 1.49845 / 81.15 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 9 | Element 6 | `N-KZFS5 (Schott) / S-NBH5 (OHARA) — catalog equivalents (ne 1.65803 / νe 39.5)` | S-NBH5 | 1.65800 / 39.00 | 1.65803 / 39.43 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 10 | Element 7 | `S-FPL51 (OHARA) — catalog equivalent (ne 1.49845 / νe 81.2)` | S-FPL51 | 1.49800 / 81.00 | 1.49845 / 81.15 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 12A | Element 8 | `S-LAH89 (OHARA) — same row as L1; catalog ne 1.8565 / νe 40.5` | S-LAH89 | 1.85500 / 40.00 | 1.85646 / 40.53 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 13 | Element 9 | `N-KZFS5 (Schott) / S-NBH5 (OHARA) — catalog equivalents (ne 1.65803 / νe 39.5)` | S-NBH5 | 1.65800 / 39.00 | 1.65803 / 39.43 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 15A | Element 10 | `L-BAL42 (OHARA PGM) class — nearest catalog at e (ne 1.5855 / νe 59.1 vs patent 1.583 / 59)` | L-BAL42 | 1.58300 / 59.00 | 1.58547 / 59.13 |
| [LEICA ELCAN 50mm f/2](../../src/lens-data/leica/LeicaElcan50mmf2.data.ts) | 1 | Element 1 | `N-LAK9 (Schott; legacy LaK9 — e-line match ne = 1.69401, νe = 54.48)` | N-LAK9 | 1.69400 / 54.50 | 1.69401 / 54.48 |
| [LEICA ELCAN 50mm f/2](../../src/lens-data/leica/LeicaElcan50mmf2.data.ts) | 3 | Element 2 | `N-BAF10 (Schott; legacy BaF10 — e-line match ne = 1.67341, νe = 46.83)` | N-BAF10 | 1.67340 / 46.80 | 1.67341 / 46.83 |
| [LEICA ELCAN 50mm f/2](../../src/lens-data/leica/LeicaElcan50mmf2.data.ts) | 5 | Element 3 | `E-FD13 (Hoya; SF13-class dense flint — e-line proxy ne = 1.74707, νe = 27.54; supplier unconfirmed)` | E-FD13 | 1.74710 / 27.40 | 1.74707 / 27.54 |
| [LEICA ELCAN 50mm f/2](../../src/lens-data/leica/LeicaElcan50mmf2.data.ts) | 7 | Element 4 | `LAFN7 (Schott — e-line match ne = 1.75458, νe = 34.72)` | LAFN7 | 1.75460 / 34.70 | 1.75458 / 34.72 |
| [LEICA ELMAR 35mm f/3.5 (Leica Mini II)](../../src/lens-data/leica/LeicaElmar35mmf35MiniII.data.ts) | 1 | Element 1 | `S-LAH65V (OHARA catalog equivalent; patent ne 1.808109 / νe 46.34; production supplier unspecified)` | S-LAH65V | 1.80811 / 46.34 | 1.80811 / 46.34 |
| [LEICA ELMAR 35mm f/3.5 (Leica Mini II)](../../src/lens-data/leica/LeicaElmar35mmf35MiniII.data.ts) | 2 | Element 2 | `S-TIH6 (OHARA catalog equivalent; patent ne 1.81264 / νe 25.23; production supplier unspecified)` | S-TIH6 | 1.81264 / 25.23 | 1.81264 / 25.22 |
| [LEICA ELMAR 35mm f/3.5 (Leica Mini II)](../../src/lens-data/leica/LeicaElmar35mmf35MiniII.data.ts) | 4 | Element 3 | `E-FD2 (HOYA catalog equivalent, catalog ne 1.65222 / νe 33.58; patent ne 1.65223 / νe 33.57; production supplier unspecified)` | E-FD2 | 1.65223 / 33.57 | 1.65222 / 33.58 |
| [LEICA ELMAR 35mm f/3.5 (Leica Mini II)](../../src/lens-data/leica/LeicaElmar35mmf35MiniII.data.ts) | 6 | Element 4 | `LAFL4 (HOYA spectral proxy; catalog ne 1.716614 / νe 43.056 versus patent ne 1.7167 / νe 42.89; original type and production supplier unconfirmed)` | LAFL4 | 1.71670 / 42.89 | 1.71661 / 43.06 |
| [LEICA ELMAR-M 135mm f/4](../../src/lens-data/leica/LeicaElmarM135mmf4.data.ts) | 1 | Element 1 | `N-BAK4 (Schott catalog equivalent; barium crown, production supplier unspecified)` | N-BAK4 | 1.57125 / 55.80 | 1.57125 / 55.70 |
| [LEICA ELMAR-M 135mm f/4](../../src/lens-data/leica/LeicaElmarM135mmf4.data.ts) | 4 | Element 3 | `N-BK7 / BK7 class (Schott; patent e-line value stored)` | N-BK7 | 1.51871 / 64.00 | 1.51872 / 63.96 |
| [LEICA ELMAR-M 135mm f/4](../../src/lens-data/leica/LeicaElmarM135mmf4.data.ts) | 5 | Element 4 | `F5 (Schott; patent ne=1.60718, ve=37.8 stored as nd/vd)` | F5 | 1.60718 / 37.80 | 1.60718 / 37.77 |
| [LEICA ELMAR-M 135mm f/4](../../src/lens-data/leica/LeicaElmarM135mmf4.data.ts) | 7 | Element 5 | `FD8 (Hoya catalog equivalent; dense flint, production supplier unspecified)` | FD8 | 1.69416 / 30.90 | 1.69416 / 30.93 |
| [LEICA ELMARIT 28mm f/2.8 (11801)](../../src/lens-data/leica/LeicaElmarit28mmf28.data.ts) | 1 | Element 1 | `SK16 (Schott catalog equivalent; patent ne 1.62286 / νe 60.08; production supplier unspecified)` | N-SK16 | 1.62286 / 60.08 | 1.62286 / 60.08 |
| [LEICA ELMARIT 28mm f/2.8 (11801)](../../src/lens-data/leica/LeicaElmarit28mmf28.data.ts) | 3 | Element 2 | `SK16 (Schott catalog equivalent; patent ne 1.62286 / νe 60.08; production supplier unspecified)` | N-SK16 | 1.62286 / 60.08 | 1.62286 / 60.08 |
| [LEICA ELMARIT 28mm f/2.8 (11801)](../../src/lens-data/leica/LeicaElmarit28mmf28.data.ts) | 5 | Element 3 | `K-LaSFn16 (SUMITA catalog equivalent of LaF21, catalog ne 1.79226 / νe 47.17; patent ne 1.79227 / νe 47.15; production supplier unspecified)` | K-LaSFn16 | 1.79227 / 47.15 | 1.79226 / 47.17 |
| [LEICA ELMARIT 28mm f/2.8 (11801)](../../src/lens-data/leica/LeicaElmarit28mmf28.data.ts) | 6 | Element 4 | `SF6 (Schott catalog equivalent; patent ne 1.81265 / νe 25.24; production supplier unspecified)` | SF6 | 1.81265 / 25.24 | 1.81265 / 25.24 |
| [LEICA ELMARIT 28mm f/2.8 (11801)](../../src/lens-data/leica/LeicaElmarit28mmf28.data.ts) | 8 | Element 5 | `SK16 (Schott catalog equivalent; patent ne 1.62286 / νe 60.08; production supplier unspecified)` | N-SK16 | 1.62286 / 60.08 | 1.62286 / 60.08 |
| [LEICA ELMARIT 28mm f/2.8 (11801)](../../src/lens-data/leica/LeicaElmarit28mmf28.data.ts) | 10 | Element 6 | `BASF51 (Schott catalog equivalent; patent ne 1.72823 / νe 37.85; production supplier unspecified)` | BASF51 | 1.72823 / 37.85 | 1.72823 / 37.85 |
| [LEICA ELMARIT 28mm f/2.8 (11801)](../../src/lens-data/leica/LeicaElmarit28mmf28.data.ts) | 11 | Element 7 | `SF6 (Schott catalog equivalent; patent ne 1.81265 / νe 25.24; production supplier unspecified)` | SF6 | 1.81265 / 25.24 | 1.81265 / 25.24 |
| [LEICA ELMARIT 28mm f/2.8 (11801)](../../src/lens-data/leica/LeicaElmarit28mmf28.data.ts) | 13 | Element 8 | `F2 (Schott catalog equivalent; patent ne 1.62408 / νe 36.11; production supplier unspecified)` | F2 | 1.62408 / 36.11 | 1.62408 / 36.11 |
| [LEICA ELMARIT-M 135mm f/2.8](../../src/lens-data/leica/LeicaElmaritM135mmf28.data.ts) | 5 | Element 3 | `BAK5 (Schott catalog equivalent; patent ne=1.55897, νe=58.3; production supplier unspecified)` | BAK5 | 1.55897 / 58.30 | 1.55897 / 58.37 |
| [LEICA ELMARIT-M 135mm f/2.8](../../src/lens-data/leica/LeicaElmaritM135mmf28.data.ts) | 6 | Element 4 | `SF5 (Schott; patent ne=1.67764, ve=32.0 stored as nd/vd)` | SF5 | 1.67764 / 32.00 | 1.67764 / 31.97 |
| [LEICA ELMARIT-M 135mm f/2.8](../../src/lens-data/leica/LeicaElmaritM135mmf28.data.ts) | 8 | Element 5 | `FD8 (Hoya catalog equivalent; patent ne=1.69416, νe=30.9; production supplier unspecified)` | FD8 | 1.69416 / 30.90 | 1.69416 / 30.93 |
| [LEICA ELMARIT-R 28mm f/2.8](../../src/lens-data/leica/LeicaElmaritR28mmf28TableIII.data.ts) | 1 | Element 1 | `N-FK5 (Schott catalog equivalent of FK5; patent ne 1.48914 / νe 70.22; production supplier unspecified)` | N-FK5 | 1.48914 / 70.22 | 1.48914 / 70.23 |
| [LEICA ELMARIT-R 28mm f/2.8](../../src/lens-data/leica/LeicaElmaritR28mmf28TableIII.data.ts) | 3 | Element 2 | `J-BASF6 (HIKARI catalog equivalent of BaSF6, catalog νe 41.60; patent ne 1.67133 / νe 41.64; production supplier unspecified)` | J-BASF6 | 1.67133 / 41.64 | 1.67133 / 41.60 |
| [LEICA ELMARIT-R 28mm f/2.8](../../src/lens-data/leica/LeicaElmaritR28mmf28TableIII.data.ts) | 5 | Element 3 | `N-FK5 (Schott catalog equivalent of FK5; patent ne 1.48914 / νe 70.22; production supplier unspecified)` | N-FK5 | 1.48914 / 70.22 | 1.48914 / 70.23 |
| [LEICA ELMARIT-R 28mm f/2.8](../../src/lens-data/leica/LeicaElmaritR28mmf28TableIII.data.ts) | 7 | Element 4 | `N-BAF10 (Schott catalog equivalent of BaF10; patent ne 1.67341 / νe 46.82; production supplier unspecified)` | N-BAF10 | 1.67341 / 46.82 | 1.67341 / 46.83 |
| [LEICA ELMARIT-R 28mm f/2.8](../../src/lens-data/leica/LeicaElmaritR28mmf28TableIII.data.ts) | 9 | Element 5 | `N-LAK9 (Schott catalog equivalent of LaK9; patent ne 1.69401 / νe 54.48; production supplier unspecified)` | N-LAK9 | 1.69401 / 54.48 | 1.69401 / 54.48 |
| [LEICA ELMARIT-R 28mm f/2.8](../../src/lens-data/leica/LeicaElmaritR28mmf28TableIII.data.ts) | 11 | Element 6 | `SF56A (Schott catalog equivalent of SF56; patent ne 1.7918 / νe 25.87; production supplier unspecified)` | SF56A | 1.79180 / 25.87 | 1.79180 / 25.87 |
| [LEICA ELMARIT-R 28mm f/2.8](../../src/lens-data/leica/LeicaElmaritR28mmf28TableIII.data.ts) | 13 | Element 7 | `N-LAK9 (Schott catalog equivalent of LaK9; patent ne 1.69401 / νe 54.48; production supplier unspecified)` | N-LAK9 | 1.69401 / 54.48 | 1.69401 / 54.48 |
| [LEICA ELMARIT-R 28mm f/2.8](../../src/lens-data/leica/LeicaElmaritR28mmf28TableIII.data.ts) | 15 | Element 8 | `N-LAK9 (Schott catalog equivalent of LaK9; patent ne 1.69401 / νe 54.48; production supplier unspecified)` | N-LAK9 | 1.69401 / 54.48 | 1.69401 / 54.48 |
| [LEICA ELMARIT-R 35mm f/2.8](../../src/lens-data/leica/LeicaElmaritR35mmf28.data.ts) | 1 | Element 1 | `FK5 / N-FK5 class (Schott legacy; patent n_e)` | N-FK5 | 1.48920 / 69.90 | 1.48914 / 70.23 |
| [LEICA ELMARIT-R 35mm f/2.8](../../src/lens-data/leica/LeicaElmaritR35mmf28.data.ts) | 3 | Element 2 | `BaSF6 class; J-BASF6 catalog e-line spectral proxy (production supplier unspecified)` | J-BASF6 | 1.67130 / 41.60 | 1.67133 / 41.60 |
| [LEICA ELMARIT-R 35mm f/2.8](../../src/lens-data/leica/LeicaElmaritR35mmf28.data.ts) | 4 | Element 3 | `BAFD1 (Hoya catalog equivalent; barium dense flint, production supplier unspecified)` | BAFD1 | 1.62990 / 38.80 | 1.62986 / 38.81 |
| [LEICA ELMARIT-R 35mm f/2.8](../../src/lens-data/leica/LeicaElmaritR35mmf28.data.ts) | 10 | Element 6 | `BAF10 (Hoya catalog equivalent; barium flint, production supplier unspecified)` | BAF10 | 1.67340 / 46.90 | 1.67340 / 46.90 |
| [LEICA ELMARIT-R 35mm f/2.8](../../src/lens-data/leica/LeicaElmaritR35mmf28.data.ts) | 11 | Element 7 | `N-LAK9 (Schott catalog equivalent; lanthanum crown, production supplier unspecified)` | N-LAK9 | 1.69400 / 54.60 | 1.69401 / 54.48 |
| [LEICA MACRO-ELMAR-M 90mm f/4](../../src/lens-data/leica/LeicaMacroElmarM90mmf4.data.ts) | 1 | Element 1 | `N-LAK21 (coordinate-compatible spectral proxy; supplier unconfirmed)` | N-LAK21 | 1.64304 / 59.85 | 1.64304 / 59.86 |
| [LEICA MACRO-ELMAR-M 90mm f/4](../../src/lens-data/leica/LeicaMacroElmarM90mmf4.data.ts) | 3 | Element 2 | `N-LAK21 (coordinate-compatible spectral proxy; supplier unconfirmed)` | N-LAK21 | 1.64304 / 59.85 | 1.64304 / 59.86 |
| [LEICA MACRO-ELMAR-M 90mm f/4](../../src/lens-data/leica/LeicaMacroElmarM90mmf4.data.ts) | 5 | Element 3 | `LAFN7 (coordinate-compatible spectral proxy; supplier unconfirmed)` | LAFN7 | 1.75458 / 34.72 | 1.75458 / 34.72 |
| [LEICA MACRO-ELMAR-M 90mm f/4](../../src/lens-data/leica/LeicaMacroElmarM90mmf4.data.ts) | 7 | Element 4 | `SF56A (coordinate-compatible spectral proxy; supplier unconfirmed)` | SF56A | 1.79180 / 25.87 | 1.79180 / 25.87 |
| [LEICA MACRO-ELMARIT-R 60mm f/2.8](../../src/lens-data/leica/LeicaMacroElmaritR60mmf28.data.ts) | 1 | Element 1 | `N-LAF2 (Schott catalog equivalent; patent vendor not named)` | N-LAF2 | 1.74795 / 44.50 | 1.74791 / 44.57 |
| [LEICA MACRO-ELMARIT-R 60mm f/2.8](../../src/lens-data/leica/LeicaMacroElmaritR60mmf28.data.ts) | 4 | Element 3 | `SF5 (Schott catalog equivalent; patent vendor not named)` | SF5 | 1.67764 / 32.00 | 1.67764 / 31.97 |
| [LEICA MACRO-ELMARIT-R 60mm f/2.8](../../src/lens-data/leica/LeicaMacroElmaritR60mmf28.data.ts) | 8 | Element 5 | `BACD16 / S-BSM16 class (e-line catalog match; patent vendor not named)` | S-BSM16 | 1.62287 / 60.10 | 1.62286 / 60.03 |
| [LEICA MACRO-ELMARIT-R 60mm f/2.8](../../src/lens-data/leica/LeicaMacroElmaritR60mmf28.data.ts) | 10 | Element 6 | `BACD4 class (e-line catalog match; patent vendor not named)` | BACD4 | 1.61521 / 58.40 | 1.61521 / 58.31 |
| [LEICA SUMMICRON-C 40mm f/2](../../src/lens-data/leica/LeicaSummicronC40mmf2.data.ts) | 4 | Element 3 | `SF56A (coordinate-compatible spectral proxy; supplier unconfirmed)` | SF56A | 1.79180 / 25.87 | 1.79180 / 25.87 |
| [LEICA SUMMICRON-C 40mm f/2](../../src/lens-data/leica/LeicaSummicronC40mmf2.data.ts) | 6 | Element 4 | `S-TIM6 (coordinate-compatible spectral proxy; supplier unconfirmed)` | S-TIM6 | 1.64062 / 35.09 | 1.64061 / 35.13 |
| [LEICA SUMMICRON-C 40mm f/2](../../src/lens-data/leica/LeicaSummicronC40mmf2.data.ts) | 9 | Element 6 | `N-LAK21 (coordinate-compatible spectral proxy; supplier unconfirmed)` | N-LAK21 | 1.64304 / 59.85 | 1.64304 / 59.86 |
| [LEICA SUMMICRON-R 50mm f/2](../../src/lens-data/leica/LeicaSummicronR50mmf2.data.ts) | 1 | Element 1 | `SF10 (Schott; patent ne=1.73430, ve=28.19 stored as nd/vd)` | SF10 | 1.73430 / 28.19 | 1.73430 / 28.19 |
| [LEICA SUMMICRON-R 50mm f/2](../../src/lens-data/leica/LeicaSummicronR50mmf2.data.ts) | 3 | Element 2 | `ZBaF17/BaSF6 class; J-BASF6 catalog e-line spectral proxy (production supplier unspecified)` | J-BASF6 | 1.67133 / 41.64 | 1.67133 / 41.60 |
| [LEICA SUMMICRON-R 50mm f/2](../../src/lens-data/leica/LeicaSummicronR50mmf2.data.ts) | 4 | Element 3 | `SF11 (Schott; patent ne=1.79190, ve=25.55 stored as nd/vd)` | SF11 | 1.79190 / 25.55 | 1.79190 / 25.55 |
| [LEICA SUMMICRON-R 50mm f/2](../../src/lens-data/leica/LeicaSummicronR50mmf2.data.ts) | 7 | Element 4 | `SF2 (Schott; patent ne=1.65222, ve=33.60 stored as nd/vd)` | SF2 | 1.65222 / 33.60 | 1.65222 / 33.60 |
| [LEICA SUMMICRON-R 50mm f/2](../../src/lens-data/leica/LeicaSummicronR50mmf2.data.ts) | 8 | Element 5 | `LAFN21 (Schott catalog equivalent; patent ne=1.79227, νe=47.15; production supplier unspecified)` | LAFN21 | 1.79227 / 47.15 | 1.79226 / 47.23 |
| [LEICA SUMMICRON-R 50mm f/2](../../src/lens-data/leica/LeicaSummicronR50mmf2.data.ts) | 10 | Element 6 | `LAFN21 (Schott catalog equivalent; patent ne=1.79227, νe=47.15; production supplier unspecified)` | LAFN21 | 1.79227 / 47.15 | 1.79226 / 47.23 |
| [LEICA SUMMICRON-M 50mm f/2](../../src/lens-data/leica/LeicaSummicronV550mmf2.data.ts) | 1 | Element 1 | `LAFN21 (Schott catalog equivalent; lanthanum flint, e-line coordinates ne 1.79226 / νe 47.23; supplier unconfirmed)` | LAFN21 | 1.79227 / 47.15 | 1.79226 / 47.23 |
| [LEICA SUMMICRON-M 50mm f/2](../../src/lens-data/leica/LeicaSummicronV550mmf2.data.ts) | 3 | Element 2 | `J-BASF6 (Hikari; BaSF6-class barium flint, exact e-line coordinates ne 1.67133 / νe 41.60; supplier unconfirmed)` | J-BASF6 | 1.67133 / 41.64 | 1.67133 / 41.60 |
| [LEICA SUMMICRON-M 50mm f/2](../../src/lens-data/leica/LeicaSummicronV550mmf2.data.ts) | 4 | Element 3 | `SF10 (Schott; exact e-line coordinates ne 1.73430 / νe 28.19; supplier unconfirmed)` | SF10 | 1.73430 / 28.19 | 1.73430 / 28.19 |
| [LEICA SUMMICRON-M 50mm f/2](../../src/lens-data/leica/LeicaSummicronV550mmf2.data.ts) | 7 | Element 4 | `E-F1 (Hoya; F1-class flint, exact e-line coordinates ne 1.63003 / νe 35.48; supplier unconfirmed)` | E-F1 | 1.63003 / 35.45 | 1.63003 / 35.48 |
| [LEICA SUMMICRON-M 50mm f/2](../../src/lens-data/leica/LeicaSummicronV550mmf2.data.ts) | 8 | Element 5 | `LAF3 (Hoya; LaF3-class lanthanum flint, exact e-line coordinates ne 1.72056 / νe 47.73; supplier unconfirmed). Same glass as L6.` | LAF3 | 1.72055 / 47.69 | 1.72056 / 47.73 |
| [LEICA SUMMICRON-M 50mm f/2](../../src/lens-data/leica/LeicaSummicronV550mmf2.data.ts) | 10 | Element 6 | `LAF3 (Hoya; LaF3-class lanthanum flint, exact e-line coordinates ne 1.72056 / νe 47.73; supplier unconfirmed). Same glass as L5.` | LAF3 | 1.72055 / 47.69 | 1.72056 / 47.73 |
| [LEICA SUMMILUX-M 35mm f/1.4](../../src/lens-data/leica/LeicaSummilux35mmf14.data.ts) | 1 | Element 1 | `LAC10 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | LAC10 | 1.72341 / 50.10 | 1.72341 / 50.10 |
| [LEICA SUMMILUX-M 35mm f/1.4](../../src/lens-data/leica/LeicaSummilux35mmf14.data.ts) | 3 | Element 2 | `TAF4 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | TAF4 | 1.78990 / 48.00 | 1.79195 / 47.26 |
| [LEICA SUMMILUX-M 35mm f/1.4](../../src/lens-data/leica/LeicaSummilux35mmf14.data.ts) | 4 | Element 3 | `SF15 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | SF15 | 1.70444 / 29.84 | 1.70445 / 29.82 |
| [LEICA SUMMILUX-M 35mm f/1.4](../../src/lens-data/leica/LeicaSummilux35mmf14.data.ts) | 6 | Element 4 | `TAF4 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | TAF4 | 1.78990 / 48.00 | 1.79195 / 47.26 |
| [LEICA SUMMILUX-M 35mm f/1.4](../../src/lens-data/leica/LeicaSummilux35mmf14.data.ts) | 8 | Element 5 | `SF4 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | SF4 | 1.76167 / 27.34 | 1.76167 / 27.37 |
| [LEICA SUMMILUX-M 35mm f/1.4](../../src/lens-data/leica/LeicaSummilux35mmf14.data.ts) | 9 | Element 6 | `TAF4 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | TAF4 | 1.78990 / 48.00 | 1.79195 / 47.26 |
| [LEICA SUMMILUX-M 35mm f/1.4](../../src/lens-data/leica/LeicaSummilux35mmf14.data.ts) | 11 | Element 7 | `S-LAM3 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)` | S-LAM3 | 1.72056 / 47.69 | 1.72056 / 47.64 |
| [LEICA SUMMILUX-M 35mm f/1.4 ASPHERICAL](../../src/lens-data/leica/LeicaSummiluxM35mmf14Aspherical.data.ts) | 1 | Element 1 | `S-FTL10 class (coordinate-compatible spectral proxy; native e 1.503/56.1; supplier/melt unproven)` | S-FTL10 | 1.50300 / 56.10 | 1.50349 / 56.12 |
| [LEICA SUMMILUX-M 35mm f/1.4 ASPHERICAL](../../src/lens-data/leica/LeicaSummiluxM35mmf14Aspherical.data.ts) | 2 | Element 2 | `TAFD10 class (coordinate-compatible spectral proxy; native e 1.82/45.1; supplier/melt unproven)` | TAFD10 | 1.82000 / 45.10 | 1.81986 / 44.29 |
| [LEICA SUMMILUX-M 35mm f/1.4 ASPHERICAL](../../src/lens-data/leica/LeicaSummiluxM35mmf14Aspherical.data.ts) | 4A | Element 3 | `TAFD10 class (coordinate-compatible spectral proxy; native e 1.82/45.1; supplier/melt unproven)` | TAFD10 | 1.82000 / 45.10 | 1.81986 / 44.29 |
| [LEICA SUMMILUX-M 35mm f/1.4 ASPHERICAL](../../src/lens-data/leica/LeicaSummiluxM35mmf14Aspherical.data.ts) | 5 | Element 4 | `N-SF8 class (coordinate-compatible spectral proxy; native e 1.694/31; supplier/melt unproven)` | N-SF8 | 1.69400 / 31.00 | 1.69413 / 31.06 |
| [LEICA SUMMILUX-M 35mm f/1.4 ASPHERICAL](../../src/lens-data/leica/LeicaSummiluxM35mmf14Aspherical.data.ts) | 8 | Element 5 | `N-LAF21 class (coordinate-compatible spectral proxy; native e 1.792/47.2; supplier/melt unproven)` | N-LAF21 | 1.79200 / 47.20 | 1.79195 / 47.25 |
| [LEICA SUMMILUX-M 35mm f/1.4 ASPHERICAL](../../src/lens-data/leica/LeicaSummiluxM35mmf14Aspherical.data.ts) | 10 | Element 6 | `SF2 class (coordinate-compatible spectral proxy; native e 1.652/33.6; supplier/melt unproven)` | SF2 | 1.65200 / 33.60 | 1.65222 / 33.60 |
| [LEICA SUMMILUX-M 35mm f/1.4 ASPHERICAL](../../src/lens-data/leica/LeicaSummiluxM35mmf14Aspherical.data.ts) | 11 | Element 7 | `TAFD10 class (coordinate-compatible spectral proxy; native e 1.82/45.1; supplier/melt unproven)` | TAFD10 | 1.82000 / 45.10 | 1.81986 / 44.29 |
| [LEICA SUMMILUX-M 35mm f/1.4 ASPHERICAL](../../src/lens-data/leica/LeicaSummiluxM35mmf14Aspherical.data.ts) | 13A | Element 8 | `TAFD10 class (coordinate-compatible spectral proxy; native e 1.82/45.1; supplier/melt unproven)` | TAFD10 | 1.82000 / 45.10 | 1.81986 / 44.29 |
| [LEICA SUMMILUX-M 35mm f/1.4 ASPHERICAL](../../src/lens-data/leica/LeicaSummiluxM35mmf14Aspherical.data.ts) | 14 | Element 9 | `F2 class (coordinate-compatible spectral proxy; native e 1.624/36.1; supplier/melt unproven)` | F2 | 1.62400 / 36.10 | 1.62408 / 36.11 |
| [LEICA SUMMILUX-M 50mm f/1.4 I](../../src/lens-data/leica/LeicaSummiluxM50mmf14I.data.ts) | 3 | Element II | `LAK6 class (coordinate-compatible spectral proxy; native e 1.64515/57.8; supplier/melt unproven)` | LAK6 | 1.64515 / 57.80 | 1.64514 / 57.85 |
| [LEICA SUMMILUX-M 50mm f/1.4 I](../../src/lens-data/leica/LeicaSummiluxM50mmf14I.data.ts) | 4 | Element III | `FD8 (Hoya catalog equivalent; dense flint, supplier unconfirmed)` | FD8 | 1.69416 / 30.90 | 1.69416 / 30.93 |
| [LEICA SUMMILUX-M 50mm f/1.4 I](../../src/lens-data/leica/LeicaSummiluxM50mmf14I.data.ts) | 6 | Element IV | `H-ZF39 / S-TIM39 class (supplier unconfirmed)` | H-ZF39 | 1.67158 / 32.90 | 1.67157 / 32.80 |
| [LEICA SUMMILUX-M 50mm f/1.4 I](../../src/lens-data/leica/LeicaSummiluxM50mmf14I.data.ts) | 7 | Element V | `LAF2 / S-LAM2 class (supplier unconfirmed)` | LAF2 | 1.74793 / 44.70 | 1.74794 / 44.63 |
| [LEICA SUMMILUX-M 50mm f/1.4 II](../../src/lens-data/leica/LeicaSummiluxM50mmf14II.data.ts) | 1 | Element 1 | `Equivalent high-index lanthanum-flint class (S-LAH64 / N-LAF21 / J-LASF014; supplier/melt unproven)` | N-LAF21 | 1.79190 / 47.20 | 1.79195 / 47.25 |
| [LEICA SUMMILUX-M 50mm f/1.4 II](../../src/lens-data/leica/LeicaSummiluxM50mmf14II.data.ts) | 3 | Element 2 | `Equivalent high-index lanthanum-flint class (S-LAH64 / N-LAF21 / J-LASF014; supplier/melt unproven)` | N-LAF21 | 1.79190 / 47.20 | 1.79195 / 47.25 |
| [LEICA SUMMILUX-M 50mm f/1.4 II](../../src/lens-data/leica/LeicaSummiluxM50mmf14II.data.ts) | 5 | Element 3 | `SF55 (Schott catalog equivalent; dense flint, supplier/melt unproven)` | SF55 | 1.76850 / 26.80 | 1.76847 / 26.74 |
| [LEICA SUMMILUX-M 50mm f/1.4 II](../../src/lens-data/leica/LeicaSummiluxM50mmf14II.data.ts) | 7 | Element 4 | `Equivalent dense-flint class (S-TIH1 / N-SF1 / J-SF1; supplier/melt unproven)` | S-TIH1 | 1.72310 / 29.30 | 1.72310 / 29.28 |
| [LEICA SUMMILUX-M 50mm f/1.4 II](../../src/lens-data/leica/LeicaSummiluxM50mmf14II.data.ts) | 8 | Element 5 | `Equivalent high-index lanthanum-flint class (S-LAH64 / N-LAF21 / J-LASF014; supplier/melt unproven)` | N-LAF21 | 1.79190 / 47.20 | 1.79195 / 47.25 |
| [LEICA SUMMILUX-M 50mm f/1.4 II](../../src/lens-data/leica/LeicaSummiluxM50mmf14II.data.ts) | 10 | Element 6 | `Equivalent lanthanum-flint class (S-LAM2 / N-LAF2 / J-LAF2; supplier/melt unproven)` | N-LAF2 | 1.74790 / 44.70 | 1.74791 / 44.57 |
| [LEICA SUMMILUX-M 50mm f/1.4 II](../../src/lens-data/leica/LeicaSummiluxM50mmf14II.data.ts) | 11 | Element 7 | `Equivalent lanthanum-flint class (S-LAM3 / J-LAF3; supplier/melt unproven)` | J-LAF3 | 1.72050 / 48.00 | 1.72056 / 47.71 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 1 | Element 1 | `PC3 (HOYA equivalent; PK3 class, supplier unproven)` | PC3 | 1.52736 / 64.31 | 1.52736 / 64.41 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 3 | Element 2 | `N-SK16 class (supplier unproven)` | N-SK16 | 1.62287 / 60.06 | 1.62286 / 60.08 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 5 | Element 3 | `K-LaK11 (SUMITA equivalent; LaK11 class, supplier unproven)` | K-LaK11 | 1.66104 / 57.08 | 1.66104 / 57.02 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 7 | Element 4 | `N-SK16 class (supplier unproven)` | N-SK16 | 1.62287 / 60.06 | 1.62286 / 60.08 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 8 | Element 5 | `FTM8 (OHARA proxy; supplier unproven)` | FTM8 | 1.53530 / 45.67 | 1.53532 / 45.59 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 10 | Element 6 | `H-BaF6 class (supplier unproven)` | H-BaF6 | 1.61114 / 45.92 | 1.61114 / 45.93 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 11 | Element 7 | `S-TIL6 class (supplier unproven)` | S-TIL6 | 1.53430 / 48.66 | 1.53430 / 48.55 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 13 | Element 8 | `FD3 (HOYA equivalent; SF3 class, supplier unproven)` | FD3 | 1.74618 / 27.97 | 1.74619 / 28.03 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 15 | Element 9 | `N-SK16 class (supplier unproven)` | N-SK16 | 1.62287 / 60.06 | 1.62286 / 60.08 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 17 | Element 10 | `N-SK5 (SCHOTT equivalent; supplier unproven)` | N-SK5 | 1.59142 / 61.03 | 1.59142 / 61.02 |
| [LEITZ TELYT 200mm f/4 (Visoflex)](../../src/lens-data/leica/LeicaTelyt200mmf4.data.ts) | 1 | Element 1 | `PCD2 spectral proxy (HOYA; native e-line PSK2-type coordinates; historical supplier unconfirmed)` | PCD2 | 1.57090 / 63.00 | 1.57088 / 62.90 |
| [LEITZ TELYT 200mm f/4 (Visoflex)](../../src/lens-data/leica/LeicaTelyt200mmf4.data.ts) | 3 | Element 2 | `SF10 spectral proxy (Schott; native e-line coordinates; historical supplier unconfirmed)` | SF10 | 1.73430 / 28.10 | 1.73430 / 28.19 |
| [LEITZ TELYT 200mm f/4 (Visoflex)](../../src/lens-data/leica/LeicaTelyt200mmf4.data.ts) | 7 | Element 4 | `K10 spectral proxy (Schott; native e-line coordinates; historical supplier unconfirmed)` | K10 | 1.50350 / 56.30 | 1.50349 / 56.15 |
| [LEICA TELYT-S 800mm f/6.3](../../src/lens-data/leica/LeicaTelytS800mmf63.data.ts) | 3 | Element 3 | `BaK4 (Jenaer Glaswerk Schott & Gen.; modern N-BAK4 coordinate-compatible)` | N-BAK4 | 1.57125 / 55.80 | 1.57125 / 55.70 |
| [LEITZ NOCTILUX 50mm f/1.2](../../src/lens-data/leica/LeitzNoctilux50mmf12.data.ts) | 4 | Element 3 | `SF56A (SCHOTT catalog equivalent; production supplier unspecified)` | SF56A | 1.79200 / 25.90 | 1.79180 / 25.87 |
| [LEITZ NOCTILUX 50mm f/1.2](../../src/lens-data/leica/LeitzNoctilux50mmf12.data.ts) | 9 | Element 6 | `S-LAL9 (OHARA catalog equivalent; production supplier unspecified)` | S-LAL9 | 1.69400 / 54.60 | 1.69401 / 54.59 |
| [NIKON ULTRA-MICRO-NIKKOR 29.5mm f/1.2](../../src/lens-data/nikon/NikonUltraMicroNikkor295mmf12.data.ts) | 1 | Element 1 | `S-TIH13 (OHARA catalog equivalent; production supplier unspecified; patent e-line index stored)` | S-TIH13 | 1.74687 / 27.70 | 1.74705 / 27.57 |
| [NIKON ULTRA-MICRO-NIKKOR 29.5mm f/1.2](../../src/lens-data/nikon/NikonUltraMicroNikkor295mmf12.data.ts) | 9 | Element 6 | `SK15 / S-BSM15 class barium crown (patent e-line index stored)` | S-BSM15 | 1.62598 / 57.90 | 1.62554 / 57.89 |
| [NIKON ULTRA-MICRO-NIKKOR 29.5mm f/1.2](../../src/lens-data/nikon/NikonUltraMicroNikkor295mmf12.data.ts) | 12 | Element 8 | `Calcium fluoride / CaF2 (patent e-line index stored)` | CaF2 | 1.43498 / 94.90 | 1.43494 / 94.46 |
| [NIKON ULTRA-MICRO-NIKKOR 29.5mm f/1.2](../../src/lens-data/nikon/NikonUltraMicroNikkor295mmf12.data.ts) | 14 | Element 9 | `BK7 / S-BSL7 class borosilicate crown (patent e-line index stored)` | S-BSL7 | 1.51871 / 64.10 | 1.51825 / 63.93 |
| [RODENSTOCK GERONAR-WA 90mm f/8](../../src/lens-data/rodenstock/RodenstockGeronarWA90mmf8.data.ts) | 1 | Element 1 | `N-SSK8 (SCHOTT catalog equivalent; production supplier unspecified)` | N-SSK8 | 1.62070 / 49.47 | 1.62068 / 49.54 |
| [RODENSTOCK GERONAR-WA 90mm f/8](../../src/lens-data/rodenstock/RodenstockGeronarWA90mmf8.data.ts) | 3 | Element 2 | `SF56A (SCHOTT catalog equivalent; production supplier unspecified)` | SF56A | 1.79180 / 25.87 | 1.79180 / 25.87 |
| [RODENSTOCK GERONAR-WA 90mm f/8](../../src/lens-data/rodenstock/RodenstockGeronarWA90mmf8.data.ts) | 5 | Element 3 | `SF56A (SCHOTT catalog equivalent; production supplier unspecified)` | SF56A | 1.79180 / 25.87 | 1.79180 / 25.87 |
| [RODENSTOCK GERONAR-WA 90mm f/8](../../src/lens-data/rodenstock/RodenstockGeronarWA90mmf8.data.ts) | 7 | Element 4 | `SSK2 (SUMITA catalog equivalent; production supplier unspecified)` | SSK2 | 1.62510 / 52.86 | 1.62509 / 52.85 |
| [RODENSTOCK GRANDAGON-N 65mm f/4.5](../../src/lens-data/rodenstock/RodenstockGrandagonN65mmf45.data.ts) | 1 | Element 1 | `FK3 class (Schott legacy fluorite crown; patent e-line values)` | FK3 | 1.46620 / 65.56 | 1.46619 / 65.57 |
| [RODENSTOCK GRANDAGON-N 65mm f/4.5](../../src/lens-data/rodenstock/RodenstockGrandagonN65mmf45.data.ts) | 3 | Element 2 | `SF5 (Schott; patent ne=1.6776, ve=31.97 stored as nd/vd)` | SF5 | 1.67760 / 31.97 | 1.67764 / 31.97 |
| [RODENSTOCK GRANDAGON-N 65mm f/4.5](../../src/lens-data/rodenstock/RodenstockGrandagonN65mmf45.data.ts) | 4 | Element 3 | `SSK2 class (Schott dense special crown; patent e-line values)` | SSK2 | 1.62500 / 52.86 | 1.62509 / 52.85 |
| [RODENSTOCK GRANDAGON-N 65mm f/4.5](../../src/lens-data/rodenstock/RodenstockGrandagonN65mmf45.data.ts) | 8 | Element 6 | `SK3 (SUMITA catalog equivalent; dense crown, production supplier unspecified)` | SK3 | 1.61130 / 58.65 | 1.61128 / 58.62 |
| [RODENSTOCK GRANDAGON-N 65mm f/4.5](../../src/lens-data/rodenstock/RodenstockGrandagonN65mmf45.data.ts) | 11 | Element 8 | `FK5 / N-FK5 class (Schott fluorite crown; patent e-line values)` | N-FK5 | 1.48910 / 70.22 | 1.48914 / 70.23 |
| [RODENSTOCK GRANDAGON-N 75mm f/6.8](../../src/lens-data/rodenstock/RodenstockGrandagonN75mmf68.data.ts) | 1 | Element 1 | `K5 class; K5 catalog e-line spectral proxy (production supplier unspecified)` | K5 | 1.52460 / 59.22 | 1.52458 / 59.39 |
| [RODENSTOCK GRANDAGON-N 75mm f/6.8](../../src/lens-data/rodenstock/RodenstockGrandagonN75mmf68.data.ts) | 3 | Element 2 | `SF53 (Schott catalog equivalent; production supplier unspecified)` | SF53 | 1.73430 / 28.47 | 1.73430 / 28.47 |
| [RODENSTOCK GRANDAGON-N 75mm f/6.8](../../src/lens-data/rodenstock/RodenstockGrandagonN75mmf68.data.ts) | 4 | Element 3 | `BaF8 class; E-BAF8 catalog e-line spectral proxy (production supplier unspecified)` | E-BAF8 | 1.62690 / 46.71 | 1.62689 / 46.76 |
| [RODENSTOCK GRANDAGON-N 75mm f/6.8](../../src/lens-data/rodenstock/RodenstockGrandagonN75mmf68.data.ts) | 6 | Element 4 | `BASF10 (Schott catalog equivalent; production supplier unspecified)` | BASF10 | 1.65410 / 38.86 | 1.65410 / 38.87 |
| [RODENSTOCK GRANDAGON-N 75mm f/6.8](../../src/lens-data/rodenstock/RodenstockGrandagonN75mmf68.data.ts) | 7 | Element 5 | `SF18 class; S-TIH18 catalog e-line spectral proxy (production supplier unspecified)` | S-TIH18 | 1.72730 / 29.02 | 1.72733 / 29.00 |
| [RODENSTOCK GRANDAGON-N 75mm f/6.8](../../src/lens-data/rodenstock/RodenstockGrandagonN75mmf68.data.ts) | 9 | Element 6 | `K5 class; K5 catalog e-line spectral proxy (production supplier unspecified)` | K5 | 1.52460 / 59.22 | 1.52458 / 59.39 |
| [RODENSTOCK SIRONAR 100mm f/5.6 (original convertible)](../../src/lens-data/rodenstock/RodenstockOriginalSironar100mmf56.data.ts) | 1 | Element 1 | `BACD14 (HOYA catalog equivalent; production supplier unspecified)` | BACD14 | 1.60550 / 60.50 | 1.60548 / 60.43 |
| [RODENSTOCK SIRONAR 100mm f/5.6 (original convertible)](../../src/lens-data/rodenstock/RodenstockOriginalSironar100mmf56.data.ts) | 4 | Element 3 | `PC2 (HOYA catalog equivalent; production supplier unspecified)` | PC2 | 1.52010 / 65.00 | 1.52011 / 64.96 |
| [RODENSTOCK SIRONAR 100mm f/5.6 (original convertible)](../../src/lens-data/rodenstock/RodenstockOriginalSironar100mmf56.data.ts) | 6 | Element 4 | `PC2 (HOYA catalog equivalent; production supplier unspecified)` | PC2 | 1.52010 / 65.00 | 1.52011 / 64.96 |
| [RODENSTOCK SIRONAR 100mm f/5.6 (original convertible)](../../src/lens-data/rodenstock/RodenstockOriginalSironar100mmf56.data.ts) | 9 | Element 6 | `BACD14 (HOYA catalog equivalent; production supplier unspecified)` | BACD14 | 1.60550 / 60.50 | 1.60548 / 60.43 |
| [RODENSTOCK SIRONAR-N 100mm f/5.6](../../src/lens-data/rodenstock/RodenstockSironarN100mmf56.data.ts) | 1 | Element 1 | `N-SK14 (SCHOTT; patent e-line values stored)` | N-SK14 | 1.60550 / 60.35 | 1.60548 / 60.34 |
| [RODENSTOCK SIRONAR-N 100mm f/5.6](../../src/lens-data/rodenstock/RodenstockSironarN100mmf56.data.ts) | 4 | Element 3 | `N-BK7 (SCHOTT; patent e-line values stored)` | N-BK7 | 1.51870 / 63.96 | 1.51872 / 63.96 |
| [RODENSTOCK SIRONAR-N 100mm f/5.6](../../src/lens-data/rodenstock/RodenstockSironarN100mmf56.data.ts) | 6 | Element 4 | `N-BK7 (SCHOTT; patent e-line values stored)` | N-BK7 | 1.51870 / 63.96 | 1.51872 / 63.96 |
| [RODENSTOCK SIRONAR-N 100mm f/5.6](../../src/lens-data/rodenstock/RodenstockSironarN100mmf56.data.ts) | 9 | Element 6 | `N-SK14 (SCHOTT; patent e-line values stored)` | N-SK14 | 1.60550 / 60.35 | 1.60548 / 60.34 |
| [SAMYANG AF 35mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF35mmf28FE.data.ts) | 1 | Element 1 | `E-FD10 (HOYA; catalog ne 1.73432, vd 28.32 as printed; supplier unconfirmed)` | E-FD10 | 1.73432 / 28.32 | 1.73432 / 28.10 |
| [SAMYANG AF 35mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF35mmf28FE.data.ts) | 6 | Element 3 | `E-F2 (HOYA; catalog ne 1.62408, vd 36.30 as printed; supplier unconfirmed)` | E-F2 | 1.62408 / 36.30 | 1.62408 / 36.04 |
| [SAMYANG AF 35mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF35mmf28FE.data.ts) | 8 | Element 4 | `E-FDS1 (HOYA; catalog ne 1.93323, vd 20.88 as printed; supplier unconfirmed)` | E-FDS1 | 1.93323 / 20.88 | 1.93323 / 20.71 |
| [SAMYANG AF 35mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF35mmf28FE.data.ts) | 10 | Element 5 | `TAFD5F (HOYA; catalog ne 1.83945, vd 42.72 as printed; supplier unconfirmed)` | TAFD5F | 1.83945 / 42.72 | 1.83945 / 42.47 |
| [SAMYANG AF 35mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF35mmf28FE.data.ts) | 11 | Element 6 | `E-FD2 (HOYA; catalog ne 1.65222, vd 33.84 as printed; supplier unconfirmed)` | E-FD2 | 1.65222 / 33.84 | 1.65222 / 33.58 |
| [SCHNEIDER-KREUZNACH PA-CURTAGON-R 35mm f/4](../../src/lens-data/schneider-kreuznach/LeicaPACurtagonR35mmf4.data.ts) | 1 | Element 1 | `N-SK16 spectral proxy (Schott; native e-line dense-crown coordinates; supplier unconfirmed)` | N-SK16 | 1.62287 / 60.06 | 1.62286 / 60.08 |
| [SCHNEIDER-KREUZNACH PA-CURTAGON-R 35mm f/4](../../src/lens-data/schneider-kreuznach/LeicaPACurtagonR35mmf4.data.ts) | 3 | Element 2 | `N-BK7 spectral proxy (Schott; native e-line borosilicate-crown coordinates; supplier unconfirmed)` | N-BK7 | 1.51871 / 63.96 | 1.51872 / 63.96 |
| [SCHNEIDER-KREUZNACH PA-CURTAGON-R 35mm f/4](../../src/lens-data/schneider-kreuznach/LeicaPACurtagonR35mmf4.data.ts) | 5 | Element 3 | `BASF52 spectral proxy (Schott; native e-line barium dense-flint coordinates; supplier unconfirmed)` | BASF52 | 1.70586 / 40.87 | 1.70587 / 40.76 |
| [SCHNEIDER-KREUZNACH PA-CURTAGON-R 35mm f/4](../../src/lens-data/schneider-kreuznach/LeicaPACurtagonR35mmf4.data.ts) | 7 | Element 4 | `BASF13 spectral proxy (Schott; native e-line barium dense-flint coordinates; supplier unconfirmed)` | BASF13 | 1.70189 / 38.38 | 1.70190 / 38.29 |
| [SCHNEIDER-KREUZNACH PA-CURTAGON-R 35mm f/4](../../src/lens-data/schneider-kreuznach/LeicaPACurtagonR35mmf4.data.ts) | 9 | Element 5 | `BAFD14 spectral proxy (HOYA; native e-line BaSF14-type coordinates; supplier unconfirmed)` | BAFD14 | 1.70442 / 34.67 | 1.70442 / 34.66 |
| [SCHNEIDER-KREUZNACH PA-CURTAGON-R 35mm f/4](../../src/lens-data/schneider-kreuznach/LeicaPACurtagonR35mmf4.data.ts) | 10 | Element 6 | `N-SK16 spectral proxy (Schott; native e-line dense-crown coordinates; supplier unconfirmed)` | N-SK16 | 1.62287 / 60.06 | 1.62286 / 60.08 |
| [SCHNEIDER-KREUZNACH PA-CURTAGON-R 35mm f/4](../../src/lens-data/schneider-kreuznach/LeicaPACurtagonR35mmf4.data.ts) | 12 | Element 7 | `LAC13 spectral proxy (HOYA; native e-line lanthanum-crown coordinates; supplier unconfirmed)` | LAC13 | 1.69660 / 53.18 | 1.69660 / 53.12 |
| [SCHNEIDER-KREUZNACH SUPER-SYMMAR XL 110mm f/5.6 ASPHERIC](../../src/lens-data/schneider-kreuznach/SchneiderSuperSymmarXL110mmf56.data.ts) | 3 | Element 2 | `N-LAK33B (Schott; patent ne=1.75844, ve=52.09 stored as nd/vd)` | N-LAK33B | 1.75844 / 52.09 | 1.75844 / 52.07 |
| [SCHNEIDER-KREUZNACH SUPER-SYMMAR XL 110mm f/5.6 ASPHERIC](../../src/lens-data/schneider-kreuznach/SchneiderSuperSymmarXL110mmf56.data.ts) | 5 | Element 3 | `N-LAK33B (Schott; patent ne=1.75844, ve=52.09 stored as nd/vd)` | N-LAK33B | 1.75844 / 52.09 | 1.75844 / 52.07 |
| [SCHNEIDER-KREUZNACH SUPER-SYMMAR XL 110mm f/5.6 ASPHERIC](../../src/lens-data/schneider-kreuznach/SchneiderSuperSymmarXL110mmf56.data.ts) | 7 | Element 4 | `N-SK5 (Schott; patent ne=1.59142, ve=61.03 stored as nd/vd)` | N-SK5 | 1.59142 / 61.03 | 1.59142 / 61.02 |
| [SCHNEIDER-KREUZNACH SUPER-SYMMAR XL 110mm f/5.6 ASPHERIC](../../src/lens-data/schneider-kreuznach/SchneiderSuperSymmarXL110mmf56.data.ts) | 8 | Element 5 | `F2 (Schott; patent ne=1.62408, ve=36.12 stored as nd/vd)` | F2 | 1.62408 / 36.12 | 1.62408 / 36.11 |
| [SCHNEIDER-KREUZNACH SUPER-SYMMAR XL 110mm f/5.6 ASPHERIC](../../src/lens-data/schneider-kreuznach/SchneiderSuperSymmarXL110mmf56.data.ts) | 10 | Element 6 | `K10 (Schott; patent ne=1.50349, ve=56.13 stored as nd/vd)` | K10 | 1.50349 / 56.13 | 1.50349 / 56.15 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 1 | Element 1 | `N-LAK21 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAK21 | 1.64300 / 59.90 | 1.64304 / 59.86 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 3 | Element 2 | `N-LAK21 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAK21 | 1.64300 / 59.90 | 1.64304 / 59.86 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 5 | Element 3 | `N-SF8 — native e-line compatible spectral proxy (supplier unresolved)` | N-SF8 | 1.69400 / 31.00 | 1.69413 / 31.06 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 7 | Element 4 | `LAC12 — native e-line compatible spectral proxy (supplier unresolved)` | LAC12 | 1.68000 / 54.90 | 1.68081 / 55.27 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 8 | Element 5 | `S-TIH23 — native e-line compatible spectral proxy (supplier unresolved)` | S-TIH23 | 1.79100 / 25.90 | 1.79173 / 26.08 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 10 | Element 6 | `N-LAK21 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAK21 | 1.64300 / 59.90 | 1.64304 / 59.86 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 12 | Element 7 | `N-LAK21 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAK21 | 1.64300 / 59.90 | 1.64304 / 59.86 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 14 | Element 8 | `N-LAK21 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAK21 | 1.64300 / 59.90 | 1.64304 / 59.86 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 16 | Element 9 | `N-LAF21 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAF21 | 1.79200 / 47.20 | 1.79195 / 47.25 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 18 | Element 10 | `SF4 — native e-line compatible spectral proxy (supplier unresolved)` | SF4 | 1.76100 / 27.40 | 1.76167 / 27.37 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 19 | Element 11 | `N-LAK8 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAK8 | 1.71600 / 53.60 | 1.71616 / 53.61 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 20 | Element 12 | `SF1 — native e-line compatible spectral proxy (supplier unresolved)` | SF1 | 1.72300 / 29.30 | 1.72310 / 29.29 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 22 | Element 13 | `N-LAK8 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAK8 | 1.71600 / 53.60 | 1.71616 / 53.61 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 23 | Element 14 | `S-TIH18 — native e-line compatible spectral proxy (supplier unresolved)` | S-TIH18 | 1.72700 / 29.00 | 1.72733 / 29.00 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 25 | Element 15 | `K10 — native e-line compatible spectral proxy (supplier unresolved)` | K10 | 1.50300 / 56.20 | 1.50349 / 56.15 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 27 | Element 16 | `K10 — native e-line compatible spectral proxy (supplier unresolved)` | K10 | 1.50300 / 56.20 | 1.50349 / 56.15 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 29 | Element 17 | `BSC3 — native e-line compatible spectral proxy (supplier unresolved)` | BSC3 | 1.49900 / 66.80 | 1.50014 / 64.97 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 30 | Element 18 | `SF4 — native e-line compatible spectral proxy (supplier unresolved)` | SF4 | 1.76100 / 27.40 | 1.76167 / 27.37 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 32 | Element 19 | `SF4 — native e-line compatible spectral proxy (supplier unresolved)` | SF4 | 1.76100 / 27.40 | 1.76167 / 27.37 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 33 | Element 20 | `SF53 — native e-line compatible spectral proxy (supplier unresolved)` | SF53 | 1.73400 / 28.50 | 1.73430 / 28.47 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 35 | Element 21 | `SF4 — native e-line compatible spectral proxy (supplier unresolved)` | SF4 | 1.76100 / 27.40 | 1.76167 / 27.37 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 36 | Element 22 | `N-LAF21 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAF21 | 1.79200 / 47.20 | 1.79195 / 47.25 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 38 | Element 23 | `N-LAF21 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAF21 | 1.79200 / 47.20 | 1.79195 / 47.25 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 40 | Element 24 | `N-FK5 — native e-line compatible spectral proxy (supplier unresolved)` | N-FK5 | 1.48900 / 70.20 | 1.48914 / 70.23 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 42 | Element 25 | `N-FK5 — native e-line compatible spectral proxy (supplier unresolved)` | N-FK5 | 1.48900 / 70.20 | 1.48914 / 70.23 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 43 | Element 26 | `N-SF8 — native e-line compatible spectral proxy (supplier unresolved)` | N-SF8 | 1.69400 / 31.00 | 1.69413 / 31.06 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 45 | Element 27 | `N-FK5 — native e-line compatible spectral proxy (supplier unresolved)` | N-FK5 | 1.48900 / 70.20 | 1.48914 / 70.23 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 47 | Element 28 | `N-LAF21 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAF21 | 1.79200 / 47.20 | 1.79195 / 47.25 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 49 | Element 29 | `N-LAF21 — native e-line compatible spectral proxy (supplier unresolved)` | N-LAF21 | 1.79200 / 47.20 | 1.79195 / 47.25 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 50 | Element 30 | `N-FK5 — native e-line compatible spectral proxy (supplier unresolved)` | N-FK5 | 1.48900 / 70.20 | 1.48914 / 70.23 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 52 | Element 31 | `N-FK5 — native e-line compatible spectral proxy (supplier unresolved)` | N-FK5 | 1.48900 / 70.20 | 1.48914 / 70.23 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 1A | Front negative XA element | `M-BACD12 (HOYA; catalog ne 1.58547 as printed, vd 59.46 printed as 59.5; supplier unconfirmed)` | M-BACD12 | 1.58547 / 59.50 | 1.58547 / 59.22 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 3 | Second negative meniscus | `TAC8 (HOYA; catalog ne 1.73234 as printed, vd 54.67 printed as 54.7; supplier unconfirmed)` | TAC8 | 1.73234 / 54.70 | 1.73234 / 54.45 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 5 | Front ED negative element | `FCD515 (HOYA; catalog ne 1.59489 as printed, vd 68.62 printed as 68.6; supplier unconfirmed)` | FCD515 | 1.59489 / 68.60 | 1.59489 / 68.25 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 7 | Positive contact partner | `E-FD8 (HOYA; catalog ne 1.69415 for the printed 1.69416, vd 31.16 printed as 31.2; supplier unconfirmed)` | E-FD8 | 1.69416 / 31.20 | 1.69415 / 30.92 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 9 | LN front element | `TAFD25 (HOYA; catalog ne 1.91048 as printed, vd 31.32 printed as 31.3; supplier unconfirmed)` | TAFD25 | 1.91048 / 31.30 | 1.91048 / 31.08 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 10 | LN rear element | `NBFD29 (HOYA; catalog ne 1.77660 as printed, vd 29.74 printed as 29.7; supplier unconfirmed)` | NBFD29 | 1.77660 / 29.70 | 1.77660 / 29.53 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 12A | Positive XA element LP | `M-TAF101 (HOYA; catalog ne 1.77173 as printed, vd 49.24 printed as 49.2; supplier unconfirmed)` | M-TAF101 | 1.77173 / 49.20 | 1.77173 / 49.00 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 15 | Super-ED focus-group opener | `FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 printed as 95.1; supplier unconfirmed)` | FCD100 | 1.43810 / 95.10 | 1.43810 / 94.66 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 17 | ED doublet crown | `FCD1 (HOYA; catalog ne 1.49845 as printed, vd 81.61 printed as 81.6; supplier unconfirmed)` | FCD1 | 1.49845 / 81.60 | 1.49845 / 81.20 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 18 | Rear doublet flint | `NBFD25 (HOYA; catalog ne 1.86252 as printed, vd 25.15 printed as 25.2; supplier unconfirmed)` | NBFD25 | 1.86252 / 25.20 | 1.86252 / 24.97 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 20 | High-index relay positive | `E-FDS1 (HOYA; catalog ne 1.93323 as printed, vd 20.88 printed as 20.9; supplier unconfirmed)` | E-FDS1 | 1.93323 / 20.90 | 1.93323 / 20.71 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 22 | Negative Petzval element | `NBFD25 (HOYA; catalog ne 1.86252 as printed, vd 25.15 printed as 25.2; supplier unconfirmed)` | NBFD25 | 1.86252 / 25.20 | 1.86252 / 24.97 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 24A | Rear aspherical negative element | `M-TAFD305 (HOYA; catalog ne 1.85639 as printed, vd 40.10 printed as 40.1; supplier unconfirmed)` | M-TAFD305 | 1.85639 / 40.10 | 1.85639 / 39.86 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 26 | Rear field/telecentricity corrector | `PCD40 (HOYA; catalog ne 1.62228 as printed, vd 63.88 printed as 63.9; supplier unconfirmed)` | PCD40 | 1.62228 / 63.90 | 1.62228 / 63.58 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 1 | Element 1 | `FDS18 (HOYA; catalog ne 1.95825 as printed, vd 17.98 for the printed 18.0; supplier unconfirmed)` | FDS18 | 1.95825 / 18.00 | 1.95825 / 17.84 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 2 | Element 2 | `FCD515 (HOYA; catalog ne 1.59489 as printed, vd 68.62 for the printed 68.6; supplier unconfirmed)` | FCD515 | 1.59489 / 68.60 | 1.59489 / 68.25 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 4 | Element 3 | `PCD51 (HOYA; catalog ne 1.59561 as printed, vd 67.00 for the printed 67.0; supplier unconfirmed)` | PCD51 | 1.59561 / 67.00 | 1.59561 / 66.75 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 8 | Element 5 | `NBFD29 (HOYA; catalog ne 1.77660 as printed, vd 29.74 for the printed 29.7; supplier unconfirmed)` | NBFD29 | 1.77660 / 29.70 | 1.77660 / 29.53 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 9 | Element 6 | `FDS24 (HOYA; catalog ne 1.93024 as printed, vd 23.96 for the printed 24.0; supplier unconfirmed)` | FDS24 | 1.93024 / 24.00 | 1.93024 / 23.77 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 11 | Element 7 | `LAC14 (HOYA; catalog ne 1.69980 as printed, vd 55.46 for the printed 55.5; supplier unconfirmed)` | LAC14 | 1.69980 / 55.50 | 1.69980 / 55.25 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 14A | Element 8 | `Q-LASFH58S (HIKARI moulding glass; catalog ne 1.85612 as printed, vd 40.12 for the printed 40.1; supplier unconfirmed)` | Q-LASFH58S | 1.85612 / 40.10 | 1.85612 / 39.88 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 16 | Element 9 | `FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 for the printed 95.1; supplier unconfirmed)` | FCD100 | 1.43810 / 95.10 | 1.43810 / 94.66 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 17 | Element 10 | `BAC4 (HOYA; catalog ne 1.57125 as printed, vd 56.04 for the printed 56.0; supplier unconfirmed)` | BAC4 | 1.57125 / 56.00 | 1.57125 / 55.78 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 19 | Element 11 | `TAFD55 (HOYA; catalog ne 2.00912 as printed, vd 29.13 for the printed 29.1; supplier unconfirmed)` | TAFD55 | 2.00912 / 29.10 | 2.00912 / 28.92 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 20 | Element 12 | `FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 for the printed 95.1; supplier unconfirmed)` | FCD100 | 1.43810 / 95.10 | 1.43810 / 94.66 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 22 | Element 13 | `FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 for the printed 95.1; supplier unconfirmed)` | FCD100 | 1.43810 / 95.10 | 1.43810 / 94.66 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 23 | Element 14 | `NBFD25 (HOYA; catalog ne 1.86252 as printed, vd 25.15 for the printed 25.2; supplier unconfirmed)` | NBFD25 | 1.86252 / 25.20 | 1.86252 / 24.97 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 25A | Element 15 | `Q-LASFH58S (HIKARI moulding glass; catalog ne 1.85612 as printed, vd 40.12 for the printed 40.1; supplier unconfirmed)` | Q-LASFH58S | 1.85612 / 40.10 | 1.85612 / 39.88 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 29A | Element 17 | `Q-PSKH4S (HIKARI moulding glass; catalog ne 1.59456 as printed, vd 66.92 for the printed 66.9; supplier unconfirmed)` | Q-PSKH4S | 1.59456 / 66.90 | 1.59456 / 66.68 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 31 | Element 18 | `FDS16-W (HOYA; catalog ne 2.00009 as printed, vd 16.48 for the printed 16.5; supplier unconfirmed)` | FDS16-W | 2.00009 / 16.50 | 2.00009 / 16.35 |
| [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 32 | Element 19 | `NBFD25 (HOYA; catalog ne 1.86252 as printed, vd 25.15 for the printed 25.2; supplier unconfirmed)` | NBFD25 | 1.86252 / 25.20 | 1.86252 / 24.97 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 1 | Element L11 | `S-NBH51 (OHARA; catalog ne 1.75453 as printed, vd 35.33 for the printed 35.3; supplier unconfirmed)` | S-NBH51 | 1.75453 / 35.30 | 1.75453 / 35.10 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 3 | Element L12 | `FCD1 (HOYA; catalog ne 1.49845 as printed, vd 81.61 for the printed 81.6; supplier unconfirmed)` | FCD1 | 1.49845 / 81.60 | 1.49845 / 81.20 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 5 | Element L13 | `FCD1 (HOYA; catalog ne 1.49845 as printed, vd 81.61 for the printed 81.6; supplier unconfirmed)` | FCD1 | 1.49845 / 81.60 | 1.49845 / 81.20 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 7 | Element L21 | `E-CF6 (HOYA; catalog ne 1.51978 as printed, vd 52.15 for the printed 52.1; supplier unconfirmed)` | E-CF6 | 1.51978 / 52.10 | 1.51978 / 51.85 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 8 | Element L22 | `TAFD45 (HOYA; catalog ne 1.96073 as printed, vd 32.32 for the printed 32.3; supplier unconfirmed)` | TAFD45 | 1.96073 / 32.30 | 1.96073 / 32.08 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 10 | Element L23 | `S-LAH96 (OHARA; catalog ne 1.76760 as printed, vd 48.49 for the printed 48.5; supplier unconfirmed)` | S-LAH96 | 1.76760 / 48.50 | 1.76760 / 48.21 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 12 | Element L24 | `TAC8 (HOYA; catalog ne 1.73234 as printed, vd 54.67 for the printed 54.7; supplier unconfirmed)` | TAC8 | 1.73234 / 54.70 | 1.73234 / 54.45 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 13 | Element L25 | `FDS24 (HOYA; catalog ne 1.93024 as printed, vd 23.96 for the printed 24.0; supplier unconfirmed)` | FDS24 | 1.93024 / 24.00 | 1.93024 / 23.77 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 16 | Element L31 | `S-LAH96 (OHARA; catalog ne 1.76760 as printed, vd 48.49 for the printed 48.5; supplier unconfirmed)` | S-LAH96 | 1.76760 / 48.50 | 1.76760 / 48.21 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 17 | Element L32 | `TAFD35 (HOYA; catalog ne 1.91695 as printed, vd 35.25 for the printed 35.2; supplier unconfirmed)` | TAFD35 | 1.91695 / 35.20 | 1.91695 / 35.01 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 19 | Element L41 | `TAF5 (HOYA; catalog ne 1.82017 as printed, vd 46.57 for the printed 46.6; supplier unconfirmed)` | TAF5 | 1.82017 / 46.60 | 1.82017 / 46.32 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 21 | Element L42 | `FCD705 (HOYA; catalog ne 1.55206 as printed, vd 75.50 for the printed 75.5; supplier unconfirmed)` | FCD705 | 1.55206 / 75.50 | 1.55206 / 75.12 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 23 | Element L51 | `TAFD40 (HOYA; catalog ne 2.00996 as printed, vd 25.46 for the printed 25.5; supplier unconfirmed)` | TAFD40 | 2.00996 / 25.50 | 2.00996 / 25.26 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 24 | Element L52 | `PCD51 (HOYA; catalog ne 1.59561 as printed, vd 67.00 for the printed 67.0; supplier unconfirmed)` | PCD51 | 1.59561 / 67.00 | 1.59561 / 66.75 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 26A | Element L53 | `L-LAH91 (OHARA; catalog ne 1.76821 as printed, vd 49.10 for the printed 49.1; supplier unconfirmed)` | L-LAH91 | 1.76821 / 49.10 | 1.76821 / 48.85 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 28 | Element L61 | `FD225 (HOYA; catalog ne 1.81643 as printed, vd 22.76 for the printed 22.8; supplier unconfirmed)` | FD225 | 1.81643 / 22.80 | 1.81643 / 22.58 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 29 | Element L62 | `TAFD5G (HOYA; catalog ne 1.83945 as printed, vd 42.72 for the printed 42.7; supplier unconfirmed)` | TAFD5G | 1.83945 / 42.70 | 1.83945 / 42.47 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 31 | Element L71 | `S-NBH52V (OHARA; catalog ne 1.67717 as printed, vd 38.26 for the printed 38.3; supplier unconfirmed)` | S-NBH52V | 1.67717 / 38.30 | 1.67717 / 38.01 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 33A | Element L72 | `MC-TAF115 spectral proxy (catalog ne=1.77418 versus source 1.77373; supplier and annealing unconfirmed)` | MC-TAF115 | 1.77373 / 49.40 | 1.77418 / 49.22 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 1 | Element 1 | `NBFD29 (HOYA; catalog ne 1.77660 as printed, vd 29.74 printed as 29.7; supplier unconfirmed)` | NBFD29 | 1.77660 / 29.70 | 1.77660 / 29.53 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 3 | Element 2 | `FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 printed as 95.1; supplier unconfirmed)` | FCD100 | 1.43810 / 95.10 | 1.43810 / 94.66 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 5 | Element 3 | `FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 printed as 95.1; supplier unconfirmed)` | FCD100 | 1.43810 / 95.10 | 1.43810 / 94.66 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 7 | Element 4 | `S-LAH66 (OHARA; catalog ne 1.77621 as printed, vd 49.60 printed as 49.6; supplier unconfirmed)` | S-LAH66 | 1.77621 / 49.60 | 1.77621 / 49.36 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 9 | Element 5 | `FCD1 (HOYA; catalog ne 1.49845 as printed, vd 81.61 printed as 81.6; supplier unconfirmed)` | FCD1 | 1.49845 / 81.60 | 1.49845 / 81.20 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 10 | Element 6 | `S-NBH56 (OHARA; catalog ne 1.86290 as printed, vd 24.80 printed as 24.8; supplier unconfirmed)` | S-NBH56 | 1.86290 / 24.80 | 1.86290 / 24.61 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 12 | Element 7 | `FD110 (HOYA; catalog ne 1.79191 as printed, vd 25.72 printed as 25.7; supplier unconfirmed)` | FD110 | 1.79191 / 25.70 | 1.79191 / 25.51 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 14A | Element 8 | `M-FCD1 (HOYA; catalog ne 1.49856 as printed, vd 81.56 printed as 81.6; supplier unconfirmed)` | M-FCD1 | 1.49856 / 81.60 | 1.49856 / 81.16 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 17 | Element 9 | `S-NBH56 (OHARA; catalog ne 1.86290 as printed, vd 24.80 printed as 24.8; supplier unconfirmed)` | S-NBH56 | 1.86290 / 24.80 | 1.86290 / 24.61 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 19 | Element 10 | `S-NBH56 (OHARA; catalog ne 1.86290 as printed, vd 24.80 printed as 24.8; supplier unconfirmed)` | S-NBH56 | 1.86290 / 24.80 | 1.86290 / 24.61 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 20 | Element 11 | `L-BAL42 (OHARA; catalog ne 1.58547 as printed, vd 59.39 printed as 59.4; supplier unconfirmed)` | L-BAL42 | 1.58547 / 59.40 | 1.58547 / 59.13 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 22A | Element 12 | `L-BAL42 (OHARA; catalog ne 1.58547 as printed, vd 59.39 printed as 59.4; supplier unconfirmed)` | L-BAL42 | 1.58547 / 59.40 | 1.58547 / 59.13 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 24 | Element 13 | `E-FDS1 (HOYA; catalog ne 1.93323 as printed, vd 20.88 printed as 20.9; supplier unconfirmed)` | E-FDS1 | 1.93323 / 20.90 | 1.93323 / 20.71 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 25 | Element 14 | `S-NBH5 (OHARA; catalog ne 1.65803 as printed, vd 39.68 printed as 39.7; supplier unconfirmed)` | S-NBH5 | 1.65803 / 39.70 | 1.65803 / 39.43 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 27 | Element 15 | `S-NBM51 (OHARA; catalog ne 1.61669 as printed, vd 44.27 printed as 44.3; supplier unconfirmed)` | S-NBM51 | 1.61669 / 44.30 | 1.61669 / 44.02 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 29 | Element 16 | `FCD1 (HOYA; catalog ne 1.49845 as printed, vd 81.61 printed as 81.6; supplier unconfirmed)` | FCD1 | 1.49845 / 81.60 | 1.49845 / 81.20 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 31 | Element 17 | `TAFD55 (HOYA; catalog ne 2.00912 as printed, vd 29.13 printed as 29.1; supplier unconfirmed)` | TAFD55 | 2.00912 / 29.10 | 2.00912 / 28.92 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 1A | L11 | `M-TAF101 (HOYA; catalog ne 1.77173, vd 49.24, printed 49.2; supplier unconfirmed)` | M-TAF101 | 1.77173 / 49.20 | 1.77173 / 49.00 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 3 | L12 glass substrate | `TAFD5F (HOYA; catalog ne 1.83945, vd 42.72, printed 42.7; supplier unconfirmed)` | TAFD5F | 1.83945 / 42.70 | 1.83945 / 42.47 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 6 | L13 | `TAF3 (HOYA; catalog ne 1.80831, vd 46.50 as printed; supplier unconfirmed)` | TAF3 | 1.80831 / 46.50 | 1.80831 / 46.26 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 8 | L14 | `TAFD55 (HOYA; catalog ne 2.00912, vd 29.13, printed 29.1; supplier unconfirmed)` | TAFD55 | 2.00912 / 29.10 | 2.00912 / 28.92 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 10 | L21 (OSS) | `BAC4 (HOYA; catalog ne 1.57125, vd 56.04, printed 1.57124 / 56.0; supplier unconfirmed)` | BAC4 | 1.57124 / 56.00 | 1.57125 / 55.78 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 13A | L22 | `M-NBF1 (HOYA; catalog ne 1.74689, vd 49.33, printed 1.74688 / 49.3; supplier unconfirmed)` | M-NBF1 | 1.74688 / 49.30 | 1.74689 / 49.07 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 14 | L23 | `S-FPL51 (OHARA; catalog ne 1.49845, vd 81.546, printed 81.5; supplier unconfirmed)` | S-FPL51 | 1.49845 / 81.50 | 1.49845 / 81.15 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 16A | L31 focus lens | `J-FK5 (HIKARI; catalog ne 1.489145, vd 70.31, printed 1.48914 / 70.3; supplier unconfirmed)` | J-FK5 | 1.48914 / 70.30 | 1.48915 / 70.14 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 18 | L41 | `TAF3 (HOYA; catalog ne 1.80831, vd 46.50 as printed; supplier unconfirmed)` | TAF3 | 1.80831 / 46.50 | 1.80831 / 46.26 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 19 | L42 | `FCD1 (HOYA; catalog ne 1.49845, vd 81.61, printed 81.6; supplier unconfirmed)` | FCD1 | 1.49845 / 81.60 | 1.49845 / 81.20 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 21 | L43 | `FCD1 (HOYA; catalog ne 1.49845, vd 81.61, printed 81.6; supplier unconfirmed)` | FCD1 | 1.49845 / 81.60 | 1.49845 / 81.20 |
| [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 23A | L44 | `M-TAF401 (HOYA; catalog ne 1.77767 as printed, vd 47.17 printed as 47.1; supplier unconfirmed)` | M-TAF401 | 1.77767 / 47.10 | 1.77767 / 46.92 |

## Fully Strict Sellmeier Lenses

| Lens | Elements Sellmeier | Non-air surfaces | Strict Sellmeier surfaces |
|---|---:|---:|---:|
| [CANON EF 200-400mm f/4 L IS USM EXTENDER 1.4× — EXT IN](../../src/lens-data/canon/CanonEF200400mmf4LISUSMExtender14xExtenderIn.data.ts) *(hidden)* | 32/32 | 32 | 32/32 |
| [SCHNEIDER-KREUZNACH TV-VARIOGON 20-600mm f/2.1-6.6](../../src/lens-data/schneider-kreuznach/SchneiderTVVariogon216620600.data.ts) | 31/31 | 31 | 31/31 |
| [OLYMPUS M.ZUIKO DIGITAL ED 150-400mm f/4.5 TC1.25× IS PRO](../../src/lens-data/olympus/OlympusMZuiko150400mmf45TC125ISPROTCIn.data.ts) *(hidden)* | 28/28 | 28 | 28/28 |
| [CANON CINE-SERVO 17-120mm T2.95-3.9 (CN7×17 KAS S/E1)](../../src/lens-data/canon/CanonCINESERVO17120mmT29539EF.data.ts) | 27/27 | 27 | 27/27 |
| [LAOWA 24mm f/14 2× Macro Probe](../../src/lens-data/laowa/Laowa24mmf14Probe.data.ts) | 27/27 | 27 | 27/27 |
| [SIGMA 60-600mm f/4.5-6.3 DG DN OS | Sports](../../src/lens-data/sigma/Sigma60600mmf4563DGDNOS.data.ts) | 27/27 | 27 | 27/27 |
| [FUJIFILM FUJINON GF 32-90mm T3.5 PZ OIS WR](../../src/lens-data/fujifilm/FujifilmGF3290mmT35PZOISWR.data.ts) | 25/25 | 25 | 25/25 |
| [NIKON AF-S NIKKOR 120-300mm f/2.8 E FL ED SR VR](../../src/lens-data/nikon/NikonNikkorAFS120300mmf28.data.ts) | 25/25 | 25 | 25/25 |
| [NIKON AF-S VR ZOOM-NIKKOR 200-400mm f/4 G IF-ED](../../src/lens-data/nikon/NikonAFSVRZoomNikkor200400mmf4GIFED.data.ts) | 25/25 | 25 | 25/25 |
| [SIGMA 60-600mm f/4.5-6.3 DG OS HSM | Sports](../../src/lens-data/sigma/Sigma60600mmf4563DGOSHSM.data.ts) | 25/25 | 25 | 25/25 |
| [CANON EF 200-400mm f/4 L IS USM EXTENDER 1.4×](../../src/lens-data/canon/CanonEF200400mmf4LISUSMExtender14x.data.ts) | 24/24 | 24 | 24/24 |
| [FUJIFILM FUJINON XF 150-600mm f/5.6-8 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmXF150600mmf568RLMOISWR.data.ts) | 24/24 | 24 | 24/24 |
| [SIGMA 150-600mm f/5-6.3 DG OS HSM | Sports](../../src/lens-data/sigma/Sigma150600mmf563DGOSHSMSports.data.ts) | 24/24 | 24 | 24/24 |
| [CANON EF 70-200mm f/2.8 L IS II USM](../../src/lens-data/canon/CanonEF70200mmf28LII.data.ts) | 23/23 | 23 | 23/23 |
| [FUJIFILM FUJINON XF 50-140mm f/2.8 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmXF50140mmf28R.data.ts) | 23/23 | 23 | 23/23 |
| [LEICA APO-VARIO-ELMARIT-SL 90-280mm f/2.8-4](../../src/lens-data/leica/LeicaAPOVarioElmaritSL90280mmf284.data.ts) | 23/23 | 23 | 23/23 |
| [PANASONIC LUMIX S PRO 70-200mm f/4 O.I.S.](../../src/lens-data/panasonic/PanasonicLumixSPro70200mmf4OIS.data.ts) | 23/23 | 23 | 23/23 |
| [SONY FE 600mm f/4 GM OSS (Prototype Design)](../../src/lens-data/sony/SonyFE600mmF4GMOSS.data.ts) | 23/23 | 23 | 23/23 |
| [SONY FE 70-200mm f/2.8 GM OSS](../../src/lens-data/sony/SonyFE70200mmf28G.data.ts) | 23/23 | 23 | 23/23 |
| [TAMRON SP 70-200mm f/2.8 Di VC USD](../../src/lens-data/tamron/TamronSPA00970200mmf28VC.data.ts) | 23/23 | 23 | 23/23 |
| [FUJIFILM FUJINON MKX18-55mm T2.9](../../src/lens-data/fujifilm/FujifilmFujinonMKX1855mmT29.data.ts) | 22/22 | 22 | 22/22 |
| [FUJIFILM FUJINON MKX50-135mm T2.9](../../src/lens-data/fujifilm/FujifilmFujinonMKX50135mmT29.data.ts) | 22/22 | 22 | 22/22 |
| [NIKON AF-S NIKKOR 70-200mm f/2.8 E FL ED VR](../../src/lens-data/nikon/NikonNikkorAFS70200mmf28E.data.ts) | 22/22 | 22 | 22/22 |
| [NIKON AF-S NIKKOR 800mm f/5.6 E FL ED VR](../../src/lens-data/nikon/NikonAFSNikkor800mmf56EFLEDVR.data.ts) | 22/22 | 22 | 22/22 |
| [PANASONIC LUMIX S PRO 70-200mm f/2.8 O.I.S.](../../src/lens-data/panasonic/PanasonicLumixSPro70200mmf28OIS.data.ts) | 22/22 | 22 | 22/22 |
| [SIGMA 100-400mm f/5-6.3 DG DN OS | Contemporary](../../src/lens-data/sigma/Sigma100400mmf563DGDNOSContemporary.data.ts) | 22/22 | 22 | 22/22 |
| [SIGMA APO 50-500mm f/4.5-6.3 DG OS HSM](../../src/lens-data/sigma/SigmaAPO50500mmf4563DGOSHSM.data.ts) | 22/22 | 22 | 22/22 |
| [SONY FE 400mm f/2.8 GM OSS](../../src/lens-data/sony/SonyFE400mmF28GMOSS.data.ts) | 22/22 | 22 | 22/22 |
| [CANON EF 100-400mm f/4.5-5.6 L IS II USM](../../src/lens-data/canon/CanonEF100400mmf4556LISUSMII.data.ts) | 21/21 | 21 | 21/21 |
| [CANON EF 70-200mm f/2.8 L IS USM (Prototype Design)](../../src/lens-data/canon/CanonEF70200mmf28LISUSM.data.ts) | 21/21 | 21 | 21/21 |
| [CANON RF 24-240mm f/4-6.3 IS USM](../../src/lens-data/canon/CanonRF24240mmf463.data.ts) | 21/21 | 21 | 21/21 |
| [CANON RF 24-70mm f/2.8 L IS USM](../../src/lens-data/canon/CanonRF2470f28.data.ts) | 21/21 | 21 | 21/21 |
| [FUJIFILM FUJINON GF 500mm f/5.6 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmFujinonGf500mmf56RLMOISWR.data.ts) | 21/21 | 21 | 21/21 |
| [FUJIFILM FUJINON XF 100-400mm f/4.5-5.6 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmFujinonXf100400mmf4556RLMOISWR.data.ts) | 21/21 | 21 | 21/21 |
| [NIKON AF-S NIKKOR 70-200mm f/2.8 G ED VR II](../../src/lens-data/nikon/NikonAFS70200mmf28GVRII.data.ts) | 21/21 | 21 | 21/21 |
| [NIKON AF-S VR ZOOM-NIKKOR 70-200mm f/2.8 G IF-ED](../../src/lens-data/nikon/NikonAFSVRZoomNikkor70200mmf28GIFED.data.ts) | 21/21 | 21 | 21/21 |
| [NIKON NIKKOR Z 70-200mm f/2.8 VR S](../../src/lens-data/nikon/NikonNikkorZ70200f28.data.ts) | 21/21 | 21 | 21/21 |
| [OLYMPUS M.ZUIKO DIGITAL ED 150-400mm f/4.5 TC1.25× IS PRO](../../src/lens-data/olympus/OlympusMZuiko150400mmf45TC125ISPRO.data.ts) | 21/21 | 21 | 21/21 |
| [SIGMA 100-400mm f/5-6.3 DG OS HSM | Contemporary](../../src/lens-data/sigma/Sigma100400mmf563DGOSHSMContemporary.data.ts) | 21/21 | 21 | 21/21 |
| [SIGMA 15mm f/1.4 DG DN DIAGONAL FISHEYE | Art](../../src/lens-data/sigma/Sigma15mmf14DGDNDiagonalFisheyeArt.data.ts) | 21/21 | 21 | 21/21 |
| [SONY FE 70-200mm f/4 G OSS](../../src/lens-data/sony/SonyFE70200mmf4G.data.ts) | 21/21 | 21 | 21/21 |
| [TAMRON 35-150mm f/2-2.8 Di III VXD (A058)](../../src/lens-data/tamron/TamronA05835150mmf228.data.ts) | 21/21 | 21 | 21/21 |
| [CANON EF 70-200mm f/4 L IS USM](../../src/lens-data/canon/CanonEF70200mmf4LISUSM.data.ts) | 20/20 | 20 | 20/20 |
| [CANON RF 100-500mm f/4.5-7.1 L IS USM](../../src/lens-data/canon/CanonRF100500mmf4571LISUSM.data.ts) | 20/20 | 20 | 20/20 |
| [FUJIFILM FUJINON GF 100-200mm f/5.6 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmGF100200mmf56.data.ts) | 20/20 | 20 | 20/20 |
| [NIKON AF-S NIKKOR 70-200mm f/4 G ED VR](../../src/lens-data/nikon/NikonAFSNikkor70200mmf4GEDVR.data.ts) | 20/20 | 20 | 20/20 |
| [NIKON AF-S NIKKOR 80-400mm f/4.5-5.6 G ED VR](../../src/lens-data/nikon/NikonNikkorAFS80400mmf4556G.data.ts) | 20/20 | 20 | 20/20 |
| [NIKON ZOOM-NIKKOR AUTO 50-300mm f/4.5](../../src/lens-data/nikon/NikonZoomNikkorAuto50300mmf45.data.ts) | 20/20 | 20 | 20/20 |
| [SIGMA 500mm f/5.6 DG DN OS | Sports](../../src/lens-data/sigma/Sigma500mmf56DGDNosSports.data.ts) | 20/20 | 20 | 20/20 |
| [SIGMA 70-200mm f/2.8 DG DN OS | Sports](../../src/lens-data/sigma/Sigma70200mmf28DGDNOS.data.ts) | 20/20 | 20 | 20/20 |
| [SIGMA APO 80-400mm f/4.5-5.6 EX OS](../../src/lens-data/sigma/Sigma80400mmf4556EXOS.data.ts) | 20/20 | 20 | 20/20 |
| [SONY FE 24-70mm f/2.8 GM II](../../src/lens-data/sony/SonyFE2470mmf28GMII.data.ts) | 20/20 | 20 | 20/20 |
| [TAMRON SP 150-600mm f/5-6.3 Di VC USD (A011)](../../src/lens-data/tamron/TamronSPA011150600mmf563VC.data.ts) | 20/20 | 20 | 20/20 |
| [CANON EF 70-300mm f/4-5.6 L IS USM](../../src/lens-data/canon/CanonEF70300mmf4556L.data.ts) | 19/19 | 19 | 19/19 |
| [CANON RF 28-70mm f/2 L USM](../../src/lens-data/canon/CanonRF2870mmf2L.data.ts) | 19/19 | 19 | 19/19 |
| [FUJIFILM FUJINON XF 200mm f/2 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmXF200mmf2R.data.ts) | 19/19 | 19 | 19/19 |
| [NIKON AF-S NIKKOR 200-500mm f/5.6 E ED VR](../../src/lens-data/nikon/NikonNikkorAFS200500mmf56.data.ts) | 19/19 | 19 | 19/19 |
| [NIKON NIKKOR Z 24-200mm f/4-6.3 VR](../../src/lens-data/nikon/NikonNikkorZ24200mmf463VR.data.ts) | 19/19 | 19 | 19/19 |
| [PENTAX HD D FA* 70-200mm f/2.8 ED DC AW](../../src/lens-data/pentax/PentaxDFA70200mmF28EDDCWR.data.ts) | 19/19 | 19 | 19/19 |
| [SIGMA 200mm f/2 DG OS | Sports](../../src/lens-data/sigma/Sigma200mmf2DGOSSports.data.ts) | 19/19 | 19 | 19/19 |
| [SIGMA 24-105mm f/4 DG OS HSM Art](../../src/lens-data/sigma/Sigma24105mmf4DGOSHMA.data.ts) | 19/19 | 19 | 19/19 |
| [SIGMA 24-70mm f/2.8 DG OS HSM | Art](../../src/lens-data/sigma/Sigma2470mmf28DGOSHSMArt.data.ts) | 19/19 | 19 | 19/19 |
| [SIGMA APO MACRO 150mm f/2.8 EX DG OS HSM](../../src/lens-data/sigma/SigmaAPOMacro150mmf28OSHSM.data.ts) | 19/19 | 19 | 19/19 |
| [SIGMA APO MACRO 180mm f/2.8 EX DG OS HSM](../../src/lens-data/sigma/SigmaAPOMacro180mmf28.data.ts) | 19/19 | 19 | 19/19 |
| [SONY FE 50-150mm f/2 GM](../../src/lens-data/sony/SonyFE50150mmF2GM.data.ts) | 19/19 | 19 | 19/19 |
| [SONY FE 70-200mm f/4 Macro G OSS II](../../src/lens-data/sony/SonyFE70200mmF4MacroGOSSII.data.ts) | 19/19 | 19 | 19/19 |
| [TAMRON 50-300mm f/4.5-6.3 Di III VC VXD](../../src/lens-data/tamron/TamronA06950300mmf4563.data.ts) | 19/19 | 19 | 19/19 |
| [TOKINA AT-X 70-200mm f/4 PRO FX VCM-S](../../src/lens-data/tokina/TokinaATX70200mmf4PROFXVCMS.data.ts) | 19/19 | 19 | 19/19 |
| [CANON 8.8-220mm f/2.8-5.6 (Canon PowerShot G3 X)](../../src/lens-data/canon/CanonPowerShotG3X.data.ts) | 18/18 | 18 | 18/18 |
| [CANON EF 24-70mm f/2.8 L II USM](../../src/lens-data/canon/CanonEF2470mmf28LII.data.ts) | 18/18 | 18 | 18/18 |
| [CANON EF 70-200mm f/2.8 L USM](../../src/lens-data/canon/CanonEF70200mmf28LUSM.data.ts) | 18/18 | 18 | 18/18 |
| [CANON RF 24-105mm f/4 L IS USM](../../src/lens-data/canon/CanonRF24105mmf4L.data.ts) | 18/18 | 18 | 18/18 |
| [LEICA SUMMILUX-C 18mm T1.4](../../src/lens-data/leica/LeicaSummiluxC18mmT14.data.ts) | 18/18 | 18 | 18/18 |
| [LEICA SUPER-VARIO-ELMAR-SL 16-35mm f/3.5-4.5 ASPH.](../../src/lens-data/leica/LeicaSuperVarioElmarSL1635mmf3545Asph.data.ts) | 18/18 | 18 | 18/18 |
| [NIKON AF-P NIKKOR 70-300mm f/4.5-5.6 E ED VR](../../src/lens-data/nikon/NikonAFP70300mmf4556E.data.ts) | 18/18 | 18 | 18/18 |
| [NIKON AF-S FISHEYE NIKKOR 8-15mm f/3.5-4.5 E ED (Prototype Design)](../../src/lens-data/nikon/NikonAFSFisheye815mmf3545EED.data.ts) | 18/18 | 18 | 18/18 |
| [NIKON AF-S NIKKOR 600mm f/4 E FL ED VR](../../src/lens-data/nikon/NikonAFSNikkor600mmf4EFLEDVR.data.ts) | 18/18 | 18 | 18/18 |
| [NIKON AI AF-S ZOOM-NIKKOR 80-200mm f/2.8 D IF-ED](../../src/lens-data/nikon/NikonAFSZoomNikkor80200mmf28DIFED.data.ts) | 18/18 | 18 | 18/18 |
| [NIKON NIKKOR Z 70-200mm f/2.8 VR S II](../../src/lens-data/nikon/NikonNikkorZ70200mmf28VRSII.data.ts) | 18/18 | 18 | 18/18 |
| [OLYMPUS M.ZUIKO DIGITAL ED 75-300mm f/4.8-6.7](../../src/lens-data/olympus/OlympusMZuiko75300mmf4867.data.ts) | 18/18 | 18 | 18/18 |
| [OM SYSTEM M.ZUIKO DIGITAL ED 90mm f/3.5 MACRO IS PRO](../../src/lens-data/olympus/OMSystem90mmF35MacroISPRO.data.ts) | 18/18 | 18 | 18/18 |
| [PANASONIC LUMIX S PRO 24-70mm f/2.8](../../src/lens-data/panasonic/PanasonicLumixSPro2470mmf28.data.ts) | 18/18 | 18 | 18/18 |
| [PENTAX DA* 50-135mm f/2.8 ED [IF] SDM](../../src/lens-data/pentax/PentaxDA50135mmf28.data.ts) | 18/18 | 18 | 18/18 |
| [PENTAX HD D FA 150-450mm f/4.5-5.6 ED DC AW](../../src/lens-data/pentax/HDPentaxDFA150450mmF4556EDDCAW.data.ts) | 18/18 | 18 | 18/18 |
| [SAMSUNG 18-200mm f/3.5-6.3 ED OIS](../../src/lens-data/samsung/SamsungNX18200mmf3563EDOIS.data.ts) | 18/18 | 18 | 18/18 |
| [SIGMA 14-24mm f/2.8 DG DN | Art](../../src/lens-data/sigma/Sigma1424mmf28DGDNA.data.ts) | 18/18 | 18 | 18/18 |
| [SIGMA 20-200mm f/3.5-6.3 DG | Contemporary](../../src/lens-data/sigma/Sigma20200mmf3563DGContemporary.data.ts) | 18/18 | 18 | 18/18 |
| [SIGMA 28-105mm f/2.8 DG DN Art](../../src/lens-data/sigma/Sigma28105mmf28DGDNArt.data.ts) | 18/18 | 18 | 18/18 |
| [SIGMA 28-45mm f/1.8 DG DN | Art](../../src/lens-data/sigma/Sigma2845mmf18DN.data.ts) | 18/18 | 18 | 18/18 |
| [SIGMA APO 300-800mm f/5.6 EX DG HSM](../../src/lens-data/sigma/SigmaAPO300800mmf56EXDGHSM.data.ts) | 18/18 | 18 | 18/18 |
| [SONY 70-400mm f/4-5.6 G SSM II](../../src/lens-data/sony/SonySAL70400mmf456G.data.ts) | 18/18 | 18 | 18/18 |
| [TAMRON SP AF 70-200mm f/2.8 Di LD [IF] MACRO](../../src/lens-data/tamron/TamronA00170200mmf28.data.ts) | 18/18 | 18 | 18/18 |
| [CANON EF 200mm f/2 L IS USM](../../src/lens-data/canon/CanonEF200mmf2LISUSM.data.ts) | 17/17 | 17 | 17/17 |
| [CANON EF 400mm f/2.8 L IS III USM](../../src/lens-data/canon/CanonEF400mmf28LISIIIUSM.data.ts) | 17/17 | 17 | 17/17 |
| [CANON EF 400mm f/2.8 L IS USM](../../src/lens-data/canon/CanonEF400mmf28LISUSM.data.ts) | 17/17 | 17 | 17/17 |
| [CANON EF 500mm f/4 L IS USM](../../src/lens-data/canon/CanonEF500mmf4LISUSM.data.ts) | 17/17 | 17 | 17/17 |
| [CANON EF 600mm f/4 L IS III USM](../../src/lens-data/canon/CanonEF600mmf4LISIIIUSM.data.ts) | 17/17 | 17 | 17/17 |
| [CANON EF 70-300mm f/4-5.6 IS II USM](../../src/lens-data/canon/CanonEF70300mmf456ISIIUSM.data.ts) | 17/17 | 17 | 17/17 |
| [CANON EF 70-300mm f/4.5-5.6 DO IS USM (Prototype Design)](../../src/lens-data/canon/CanonEF70300mmf4556DOISUSM.data.ts) | 17/17 | 17 | 17/17 |
| [CANON EF-M 55-200mm f/4.5-6.3 IS STM](../../src/lens-data/canon/CanonEFM55200mmf4563ISSTM.data.ts) | 17/17 | 17 | 17/17 |
| [CANON EF-S 17-85mm f/4-5.6 IS USM](../../src/lens-data/canon/CanonEFS1785mmf456ISUSM.data.ts) | 17/17 | 17 | 17/17 |
| [CANON RF 100mm f/2.8 L MACRO IS USM](../../src/lens-data/canon/CanonRF100f28.data.ts) | 17/17 | 17 | 17/17 |
| [CANON RF 135mm f/1.8 L IS USM](../../src/lens-data/canon/CanonRF135f18.data.ts) | 17/17 | 17 | 17/17 |
| [CANON RF 200-800mm f/6.3-9 IS USM](../../src/lens-data/canon/CanonRF200800mmF639ISUSM.data.ts) | 17/17 | 17 | 17/17 |
| [CANON RF 70-200mm f/2.8 L IS USM](../../src/lens-data/canon/CanonRF70200f28.data.ts) | 17/17 | 17 | 17/17 |
| [FUJIFILM FUJINON XF 70-300mm f/4-5.6 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmFujinonXf70300mmf456RLMOISWR.data.ts) | 17/17 | 17 | 17/17 |
| [NIKON AF-S DX NIKKOR 55-300mm f/4.5-5.6 G ED VR](../../src/lens-data/nikon/NikonAFSDX55300mmf4556G.data.ts) | 17/17 | 17 | 17/17 |
| [NIKON AF-S NIKKOR 24-120mm f/4 G ED VR](../../src/lens-data/nikon/NikonAFS24120mmf4G.data.ts) | 17/17 | 17 | 17/17 |
| [NIKON AF-S NIKKOR 400mm f/2.8 E FL ED VR](../../src/lens-data/nikon/NikonAFSNIKKOR400mmf28EFLEDVR.data.ts) | 17/17 | 17 | 17/17 |
| [NIKON AI AF VR ZOOM-NIKKOR 80-400mm f/4.5-5.6 D ED](../../src/lens-data/nikon/NikonAFVRZoomNikkor80400mmf4556DED.data.ts) | 17/17 | 17 | 17/17 |
| [NIKON AI ZOOM-NIKKOR 35-200mm f/3.5-4.5 S](../../src/lens-data/nikon/NikonAIZoomNikkor35200mmf3545S.data.ts) | 17/17 | 17 | 17/17 |
| [NIKON NIKKOR Z 50mm f/1.2 S](../../src/lens-data/nikon/NikonNikkorZ50f12.data.ts) | 17/17 | 17 | 17/17 |
| [NIKON NIKKOR Z 58mm f/0.95 S Noct](../../src/lens-data/nikon/NikonZ58f095SNoct.data.ts) | 17/17 | 17 | 17/17 |
| [OLYMPUS M.ZUIKO DIGITAL ED 12-100mm f/4.0 IS PRO](../../src/lens-data/olympus/OlympusMZuiko12100mmf4ISPRO.data.ts) | 17/17 | 17 | 17/17 |
| [OLYMPUS M.ZUIKO DIGITAL ED 8mm f/1.8 Fisheye PRO](../../src/lens-data/olympus/OlympusMZuiko8mmf18FisheyePRO.data.ts) | 17/17 | 17 | 17/17 |
| [PANASONIC LUMIX G VARIO 100-300mm f/4.0-5.6 MEGA O.I.S.](../../src/lens-data/panasonic/PanasonicLumixGVario100300mmf456MegaOIS.data.ts) | 17/17 | 17 | 17/17 |
| [PANASONIC LUMIX S 70-300mm f/4.5-5.6 MACRO O.I.S.](../../src/lens-data/panasonic/PanasonicLumixS70300mmf4556MacroOIS.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 105mm f/1.4 DG HSM | Art](../../src/lens-data/sigma/Sigma105mmf14DGHSMArt.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 105mm f/2.8 DG DN MACRO | Art](../../src/lens-data/sigma/Sigma105mmf28DGDNMacroArt.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 135mm f/1.4 DG | Art](../../src/lens-data/sigma/Sigma135mmF14DGArt.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 14-24mm f/2.8 DG HSM | Art](../../src/lens-data/sigma/Sigma1424mmf28DGHSM.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 17-40mm f/1.8 DC | Art](../../src/lens-data/sigma/Sigma1740mmf18DCA.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 18-35mm f/1.8 DC HSM | Art](../../src/lens-data/sigma/Sigma1835mmf18DCHSMArt.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 20mm f/1.4 DG DN | Art](../../src/lens-data/sigma/Sigma20mmf14DGDNArt.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 24mm f/1.4 DG DN | Art](../../src/lens-data/sigma/Sigma24mmf14ArtDN.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 28mm f/1.4 DG HSM | Art](../../src/lens-data/sigma/Sigma28mmf14DGHSMA.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 35mm f/1.2 DG II | Art](../../src/lens-data/sigma/Sigma35mmf12DGIIArt.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 50mm f/1.2 DG DN | Art](../../src/lens-data/sigma/Sigma50mmf12DGDNArt.data.ts) | 17/17 | 17 | 17/17 |
| [SIGMA 85mm f/1.2 DG | Art](../../src/lens-data/sigma/Sigma85mmf12DGArt.data.ts) | 17/17 | 17 | 17/17 |
| [SONY FE 12-24mm f/2.8 GM](../../src/lens-data/sony/SonyFE1224mmf28GM.data.ts) | 17/17 | 17 | 17/17 |
| [SONY FE 70-200mm f/2.8 GM OSS II](../../src/lens-data/sony/SonyFE70200mmf28GMII.data.ts) | 17/17 | 17 | 17/17 |
| [SONY VARIO-SONNAR T* 24-70mm f/2.8 ZA SSM](../../src/lens-data/sony/SonyVarioSonnarT2470mmf28ZASSM.data.ts) | 17/17 | 17 | 17/17 |
| [TAMRON SP 70-300mm f/4-5.6 Di VC USD](../../src/lens-data/tamron/TamronA00570300mmf456VC.data.ts) | 17/17 | 17 | 17/17 |
| [7ARTISANS AF 135mm f/1.8 MAX](../../src/lens-data/7artisans/SevenArtisansAF135f18MAX.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF 11-24mm f/4 L USM](../../src/lens-data/canon/CanonEF1124mmf4L.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF 28-135mm f/3.5-5.6 IS USM](../../src/lens-data/canon/CanonEF28135mmf3556IS.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF 300mm f/2.8 L IS USM](../../src/lens-data/canon/CanonEF300mmf28LISUSM.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF 400mm f/2.8 L IS II USM](../../src/lens-data/canon/CanonEF400mmf28LISIIUSM.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF 400mm f/4 DO IS USM](../../src/lens-data/canon/CanonEF400mmf4DOISUSM.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF 600mm f/4 L IS II USM](../../src/lens-data/canon/CanonEF600mmf4LISIIUSM.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF 70-200mm f/4 L USM](../../src/lens-data/canon/CanonEF70200mmf4LUSM.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF 80-200mm f/2.8 L](../../src/lens-data/canon/CanonEF80200mmf28L.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF-S 18-135mm f/3.5-5.6 IS STM](../../src/lens-data/canon/CanonEFS18135mmf3556ISSTM.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF-S 18-200mm f/3.5-5.6 IS](../../src/lens-data/canon/CanonEFS18200mmf3556IS.data.ts) | 16/16 | 16 | 16/16 |
| [CANON RF 10-20mm f/4 L IS STM](../../src/lens-data/canon/CanonRF1020mmF4LISSTM.data.ts) | 16/16 | 16 | 16/16 |
| [CANON RF 14-35mm f/4 L IS USM](../../src/lens-data/canon/CanonRF1435mmf4LISUSM.data.ts) | 16/16 | 16 | 16/16 |
| [CANON RF 15-35mm f/2.8 L IS USM](../../src/lens-data/canon/CanonRF1535f28.data.ts) | 16/16 | 16 | 16/16 |
| [CANON RF 16-28mm f/2.8 IS STM](../../src/lens-data/canon/CanonRF1628mmF28ISSTM.data.ts) | 16/16 | 16 | 16/16 |
| [CANON RF 70-200mm f/4 L IS USM](../../src/lens-data/canon/CanonRF70200mmf4LISUSM.data.ts) | 16/16 | 16 | 16/16 |
| [FUJIFILM FUJINON GF 250mm f/4 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmGF250mmf4RLM.data.ts) | 16/16 | 16 | 16/16 |
| [FUJIFILM FUJINON GF 30mm f/5.6 T/S](../../src/lens-data/fujifilm/FujifilmGF30mmf56TS.data.ts) | 16/16 | 16 | 16/16 |
| [FUJIFILM FUJINON XF 16-55mm f/2.8 R LM WR II](../../src/lens-data/fujifilm/FujifilmXF16555mmf28RLMWRII.data.ts) | 16/16 | 16 | 16/16 |
| [FUJIFILM FUJINON XF 16-80mm f/4 R OIS WR](../../src/lens-data/fujifilm/FujifilmXF1680mmf4.data.ts) | 16/16 | 16 | 16/16 |
| [FUJIFILM FUJINON XF 80mm f/2.8 R LM OIS WR Macro](../../src/lens-data/fujifilm/FujifilmXF80f28.data.ts) | 16/16 | 16 | 16/16 |
| [HASSELBLAD XCD 35-100mm f/2.8-4 E](../../src/lens-data/hasselblad/HasselbladXcd35100mmF284E.data.ts) | 16/16 | 16 | 16/16 |
| [MINOLTA AF 28-70mm f/2.8 G](../../src/lens-data/minolta/MinoltaAF2870mmf28G.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON AF-S NIKKOR 500mm f/4 E FL ED VR](../../src/lens-data/nikon/NikonAFSNIKKOR500mmf4EFLEDVR.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON AF-S NIKKOR 500mm f/4 G ED VR](../../src/lens-data/nikon/NikonAFSNikkor500mmf4GEDVR.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON AI AF ZOOM-NIKKOR 80-200mm f/2.8 D ED](../../src/lens-data/nikon/NikonAIAFZoomNikkor80200mmf28DED.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON AI AF ZOOM-NIKKOR 80-200mm f/2.8 ED](../../src/lens-data/nikon/NikonAFZoomNikkor80200mmf28ED.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON AI ZOOM-NIKKOR 35-105mm f/3.5-4.5 S](../../src/lens-data/nikon/NikonAIZoomNikkor35105mmf3545.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON AI ZOOM-NIKKOR 50-135mm f/3.5 S](../../src/lens-data/nikon/NikonAIZoomNikko50135mmf35S.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON NIKKOR Z 135mm f/1.8 S Plena](../../src/lens-data/nikon/NikonZ135f18.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON NIKKOR Z 14-24mm f/2.8 S](../../src/lens-data/nikon/NikonZ1424f28S.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON NIKKOR Z 24-120mm f/4 S](../../src/lens-data/nikon/NikonNikkorZ24120mmf4S.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON NIKKOR Z DX 50-250mm f/4.5-6.3 VR](../../src/lens-data/nikon/NikonZDX50250mmf4564VR.data.ts) | 16/16 | 16 | 16/16 |
| [NIKON NIKKOR Z MC 105mm f/2.8 VR S](../../src/lens-data/nikon/NikonZ105f28.data.ts) | 16/16 | 16 | 16/16 |
| [OLYMPUS M.ZUIKO DIGITAL ED 40-150mm f/2.8 PRO](../../src/lens-data/olympus/OlympusMZuiko40150mmf28PRO.data.ts) | 16/16 | 16 | 16/16 |
| [OLYMPUS ZUIKO DIGITAL ED 50-200mm f/2.8-3.5 SWD](../../src/lens-data/olympus/OlympusZuikoDigitalED50200mmf2835SWD.data.ts) | 16/16 | 16 | 16/16 |
| [PANASONIC LEICA DC VARIO-ELMARIT 8.8-176mm f/2.8-4.5 ASPH. (Panasonic Lumix FZ2500 / FZ2000 / FZH1)](../../src/lens-data/panasonic/LeicaDCVarioElmarit88176mmf2845ASPHPanasonicFZ2500FZ2000FZH1.data.ts) | 16/16 | 16 | 16/16 |
| [PENTAX SMC FA* 80-200mm f/2.8 ED [IF]](../../src/lens-data/pentax/PentaxFAStar80200mmF28EDIF.data.ts) | 16/16 | 16 | 16/16 |
| [SIGMA 16mm f/1.4 DC DN | Contemporary](../../src/lens-data/sigma/Sigma16mmf14DCDN.data.ts) | 16/16 | 16 | 16/16 |
| [SIGMA 28-70mm f/2.8 DG DN | Contemporary](../../src/lens-data/sigma/Sigma2870mmf28DGDN.data.ts) | 16/16 | 16 | 16/16 |
| [SIGMA 40mm f/1.4 DG HSM | Art](../../src/lens-data/sigma/SigmaArt40mmf14.data.ts) | 16/16 | 16 | 16/16 |
| [SIGMA 500mm f/4 DG OS HSM | Sports](../../src/lens-data/sigma/Sigma500mmf4DGOSHSMsports.data.ts) | 16/16 | 16 | 16/16 |
| [SIGMA 70-300mm f/4-5.6 DG OS](../../src/lens-data/sigma/Sigma70300mmf456DGOS.data.ts) | 16/16 | 16 | 16/16 |
| [SIGMA MACRO 105mm f/2.8 EX DG OS HSM](../../src/lens-data/sigma/SigmaAPOMacro105mmf28OSHSM.data.ts) | 16/16 | 16 | 16/16 |
| [SONY 70-300mm f/4.5-5.6 G SSM](../../src/lens-data/sony/SonySAL70300mmf4556GSSM.data.ts) | 16/16 | 16 | 16/16 |
| [SONY FE 20-70mm f/4 G](../../src/lens-data/sony/SonyFE2070mmf4G.data.ts) | 16/16 | 16 | 16/16 |
| [SONY FE 8-14mm f/3.5 Fisheye G (Prototype Design)](../../src/lens-data/sony/SonyFE814mmf35FisheyeG.data.ts) | 16/16 | 16 | 16/16 |
| [SONY VARIO-TESSAR T* E 16-70mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTE1670mmf4ZAOSS.data.ts) | 16/16 | 16 | 16/16 |
| [TOKINA AT-X 35-200mm f/3.5-4.5](../../src/lens-data/tokina/TokinaATX35200mmf3545.data.ts) | 16/16 | 16 | 16/16 |
| [CANON EF 100-300mm f/5.6](../../src/lens-data/canon/CanonEF100300mmf56.data.ts) | 15/15 | 15 | 15/15 |
| [CANON EF 100mm f/2.8 L Macro IS USM](../../src/lens-data/canon/CanonEF100mmf28LIS.data.ts) | 15/15 | 15 | 15/15 |
| [CANON EF 20-35mm f/2.8 L](../../src/lens-data/canon/CanonEF2035mmf28L.data.ts) | 15/15 | 15 | 15/15 |
| [CANON EF 28-105mm f/3.5-4.5 II USM](../../src/lens-data/canon/CanonEF28105mmf3545II.data.ts) | 15/15 | 15 | 15/15 |
| [CANON EF 70-300mm f/4-5.6 IS USM](../../src/lens-data/canon/CanonEF70300mmf456ISUSM.data.ts) | 15/15 | 15 | 15/15 |
| [CANON EF 75-300mm f/4-5.6 IS USM](../../src/lens-data/canon/CanonEF75300mmf456ISUSM.data.ts) | 15/15 | 15 | 15/15 |
| [CANON EF-S 55-250mm f/4-5.6 IS STM](../../src/lens-data/canon/CanonEFS55250mmf456ISSTM.data.ts) | 15/15 | 15 | 15/15 |
| [CANON FD 80-200mm f/4 S.S.C.](../../src/lens-data/canon/CanonFD80200mmf4SSC.data.ts) | 15/15 | 15 | 15/15 |
| [CANON FL 85-300mm f/5](../../src/lens-data/canon/CanonFL85300mmf5.data.ts) | 15/15 | 15 | 15/15 |
| [CANON NEW FD 35-105mm f/3.5](../../src/lens-data/canon/CanonNewFD35105mmf35.data.ts) | 15/15 | 15 | 15/15 |
| [CANON RF 24mm f/1.4 L VCM](../../src/lens-data/canon/CanonRF24mmF14LVCM.data.ts) | 15/15 | 15 | 15/15 |
| [CANON RF 28-70mm f/2.8 IS STM](../../src/lens-data/canon/CanonRF2870mmf28.data.ts) | 15/15 | 15 | 15/15 |
| [CANON RF 50mm f/1.2 L USM](../../src/lens-data/canon/CanonRF50mmf12L.data.ts) | 15/15 | 15 | 15/15 |
| [CARL ZEISS VARIO-SONNAR T* 70-210mm f/3.5](../../src/lens-data/carl-zeiss-oberkochen/ZeissCY70210mmf35.data.ts) | 15/15 | 15 | 15/15 |
| [FUJIFILM FUJINON XF 18-120mm f/4 LM PZ WR](../../src/lens-data/fujifilm/FujifilmFujinonXf18120mmf40LMPZWR.data.ts) | 15/15 | 15 | 15/15 |
| [FUJIFILM FUJINON XF 18mm f/1.4 R LM WR](../../src/lens-data/fujifilm/FujifilmFujinonXf18mmf14RLMWR.data.ts) | 15/15 | 15 | 15/15 |
| [FUJIFILM FUJINON XF 23mm f/1.4 R LM WR](../../src/lens-data/fujifilm/FujifilmXF23mmf14RLMWR.data.ts) | 15/15 | 15 | 15/15 |
| [FUJIFILM FUJINON XF 33mm f/1.4 R LM WR](../../src/lens-data/fujifilm/FujifilmXF33mmf14RLMWR.data.ts) | 15/15 | 15 | 15/15 |
| [KONICA VARIFOCAL HEXANON AR 35-100mm f/2.8](../../src/lens-data/konica/KonicaVarifocalHexanonAR35100mmf28.data.ts) | 15/15 | 15 | 15/15 |
| [KONICA ZOOM-HEXANON AR 70-150mm f/4](../../src/lens-data/konica/KonicaZoomHexanonAR70150mmf4.data.ts) | 15/15 | 15 | 15/15 |
| [LEICA SUMMILUX-C 40mm T1.4](../../src/lens-data/leica/LeicaSummiluxC40mmT14.data.ts) | 15/15 | 15 | 15/15 |
| [NIKON AF ZOOM-NIKKOR 28-85mm f/3.5-4.5](../../src/lens-data/nikon/NikonAFZoomNikkor2885mmf3545.data.ts) | 15/15 | 15 | 15/15 |
| [NIKON AF ZOOM-NIKKOR 35-70mm f/2.8 D](../../src/lens-data/nikon/NikonAFZoomNikkor3570mmf28D.data.ts) | 15/15 | 15 | 15/15 |
| [NIKON AI ZOOM-NIKKOR 50-300mm f/4.5 ED](../../src/lens-data/nikon/NikonAiZoomNikkorED50300mmf45.data.ts) | 15/15 | 15 | 15/15 |
| [NIKON AI-S ZOOM-NIKKOR 80-200mm f/2.8 ED](../../src/lens-data/nikon/NikonAISZoomNikkor80200mmf28ED.data.ts) | 15/15 | 15 | 15/15 |
| [NIKON ZOOM-NIKKOR 200-400mm f/4 ED](../../src/lens-data/nikon/NikonAISZoomNikkorED200400mmf4.data.ts) | 15/15 | 15 | 15/15 |
| [NIKON ZOOM-NIKKOR AUTO 80-200mm f/4.5](../../src/lens-data/nikon/NikonAutoZoomNikkor80200mmf45.data.ts) | 15/15 | 15 | 15/15 |
| [OLYMPUS M.ZUIKO DIGITAL ED 17mm f/1.2 PRO](../../src/lens-data/olympus/OlympusMZuikoDigitalED17mmF12Pro.data.ts) | 15/15 | 15 | 15/15 |
| [OLYMPUS ZUIKO 9-36mm f/2-2.4 (Olympus E-10 / E-20)](../../src/lens-data/olympus/OlympusZuiko936mmf224.data.ts) | 15/15 | 15 | 15/15 |
| [OLYMPUS ZUIKO AUTO-ZOOM 75-150mm f/4](../../src/lens-data/olympus/OlympusZuikoAutoZoom75150mmf4.data.ts) | 15/15 | 15 | 15/15 |
| [OLYMPUS ZUIKO AUTO-ZOOM 85-250mm f/5](../../src/lens-data/olympus/OlympusZuikoAutoZoom85250mmf5.data.ts) | 15/15 | 15 | 15/15 |
| [PANASONIC LEICA DG SUMMILUX 12mm f/1.4 ASPH.](../../src/lens-data/panasonic/PanasonicDGSummilux12mmf14.data.ts) | 15/15 | 15 | 15/15 |
| [PANASONIC LEICA DG VARIO-ELMARIT 8-18mm f/2.8-4.0 ASPH.](../../src/lens-data/panasonic/PanasonicLeicaDG818mmf284.data.ts) | 15/15 | 15 | 15/15 |
| [PENTAX HD D FA* 50mm f/1.4 SDM AW](../../src/lens-data/pentax/PentaxDFA50mmf14SDM.data.ts) | 15/15 | 15 | 15/15 |
| [SAMYANG 100mm f/2.8 ED UMC MACRO](../../src/lens-data/samyang/Samyang100mmf28EDUMCMacro.data.ts) | 15/15 | 15 | 15/15 |
| [SAMYANG AF 14mm f/2.8 EF](../../src/lens-data/samyang/SamyangAF14mmf28EF.data.ts) | 15/15 | 15 | 15/15 |
| [SIGMA 20mm f/1.4 DG HSM | Art](../../src/lens-data/sigma/Sigma20mmf14DGHSMArt.data.ts) | 15/15 | 15 | 15/15 |
| [SIGMA 24mm f/1.4 DG HSM | Art](../../src/lens-data/sigma/Sigma24mmf14DGHSMArt.data.ts) | 15/15 | 15 | 15/15 |
| [SIGMA 35mm f/1.4 DG DN | Art](../../src/lens-data/sigma/SigmaDGDNA35mmf14.data.ts) | 15/15 | 15 | 15/15 |
| [SIGMA 85mm f/1.4 DG DN | Art](../../src/lens-data/sigma/SigmaDGDNA85mmf14.data.ts) | 15/15 | 15 | 15/15 |
| [SONY FE 16-35mm f/2.8 GM II](../../src/lens-data/sony/SonyFE1635mmf28GMII.data.ts) | 15/15 | 15 | 15/15 |
| [SONY FE 90mm f/2.8 Macro G OSS](../../src/lens-data/sony/SonyFE90mmf28.data.ts) | 15/15 | 15 | 15/15 |
| [SONY ZEISS VARIO-SONNAR T* 9-72mm f/2.8-4.5 (Sony Cyber-shot RX100 VI / RX100 VII)](../../src/lens-data/sony/ZeissVarioSonnarT9072mmf2845SonyDSCRX100M67.data.ts) | 15/15 | 15 | 15/15 |
| [TAMRON 90mm f/2.8 Di III MACRO VXD](../../src/lens-data/tamron/TamronF07290mmf28DiIIIMacroVXD.data.ts) | 15/15 | 15 | 15/15 |
| [VILTROX AF 27mm f/1.2 PRO XF](../../src/lens-data/viltrox/ViltroxAF27mmf12XF.data.ts) | 15/15 | 15 | 15/15 |
| [VILTROX AF 35mm f/1.2 LAB](../../src/lens-data/viltrox/ViltroxAF35mmf12LAB.data.ts) | 15/15 | 15 | 15/15 |
| [VILTROX AF 85mm f/1.4 PRO](../../src/lens-data/viltrox/ViltroxAF85mmf14Pro.data.ts) | 15/15 | 15 | 15/15 |
| [VIVITAR SERIES 1 70-210mm f/3.5 VMC MACRO FOCUSING AUTO ZOOM](../../src/lens-data/vivitar/VivitarSeries170210mmf35.data.ts) | 15/15 | 15 | 15/15 |
| [ZEISS OTUS ML 85mm f/1.4](../../src/lens-data/carl-zeiss-oberkochen/ZeissOtusML85mmf14.data.ts) | 15/15 | 15 | 15/15 |
| [CANON 12.5-62.5mm f/2-3.9 (Canon PowerShot G1 X Mark II)](../../src/lens-data/canon/CanonPowerShotG1XII125625mmf239.data.ts) | 14/14 | 14 | 14/14 |
| [CANON EF 14mm f/2.8 L USM](../../src/lens-data/canon/CanonEF14mmf28L.data.ts) | 14/14 | 14 | 14/14 |
| [CANON EF 180mm f/3.5 L Macro USM](../../src/lens-data/canon/CanonEF180mmf35LMacroUSM.data.ts) | 14/14 | 14 | 14/14 |
| [CANON EF 300mm f/4 L IS USM](../../src/lens-data/canon/CanonEF300mmf4LISUSM.data.ts) | 14/14 | 14 | 14/14 |
| [CANON EF 35mm f/1.4 L II USM](../../src/lens-data/canon/CanonEF35mmf14LIIUSM.data.ts) | 14/14 | 14 | 14/14 |
| [CANON EF 8-15mm f/4 L Fisheye USM](../../src/lens-data/canon/CanonEF815mmf4LFisheye.data.ts) | 14/14 | 14 | 14/14 |
| [CANON EF-S 10-18mm f/4.5-5.6 IS STM](../../src/lens-data/canon/CanonEFS1018mmf4.data.ts) | 14/14 | 14 | 14/14 |
| [CANON NEW FD 14mm f/2.8 L](../../src/lens-data/canon/CanonNewFD14mmf28L.data.ts) | 14/14 | 14 | 14/14 |
| [CANON NEW FD 35-105mm f/3.5-4.5](../../src/lens-data/canon/CanonNewFD35105mmf3545.data.ts) | 14/14 | 14 | 14/14 |
| [CANON RF 35mm f/1.4 L VCM](../../src/lens-data/canon/CanonRF35mmF14LVCM.data.ts) | 14/14 | 14 | 14/14 |
| [CANON RF 85mm f/1.4 L VCM](../../src/lens-data/canon/CanonRF85mmf14LVCM.data.ts) | 14/14 | 14 | 14/14 |
| [CARL ZEISS TOUIT MAKRO-PLANAR T* 50mm f/2.8 Macro](../../src/lens-data/carl-zeiss-oberkochen/ZeissTouit50mmf28Macro.data.ts) | 14/14 | 14 | 14/14 |
| [FUJIFILM FUJINON GF 110mm f/2 R LM WR](../../src/lens-data/fujifilm/FujifilmGF110mmf2RLM.data.ts) | 14/14 | 14 | 14/14 |
| [FUJIFILM FUJINON GF 120mm f/4 R LM OIS WR Macro](../../src/lens-data/fujifilm/FujifilmGF120mmf4RLM.data.ts) | 14/14 | 14 | 14/14 |
| [FUJIFILM FUJINON GF 20-35mm f/4 R WR](../../src/lens-data/fujifilm/FujifilmGF2035mmf4.data.ts) | 14/14 | 14 | 14/14 |
| [FUJIFILM FUJINON GF 23mm f/4 R LM WR](../../src/lens-data/fujifilm/FujifilmGF23mmf4.data.ts) | 14/14 | 14 | 14/14 |
| [FUJIFILM FUJINON XF 55-200mm f/3.5-4.8 R LM OIS](../../src/lens-data/fujifilm/FujifilmFujinonXf55200mmf3548RLMOIS.data.ts) | 14/14 | 14 | 14/14 |
| [KONICA UC ZOOM HEXANON AR 80-200mm f/4](../../src/lens-data/konica/KonicaUCZoomHexanonAR80200mmf4.data.ts) | 14/14 | 14 | 14/14 |
| [LEICA SUPER-VARIO-ELMAR-TL 11-23mm f/3.5-4.5 ASPH.](../../src/lens-data/leica/LeicaSuperVarioElmarTL1123mmf3545Asph.data.ts) | 14/14 | 14 | 14/14 |
| [NIKON AF-S DX MICRO-NIKKOR 85mm f/3.5 G ED VR](../../src/lens-data/nikon/NikonAFSDXMicroNikkor85mmf35GEDVR.data.ts) | 14/14 | 14 | 14/14 |
| [NIKON AF-S VR MICRO-NIKKOR 105mm f/2.8 G IF-ED](../../src/lens-data/nikon/NikonAFS105f28G.data.ts) | 14/14 | 14 | 14/14 |
| [NIKON AI AF ZOOM-NIKKOR 20-35mm f/2.8 D IF](../../src/lens-data/nikon/NikonAFZoomNikkor2035mmf28DIF.data.ts) | 14/14 | 14 | 14/14 |
| [NIKON NIKKOR Z 14-30mm f/4 S](../../src/lens-data/nikon/NikonNikkorZ1430mmf4S.data.ts) | 14/14 | 14 | 14/14 |
| [NIKON NIKKOR Z 24-70mm f/2.8 S II](../../src/lens-data/nikon/NikonNikkorZ2470mmf28SII.data.ts) | 14/14 | 14 | 14/14 |
| [NIKON NIKKOR Z 24-70mm f/4 S](../../src/lens-data/nikon/NikonNikkorZ2470mmf4S.data.ts) | 14/14 | 14 | 14/14 |
| [NIKON ZOOM-NIKKOR 100-300mm f/5.6](../../src/lens-data/nikon/NikonAISZoomNikkor100300mmf56.data.ts) | 14/14 | 14 | 14/14 |
| [OLYMPUS M.ZUIKO DIGITAL ED 12-40mm f/2.8 PRO](../../src/lens-data/olympus/OlympusMZuiko1240mmf28PRO.data.ts) | 14/14 | 14 | 14/14 |
| [OLYMPUS M.ZUIKO DIGITAL ED 45mm f/1.2 PRO](../../src/lens-data/olympus/OlympusMZuiko45mmf12PRO.data.ts) | 14/14 | 14 | 14/14 |
| [OLYMPUS ZUIKO AUTO-ZOOM 65-200mm f/4](../../src/lens-data/olympus/OlympusZuikoAutoZoom65200mmf4.data.ts) | 14/14 | 14 | 14/14 |
| [PANASONIC LEICA DG MACRO-ELMARIT 45mm f/2.8 ASPH. MEGA O.I.S.](../../src/lens-data/panasonic/PanasonicLeicaDGMacroElmarit45mmF28ASPHMegaOIS.data.ts) | 14/14 | 14 | 14/14 |
| [PANASONIC LEICA DG NOCTICRON 42.5mm f/1.2 ASPH. POWER O.I.S.](../../src/lens-data/panasonic/PanasonicDGNocticron42mmf12.data.ts) | 14/14 | 14 | 14/14 |
| [PANASONIC LUMIX G X VARIO PZ 45-175mm f/4-5.6 ASPH. POWER O.I.S.](../../src/lens-data/panasonic/PanasonicLumixGXVarioPZ45175mmf4056ASPHPowerOIS.data.ts) | 14/14 | 14 | 14/14 |
| [PENTAX HD DA 55-300mm f/4.5-6.3 ED PLM WR RE](../../src/lens-data/pentax/HDPentaxDA55300mmF4563EDPLMWRRE.data.ts) | 14/14 | 14 | 14/14 |
| [PENTAX-06 TELEPHOTO ZOOM 15-45mm f/2.8](../../src/lens-data/pentax/Pentax06TelephotoZoom1545mmF28.data.ts) | 14/14 | 14 | 14/14 |
| [SIGMA 12mm f/1.4 DC | Contemporary](../../src/lens-data/sigma/Sigma12mmf14DCContemporary.data.ts) | 14/14 | 14 | 14/14 |
| [SIGMA 50mm f/1.4 DG DN | Art](../../src/lens-data/sigma/SigmaDGDNArt50mmf14.data.ts) | 14/14 | 14 | 14/14 |
| [SIGMA 85mm f/1.4 DG HSM | Art](../../src/lens-data/sigma/Sigma85mmf14Art.data.ts) | 14/14 | 14 | 14/14 |
| [SONY FE 14mm f/1.8 GM](../../src/lens-data/sony/SonyFE14mmf18GM.data.ts) | 14/14 | 14 | 14/14 |
| [SONY FE 20mm f/1.8 G](../../src/lens-data/sony/SonyFE20mmf18G.data.ts) | 14/14 | 14 | 14/14 |
| [SONY FE 50mm f/1.2 GM](../../src/lens-data/sony/SonyFE50mmf12GM.data.ts) | 14/14 | 14 | 14/14 |
| [SONY FE 50mm f/1.4 GM](../../src/lens-data/sony/SonyFE50mmF14GM.data.ts) | 14/14 | 14 | 14/14 |
| [SONY FE 85mm f/1.4 GM II](../../src/lens-data/sony/SonyFE85mmf14GMII.data.ts) | 14/14 | 14 | 14/14 |
| [SONY VARIO-SONNAR T* DT 16-80mm f/3.5-4.5 ZA](../../src/lens-data/sony/SonyVarioSonnarTDT1680mmf3545ZA.data.ts) | 14/14 | 14 | 14/14 |
| [TAMRON SP 70-150mm f/2.8 SOFT (51A)](../../src/lens-data/tamron/TamronSP70150mmf28Soft51A.data.ts) | 14/14 | 14 | 14/14 |
| [TAMRON SP 90mm f/2.8 Di MACRO 1:1 VC USD (F004)](../../src/lens-data/tamron/TamronSP90mmf28Di.data.ts) | 14/14 | 14 | 14/14 |
| [TAMRON SP AF 180mm f/3.5 Di LD [IF] MACRO 1:1 (B01)](../../src/lens-data/tamron/TamronSPAF180mmf35Di.data.ts) | 14/14 | 14 | 14/14 |
| [TAMRON SP AF 60mm f/2 Di II LD [IF] MACRO 1:1 (G005)](../../src/lens-data/tamron/TamronSPAF60mmf2Di.data.ts) | 14/14 | 14 | 14/14 |
| [VIVITAR SERIES 1 70-210mm f/2.8-4 VMC](../../src/lens-data/vivitar/VivitarSeries170210mmf284.data.ts) | 14/14 | 14 | 14/14 |
| [ZEISS OTUS ML 50mm f/1.4](../../src/lens-data/carl-zeiss-oberkochen/ZeissOtusML50mmf14.data.ts) | 14/14 | 14 | 14/14 |
| [CANON EF 24mm f/1.4 L II USM](../../src/lens-data/canon/CanonEF24mmf14LII.data.ts) | 13/13 | 13 | 13/13 |
| [CANON EF 55-200mm f/4.5-5.6 USM](../../src/lens-data/canon/CanonEF55200mmf4556USM.data.ts) | 13/13 | 13 | 13/13 |
| [CANON RF 15-30mm f/4.5-6.3 IS STM](../../src/lens-data/canon/CanonRF1530mmf4563ISSTM.data.ts) | 13/13 | 13 | 13/13 |
| [CANON RF 24-105mm f/4-7.1 IS STM](../../src/lens-data/canon/CanonRF24105mmf471ISSTM.data.ts) | 13/13 | 13 | 13/13 |
| [FUJIFILM FUJINON GF 30mm f/3.5 R WR](../../src/lens-data/fujifilm/FujifilmFujinonGf30mmf35RWR.data.ts) | 13/13 | 13 | 13/13 |
| [FUJIFILM FUJINON XC 50-230mm f/4.5-6.7 OIS II](../../src/lens-data/fujifilm/FujifilmFujinonXC50230mmf4567OISII.data.ts) | 13/13 | 13 | 13/13 |
| [FUJIFILM FUJINON XF 56mm f/1.2 R WR](../../src/lens-data/fujifilm/FujifilmXF56mmf12RWR.data.ts) | 13/13 | 13 | 13/13 |
| [KONICA ZOOM-HEXANON AR 65-135mm f/4](../../src/lens-data/konica/KonicaZoomHexanonAR65135mmf4.data.ts) | 13/13 | 13 | 13/13 |
| [LEICA SUMMILUX-C 100mm T1.4](../../src/lens-data/leica/LeicaSummiluxC100mmT14.data.ts) | 13/13 | 13 | 13/13 |
| [MINOLTA AF 75-300mm f/4.5-5.6 (D)](../../src/lens-data/minolta/MinoltaAF75300mmf4556D.data.ts) | 13/13 | 13 | 13/13 |
| [NIKON AF MICRO-NIKKOR 200mm f/4 D IF-ED](../../src/lens-data/nikon/NikonAFMicroNikkor200mmf4D.data.ts) | 13/13 | 13 | 13/13 |
| [NIKON AF-S DX NIKKOR 55-200mm f/4-5.6 G ED VR II](../../src/lens-data/nikon/NikonAFSDX55200mmf456G.data.ts) | 13/13 | 13 | 13/13 |
| [NIKON AI AF-S NIKKOR 300mm f/2.8 D IF-ED](../../src/lens-data/nikon/NikonAFSNikkor300mmf28DIFED.data.ts) | 13/13 | 13 | 13/13 |
| [NIKON AI AF-S NIKKOR 400mm f/2.8 D IF-ED II](../../src/lens-data/nikon/NikonAFSNikkor400mmf28DIFEDII.data.ts) | 13/13 | 13 | 13/13 |
| [NIKON AI ZOOM-NIKKOR 80-200mm f/4](../../src/lens-data/nikon/NikonAINikkor80200mmf4.data.ts) | 13/13 | 13 | 13/13 |
| [OLYMPUS M.ZUIKO DIGITAL ED 40-150mm f/4.0-5.6 R](../../src/lens-data/olympus/OlympusMZuiko40150mmf456R.data.ts) | 13/13 | 13 | 13/13 |
| [PANASONIC LUMIX S PRO 50mm f/1.4](../../src/lens-data/panasonic/PanasonicSPro50mmf14.data.ts) | 13/13 | 13 | 13/13 |
| [PENTAX SMC D FA645 25mm f/4 AL [IF] SDM AW](../../src/lens-data/pentax/PentaxDFA64525mmF4ALIFSDMAW.data.ts) | 13/13 | 13 | 13/13 |
| [PENTAX SMC FA 28-105mm f/4-5.6 POWER ZOOM](../../src/lens-data/pentax/PentaxFA28105mmF456PowerZoom.data.ts) | 13/13 | 13 | 13/13 |
| [SCHNEIDER-KREUZNACH VARIOGON 10-40mm f/2.8](../../src/lens-data/schneider-kreuznach/SchneiderVariogon281040.data.ts) | 13/13 | 13 | 13/13 |
| [SCHNEIDER-KREUZNACH VARIOGON 8-40mm f/1.8](../../src/lens-data/schneider-kreuznach/SchneiderVariogon18840.data.ts) | 13/13 | 13 | 13/13 |
| [SIGMA 10-18mm f/2.8 DC DN | Contemporary](../../src/lens-data/sigma/Sigma1018mmf28DCDN.data.ts) | 13/13 | 13 | 13/13 |
| [SIGMA 18-50mm f/2.8 DC DN | Contemporary](../../src/lens-data/sigma/Sigma1850mmf28DCDN.data.ts) | 13/13 | 13 | 13/13 |
| [SIGMA 23mm f/1.4 DC DN | Contemporary](../../src/lens-data/sigma/Sigma23mmf14DCDNC.data.ts) | 13/13 | 13 | 13/13 |
| [SIGMA 24mm f/2 DG DN | Contemporary](../../src/lens-data/sigma/Sigma24mmf2DGDN.data.ts) | 13/13 | 13 | 13/13 |
| [SIGMA 35mm f/1.4 DG HSM | Art](../../src/lens-data/sigma/Sigma35mmf14DGHSMA.data.ts) | 13/13 | 13 | 13/13 |
| [SIGMA 4.5mm f/2.8 EX DC CIRCULAR FISHEYE HSM](../../src/lens-data/sigma/Sigma4_5F2_8EXDCCircularFisheyeHSM.data.ts) | 13/13 | 13 | 13/13 |
| [SIGMA 50mm f/1.4 DG HSM | Art](../../src/lens-data/sigma/Sigma50mmf14DGHSMA.data.ts) | 13/13 | 13 | 13/13 |
| [SIGMA APO MACRO 180mm f/3.5 EX DG HSM](../../src/lens-data/sigma/SigmaAPOMacro180mmf35.data.ts) | 13/13 | 13 | 13/13 |
| [SONY E 55-210mm f/4.5-6.3 OSS](../../src/lens-data/sony/SonyE55210mmf4563OSS.data.ts) | 13/13 | 13 | 13/13 |
| [SONY FE 135mm f/1.8 GM](../../src/lens-data/sony/SonyFE135mmf18GM.data.ts) | 13/13 | 13 | 13/13 |
| [SONY FE PZ 16-35mm f/4 G](../../src/lens-data/sony/SonyFEPZ1635mmf4G.data.ts) | 13/13 | 13 | 13/13 |
| [TAMRON SP AF 200-500mm f/5-6.3 Di LD [IF]](../../src/lens-data/tamron/TamronA08200500mmf563.data.ts) | 13/13 | 13 | 13/13 |
| [CANON EF 20-35mm f/3.5-4.5 USM](../../src/lens-data/canon/CanonEF2035mmf3545USM.data.ts) | 12/12 | 12 | 12/12 |
| [CANON EF-M 11-22mm f/4-5.6 IS STM](../../src/lens-data/canon/CanonEFM1122mmf456ISSTM.data.ts) | 12/12 | 12 | 12/12 |
| [CANON EF-S 55-250mm f/4-5.6 IS](../../src/lens-data/canon/CanonEFS55250mmf456IS.data.ts) | 12/12 | 12 | 12/12 |
| [CANON EF-S 60mm f/2.8 Macro USM](../../src/lens-data/canon/CanonEFS60mmf28MacroUSM.data.ts) | 12/12 | 12 | 12/12 |
| [CANON NEW FD 70-150mm f/4.5](../../src/lens-data/canon/CanonNewFD70150mmf45.data.ts) | 12/12 | 12 | 12/12 |
| [CANON RF 85mm f/2 MACRO IS STM](../../src/lens-data/canon/CanonRF85mmf2Macro.data.ts) | 12/12 | 12 | 12/12 |
| [CANON RF-S 10-18mm f/4.5-6.3 IS STM](../../src/lens-data/canon/CanonRFS1018mmf4563ISSTM.data.ts) | 12/12 | 12 | 12/12 |
| [CANON TS-E 50mm f/2.8 L MACRO](../../src/lens-data/canon/CanonTSE50mmf28L.data.ts) | 12/12 | 12 | 12/12 |
| [FUJIFILM FUJINON GF 80mm f/1.7 R WR](../../src/lens-data/fujifilm/FujifilmGF80mmf17R.data.ts) | 12/12 | 12 | 12/12 |
| [FUJIFILM FUJINON XF 8mm f/3.5 R WR](../../src/lens-data/fujifilm/FujifilmFujinonXf8mmf35RWR.data.ts) | 12/12 | 12 | 12/12 |
| [IRIX 150mm f/2.8 MACRO 1:1](../../src/lens-data/irix/Irix150mmf28Macro.data.ts) | 12/12 | 12 | 12/12 |
| [LAOWA 15mm f/2 Zero-D](../../src/lens-data/laowa/Laowa15mmf2ZeroD.data.ts) | 12/12 | 12 | 12/12 |
| [LAOWA 15mm f/4 Wide Angle 1:1 Macro](../../src/lens-data/laowa/Laowa15mmf4Macro.data.ts) | 12/12 | 12 | 12/12 |
| [LEICA SUMMILUX-TL 35mm f/1.4 ASPH.](../../src/lens-data/leica/LeicaSummiluxTL35mmf14Asph.data.ts) | 12/12 | 12 | 12/12 |
| [NIKON 1 NIKKOR VR 10-30mm f/3.5-5.6](../../src/lens-data/nikon/Nikon1Nikkor1030mmf3556.data.ts) | 12/12 | 12 | 12/12 |
| [NIKON AF NIKKOR 20mm f/2.8 D](../../src/lens-data/nikon/NikonAFNikkor20mmf28D.data.ts) | 12/12 | 12 | 12/12 |
| [NIKON AF-S MICRO-NIKKOR 60mm f/2.8 G ED](../../src/lens-data/nikon/NikonAFSMicroNikkor60f28G.data.ts) | 12/12 | 12 | 12/12 |
| [NIKON AI AF-S NIKKOR 600mm f/4 D IF-ED II](../../src/lens-data/nikon/NikonAFSNikkor600mmf4DIFEDII.data.ts) | 12/12 | 12 | 12/12 |
| [NIKON AI ZOOM-NIKKOR 80-200mm f/4.5](../../src/lens-data/nikon/NikonAINikkor80200mmf45.data.ts) | 12/12 | 12 | 12/12 |
| [NIKON NIKKOR Z 85mm f/1.8 S](../../src/lens-data/nikon/NikonZ85f18S.data.ts) | 12/12 | 12 | 12/12 |
| [NIKON NIKKOR Z DX 12-28mm f/3.5-5.6 PZ VR](../../src/lens-data/nikon/NikonNikkorZ1228mmf3556PZ.data.ts) | 12/12 | 12 | 12/12 |
| [NIKON SERIES E ZOOM 75-150mm f/3.5](../../src/lens-data/nikon/NikonSeriesE75150mmf35.data.ts) | 12/12 | 12 | 12/12 |
| [OLYMPUS ZUIKO DIGITAL ED 300mm f/2.8](../../src/lens-data/olympus/OlympusZuikoDigitalED300mmf28.data.ts) | 12/12 | 12 | 12/12 |
| [OLYMPUS ZUIKO DIGITAL ED 40-150mm f/4.0-5.6](../../src/lens-data/olympus/OlympusZuikoDigitalED40150mmf456.data.ts) | 12/12 | 12 | 12/12 |
| [PANASONIC LUMIX G VARIO 45-150mm f/4.0-5.6 ASPH. MEGA O.I.S.](../../src/lens-data/panasonic/PanasonicLumixGVario45150mmf456MegaOIS.data.ts) | 12/12 | 12 | 12/12 |
| [PENTAX DA 14mm f/2.8 ED [IF]](../../src/lens-data/pentax/PentaxDA14mmf28EDIF.data.ts) | 12/12 | 12 | 12/12 |
| [PENTAX HD D FA* 85mm f/1.4 ED SDM AW](../../src/lens-data/pentax/PentaxDFA85mmf14.data.ts) | 12/12 | 12 | 12/12 |
| [PENTAX SMC FA* MACRO 200mm f/4 ED [IF]](../../src/lens-data/pentax/PentaxFAStarMacro200mmF4EDIF.data.ts) | 12/12 | 12 | 12/12 |
| [SAMSUNG 18-55mm f/3.5-5.6 OIS](../../src/lens-data/samsung/SamsungNX1855mmf3556OIS.data.ts) | 12/12 | 12 | 12/12 |
| [SAMYANG XP 35mm f/1.2](../../src/lens-data/samyang/SamyangXP35mmf12.data.ts) | 12/12 | 12 | 12/12 |
| [SIGMA 65mm f/2 DG DN | Contemporary](../../src/lens-data/sigma/Sigma65mmf2DGDN.data.ts) | 12/12 | 12 | 12/12 |
| [SONY VARIO-TESSAR T* FE 24-70mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE2470mmF4ZAOSS.data.ts) | 12/12 | 12 | 12/12 |
| [TAMRON 20-40mm f/2.8 Di III VXD (A062)](../../src/lens-data/tamron/TamronA0622040mmf28DiIIIVXD.data.ts) | 12/12 | 12 | 12/12 |
| [VIVITAR SERIES 1 35-85mm f/2.8 VMC](../../src/lens-data/vivitar/VivitarSeries13585mmf28.data.ts) | 12/12 | 12 | 12/12 |
| [YASHICA ZOOM 25-75mm f/4-5.6 (Yashica Samurai Z)](../../src/lens-data/yashica/YashicaSamuraiZ2575mmf456.data.ts) | 12/12 | 12 | 12/12 |
| [CANON 15.1-60.4mm f/2.8-5.8 (Canon PowerShot G1 X)](../../src/lens-data/canon/CanonPowerShotG1X1560mmf28.data.ts) | 11/11 | 11 | 11/11 |
| [CANON 8.8-36.8mm f/1.8-2.8 (Canon PowerShot G7 X)](../../src/lens-data/canon/CanonPowerShotG7X88368mmf1828.data.ts) | 11/11 | 11 | 11/11 |
| [CANON EF 20mm f/2.8 USM](../../src/lens-data/canon/CanonEF20mmf28.data.ts) | 11/11 | 11 | 11/11 |
| [CANON EF 24mm f/1.4 L USM](../../src/lens-data/canon/CanonEF24mmf14L.data.ts) | 11/11 | 11 | 11/11 |
| [CANON EF 35mm f/1.4 L USM](../../src/lens-data/canon/CanonEF35mmf14LUSM.data.ts) | 11/11 | 11 | 11/11 |
| [CANON EF 50mm f/1.0 L USM](../../src/lens-data/canon/CanonEF50mmf1L.data.ts) | 11/11 | 11 | 11/11 |
| [CANON EF-S 18-55mm f/3.5-5.6](../../src/lens-data/canon/CanonEFS1855mmf3556.data.ts) | 11/11 | 11 | 11/11 |
| [CANON EF-S 18-55mm f/3.5-5.6 IS](../../src/lens-data/canon/CanonEFS1855mmf3556IS.data.ts) | 11/11 | 11 | 11/11 |
| [CANON NEW FD 24mm f/2](../../src/lens-data/canon/CanonNewFD24mmf2.data.ts) | 11/11 | 11 | 11/11 |
| [CANON RF 24mm f/1.8 Macro IS STM](../../src/lens-data/canon/CanonRF24mmf18MacroISSTM.data.ts) | 11/11 | 11 | 11/11 |
| [CANON RF 35mm f/1.8 MACRO IS STM](../../src/lens-data/canon/CanonRF35mmF18MACROISSTM.data.ts) | 11/11 | 11 | 11/11 |
| [CANON RF 800mm f/11 IS STM](../../src/lens-data/canon/CanonRF800mmf11ISSTM.data.ts) | 11/11 | 11 | 11/11 |
| [CANON TS-E 135mm f/4 L MACRO](../../src/lens-data/canon/CanonTSE135mmf4L.data.ts) | 11/11 | 11 | 11/11 |
| [CANON TS-E 90mm f/2.8 L MACRO](../../src/lens-data/canon/CanonTSE90mmf28L.data.ts) | 11/11 | 11 | 11/11 |
| [FUJIFILM FUJINON GF 35-70mm f/4.5-5.6 WR](../../src/lens-data/fujifilm/FujifilmGF3570mmf4556.data.ts) | 11/11 | 11 | 11/11 |
| [FUJIFILM FUJINON GF 45mm f/2.8 R WR](../../src/lens-data/fujifilm/FujifilmGF45mmf28.data.ts) | 11/11 | 11 | 11/11 |
| [FUJIFILM FUJINON XF 23mm f/1.4 R](../../src/lens-data/fujifilm/FujifilmXF23mmf14.data.ts) | 11/11 | 11 | 11/11 |
| [FUJIFILM FUJINON XF 30mm f/2.8 R LM WR Macro](../../src/lens-data/fujifilm/FujifilmFujinonXf30mmf28RLMWRMacro.data.ts) | 11/11 | 11 | 11/11 |
| [FUJIFILM FUJINON XF 56mm f/1.2 R](../../src/lens-data/fujifilm/FujifilmXF56mmf12.data.ts) | 11/11 | 11 | 11/11 |
| [FUJIFILM FUJINON XF 90mm f/2 R LM WR](../../src/lens-data/fujifilm/FujifilmXF90mmf2.data.ts) | 11/11 | 11 | 11/11 |
| [HASSELBLAD HC 35mm f/3.5](../../src/lens-data/hasselblad/HasselbladHC3535Fujinon.data.ts) | 11/11 | 11 | 11/11 |
| [HASSELBLAD HC 50mm f/3.5 II](../../src/lens-data/hasselblad/HasselbladHC3550II.data.ts) | 11/11 | 11 | 11/11 |
| [HASSELBLAD XCD 30mm f/3.5](../../src/lens-data/hasselblad/HasselbladXCD3530.data.ts) | 11/11 | 11 | 11/11 |
| [KONICA UC ZOOM HEXANON AR 45-100mm f/3.5](../../src/lens-data/konica/KonicaUCZoomHexanonAR45100mmf35.data.ts) | 11/11 | 11 | 11/11 |
| [LEICA APO-SUMMICRON 43mm f/2 ASPH. (Leica Q3 43)](../../src/lens-data/leica/LeicaAPO43mmf2.data.ts) | 11/11 | 11 | 11/11 |
| [LEICA SUMMILUX-SL 50mm f/1.4 ASPH. I](../../src/lens-data/leica/LeicaSummiluxSL50mmf14AsphI.data.ts) | 11/11 | 11 | 11/11 |
| [NIKON 61mm f/2.88 MACRO PATENT DESIGN](../../src/lens-data/nikon/Nikon61mmf288MacroPatent.data.ts) *(hidden)* | 11/11 | 11 | 11/11 |
| [NIKON AF NIKKOR 28mm f/1.4 D](../../src/lens-data/nikon/NikonAF28f14D.data.ts) | 11/11 | 11 | 11/11 |
| [NIKON AF-I NIKKOR 300mm f/2.8 D IF-ED](../../src/lens-data/nikon/NikonAFINikkor300mmf28DIFED.data.ts) | 11/11 | 11 | 11/11 |
| [NIKON AF-I NIKKOR 400mm f/2.8 D IF-ED](../../src/lens-data/nikon/NikonAFINikkorED400mmf28DIF.data.ts) | 11/11 | 11 | 11/11 |
| [NIKON AI NIKKOR 24mm f/2](../../src/lens-data/nikon/NikonAINikkor24mmf2.data.ts) | 11/11 | 11 | 11/11 |
| [NIKON AI NIKKOR 300mm f/2 S IF-ED](../../src/lens-data/nikon/NikonAiSNikkor300mmf2IFED.data.ts) | 11/11 | 11 | 11/11 |
| [NIKON AI ZOOM-NIKKOR 25-50mm f/4](../../src/lens-data/nikon/NikonAIZoomNikkor2550mmf4.data.ts) | 11/11 | 11 | 11/11 |
| [NIKON NEW NIKKOR 20mm f/4](../../src/lens-data/nikon/NikonNikkor20mmf4.data.ts) | 11/11 | 11 | 11/11 |
| [NIKON NIKKOR Z 35mm f/1.8 S](../../src/lens-data/nikon/NikonZ35f18S.data.ts) | 11/11 | 11 | 11/11 |
| [OLYMPUS M.ZUIKO DIGITAL ED 12mm f/2.0](../../src/lens-data/olympus/OlympusMZuiko12mmf2.data.ts) | 11/11 | 11 | 11/11 |
| [OLYMPUS ZUIKO AUTO-W 18mm f/3.5](../../src/lens-data/olympus/OlympusZuikoAutoW18mmf35.data.ts) | 11/11 | 11 | 11/11 |
| [OLYMPUS ZUIKO DIGITAL ED 150mm f/2.0](../../src/lens-data/olympus/OlympusMZuiko150mmf2ED.data.ts) | 11/11 | 11 | 11/11 |
| [OLYMPUS ZUIKO DIGITAL ED 50mm f/2.0 Macro](../../src/lens-data/olympus/OlympusZuikoDigitalED50mmf2Macro.data.ts) | 11/11 | 11 | 11/11 |
| [OM SYSTEM M.ZUIKO DIGITAL ED 20mm f/1.4 PRO](../../src/lens-data/olympus/OMSystem20mmF14PRO.data.ts) | 11/11 | 11 | 11/11 |
| [PANASONIC LEICA DC VARIO-SUMMILUX 10.9-34mm f/1.7-2.8 ASPH. (Panasonic Lumix LX100 / LX100 II; Leica D-Lux (Typ 109) / D-Lux 7 / D-Lux 8)](../../src/lens-data/panasonic/LeicaDCVarioSummilux10934mmf1728ASPHPanasonicLX100M2.data.ts) | 11/11 | 11 | 11/11 |
| [PANASONIC LUMIX S 20-60mm f/3.5-5.6](../../src/lens-data/panasonic/PanasonicLumixS2060mmf3556.data.ts) | 11/11 | 11 | 11/11 |
| [PANASONIC LUMIX S 35mm f/1.8](../../src/lens-data/panasonic/PanasonicS35mmf18.data.ts) | 11/11 | 11 | 11/11 |
| [PENTAX HD D FA645 MACRO 90mm f/2.8 ED AW SR](../../src/lens-data/pentax/PentaxDFA64590mmf28EDAWSRMacro.data.ts) | 11/11 | 11 | 11/11 |
| [PENTAX SMC FA 100-300mm f/4.7-5.8](../../src/lens-data/pentax/PentaxFA100300mmF4758.data.ts) | 11/11 | 11 | 11/11 |
| [PENTAX SMC PENTAX 18mm f/3.5](../../src/lens-data/pentax/PentaxSMCK18mmf35.data.ts) | 11/11 | 11 | 11/11 |
| [PENTAX SMC ZOOM 85-210mm f/4.5](../../src/lens-data/pentax/PentaxSMCZoom85210mmf45.data.ts) | 11/11 | 11 | 11/11 |
| [RICOH LENS A16 24-85mm f/3.5-5.5 (Ricoh GXR A16)](../../src/lens-data/ricoh/RicohLensA162485mmf3555.data.ts) | 11/11 | 11 | 11/11 |
| [SAMYANG 135mm f/2 ED UMC](../../src/lens-data/samyang/Samyang135mmf2EDUMC.data.ts) | 11/11 | 11 | 11/11 |
| [SAMYANG AF 24mm f/1.8 FE](../../src/lens-data/samyang/SamyangAF24mmf18FE.data.ts) | 11/11 | 11 | 11/11 |
| [SAMYANG AF 85mm f/1.4 FE](../../src/lens-data/samyang/SamyangAF85mmf14.data.ts) | 11/11 | 11 | 11/11 |
| [SIGMA 14mm f/4 (Sigma dp0 Quattro)](../../src/lens-data/sigma/SigmaDp0Quattro14mmf4.data.ts) | 11/11 | 11 | 11/11 |
| [SIGMA 85mm f/1.4 EX DG HSM](../../src/lens-data/sigma/Sigma85mmf14EXDGHSM.data.ts) | 11/11 | 11 | 11/11 |
| [SIGMA 8mm f/3.5 EX DG CIRCULAR FISHEYE](../../src/lens-data/sigma/Sigma8mmf35EXDGCircularFisheye.data.ts) | 11/11 | 11 | 11/11 |
| [SIGMA 90mm f/2.8 DG DN | Contemporary](../../src/lens-data/sigma/Sigma90mmf28DGDN.data.ts) | 11/11 | 11 | 11/11 |
| [SONY E 18-55mm f/3.5-5.6 OSS](../../src/lens-data/sony/SonyE1855mmf3556.data.ts) | 11/11 | 11 | 11/11 |
| [SONY FE 85mm f/1.4 GM](../../src/lens-data/sony/SonyFE85mmF14GM.data.ts) | 11/11 | 11 | 11/11 |
| [YASHICA AUTO YASHINON-DS 20mm f/3.3](../../src/lens-data/yashica/YashicaAutoYashinonDS20mmf33.data.ts) | 11/11 | 11 | 11/11 |
| [YONGNUO YN 33mm f/1.4 DA DSM WL PRO](../../src/lens-data/yongnuo/YongnuoYN33mmf14.data.ts) | 11/11 | 11 | 11/11 |
| [ZEISS BATIS 18mm f/2.8](../../src/lens-data/carl-zeiss-oberkochen/ZeissBatis2818.data.ts) | 11/11 | 11 | 11/11 |
| [ZEISS BATIS 85mm f/1.8](../../src/lens-data/carl-zeiss-oberkochen/ZeissBatis1885.data.ts) | 11/11 | 11 | 11/11 |
| [CANON EF 100mm f/2.8 Macro](../../src/lens-data/canon/CanonEF100mmf28Macro.data.ts) | 10/10 | 10 | 10/10 |
| [CANON EF 135mm f/2 L USM](../../src/lens-data/canon/CanonEF135mmf2LUSM.data.ts) | 10/10 | 10 | 10/10 |
| [CANON EF 200mm f/1.8 L USM](../../src/lens-data/canon/CanonEF200mmf18L.data.ts) | 10/10 | 10 | 10/10 |
| [CANON EF 28-105mm f/4-5.6](../../src/lens-data/canon/CanonEF28105mmf456.data.ts) | 10/10 | 10 | 10/10 |
| [CANON EF 28-70mm f/3.5-4.5 II](../../src/lens-data/canon/CanonEF2870mmf3545II.data.ts) | 10/10 | 10 | 10/10 |
| [CANON EF 28-80mm f/3.5-5.6 II](../../src/lens-data/canon/CanonEF2880mmf3556II.data.ts) | 10/10 | 10 | 10/10 |
| [CANON EF 35mm f/2 IS USM](../../src/lens-data/canon/CanonEF35mmf2ISUSM.data.ts) | 10/10 | 10 | 10/10 |
| [CANON EF-M 28mm f/3.5 Macro IS STM](../../src/lens-data/canon/CanonEFM28mmf34MacroISSTM.data.ts) | 10/10 | 10 | 10/10 |
| [CANON FD 24mm f/1.4 S.S.C. ASPHERICAL](../../src/lens-data/canon/CanonFD24mmf14SSCAspherical.data.ts) | 10/10 | 10 | 10/10 |
| [CANON NEW FD 28mm f/2](../../src/lens-data/canon/CanonNewFD28mmf2.data.ts) | 10/10 | 10 | 10/10 |
| [CANON RF 600mm f/11 IS STM](../../src/lens-data/canon/CanonRF600mmf11ISSTM.data.ts) | 10/10 | 10 | 10/10 |
| [CANON RF-S 14-30mm f/4-6.3 IS STM PZ](../../src/lens-data/canon/CanonRFS1430mmF463ISSTMPZ.data.ts) | 10/10 | 10 | 10/10 |
| [CANON RF-S 55-210mm f/5-7.1 IS STM](../../src/lens-data/canon/CanonRFS55210mmf571ISSTM.data.ts) | 10/10 | 10 | 10/10 |
| [FUJIFILM FUJINON 35mm f/4 (Fujifilm GFX100RF)](../../src/lens-data/fujifilm/FujifilmGFX100RF35mmf4.data.ts) | 10/10 | 10 | 10/10 |
| [FUJIFILM FUJINON GF 63mm f/2.8 R WR](../../src/lens-data/fujifilm/FujifilmFujinonGf63mmf28RWR.data.ts) | 10/10 | 10 | 10/10 |
| [FUJIFILM FUJINON XC 13-33mm f/3.5-6.3 OIS](../../src/lens-data/fujifilm/FujifilmFujinonXC1333mmf3563OIS.data.ts) | 10/10 | 10 | 10/10 |
| [FUJIFILM FUJINON XF 14mm f/2.8 R](../../src/lens-data/fujifilm/FujifilmFujinonXf14mmf28R.data.ts) | 10/10 | 10 | 10/10 |
| [FUJIFILM FUJINON XF 16mm f/2.8 R WR](../../src/lens-data/fujifilm/FujifilmFujinonXf16mmf28RWR.data.ts) | 10/10 | 10 | 10/10 |
| [HASSELBLAD HC 210mm f/4](../../src/lens-data/hasselblad/HasselbladHC210mmf4.data.ts) | 10/10 | 10 | 10/10 |
| [HASSELBLAD HC 50mm f/3.5](../../src/lens-data/hasselblad/HasselbladHC50mmf4.data.ts) | 10/10 | 10 | 10/10 |
| [HASSELBLAD XCD 120mm f/3.5 Macro](../../src/lens-data/hasselblad/HasselbladXCD120mmf35Macro.data.ts) | 10/10 | 10 | 10/10 |
| [HASSELBLAD XCD 65mm f/2.8](../../src/lens-data/hasselblad/HasselbladXCD65mmf28.data.ts) | 10/10 | 10 | 10/10 |
| [LEICA APO-MACRO-ELMARIT-TL 60mm f/2.8 ASPH.](../../src/lens-data/leica/LeicaAPOMacroElmaritTL60mmf28.data.ts) | 10/10 | 10 | 10/10 |
| [LEICA APO-SUMMICRON-M 35mm f/2 ASPH.](../../src/lens-data/leica/LeicaAPO35mmf2.data.ts) | 10/10 | 10 | 10/10 |
| [LEICA SUPER-ANGULON-R 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulonR21mmf4.data.ts) | 10/10 | 10 | 10/10 |
| [MINOLTA AF 35mm f/1.4](../../src/lens-data/minolta/MinoltaAF35mmf14.data.ts) | 10/10 | 10 | 10/10 |
| [NIKON AF DX FISHEYE-NIKKOR 10.5mm f/2.8 G ED](../../src/lens-data/nikon/NikonFisheyeNikkor105mmf28GED.data.ts) | 10/10 | 10 | 10/10 |
| [NIKON AF-I NIKKOR 600mm f/4 D IF-ED](../../src/lens-data/nikon/NikonAFINikkor600mmf4DIFED.data.ts) | 10/10 | 10 | 10/10 |
| [NIKON AF-S NIKKOR 85mm f/1.4 G](../../src/lens-data/nikon/NikonNikkor85f14G.data.ts) | 10/10 | 10 | 10/10 |
| [NIKON AI MICRO-NIKKOR 105mm f/2.8 S](../../src/lens-data/nikon/NikonAIMicroNikkor105mmf28S.data.ts) | 10/10 | 10 | 10/10 |
| [NIKON AI NIKKOR 200mm f/2 S IF-ED](../../src/lens-data/nikon/NikonAiNikkor200mmf2IFED.data.ts) | 10/10 | 10 | 10/10 |
| [NIKON AI-S ZOOM-NIKKOR 35-70mm f/3.5](../../src/lens-data/nikon/NikonAIZoomNikkor3570mmf35.data.ts) | 10/10 | 10 | 10/10 |
| [NIKON FISHEYE-NIKKOR 6mm f/5.6](../../src/lens-data/nikon/NikonFisheyeNikkor6mmf56.data.ts) | 10/10 | 10 | 10/10 |
| [NIKON R-UW AF MICRO-NIKKOR 50mm f/2.8](../../src/lens-data/nikon/NikonRUWMicroNikkor50mmf28.data.ts) | 10/10 | 10 | 10/10 |
| [OLYMPUS J.ZUIKO AUTO-W 24mm f/2](../../src/lens-data/olympus/OlympusZuiko24mmf2J.data.ts) | 10/10 | 10 | 10/10 |
| [OLYMPUS M.ZUIKO DIGITAL ED 75mm f/1.8](../../src/lens-data/olympus/OlympusMZuiko75mmf18.data.ts) | 10/10 | 10 | 10/10 |
| [OLYMPUS ZUIKO AUTO-FISHEYE 16mm f/3.5](../../src/lens-data/olympus/OlympusZuiko16mmf35.data.ts) | 10/10 | 10 | 10/10 |
| [OLYMPUS ZUIKO AUTO-FISHEYE 8mm f/2.8](../../src/lens-data/olympus/OlympusZuikoAutoFisheye8mmf28.data.ts) | 10/10 | 10 | 10/10 |
| [OLYMPUS ZUIKO MC AUTO-ZOOM 35-70mm f/3.6](../../src/lens-data/olympus/OlympusZuikoMC3570mmf36.data.ts) | 10/10 | 10 | 10/10 |
| [PANASONIC LUMIX G FISHEYE 8mm f/3.5](../../src/lens-data/panasonic/PanasonicLumixG8mmf35.data.ts) | 10/10 | 10 | 10/10 |
| [PENTAX SMC A* 200mm f/4 MACRO ED](../../src/lens-data/pentax/PentaxA200mmf4MacroED.data.ts) | 10/10 | 10 | 10/10 |
| [PENTAX SMC FA* 300mm f/2.8 ED [IF]](../../src/lens-data/pentax/PentaxFAStar300mmF28EDIF.data.ts) | 10/10 | 10 | 10/10 |
| [PENTAX SMC ZOOM 28-50mm f/3.5-4.5](../../src/lens-data/pentax/PentaxSMCZoom2850mmf3545.data.ts) | 10/10 | 10 | 10/10 |
| [SAMSUNG 12-24mm f/4-5.6 ED](../../src/lens-data/samsung/SamsungNX1224mmf456ED.data.ts) | 10/10 | 10 | 10/10 |
| [SAMSUNG 85mm f/1.4 ED SSA](../../src/lens-data/samsung/SamsungNX85mmf14EDSSA.data.ts) | 10/10 | 10 | 10/10 |
| [SIGMA 24mm f/3.5 DG DN | Contemporary](../../src/lens-data/sigma/Sigma24mmf35DGDN.data.ts) | 10/10 | 10 | 10/10 |
| [SIGMA 35mm f/2 DG DN | Contemporary](../../src/lens-data/sigma/Sigma35mmf2DGDNContemporary.data.ts) | 10/10 | 10 | 10/10 |
| [SIGMA 50mm f/2.8 (Sigma DP3 Merrill)](../../src/lens-data/sigma/SigmaDP3M50mmf28.data.ts) | 10/10 | 10 | 10/10 |
| [SIGMA 56mm f/1.4 DC DN | Contemporary](../../src/lens-data/sigma/Sigma56mmf14DCDNContemporary.data.ts) | 10/10 | 10 | 10/10 |
| [VILTROX AF 56mm f/1.4 E](../../src/lens-data/viltrox/ViltroxAF56mmf14E.data.ts) | 10/10 | 10 | 10/10 |
| [VOIGTLÄNDER MACRO APO-LANTHAR 125mm f/2.5 SL (Prototype Design)](../../src/lens-data/voigtlander/VoigtlanderMacroApoLanthar125mmf25.data.ts) | 10/10 | 10 | 10/10 |
| [VOIGTLÄNDER NOKTON 23mm f/1.2 Aspherical X-Mount](../../src/lens-data/voigtlander/VoigtlanderNokton23mmf12X.data.ts) | 10/10 | 10 | 10/10 |
| [VOIGTLÄNDER NOKTON 35mm f/1.2 Aspherical](../../src/lens-data/voigtlander/VoigtlanderNokton35mmf12.data.ts) | 10/10 | 10 | 10/10 |
| [VOIGTLÄNDER ULTRA WIDE-HELIAR 12mm f/5.6 Aspherical L39](../../src/lens-data/voigtlander/VoigtlanderUltraWideHeliar12mmf56AsphericalL39.data.ts) | 10/10 | 10 | 10/10 |
| [VOIGTLÄNDER ULTRON Vintage Line 28mm f/2 Aspherical](../../src/lens-data/voigtlander/VoigtlanderUltron28f2.data.ts) | 10/10 | 10 | 10/10 |
| [YONGNUO YN 56mm f/1.4 S DA DSM WL PRO](../../src/lens-data/yongnuo/YongnuoYN56mmf14.data.ts) | 10/10 | 10 | 10/10 |
| [CANON EF 200mm f/2.8 L II USM](../../src/lens-data/canon/CanonEF200mmf28LIIUSM.data.ts) | 9/9 | 9 | 9/9 |
| [CANON EF 28mm f/2.8 IS USM](../../src/lens-data/canon/CanonEF28mmf28ISUSM.data.ts) | 9/9 | 9 | 9/9 |
| [CANON EF 50mm f/2.5 Compact Macro](../../src/lens-data/canon/CanonEF50mmf25CompactMacro.data.ts) | 9/9 | 9 | 9/9 |
| [CANON EF 85mm f/1.8 USM](../../src/lens-data/canon/CanonEF85mmf18USM.data.ts) | 9/9 | 9 | 9/9 |
| [CANON FD 24mm f/2.8 S.S.C.](../../src/lens-data/canon/CanonFD24mmf28SSC.data.ts) | 9/9 | 9 | 9/9 |
| [CANON NEW MACRO FD 200mm f/4](../../src/lens-data/canon/CanonNewMacroFD200mmf4.data.ts) | 9/9 | 9 | 9/9 |
| [CANON RF 16mm f/2.8 STM](../../src/lens-data/canon/CanonRF16mmf28STM.data.ts) | 9/9 | 9 | 9/9 |
| [CARL ZEISS CONTAREX DISTAGON 35mm f/2](../../src/lens-data/carl-zeiss-oberkochen/CarlZeissContarexDistagon35mmf2.data.ts) | 9/9 | 9 | 9/9 |
| [CARL ZEISS DISTAGON T* 28mm f/2](../../src/lens-data/carl-zeiss-oberkochen/ZeissDistagon28mmf2.data.ts) | 9/9 | 9 | 9/9 |
| [CARL ZEISS DISTAGON T* 35mm f/1.4](../../src/lens-data/carl-zeiss-oberkochen/ZeissDistagon35mmf14.data.ts) | 9/9 | 9 | 9/9 |
| [ENNA MÜNCHEN SUPER-LITHAGON 35mm f/1.9](../../src/lens-data/enna-munchen/EnnaMunchenSuperLithagon35mmf19.data.ts) | 9/9 | 9 | 9/9 |
| [FUJIFILM EBC FUJINON W 24mm f/2.8](../../src/lens-data/fujifilm/FujifilmEBCFujinonW24mmf28M42.data.ts) | 9/9 | 9 | 9/9 |
| [FUJIFILM EBC X-FUJINON W 24mm f/2.8 DM](../../src/lens-data/fujifilm/FujifilmXFujinonSW24mmf28DMEBC.data.ts) | 9/9 | 9 | 9/9 |
| [FUJIFILM FUJINON GF 50mm f/3.5 R LM WR](../../src/lens-data/fujifilm/FujifilmFujinonGf50mmf35RLMWR.data.ts) | 9/9 | 9 | 9/9 |
| [FUJIFILM FUJINON XF 35mm f/2 R WR](../../src/lens-data/fujifilm/FujifilmFujinonXf35mmf2RWR.data.ts) | 9/9 | 9 | 9/9 |
| [FUJIFILM FUJINON XF 50mm f/2 R WR](../../src/lens-data/fujifilm/FujifilmFujinonXf50mmf2RWR.data.ts) | 9/9 | 9 | 9/9 |
| [HASSELBLAD HC 150mm f/3.2](../../src/lens-data/hasselblad/HasselbladHC150mmf32.data.ts) | 9/9 | 9 | 9/9 |
| [HASSELBLAD HC 300mm f/4.5](../../src/lens-data/hasselblad/HasselbladHC300mmf45.data.ts) | 9/9 | 9 | 9/9 |
| [HASSELBLAD HC MACRO 120mm f/4](../../src/lens-data/hasselblad/HasselbladHC120mmf4Macro.data.ts) | 9/9 | 9 | 9/9 |
| [HASSELBLAD XCD 45mm f/3.5](../../src/lens-data/hasselblad/HasselbladXCD3545.data.ts) | 9/9 | 9 | 9/9 |
| [KMZ ZENITAR 35mm f/1](../../src/lens-data/kmz/KMZZenitar35mmf1.data.ts) | 9/9 | 9 | 9/9 |
| [KONICA FL-HEXANON AR 300mm f/6.3](../../src/lens-data/konica/KonicaFLHexanonAR300mmf63.data.ts) | 9/9 | 9 | 9/9 |
| [KONICA HEXANON AR 21mm f/2.8](../../src/lens-data/konica/KonicaHexanonAR21mmf28.data.ts) | 9/9 | 9 | 9/9 |
| [KONICA ZOOM-HEXANON AR 35-70mm f/3.5](../../src/lens-data/konica/KonicaZoomHexanonAR3570mmf35.data.ts) | 9/9 | 9 | 9/9 |
| [LEICA SUMMILUX-M 35mm f/1.4 ASPHERICAL](../../src/lens-data/leica/LeicaSummiluxM35mmf14Aspherical.data.ts) | 9/9 | 9 | 9/9 |
| [MAMIYA MACRO 120mm f/4 (JP 2003-185916 A Design)](../../src/lens-data/mamiya/MamiyaMacro120mmf4JP2003185916.data.ts) | 9/9 | 9 | 9/9 |
| [MAMIYA-SEKOR ZOOM E 28-50mm f/3.5-4.5](../../src/lens-data/mamiya/MamiyaSekorZoomE2850mmf3545.data.ts) | 9/9 | 9 | 9/9 |
| [MEIKE AF 85mm f/1.8 FF STM](../../src/lens-data/meike/Meike85mmf18.data.ts) | 9/9 | 9 | 9/9 |
| [NIKON 1 NIKKOR 11-27.5mm f/3.5-5.6](../../src/lens-data/nikon/Nikon1Nikkor1127mmf3556.data.ts) | 9/9 | 9 | 9/9 |
| [NIKON 1 NIKKOR 32mm f/1.2](../../src/lens-data/nikon/Nikon1Nikkor32mmf12.data.ts) | 9/9 | 9 | 9/9 |
| [NIKON 1 NIKKOR VR 10-30mm f/3.5-5.6 PD-ZOOM](../../src/lens-data/nikon/Nikon1NikkorVR1030mmf3556PDZoom.data.ts) | 9/9 | 9 | 9/9 |
| [NIKON AF-S DX MICRO-NIKKOR 40mm f/2.8 G](../../src/lens-data/nikon/NikonAFSDXMicroNikkor40mmf28G.data.ts) | 9/9 | 9 | 9/9 |
| [NIKON AI AF MICRO-NIKKOR 105mm f/2.8 S](../../src/lens-data/nikon/NikonAiAFMicroNikkor105mmf28S.data.ts) | 9/9 | 9 | 9/9 |
| [NIKON AI NIKKOR 35mm f/1.4 S](../../src/lens-data/nikon/NikonAINikkor35mmf14S.data.ts) | 9/9 | 9 | 9/9 |
| [NIKON MEDICAL-NIKKOR 120mm f/4 IF](../../src/lens-data/nikon/NikonMedicalNikkor120mmf4IF.data.ts) | 9/9 | 9 | 9/9 |
| [NIKON NIKKOR-N 5cm f/1.1](../../src/lens-data/nikon/NikonN5cmf11.data.ts) | 9/9 | 9 | 9/9 |
| [NIKON NIKKOR-N AUTO 24mm f/2.8](../../src/lens-data/nikon/NikonNikkorAuto24f28.data.ts) | 9/9 | 9 | 9/9 |
| [NIKON PC-E MICRO-NIKKOR 45mm f/2.8 D ED](../../src/lens-data/nikon/NikonMicroNikkorPCE45mmf28D.data.ts) | 9/9 | 9 | 9/9 |
| [OLYMPUS M.ZUIKO DIGITAL 17mm f/1.8](../../src/lens-data/olympus/OlympusMZuiko17mmf18.data.ts) | 9/9 | 9 | 9/9 |
| [OLYMPUS M.ZUIKO DIGITAL 25mm f/1.8](../../src/lens-data/olympus/OlympusMZuiko25mmf18.data.ts) | 9/9 | 9 | 9/9 |
| [OLYMPUS ZUIKO AUTO-MACRO 50mm f/2](../../src/lens-data/olympus/OlympusZuikoAutoMacro50mmf2.data.ts) | 9/9 | 9 | 9/9 |
| [OLYMPUS ZUIKO AUTO-MACRO 90mm f/2](../../src/lens-data/olympus/OlympusZuikoAutoMacro90mmf2.data.ts) | 9/9 | 9 | 9/9 |
| [OLYMPUS ZUIKO AUTO-W 28mm f/2](../../src/lens-data/olympus/OlympusZuikoAutoW28mmf2.data.ts) | 9/9 | 9 | 9/9 |
| [PANASONIC LEICA DG SUMMILUX 25mm f/1.4 ASPH.](../../src/lens-data/panasonic/PanasonicLeicaDG25mmf14.data.ts) | 9/9 | 9 | 9/9 |
| [PENTAX DA 35mm f/2.8 Macro Limited](../../src/lens-data/pentax/PentaxDA35mmf28MacroLimited.data.ts) | 9/9 | 9 | 9/9 |
| [PENTAX HD DA 20-40mm f/2.8-4 ED Limited DC WR](../../src/lens-data/pentax/HDPentaxDA2040mmF284EDLimitedDCWR.data.ts) | 9/9 | 9 | 9/9 |
| [PENTAX SMC 6x7 SHIFT 75mm f/4.5](../../src/lens-data/pentax/PentaxSMC6x7Shift75mmf45.data.ts) | 9/9 | 9 | 9/9 |
| [PENTAX SMC A 645 45mm f/2.8](../../src/lens-data/pentax/Pentax645A45mmf28.data.ts) | 9/9 | 9 | 9/9 |
| [PENTAX SMC DA* 55mm f/1.4 SDM](../../src/lens-data/pentax/PentaxDAStar55mmf14.data.ts) | 9/9 | 9 | 9/9 |
| [PENTAX SMC FA 645 120mm f/4 Macro](../../src/lens-data/pentax/Pentax645FA120mmf4.data.ts) | 9/9 | 9 | 9/9 |
| [PENTAX SMC FA* 200mm f/2.8 ED [IF]](../../src/lens-data/pentax/PentaxFAStar200mmF28EDIF.data.ts) | 9/9 | 9 | 9/9 |
| [PENTAX SMC FA* 300mm f/4.5 ED [IF]](../../src/lens-data/pentax/PentaxFAStar300mmF45EDIF.data.ts) | 9/9 | 9 | 9/9 |
| [PENTAX SMC PENTAX 24mm f/2.8](../../src/lens-data/pentax/PentaxSMCK24mmf28.data.ts) | 9/9 | 9 | 9/9 |
| [RICOH GR LENS A12 28mm f/2.5 (Ricoh GXR A12)](../../src/lens-data/ricoh/RicohGXRA1218mmf25.data.ts) | 9/9 | 9 | 9/9 |
| [SIGMA 17mm f/4 DG DN | Contemporary](../../src/lens-data/sigma/Sigma17mmf4DGDNContemporary.data.ts) | 9/9 | 9 | 9/9 |
| [SIGMA 19mm f/2.8 (Sigma DP1 Merrill)](../../src/lens-data/sigma/SigmaDP1Merrill.data.ts) | 9/9 | 9 | 9/9 |
| [SIGMA 30mm f/1.4 DC HSM | Art](../../src/lens-data/sigma/Sigma30mmf14DCHSMA.data.ts) | 9/9 | 9 | 9/9 |
| [SIGMA APO MACRO 180mm f/5.6 UC](../../src/lens-data/sigma/SigmaAPOMacro180mmf56UC.data.ts) | 9/9 | 9 | 9/9 |
| [SONY E 50mm f/1.8 OSS](../../src/lens-data/sony/SonyE50mmf18OSS.data.ts) | 9/9 | 9 | 9/9 |
| [SONY E PZ 16-50mm f/3.5-5.6 OSS](../../src/lens-data/sony/SonyEPZ1650mmf3556OSS.data.ts) | 9/9 | 9 | 9/9 |
| [SONY FE 28-70mm f/3.5-5.6 OSS](../../src/lens-data/sony/SonyFE2870mmf3556.data.ts) | 9/9 | 9 | 9/9 |
| [SONY FE 28mm f/2](../../src/lens-data/sony/SonyFE28mmf2.data.ts) | 9/9 | 9 | 9/9 |
| [TAMRON 45.3mm f/2.8 MACRO (US 7,286,303 Design)](../../src/lens-data/tamron/TamronMacro45mmf28US7286303.data.ts) *(hidden)* | 9/9 | 9 | 9/9 |
| [TOKINA AT-X 300 AF PRO 300mm f/2.8](../../src/lens-data/tokina/TokinaATX300AFPRO300mmf28.data.ts) | 9/9 | 9 | 9/9 |
| [VOIGTLÄNDER APO-LANTHAR 180mm f/4 SL Close Focus](../../src/lens-data/voigtlander/VoigtlanderApoLanthar180mmf4.data.ts) | 9/9 | 9 | 9/9 |
| [VOIGTLÄNDER MACRO APO-ULTRON 35mm f/2 X-Mount](../../src/lens-data/voigtlander/VoigtlanderMacroAPOUltron35mmf2X.data.ts) | 9/9 | 9 | 9/9 |
| [VOIGTLÄNDER NOKTON 50mm f/1 Aspherical](../../src/lens-data/voigtlander/VoigtlanderNokton50f1.data.ts) | 9/9 | 9 | 9/9 |
| [VOIGTLÄNDER NOKTON 50mm f/1.2 X-Mount](../../src/lens-data/voigtlander/VoigtlanderNoktonX50mmf12.data.ts) | 9/9 | 9 | 9/9 |
| [YASHICA ML 24mm f/2.8](../../src/lens-data/yashica/YashicaML24mmf28.data.ts) | 9/9 | 9 | 9/9 |
| [YONGNUO YN 50mm f/1.4](../../src/lens-data/yongnuo/YongnuoYN50mmf14.data.ts) | 9/9 | 9 | 9/9 |
| [YONGNUO YN 85mm f/1.8 S DF DSM](../../src/lens-data/yongnuo/YongnuoYN85mmf18SDFDSM.data.ts) | 9/9 | 9 | 9/9 |
| [CANON 35mm f/1.5](../../src/lens-data/canon/Canon35mmf15LTM.data.ts) | 8/8 | 8 | 8/8 |
| [CANON EF 100mm f/2 USM](../../src/lens-data/canon/CanonEF100mmf2USM.data.ts) | 8/8 | 8 | 8/8 |
| [CANON EF 15mm f/2.8 Fisheye](../../src/lens-data/canon/CanonEF15mmf28.data.ts) | 8/8 | 8 | 8/8 |
| [CANON EF 50mm f/1.2 L USM](../../src/lens-data/canon/CanonEF50mmf12LUSM.data.ts) | 8/8 | 8 | 8/8 |
| [CANON FD 50mm f/1.2 L](../../src/lens-data/canon/CanonFD50mmf12L.data.ts) | 8/8 | 8 | 8/8 |
| [CANON NEW FD 35-70mm f/4](../../src/lens-data/canon/CanonNewFD3570mmf4.data.ts) | 8/8 | 8 | 8/8 |
| [CANON RF 24-50mm f/4.5-6.3 IS STM](../../src/lens-data/canon/CanonRF2450mmf463.data.ts) | 8/8 | 8 | 8/8 |
| [CARL ZEISS DISTAGON T* 25mm f/2.8 (C/Y)](../../src/lens-data/carl-zeiss-oberkochen/ZeissDistagonTf2825mmContax.data.ts) | 8/8 | 8 | 8/8 |
| [CARL ZEISS DISTAGON T* 35mm f/2 (Zeiss ZX1)](../../src/lens-data/carl-zeiss-oberkochen/ZeissZX1Distagon35mmf2.data.ts) | 8/8 | 8 | 8/8 |
| [CARL ZEISS PRO-TESSAR 35mm f/3.2](../../src/lens-data/carl-zeiss-oberkochen/CarlZeissProTessar35mmf32.data.ts) | 8/8 | 8 | 8/8 |
| [CARL ZEISS S-BIOGON 40mm f/5.6](../../src/lens-data/carl-zeiss-oberkochen/ZeissSBiogonf5640mm.data.ts) | 8/8 | 8 | 8/8 |
| [CARL ZEISS ULTRA PRIME SONNAR T* 135mm T1.9](../../src/lens-data/carl-zeiss-oberkochen/ZeissUltraPrimeSonnarT135mmT19.data.ts) | 8/8 | 8 | 8/8 |
| [FUJIFILM EBC FUJINON-W 35mm f/1.9](../../src/lens-data/fujifilm/FujifilmFujinonW35mmf19.data.ts) | 8/8 | 8 | 8/8 |
| [FUJIFILM FUJINON SW S 50mm f/5.6](../../src/lens-data/fujifilm/FujifilmFujinonSWS50mmf56.data.ts) | 8/8 | 8 | 8/8 |
| [FUJIFILM FUJINON XF 18mm f/2 R](../../src/lens-data/fujifilm/FujifilmXF18mmf2.data.ts) | 8/8 | 8 | 8/8 |
| [FUJIFILM FUJINON XF 23mm f/2.8 R WR](../../src/lens-data/fujifilm/FujifilmXF23mmf28RWR.data.ts) | 8/8 | 8 | 8/8 |
| [FUJIFILM FUJINON XF 35mm f/1.4 R](../../src/lens-data/fujifilm/FujifilmXF35mmf14R.data.ts) | 8/8 | 8 | 8/8 |
| [KMZ ZENITAR 50mm f/1.2 S](../../src/lens-data/kmz/KMZZenitar50mmf12S.data.ts) | 8/8 | 8 | 8/8 |
| [KONICA HEXANON AR 24mm f/2.8](../../src/lens-data/konica/KonicaHexanonAR24mmf28.data.ts) | 8/8 | 8 | 8/8 |
| [KONICA UC HEXANON AR 28mm f/1.8](../../src/lens-data/konica/KonicaUCHexanonAR28mmf18.data.ts) | 8/8 | 8 | 8/8 |
| [KONICA ZOOM-HEXANON AR 35-70mm f/4](../../src/lens-data/konica/KonicaZoomHexanonAR3570mmf4.data.ts) | 8/8 | 8 | 8/8 |
| [LEICA ELMARIT 28mm f/2.8 (11801)](../../src/lens-data/leica/LeicaElmarit28mmf28.data.ts) | 8/8 | 8 | 8/8 |
| [LEICA ELMARIT-R 28mm f/2.8](../../src/lens-data/leica/LeicaElmaritR28mmf28TableIII.data.ts) | 8/8 | 8 | 8/8 |
| [LEICA SUMMICRON 35mm f/2 I](../../src/lens-data/leica/LeicaSummicron35mmf2I.data.ts) | 8/8 | 8 | 8/8 |
| [LEICA SUPER-ANGULON-M 21mm f/3.4](../../src/lens-data/leica/LeicaSuperAngulonM21mmf34.data.ts) | 8/8 | 8 | 8/8 |
| [MAMIYA AF APO 300mm f/4.5 IF](../../src/lens-data/mamiya/MamiyaAFAPO300mmf45IF.data.ts) | 8/8 | 8 | 8/8 |
| [MAMIYA-SEKOR C 55mm f/2.8 N](../../src/lens-data/mamiya/MamiyaSekorC55mmf28N.data.ts) | 8/8 | 8 | 8/8 |
| [MINOLTA AF REFLEX 500mm f/8](../../src/lens-data/minolta/MinoltaAFReflex500mmf8.data.ts) | 8/8 | 8 | 8/8 |
| [MINOLTA MD APO TELE 600mm f/6.3](../../src/lens-data/minolta/Minolta600mmf63MDApoTele.data.ts) | 8/8 | 8 | 8/8 |
| [NIKON AF FISHEYE-NIKKOR 16mm f/2.8 D](../../src/lens-data/nikon/NikonAFFisheyeNikkor16mmf28D.data.ts) | 8/8 | 8 | 8/8 |
| [NIKON AF MICRO-NIKKOR 60mm f/2.8 D](../../src/lens-data/nikon/NikonAFMicroNikkor60mmf28D.data.ts) | 8/8 | 8 | 8/8 |
| [NIKON AF ZOOM-NIKKOR 28-80mm f/3.5-5.6 D](../../src/lens-data/nikon/NikonAFZoomNikkor2880mmf3556.data.ts) | 8/8 | 8 | 8/8 |
| [NIKON AF ZOOM-NIKKOR 35-70mm f/3.3-4.5](../../src/lens-data/nikon/NikonAFZoomNikkor3570mmf3345.data.ts) | 8/8 | 8 | 8/8 |
| [NIKON AF ZOOM-NIKKOR 35-80mm f/4-5.6 D (New)](../../src/lens-data/nikon/NikonAFZoomNikkor3580mmf456DNew.data.ts) | 8/8 | 8 | 8/8 |
| [NIKON AI NIKKOR 28mm f/2.8 S](../../src/lens-data/nikon/NikonAINikkor28mmf28S.data.ts) | 8/8 | 8 | 8/8 |
| [NIKON NIKKOR-O 2.1cm f/4](../../src/lens-data/nikon/NikonNikkorO21mmf4.data.ts) | 8/8 | 8 | 8/8 |
| [NIKON PC-NIKKOR 35mm f/2.8](../../src/lens-data/nikon/NikonPCNikkor35mmf28.data.ts) | 8/8 | 8 | 8/8 |
| [NIKON SERIES E ZOOM 36-72mm f/3.5](../../src/lens-data/nikon/NikonSeriesEZoom3672mmf35.data.ts) | 8/8 | 8 | 8/8 |
| [OLYMPUS H.ZUIKO AUTO-W 24mm f/2.8](../../src/lens-data/olympus/OlympusZuiko24mmf28.data.ts) | 8/8 | 8 | 8/8 |
| [OLYMPUS H.ZUIKO AUTO-W 24mm f/2.8 (US 3,994,574 Design)](../../src/lens-data/olympus/OlympusZuikoAutoW24mmf28.data.ts) | 8/8 | 8 | 8/8 |
| [OLYMPUS H.ZUIKO AUTO-W 35mm f/2](../../src/lens-data/olympus/OlympusHZuiko35mmf2.data.ts) | 8/8 | 8 | 8/8 |
| [OLYMPUS ZUIKO AUTO-T 350mm f/2.8](../../src/lens-data/olympus/OlympusZuikoAutoT350mmf28.data.ts) | 8/8 | 8 | 8/8 |
| [P. ANGÉNIEUX DEM 180mm f/2.3 APO](../../src/lens-data/angenieux/AngenieuxDEM180mmf23APO.data.ts) | 8/8 | 8 | 8/8 |
| [PENTAX SMC F 135mm f/2.8 [IF]](../../src/lens-data/pentax/PentaxF135mmf28IF.data.ts) | 8/8 | 8 | 8/8 |
| [PENTAX SMC M 20mm f/4](../../src/lens-data/pentax/PentaxM20mmf4.data.ts) | 8/8 | 8 | 8/8 |
| [PENTAX SMC M* 300mm f/4](../../src/lens-data/pentax/PentaxMStar300mmf4.data.ts) | 8/8 | 8 | 8/8 |
| [PENTAX SUPER-TAKUMAR 35mm f/2](../../src/lens-data/pentax/PentaxSuperTakumar35mmf2.data.ts) | 8/8 | 8 | 8/8 |
| [PENTAX SUPER-TAKUMAR 50mm f/1.4 (8-element)](../../src/lens-data/pentax/PentaxSuperTakumar50mmf14EightElement.data.ts) | 8/8 | 8 | 8/8 |
| [PENTAX-01 STANDARD PRIME 8.5mm f/1.9](../../src/lens-data/pentax/Pentax01StandardPrime85mmF19.data.ts) | 8/8 | 8 | 8/8 |
| [RICOH GR LENS 6.0mm f/1.9 (Ricoh GR DIGITAL III)](../../src/lens-data/ricoh/RicohGRDigitalIII60mmF19.data.ts) | 8/8 | 8 | 8/8 |
| [RICOH GR LENS 6.0mm f/1.9 (Ricoh GR DIGITAL IV)](../../src/lens-data/ricoh/Ricoh60mmf19VCGRD.data.ts) | 8/8 | 8 | 8/8 |
| [RODENSTOCK GRANDAGON-N 75mm f/4.5](../../src/lens-data/rodenstock/RodenstockGrandagonN75mmf45.data.ts) | 8/8 | 8 | 8/8 |
| [RODENSTOCK GRANDAGON-N 90mm f/4.5](../../src/lens-data/rodenstock/RodenstockGrandagonN90mmf45.data.ts) | 8/8 | 8 | 8/8 |
| [SCHNEIDER-KREUZNACH CINEGON 6.5mm f/1.9](../../src/lens-data/schneider-kreuznach/SchneiderCinegon1965.data.ts) | 8/8 | 8 | 8/8 |
| [SCHNEIDER-KREUZNACH SUPER-ANGULON 75mm f/5.6](../../src/lens-data/schneider-kreuznach/SchneiderSuperAngulon75mmf56.data.ts) | 8/8 | 8 | 8/8 |
| [SIGMA 30mm f/2.8 (Sigma DP2 Merrill)](../../src/lens-data/sigma/SigmaDp2M30mmf28.data.ts) | 8/8 | 8 | 8/8 |
| [SIGMA 45mm f/2.8 DG DN | Contemporary](../../src/lens-data/sigma/Sigma45mmf28DGDN.data.ts) | 8/8 | 8 | 8/8 |
| [SIGMA 60mm f/2.8 DN | Art](../../src/lens-data/sigma/Sigma60mmf28DN.data.ts) | 8/8 | 8 | 8/8 |
| [SIGMA H.L. WIDE 28mm f/2.8](../../src/lens-data/sigma/SigmaHLWide28mmf28.data.ts) | 8/8 | 8 | 8/8 |
| [SONY PLANAR T* 50mm f/1.4 ZA SSM](../../src/lens-data/sony/SonyPlanarT50mmf14ZA.data.ts) | 8/8 | 8 | 8/8 |
| [SONY SONNAR T* E 24mm f/1.8 ZA](../../src/lens-data/sony/SonyFE24mmf18ZA.data.ts) | 8/8 | 8 | 8/8 |
| [SONY ZEISS SONNAR T* 35mm f/2 (Sony DSC-RX1 family)](../../src/lens-data/sony/ZeissSonnar35mmf2SonyDSCRX1.data.ts) | 8/8 | 8 | 8/8 |
| [VIVITAR 24mm f/2](../../src/lens-data/vivitar/Vivitar24mmf2.data.ts) | 8/8 | 8 | 8/8 |
| [VIVITAR 28mm f/2](../../src/lens-data/vivitar/Vivitar28mmf2.data.ts) | 8/8 | 8 | 8/8 |
| [VIVITAR SERIES 1 90mm f/2.5 MACRO](../../src/lens-data/vivitar/VivitarSeries190mmf25Macro.data.ts) | 8/8 | 8 | 8/8 |
| [VOIGTLÄNDER APO-LANTHAR 50mm f/3.5 (Type II) VM](../../src/lens-data/voigtlander/VoigtlanderAPOLanthar50mmf35VM.data.ts) | 8/8 | 8 | 8/8 |
| [VOIGTLÄNDER APO-ULTRON 90mm f/2 VM](../../src/lens-data/voigtlander/VoigtlanderAPOUltron90mmf2VM.data.ts) | 8/8 | 8 | 8/8 |
| [VOIGTLÄNDER COLOR-SKOPAR 28mm f/2.8 Aspherical](../../src/lens-data/voigtlander/VoigtlanderColorSkopar28mmf28.data.ts) | 8/8 | 8 | 8/8 |
| [VOIGTLÄNDER NOKTON 35mm f/1.2 X-Mount](../../src/lens-data/voigtlander/VoigtlanderNokton35mmf12X.data.ts) | 8/8 | 8 | 8/8 |
| [VOIGTLÄNDER SUPER WIDE-HELIAR 15mm f/4.5 Aspherical SL](../../src/lens-data/voigtlander/VoigtlanderSuperWideHeliar15mmf45AsphericalSL.data.ts) | 8/8 | 8 | 8/8 |
| [VOIGTLÄNDER ULTRON 35mm f/1.7 Aspherical L39](../../src/lens-data/voigtlander/VoigtlanderUltron35mmf17AsphericalL39.data.ts) | 8/8 | 8 | 8/8 |
| [YASHICA YASHINON-DX 21mm f/3.3](../../src/lens-data/yashica/YashicaYashinonDX21mmf33.data.ts) | 8/8 | 8 | 8/8 |
| [7ARTISANS 40mm f/5.6 (CN 221175107 U Design)](../../src/lens-data/7artisans/SevenArtisansCN221175107.data.ts) | 7/7 | 7 | 7/7 |
| [CANON 35mm f/1.8](../../src/lens-data/canon/Canon35mmf18LTM.data.ts) | 7/7 | 7 | 7/7 |
| [CANON 50mm f/0.95](../../src/lens-data/canon/Canon50mmf095Canon7.data.ts) | 7/7 | 7 | 7/7 |
| [CANON 50mm f/1.2](../../src/lens-data/canon/Canon50mmf12.data.ts) | 7/7 | 7 | 7/7 |
| [CANON EF 300mm f/4 L USM](../../src/lens-data/canon/CanonEF300mmf4LUSM.data.ts) | 7/7 | 7 | 7/7 |
| [CANON EF 35mm f/2](../../src/lens-data/canon/CanonEF35mmf2.data.ts) | 7/7 | 7 | 7/7 |
| [CANON EF 400mm f/5.6 L USM](../../src/lens-data/canon/CanonEF400mmf56LUSM.data.ts) | 7/7 | 7 | 7/7 |
| [CANON EF 50mm f/1.4 USM](../../src/lens-data/canon/CanonEF50mmf14USM.data.ts) | 7/7 | 7 | 7/7 |
| [CANON EF-M 22mm f/2 STM](../../src/lens-data/canon/CanonEFM22mmf2STM.data.ts) | 7/7 | 7 | 7/7 |
| [CANON FD 28mm f/2.8 S.C.](../../src/lens-data/canon/CanonFD28mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [CANON NEW FD 200mm f/4](../../src/lens-data/canon/CanonNewFD200mmf4.data.ts) | 7/7 | 7 | 7/7 |
| [CANON NEW FD 28mm f/2.8](../../src/lens-data/canon/CanonNewFD28mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [CANON NEW FD 50mm f/1.2](../../src/lens-data/canon/CanonFDn50f12.data.ts) | 7/7 | 7 | 7/7 |
| [CANON R 58mm f/1.2](../../src/lens-data/canon/CanonR58mmf12.data.ts) | 7/7 | 7 | 7/7 |
| [CANON RF-S 18-45mm f/4.5-6.3 IS STM](../../src/lens-data/canon/CanonRFS1845mmf4563ISSTM.data.ts) | 7/7 | 7 | 7/7 |
| [CANON SERENAR 85mm f/1.5](../../src/lens-data/canon/CanonSerenar85mmf15.data.ts) | 7/7 | 7 | 7/7 |
| [CARL ZEISS B-DISTAGON 35mm f/4 (Contarex)](../../src/lens-data/carl-zeiss-oberkochen/ZeissDistagon35mmf4.data.ts) | 7/7 | 7 | 7/7 |
| [CARL ZEISS BIOGON 35mm f/2.8 (post-war Contax)](../../src/lens-data/carl-zeiss-oberkochen/ZeissBiogon35mmf28ContaxOpton.data.ts) | 7/7 | 7 | 7/7 |
| [CARL ZEISS JENA 100mm f/2 (DE 630,224 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaDE630224.data.ts) | 7/7 | 7 | 7/7 |
| [CARL ZEISS JENA BIOGON 35mm f/2.8 (pre-war)](../../src/lens-data/carl-zeiss-jena/ZeissBiogon35mmf28Prewar.data.ts) | 7/7 | 7 | 7/7 |
| [CARL ZEISS JENA PRAKTICAR 50mm f/1.4](../../src/lens-data/carl-zeiss-jena/ZeissPlanar50mmf14Praktica.data.ts) | 7/7 | 7 | 7/7 |
| [CARL ZEISS PLANAR T* 50mm f/1.4](../../src/lens-data/carl-zeiss-oberkochen/CarlZeissPlanarT50mmf14.data.ts) | 7/7 | 7 | 7/7 |
| [ENNA MÜNCHEN LITHAGON 24mm f/4](../../src/lens-data/enna-munchen/EnnaMunchenLithagon24mmf4.data.ts) | 7/7 | 7 | 7/7 |
| [FUJIFILM FUJINON XF 27mm f/2.8](../../src/lens-data/fujifilm/FujifilmFujinonXf27mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [FUJIFILM FUJINON-Z 43-75mm f/3.5-4.5](../../src/lens-data/fujifilm/FujifilmFujinonZ4375mmf3545.data.ts) | 7/7 | 7 | 7/7 |
| [FUJIFILM SUPER EBC FUJINON 45mm f/4 (Fujifilm GA645W/GA645Wi Professional)](../../src/lens-data/fujifilm/FujifilmGA645WidePro45mmf4.data.ts) | 7/7 | 7 | 7/7 |
| [FUJIFILM SUPER EBC FUJINON 60mm f/4 (Fujifilm GA645 Professional)](../../src/lens-data/fujifilm/FujifilmGA645Pro60mmf4.data.ts) | 7/7 | 7 | 7/7 |
| [KODAK 100mm f/1.5 (US 2,259,004 Design)](../../src/lens-data/kodak/KodakUS2259004.data.ts) | 7/7 | 7 | 7/7 |
| [KONICA HEXANON 60mm f/1.2 L](../../src/lens-data/konica/KonicaHexanon60mmf12.data.ts) | 7/7 | 7 | 7/7 |
| [KONICA HEXAR 35mm f/2 (Konica Hexar AF)](../../src/lens-data/konica/KonicaHexar35mmf2.data.ts) | 7/7 | 7 | 7/7 |
| [KONICA LENS 35-70mm f/3.6-6.8 (Konica Big Mini Zoom BM-310Z)](../../src/lens-data/konica/KonicaBigMiniBM310Z3570mmf3668.data.ts) | 7/7 | 7 | 7/7 |
| [LEICA SUMMILUX-M 35mm f/1.4](../../src/lens-data/leica/LeicaSummilux35mmf14.data.ts) | 7/7 | 7 | 7/7 |
| [LEICA SUMMILUX-M 50mm f/1.4 II](../../src/lens-data/leica/LeicaSummiluxM50mmf14II.data.ts) | 7/7 | 7 | 7/7 |
| [LEITZ 100mm f/1.5 (DE 647,830 Design)](../../src/lens-data/leica/LeitzDE647830.data.ts) | 7/7 | 7 | 7/7 |
| [MAMIYA APO-SEKOR Z 250mm f/4.5](../../src/lens-data/mamiya/MamiyaAPOSekorZ250mmf45.data.ts) | 7/7 | 7 | 7/7 |
| [MAMIYA N 210mm f/8 L](../../src/lens-data/mamiya/Mamiya7210mmf8NL.data.ts) | 7/7 | 7 | 7/7 |
| [MAMIYA SEKOR AF 55mm f/2.8](../../src/lens-data/mamiya/MamiyaSekorAF55mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [MEIKE 50mm f/0.95](../../src/lens-data/meike/Meike50mmf095.data.ts) | 7/7 | 7 | 7/7 |
| [MINOLTA AF 135mm f/2.8](../../src/lens-data/minolta/MinoltaAF135mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [MINOLTA AF 35mm f/2](../../src/lens-data/minolta/MinoltaAF35mmf2.data.ts) | 7/7 | 7 | 7/7 |
| [MINOLTA MC W.ROKKOR-SG 28mm f/3.5](../../src/lens-data/minolta/Minolta28mmf35MCWRokkorv2.data.ts) | 7/7 | 7 | 7/7 |
| [MINOLTA MD 28mm f/2.8 (7 elements / 7 groups)](../../src/lens-data/minolta/Minolta28mmf28MD.data.ts) | 7/7 | 7 | 7/7 |
| [MIRANDA AUTO E 50mm f/1.4](../../src/lens-data/miranda/MirandaAutoE50mmf14.data.ts) | 7/7 | 7 | 7/7 |
| [NIKON AF DC-NIKKOR 135mm f/2 D](../../src/lens-data/nikon/NikonAFDCNikkor135mmf2.data.ts) | 7/7 | 7 | 7/7 |
| [NIKON AI NIKKOR 600mm f/5.6 IF-ED](../../src/lens-data/nikon/NikonAINikkor600mmf56IFED.data.ts) | 7/7 | 7 | 7/7 |
| [NIKON AI NIKKOR 85mm f/1.4 S](../../src/lens-data/nikon/Nikon85f14AIS.data.ts) | 7/7 | 7 | 7/7 |
| [NIKON AI-S NIKKOR 50mm f/1.2](../../src/lens-data/nikon/NikonAISNikkor50mmf12.data.ts) | 7/7 | 7 | 7/7 |
| [NIKON NIKKOR AUTO 28mm f/2.8](../../src/lens-data/nikon/NikonNewNikkorAuto28mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [NIKON NIKKOR-S AUTO 5.8cm f/1.4](../../src/lens-data/nikon/NikonNikkorSAuto58mmf14.data.ts) | 7/7 | 7 | 7/7 |
| [NIKON NIKKOR-S AUTO 50mm f/1.4](../../src/lens-data/nikon/NikonNikkorSAuto50mmf14.data.ts) | 7/7 | 7 | 7/7 |
| [NIKON NIKKOR-S AUTO 5cm f/2](../../src/lens-data/nikon/NikonNikkorSAuto50mmf2.data.ts) | 7/7 | 7 | 7/7 |
| [NIKON NIKKOR-SW 90mm f/4.5](../../src/lens-data/nikon/NikonNikkorSW90mmf45.data.ts) | 7/7 | 7 | 7/7 |
| [NIKON ZOOM-NIKKOR 5.6-16.8mm f/2.7-4.8 (Nikon COOLPIX SQ)](../../src/lens-data/nikon/NikonZoomNikkor56168mmf2748CoolpixSQ.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS G.ZUIKO AUTO-S 40mm f/1.4](../../src/lens-data/olympus/OlympusPenFZuiko40mmf14.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS G.ZUIKO AUTO-S 50mm f/1.4](../../src/lens-data/olympus/OlympusZuikoAutoS50mmf14.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS G.ZUIKO AUTO-S 55mm f/1.2](../../src/lens-data/olympus/OlympusZuikoAutoS55mmf12.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS G.ZUIKO AUTO-T 60mm f/1.5](../../src/lens-data/olympus/OlympusPenFZuiko60mmf15.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS G.ZUIKO AUTO-W 20mm f/3.5](../../src/lens-data/olympus/OlympusPenFZuiko20mmf35.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS G.ZUIKO AUTO-W 21mm f/3.5](../../src/lens-data/olympus/OlympusGZuikoAutoW21mmf35.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS G.ZUIKO AUTO-W 25mm f/2.8](../../src/lens-data/olympus/OlympusPenFZuiko25mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS G.ZUIKO AUTO-W 28mm f/3.5](../../src/lens-data/olympus/OlympusZuiko28mmf35.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS M.ZUIKO DIGITAL ED 30mm f/3.5 Macro](../../src/lens-data/olympus/OlympusMZuiko30mmf35Macro.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS S ZUIKO MC AUTO-ZOOM 35-70mm f/4](../../src/lens-data/olympus/OlympusSZuikoMCAutoZoom3570mmf4.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS ZUIKO AUTO-S 50mm f/1.2](../../src/lens-data/olympus/OlympusZuikoAutoS50mmf12.data.ts) | 7/7 | 7 | 7/7 |
| [OLYMPUS ZUIKO AUTO-T 100mm f/2](../../src/lens-data/olympus/OlympusZuikoAutoT100mmf2.data.ts) | 7/7 | 7 | 7/7 |
| [PENTAX SMC A 28mm f/2.8](../../src/lens-data/pentax/PentaxA28mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [PENTAX SMC A ZOOM 35-70mm f/4](../../src/lens-data/pentax/PentaxA3570mmf4.data.ts) | 7/7 | 7 | 7/7 |
| [PENTAX SMC A* 135mm f/1.8](../../src/lens-data/pentax/PentaxA135mmf18.data.ts) | 7/7 | 7 | 7/7 |
| [PENTAX SMC FA 645 150mm f/2.8 [IF]](../../src/lens-data/pentax/Pentax645FA150mmf28IF.data.ts) | 7/7 | 7 | 7/7 |
| [PENTAX SMC FA 645 300mm f/5.6 ED [IF]](../../src/lens-data/pentax/Pentax645FA300mmf56EDIF.data.ts) | 7/7 | 7 | 7/7 |
| [PENTAX SMC M 28mm f/2.8](../../src/lens-data/pentax/PentaxM28mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [PENTAX SMC PENTAX 30mm f/2.8](../../src/lens-data/pentax/PentaxSMCK30mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [PENTAX SUPER-TAKUMAR 28mm f/3.5](../../src/lens-data/pentax/PentaxSuperTakumar28mmf35.data.ts) | 7/7 | 7 | 7/7 |
| [PETRI 55mm f/1.4 (Handa 2014)](../../src/lens-data/literature/Petri55mmf14Handa2014.data.ts) | 7/7 | 7 | 7/7 |
| [RICOH GR LENS 18.3mm f/2.8 (Ricoh GR / GR II)](../../src/lens-data/ricoh/RicohGR218mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [RICOH GR LENS 18.3mm f/2.8 (Ricoh GR IV)](../../src/lens-data/ricoh/RicohGR428f28.data.ts) | 7/7 | 7 | 7/7 |
| [RICOH GR LENS 26.1mm f/2.8 (Ricoh GR IIIx)](../../src/lens-data/ricoh/RicohGR3x.data.ts) | 7/7 | 7 | 7/7 |
| [RICOH GR LENS 28mm f/2.8 (Ricoh GR1)](../../src/lens-data/ricoh/RicohGR28f28.data.ts) | 7/7 | 7 | 7/7 |
| [SAMYANG AF 24mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF24mmf28FE.data.ts) | 7/7 | 7 | 7/7 |
| [SCHNEIDER-KREUZNACH CINE-XENON 25mm f/1.4](../../src/lens-data/schneider-kreuznach/SchneiderCineXenon1425.data.ts) | 7/7 | 7 | 7/7 |
| [SCHNEIDER-KREUZNACH CINELUX PREMIÈRE 35mm f/1.7](../../src/lens-data/schneider-kreuznach/SchneiderCineluxPremiere35mmf17.data.ts) | 7/7 | 7 | 7/7 |
| [SCHNEIDER-KREUZNACH PA-CURTAGON-R 35mm f/4](../../src/lens-data/schneider-kreuznach/LeicaPACurtagonR35mmf4.data.ts) | 7/7 | 7 | 7/7 |
| [SCHNEIDER-KREUZNACH RETINA-CURTAGON 28mm f/4](../../src/lens-data/schneider-kreuznach/SchneiderCurtagon428.data.ts) | 7/7 | 7 | 7/7 |
| [SIGMA 15mm f/2.8 EX DG DIAGONAL FISHEYE](../../src/lens-data/sigma/Sigma15mmf28EXDGDiagonalFisheye.data.ts) | 7/7 | 7 | 7/7 |
| [SIGMA 30mm f/2.8 DN | Art](../../src/lens-data/sigma/Sigma30mmf28DNArt.data.ts) | 7/7 | 7 | 7/7 |
| [SONY SONNAR T* FE 55mm f/1.8 ZA](../../src/lens-data/sony/SonyFE55mmf18ZA.data.ts) | 7/7 | 7 | 7/7 |
| [SONY ZEISS VARIO-SONNAR T* 10.4-37.1mm f/1.8-4.9 (Sony Cyber-shot DSC-RX100 / DSC-RX100 II)](../../src/lens-data/sony/ZeissVarioSonnarT104371mmf1849SonyDSCRX100M12.data.ts) | 7/7 | 7 | 7/7 |
| [VOIGTLÄNDER APO-SKOPAR 90mm f/2.8 VM / SL IIs](../../src/lens-data/voigtlander/VoigtlanderApoSkopar90mmf28.data.ts) | 7/7 | 7 | 7/7 |
| [VOIGTLÄNDER COLOR-SKOPAR 18mm f/2.8 Aspherical X-Mount](../../src/lens-data/voigtlander/VoigtlanderColorSkopar18mmf28X.data.ts) | 7/7 | 7 | 7/7 |
| [VOIGTLÄNDER COLOR-SKOPAR 50mm f/2.2 VM](../../src/lens-data/voigtlander/VoigtlanderColorSkopar50mmf22VM.data.ts) | 7/7 | 7 | 7/7 |
| [VOIGTLÄNDER NOKTON 50mm f/1.5](../../src/lens-data/voigtlander/VoigtlanderNokton50mmf15.data.ts) | 7/7 | 7 | 7/7 |
| [VOIGTLÄNDER NOKTON Vintage Line 75mm f/1.5 Aspherical VM](../../src/lens-data/voigtlander/VoigtlanderNokton75mmf15AsphericalVM.data.ts) | 7/7 | 7 | 7/7 |
| [YASHICA ML 35mm f/2.8 (early diamond-grip)](../../src/lens-data/yashica/YashicaML35mmf28Early.data.ts) | 7/7 | 7 | 7/7 |
| [ZENIT MC ZENITAR 85mm f/1.4](../../src/lens-data/kmz/ZenitMCZenitar85mmf14.data.ts) | 7/7 | 7 | 7/7 |
| [AGFA COLOR-SOLAGON 55mm f/2](../../src/lens-data/agfa/AgfaColorSolagon55mmf2.data.ts) | 6/6 | 6 | 6/6 |
| [AGFA SOLAGON 50mm f/2](../../src/lens-data/agfa/AgfaSolagon50mmf2.data.ts) | 6/6 | 6 | 6/6 |
| [CANON EF 40mm f/2.8 STM](../../src/lens-data/canon/CanonEF40mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [CANON EF 50mm f/1.8](../../src/lens-data/canon/CanonEF50mmf18.data.ts) | 6/6 | 6 | 6/6 |
| [CANON EF-S 24mm f/2.8 STM](../../src/lens-data/canon/CanonEFS24mmf28STM.data.ts) | 6/6 | 6 | 6/6 |
| [CANON FD 300mm f/4 L](../../src/lens-data/canon/CanonFD300mmf4L.data.ts) | 6/6 | 6 | 6/6 |
| [CANON FD 300mm f/4 S.S.C.](../../src/lens-data/canon/CanonFD300mmf4SSC.data.ts) | 6/6 | 6 | 6/6 |
| [CANON FD 400mm f/4.5 S.S.C.](../../src/lens-data/canon/CanonFD400mmf45SSC.data.ts) | 6/6 | 6 | 6/6 |
| [CANON FL-F 300mm f/5.6](../../src/lens-data/canon/CanonFLF300mmf56.data.ts) | 6/6 | 6 | 6/6 |
| [CANON NEW FD 100mm f/2](../../src/lens-data/canon/CanonNewFD100mmf2.data.ts) | 6/6 | 6 | 6/6 |
| [CANON NEW FD 135mm f/2.8](../../src/lens-data/canon/CanonNewFD135mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [CANON NEW FD 35mm f/2.8](../../src/lens-data/canon/CanonNewFD35mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [CANON RF 50mm f/1.8 STM](../../src/lens-data/canon/CanonRF50mmf18STM.data.ts) | 6/6 | 6 | 6/6 |
| [CANON SERENAR 28mm f/3.5](../../src/lens-data/canon/CanonSerenar28mmf35.data.ts) | 6/6 | 6 | 6/6 |
| [CANON SERENAR 35mm f/3.2](../../src/lens-data/canon/CanonSerenar35mmf32.data.ts) | 6/6 | 6 | 6/6 |
| [CANON SERENAR 50mm f/1.8](../../src/lens-data/canon/CanonSerenar50mmf18.data.ts) | 6/6 | 6 | 6/6 |
| [CARL ZEISS JENA BIOTAR 50mm f/1.4](../../src/lens-data/carl-zeiss-jena/ZeissBiotar50mmf14.data.ts) | 6/6 | 6 | 6/6 |
| [COOKE SPEED PANCHRO SERIES II 75mm f/2](../../src/lens-data/cooke/CookeSpeedPanchroSeriesII75mmf2.data.ts) | 6/6 | 6 | 6/6 |
| [ENNA MÜNCHEN LITHAGON 35mm f/2.8](../../src/lens-data/enna-munchen/EnnaMunchenLithagon35mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [ENNA MÜNCHEN ULTRA-LITHAGON 28mm f/3.5](../../src/lens-data/enna-munchen/EnnaMunchenUltraLithagon28mmf35.data.ts) | 6/6 | 6 | 6/6 |
| [ERNEMANN ERNOSTAR 10.5cm f/1.8](../../src/lens-data/ernemann/ErnemannErnostar105cmf18.data.ts) | 6/6 | 6 | 6/6 |
| [FUJIFILM EBC FUJINON SW 65mm f/5.6 (Fujica GSW690 Professional)](../../src/lens-data/fujifilm/FujifilmFujinonSW65mmf56.data.ts) | 6/6 | 6 | 6/6 |
| [HASSELBLAD HC 80mm f/2.8](../../src/lens-data/hasselblad/HasselbladHC80mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [KONICA HEXANON AR 40mm f/1.8](../../src/lens-data/konica/KonicaHexanonAR40mmf18.data.ts) | 6/6 | 6 | 6/6 |
| [KONICA HEXANON AR 50mm f/1.8](../../src/lens-data/konica/KonicaHexanonAR50mmf18.data.ts) | 6/6 | 6 | 6/6 |
| [LEICA SUMMICRON-M 50mm f/2](../../src/lens-data/leica/LeicaSummicronV550mmf2.data.ts) | 6/6 | 6 | 6/6 |
| [LEICA SUMMICRON-R 50mm f/2](../../src/lens-data/leica/LeicaSummicronR50mmf2.data.ts) | 6/6 | 6 | 6/6 |
| [MAMIYA-SEKOR MACRO C 80mm f/4](../../src/lens-data/mamiya/MamiyaSekorMacroC80mmf4.data.ts) | 6/6 | 6 | 6/6 |
| [MEYER OPTIK GÖRLITZ 100mm f/3.2 (US 1,812,717 Design)](../../src/lens-data/meyer-optik-goerlitz/MeyerOptikGorlitzUS1812717.data.ts) | 6/6 | 6 | 6/6 |
| [MINOLTA RF 250mm f/5.6](../../src/lens-data/minolta/Minolta250mmf56RF.data.ts) | 6/6 | 6 | 6/6 |
| [MIRANDA AUTO EC 200mm f/3.5](../../src/lens-data/miranda/MirandaAutoEC200mmf35.data.ts) | 6/6 | 6 | 6/6 |
| [MIRANDA AUTO EC 35mm f/2.8](../../src/lens-data/miranda/MirandaAutoEC35mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON 1 NIKKOR 10mm f/2.8](../../src/lens-data/nikon/Nikon1Nikkor10mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON AF NIKKOR 28mm f/2.8 D](../../src/lens-data/nikon/NikonAFNikkor28mmf28D.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON AI AF DC-NIKKOR 105mm f/2 D](../../src/lens-data/nikon/NikonAiAFDCNikkor105mmf2D.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON AI AF NIKKOR 85mm f/1.8 S](../../src/lens-data/nikon/NikonAiAFNikkor85mmf18S.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON AI MICRO-NIKKOR 55mm f/2.8](../../src/lens-data/nikon/NikonAiMicroNikkor55mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON AI NIKKOR 135mm f/2](../../src/lens-data/nikon/NikonAI135mmf2.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON AI NIKKOR 28mm f/3.5](../../src/lens-data/nikon/NikonAI28mmf35.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON AI NIKKOR 50mm f/1.8 S](../../src/lens-data/nikon/NikonAINikkor50mmf18S.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON EL-NIKKOR 50mm f/2.8](../../src/lens-data/nikon/NikonELNikkor50mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON IX-NIKKOR 30-60mm f/4-5.6](../../src/lens-data/nikon/NikonIXNikkor3060mmf456.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON NEW NIKKOR 35mm f/2.8](../../src/lens-data/nikon/NikonNikkor35mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON NIKKOR-H AUTO 2.8cm f/3.5](../../src/lens-data/nikon/NikonNikkorH28mmf35.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON REFLEX-NIKKOR 500mm f/8 (New)](../../src/lens-data/nikon/NikonReflexNikkor500mmf8New.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON REFLEX-NIKKOR·C 500mm f/8](../../src/lens-data/nikon/NikonReflexNikkorC500mmf8.data.ts) | 6/6 | 6 | 6/6 |
| [NIKON UV-NIKKOR 105mm f/4.5](../../src/lens-data/nikon/NikonUvNikkor105mmf45.data.ts) | 6/6 | 6 | 6/6 |
| [OLYMPUS F.ZUIKO 35mm f/2.8 (Olympus XA)](../../src/lens-data/olympus/OlympusXAZuiko35mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [OLYMPUS F.ZUIKO AUTO-T 200mm f/5](../../src/lens-data/olympus/OlympusZuikoAutoT200mmf5.data.ts) | 6/6 | 6 | 6/6 |
| [OLYMPUS F.ZUIKO AUTO-T 300mm f/4.5](../../src/lens-data/olympus/OlympusFZuikoAutoT300mmf45.data.ts) | 6/6 | 6 | 6/6 |
| [OLYMPUS M.ZUIKO DIGITAL 17mm f/2.8](../../src/lens-data/olympus/OlympusMZuiko17mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [OLYMPUS ZUIKO AUTO-S 40mm f/2](../../src/lens-data/olympus/OlympusZuikoAutoS40mmf2.data.ts) | 6/6 | 6 | 6/6 |
| [OLYMPUS ZUIKO AUTO-S 50mm f/1.8](../../src/lens-data/olympus/OlympusZuikoAutoS50mmf18.data.ts) | 6/6 | 6 | 6/6 |
| [OLYMPUS ZUIKO AUTO-T 600mm f/6.5](../../src/lens-data/olympus/OlympusZuiko600mmf65.data.ts) | 6/6 | 6 | 6/6 |
| [OLYMPUS ZUIKO MC AUTO-W 28mm f/2.8](../../src/lens-data/olympus/OlympusZuiko28mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [P. ANGÉNIEUX RETROFOCUS TYPE R1 35mm f/2.5](../../src/lens-data/angenieux/AngenieuxRetrofocusR135mmf25.data.ts) | 6/6 | 6 | 6/6 |
| [P. ANGÉNIEUX RETROFOCUS TYPE R11 28mm f/3.5](../../src/lens-data/angenieux/AngenieuxRetrofocusR1128mmf35.data.ts) | 6/6 | 6 | 6/6 |
| [PENTAX 110 24mm f/2.8](../../src/lens-data/pentax/Pentax11024mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [PENTAX DA 50mm f/1.8](../../src/lens-data/pentax/PentaxDA50mmf18.data.ts) | 6/6 | 6 | 6/6 |
| [PENTAX SMC 67 MACRO 100mm f/4](../../src/lens-data/pentax/PentaxSMC67100mmf4.data.ts) | 6/6 | 6 | 6/6 |
| [PENTAX SMC A 200mm f/4](../../src/lens-data/pentax/PentaxA200mmf4.data.ts) | 6/6 | 6 | 6/6 |
| [PENTAX SMC A 35mm f/2.8](../../src/lens-data/pentax/PentaxA35mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [PENTAX SMC M 200mm f/4](../../src/lens-data/pentax/PentaxM200mmf4.data.ts) | 6/6 | 6 | 6/6 |
| [PENTAX SMC M 28mm f/3.5](../../src/lens-data/pentax/PentaxM28mmf35.data.ts) | 6/6 | 6 | 6/6 |
| [PENTAX SMC M 50mm f/1.7](../../src/lens-data/pentax/PentaxM50mmf17.data.ts) | 6/6 | 6 | 6/6 |
| [PENTAX SMC ZOOM 5.8-17.4mm f/2.6-4.8 (Pentax Optio S)](../../src/lens-data/pentax/PentaxOptioS58174mmf2648.data.ts) | 6/6 | 6 | 6/6 |
| [PETRI C.C. AUTO 55mm f/1.8 (Handa 2014)](../../src/lens-data/literature/PetriCCAuto55mmf18Handa2014.data.ts) | 6/6 | 6 | 6/6 |
| [RICOH GR LENS 18.3mm f/2.8 (Ricoh GR III)](../../src/lens-data/ricoh/RicohGR328f28.data.ts) | 6/6 | 6 | 6/6 |
| [RODENSTOCK GRANDAGON-N 75mm f/6.8](../../src/lens-data/rodenstock/RodenstockGrandagonN75mmf68.data.ts) | 6/6 | 6 | 6/6 |
| [RODENSTOCK RODAGON-WA 80mm f/4](../../src/lens-data/rodenstock/RodenstockRodagonWA80mmf4.data.ts) | 6/6 | 6 | 6/6 |
| [SAMSUNG 20mm f/2.8](../../src/lens-data/samsung/Samsung20mmf28.data.ts) | 6/6 | 6 | 6/6 |
| [SCHNEIDER-KREUZNACH ANGULON 210mm f/6.8](../../src/lens-data/schneider-kreuznach/SchneiderAngulon210mmf68.data.ts) | 6/6 | 6 | 6/6 |
| [SCHNEIDER-KREUZNACH APO-SYMMAR 100mm f/5.6](../../src/lens-data/schneider-kreuznach/SchneiderAPOSymmar100mmf56.data.ts) | 6/6 | 6 | 6/6 |
| [SCHNEIDER-KREUZNACH CURTAGON 35mm f/2.8](../../src/lens-data/schneider-kreuznach/SchneiderCurtagon2835gen2.data.ts) | 6/6 | 6 | 6/6 |
| [SCHNEIDER-KREUZNACH RETINA-XENON C 50mm f/2 (Kodak Retina IIIc)](../../src/lens-data/schneider-kreuznach/SchneiderXenon250.data.ts) | 6/6 | 6 | 6/6 |
| [SCHNEIDER-KREUZNACH SUPER-ANGULON 90mm f/8](../../src/lens-data/schneider-kreuznach/SchneiderSuperAngulon90mmf8.data.ts) | 6/6 | 6 | 6/6 |
| [SCHNEIDER-KREUZNACH TECHNIKA SUPER-ANGULON 75mm f/8](../../src/lens-data/schneider-kreuznach/SchneiderTechnikaSuperAngulon75mmf8.data.ts) | 6/6 | 6 | 6/6 |
| [SCHNEIDER-KREUZNACH XENON 50mm f/1.9](../../src/lens-data/schneider-kreuznach/SchneiderXenon1950.data.ts) | 6/6 | 6 | 6/6 |
| [SIGMA 16.6mm f/4 (Sigma DP1x)](../../src/lens-data/sigma/Sigma16mmf4DP1X.data.ts) | 6/6 | 6 | 6/6 |
| [TAMRON SP 300mm f/5.6 (54B)](../../src/lens-data/tamron/TamronSP300mmf5654B.data.ts) | 6/6 | 6 | 6/6 |
| [VIVITAR SERIES 1 135mm f/2.3 AUTO TELEPHOTO](../../src/lens-data/vivitar/VivitarSeries1135mmf23.data.ts) | 6/6 | 6 | 6/6 |
| [VIVITAR SERIES 1 200mm f/3 VMC](../../src/lens-data/vivitar/VivitarSeries1200mmf3.data.ts) | 6/6 | 6 | 6/6 |
| [VOIGTLÄNDER COLOR-SKOPAR 35mm f/3.5 Aspherical](../../src/lens-data/voigtlander/VoigtlanderColorSkopar35mmf35Aspherical.data.ts) | 6/6 | 6 | 6/6 |
| [VOIGTLÄNDER DYNARON 100mm f/4.5](../../src/lens-data/voigtlander/VoigtlanderDynaron100mmf45.data.ts) | 6/6 | 6 | 6/6 |
| [VOIGTLÄNDER NOKTON 50mm f/1.5 Aspherical L39](../../src/lens-data/voigtlander/VoigtlanderNokton50mmf15AsphericalL39.data.ts) | 6/6 | 6 | 6/6 |
| [VOIGTLÄNDER PORTRAIT HELIAR 75mm f/1.8](../../src/lens-data/voigtlander/VoigtlanderPortraitHeliar75mmf18.data.ts) | 6/6 | 6 | 6/6 |
| [VOIGTLÄNDER SKOPAREX 35mm f/3.4 (Bessamatic)](../../src/lens-data/voigtlander/VoigtlanderSkoparex35mmf34Bessamatic.data.ts) | 6/6 | 6 | 6/6 |
| [VOIGTLÄNDER ULTRON 27mm f/2](../../src/lens-data/voigtlander/VoigtlanderUltron27mmf2.data.ts) | 6/6 | 6 | 6/6 |
| [VOIGTLÄNDER ULTRON 50mm f/2](../../src/lens-data/voigtlander/VoigtlanderUltron50f2.data.ts) | 6/6 | 6 | 6/6 |
| [YASHICA ML 300mm f/5.6 C](../../src/lens-data/yashica/YashicaML300mmf56.data.ts) | 6/6 | 6 | 6/6 |
| [AEG WEITWINKELOBJEKTIV 17mm f/6.3](../../src/lens-data/aeg/AEGWeitwinkelobjektiv17mmf63.data.ts) | 5/5 | 5 | 5/5 |
| [CANON EF 28mm f/2.8](../../src/lens-data/canon/CanonEF28mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [CANON FL 300mm f/2.8 S.S.C. FLUORITE](../../src/lens-data/canon/CanonFL300mmf28SSCFluorite.data.ts) | 5/5 | 5 | 5/5 |
| [CANON SERENAR 100mm f/3.5 I](../../src/lens-data/canon/CanonSerenar100mmf35.data.ts) | 5/5 | 5 | 5/5 |
| [CARL ZEISS JENA BIOMETAR 120mm f/2.8](../../src/lens-data/carl-zeiss-jena/ZeissBiometar120mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [CARL ZEISS JENA BIOMETAR 80mm f/2.8](../../src/lens-data/carl-zeiss-jena/ZeissBiometar80mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [CARL ZEISS JENA CARDINAR 100mm f/4](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaCardinar100mmf4.data.ts) | 5/5 | 5 | 5/5 |
| [CARL ZEISS PLANAR 80mm f/2.8 (6×6)](../../src/lens-data/carl-zeiss-oberkochen/ZeissPlanar2880.data.ts) | 5/5 | 5 | 5/5 |
| [CARL ZEISS PLANAR 80mm f/2.8 (Graflex XL)](../../src/lens-data/carl-zeiss-oberkochen/ZeissPlanar80mmf28GraflexXL.data.ts) | 5/5 | 5 | 5/5 |
| [CARL ZEISS SONNAR 150mm f/4 (Hasselblad)](../../src/lens-data/carl-zeiss-oberkochen/ZeissSonnar150mmf4Hasselblad.data.ts) | 5/5 | 5 | 5/5 |
| [CARL ZEISS SONNAR 40mm f/2.8 (Rollei 35 S)](../../src/lens-data/carl-zeiss-oberkochen/ZeissSonnar40mmf28Rollei.data.ts) | 5/5 | 5 | 5/5 |
| [CARL ZEISS TELE-TESSAR 500mm f/8 C](../../src/lens-data/carl-zeiss-oberkochen/ZeissTeleTessar500mmf8C.data.ts) | 5/5 | 5 | 5/5 |
| [ERNEMANN 100mm f/2 (DE 428,657 Design)](../../src/lens-data/ernemann/ErnemannDE428657.data.ts) | 5/5 | 5 | 5/5 |
| [KONICA HEXANON 50mm f/2.8 (Konica II)](../../src/lens-data/konica/KonicaHexanon50mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [KONICA HEXANON AR 200mm f/4](../../src/lens-data/konica/KonicaHexanonAR200mmf4.data.ts) | 5/5 | 5 | 5/5 |
| [KONICA HEXANON AR 28mm f/3.5](../../src/lens-data/konica/KonicaHexanonAR28mmf35.data.ts) | 5/5 | 5 | 5/5 |
| [KONICA HEXANON AR 35mm f/2.8](../../src/lens-data/konica/KonicaHexanonAR35mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [LEICA ELMARIT 90mm f/2.8](../../src/lens-data/leica/LeicaElmarit90mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [LEITZ COLORPLAN 90mm f/2.5 (5-element)](../../src/lens-data/leica/LeicaColorplan90mmf25.data.ts) | 5/5 | 5 | 5/5 |
| [MAMIYA-SEKOR SFC 150mm f/4 SOFT FOCUS](../../src/lens-data/mamiya/MamiyaSekorSFC150mmf4SoftFocus.data.ts) | 5/5 | 5 | 5/5 |
| [MEYER OPTIK GÖRLITZ LYDITH 30mm f/3.5](../../src/lens-data/meyer-optik-goerlitz/MeyerOptikGorlitz30mmf35Lydith.data.ts) | 5/5 | 5 | 5/5 |
| [MEYER OPTIK GÖRLITZ ORESTOR 135mm f/2.8](../../src/lens-data/meyer-optik-goerlitz/MeyerOptikGorlitz135mmf28Orestor.data.ts) | 5/5 | 5 | 5/5 |
| [MINOLTA MD 135mm f/2.8](../../src/lens-data/minolta/Minolta135mmf28MD.data.ts) | 5/5 | 5 | 5/5 |
| [MIRANDA AUTO EC 135mm f/2.8](../../src/lens-data/miranda/MirandaAutoEC135mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [NIKON 35mm f/2.8 (Nikon L35AF)](../../src/lens-data/nikon/NikonL35AF35mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [NIKON AI NIKKOR 135mm f/2.8](../../src/lens-data/nikon/NikonAI135mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [NIKON LW-NIKKOR 28mm f/2.8](../../src/lens-data/nikon/NikonLWNikkor28mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [NIKON REFLEX-NIKKOR 1000mm f/11](../../src/lens-data/nikon/NikonReflexNikkor1000mmf11.data.ts) | 5/5 | 5 | 5/5 |
| [OLYMPUS E.ZUIKO AUTO-T 1000mm f/11](../../src/lens-data/olympus/OlympusEZuiko1000mmf11.data.ts) | 5/5 | 5 | 5/5 |
| [OLYMPUS E.ZUIKO AUTO-T 100mm f/2.8](../../src/lens-data/olympus/OlympusEZuiko100mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [OLYMPUS E.ZUIKO AUTO-T 135mm f/3.5](../../src/lens-data/olympus/OlympusZuiko135mmf35.data.ts) | 5/5 | 5 | 5/5 |
| [OLYMPUS E.ZUIKO AUTO-T 200mm f/4](../../src/lens-data/olympus/OlympusEZuikoAutoT200mmf4.data.ts) | 5/5 | 5 | 5/5 |
| [OLYMPUS E.ZUIKO AUTO-W 25mm f/4](../../src/lens-data/olympus/OlympusPenFZuiko25mmf4.data.ts) | 5/5 | 5 | 5/5 |
| [OLYMPUS ZUIKO AUTO-T 180mm f/2.8](../../src/lens-data/olympus/OlympusZuikoAutoT180mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [OLYMPUS ZUIKO AUTO-T 400mm f/6.3](../../src/lens-data/olympus/OlympusZuikoAutoT400mmf63.data.ts) | 5/5 | 5 | 5/5 |
| [OLYMPUS ZUIKO AUTO-T 85mm f/2](../../src/lens-data/olympus/OlympusZuiko85mmf2.data.ts) | 5/5 | 5 | 5/5 |
| [PENTAX 110 50mm f/2.8](../../src/lens-data/pentax/Pentax11050mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [PENTAX F 85mm f/2.8 Soft](../../src/lens-data/pentax/PentaxF85mmf28Soft.data.ts) | 5/5 | 5 | 5/5 |
| [PENTAX SMC FA 28mm f/2.8 Soft](../../src/lens-data/pentax/PentaxFA28mmf28Soft.data.ts) | 5/5 | 5 | 5/5 |
| [PENTAX SMC M 120mm f/2.8](../../src/lens-data/pentax/PentaxM120mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [PENTAX SMC M 135mm f/3.5](../../src/lens-data/pentax/PentaxM135mmf35.data.ts) | 5/5 | 5 | 5/5 |
| [PENTAX SMC M 150mm f/3.5](../../src/lens-data/pentax/PentaxM150mmf35.data.ts) | 5/5 | 5 | 5/5 |
| [PENTAX SMC M 40mm f/2.8](../../src/lens-data/pentax/PentaxM40mmf28.data.ts) | 5/5 | 5 | 5/5 |
| [PENTAX SMC TAKUMAR 6x7 300mm f/4](../../src/lens-data/pentax/PentaxSMCTakumar6x7300mmf4.data.ts) | 5/5 | 5 | 5/5 |
| [PENTAX SUPER-TAKUMAR 135mm f/2.5](../../src/lens-data/pentax/PentaxSuperTakumar135mmf2.5.data.ts) | 5/5 | 5 | 5/5 |
| [PENTAX ULTRA-ACHROMATIC-TAKUMAR 85mm f/4.5](../../src/lens-data/pentax/PentaxUltraAchromaticTakumar85mmf45.data.ts) | 5/5 | 5 | 5/5 |
| [SCHNEIDER-KREUZNACH 100mm f/3.5 (US 2,202,749 Design)](../../src/lens-data/schneider-kreuznach/SchneiderUS2202749.data.ts) | 5/5 | 5 | 5/5 |
| [SCHNEIDER-KREUZNACH XENAR 50mm f/2.8](../../src/lens-data/schneider-kreuznach/SchneiderXenar2850.data.ts) | 5/5 | 5 | 5/5 |
| [VOIGTLÄNDER APO-LANTHAR 210mm f/4.5](../../src/lens-data/voigtlander/VoigtlanderApoLanthar210mmf45.data.ts) | 5/5 | 5 | 5/5 |
| [VOIGTLÄNDER COLOR-HELIAR 105mm f/3.5 (Voigtländer Bessa II)](../../src/lens-data/voigtlander/VoigtlanderColorHeliar105mmf35.data.ts) | 5/5 | 5 | 5/5 |
| [VOIGTLÄNDER TELOMAR 100mm f/5.5](../../src/lens-data/voigtlander/VoigtlanderTelomar100mmf55.data.ts) | 5/5 | 5 | 5/5 |
| [VOIGTLÄNDER TELOMAR 180mm f/5.5](../../src/lens-data/voigtlander/VoigtlanderTelomar180mmf55.data.ts) | 5/5 | 5 | 5/5 |
| [VOIGTLÄNDER ULTRAGON 115mm f/5.5](../../src/lens-data/voigtlander/VoigtlanderUltragon115mmf55.data.ts) | 5/5 | 5 | 5/5 |
| [BAUSCH & LOMB 188mm f/4.5 (US 1,558,073 Design)](../../src/lens-data/bausch-lomb/BauschLombUS1558073.data.ts) | 4/4 | 4 | 4/4 |
| [CANON 50mm f/2.8](../../src/lens-data/canon/Canon50mmf28.data.ts) | 4/4 | 4 | 4/4 |
| [CARL ZEISS 100mm f/2 (US 2,760,406 Design)](../../src/lens-data/carl-zeiss-oberkochen/CarlZeissOberkochenUS2760406.data.ts) | 4/4 | 4 | 4/4 |
| [CARL ZEISS HOLOGON 15mm f/8 (Contarex Hologon / Leica M)](../../src/lens-data/carl-zeiss-oberkochen/ZeissHologon15mmf8.data.ts) | 3/3 | 4 | 4/4 |
| [CARL ZEISS JENA 100mm f/1.9 (US 2,170,428 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS2170428.data.ts) | 4/4 | 4 | 4/4 |
| [CARL ZEISS JENA TESSAR 50mm f/2.8](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTessar50mmf28.data.ts) | 4/4 | 4 | 4/4 |
| [CARL ZEISS MIROTAR 500mm f/4.5](../../src/lens-data/carl-zeiss-oberkochen/ZeissMirotarf45500mm.data.ts) | 4/4 | 4 | 4/4 |
| [CARL ZEISS OLYMPIA-SONNAR 180mm f/2.8](../../src/lens-data/carl-zeiss-oberkochen/CarlZeissOlympiaSonnar180mmf28.data.ts) | 4/4 | 4 | 4/4 |
| [CARL ZEISS TESSAR 50mm f/3.5](../../src/lens-data/carl-zeiss-oberkochen/CarlZeissTessar50mmf35.data.ts) | 4/4 | 4 | 4/4 |
| [COOKE 100mm f/2.67 (US 2,601,369 Design)](../../src/lens-data/cooke/CookeUS2601369.data.ts) | 4/4 | 4 | 4/4 |
| [ENNA MÜNCHEN LITHAGON 35mm f/3.5](../../src/lens-data/enna-munchen/EnnaMunchenLithagon35mmf35.data.ts) | 4/4 | 4 | 4/4 |
| [FUJIFILM EBC FUJINON 85mm f/4 SOFT-FOCUS (Prototype Design)](../../src/lens-data/fujifilm/FujifilmFujinon85mmf40SFEBC.data.ts) | 4/4 | 4 | 4/4 |
| [ISCO TELE-ISCARON 135mm f/2.8](../../src/lens-data/isco/IscoTeleIscaron135mmf28.data.ts) | 4/4 | 4 | 4/4 |
| [KMZ INDUSTAR 52.39mm f/3.56 (Ivanov 2013, Variant 2)](../../src/lens-data/literature/IndustarITMO2013V2.data.ts) | 4/4 | 4 | 4/4 |
| [KMZ NEW PETZVAL 85mm f/2.2](../../src/lens-data/kmz/KMZNewPetzval85mmf22.data.ts) | 4/4 | 4 | 4/4 |
| [KODAK EKTAR 50mm f/3.5](../../src/lens-data/kodak/KodakEktar50mmf35.data.ts) | 4/4 | 4 | 4/4 |
| [KODAK WIDE-FIELD EKTAR 100mm f/6.3](../../src/lens-data/kodak/KodakWideFieldEktar100mmf63.data.ts) | 4/4 | 4 | 4/4 |
| [KONICA HEXANON 135mm f/3.5](../../src/lens-data/konica/KonicaHexanon135mmf35.data.ts) | 4/4 | 4 | 4/4 |
| [KONICA HEXANON AR 135mm f/3.5](../../src/lens-data/konica/KonicaHexanonAR135mmf35.data.ts) | 4/4 | 4 | 4/4 |
| [LEICA ELCAN 50mm f/2](../../src/lens-data/leica/LeicaElcan50mmf2.data.ts) | 4/4 | 4 | 4/4 |
| [LEICA ELMAR 35mm f/3.5 (Leica Mini II)](../../src/lens-data/leica/LeicaElmar35mmf35MiniII.data.ts) | 4/4 | 4 | 4/4 |
| [LEICA MACRO-ELMAR-M 90mm f/4](../../src/lens-data/leica/LeicaMacroElmarM90mmf4.data.ts) | 4/4 | 4 | 4/4 |
| [MEYER OPTIK GÖRLITZ PRIMAGON 35mm f/4.5](../../src/lens-data/meyer-optik-goerlitz/MeyerOptikGorlitz35mmf45Primagon.data.ts) | 4/4 | 4 | 4/4 |
| [NIKON AI NIKKOR 45mm f/2.8 P](../../src/lens-data/nikon/NikonAINikkor45mmf28.data.ts) | 4/4 | 4 | 4/4 |
| [NIKON DODOTTO 400mm f/8](../../src/lens-data/nikon/NikonDodotto400mmf8.data.ts) | 4/4 | 4 | 4/4 |
| [NIKON SERIES E 100mm f/2.8](../../src/lens-data/nikon/NikonSeriesE100mmf28.data.ts) | 4/4 | 4 | 4/4 |
| [OLYMPUS D.ZUIKO 35mm f/3.5 (Olympus XA2)](../../src/lens-data/olympus/OlympusXA2DZuiko35mmf35.data.ts) | 4/4 | 4 | 4/4 |
| [PAILLARD 100mm f/1.4 (US 2,744,445 Design)](../../src/lens-data/paillard/PaillardUS2744445.data.ts) | 4/4 | 4 | 4/4 |
| [POLAROID 116mm f/8 (Polaroid SX-70)](../../src/lens-data/polaroid/PolaroidSX70116mmf8.data.ts) | 4/4 | 4 | 4/4 |
| [RODENSTOCK GERONAR-WA 90mm f/8](../../src/lens-data/rodenstock/RodenstockGeronarWA90mmf8.data.ts) | 4/4 | 4 | 4/4 |
| [RODENSTOCK ROGONAR-S 50mm f/2.8](../../src/lens-data/rodenstock/RodenstockRogonarS50mmf28.data.ts) | 4/4 | 4 | 4/4 |
| [SCHACHT S-TRAVENAR 135mm f/2.8](../../src/lens-data/schacht/SchachtSTravenar135mmf28.data.ts) | 4/4 | 4 | 4/4 |
| [SCHACHT TRAVENAR 135mm f/3.5](../../src/lens-data/schacht/SchachtTravenar135mmf35.data.ts) | 4/4 | 4 | 4/4 |
| [VOIGTLÄNDER COLOR-SKOPAR 105mm f/3.5 (Voigtländer Bessa II)](../../src/lens-data/voigtlander/VoigtlanderColorSkopar105mmf35.data.ts) | 4/4 | 4 | 4/4 |
| [WOLLENSAK 100mm f/3.2 (US 2,769,372 Design)](../../src/lens-data/wollensak/WollensakUS2769372.data.ts) | 4/4 | 4 | 4/4 |
| [COOKE SERIES XI 6¼ in f/3.5](../../src/lens-data/cooke/CookeSeriesXI625inf35.data.ts) | 3/3 | 3 | 3/3 |
| [KODAK 100mm f/2.5 (US 2,503,751 Design)](../../src/lens-data/kodak/KodakUS2503751.data.ts) | 3/3 | 3 | 3/3 |
| [KODAK 100mm f/3.5 (US 2,279,372 Design)](../../src/lens-data/kodak/KodakUS2279372.data.ts) | 3/3 | 3 | 3/3 |
| [KODAK 100mm f/8 (US 2,388,869 Design)](../../src/lens-data/kodak/KodakUS2388869.data.ts) | 3/3 | 3 | 3/3 |
| [NIKON GUGUTTO MACRO 120mm f/4.5](../../src/lens-data/nikon/NikonGugotto120mmf45.data.ts) | 3/3 | 3 | 3/3 |
| [NIKON GYOGYOTTO 20mm f/8](../../src/lens-data/nikon/NikonGyogyotto20mmf8.data.ts) | 3/3 | 3 | 3/3 |
| [RODENSTOCK GERONAR 210mm f/6.8](../../src/lens-data/rodenstock/RodenstockGeronar210mmf68.data.ts) | 3/3 | 3 | 3/3 |
| [NIKON FUWATTO SOFT 90mm f/4.8](../../src/lens-data/nikon/NikonFuwattoSoft90mmf48.data.ts) | 2/2 | 2 | 2/2 |
| [REFERENCE Curved-Sensor Achromat](../../src/lens-data/reference/ReferenceCurvedSensorAchromat.data.ts) *(hidden)* | 2/2 | 2 | 2/2 |
| [REFERENCE Cylindrical Film Gate Meniscus](../../src/lens-data/reference/ReferenceCylindricalFilmGate.data.ts) *(hidden)* | 1/1 | 1 | 1/1 |
| [REFERENCE Maksutov Cassegrain Meniscus](../../src/lens-data/reference/ReferenceMaksutovCassegrainMeniscus.data.ts) *(hidden)* | 1/3 | 1 | 1/1 |

## Fully Trusted Through Measured Line Indices

These lenses are complete for chromatic tracing but not strict catalog-Sellmeier complete. Their aggregate chromatic dispersion badge should read `Line indices`.

| Lens | Elements trusted | Elements Sellmeier | Non-air surfaces | Strict Sellmeier surfaces | Line-index surfaces | Chromatic badge |
|---|---:|---:|---:|---:|---:|---|
| [CANON EF-S 17-55mm f/2.8 IS USM](../../src/lens-data/canon/CanonEFS1755mmf28IS.data.ts) | 21/21 | 19/21 | 21 | 19/21 | 2 | Line indices |
| [CANON EF 24-70mm f/2.8 L USM](../../src/lens-data/canon/CanonEF2470mmf28L.data.ts) | 16/16 | 14/16 | 16 | 14/16 | 2 | Line indices |
| [PANASONIC LEICA DG SUMMILUX 9mm f/1.7 ASPH.](../../src/lens-data/panasonic/PanasonicLeicaDG9mmf17.data.ts) | 12/12 | 11/12 | 12 | 11/12 | 1 | Line indices |
| [SIGMA 70mm f/2.8 DG MACRO | Art](../../src/lens-data/sigma/Sigma70mmf28DGMacroArt.data.ts) | 13/13 | 11/13 | 13 | 11/13 | 2 | Line indices |
| [VOIGTLÄNDER APO-LANTHAR 28mm f/2 Aspherical VM](../../src/lens-data/voigtlander/VoigtlanderAPOLanthar28mmf2Aspherical.data.ts) | 12/12 | 11/12 | 12 | 11/12 | 1 | Line indices |
| [FUJIFILM FUJINON GF 110mm f/5.6 T/S Macro](../../src/lens-data/fujifilm/FujifilmGF110mmf56TSMacro.data.ts) | 11/11 | 10/11 | 11 | 10/11 | 1 | Line indices |
| [PANASONIC LUMIX G VARIO 12-60mm f/3.5-5.6 ASPH. POWER O.I.S.](../../src/lens-data/panasonic/PanasonicLumixG1260mmF3556.data.ts) | 11/11 | 9/11 | 11 | 9/11 | 2 | Line indices |
| [PANASONIC LUMIX G 25mm f/1.7 ASPH.](../../src/lens-data/panasonic/PanasonicLumixG25mmf17.data.ts) | 8/8 | 6/8 | 8 | 6/8 | 2 | Line indices |
| [NIKON NIKKOR 1200mm f/11 ED](../../src/lens-data/nikon/NikonNikkor1200mmf11ED.data.ts) | 5/5 | 4/5 | 5 | 4/5 | 1 | Line indices |

## Incomplete Lenses by Completeness

Fully strict and line-index-complete trusted lenses are listed above; this table focuses on remaining chromatic gaps.

| Rank | Lens | Trusted chromatic coverage | Strict Sellmeier coverage | Elements trusted | Elements Sellmeier | Missing trusted surfaces | Missing quality mix |
|---:|---|---:|---:|---:|---:|---:|---|
|  | **95-99.9% coverage** |  |  |  |  |  |  |
| 1 | [NIKON NIKKOR Z 180-600mm f/5.6-6.3 VR](../../src/lens-data/nikon/NikonNikkorZ180600mmf5663VR.data.ts) | 96.2% | 96.2% | 25/26 | 25/26 | 1 | abbe: 1 |
| 2 | [CANON RF 24-105mm f/2.8 L IS USM Z](../../src/lens-data/canon/CanonRF24105mmf28Z.data.ts) | 95.8% | 95.8% | 23/24 | 23/24 | 1 | abbe: 1 |
| 3 | [NIKON AF-S NIKKOR 24-70mm f/2.8 E ED VR](../../src/lens-data/nikon/NikonNikkorAFS2470mmf28E.data.ts) | 95.2% | 95.2% | 20/21 | 20/21 | 1 | abbe: 1 |
| 4 | [TAMRON 70-180mm f/2.8 Di III VC VXD G2](../../src/lens-data/tamron/TamronA06570180mmf28DiIIIVCVXDG2.data.ts) | 95.2% | 95.2% | 20/21 | 20/21 | 1 | abbe: 1 |
| 5 | [NIKON 1 NIKKOR VR 10-100mm f/4-5.6](../../src/lens-data/nikon/Nikon1Nikkor10100mmf4VR.data.ts) | 95.0% | 95.0% | 19/20 | 19/20 | 1 | abbe: 1 |
| 6 | [NIKON AF-S NIKKOR 28-300mm f/3.5-5.6 G ED VR](../../src/lens-data/nikon/NikonNikkorAFS28300mmf3556G.data.ts) | 95.0% | 95.0% | 19/20 | 19/20 | 1 | abbe: 1 |
| 7 | [TAMRON 28-300mm f/3.5-6.3 Di VC PZD](../../src/lens-data/tamron/TamronA01028300mmf3563.data.ts) | 95.0% | 95.0% | 19/20 | 19/20 | 1 | abbe: 1 |
|  | **90-94.9% coverage** |  |  |  |  |  |  |
| 8 | [CANON NEW FD 150-600mm f/5.6 L](../../src/lens-data/canon/CanonFD150600mmf56L.data.ts) | 94.7% | 94.7% | 18/19 | 18/19 | 1 | abbe: 1 |
| 9 | [CANON RF 70-200mm f/2.8 L IS USM Z](../../src/lens-data/canon/CanonRF70200mmf28LISUSMZ.data.ts) | 94.7% | 94.7% | 18/19 | 18/19 | 1 | abbe: 1 |
| 10 | [NIKON AF-S NIKKOR 16-35mm f/4 G ED VR](../../src/lens-data/nikon/NikonNikkorAFS1635mmf4.data.ts) | 94.4% | 94.4% | 17/18 | 17/18 | 1 | abbe: 1 |
| 11 | [NIKON PC NIKKOR 19mm f/4 E ED](../../src/lens-data/nikon/NikonNikkorPCE19mmf4E.data.ts) | 94.4% | 94.4% | 17/18 | 17/18 | 1 | abbe: 1 |
| 12 | [OLYMPUS ZUIKO DIGITAL ED 14-35mm f/2.0 SWD](../../src/lens-data/olympus/OlympusMZuiko1435mmf2ED.data.ts) | 94.4% | 94.4% | 17/18 | 17/18 | 1 | abbe: 1 |
| 13 | [TAMRON 18-200mm f/3.5-6.3 Di III VC (B011)](../../src/lens-data/tamron/TamronB01118200mmf3563VC.data.ts) | 94.4% | 94.4% | 17/18 | 17/18 | 1 | abbe: 1 |
| 14 | [TAMRON SP 24-70mm f/2.8 Di VC USD](../../src/lens-data/tamron/TamronSPA0072470mmf28VC.data.ts) | 94.4% | 94.4% | 17/18 | 17/18 | 1 | abbe: 1 |
| 15 | [CANON EF 100-400mm f/4.5-5.6 L IS USM](../../src/lens-data/canon/CanonEF100400mmf4556LISUSM.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 16 | [CANON EF 28-200mm f/3.5-5.6 USM](../../src/lens-data/canon/CanonEF28200mmf3556USM.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 17 | [CANON EF 600mm f/4 L IS USM](../../src/lens-data/canon/CanonEF600mmf4LISUSM.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 18 | [CANON EF-M 18-150mm f/3.5-6.3 IS STM](../../src/lens-data/canon/CanonEFM18150mmf3563ISSTM.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 19 | [FUJIFILM FUJINON GF 45-100mm f/4 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmGF45100mmf4.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 20 | [FUJIFILM FUJINON XF 16-55mm f/2.8 R LM WR](../../src/lens-data/fujifilm/FujifilmXF1655mmf28R.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 21 | [NIKON NIKKOR Z 24-70mm f/2.8 S](../../src/lens-data/nikon/NikonZ2470f28.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 22 | [NIKON NIKKOR Z 35mm f/1.2 S](../../src/lens-data/nikon/NikonNikkorZ35mmf12S.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 23 | [PENTAX HD DA 16-85mm f/3.5-5.6 ED DC WR](../../src/lens-data/pentax/HDPentaxDA1685mmF3556EDDCWR.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 24 | [TAMRON 18-270mm f/3.5-6.3 Di II VC PZD (B008)](../../src/lens-data/tamron/TamronB00818270mmf3563DiIIVCPZD.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 25 | [TAMRON 18-400mm f/3.5-6.3 Di II VC HLD](../../src/lens-data/tamron/TamronB02818400mmf3563.data.ts) | 94.1% | 94.1% | 16/17 | 16/17 | 1 | abbe: 1 |
| 26 | [CANON EF 24-85mm f/3.5-4.5 USM](../../src/lens-data/canon/CanonEF2485mmf3545USM.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 27 | [MINOLTA AF 28-135mm f/4-4.5](../../src/lens-data/minolta/MinoltaAF28135mmf445.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 28 | [MINOLTA AF 80-200mm f/2.8 APO](../../src/lens-data/minolta/MinoltaAF80200mmf28APO.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 29 | [NIKON AF-S DX NIKKOR 18-105mm f/3.5-5.6 G ED VR](../../src/lens-data/nikon/NikonAFSDX18105f3556GEDVR.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 30 | [NIKON AF-S DX ZOOM-NIKKOR 18-70mm f/3.5-4.5 G IF-ED](../../src/lens-data/nikon/NikonAFSDXZoomNikkor1870mmf3545GIFED.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 31 | [NIKON AF-S NIKKOR 24-70mm f/2.8 G ED](../../src/lens-data/nikon/NikonAFS2470mmf28G.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 32 | [NIKON AF-S VR ZOOM-NIKKOR 24-120mm f/3.5-5.6 G IF-ED](../../src/lens-data/nikon/NikonAFSVRZoomNikkor24120mmf3556GIFED.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 33 | [NIKON AF-S ZOOM-NIKKOR 24-85mm f/3.5-4.5 G IF-ED](../../src/lens-data/nikon/NikonAFSZoomNikkor2485mmf3545GIFED.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 34 | [NIKON AI AF ZOOM-NIKKOR 24-85mm f/2.8-4 D IF](../../src/lens-data/nikon/NikonAIAFZoomNikkor2485mmf284DIF.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 35 | [PANASONIC LUMIX G VARIO 7-14mm f/4 ASPH.](../../src/lens-data/panasonic/PanasonicLumixGVario714mmf4.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 36 | [PANASONIC LUMIX S 24-105mm f/4 MACRO O.I.S.](../../src/lens-data/panasonic/PanasonicLumixS24105mmf4MacroOIS.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 37 | [PENTAX DA* 16-50mm f/2.8 ED AL [IF] SDM](../../src/lens-data/pentax/PentaxDA1650mmf28.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 38 | [PENTAX HD D FA 28-105mm f/3.5-5.6 ED DC WR](../../src/lens-data/pentax/PentaxDFA28105mmF3556EDDCWR.data.ts) | 93.8% | 93.8% | 15/16 | 15/16 | 1 | abbe: 1 |
| 39 | [CANON RF 50mm f/1.4 L VCM](../../src/lens-data/canon/CanonRF50mmf14LVCM.data.ts) | 93.3% | 93.3% | 14/15 | 14/15 | 1 | abbe: 1 |
| 40 | [FUJIFILM FUJINON GF 32-64mm f/4 R LM WR](../../src/lens-data/fujifilm/FujifilmGF3264mmf4.data.ts) | 93.3% | 93.3% | 14/15 | 14/15 | 1 | abbe: 1 |
| 41 | [NIKON AF-S NIKKOR 28mm f/1.4 E ED](../../src/lens-data/nikon/NikonAFS28f14E.data.ts) | 93.3% | 93.3% | 14/15 | 14/15 | 1 | abbe: 1 |
| 42 | [NIKON AF-S ZOOM-NIKKOR 28-70mm f/2.8 D IF-ED](../../src/lens-data/nikon/NikonAFSZoomNikkor2870mmf28DIFED.data.ts) | 93.3% | 93.3% | 14/15 | 14/15 | 1 | abbe: 1 |
| 43 | [NIKON NIKKOR Z 20mm f/1.8 S](../../src/lens-data/nikon/NikonNikkorZ20mmf18S.data.ts) | 93.3% | 93.3% | 14/15 | 14/15 | 1 | abbe: 1 |
| 44 | [NIKON TC-E3ED 72mm f/4.9 (Nikon COOLPIX 4300)](../../src/lens-data/nikon/NikonTCE3EDCoolpix4300.data.ts) | 93.3% | 93.3% | 14/15 | 14/15 | 1 | abbe: 1 |
| 45 | [NIKON TV-NIKKOR 11.5-69mm f/1.2 (Nikon S-100)](../../src/lens-data/nikon/NikonTVNikkor11569mmf12NikonS100.data.ts) | 93.3% | 93.3% | 14/15 | 14/15 | 1 | abbe: 1 |
| 46 | [OLYMPUS ZUIKO DIGITAL ED 12-60mm f/2.8-4.0 SWD](../../src/lens-data/olympus/OlympusMZuiko1260mmf284ED.data.ts) | 93.3% | 93.3% | 14/15 | 14/15 | 1 | abbe: 1 |
| 47 | [PENTAX SMC FA* 28-70mm f/2.8 AL](../../src/lens-data/pentax/PentaxFAStar2870mmf28AL.data.ts) | 93.3% | 93.3% | 14/15 | 14/15 | 1 | abbe: 1 |
| 48 | [SONGRAW AF 50mm f/1.2 MOONLIT](../../src/lens-data/songraw/SongRawAF50mmf12Moonlit.data.ts) | 93.3% | 93.3% | 14/15 | 14/15 | 1 | abbe: 1 |
| 49 | [CANON EF 100-300mm f/4.5-5.6 USM](../../src/lens-data/canon/CanonEF100300mmf4556USM.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 50 | [CANON EF-M 32mm f/1.4 STM](../../src/lens-data/canon/CanonEFM32mmf14STM.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 51 | [CANON EF-S 10-22mm f/3.5-4.5 USM](../../src/lens-data/canon/CanonEFS1022mmf3545.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 52 | [CANON RF 85mm f/1.2 L USM](../../src/lens-data/canon/CanonRF85mmf12L.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 53 | [FUJIFILM FUJINON GF 55mm f/1.7 R WR](../../src/lens-data/fujifilm/FujifilmGF55mmf17.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 54 | [MINOLTA MD ZOOM 35-135mm f/3.5-4.5](../../src/lens-data/minolta/Minolta35135mmf3545MDZoom.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 55 | [NIKON AF-P DX NIKKOR 70-300mm f/4.5-6.3 G ED VR](../../src/lens-data/nikon/NikonAFPDX70300mmf4563G.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 56 | [NIKON AF-S DX ZOOM-NIKKOR 17-55mm f/2.8 G IF-ED](../../src/lens-data/nikon/NikonAFSDXZoomNikkor1755mmf28GIFED.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 57 | [NIKON AF-S NIKKOR 105mm f/1.4 E ED](../../src/lens-data/nikon/NikonNikkor105f14E.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 58 | [NIKON AF-S ZOOM-NIKKOR 17-35mm f/2.8 D IF-ED](../../src/lens-data/nikon/NikonAFSZoomNikkor1735mmf28DIFED.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 59 | [PANASONIC LEICA DC VARIO-ELMARIT 4.5-108mm f/2.8 (Panasonic Lumix DMC-FZ300)](../../src/lens-data/panasonic/LeicaDCVarioElmarit45108mmf28PanasonicFZ300.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 60 | [SAMYANG AF 14mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF14mmf28FE.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 61 | [SCHNEIDER-KREUZNACH TELE-VARIOGON 80-240mm f/4](../../src/lens-data/schneider-kreuznach/SchneiderTeleVariogon4080240.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 62 | [SCHNEIDER-KREUZNACH VARIOGON 45-100mm f/2.8](../../src/lens-data/schneider-kreuznach/SchneiderVariogon2845100.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 63 | [SIGMA APO 135-400mm f/4.5-5.6 ASPHERICAL RF](../../src/lens-data/sigma/SigmaAPO135400mmf4556.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 64 | [SONY ZEISS VARIO-SONNAR T* 8.8-73.3mm f/2.8 (Sony Cyber-shot DSC-RX10 / DSC-RX10 II)](../../src/lens-data/sony/ZeissVarioSonnarT88733mmf28SonyDSCRX10M12.data.ts) | 92.9% | 92.9% | 13/14 | 13/14 | 1 | abbe: 1 |
| 65 | [CANON EF-M 18-55mm f/3.5-5.6 IS STM](../../src/lens-data/canon/CanonEFM1855mmf3556ISSTM.data.ts) | 92.3% | 92.3% | 12/13 | 12/13 | 1 | abbe: 1 |
| 66 | [FUJIFILM FUJINON XF 16mm f/1.4 R WR](../../src/lens-data/fujifilm/FujifilmFujinonXf16mmf14RWR.data.ts) | 92.3% | 92.3% | 12/13 | 12/13 | 1 | abbe: 1 |
| 67 | [KONICA LENS 35-105mm f/3.8-8.5 (Konica AiBORG)](../../src/lens-data/konica/KonicaAiBORG35105mmf3885.data.ts) | 92.3% | 92.3% | 12/13 | 12/13 | 1 | abbe: 1 |
| 68 | [MINOLTA MD ZOOM 28-85mm f/3.5-4.5](../../src/lens-data/minolta/Minolta2885mmf3545MDZoom.data.ts) | 92.3% | 92.3% | 12/13 | 12/13 | 1 | abbe: 1 |
| 69 | [NIKON AF-S VR NIKKOR 200mm f/2 G IF-ED](../../src/lens-data/nikon/NikonAFSVR200mmf2GIFED.data.ts) | 92.3% | 92.3% | 12/13 | 12/13 | 1 | abbe: 1 |
| 70 | [NIKON AI AF-S NIKKOR 500mm f/4 D IF-ED](../../src/lens-data/nikon/NikonAFSNikkor500mmf4DIFED.data.ts) | 92.3% | 92.3% | 12/13 | 12/13 | 1 | abbe: 1 |
| 71 | [NIKON NIKKOR Z 50mm f/1.8 S](../../src/lens-data/nikon/NikonNikkorZ50f18S.data.ts) | 92.3% | 92.3% | 12/13 | 12/13 | 1 | abbe: 1 |
| 72 | [PENTAX 87.8mm f/2.9 MACRO PATENT DESIGN](../../src/lens-data/pentax/Pentax878mmf29MacroPatent.data.ts) *(hidden)* | 92.3% | 92.3% | 12/13 | 12/13 | 1 | abbe: 1 |
| 73 | [SONY FE 24mm f/1.4 GM](../../src/lens-data/sony/SonyFE24mmf14GM.data.ts) | 92.3% | 92.3% | 12/13 | 12/13 | 1 | abbe: 1 |
| 74 | [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) | 92.3% | 92.3% | 12/13 | 12/13 | 1 | abbe: 1 |
| 75 | [NIKON NIKKOR Z 100-400mm f/4.5-5.6 VR S](../../src/lens-data/nikon/NikonNikkorZ100400f4556.data.ts) | 92.0% | 92.0% | 23/25 | 23/25 | 2 | abbe: 2 |
| 76 | [FUJIFILM FUJINON XC 16-50mm f/3.5-5.6 OIS II](../../src/lens-data/fujifilm/FujifilmFujinonXC1650mmf3556OISII.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 77 | [FUJIFILM FUJINON XF 50mm f/1.0 R WR](../../src/lens-data/fujifilm/FujifilmXF50f1.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 78 | [FUJIFILM TCL-X100 33mm f/2 (Fujifilm X100)](../../src/lens-data/fujifilm/FujifilmX100TCLX100.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 79 | [NIKON 38-105mm f/4-7.8 (Nikon Zoom 700VR)](../../src/lens-data/nikon/NikonZoom700VR38105mmf478.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 80 | [NIKON AF-S DX ZOOM-NIKKOR 12-24mm f/4 G IF-ED](../../src/lens-data/nikon/NikonAFSDXZoomNikkor1224mmf4GIFED.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 81 | [NIKON AF-S NIKKOR 35mm f/1.8 G ED](../../src/lens-data/nikon/NikonAFSNikkor35mmf18GED.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 82 | [NIKON AI AF ZOOM-NIKKOR 18-35mm f/3.5-4.5 D IF-ED](../../src/lens-data/nikon/NikonAFZoomNikkor1835mmf3545DIFED.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 83 | [PENTAX HD DA 18-50mm f/4-5.6 DC WR RE](../../src/lens-data/pentax/HDPentaxDA1850mmF456DCWRRE.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 84 | [PENTAX SMC FA J 75-300mm f/4.5-5.8 AL](../../src/lens-data/pentax/PentaxFAJ75300mmF4558AL.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 85 | [PENTAX SMC FA* 24mm f/2 AL [IF]](../../src/lens-data/pentax/PentaxFAStar24mmf2.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 86 | [SAMSUNG 60mm f/2.8 Macro ED OIS SSA](../../src/lens-data/samsung/SamsungNX60mmf28MacroEDOISSSA.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 87 | [SONY PLANAR T* FE 50mm f/1.4 ZA](../../src/lens-data/sony/SonyPlanarFE50mmf14ZA.data.ts) | 91.7% | 91.7% | 11/12 | 11/12 | 1 | abbe: 1 |
| 88 | [NIKON NIKKOR Z 800mm f/6.3 VR S](../../src/lens-data/nikon/NikonNIKKORZ800mmf63VRS.data.ts) | 91.7% | 91.7% | 22/24 | 22/24 | 2 | abbe: 2 |
| 89 | [CANON FD 17mm f/4 S.S.C.](../../src/lens-data/canon/CanonFD17mmf4SSC.data.ts) | 90.9% | 90.9% | 10/11 | 10/11 | 1 | abbe: 1 |
| 90 | [OLYMPUS ZUIKO AUTO-W 21mm f/2](../../src/lens-data/olympus/OlympusZuikoAuto21mmf2.data.ts) | 90.9% | 90.9% | 10/11 | 10/11 | 1 | abbe: 1 |
| 91 | [PENTAX HD D FA 21mm f/2.4 ED Limited DC WR](../../src/lens-data/pentax/PentaxHDDFA21mmf24Limited.data.ts) | 90.9% | 90.9% | 10/11 | 10/11 | 1 | abbe: 1 |
| 92 | [PENTAX SMC FA 20-35mm f/4 AL](../../src/lens-data/pentax/PentaxFA2035mmF4AL.data.ts) | 90.9% | 90.9% | 10/11 | 10/11 | 1 | abbe: 1 |
| 93 | [SAMYANG AF 35-150mm f/2-2.8 FE / L](../../src/lens-data/samyang/SamyangAF35150mmf228.data.ts) | 90.9% | 90.9% | 20/22 | 20/22 | 2 | abbe: 2 |
| 94 | [NIKON AF-S NIKKOR 500mm f/5.6 E PF ED VR](../../src/lens-data/nikon/NikonAFSNikkor500mmf56EPFEDVR.data.ts) | 90.5% | 90.5% | 19/21 | 19/21 | 2 | abbe: 2 |
| 95 | [TAMRON 70-180mm f/2.8 Di III VXD](../../src/lens-data/tamron/TamronA05670180mmf28.data.ts) | 90.5% | 90.5% | 19/21 | 19/21 | 2 | abbe: 2 |
| 96 | [CANON EF 28-90mm f/4-5.6 II USM](../../src/lens-data/canon/CanonEF2890mmf456II.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 97 | [FUJIFILM FUJINON XC 15-45mm f/3.5-5.6 OIS PZ](../../src/lens-data/fujifilm/FujifilmFujinonXC1545mmf3556OISPZ.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 98 | [FUJIFILM FUJINON XF 23mm f/2 R WR](../../src/lens-data/fujifilm/FujifilmXF23mmf2RWR.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 99 | [MINOLTA AF 20mm f/2.8](../../src/lens-data/minolta/MinoltaAF20mmf28.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 100 | [MINOLTA AF APO TELE 300mm f/2.8](../../src/lens-data/minolta/MinoltaAF300mmf28.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 101 | [MINOLTA MD ZOOM 24-35mm f/3.5](../../src/lens-data/minolta/Minolta2435mmf35MDZoom.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 102 | [NIKON NIKKOR Z DX 16-50mm f/3.5-6.3 VR](../../src/lens-data/nikon/NikonZDX1650mmf3563VR.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 103 | [NIKON R-UW AF ZOOM-NIKKOR 20-35mm f/2.8](../../src/lens-data/nikon/NikonRUWAFZoomNikkor2035mmf28.data.ts) | 90.0% | 90.0% | 9/9 | 9/9 | 1 | constant: 1 |
| 104 | [OLYMPUS M.ZUIKO DIGITAL ED 12-50mm f/3.5-6.3 EZ](../../src/lens-data/olympus/OlympusMZuiko1250mmf3563EZ.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 105 | [OLYMPUS ZUIKO AUTO-T 180mm f/2](../../src/lens-data/olympus/OlympusZuikoAutoT180mmf2.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 106 | [SAMYANG AF 85mm f/1.4 EF / F](../../src/lens-data/samyang/SamyangAF85mmf14EF.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 107 | [SIGMA 24-70mm f/3.5-5.6 ASPHERICAL HF](../../src/lens-data/sigma/Sigma2470mmf3556AsphericalHF.data.ts) | 90.0% | 90.0% | 9/10 | 9/10 | 1 | abbe: 1 |
| 108 | [FUJIFILM FUJINON XF 8-16mm f/2.8 R LM WR](../../src/lens-data/fujifilm/FujifilmFujinonXf816mmf28RLMWR.data.ts) | 90.0% | 90.0% | 18/20 | 18/20 | 2 | abbe: 2 |
|  | **85-89.9% coverage** |  |  |  |  |  |  |
| 109 | [NIKON NIKKOR Z DX 18-140mm f/3.5-6.3 VR](../../src/lens-data/nikon/NikonZDX18140mmf3563VR.data.ts) | 89.5% | 89.5% | 17/19 | 17/19 | 2 | abbe: 2 |
| 110 | [PENTAX HD DA645 28-45mm f/4.5 ED AW SR](../../src/lens-data/pentax/HDPentaxDA6452845mmF45EDAWSR.data.ts) | 89.5% | 89.5% | 17/19 | 17/19 | 2 | abbe: 2 |
| 111 | [PENTAX SMC DA 17-70mm f/4 AL [IF] SDM](../../src/lens-data/pentax/PentaxDA1770mmf4ALSDM.data.ts) | 89.5% | 89.5% | 17/19 | 17/19 | 2 | abbe: 2 |
| 112 | [SONY E 18-200mm f/3.5-6.3 OSS LE](../../src/lens-data/sony/SonyE18200mmf3563OSSLE.data.ts) | 89.5% | 89.5% | 17/19 | 17/19 | 2 | abbe: 2 |
| 113 | [CANON 15-45mm f/2.8-5.6 (Canon PowerShot G1 X Mark III)](../../src/lens-data/canon/CanonPowerShotG1XIII1545mmf2856.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 114 | [CANON RF 45mm f/1.2 STM](../../src/lens-data/canon/CanonRF45mmf12STM.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 115 | [CARL ZEISS JENA VARIO-PRAKTICAR 35-70mm f/2.7-3.5 MC](../../src/lens-data/carl-zeiss-jena/ZeissVarioPrakticar3570mmf2735.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 116 | [NIKON AF-S NIKKOR 50mm f/1.4 G](../../src/lens-data/nikon/NikonAFSNikkor50mmf14G.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 117 | [NIKON NIKKOR Z 26mm f/2.8](../../src/lens-data/nikon/NikonZ26f28.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 118 | [NIKON NIKKOR-N AUTO 28mm f/2](../../src/lens-data/nikon/NikonNikkorN28mmf2.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 119 | [NIKON ZOOM-NIKKOR 8-24mm f/2.8-4.9 (Nikon COOLPIX 4300)](../../src/lens-data/nikon/NikonZoomNikkor824mmf2849Coolpix4300.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 120 | [PENTAX DA 15mm f/4 ED AL Limited](../../src/lens-data/pentax/PentaxDA15mmf4EDALLimited.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 121 | [PENTAX DA 21mm f/3.2 AL Limited](../../src/lens-data/pentax/PentaxDA21mmf32Limited.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 122 | [PENTAX FA 31mm f/1.8 AL Limited](../../src/lens-data/pentax/PentaxFA31mmf18ALLtd.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 123 | [SCHNEIDER-KREUZNACH CINEGON 10mm f/1.8](../../src/lens-data/schneider-kreuznach/SchneiderCinegon1810.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 124 | [SONY E 35mm f/1.8 OSS](../../src/lens-data/sony/SonyE35mmf18.data.ts) | 88.9% | 88.9% | 8/9 | 8/9 | 1 | abbe: 1 |
| 125 | [NIKON AF-S DX NIKKOR 16-80mm f/2.8-4 E ED VR](../../src/lens-data/nikon/NikonAFSDXNikkor1680mmf284EEDVR.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 126 | [NIKON AF-S DX VR ZOOM-NIKKOR 18-200mm f/3.5-5.6 G IF-ED](../../src/lens-data/nikon/NikonAFSDXVRZoomNikkor18200mmf3556GIFED.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 127 | [NIKON AF-S NIKKOR 24-85mm f/3.5-4.5 G ED VR](../../src/lens-data/nikon/NikonAFSNikkor2485mmf3545GEDVR.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 128 | [NIKON AF-S NIKKOR 300mm f/4 E PF ED VR](../../src/lens-data/nikon/NikonAFSNIKKOR300mmf4EPFEDVR.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 129 | [PENTAX HD DA* 16-50mm f/2.8 ED PLM AW](../../src/lens-data/pentax/HDPentaxDA1650mmF28EDPLMAW.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 130 | [SIGMA 18-50mm f/2.8-4.5 DC OS HSM](../../src/lens-data/sigma/Sigma1850mmf2845DCOSHSM.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 131 | [SONGRAW AF 85mm f/1.2 MS](../../src/lens-data/songraw/SongRawAF85mmf12MS.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 132 | [SONY DT 16-50mm f/2.8 SSM](../../src/lens-data/sony/SonyDT1650mmf28SSM.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 133 | [TAMRON 14-150mm f/3.5-5.8 Di III (C001)](../../src/lens-data/tamron/TamronC00114150mmf3558.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 134 | [TAMRON AF 18-250mm f/3.5-6.3 Di II LD Aspherical [IF] MACRO (A18)](../../src/lens-data/tamron/TamronA1818250mmf3563DiII.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 135 | [TAMRON SP AF 17-50mm f/2.8 XR Di II LD Aspherical [IF] (A16)](../../src/lens-data/tamron/TamronSPA161750mmf28.data.ts) | 88.9% | 88.9% | 16/18 | 16/18 | 2 | abbe: 2 |
| 136 | [NIKON AF-S DX ZOOM-NIKKOR 18-135mm f/3.5-5.6 G IF-ED](../../src/lens-data/nikon/NikonAFSDXZoomNikkor18135mmf3556GIFED.data.ts) | 88.2% | 88.2% | 15/17 | 15/17 | 2 | abbe: 2 |
| 137 | [OLYMPUS ZUIKO DIGITAL ED 90-250mm f/2.8](../../src/lens-data/olympus/OlympusZuikoDigitalED90250mmf28.data.ts) | 88.2% | 88.2% | 15/17 | 15/17 | 2 | abbe: 2 |
| 138 | [CANON 10.2-30.6mm f/2-4.9 (Canon PowerShot G9 X)](../../src/lens-data/canon/CanonPowerShotG9X.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 139 | [CANON NEW FD 400mm f/2.8 L](../../src/lens-data/canon/CanonNewFD400mmf28L.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 140 | [FUJIFILM FUJINON 23mm f/2 (Fujifilm X100)](../../src/lens-data/fujifilm/FujifilmX10023mmf2.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 141 | [FUJIFILM FUJINON 23mm f/2 (Fujifilm X100V)](../../src/lens-data/fujifilm/FujifilmX100V23mmf2.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 142 | [MAMIYA SEKOR AF 150mm f/2.8 IF D](../../src/lens-data/mamiya/MamiyaSekorDAF150mmf28IF.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 143 | [MINOLTA AF 100mm f/2.8 Macro](../../src/lens-data/minolta/MinoltaAF100mmf28Macro.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 144 | [MINOLTA AF 135mm f/2.8 [T4.5] STF](../../src/lens-data/minolta/MinoltaSTF135mmf28T45.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 145 | [NIKON AF-S DX ZOOM-NIKKOR 18-55mm f/3.5-5.6 G ED II](../../src/lens-data/nikon/NikonAFSDXZoomNikkor1855mmf3556GEDII.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 146 | [OLYMPUS H.ZUIKO AUTO-S 42mm f/1.2](../../src/lens-data/olympus/OlympusPenFZuiko42mmf12.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 147 | [SCHNEIDER-KREUZNACH SUPER-SYMMAR HM 120mm f/5.6](../../src/lens-data/schneider-kreuznach/SchneiderSuperSymmarHM120mmf56.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 148 | [SIGMA 19mm f/2.8 DN | Art](../../src/lens-data/sigma/Sigma19mmf28DNArt.data.ts) | 87.5% | 87.5% | 7/8 | 7/8 | 1 | abbe: 1 |
| 149 | [FUJIFILM FUJINON XF 18-135mm f/3.5-5.6 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmFujinonXf18135mmf3556RLMOISWR.data.ts) | 87.5% | 87.5% | 14/16 | 14/16 | 2 | abbe: 2 |
| 150 | [NIKON AF-S DX NIKKOR 10-24mm f/3.5-4.5 G ED](../../src/lens-data/nikon/NikonAFSDXNikkor1024mmf3545GED.data.ts) | 87.5% | 87.5% | 14/16 | 14/16 | 2 | abbe: 2 |
| 151 | [SONY DT 18-135mm f/3.5-5.6 SAM](../../src/lens-data/sony/SonyDT18135mmf3556SAM.data.ts) | 87.5% | 87.5% | 14/16 | 14/16 | 2 | abbe: 2 |
| 152 | [NIKON AF-S NIKKOR 14-24mm f/2.8 G ED](../../src/lens-data/nikon/NikonNikkorAFS1424mmf28.data.ts) | 86.7% | 86.7% | 13/15 | 13/15 | 2 | abbe: 2 |
| 153 | [NIKON PC-E NIKKOR 24mm f/3.5 D ED](../../src/lens-data/nikon/NikonPCENikkor24mmf35DED.data.ts) | 86.7% | 86.7% | 13/15 | 13/15 | 2 | abbe: 2 |
| 154 | [SIGMA 10-20mm f/3.5 EX DC HSM](../../src/lens-data/sigma/Sigma1020mmf35EXDCHSM.data.ts) | 86.7% | 86.7% | 13/15 | 13/15 | 2 | abbe: 2 |
| 155 | [VILTROX AF 50mm f/1.4 PRO](../../src/lens-data/viltrox/ViltroxAF50mmf14Pro.data.ts) | 86.7% | 86.7% | 13/15 | 13/15 | 2 | abbe: 2 |
| 156 | [CANON EF 135mm f/2.8 Soft Focus](../../src/lens-data/canon/CanonEF135mmf28SoftFocus.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 157 | [CANON NEW FD 800mm f/5.6 L](../../src/lens-data/canon/CanonNewFD800mmf56L.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 158 | [FUJIFILM SUPER EBC FUJINON 24mm f/1.9 (Fujifilm Natura S)](../../src/lens-data/fujifilm/FujifilmNaturaS24mmf19.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 159 | [KODAK EKTAR 52mm f/1.5](../../src/lens-data/kodak/KodakEktar52mmf15.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 160 | [KONICA HEXANON AR 57mm f/1.2](../../src/lens-data/konica/KonicaHexanonAR57mmf12.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 161 | [LEICA SUMMICRON 100mm f/2 (US 2,622,478 Design)](../../src/lens-data/leica/LeicaSummicronUS2622478.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 162 | [LEICA SUMMICRON 50mm f/2 Rigid / Dual Range](../../src/lens-data/leica/LeicaSummicronRigidDR50mmf2.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 163 | [MINOLTA AF 100mm f/2](../../src/lens-data/minolta/MinoltaAF100mmf2.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 164 | [NIKON AF ZOOM-NIKKOR 28-80mm f/3.3-5.6 G](../../src/lens-data/nikon/NikonAFZoomNikkor2880mmf3356.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 165 | [NIKON NIKKOR 18.5mm f/2.8 (Nikon COOLPIX A)](../../src/lens-data/nikon/NikonNikkor185mmf28CoolpixA.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 166 | [NIKON W-NIKKOR 35mm f/1.8](../../src/lens-data/nikon/NikonWNikkor35mmf18.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 167 | [SIGMA 24mm f/2.8 (Sigma DP2x)](../../src/lens-data/sigma/SigmaDP2X24mmf28.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 168 | [SONY E 20mm f/2.8](../../src/lens-data/sony/SonyE20mmf28.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | abbe: 1 |
| 169 | [VOIGTLÄNDER COLOR-SKOPAR 28mm f/2.8 Aspherical SL IIs](../../src/lens-data/voigtlander/VoigtlanderColorSkopar28mmf28Aspherical.data.ts) | 85.7% | 85.7% | 6/7 | 6/7 | 1 | constant: 1 |
| 170 | [CANON EF 17-40mm f/4 L USM](../../src/lens-data/canon/CanonEF1740mmf4LUSM.data.ts) | 85.7% | 85.7% | 12/14 | 12/14 | 2 | abbe: 2 |
| 171 | [FUJIFILM FUJINON XF 10-24mm f/4 R OIS](../../src/lens-data/fujifilm/FujifilmFujinonXf1024mmf4ROIS.data.ts) | 85.7% | 85.7% | 12/14 | 12/14 | 2 | abbe: 2 |
| 172 | [LAOWA 65mm f/2.8 2× Ultra Macro APO](../../src/lens-data/laowa/Laowa65mmf28MacroAPO.data.ts) | 85.7% | 85.7% | 12/14 | 12/14 | 2 | abbe: 2 |
| 173 | [NIKON AF ZOOM-NIKKOR 28-200mm f/3.5-5.6 G IF-ED](../../src/lens-data/nikon/NikonAFZoomNikkor28200mmf3556GIFED.data.ts) | 85.7% | 85.7% | 12/14 | 12/14 | 2 | abbe: 2 |
| 174 | [NIKON AF-S NIKKOR 24mm f/1.4 G ED](../../src/lens-data/nikon/NikonNikkorAFS24mmf14G.data.ts) | 85.7% | 85.7% | 12/14 | 12/14 | 2 | abbe: 2 |
| 175 | [NIKON AF-S NIKKOR 24mm f/1.8 G ED](../../src/lens-data/nikon/NikonAFSNikkor24mmf18GED.data.ts) | 85.7% | 85.7% | 12/14 | 12/14 | 2 | abbe: 2 |
| 176 | [PENTAX SMC DA 16-45mm f/4 ED AL](../../src/lens-data/pentax/PentaxDA1645mmF4EDAL.data.ts) | 85.7% | 85.7% | 12/14 | 12/14 | 2 | abbe: 2 |
| 177 | [SCHNEIDER-KREUZNACH 28mm LS f/4.5 ASPHERICAL](../../src/lens-data/schneider-kreuznach/SchneiderKreuznach28mmLSf45.data.ts) | 85.7% | 85.7% | 12/14 | 12/14 | 2 | abbe: 2 |
| 178 | [SONY ZEISS VARIO-SONNAR T* 14.3-71.5mm f/2.8-4.8 (Sony Cyber-shot DSC-R1)](../../src/lens-data/sony/ZeissVarioSonnarT143715mmf2848SonyDCSR1.data.ts) | 85.7% | 85.7% | 12/14 | 12/14 | 2 | abbe: 2 |
| 179 | [TAMRON AF 18-270mm f/3.5-6.3 Di II VC LD ASPHERICAL [IF] MACRO (B003)](../../src/lens-data/tamron/TamronB00318270mmf3563DiIIVC.data.ts) | 85.7% | 85.7% | 18/21 | 18/21 | 3 | abbe: 3 |
| 180 | [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) | 85.0% | 85.0% | 17/20 | 17/20 | 3 | abbe: 3 |
|  | **80-84.9% coverage** |  |  |  |  |  |  |
| 181 | [NIKON AF-P DX NIKKOR 18-55mm f/3.5-5.6 G VR](../../src/lens-data/nikon/NikonAFPDX1855mmf3556G.data.ts) | 84.6% | 84.6% | 11/13 | 11/13 | 2 | abbe: 2 |
| 182 | [NIKON FISHEYE-NIKKOR 6mm f/2.8](../../src/lens-data/nikon/NikonFisheyeNikkor6mmf28.data.ts) | 84.6% | 84.6% | 11/13 | 11/13 | 2 | abbe: 1, constant: 1 |
| 183 | [CANON 28mm f/2.8](../../src/lens-data/canon/Canon28mmf28LTM.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 184 | [CARL ZEISS JENA MC PANCOLAR 50mm f/1.8](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaMCPancolar50mmf18.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 185 | [CARL ZEISS SONNAR SUPERACHROMAT 250mm f/5.6 (Hasselblad V)](../../src/lens-data/carl-zeiss-oberkochen/ZeissSonnarSuperachromat250mmf56.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 186 | [LEITZ 100mm f/1.3 (US 2,297,452 Design)](../../src/lens-data/leica/LeitzUS2297452.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 187 | [MAMIYA-SEKOR CS 35mm f/2.8](../../src/lens-data/mamiya/MamiyaSekorCS35mmf28.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 188 | [MINOLTA MD 50mm f/1.7](../../src/lens-data/minolta/Minolta50mmf17MD.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 189 | [MINOLTA SUPER ROKKOR 5cm f/1.8](../../src/lens-data/minolta/MinoltaSuperRokkor5cmf18.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 190 | [PENTAX SMC TAKUMAR 6x7 600mm f/4](../../src/lens-data/pentax/PentaxSMCTakumar6x7600mmf4.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 191 | [RUSSAR-21 60mm f/18 (Prototype Design)](../../src/lens-data/unattributed/Russar21.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 192 | [SCHACHT TRAVEGON 35mm f/3.5](../../src/lens-data/schacht/SchachtTravegon35mmf35.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 193 | [SCHNEIDER-KREUZNACH SUPER-SYMMAR XL 110mm f/5.6 ASPHERIC](../../src/lens-data/schneider-kreuznach/SchneiderSuperSymmarXL110mmf56.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 194 | [YONGNUO YN 40mm f/2.8N](../../src/lens-data/yongnuo/YongnuoYN40mmf28N.data.ts) | 83.3% | 83.3% | 5/6 | 5/6 | 1 | abbe: 1 |
| 195 | [SIGMA 28mm f/1.8 EX DG ASPHERICAL MACRO](../../src/lens-data/sigma/Sigma28mmf18EXDGAsphericalMacro.data.ts) | 83.3% | 83.3% | 10/12 | 10/12 | 2 | abbe: 2 |
| 196 | [VILTROX AF 14mm f/4 AIR](../../src/lens-data/viltrox/ViltroxAF14mmf4Air.data.ts) | 83.3% | 83.3% | 10/12 | 10/12 | 2 | abbe: 2 |
| 197 | [OLYMPUS ZUIKO DIGITAL ED 7-14mm f/4.0](../../src/lens-data/olympus/OlympusZuikoDigitalED714mmf4.data.ts) | 83.3% | 83.3% | 15/18 | 15/18 | 3 | abbe: 3 |
| 198 | [TAMRON AF 28-200mm f/3.8-5.6 Super XR Aspherical [IF] MACRO](../../src/lens-data/tamron/TamronA0328200mmf3856.data.ts) | 83.3% | 83.3% | 15/18 | 15/18 | 3 | abbe: 3 |
| 199 | [TAMRON AF 28-300mm f/3.5-6.3 XR Di LD Aspherical [IF] MACRO](../../src/lens-data/tamron/TamronA06128300mmf3563.data.ts) | 83.3% | 83.3% | 15/18 | 15/18 | 3 | abbe: 3 |
| 200 | [CANON RF 7-14mm f/2.8-3.5 L FISHEYE STM](../../src/lens-data/canon/CanonRF714mmf2835LFisheyeSTM.data.ts) | 82.4% | 82.4% | 14/17 | 14/17 | 3 | abbe: 3 |
| 201 | [FUJIFILM FUJINON XF 16-50mm f/2.8-4.8 R LM WR](../../src/lens-data/fujifilm/FujifilmFujinonXf1650mmf2848RLMWR.data.ts) | 81.8% | 81.8% | 9/11 | 9/11 | 2 | abbe: 2 |
| 202 | [FUJIFILM SUPER EBC FUJINON 7.1-28.4mm f/2-2.8 (Fujifilm X10)](../../src/lens-data/fujifilm/FujifilmX1071284mmf228.data.ts) | 81.8% | 81.8% | 9/11 | 9/11 | 2 | abbe: 2 |
| 203 | [LEICA SUMMILUX 28mm f/1.7 ASPH. (Leica Q, Q2, Q3)](../../src/lens-data/leica/Leica28mmf17.data.ts) | 81.8% | 81.8% | 9/11 | 9/11 | 2 | abbe: 2 |
| 204 | [NIKON R-UW AF FISHEYE-NIKKOR 13mm f/2.8](../../src/lens-data/nikon/NikonRUWAFNikkor13mmf28.data.ts) | 81.8% | 81.8% | 9/10 | 9/10 | 2 | abbe: 1, constant: 1 |
| 205 | [PANASONIC LEICA DC VARIO-SUMMILUX 4.7-17.7mm f/1.4-2.3 (Panasonic Lumix DMC-LX7; Leica D-Lux 6)](../../src/lens-data/panasonic/LeicaDCVarioSummilux47177mmf1423PanasonicLX7.data.ts) | 81.8% | 81.8% | 9/11 | 9/11 | 2 | abbe: 2 |
| 206 | [PENTAX SMC FA 645 35mm f/3.5 AL [IF]](../../src/lens-data/pentax/Pentax645FA35mmf35AL.data.ts) | 81.8% | 81.8% | 9/11 | 9/11 | 2 | abbe: 2 |
| 207 | [CANON RF 20mm f/1.4 L VCM](../../src/lens-data/canon/CanonRF20mmf14LVCM.data.ts) | 81.3% | 81.3% | 13/16 | 13/16 | 3 | abbe: 3 |
| 208 | [HASSELBLAD XCD 25mm f/2.5 V](../../src/lens-data/hasselblad/HasselbladXcd25mmF25V.data.ts) | 81.3% | 81.3% | 13/16 | 13/16 | 3 | abbe: 3 |
| 209 | [LAOWA 12mm f/2.8 Zero-D](../../src/lens-data/laowa/Laowa12mmf28ZeroD.data.ts) | 81.3% | 81.3% | 13/16 | 13/16 | 3 | abbe: 3 |
| 210 | [NIKON AF-S NIKKOR 20mm f/1.8 G ED](../../src/lens-data/nikon/NikonNikkorAFS20mmf18G.data.ts) | 81.3% | 81.3% | 13/16 | 13/16 | 3 | abbe: 3 |
| 211 | [NIKON AI AF ZOOM-NIKKOR 24-120mm f/3.5-5.6 D IF](../../src/lens-data/nikon/NikonAFNikkor24120mmf3556D.data.ts) | 81.3% | 81.3% | 13/16 | 13/16 | 3 | abbe: 3 |
| 212 | [OLYMPUS M.ZUIKO DIGITAL ED 12-200mm f/3.5-6.3](../../src/lens-data/olympus/OlympusMZuikoED12200mmf3563.data.ts) | 81.3% | 81.3% | 13/16 | 13/16 | 3 | abbe: 3 |
| 213 | [OLYMPUS M.ZUIKO DIGITAL ED 8-25mm f/4.0 PRO](../../src/lens-data/olympus/OlympusMZuiko825mmf4PRO.data.ts) | 81.3% | 81.3% | 13/16 | 13/16 | 3 | abbe: 3 |
| 214 | [AGFA COLOR-MAGNOLAR II 100mm f/4.5](../../src/lens-data/agfa/AgfaColorMagnolarII100mmf45.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 215 | [AGFA COLOR-TELINEAR 90mm f/4](../../src/lens-data/agfa/AgfaColorTelinear90mmf4.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 216 | [CANON FL-F 500mm f/5.6](../../src/lens-data/canon/CanonFLF500mmf56.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 217 | [FUJIFILM EBC FUJINON 90mm f/3.5 (Fujica GW690 Professional)](../../src/lens-data/fujifilm/FujifilmFujinon90mmf35GW690.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 218 | [KODAK 100mm f/3.5 (US 2,341,385 Design)](../../src/lens-data/kodak/KodakUS2341385.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 219 | [LEICA ELMAR-M 135mm f/4](../../src/lens-data/leica/LeicaElmarM135mmf4.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 220 | [MINOLTA MD 35mm f/2.8](../../src/lens-data/minolta/MinoltaMD35mmf28.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 221 | [NIKON AI NIKKOR 180mm f/2.8 ED](../../src/lens-data/nikon/NikonAINikkor180mmf28.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 222 | [PANASONIC LUMIX S 26mm f/8](../../src/lens-data/panasonic/PanasonicLumixS26mmF8.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 223 | [SAMSUNG 30mm f/2](../../src/lens-data/samsung/Samsung30mmf2.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 224 | [VOIGTLÄNDER SUPER-DYNAREX 200mm f/4 (Bessamatic)](../../src/lens-data/voigtlander/VoigtlanderSuperDynarex200mmf4.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 225 | [WRAY UNILITE 50mm f/2](../../src/lens-data/wray/WrayUnilite50mmf2.data.ts) | 80.0% | 80.0% | 4/5 | 4/5 | 1 | abbe: 1 |
| 226 | [CANON EF-M 15-45mm f/3.5-6.3 IS STM](../../src/lens-data/canon/CanonEFM1545mmf3563ISSTM.data.ts) | 80.0% | 80.0% | 8/10 | 8/10 | 2 | abbe: 2 |
| 227 | [CARL ZEISS JENA FLEKTOGON 20mm f/4](../../src/lens-data/carl-zeiss-jena/ZeissFlektogon20mmf4.data.ts) | 80.0% | 80.0% | 8/10 | 8/10 | 2 | abbe: 2 |
| 228 | [LEICA ELMARIT-TL 18mm f/2.8 ASPH.](../../src/lens-data/leica/LeicaElmaritTL18mmf28.data.ts) | 80.0% | 80.0% | 8/10 | 8/10 | 2 | abbe: 2 |
| 229 | [NIKON IX-NIKKOR 20-60mm f/3.5-5.6](../../src/lens-data/nikon/NikonIXNikkor2060mmf3556.data.ts) | 80.0% | 80.0% | 8/10 | 8/10 | 2 | abbe: 2 |
| 230 | [NIKON NIKKOR Z 28mm f/2.8](../../src/lens-data/nikon/NikonZ28f28.data.ts) | 80.0% | 80.0% | 8/10 | 8/10 | 2 | abbe: 2 |
| 231 | [SIGMA MACRO 70mm f/2.8 EX DG](../../src/lens-data/sigma/Sigma70mmf28EXDGMacro.data.ts) | 80.0% | 80.0% | 8/10 | 8/10 | 2 | abbe: 2 |
| 232 | [SONY FE 24mm f/2.8 G](../../src/lens-data/sony/SonyFE24mmf28G.data.ts) | 80.0% | 80.0% | 8/10 | 8/10 | 2 | abbe: 2 |
| 233 | [NIKON NIKKOR-QD·C AUTO 15mm f/5.6](../../src/lens-data/nikon/NikonNikkor15mmf56.data.ts) | 80.0% | 80.0% | 12/15 | 12/15 | 3 | abbe: 2, constant: 1 |
| 234 | [MINOLTA AF 28-75mm f/2.8 (D)](../../src/lens-data/minolta/MinoltaAF2875mmf28D.data.ts) | 80.0% | 80.0% | 16/20 | 16/20 | 4 | abbe: 4 |
| 235 | [SIGMA APO 50-500mm f/4-6.3 EX RF HSM](../../src/lens-data/sigma/SigmaAPO50500mmf463EXRFHSM.data.ts) | 80.0% | 80.0% | 16/20 | 16/20 | 4 | abbe: 4 |
| 236 | [TAMRON SP AF 28-75mm f/2.8 XR Di LD Aspherical [IF] MACRO](../../src/lens-data/tamron/TamronSPA092875mmf28.data.ts) | 80.0% | 80.0% | 16/20 | 16/20 | 4 | abbe: 4 |
|  | **75-79.9% coverage** |  |  |  |  |  |  |
| 237 | [CANON RF 14mm f/1.4 L VCM](../../src/lens-data/canon/CanonRF14mmF14LVCM.data.ts) | 78.9% | 78.9% | 15/19 | 15/19 | 4 | abbe: 4 |
| 238 | [FUJIFILM FUJINON XF 18-55mm f/2.8-4 R LM OIS](../../src/lens-data/fujifilm/FujifilmFujinonXf1855mmf284RLMOIS.data.ts) | 78.6% | 78.6% | 11/14 | 11/14 | 3 | abbe: 3 |
| 239 | [CANON FD 35mm f/2 S.S.C. (I)](../../src/lens-data/canon/CanonFD35mmf2.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 240 | [KINOPTIK TEGEA 9.8mm f/1.8](../../src/lens-data/kinoptik/KinoptikTegea98mmf18.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 241 | [LEICA SUPER-ANGULON 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulon21mmf4.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 242 | [MINOLTA AF 28mm f/2](../../src/lens-data/minolta/MinoltaAF28mmf2.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 243 | [MINOLTA AF 80-200mm f/4.5-5.6](../../src/lens-data/minolta/MinoltaAF80200mmf4556.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 244 | [NIKON AF-S NIKKOR 58mm f/1.4 G (Prototype Design)](../../src/lens-data/nikon/Nikon58f14GDesignCandidate.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 245 | [NIKON FISHEYE-NIKKOR Auto 16mm f/3.5](../../src/lens-data/nikon/NikonFisheyeNikkorAuto16mmf35.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 1, constant: 1 |
| 246 | [OLYMPUS M.ZUIKO DIGITAL ED 14-42mm f/3.5-5.6](../../src/lens-data/olympus/OlympusMZuikoDigitalED1442mmf3556.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 247 | [PENTAX SUPER-TAKUMAR 24mm f/3.5](../../src/lens-data/pentax/PentaxSuperTakumar24mmf35.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 248 | [SAMYANG AF 18mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF18mmf28.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 249 | [SAMYANG AF 50mm f/1.4 FE](../../src/lens-data/samyang/SamyangAF50mmf14FE.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 250 | [SONY E 30mm f/3.5 Macro](../../src/lens-data/sony/SonySEL30mmf35.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 251 | [YONGNUO YN 35mm f/2 S DF DSM](../../src/lens-data/yongnuo/YongnuoYN35mmf2SDFDSM.data.ts) | 77.8% | 77.8% | 7/9 | 7/9 | 2 | abbe: 2 |
| 252 | [MINOLTA AF 35-105mm f/3.5-4.5 New (v2)](../../src/lens-data/minolta/MinoltaAF35105mmf3545v2.data.ts) | 76.9% | 76.9% | 10/13 | 10/13 | 3 | abbe: 3 |
| 253 | [NIKON AF NIKKOR 18mm f/2.8 D](../../src/lens-data/nikon/NikonAFNikkor18mmf28D.data.ts) | 76.9% | 76.9% | 10/13 | 10/13 | 3 | abbe: 3 |
| 254 | [LAOWA 15mm f/4.5 Zero-D Shift](../../src/lens-data/laowa/Laowa15mmf45ZeroDShift.data.ts) | 76.5% | 76.5% | 13/17 | 13/17 | 4 | abbe: 4 |
| 255 | [SONY FE 16-35mm f/2.8 GM](../../src/lens-data/sony/SonyFE1635mmF28GM.data.ts) | 76.5% | 76.5% | 13/17 | 13/17 | 4 | abbe: 4 |
| 256 | [BAUSCH & LOMB 100mm f/5.6 (US 2,390,387 Design)](../../src/lens-data/bausch-lomb/BauschLombUS2390387.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 257 | [BOOTH 300mm f/8 (US 1,156,743 Design)](../../src/lens-data/unattributed/BoothUS1156743.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | constant: 1 |
| 258 | [C. P. GOERZ DOGMAR 10cm f/4.5](../../src/lens-data/goerz/CPGoerzDogmar10cmf45.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 259 | [CARL ZEISS JENA 100mm f/6.3 (US 2,239,538 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS2239538.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 260 | [CARL ZEISS JENA TESSAR 100mm f/3.5 (US 1,741,947 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTessarUS1741947.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 261 | [COOKE AVIAR 8¼ in f/4.5](../../src/lens-data/cooke/CookeAviar825inf45.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 262 | [KODAK 100mm f/2 (US 2,500,046 Design)](../../src/lens-data/kodak/KodakUS2500046.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 263 | [KODAK 100mm f/3.5 (US 2,343,629 Design)](../../src/lens-data/kodak/KodakUS2343629.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 264 | [KODAK 100mm f/3.8 (US 2,231,699 Design)](../../src/lens-data/kodak/KodakUS2231699.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 265 | [KODAK 100mm f/4.5 (US 2,346,086 Design)](../../src/lens-data/kodak/KodakUS2346086.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 266 | [KONICA HEXANON 38mm f/2.8 (Konica C35)](../../src/lens-data/konica/KonicaHexanon38mmf28.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 267 | [LEITZ TELYT 200mm f/4 (Visoflex)](../../src/lens-data/leica/LeicaTelyt200mmf4.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 268 | [MEYER OPTIK GÖRLITZ ORESTEGOR 500mm f/5.6](../../src/lens-data/meyer-optik-goerlitz/MeyerOptikGorlitz500mmf56Orestegor.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 269 | [MINOLTA MD TELE ROKKOR 135mm f/2.8](../../src/lens-data/minolta/Minolta135mmf28MDTeleRokkor.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 270 | [OLYMPUS LENS 35mm f/2.8 (Olympus μ[mju:]-II)](../../src/lens-data/olympus/OlympusMjuII35mmf28.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 271 | [SCHACHT TRAVENAR 90mm f/2.8](../../src/lens-data/schacht/SchachtTravenar90mmf28.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 272 | [SCHNEIDER-KREUZNACH XENAR 100mm f/3.5 (US 2,812,689 Design)](../../src/lens-data/schneider-kreuznach/SchneiderXenarUS2812689.data.ts) | 75.0% | 75.0% | 3/4 | 3/4 | 1 | abbe: 1 |
| 273 | [CARL ZEISS BIOGON 21mm f/4.5](../../src/lens-data/carl-zeiss-oberkochen/ZeissBiogon21mmf45.data.ts) | 75.0% | 75.0% | 6/8 | 6/8 | 2 | abbe: 2 |
| 274 | [COOKE SERIES XV 12¼ in f/6.8](../../src/lens-data/cooke/CookeSeriesXV1225inf68.data.ts) | 75.0% | 75.0% | 6/8 | 6/8 | 2 | abbe: 2 |
| 275 | [FUJIFILM FUJINON 95mm f/1.3 (US 2,718,174 Design)](../../src/lens-data/fujifilm/FujifilmFujinonUS2718174.data.ts) | 75.0% | 75.0% | 6/8 | 6/8 | 2 | abbe: 2 |
| 276 | [MINOLTA AF 24mm f/2.8](../../src/lens-data/minolta/MinoltaAF24mmf28.data.ts) | 75.0% | 75.0% | 6/8 | 6/8 | 2 | abbe: 2 |
| 277 | [MINOLTA AF 400mm f/4.5 APO G](../../src/lens-data/minolta/MinoltaAF400mmf45APOG.data.ts) | 75.0% | 75.0% | 6/8 | 6/8 | 2 | abbe: 2 |
| 278 | [NIKON AI NIKKOR 35mm f/2](../../src/lens-data/nikon/NikonAINikkor35mmf2.data.ts) | 75.0% | 75.0% | 6/8 | 6/8 | 2 | abbe: 2 |
| 279 | [NIKON NIKKOR Z 40mm f/2](../../src/lens-data/nikon/NikonNikkorZ40mmf2.data.ts) | 75.0% | 75.0% | 6/8 | 6/8 | 2 | abbe: 2 |
| 280 | [OLYMPUS M.ZUIKO DIGITAL 14-42mm f/3.5-5.6 II R](../../src/lens-data/olympus/OlympusMZuiko1442mmf3556II.data.ts) | 75.0% | 75.0% | 6/8 | 6/8 | 2 | abbe: 2 |
| 281 | [VIVITAR SERIES 1 450mm f/4.5 VMC ASPHERICAL MIRROR](../../src/lens-data/vivitar/VivitarSeries1450mmf45.data.ts) | 75.0% | 75.0% | 6/10 | 6/10 | 2 | abbe: 2 |
| 282 | [HASSELBLAD XCD 90mm f/2.5 V](../../src/lens-data/hasselblad/HasselbladXCD90mmf25V.data.ts) | 75.0% | 75.0% | 9/9 | 9/9 | 3 | constant: 3 |
| 283 | [LAOWA 180mm f/4.5 1.5× Ultra Macro APO](../../src/lens-data/laowa/Laowa180mmf45UltraMacroAPO.data.ts) | 75.0% | 75.0% | 9/12 | 9/12 | 3 | abbe: 3 |
| 284 | [LAOWA 180mm f/4.5 1.5× Ultra Macro APO — AF](../../src/lens-data/laowa/Laowa180mmf45UltraMacroAPOAF.data.ts) *(hidden)* | 75.0% | 75.0% | 9/12 | 9/12 | 3 | abbe: 3 |
| 285 | [MINOLTA MC ZOOM ROKKOR-X 40-80mm f/2.8](../../src/lens-data/minolta/Minolta4080mmf28MCZoomRokkorX.data.ts) | 75.0% | 75.0% | 9/12 | 9/12 | 3 | abbe: 3 |
| 286 | [MINOLTA MD ZOOM 75-150mm f/4](../../src/lens-data/minolta/Minolta75150mmf40MDZoom.data.ts) | 75.0% | 75.0% | 9/12 | 9/12 | 3 | abbe: 3 |
| 287 | [NIKON NIKKOR Z 24-50mm f/4-6.3](../../src/lens-data/nikon/NikonNikkorZ2450mmf463.data.ts) | 75.0% | 75.0% | 9/12 | 9/12 | 3 | abbe: 3 |
| 288 | [SIGMA 24mm f/1.8 EX DG ASPHERICAL MACRO](../../src/lens-data/sigma/Sigma24mmf18EXDGAsphericalMacro.data.ts) | 75.0% | 75.0% | 9/12 | 9/12 | 3 | abbe: 3 |
| 289 | [CANON TS-E 24mm f/3.5 L II](../../src/lens-data/canon/CanonTSE24mmf35LII.data.ts) | 75.0% | 75.0% | 12/16 | 12/16 | 4 | abbe: 4 |
| 290 | [NIKON AF-P DX NIKKOR 10-20mm f/4.5-5.6 G VR](../../src/lens-data/nikon/NikonAFPDX1020mmf4556G.data.ts) | 75.0% | 75.0% | 12/16 | 12/16 | 4 | abbe: 4 |
| 291 | [NIKON AI ZOOM-NIKKOR 360-1200mm f/11 ED](../../src/lens-data/nikon/NikonAIZoomNikkor3601200mmf11ED.data.ts) | 75.0% | 75.0% | 15/20 | 15/20 | 5 | abbe: 5 |
| 292 | [NIKON AF-S NIKKOR 180-400mm f/4 E TC1.4 FL ED VR — TC 1.4x Engaged](../../src/lens-data/nikon/NikonAFSNikkor180400mmf4ETC14TCIn.data.ts) *(hidden)* | 75.0% | 75.0% | 27/36 | 27/36 | 9 | abbe: 9 |
|  | **70-74.9% coverage** |  |  |  |  |  |  |
| 293 | [LAOWA 105mm f/2 Smooth Trans Focus (STF)](../../src/lens-data/laowa/Laowa105mmf2STF.data.ts) | 72.7% | 72.7% | 8/11 | 8/11 | 3 | abbe: 3 |
| 294 | [NIKON ZOOM-NIKKOR 28-45mm f/4.5](../../src/lens-data/nikon/NikonZoomNikkor2845mmf45.data.ts) | 72.7% | 72.7% | 8/11 | 8/11 | 3 | abbe: 3 |
| 295 | [VILTROX AF 50mm f/1.8 FE](../../src/lens-data/viltrox/ViltroxAF50mmf18FE.data.ts) | 72.7% | 72.7% | 8/11 | 8/11 | 3 | abbe: 3 |
| 296 | [NIKON ZOOM-NIKKOR ED 180-600mm f/8](../../src/lens-data/nikon/NikonZoomNikkorED180600mmf8.data.ts) | 72.2% | 72.2% | 13/18 | 13/18 | 5 | abbe: 5 |
| 297 | [CARL ZEISS CONTAREX PLANAR 55mm f/1.4](../../src/lens-data/carl-zeiss-oberkochen/CarlZeissContarexPlanar55mmf14.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 298 | [CARL ZEISS JENA 100mm f/2 (DE 700,699 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaDE700699.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 299 | [FUJIFILM FUJINON 18.5mm f/2.8 (Fujifilm X70)](../../src/lens-data/fujifilm/FujifilmX7018mmf28.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 300 | [KINOPTIK SUPER-TEGEA 1.9mm f/1.9 FISHEYE](../../src/lens-data/kinoptik/KinoptikSuperTegea19mmf19Fisheye.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 301 | [LEICA ELMARIT-R 35mm f/2.8](../../src/lens-data/leica/LeicaElmaritR35mmf28.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 302 | [MINOLTA AF 50mm f/2.8 Macro](../../src/lens-data/minolta/MinoltaAF50mmf28Macro.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 303 | [MINOLTA AF ZOOM 35-70mm f/4](../../src/lens-data/minolta/MinoltaAF3570mmf4.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 304 | [MINOLTA MD ROKKOR 50mm f/1.4](../../src/lens-data/minolta/MinoltaRokkor50mmf14MD.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 305 | [NIKON NIKKOR 28mm f/2.8 (Nikon 28Ti)](../../src/lens-data/nikon/Nikon28Ti28mmf28.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 306 | [NIKON NIKKOR-SW 75mm f/4.5](../../src/lens-data/nikon/NikonNikkorSW75mmf45.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 307 | [PANASONIC LUMIX G 14mm f/2.5 II ASPH.](../../src/lens-data/panasonic/PanasonicG14mmf25II.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 308 | [SAMSUNG 45mm f/1.8](../../src/lens-data/samsung/Samsung45mmf18.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 309 | [SAMYANG AF 35mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF35mmf28FE.data.ts) | 71.4% | 71.4% | 5/7 | 5/7 | 2 | abbe: 2 |
| 310 | [MINOLTA AF 100-400mm f/4.5-6.7 APO](../../src/lens-data/minolta/MinoltaAF100400mmf4567APO.data.ts) | 71.4% | 71.4% | 10/14 | 10/14 | 4 | abbe: 4 |
| 311 | [NIKON AF-S NIKKOR 180-400mm f/4 E TC1.4 FL ED VR](../../src/lens-data/nikon/NikonAFSNikkor180400mmf4ETC14.data.ts) | 71.4% | 71.4% | 20/28 | 20/28 | 8 | abbe: 8 |
| 312 | [FUJIFILM FUJINON XF 60mm f/2.4 R Macro](../../src/lens-data/fujifilm/FujifilmXF60mmf24R.data.ts) | 70.0% | 70.0% | 7/10 | 7/10 | 3 | abbe: 3 |
| 313 | [MINOLTA MC FISH-EYE ROKKOR-OK 16mm f/2.8](../../src/lens-data/minolta/MinoltaMCFishEyeRokkorOK16mmf28.data.ts) | 70.0% | 70.0% | 7/10 | 7/10 | 3 | abbe: 3 |
| 314 | [YONGNUO YN 16mm f/1.8 S DA DSM](../../src/lens-data/yongnuo/YongnuoYN16mmf18SDADSM.data.ts) | 70.0% | 70.0% | 7/10 | 7/10 | 3 | abbe: 3 |
|  | **65-69.9% coverage** |  |  |  |  |  |  |
| 315 | [LAOWA 90mm f/2.8 2× Ultra Macro APO](../../src/lens-data/laowa/Laowa90mmf28UltraMacroAPO.data.ts) | 69.2% | 69.2% | 9/13 | 9/13 | 4 | abbe: 4 |
| 316 | [LAOWA ARGUS 45mm f/0.95 FF](../../src/lens-data/laowa/LaowaArgus45mmf095FF.data.ts) | 69.2% | 69.2% | 9/13 | 9/13 | 4 | abbe: 4 |
| 317 | [MINOLTA MD ZOOM 24-50mm f/4](../../src/lens-data/minolta/Minolta2450mmf4MDZoom.data.ts) | 69.2% | 69.2% | 9/13 | 9/13 | 4 | abbe: 4 |
| 318 | [PENTAX HD DA* 11-18mm f/2.8 ED DC AW](../../src/lens-data/pentax/PentaxD1118mmF28EDDCWR.data.ts) | 68.8% | 68.8% | 11/16 | 11/16 | 5 | abbe: 5 |
| 319 | [CARL ZEISS JENA TRIOTAR 100mm f/4.5 (US 1,892,162 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTriotarUS1892162.data.ts) | 66.7% | 66.7% | 2/3 | 2/3 | 1 | abbe: 1 |
| 320 | [KODAK 100mm f/2.25 (US 2,391,114 Design)](../../src/lens-data/kodak/KodakUS2391114.data.ts) | 66.7% | 66.7% | 2/3 | 2/3 | 1 | abbe: 1 |
| 321 | [NIKON 28mm f/3.5 (Nikon AF600 / AF600 QD)](../../src/lens-data/nikon/Nikon28mmf35MacroAf600QD.data.ts) | 66.7% | 66.7% | 2/3 | 2/3 | 1 | abbe: 1 |
| 322 | [TAYLOR 180mm f/4.9 (US 2,582,362 Design)](../../src/lens-data/unattributed/TaylorUS2582362.data.ts) | 66.7% | 66.7% | 2/3 | 2/3 | 1 | lineIndices: 1 |
| 323 | [CARL ZEISS JENA 100mm f/1.2 (US 2,141,733 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS2141733.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 324 | [CARL ZEISS JENA CARDINAR 85mm f/2.8](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaCardinar85mmf28.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 325 | [COOKE 100mm f/3.5 (US 2,601,595 Design)](../../src/lens-data/cooke/CookeUS2601595.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 326 | [COOKE 100mm f/4 (US 2,601,593 Design)](../../src/lens-data/cooke/CookeUS2601593.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 327 | [KINOPTIK TEGEA 5.7mm f/1.8](../../src/lens-data/kinoptik/KinoptikTegea57mmf18.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 328 | [LEICA MACRO-ELMARIT-R 60mm f/2.8](../../src/lens-data/leica/LeicaMacroElmaritR60mmf28.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 329 | [MINOLTA MD 50mm f/2](../../src/lens-data/minolta/Minolta50mmf20MD.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 330 | [MINOLTA VARISOFT ROKKOR 85mm f/2.8](../../src/lens-data/minolta/MinoltaVarisoft85mmf28.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 331 | [NIKON AF NIKKOR 35mm f/2 D](../../src/lens-data/nikon/NikonAFNikkor35mmf2D.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 332 | [NIKON AI NIKKOR 50mm f/1.8](../../src/lens-data/nikon/NikonAINikkor50mmf18.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 333 | [NIKON PC MICRO-NIKKOR 85mm f/2.8 D](../../src/lens-data/nikon/NikonPCMicroNikkor85mmf28D.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 334 | [RODENSTOCK SIRONAR 100mm f/5.6 (original convertible)](../../src/lens-data/rodenstock/RodenstockOriginalSironar100mmf56.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 335 | [RODENSTOCK SIRONAR-N 100mm f/5.6](../../src/lens-data/rodenstock/RodenstockSironarN100mmf56.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 336 | [RUSSAR-22 70mm f/8](../../src/lens-data/unattributed/Russar22.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 337 | [VOIGTLÄNDER 150mm f/2 (US 2,673,491 Design)](../../src/lens-data/voigtlander/VoigtlanderUS2673491.data.ts) | 66.7% | 66.7% | 4/6 | 4/6 | 2 | abbe: 2 |
| 338 | [KMZ ZENITAR 50mm f/0.95](../../src/lens-data/kmz/KMZZenitar50mmf095.data.ts) | 66.7% | 66.7% | 6/9 | 6/9 | 3 | abbe: 3 |
| 339 | [NIKON AF-S NIKKOR 18-35mm f/3.5-4.5 G ED](../../src/lens-data/nikon/NikonAFSNikkor1835mmf3545GED.data.ts) | 66.7% | 66.7% | 12/18 | 12/18 | 6 | abbe: 6 |
|  | **60-64.9% coverage** |  |  |  |  |  |  |
| 340 | [LAOWA 58mm f/2.8 2× Ultra Macro APO](../../src/lens-data/laowa/Laowa58mmf28MacroAPO.data.ts) | 64.3% | 64.3% | 9/14 | 9/14 | 5 | abbe: 5 |
| 341 | [MINOLTA AF 70-200mm f/2.8 APO G (D) SSM](../../src/lens-data/minolta/MinoltaAF70200mmf28APO.data.ts) | 63.2% | 63.2% | 12/19 | 12/19 | 7 | abbe: 7 |
| 342 | [P. ANGÉNIEUX RETROFOCUS TYPE R61 24mm f/3.5](../../src/lens-data/angenieux/AngenieuxRetrofocusR6124mmf35.data.ts) | 62.5% | 62.5% | 5/8 | 5/8 | 3 | abbe: 3 |
| 343 | [RODENSTOCK GRANDAGON-N 65mm f/4.5](../../src/lens-data/rodenstock/RodenstockGrandagonN65mmf45.data.ts) | 62.5% | 62.5% | 5/8 | 5/8 | 3 | abbe: 3 |
| 344 | [VOIGTLÄNDER NOKTON Vintage Line 50mm f/1.5 Aspherical II VM](../../src/lens-data/voigtlander/VoigtlanderNokton50mmf15AsphericalVM.data.ts) | 62.5% | 62.5% | 5/8 | 5/8 | 3 | abbe: 3 |
| 345 | [VILTROX AF 75mm f/1.2 PRO](../../src/lens-data/viltrox/ViltroxAF75mmf12STMEDIF.data.ts) *(hidden)* | 62.5% | 62.5% | 10/16 | 10/16 | 6 | abbe: 6 |
| 346 | [MINOLTA AF 24-105mm f/3.5-4.5 (D)](../../src/lens-data/minolta/MinoltaAF24105mmf3545D.data.ts) | 61.5% | 61.5% | 8/13 | 8/13 | 5 | abbe: 5 |
| 347 | [AGFA 100mm f/2.5 (US 2,672,788 Design)](../../src/lens-data/agfa/AgfaUS2672788.data.ts) | 60.0% | 60.0% | 3/5 | 3/5 | 2 | abbe: 2 |
| 348 | [BIELICKE 100mm f/2.5 (US 1,888,156 Design)](../../src/lens-data/unattributed/BielickeUS1888156.data.ts) | 60.0% | 60.0% | 3/5 | 3/5 | 2 | abbe: 2 |
| 349 | [CARL ZEISS JENA TELEPHOTO 100mm f/4 (US 2,171,274 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTelephotoUS2171274.data.ts) | 60.0% | 60.0% | 3/5 | 3/5 | 2 | abbe: 2 |
| 350 | [KODAK EKTAR 100mm f/3.5 (Kodak Medalist)](../../src/lens-data/kodak/KodakMedalistEktar100mmf35.data.ts) | 60.0% | 60.0% | 3/5 | 3/5 | 2 | abbe: 2 |
| 351 | [LEICA ELMARIT-M 135mm f/2.8](../../src/lens-data/leica/LeicaElmaritM135mmf28.data.ts) | 60.0% | 60.0% | 3/5 | 3/5 | 2 | abbe: 2 |
| 352 | [MEOPTA 100mm f/1.8 (US 2,543,856 Design)](../../src/lens-data/meopta/MeoptaUS2543856.data.ts) | 60.0% | 60.0% | 3/5 | 3/5 | 2 | abbe: 2 |
| 353 | [MINOLTA MD 28mm f/2.8 (5 elements / 5 groups)](../../src/lens-data/minolta/Minolta28mmf28MDv2.data.ts) | 60.0% | 60.0% | 3/5 | 3/5 | 2 | abbe: 2 |
| 354 | [NIKON NIKKOR 600mm f/5.6 ED](../../src/lens-data/nikon/NikonNikkor600mmf56ED.data.ts) | 60.0% | 60.0% | 3/5 | 3/5 | 2 | abbe: 2 |
| 355 | [PENTAX SUPER-TAKUMAR 300mm f/4](../../src/lens-data/pentax/PentaxSuperTakumar300mmf4.data.ts) | 60.0% | 60.0% | 3/5 | 3/5 | 2 | abbe: 2 |
| 356 | [VOIGTLÄNDER 100mm f/2.8 (DE 636,166 Design)](../../src/lens-data/voigtlander/VoigtlanderDE636166.data.ts) | 60.0% | 60.0% | 3/5 | 3/5 | 2 | abbe: 2 |
| 357 | [VILTROX AF 35mm f/1.8 FE](../../src/lens-data/viltrox/ViltroxAF35mmf18FE.data.ts) | 60.0% | 60.0% | 6/10 | 6/10 | 4 | abbe: 4 |
|  | **55-59.9% coverage** |  |  |  |  |  |  |
| 358 | [MINOLTA MD FISHEYE ROKKOR-X 7.5mm f/4](../../src/lens-data/minolta/MinoltaMDFisheyeRokkorX75mmf4.data.ts) | 58.3% | 58.3% | 7/12 | 7/12 | 5 | abbe: 5 |
| 359 | [MINOLTA MD ZOOM 50-135mm f/3.5](../../src/lens-data/minolta/Minolta50135mmf35MDZoom.data.ts) | 58.3% | 58.3% | 7/12 | 7/12 | 5 | abbe: 5 |
| 360 | [PENTAX SMC DA 18-55mm f/3.5-5.6 AL](../../src/lens-data/pentax/PentaxDA1855mmF3556AL.data.ts) | 58.3% | 58.3% | 7/12 | 7/12 | 5 | abbe: 5 |
| 361 | [BERTELE 100mm f/1.44 (US 2,600,610 Design)](../../src/lens-data/unattributed/BerteleUS2600610.data.ts) | 57.1% | 57.1% | 4/7 | 4/7 | 3 | abbe: 3 |
| 362 | [CARL ZEISS JENA 100mm f/2 (US 2,188,523 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS2188523.data.ts) | 57.1% | 57.1% | 4/7 | 4/7 | 3 | abbe: 3 |
| 363 | [CARL ZEISS JENA FLEKTOGON 50mm f/4](../../src/lens-data/carl-zeiss-jena/ZeissFlektogon50mmf4.data.ts) | 57.1% | 57.1% | 4/7 | 4/7 | 3 | abbe: 3 |
| 364 | [KODAK 100mm f/1.9 (US 2,252,681 Design)](../../src/lens-data/kodak/KodakUS2252681.data.ts) | 57.1% | 57.1% | 4/7 | 4/7 | 3 | abbe: 3 |
| 365 | [LEICA SUMMILUX-M 50mm f/1.4 I](../../src/lens-data/leica/LeicaSummiluxM50mmf14I.data.ts) | 57.1% | 57.1% | 4/7 | 4/7 | 3 | abbe: 3 |
| 366 | [LAOWA 55mm f/2.8 Tilt-Shift 1× Macro](../../src/lens-data/laowa/Laowa55mmf28TiltShift1xMacro.data.ts) | 57.1% | 57.1% | 8/14 | 8/14 | 6 | abbe: 6 |
| 367 | [PANASONIC LUMIX G VARIO 12-32mm f/3.5-5.6 ASPH. MEGA O.I.S.](../../src/lens-data/panasonic/PanasonicLumixGVario1232mmf3556MegaOIS.data.ts) | 55.6% | 55.6% | 5/8 | 5/8 | 4 | abbe: 3, constant: 1 |
| 368 | [PENTAX-02 STANDARD ZOOM 5-15mm f/2.8-4.5](../../src/lens-data/pentax/Pentax02StandardZoom515mmF2845.data.ts) | 55.6% | 55.6% | 5/9 | 5/9 | 4 | abbe: 4 |
| 369 | [ZEISS BATIS 40mm f/2 CF](../../src/lens-data/carl-zeiss-oberkochen/ZeissBatis240CF.data.ts) | 55.6% | 55.6% | 5/9 | 5/9 | 4 | abbe: 4 |
|  | **50-54.9% coverage** |  |  |  |  |  |  |
| 370 | [VOIGTLÄNDER NOKTON 60mm f/0.95](../../src/lens-data/voigtlander/VoigtlanderNokton60mmf95.data.ts) | 54.5% | 54.5% | 6/11 | 6/11 | 5 | abbe: 5 |
| 371 | [SONY FE 400-800mm f/6.3-8 G OSS (Prototype Design)](../../src/lens-data/sony/SonyFE400800mmF638GOSS.data.ts) | 51.9% | 51.9% | 14/27 | 14/27 | 13 | abbe: 13 |
| 372 | [MILES 100mm f/6.3 (US 2,527,370 Design)](../../src/lens-data/unattributed/MilesUS2527370.data.ts) | 50.0% | 50.0% | 1/2 | 1/2 | 1 | abbe: 1 |
| 373 | [CARL ZEISS JENA TOPOGON 66mm f/6.3 (US 2,031,792 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTopogonUS2031792.data.ts) | 50.0% | 50.0% | 2/4 | 2/4 | 2 | abbe: 2 |
| 374 | [COOKE 100mm f/6.3 (US 2,354,503 Design)](../../src/lens-data/cooke/CookeUS2354503.data.ts) | 50.0% | 50.0% | 2/4 | 2/4 | 2 | abbe: 2 |
| 375 | [ENNA MÜNCHEN TELE-SANDMAR 100mm f/4.5](../../src/lens-data/enna-munchen/EnnaMunchenTeleSandmar100mmf45.data.ts) | 50.0% | 50.0% | 2/4 | 2/4 | 2 | abbe: 2 |
| 376 | [KODAK 100mm f/1.9 (US 2,432,387 Design)](../../src/lens-data/kodak/KodakUS2432387.data.ts) | 50.0% | 50.0% | 2/4 | 2/4 | 2 | abbe: 2 |
| 377 | [KODAK 100mm f/2 (US 2,158,179 Design)](../../src/lens-data/kodak/KodakUS2158179.data.ts) | 50.0% | 50.0% | 2/4 | 2/4 | 2 | abbe: 2 |
| 378 | [NIKON SERIES E 135mm f/2.8](../../src/lens-data/nikon/NikonSeriesE135mmf28.data.ts) | 50.0% | 50.0% | 2/4 | 2/4 | 2 | abbe: 2 |
| 379 | [CANON FD 300mm f/5.6 S.C.](../../src/lens-data/canon/CanonFD300mmf56SC.data.ts) | 50.0% | 50.0% | 3/6 | 3/6 | 3 | abbe: 3 |
| 380 | [KIRON 105mm f/2.8 MACRO 1:1](../../src/lens-data/kiron/Kiron105mmf28Macro.data.ts) | 50.0% | 50.0% | 3/6 | 3/6 | 3 | abbe: 3 |
| 381 | [LEICA SUMMICRON-C 40mm f/2](../../src/lens-data/leica/LeicaSummicronC40mmf2.data.ts) | 50.0% | 50.0% | 3/6 | 3/6 | 3 | abbe: 3 |
| 382 | [NIKON NIKKOR 300mm f/4.5 ED](../../src/lens-data/nikon/NikonNikkor300mmf45ED.data.ts) | 50.0% | 50.0% | 3/6 | 3/6 | 3 | abbe: 3 |
| 383 | [NIKON NIKKOR 35mm f/2.8 (Nikon 35Ti)](../../src/lens-data/nikon/Nikon35Ti35mmf28.data.ts) | 50.0% | 50.0% | 3/6 | 3/6 | 3 | abbe: 3 |
| 384 | [MINOLTA AF APO TELE 200mm f/2.8](../../src/lens-data/minolta/MinoltaAF200mmf28.data.ts) | 50.0% | 50.0% | 4/8 | 4/8 | 4 | abbe: 4 |
| 385 | [P. ANGÉNIEUX TYPE M1 25mm f/0.95](../../src/lens-data/angenieux/AngenieuxTypeM125mmf095.data.ts) | 50.0% | 50.0% | 4/8 | 4/8 | 4 | abbe: 4 |
| 386 | [PENTAX DA* 300mm f/4 ED [IF] SDM](../../src/lens-data/pentax/PentaxDAStar300mmF4EDIFSDM.data.ts) | 50.0% | 50.0% | 4/8 | 4/8 | 4 | abbe: 4 |
| 387 | [VILTROX AF 33mm f/1.4 E](../../src/lens-data/viltrox/ViltroxAF33mmf14E.data.ts) | 50.0% | 50.0% | 5/10 | 5/10 | 5 | abbe: 5 |
| 388 | [LAOWA 200mm f/2 AF FF](../../src/lens-data/laowa/Laowa200mmf2AFFF.data.ts) | 50.0% | 50.0% | 6/12 | 6/12 | 6 | abbe: 6 |
| 389 | [PANASONIC LUMIX S 14-28mm f/4-5.6 MACRO](../../src/lens-data/panasonic/PanasonicLumixS1428mmF456.data.ts) | 50.0% | 44.4% | 9/18 | 8/18 | 9 | abbe: 9 |
|  | **45-49.9% coverage** |  |  |  |  |  |  |
| 390 | [LAOWA 10mm f/2.8 Zero-D FF](../../src/lens-data/laowa/Laowa10mmf28ZeroDFF.data.ts) | 46.7% | 46.7% | 7/15 | 7/15 | 8 | abbe: 8 |
| 391 | [PANASONIC LUMIX S PRO 16-35mm f/4](../../src/lens-data/panasonic/PanasonicLumixSPro1635mmf4.data.ts) | 46.2% | 46.2% | 6/13 | 6/13 | 7 | abbe: 7 |
|  | **40-44.9% coverage** |  |  |  |  |  |  |
| 392 | [NIKON ULTRA-MICRO-NIKKOR 29.5mm f/1.2](../../src/lens-data/nikon/NikonUltraMicroNikkor295mmf12.data.ts) | 44.4% | 44.4% | 4/9 | 4/9 | 5 | abbe: 5 |
| 393 | [DALLMEYER SEPTAC 100mm f/1.5 (GB 553,844 Design)](../../src/lens-data/dallmeyer/DallmeyerGB553844.data.ts) | 42.9% | 42.9% | 3/7 | 3/7 | 4 | abbe: 4 |
| 394 | [CARL ZEISS JENA R-BIOTAR 100mm f/0.9 (US 1,967,836 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaRBiotarUS1967836.data.ts) | 40.0% | 40.0% | 2/5 | 2/5 | 3 | abbe: 3 |
| 395 | [HASSELKUS & RICHMOND 195mm f/5.6 (US 2,116,264 Design)](../../src/lens-data/unattributed/HasselkusRichmondUS2116264.data.ts) | 40.0% | 40.0% | 2/5 | 2/5 | 3 | abbe: 3 |
| 396 | [KODAK 100mm f/5.6 (US 2,380,207 Design)](../../src/lens-data/kodak/KodakUS2380207.data.ts) | 40.0% | 40.0% | 2/5 | 2/5 | 3 | abbe: 3 |
| 397 | [KODAK 98mm f/7 (US 1,352,028 Design)](../../src/lens-data/kodak/KodakUS1352028.data.ts) | 40.0% | 40.0% | 2/5 | 2/5 | 3 | abbe: 3 |
| 398 | [KODAK ENLARGING EKTAR 100mm f/4.5](../../src/lens-data/kodak/KodakEnlargingEktar100mmf45.data.ts) | 40.0% | 40.0% | 2/5 | 2/5 | 3 | abbe: 3 |
| 399 | [VOIGTLÄNDER SKOPARON 35mm f/3.5](../../src/lens-data/voigtlander/VoigtlanderSkoparon35mmf35.data.ts) | 40.0% | 40.0% | 2/5 | 2/5 | 3 | abbe: 3 |
| 400 | [VOIGTLÄNDER APO-LANTHAR 50mm f/2 Aspherical](../../src/lens-data/voigtlander/VoigtlanderApoLanthar50f2.data.ts) | 40.0% | 40.0% | 4/10 | 4/10 | 6 | abbe: 6 |
|  | **35-39.9% coverage** |  |  |  |  |  |  |
| 401 | [LAOWA 100mm f/2.8 Tilt-Shift 1× Macro](../../src/lens-data/laowa/Laowa100mmf28TiltShift1xMacro.data.ts) | 38.5% | 38.5% | 5/13 | 5/13 | 8 | abbe: 8 |
| 402 | [CARL ZEISS JENA 100mm f/1.4 (US 2,254,511 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS2254511.data.ts) | 37.5% | 37.5% | 3/8 | 3/8 | 5 | abbe: 5 |
| 403 | [KODAK 100mm f/1.5 (US 2,336,207 Design)](../../src/lens-data/kodak/KodakUS2336207.data.ts) | 37.5% | 37.5% | 3/8 | 3/8 | 5 | abbe: 5 |
| 404 | [RODENSTOCK APO-SIRONAR-W 150mm f/5.6 (archived A1 reconstruction)](../../src/lens-data/rodenstock/RodenstockApoSironarW150mmf56A1Reconstruction.data.ts) *(hidden)* | 37.5% | 37.5% | 3/8 | 3/8 | 5 | abbe: 5 |
| 405 | [MINOLTA AF 17-35mm f/3.5 G](../../src/lens-data/minolta/MinoltaAF1735mmf35G.data.ts) | 37.5% | 37.5% | 6/16 | 6/16 | 10 | abbe: 10 |
|  | **30-34.9% coverage** |  |  |  |  |  |  |
| 406 | [KODAK 100mm f/6.8 (US 1,880,393 Design)](../../src/lens-data/kodak/KodakUS1880393.data.ts) | 33.3% | 33.3% | 1/3 | 1/3 | 2 | abbe: 2 |
| 407 | [LEICA TELYT-S 800mm f/6.3](../../src/lens-data/leica/LeicaTelytS800mmf63.data.ts) | 33.3% | 33.3% | 1/3 | 1/3 | 2 | abbe: 2 |
| 408 | [CARL ZEISS JENA SONNAR 50mm f/2](../../src/lens-data/carl-zeiss-jena/ZeissJenaSonnar50f2.data.ts) | 33.3% | 33.3% | 2/6 | 2/6 | 4 | abbe: 4 |
| 409 | [COOKE 100mm f/2.5 (US 2,366,597 Design)](../../src/lens-data/cooke/CookeUS2366597.data.ts) | 33.3% | 33.3% | 2/6 | 2/6 | 4 | abbe: 4 |
| 410 | [COOKE 27mm f/1.5 (US 1,955,617 Design)](../../src/lens-data/cooke/CookeUS1955617.data.ts) | 33.3% | 33.3% | 2/6 | 2/6 | 4 | abbe: 4 |
| 411 | [COOKE SPEED PANCHRO 1 in f/2 (US 1,955,591 Design)](../../src/lens-data/cooke/CookeSpeedPanchroUS1955591.data.ts) | 33.3% | 33.3% | 2/6 | 2/6 | 4 | abbe: 4 |
| 412 | [HASSELKUS & RICHMOND 100mm f/4 (GB 295,519 Design)](../../src/lens-data/unattributed/HasselkusRichmondGB295519.data.ts) | 33.3% | 33.3% | 2/6 | 2/6 | 4 | constant: 4 |
| 413 | [LEITZ NOCTILUX 50mm f/1.2](../../src/lens-data/leica/LeitzNoctilux50mmf12.data.ts) | 33.3% | 33.3% | 2/6 | 2/6 | 4 | abbe: 4 |
| 414 | [LEITZ SUMMAR 50mm f/2](../../src/lens-data/leica/LeitzSummar50mmf2.data.ts) | 33.3% | 33.3% | 2/6 | 2/6 | 4 | abbe: 4 |
| 415 | [MEYER OPTIK GÖRLITZ DOUBLE-PLASMAT 135mm f/4.5 (patent model)](../../src/lens-data/meyer-optik-goerlitz/MeyerOptikGorlitz135mmf45DoublePlasmat.data.ts) | 33.3% | 33.3% | 2/6 | 2/6 | 4 | abbe: 4 |
| 416 | [PENTAX DA 70mm f/2.4 Limited](../../src/lens-data/pentax/PentaxDA70mmf24Limited.data.ts) | 33.3% | 33.3% | 2/6 | 2/6 | 4 | abbe: 4 |
|  | **25-29.9% coverage** |  |  |  |  |  |  |
| 417 | [CARL ZEISS JENA SONNAR 50mm f/1.5](../../src/lens-data/carl-zeiss-jena/ZeissSonnar50f15.data.ts) | 28.6% | 28.6% | 2/7 | 2/7 | 5 | abbe: 5 |
| 418 | [LEITZ 100mm f/1.3 (US 1,899,934 Figure 2 Design)](../../src/lens-data/leica/LeitzUS1899934Figure2.data.ts) | 28.6% | 28.6% | 2/7 | 2/7 | 5 | abbe: 5 |
| 419 | [RODENSTOCK APO-SIRONAR-W 150mm f/5.6](../../src/lens-data/rodenstock/RodenstockApoSironarW150mmf56.data.ts) | 28.6% | 28.6% | 2/7 | 2/7 | 5 | abbe: 5 |
| 420 | [COOKE 100mm f/2.67 (US 2,502,508 Design)](../../src/lens-data/cooke/CookeUS2502508.data.ts) | 25.0% | 25.0% | 1/4 | 1/4 | 3 | abbe: 3 |
| 421 | [COOKE SERIES VIII TELEPHOTO 12 in f/6 (GB 198,958 Design)](../../src/lens-data/cooke/CookeSeriesVIIITelephotoGB198958.data.ts) | 25.0% | 25.0% | 1/4 | 1/4 | 3 | abbe: 3 |
| 422 | [MINOLTA MC W.ROKKOR-X 35mm f/1.8](../../src/lens-data/minolta/MinoltaMCWRokkorX35mmf18.data.ts) | 25.0% | 25.0% | 2/8 | 2/8 | 6 | abbe: 6 |
|  | **20-24.9% coverage** |  |  |  |  |  |  |
| 423 | [NIKON AF NIKKOR 85mm f/1.4 D IF](../../src/lens-data/nikon/Nikon85f14D.data.ts) | 22.2% | 22.2% | 2/9 | 2/9 | 7 | abbe: 7 |
| 424 | [PANASONIC LEICA DG SUMMILUX 15mm f/1.7 ASPH.](../../src/lens-data/panasonic/PanasonicLeicaDG15mmf17.data.ts) | 22.2% | 22.2% | 2/9 | 2/9 | 7 | abbe: 7 |
| 425 | [COOKE 100mm f/2.8 (US 2,433,438 Design)](../../src/lens-data/cooke/CookeUS2433438.data.ts) | 20.0% | 20.0% | 1/5 | 1/5 | 4 | abbe: 4 |
| 426 | [KODAK 100mm f/6 (US 1,880,394 Design)](../../src/lens-data/kodak/KodakUS1880394.data.ts) | 20.0% | 20.0% | 1/5 | 1/5 | 4 | abbe: 4 |
| 427 | [NIKON NIKKOR 800mm f/8 ED](../../src/lens-data/nikon/NikonNikkor800mmf8ED.data.ts) | 20.0% | 20.0% | 1/5 | 1/5 | 4 | abbe: 4 |
| 428 | [LEICA SUMMICRON-SL 50mm f/2 ASPH.](../../src/lens-data/leica/LeicaSummicronSl50mmF2Asph.data.ts) | 20.0% | 20.0% | 2/10 | 2/10 | 8 | abbe: 8 |
|  | **15-19.9% coverage** |  |  |  |  |  |  |
| 429 | [CARL ZEISS JENA FLEKTOGON 35mm f/2.8](../../src/lens-data/carl-zeiss-jena/ZeissFlektogon35mmf28.data.ts) | 16.7% | 16.7% | 1/6 | 1/6 | 5 | abbe: 5 |
| 430 | [KODAK AERO EKTAR 6 in f/3.5](../../src/lens-data/kodak/KodakAeroEktar6inf35.data.ts) | 16.7% | 16.7% | 1/6 | 1/6 | 5 | abbe: 5 |
| 431 | [LEITZ 100mm f/2 (US 1,899,934 Figure 1 Design)](../../src/lens-data/leica/LeitzUS1899934Figure1.data.ts) | 16.7% | 16.7% | 1/6 | 1/6 | 5 | abbe: 5 |
| 432 | [MINOLTA MD ROKKOR 45mm f/2](../../src/lens-data/minolta/MinoltaRokkor45mmf2MD.data.ts) | 16.7% | 16.7% | 1/6 | 1/6 | 5 | abbe: 5 |
|  | **10-14.9% coverage** |  |  |  |  |  |  |
| 433 | [APPLE WIDE 4.36mm f/1.6 (Apple iPhone 12)](../../src/lens-data/apple/AppleiPhone12MainWideCameraLens.data.ts) | 14.3% | 14.3% | 1/7 | 1/7 | 6 | abbe: 6 |
| 434 | [BAUSCH & LOMB 100mm f/1.5 (US 2,124,356 Design)](../../src/lens-data/bausch-lomb/BauschLombUS2124356.data.ts) | 14.3% | 14.3% | 1/7 | 1/7 | 6 | abbe: 6 |
| 435 | [COOKE 100mm f/1.5 (US 2,398,680 Design)](../../src/lens-data/cooke/CookeUS2398680.data.ts) | 14.3% | 14.3% | 1/7 | 1/7 | 6 | abbe: 6 |
| 436 | [NIKON AF ZOOM-MICRO NIKKOR 70-180mm f/4.5-5.6 D ED](../../src/lens-data/nikon/NikonAFZoomMicro70180mmf4556D.data.ts) | 11.1% | 11.1% | 2/18 | 2/18 | 16 | abbe: 16 |
|  | **0-4.9% coverage** |  |  |  |  |  |  |
| 437 | [REFERENCE Mangin Second-Surface Mirror](../../src/lens-data/reference/ReferenceManginSecondSurfaceMirror.data.ts) *(hidden)* | 0.0% | 0.0% | 0/1 | 0/1 | 1 | abbe: 1 |
| 438 | [EMIL BUSCH 210mm f/11 (US 759,537 Design)](../../src/lens-data/busch/EmilBuschUS759537.data.ts) | 0.0% | 0.0% | 0/2 | 0/2 | 2 | constant: 2 |
| 439 | [FRENCH LANDSCAPE f/12.1 (von Rohr 1899, Fig. 54)](../../src/lens-data/literature/FrenchLandscapeVonRohr1899.data.ts) | 0.0% | 0.0% | 0/2 | 0/2 | 2 | constant: 2 |
| 440 | [GOERZ 100mm f/9 (US 1,643,865 Design)](../../src/lens-data/goerz/GoerzUS1643865.data.ts) | 0.0% | 0.0% | 0/2 | 0/2 | 2 | abbe: 2 |
| 441 | [STEINHEIL PERISKOP f/40 (von Rohr 1899, Fig. 109)](../../src/lens-data/literature/SteinheilPeriskop1865VonRohr1899.data.ts) | 0.0% | 0.0% | 0/2 | 0/2 | 2 | constant: 2 |
| 442 | [CARL ZEISS JENA ANASTIGMAT-SATZLINSE 500mm f/13 (CH 6329 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaAnastigmatSatzlinse500mmf13CH6329.data.ts) | 0.0% | 0.0% | 0/3 | 0/3 | 3 | constant: 3 |
| 443 | [DALLMEYER RAPID LANDSCAPE f/11 (von Rohr 1899, Fig. 77)](../../src/lens-data/literature/DallmeyerRapidLandscape1865VonRohr1899.data.ts) | 0.0% | 0.0% | 0/3 | 0/3 | 3 | constant: 3 |
| 444 | [KODAK 100mm f/2.5 (US 1,620,339 Design)](../../src/lens-data/kodak/KodakUS1620339.data.ts) | 0.0% | 0.0% | 0/3 | 0/3 | 3 | abbe: 3 |
| 445 | [KODAK 100mm f/8 (US 1,658,365 Design)](../../src/lens-data/kodak/KodakUS1658365.data.ts) | 0.0% | 0.0% | 0/3 | 0/3 | 3 | abbe: 3 |
| 446 | [NIKON UV-NIKKOR AUTO 55mm f/4](../../src/lens-data/nikon/NikonUvNikkor55mmf4.data.ts) | 0.0% | 0.0% | 0/3 | 0/3 | 3 | abbe: 3 |
| 447 | [BIELICKE 100mm f/2 (US 1,540,752 Design)](../../src/lens-data/unattributed/BielickeUS1540752.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 448 | [BUSCH PANTOSKOP f/30.4 (von Rohr 1899, Fig. 108)](../../src/lens-data/literature/BuschPantoskop1865VonRohr1899.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 449 | [C. P. GOERZ 100mm f/3.5 (US 912,352 Design)](../../src/lens-data/goerz/CPGoerzUS912352.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 450 | [CARL ZEISS JENA 100mm f/12.5 (US 895,045 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS895045.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 451 | [CARL ZEISS JENA ANASTIGMATLINSE f/12.5 (von Rohr 1899, Fig. 140)](../../src/lens-data/literature/CarlZeissJenaAnastigmatlinseVonRohr1899.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 452 | [CARL ZEISS JENA PROTARLINSE 100mm f/12.5 (US 1,021,337 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaProtarlinseUS1021337.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 453 | [CARL ZEISS JENA SPHAEROGON 100mm f/8 (US 2,126,126 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaSphaerogonUS2126126.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 454 | [CARL ZEISS JENA TELEPHOTO 100mm f/6.3 (US 1,485,515 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTelephotoUS1485515.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 455 | [CARL ZEISS JENA TESSAR 144mm f/5.5](../../src/lens-data/carl-zeiss-jena/ZeissTessar144f55.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 456 | [COOKE 10 in f/3.1 (US 1,484,853 Design)](../../src/lens-data/cooke/CookeUS1484853.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 457 | [COOKE 100mm f/4.5 (US 1,361,207 Example II Design)](../../src/lens-data/cooke/CookeUS1361207ExampleII.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 458 | [FUJIFILM FUJINAR 210mm f/4.5](../../src/lens-data/fujifilm/FujifilmFujinar210mmf45.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 459 | [GOERZ 100mm f/6 (US 2,383,115 Design)](../../src/lens-data/goerz/GoerzUS2383115.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 460 | [GOERZ DOUBLE OBJECTIVE 240mm f/7.6 (GB 1898/12,859 Design)](../../src/lens-data/goerz/GoerzDoubleObjective240mmf76GB189812859.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 461 | [KODAK ANASTIGMAT 100mm f/2 (US 1,620,337 Design)](../../src/lens-data/kodak/KodakAnastigmatUS1620337.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 462 | [MINOR PHOTOGRAPHIC OBJECTIVE (Figure 2 patent reconstruction)](../../src/lens-data/unattributed/MinorUS1360667Figure2.data.ts) *(hidden)* | 0.0% | 0.0% | 0/4 | 0/4 | 4 | lineIndices: 4 |
| 463 | [PETZVAL LANDSCAPE SECOND FORM f/8.1 (von Rohr 1899, Fig. 103)](../../src/lens-data/literature/PetzvalLandscape1856VonRohr1899.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 464 | [PROJECTION OPTICS 100mm f/2.2 (US 1,415,002 Design)](../../src/lens-data/projection-optics/ProjectionOpticsUS1415002.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 465 | [PROJECTION OPTICS SUPER-LITE 100mm f/2.2 (US 1,479,251 Design)](../../src/lens-data/projection-optics/ProjectionOpticsSuperLiteUS1479251.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 466 | [ROSS DOUBLET f/19.4 (von Rohr 1899, Fig. 76)](../../src/lens-data/literature/RossDoublet1864VonRohr1899.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 467 | [SCHNEIDER-KREUZNACH XENAR 200mm f/3.5 (US 2,084,714 Design)](../../src/lens-data/schneider-kreuznach/SchneiderXenarUS2084714.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 468 | [STEINHEIL APLANAT SECOND FORM f/7.7 (von Rohr 1899, Fig. 111)](../../src/lens-data/literature/SteinheilAplanatSecondFormVonRohr1899.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 469 | [VOIGTLÄNDER CEMENTED-REAR PETZVAL PORTRAIT f/3.5 (von Rohr 1899, Fig. 107)](../../src/lens-data/literature/VoigtlanderPortrait1878VonRohr1899.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 470 | [VOIGTLÄNDER CINE-TELE-ANASTIGMAT 100mm f/4.5 (patent model)](../../src/lens-data/voigtlander/VoigtlanderCineTeleAnastigmat100mmf45.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | abbe: 4 |
| 471 | [VOIGTLÄNDER PETZVAL LANDSCAPE FIRST FORM f/8.1 (von Rohr 1899, Fig. 101)](../../src/lens-data/literature/PetzvalLandscape1840VonRohr1899.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 472 | [VOIGTLÄNDER PETZVAL PORTRAIT f/3.4 (von Rohr 1899, Fig. 100)](../../src/lens-data/literature/VoigtlanderPetzvalPortrait1840VonRohr1899.data.ts) | 0.0% | 0.0% | 0/4 | 0/4 | 4 | constant: 4 |
| 473 | [BOOTH 100mm f/3 (US 1,421,156 Design)](../../src/lens-data/unattributed/BoothUS1421156.data.ts) | 0.0% | 0.0% | 0/5 | 0/5 | 5 | constant: 5 |
| 474 | [CARL ZEISS JENA ABBE–RUDOLPH TRIPLET f/7.2 (von Rohr 1899, Fig. 125)](../../src/lens-data/literature/CarlZeissJenaAbbeRudolphTripletVonRohr1899.data.ts) | 0.0% | 0.0% | 0/5 | 0/5 | 5 | constant: 5 |
| 475 | [COOKE 100mm f/1 (US 2,012,822 Design)](../../src/lens-data/cooke/CookeUS2012822.data.ts) *(hidden)* | 0.0% | 0.0% | 0/5 | 0/5 | 5 | abbe: 5 |
| 476 | [COOKE 100mm f/2.5 (US 2,298,993 Design)](../../src/lens-data/cooke/CookeUS2298993.data.ts) | 0.0% | 0.0% | 0/5 | 0/5 | 5 | abbe: 5 |
| 477 | [SCHNEIDER-KREUZNACH TELE-XENAR 180mm f/4.5](../../src/lens-data/schneider-kreuznach/SchneiderTeleXenar180mmf45.data.ts) | 0.0% | 0.0% | 0/5 | 0/5 | 5 | abbe: 5 |
| 478 | [VOIGTLÄNDER DYNAR 100mm f/6](../../src/lens-data/voigtlander/VoigtlanderDynarF6.data.ts) | 0.0% | 0.0% | 0/5 | 0/5 | 5 | constant: 5 |
| 479 | [VOIGTLÄNDER HELIAR (Symmetric) f/4](../../src/lens-data/voigtlander/VoigtlanderHeliar.data.ts) | 0.0% | 0.0% | 0/5 | 0/5 | 5 | abbe: 5 |
| 480 | [VOIGTLÄNDER HELIAR 100mm f/4.5 (Second Asymmetric Form)](../../src/lens-data/voigtlander/VoigtlanderHeliarF45SecondAsymmetric.data.ts) | 0.0% | 0.0% | 0/5 | 0/5 | 5 | constant: 5 |
| 481 | [VOIGTLÄNDER TELE-DYNAR 100mm f/6.3 (patent-normalized)](../../src/lens-data/voigtlander/VoigtlanderTeleDynar100mmf63.data.ts) | 0.0% | 0.0% | 0/5 | 0/5 | 5 | abbe: 5 |
| 482 | [APPLE WIDE 4.10mm f/1.8 (Apple iPhone 7)](../../src/lens-data/apple/AppleiPhone7WideCameraLens.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | abbe: 6 |
| 483 | [CARL ZEISS JENA 100mm f/6.3 (US 886,416 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS886416.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | constant: 6 |
| 484 | [CARL ZEISS JENA ORTHOMETAR 100mm f/4.5 (US 1,792,917 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaOrthometarUS1792917.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | abbe: 6 |
| 485 | [CARL ZEISS JENA PANCOLAR 50mm f/2](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaPancolar50mmf2.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | abbe: 6 |
| 486 | [CARL ZEISS JENA PLANAR f/3.3 (von Rohr 1899, Fig. 146)](../../src/lens-data/literature/CarlZeissJenaPlanarVonRohr1899.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | constant: 6 |
| 487 | [COOKE 100mm f/2 (US 2,117,252 Design)](../../src/lens-data/cooke/CookeUS2117252.data.ts) *(hidden)* | 0.0% | 0.0% | 0/6 | 0/6 | 6 | abbe: 6 |
| 488 | [COOKE 100mm f/2 (US 2,194,413 Design)](../../src/lens-data/cooke/CookeUS2194413.data.ts) *(hidden)* | 0.0% | 0.0% | 0/6 | 0/6 | 6 | abbe: 6 |
| 489 | [COOKE 100mm f/2 (US 2,319,171 Design)](../../src/lens-data/cooke/CookeUS2319171.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | abbe: 6 |
| 490 | [COOKE 108mm f/1.5 (US 1,797,202 Design)](../../src/lens-data/cooke/CookeUS1797202.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | abbe: 6 |
| 491 | [GOERZ DOPPEL-ANASTIGMAT SERIES III 240mm f/7.7](../../src/lens-data/goerz/GoerzDoppelAnastigmatSeriesIII240mmf77.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | constant: 6 |
| 492 | [MEYER OPTIK GÖRLITZ KINO-PLASMAT 100mm f/2](../../src/lens-data/meyer-optik-goerlitz/MeyerOptikGorlitz100mmf2KinoPlasmat.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | constant: 6 |
| 493 | [MINOLTA AUTO TELE ROKKOR-PF 100mm f/2](../../src/lens-data/minolta/Minolta100mmf2AutoTeleRokkor.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | abbe: 6 |
| 494 | [STEINHEIL ORTHOSTIGMAT TYPE II 476mm f/4 (DE 88505 Design)](../../src/lens-data/steinheil/SteinheilOrthostigmatII476mmf4DE88505.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | constant: 6 |
| 495 | [STEINHEIL ORTHOSTIGMAT TYPE II 493mm f/6.2 (DE 88505 Design)](../../src/lens-data/steinheil/SteinheilOrthostigmatII493mmf62DE88505.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | constant: 6 |
| 496 | [VOIGTLÄNDER COLLINEAR TYPE II 150mm f/6.9 (DE 90482 Design)](../../src/lens-data/voigtlander/VoigtlanderCollinearTypeII150mmf69DE90482.data.ts) | 0.0% | 0.0% | 0/6 | 0/6 | 6 | constant: 6 |
| 497 | [CARL ZEISS JENA PI-FLEKTOGON 30mm f/2.8 (Prototype Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaPIFlektogon30mmf28Printed1975ELine.data.ts) | 0.0% | 0.0% | 0/7 | 0/7 | 7 | constant: 7 |
| 498 | [CARL ZEISS JENA SONNAR 50mm f/1.5 (US 2,186,621 Design)](../../src/lens-data/carl-zeiss-jena/ZeissJenaSonnar50mmf15US2186621.data.ts) | 0.0% | 0.0% | 0/7 | 0/7 | 7 | abbe: 7 |
| 499 | [COOKE 1 in f/1.4 (US 2,019,985 Design)](../../src/lens-data/cooke/CookeUS2019985.data.ts) | 0.0% | 0.0% | 0/7 | 0/7 | 7 | abbe: 7 |
| 500 | [COOKE 97mm f/1 (US 1,926,569 Design)](../../src/lens-data/cooke/CookeUS1926569.data.ts) *(hidden)* | 0.0% | 0.0% | 0/7 | 0/7 | 7 | abbe: 7 |
| 501 | [LEITZ SUMMAREX 85mm f/1.5](../../src/lens-data/leica/LeicaSummarex85mmf15.data.ts) | 0.0% | 0.0% | 0/7 | 0/7 | 7 | abbe: 7 |
| 502 | [SAMSUNG 4.3mm f/1.5 (Samsung Galaxy S9)](../../src/lens-data/samsung/SamsungGalaxyS9MainWideCameraLens.data.ts) | 0.0% | 0.0% | 0/7 | 0/7 | 7 | abbe: 7 |
| 503 | [SONY SONNAR T* FE 35mm f/2.8 ZA](../../src/lens-data/sony/SonyFE35mmf28ZA.data.ts) | 0.0% | 0.0% | 0/7 | 0/7 | 7 | abbe: 7 |
| 504 | [COOKE 100mm f/2 (US 2,130,760 Design)](../../src/lens-data/cooke/CookeUS2130760.data.ts) | 0.0% | 0.0% | 0/8 | 0/8 | 8 | abbe: 8 |
| 505 | [THYPOCH KSANA 21mm f/3.5 ASPH.](../../src/lens-data/thypoch/ThypochKsana21mmf35.data.ts) | 0.0% | 0.0% | 0/8 | 0/8 | 8 | abbe: 8 |
| 506 | [THYPOCH SIMERA 50mm f/1.4 ASPH.](../../src/lens-data/thypoch/ThypochSimera50mmf14.data.ts) | 0.0% | 0.0% | 0/8 | 0/8 | 8 | abbe: 8 |
| 507 | [LEICA NOCTILUX-M 35mm f/1.2 ASPH.](../../src/lens-data/leica/LeicaNoctiluxM35mmf12ASPH.data.ts) | 0.0% | 0.0% | 0/10 | 0/10 | 10 | abbe: 10 |
| 508 | [VILTROX AF 23mm f/1.4](../../src/lens-data/viltrox/ViltroxAF23mmf14E.data.ts) | 0.0% | 0.0% | 0/11 | 0/11 | 11 | abbe: 11 |
| 509 | [VILTROX MF 20mm f/1.8](../../src/lens-data/viltrox/ViltroxMF20mmf18FE.data.ts) | 0.0% | 0.0% | 0/12 | 0/12 | 12 | abbe: 12 |
| 510 | [NIKON AF ZOOM-NIKKOR 35-105mm f/3.5-4.5 D IF](../../src/lens-data/nikon/NikonAFZoomNikkor35105mmf3545DIF.data.ts) | 0.0% | 0.0% | 0/13 | 0/13 | 13 | abbe: 13 |

## Missing Surface Details

Incomplete visible lenses, still ordered by descending trusted chromatic completeness.

### [NIKON NIKKOR Z 180-600mm f/5.6-6.3 VR](../../src/lens-data/nikon/NikonNikkorZ180600mmf5663VR.data.ts) - 96.2% trusted (25/26); 96.2% Sellmeier (25/26) - WO 2024/062958 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 42A | Element L25r | abbe | `Unmatched (optical resin layer)` | Explicit unmatched/proprietary annotation |

### [CANON RF 24-105mm f/2.8 L IS USM Z](../../src/lens-data/canon/CanonRF24105mmf28Z.data.ts) - 95.8% trusted (23/24); 95.8% Sellmeier (23/24) - US 2024/0192474 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 22A | Element 12 (bonded layer) | abbe | `Unmatched (source bonded medium 1.59022/30.1; chemistry and process unidentified)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 24-70mm f/2.8 E ED VR](../../src/lens-data/nikon/NikonNikkorAFS2470mmf28E.data.ts) - 95.2% trusted (20/21); 95.2% Sellmeier (20/21) - US 2020/0142168 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2r | abbe | `Resin layer; chemistry and supplier unspecified` | No catalog match |

### [TAMRON 70-180mm f/2.8 Di III VC VXD G2](../../src/lens-data/tamron/TamronA06570180mmf28DiIIIVCVXDG2.data.ts) - 95.2% trusted (20/21); 95.2% Sellmeier (20/21) - JP 2025-033505 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 35A | L20 resin | abbe | `Unmatched (hybrid resin; no compatible HOYA coordinate)` | Explicit unmatched/proprietary annotation |

### [NIKON 1 NIKKOR VR 10-100mm f/4-5.6](../../src/lens-data/nikon/Nikon1Nikkor10100mmf4VR.data.ts) - 95.0% trusted (19/20); 95.0% Sellmeier (19/20) - US 2020/0348497 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L21 resin | abbe | `Patent-listed compound asphere resin` | No catalog match |

### [NIKON AF-S NIKKOR 28-300mm f/3.5-5.6 G ED VR](../../src/lens-data/nikon/NikonNikkorAFS28300mmf3556G.data.ts) - 95.0% trusted (19/20); 95.0% Sellmeier (19/20) - US 2010/0220400 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 26 | G4 inferred hybrid layer | abbe | `Hybrid-layer medium (resin interpretation; chemistry and cure unspecified)` | No catalog match |

### [TAMRON 28-300mm f/3.5-6.3 Di VC PZD](../../src/lens-data/tamron/TamronA01028300mmf3563.data.ts) - 95.0% trusted (19/20); 95.0% Sellmeier (19/20) - JP 2013-254160 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 33A | Hybrid resin layer | abbe | `Unmatched (hybrid asphere resin layer, nd=1.51460, νd=49.96)` | Explicit unmatched/proprietary annotation |

### [CANON NEW FD 150-600mm f/5.6 L](../../src/lens-data/canon/CanonFD150600mmf56L.data.ts) - 94.7% trusted (18/19); 94.7% Sellmeier (18/19) - US 4,110,006

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 30 | Element 17 | abbe | `Unmatched (534555 vintage crown; no first-party coefficient row found)` | Explicit unmatched/proprietary annotation |

### [CANON RF 70-200mm f/2.8 L IS USM Z](../../src/lens-data/canon/CanonRF70200mmf28LISUSMZ.data.ts) - 94.7% trusted (18/19); 94.7% Sellmeier (18/19) - US 2025/0155694 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 23 | L13r resin replica layer | abbe | `Unmatched (nd 1.58946 / νd 30.6)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 16-35mm f/4 G ED VR](../../src/lens-data/nikon/NikonNikkorAFS1635mmf4.data.ts) - 94.4% trusted (17/18); 94.4% Sellmeier (17/18) - US 2010/0238560 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element 3r | abbe | `UV-cure resin layer (inferred; patent nd=1.55389, vd=38.09; material identity unspecified)` | No catalog match |

### [NIKON PC NIKKOR 19mm f/4 E ED](../../src/lens-data/nikon/NikonNikkorPCE19mmf4E.data.ts) - 94.4% trusted (17/18); 94.4% Sellmeier (17/18) - JP 2017-161685 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 30A | Element 17 (coating) | abbe | `Unidentified coating medium; resin interpretation; chemistry and supplier unspecified` | Explicit unmatched/proprietary annotation |

### [OLYMPUS ZUIKO DIGITAL ED 14-35mm f/2.0 SWD](../../src/lens-data/olympus/OlympusMZuiko1435mmf2ED.data.ts) - 94.4% trusted (17/18); 94.4% Sellmeier (17/18) - US 8,081,392 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 35 | Element 18 | abbe | `Unmatched proprietary short flint (635/232, condition-b APD glass)` | Explicit unmatched/proprietary annotation |

### [TAMRON 18-200mm f/3.5-6.3 Di III VC (B011)](../../src/lens-data/tamron/TamronB01118200mmf3563VC.data.ts) - 94.4% trusted (17/18); 94.4% Sellmeier (17/18) - JP 2012-181525 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7A | G2 hybrid asphere resin layer | abbe | `Unmatched (hybrid asphere resin/polymer, nd=1.51460, vd=50.0)` | Explicit unmatched/proprietary annotation |

### [TAMRON SP 24-70mm f/2.8 Di VC USD](../../src/lens-data/tamron/TamronSPA0072470mmf28VC.data.ts) - 94.4% trusted (17/18); 94.4% Sellmeier (17/18) - US 8,810,918 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 bonded aspheric layer | abbe | `Unmatched (hybrid-asphere resin layer; nd=1.51460, vd=49.96)` | Explicit unmatched/proprietary annotation |

### [CANON EF 100-400mm f/4.5-5.6 L IS USM](../../src/lens-data/canon/CanonEF100400mmf4556LISUSM.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - JP 2000-47107 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 17 | Element 9 | abbe | `Unmatched (1.62012/49.5 outside the exact d-line window; K-SSK9 is a near candidate)` | Explicit unmatched/proprietary annotation |

### [CANON EF 28-200mm f/3.5-5.6 USM](../../src/lens-data/canon/CanonEF28200mmf3556USM.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - JP 2001-350095 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Hybrid replica layer | abbe | `Unmatched (bonded thin layer; source n=1.51421, ν=51.4; no catalog row within tolerance)` | Explicit unmatched/proprietary annotation |

### [CANON EF 600mm f/4 L IS USM](../../src/lens-data/canon/CanonEF600mmf4LISUSM.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - US 6,115,188 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 30 | Drop-in filter FL | abbe | `Unmatched (1.51633/64.4 outside the exact d-line window; S-BSL7 is a near candidate)` | Explicit unmatched/proprietary annotation |

### [CANON EF-M 18-150mm f/3.5-6.3 IS STM](../../src/lens-data/canon/CanonEFM18150mmf3563ISSTM.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - US 2018/0074300 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 28A | Element 16 | abbe | `Unmatched (nd = 1.53160, νd = 55.8; material not identified)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON GF 45-100mm f/4 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmGF45100mmf4.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - US 2020/0379223 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 19A | L34 - resin OIS positive asphere | abbe | `Unmatched optical resin (W3bp = 1.228; OKP-class high-dispersion polymer)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON XF 16-55mm f/2.8 R LM WR](../../src/lens-data/fujifilm/FujifilmXF1655mmf28R.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - US 2016/0154221 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13A | Element 8 (L31) | abbe | `Unmatched (685309 dense flint; nearest public catalog row exceeds d-line tolerance)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR Z 24-70mm f/2.8 S](../../src/lens-data/nikon/NikonZ2470f28.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - WO 2020/136749 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 26 | Element 14 | abbe | `792450 — dense lanthanum crown (patent nd=1.79189, νd=45.04; no exact public catalog match)` | No catalog match |

### [NIKON NIKKOR Z 35mm f/1.2 S](../../src/lens-data/nikon/NikonNikkorZ35mmf12S.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - JP 2025-052870 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 32A | Element 17 | abbe | `624584 crown-class glass (no unique catalog match; patent 1.62372 / 58.4)` | No catalog match |

### [PENTAX HD DA 16-85mm f/3.5-5.6 ED DC WR](../../src/lens-data/pentax/HDPentaxDA1685mmF3556EDDCWR.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - JP 2016-114800 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L21 synthetic-resin aspheric layer | abbe | `Unmatched (synthetic resin; patent nd=1.52972, vd=42.7)` | Explicit unmatched/proprietary annotation |

### [TAMRON 18-270mm f/3.5-6.3 Di II VC PZD (B008)](../../src/lens-data/tamron/TamronB00818270mmf3563DiIIVCPZD.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - JP 2011-248219 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 hybrid layer | abbe | `Unmatched (hybrid asphere layer; chemistry unestablished, nd=1.51460, vd=49.96)` | Explicit unmatched/proprietary annotation |

### [TAMRON 18-400mm f/3.5-6.3 Di II VC HLD](../../src/lens-data/tamron/TamronB02818400mmf3563.data.ts) - 94.1% trusted (16/17); 94.1% Sellmeier (16/17) - JP 2017-116646 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 thin layer | abbe | `Unmatched (thin aspheric layer; patent nd=1.51460, vd=49.96)` | Explicit unmatched/proprietary annotation |

### [CANON EF 24-85mm f/3.5-4.5 USM](../../src/lens-data/canon/CanonEF2485mmf3545USM.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - JP H09-304697 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 resin layer | abbe | `Unmatched (nd 1.51640 / νd 52.2)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 28-135mm f/4-4.5](../../src/lens-data/minolta/MinoltaAF28135mmf445.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - US 4,844,600 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `Unmatched (patent nd 1.67000, νd 57.07)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 80-200mm f/2.8 APO](../../src/lens-data/minolta/MinoltaAF80200mmf28APO.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - JP 1989-039542 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 20 | Element 12 | abbe | `Unmatched (493836 Minolta AD/ED fluorophosphate; no compatible public coefficient row)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S DX NIKKOR 18-105mm f/3.5-5.6 G ED VR](../../src/lens-data/nikon/NikonAFSDX18105f3556GEDVR.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - US 7,839,577 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 resin layer | abbe | `Unmatched bonded aspheric resin (chemistry and cure unspecified)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S DX ZOOM-NIKKOR 18-70mm f/3.5-4.5 G IF-ED](../../src/lens-data/nikon/NikonAFSDXZoomNikkor1870mmf3545GIFED.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - US 2005/0068636 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L21 Hybrid Resin Layer | abbe | `Unmatched (hybrid aspheric resin; patent nd=1.55389, vd=38.1)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 24-70mm f/2.8 G ED](../../src/lens-data/nikon/NikonAFS2470mmf28G.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - US 7,508,592 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7A | Element 4 resin layer | abbe | `Unmatched (replicated resin-layer model; source nd=1.55389, νd=38.09; formulation and curing unspecified)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S VR ZOOM-NIKKOR 24-120mm f/3.5-5.6 G IF-ED](../../src/lens-data/nikon/NikonAFSVRZoomNikkor24120mmf3556GIFED.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - US 2004/0218274 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L21 bonded aspheric layer | abbe | `Unmatched (thin bonded aspheric resin/composite layer; nd=1.553890, vd=38.09)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S ZOOM-NIKKOR 24-85mm f/3.5-4.5 G IF-ED](../../src/lens-data/nikon/NikonAFSZoomNikkor2485mmf3545GIFED.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - JP 2003-241093 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 hybrid layer | abbe | `Unmatched (thin hybrid-asphere layer, n_d=1.55389, v_d=38.1)` | Explicit unmatched/proprietary annotation |

### [NIKON AI AF ZOOM-NIKKOR 24-85mm f/2.8-4 D IF](../../src/lens-data/nikon/NikonAIAFZoomNikkor2485mmf284DIF.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - JP 2000-321497 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 — L21 aspherical resin layer | abbe | `Unmatched (source nd=1.495210, νd=56.34; commercial identity unverified)` | Explicit unmatched/proprietary annotation |

### [PANASONIC LUMIX G VARIO 7-14mm f/4 ASPH.](../../src/lens-data/panasonic/PanasonicLumixGVario714mmf4.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - US 2010/0194930 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 28 | Element 16 | abbe | `Unmatched crown class (523/701, likely phosphate/fluorophosphate)` | Explicit unmatched/proprietary annotation |

### [PANASONIC LUMIX S 24-105mm f/4 MACRO O.I.S.](../../src/lens-data/panasonic/PanasonicLumixS24105mmf4MacroOIS.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - JP 2020-118738 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 16A | Element 8 | abbe | `Unmatched (688311; M-FD80 / S-TIM28 / J-SF8 class)` | Explicit unmatched/proprietary annotation |

### [PENTAX DA* 16-50mm f/2.8 ED AL [IF] SDM](../../src/lens-data/pentax/PentaxDA1650mmf28.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - US 7,301,711 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 (resin) | abbe | `UV-cure aspherical resin (not catalog glass)` | No catalog match |

### [PENTAX HD D FA 28-105mm f/3.5-5.6 ED DC WR](../../src/lens-data/pentax/PentaxDFA28105mmF3556EDDCWR.data.ts) - 93.8% trusted (15/16); 93.8% Sellmeier (15/16) - US 2017/0068075 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L21 synthetic-resin aspherical layer | abbe | `Unmatched (synthetic resin aspherical layer; nd=1.52972, νd=42.7)` | Explicit unmatched/proprietary annotation |

### [CANON RF 50mm f/1.4 L VCM](../../src/lens-data/canon/CanonRF50mmf14LVCM.data.ts) - 93.3% trusted (14/15); 93.3% Sellmeier (14/15) - US 2025/0251576 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 resin cap | abbe | `Optical resin (source-listed nd/vd; chemistry and curing process unspecified)` | No catalog match |

### [FUJIFILM FUJINON GF 32-64mm f/4 R LM WR](../../src/lens-data/fujifilm/FujifilmGF3264mmf4.data.ts) - 93.3% trusted (14/15); 93.3% Sellmeier (14/15) - US 10,191,246 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | L21 aspherical resin layer | abbe | `UV-curing aspherical resin (patent-listed)` | No catalog match |

### [NIKON AF-S NIKKOR 28mm f/1.4 E ED](../../src/lens-data/nikon/NikonAFS28f14E.data.ts) - 93.3% trusted (14/15); 93.3% Sellmeier (14/15) - JP 2017-227799 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 2 (resin) | abbe | `Resin layer (compound asphere; formulation and curing unspecified)` | No catalog match |

### [NIKON AF-S ZOOM-NIKKOR 28-70mm f/2.8 D IF-ED](../../src/lens-data/nikon/NikonAFSZoomNikkor2870mmf28DIFED.data.ts) - 93.3% trusted (14/15); 93.3% Sellmeier (14/15) - JP 2000-221399 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 14 | Element 8 | abbe | `Unmatched (nd 1.796310 / νd 40.90)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR Z 20mm f/1.8 S](../../src/lens-data/nikon/NikonNikkorZ20mmf18S.data.ts) - 93.3% trusted (14/15); 93.3% Sellmeier (14/15) - WO 2021/117429 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | L12 resin layer | abbe | `Unmatched (hybrid resin layer; patent nd=1.51380, νd=52.97)` | Explicit unmatched/proprietary annotation |

### [NIKON TC-E3ED 72mm f/4.9 (Nikon COOLPIX 4300)](../../src/lens-data/nikon/NikonTCE3EDCoolpix4300.data.ts) - 93.3% trusted (14/15); 93.3% Sellmeier (14/15) - US 6,563,644 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| H10A | Camera L5 | abbe | `Unmatched (nd 1.60602 / νd 57.44)` | Explicit unmatched/proprietary annotation |

### [NIKON TV-NIKKOR 11.5-69mm f/1.2 (Nikon S-100)](../../src/lens-data/nikon/NikonTVNikkor11569mmf12NikonS100.data.ts) - 93.3% trusted (14/15); 93.3% Sellmeier (14/15) - US 4,437,733

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 18 | L8 | abbe | `Unmatched (740449; current authoritative catalogs)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS ZUIKO DIGITAL ED 12-60mm f/2.8-4.0 SWD](../../src/lens-data/olympus/OlympusMZuiko1260mmf284ED.data.ts) - 93.3% trusted (14/15); 93.3% Sellmeier (14/15) - US 7,583,450 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 resin layer | abbe | `Unmatched (UV-cured hybrid asphere resin; patent nd=1.51940)` | Explicit unmatched/proprietary annotation |

### [PENTAX SMC FA* 28-70mm f/2.8 AL](../../src/lens-data/pentax/PentaxFAStar2870mmf28AL.data.ts) - 93.3% trusted (14/15); 93.3% Sellmeier (14/15) - US 5,568,323 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 1 resin layer | abbe | `Unmatched (aspheric resin layer; nd 1.5201, νd 50.8)` | Explicit unmatched/proprietary annotation |

### [SONGRAW AF 50mm f/1.2 MOONLIT](../../src/lens-data/songraw/SongRawAF50mmf12Moonlit.data.ts) - 93.3% trusted (14/15); 93.3% Sellmeier (14/15) - CN 224176794 U

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 23 | Element 14 | abbe | `Unmatched (nd 1.85 / νd 23.8)` | Explicit unmatched/proprietary annotation |

### [CANON EF 100-300mm f/4.5-5.6 USM](../../src/lens-data/canon/CanonEF100300mmf4556USM.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 7,158,320 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | ITO adhesive layer | abbe | `Unmatched (patent-defined 15% ITO/polyvinylcarbazole adhesive composite)` | Explicit unmatched/proprietary annotation |

### [CANON EF-M 32mm f/1.4 STM](../../src/lens-data/canon/CanonEFM32mmf14STM.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - JP 2018-180366 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13 | LR negative member | abbe | `Unmatched (675/348 partial-dispersion flint; patent nd=1.67542, vd=34.8, θgF=0.5825)` | Explicit unmatched/proprietary annotation |

### [CANON EF-S 10-22mm f/3.5-4.5 USM](../../src/lens-data/canon/CanonEFS1022mmf3545.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 2005/0286139 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | G12 resin replica layer | abbe | `Unmatched replica resin (patent N3; chemistry and cure process unspecified)` | Explicit unmatched/proprietary annotation |

### [CANON RF 85mm f/1.2 L USM](../../src/lens-data/canon/CanonRF85mmf12L.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 2020/0012073 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 15 | Element 9 (Lp2 / inferred BR) | abbe | `Unmatched (604208 — Canon BR-optics organic material, inferred; patent gives nd, νd and ΔθgF only)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON GF 55mm f/1.7 R WR](../../src/lens-data/fujifilm/FujifilmGF55mmf17.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 2023/0341664 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 11A | L24 | abbe | `772493 — molded lanthanum-crown class (no exact public catalog match)` | No catalog match |

### [MINOLTA MD ZOOM 35-135mm f/3.5-4.5](../../src/lens-data/minolta/Minolta35135mmf3545MDZoom.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 5,249,079 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 22 | Element N12 | abbe | `Unmatched (807316 lanthanum dense flint; coordinate of discontinued Schott LaSF8, no public dispersion coefficients)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-P DX NIKKOR 70-300mm f/4.5-6.3 G ED VR](../../src/lens-data/nikon/NikonAFPDX70300mmf4563G.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 2021/0026133 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | L12 | abbe | `612313 — anomalous-dispersion flint class (patent nd=1.61155, νd=31.26, θgF=0.618; no exact public catalog match)` | No catalog match |

### [NIKON AF-S DX ZOOM-NIKKOR 17-55mm f/2.8 G IF-ED](../../src/lens-data/nikon/NikonAFSDXZoomNikkor1755mmf28GIFED.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 2005/0013015 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 11A | Element 7 | abbe | `Unmatched (740493; nd=1.739929, vd=49.25)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 105mm f/1.4 E ED](../../src/lens-data/nikon/NikonNikkor105f14E.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - WO 2019/116563 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8 | Element 5 | abbe | `Unmatched APD medium (patent optical constants; supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S ZOOM-NIKKOR 17-35mm f/2.8 D IF-ED](../../src/lens-data/nikon/NikonAFSZoomNikkor1735mmf28DIFED.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - JP 2001-083421 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 resin layer | abbe | `Unmatched (unnamed aspherical resin layer, nd=1.495210 νd=56.34)` | Explicit unmatched/proprietary annotation |

### [PANASONIC LEICA DC VARIO-ELMARIT 4.5-108mm f/2.8 (Panasonic Lumix DMC-FZ300)](../../src/lens-data/panasonic/LeicaDCVarioElmarit45108mmf28PanasonicFZ300.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 2015/0103211 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 28A | Element 14 | abbe | `Unmatched (nd=1.54410, νd=56.1; current six-vendor sweep)` | Explicit unmatched/proprietary annotation |

### [SAMYANG AF 14mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF14mmf28FE.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 12A | Element 7 | abbe | `Unmatched (nd=1.877950, vd=37.3)` | Explicit unmatched/proprietary annotation |

### [SCHNEIDER-KREUZNACH TELE-VARIOGON 80-240mm f/4](../../src/lens-data/schneider-kreuznach/SchneiderTeleVariogon4080240.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 3,336,094

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (raw patent coordinate nd=1.50378, νd=76.7)` | Explicit unmatched/proprietary annotation |

### [SCHNEIDER-KREUZNACH VARIOGON 45-100mm f/2.8](../../src/lens-data/schneider-kreuznach/SchneiderVariogon2845100.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 3,482,900

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 18 | Element 11 | abbe | `Unmatched (1.62364 / 36.75; supplier unresolved)` | Explicit unmatched/proprietary annotation |

### [SIGMA APO 135-400mm f/4.5-5.6 ASPHERICAL RF](../../src/lens-data/sigma/SigmaAPO135400mmf4556.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - JP H10-039215 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 20A | Element 11 (resin layer) | abbe | `Unmatched (nd 1.52071 / νd 51.7)` | Explicit unmatched/proprietary annotation |

### [SONY ZEISS VARIO-SONNAR T* 8.8-73.3mm f/2.8 (Sony Cyber-shot DSC-RX10 / DSC-RX10 II)](../../src/lens-data/sony/ZeissVarioSonnarT88733mmf28SonyDSCRX10M12.data.ts) - 92.9% trusted (13/14); 92.9% Sellmeier (13/14) - US 2014/0354857 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 | abbe | `803456 - high-index lanthanum class (catalog unresolved)` | No catalog match |

### [CANON EF-M 18-55mm f/3.5-5.6 IS STM](../../src/lens-data/canon/CanonEFM1855mmf3556ISSTM.data.ts) - 92.3% trusted (12/13); 92.3% Sellmeier (12/13) - US 2013/0335830 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 22 | Element 12 | abbe | `Unmatched (nd=1.52996, nu_d=55.8; code 530558)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON XF 16mm f/1.4 R WR](../../src/lens-data/fujifilm/FujifilmFujinonXf16mmf14RWR.data.ts) - 92.3% trusted (12/13); 92.3% Sellmeier (12/13) - US 2016/0282590 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 17A | Element 9 | abbe | `Unmatched (nd=1.80348, nu_d=40.45; no defensible current public-catalog identity)` | Explicit unmatched/proprietary annotation |

### [KONICA LENS 35-105mm f/3.8-8.5 (Konica AiBORG)](../../src/lens-data/konica/KonicaAiBORG35105mmf3885.data.ts) - 92.3% trusted (12/13); 92.3% Sellmeier (12/13) - JP H03-39920 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 17 | Element 10 | abbe | `Unmatched (patent-specified plastic; nd 1.49200, νd 58.3 fit a PMMA-type acrylic)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD ZOOM 28-85mm f/3.5-4.5](../../src/lens-data/minolta/Minolta2885mmf3545MDZoom.data.ts) - 92.3% trusted (12/13); 92.3% Sellmeier (12/13) - JP H01-193709 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (807316 lanthanum dense flint; coordinate of discontinued Schott LaSF8, not in the catalog; nearest current NBFD15 / H-ZLaF56B differ by Δνd ≈ +1.7)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S VR NIKKOR 200mm f/2 G IF-ED](../../src/lens-data/nikon/NikonAFSVR200mmf2GIFED.data.ts) - 92.3% trusted (12/13); 92.3% Sellmeier (12/13) - US 7,411,745 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element 4 | abbe | `Unmatched (Super ED glass; no public catalog row)` | Explicit unmatched/proprietary annotation |

### [NIKON AI AF-S NIKKOR 500mm f/4 D IF-ED](../../src/lens-data/nikon/NikonAFSNikkor500mmf4DIFED.data.ts) - 92.3% trusted (12/13); 92.3% Sellmeier (12/13) - US 5,745,306 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | L13 | abbe | `Unmatched (nd=1.802180, νd=44.69)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR Z 50mm f/1.8 S](../../src/lens-data/nikon/NikonNikkorZ50f18S.data.ts) - 92.3% trusted (12/13); 92.3% Sellmeier (12/13) - WO 2019/220618 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L14 aspherical layer | abbe | `Unmatched (patent thin-layer medium; polymer identity and supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [SONY FE 24mm f/1.4 GM](../../src/lens-data/sony/SonyFE24mmf14GM.data.ts) - 92.3% trusted (12/13); 92.3% Sellmeier (12/13) - WO 2019/073744 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1A | L11 front XA element | abbe | `Unmatched (MC-TAF115-class; Hoya source nominal/polynomial conflict; patent nd=1.77002, νd=49.4)` | Explicit unmatched/proprietary annotation |

### [SONY VARIO-TESSAR T* FE 16-35mm f/4 ZA OSS](../../src/lens-data/sony/SonyVarioTessarTFE1635mmf4ZAOSS.data.ts) - 92.3% trusted (12/13); 92.3% Sellmeier (12/13) - JP 2015-166834 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | L12 bonded aspheric resin | abbe | `Unmatched (aspheric resin; printed coordinates, no vendor row at either the d or the e line)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR Z 100-400mm f/4.5-5.6 VR S](../../src/lens-data/nikon/NikonNikkorZ100400f4556.data.ts) - 92.0% trusted (23/25); 92.0% Sellmeier (23/25) - JP 2022-092388 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 34 | Element 19 | abbe | `603564 — inferred vd and unresolved identity; patent gives nd only` | No catalog match |
| 45 | Element 25 | abbe | `738493 — inferred vd and unresolved identity; patent gives nd only` | No catalog match |

### [FUJIFILM FUJINON XC 16-50mm f/3.5-5.6 OIS II](../../src/lens-data/fujifilm/FujifilmFujinonXC1650mmf3556OISII.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - US 2014/0368925 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 11A | L31 | abbe | `Unmatched (nd 1.80348 / νd 40.44; nearest audited S-LAH63 differs)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON XF 50mm f/1.0 R WR](../../src/lens-data/fujifilm/FujifilmXF50f1.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - US 2021/0231927 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 15A | Element 8 (L2a) — Aspherical | abbe | `NbF/SF (nd=1.689, νd=31.2)` | No catalog match |

### [FUJIFILM TCL-X100 33mm f/2 (Fujifilm X100)](../../src/lens-data/fujifilm/FujifilmX100TCLX100.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - US 2015/0226942 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 18A | Master L36 | abbe | `Unmatched (nd=1.56865, νd=58.6; no authoritative catalog match)` | Explicit unmatched/proprietary annotation |

### [NIKON 38-105mm f/4-7.8 (Nikon Zoom 700VR)](../../src/lens-data/nikon/NikonZoom700VR38105mmf478.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - US 5,530,593

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 20 | Element 11 | abbe | `Unmatched (840433 lanthanum flint; no public catalog row)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S DX ZOOM-NIKKOR 12-24mm f/4 G IF-ED](../../src/lens-data/nikon/NikonAFSDXZoomNikkor1224mmf4GIFED.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - US 6,940,655 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Bonded Resin Layer | abbe | `Unmatched (hybrid aspherical optical resin; nd=1.553890, vd=38.09)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 35mm f/1.8 G ED](../../src/lens-data/nikon/NikonAFSNikkor35mmf18GED.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - JP 2015-118186 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 19A | L27 resin layer | abbe | `Unmatched (patent resin layer, nd=1.5361, νd=41.21; chemistry and supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [NIKON AI AF ZOOM-NIKKOR 18-35mm f/3.5-4.5 D IF-ED](../../src/lens-data/nikon/NikonAFZoomNikkor1835mmf3545DIFED.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - US 2001/0030812 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | L12 compound layer | abbe | `Unmatched (compound-asphere layer; material not identified)` | Explicit unmatched/proprietary annotation |

### [PENTAX HD DA 18-50mm f/4-5.6 DC WR RE](../../src/lens-data/pentax/HDPentaxDA1850mmF456DCWRRE.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - JP 2016-6455 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | L12 Bonded Resin Layer | abbe | `Unmatched (synthetic resin layer; chemistry unpublished)` | Explicit unmatched/proprietary annotation |

### [PENTAX SMC FA J 75-300mm f/4.5-5.8 AL](../../src/lens-data/pentax/PentaxFAJ75300mmF4558AL.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - US 2003/0223122 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 17 | Element 10 | abbe | `Unmatched (optical plastic; nd 1.52538, νd 56.3)` | Explicit unmatched/proprietary annotation |

### [PENTAX SMC FA* 24mm f/2 AL [IF]](../../src/lens-data/pentax/PentaxFAStar24mmf2.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - US 4,934,797 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 14A | Element 8 resin layer | abbe | `Unmatched (aspheric resin layer; nd 1.5201, νd 50.8)` | Explicit unmatched/proprietary annotation |

### [SAMSUNG 60mm f/2.8 Macro ED OIS SSA](../../src/lens-data/samsung/SamsungNX60mmf28MacroEDOISSSA.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - US 8,203,795 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4A | Element 3 | abbe | `Unmatched (patent nd 1.73968, νd 49.0; no catalog row at these coordinates)` | Explicit unmatched/proprietary annotation |

### [SONY PLANAR T* FE 50mm f/1.4 ZA](../../src/lens-data/sony/SonyPlanarFE50mmf14ZA.data.ts) - 91.7% trusted (11/12); 91.7% Sellmeier (11/12) - WO 2017/138250 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 12 | Element 7 | abbe | `Unmatched (995293 ultra-high-index heavy flint; no public coefficient row inside the d-line safety window)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR Z 800mm f/6.3 VR S](../../src/lens-data/nikon/NikonNIKKORZ800mmf63VRS.data.ts) - 91.7% trusted (22/24); 91.7% Sellmeier (22/24) - JP 2023-23323 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | PF optical medium A | abbe | `Unmatched (PF optical material; nd=1.529500, vd=36.27)` | Explicit unmatched/proprietary annotation |
| 7 | PF optical medium B | abbe | `Unmatched (PF optical material; nd=1.549800, vd=50.91)` | Explicit unmatched/proprietary annotation |

### [CANON FD 17mm f/4 S.S.C.](../../src/lens-data/canon/CanonFD17mmf4SSC.data.ts) - 90.9% trusted (10/11); 90.9% Sellmeier (10/11) - US 3,748,021

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 17 | Element 10 | abbe | `Unmatched (nd 1.48749 / νd 69.8)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS ZUIKO AUTO-W 21mm f/2](../../src/lens-data/olympus/OlympusZuikoAuto21mmf2.data.ts) - 90.9% trusted (10/11); 90.9% Sellmeier (10/11) - US 4,210,388

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 12 | Element 6 | abbe | `593348 — LF7-class light flint (no exact public catalog match)` | LF7 rejected by optical-coordinate safety net (Δnd=-0.0184, Δνd=+6.50) |

### [PENTAX HD D FA 21mm f/2.4 ED Limited DC WR](../../src/lens-data/pentax/PentaxHDDFA21mmf24Limited.data.ts) - 90.9% trusted (10/11); 90.9% Sellmeier (10/11) - JP 2022-117775 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `Unmatched (BAL/SK moldable crown; nearest S-BAL42/M-BACD12-type catalog glasses are about 1.583/59.4)` | Explicit unmatched/proprietary annotation |

### [PENTAX SMC FA 20-35mm f/4 AL](../../src/lens-data/pentax/PentaxFA2035mmF4AL.data.ts) - 90.9% trusted (10/11); 90.9% Sellmeier (10/11) - US 6,246,529 B1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Hybrid resin layer | abbe | `Unmatched (patent resin; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |

### [SAMYANG AF 35-150mm f/2-2.8 FE / L](../../src/lens-data/samyang/SamyangAF35150mmf228.data.ts) - 90.9% trusted (20/22); 90.9% Sellmeier (20/22) - US 2025/0231383 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L4 hybrid resin asphere | abbe | `UV-curable hybrid aspherical resin (patent nd=1.517, νd=52.0)` | No catalog match |
| 40A | L21 final dual-aspherical meniscus | abbe | `K-SKLD200 / K-SKLD120(M) neighborhood, proprietary crown class` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 500mm f/5.6 E PF ED VR](../../src/lens-data/nikon/NikonAFSNikkor500mmf56EPFEDVR.data.ts) - 90.5% trusted (19/21); 90.5% Sellmeier (19/21) - JP 2018-017857 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | PF bonded material A | abbe | `Unmatched (bonded PF material A; patent nd=1.52780, vd=33.41)` | Explicit unmatched/proprietary annotation |
| 8 | PF bonded material B | abbe | `Unmatched (bonded PF material B; patent nd=1.55710, vd=49.74)` | Explicit unmatched/proprietary annotation |

### [TAMRON 70-180mm f/2.8 Di III VXD](../../src/lens-data/tamron/TamronA05670180mmf28.data.ts) - 90.5% trusted (19/21); 90.5% Sellmeier (19/21) - JP 2021-43375 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13A | Element 8 bonded aspheric layer | abbe | `Unmatched (bonded aspheric optical layer; physical material not identified by patent)` | Explicit unmatched/proprietary annotation |
| 30A | Element 17 bonded aspheric layer | abbe | `Unmatched (bonded aspheric optical layer; physical material not identified by patent)` | Explicit unmatched/proprietary annotation |

### [CANON EF 28-90mm f/4-5.6 II USM](../../src/lens-data/canon/CanonEF2890mmf456II.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - JP 2009-282554 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 16 | Group 4 negative asphere; material unresolved | abbe | `Unmatched (source plastic-asphere option; n=1.58306, ν=30.2; POLYCARB is a near candidate)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON XC 15-45mm f/3.5-5.6 OIS PZ](../../src/lens-data/fujifilm/FujifilmFujinonXC1545mmf3556OISPZ.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - JP 2021-15312 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element L1b | abbe | `Unmatched (nd=1.53409, vd=55.89; 534559 coordinate class)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON XF 23mm f/2 R WR](../../src/lens-data/fujifilm/FujifilmXF23mmf2RWR.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - US 2017/0351051 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13A | L21 — moving focus asphere | abbe | `803405 - high-index lanthanum flint (likely PGM aspheric melt; no exact public catalog match)` | No catalog match |

### [MINOLTA AF 20mm f/2.8](../../src/lens-data/minolta/MinoltaAF20mmf28.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - JP 1987-249119 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 4 | abbe | `683315 — flint class (catalog unresolved)` | No catalog match |

### [MINOLTA AF APO TELE 300mm f/2.8](../../src/lens-data/minolta/MinoltaAF300mmf28.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - US 4,518,229

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `682366 - dense flint class (catalog unresolved)` | No catalog match |

### [MINOLTA MD ZOOM 24-35mm f/3.5](../../src/lens-data/minolta/Minolta2435mmf35MDZoom.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - JP S56-158314 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 19 | Element 10 | abbe | `Unmatched (526521 crown/light-flint boundary; nearest HOYA CF2 at Δnd +0.0005, Δνd −1.0)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR Z DX 16-50mm f/3.5-6.3 VR](../../src/lens-data/nikon/NikonZDX1650mmf3563VR.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - WO 2020/012638 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 1r (resin layer) | abbe | `Optical resin (patent hybrid layer; chemistry, curing method and supplier unspecified)` | No catalog match |

### [NIKON R-UW AF ZOOM-NIKKOR 20-35mm f/2.8](../../src/lens-data/nikon/NikonRUWAFZoomNikkor2035mmf28.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - US 5,490,012

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| WTR | element | constant | `(none)` | No glass annotation |

### [OLYMPUS M.ZUIKO DIGITAL ED 12-50mm f/3.5-6.3 EZ](../../src/lens-data/olympus/OlympusMZuiko1250mmf3563EZ.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - JP 2012-173420 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 17A | Element 9 | abbe | `Unmatched (optical plastic per the patent; polymer unpublished)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS ZUIKO AUTO-T 180mm f/2](../../src/lens-data/olympus/OlympusZuikoAutoT180mmf2.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - JP H05-042643 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 12 | Element 7 | abbe | `Unmatched (patent nd=1.52682, νd=51.12; recurs in Example 2; nearest catalog CF2/KF2 at nd 1.52630 is outside source precision)` | Explicit unmatched/proprietary annotation |

### [SAMYANG AF 85mm f/1.4 EF / F](../../src/lens-data/samyang/SamyangAF85mmf14EF.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 15A | Element 8 | abbe | `Unmatched resin (nd 1.517 / νd 52)` | Explicit unmatched/proprietary annotation |

### [SIGMA 24-70mm f/3.5-5.6 ASPHERICAL HF](../../src/lens-data/sigma/Sigma2470mmf3556AsphericalHF.data.ts) - 90.0% trusted (9/10); 90.0% Sellmeier (9/10) - JP 2002-236254 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Hybrid resin layer | abbe | `Unmatched (hybrid optical resin; spectrum unpublished)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON XF 8-16mm f/2.8 R LM WR](../../src/lens-data/fujifilm/FujifilmFujinonXf816mmf28RLMWR.data.ts) - 90.0% trusted (18/20); 90.0% Sellmeier (18/20) - US 2019/0302431 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element L12 | abbe | `Unmatched (nd=1.69259, vd=53.07, theta_gF=0.54955)` | Explicit unmatched/proprietary annotation |
| 27A | Element L41 | abbe | `853406 class (spectrally unmatched to D-ZLaF85LS-25)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR Z DX 18-140mm f/3.5-6.3 VR](../../src/lens-data/nikon/NikonZDX18140mmf3563VR.data.ts) - 89.5% trusted (17/19); 89.5% Sellmeier (17/19) - WO 2022/264542 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 15A | Element 8 | abbe | `Optical resin (patent hybrid layer; chemistry, curing method and supplier unspecified)` | No catalog match |
| 23A | Element 13 | abbe | `Optical resin (patent hybrid layer; chemistry, curing method and supplier unspecified)` | No catalog match |

### [PENTAX HD DA645 28-45mm f/4.5 ED AW SR](../../src/lens-data/pentax/HDPentaxDA6452845mmF45EDAWSR.data.ts) - 89.5% trusted (17/19); 89.5% Sellmeier (17/19) - JP 2015-87681 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Lens 11 hybrid resin layer | abbe | `Unmatched (synthetic resin hybrid-asphere layer, nd=1.52972, vd=42.7)` | Explicit unmatched/proprietary annotation |
| 29A | Lens 44 hybrid resin layer | abbe | `Unmatched (synthetic resin hybrid-asphere layer, nd=1.52972, vd=42.7)` | Explicit unmatched/proprietary annotation |

### [PENTAX SMC DA 17-70mm f/4 AL [IF] SDM](../../src/lens-data/pentax/PentaxDA1770mmf4ALSDM.data.ts) - 89.5% trusted (17/19); 89.5% Sellmeier (17/19) - US 7,804,652 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 resin layer | abbe | `Unmatched (hybrid aspherical resin nd=1.52700, vd=43.7)` | Explicit unmatched/proprietary annotation |
| 28A | Element 16 resin layer | abbe | `Unmatched (hybrid aspherical resin nd=1.52972, vd=42.7)` | Explicit unmatched/proprietary annotation |

### [SONY E 18-200mm f/3.5-6.3 OSS LE](../../src/lens-data/sony/SonyE18200mmf3563OSSLE.data.ts) - 89.5% trusted (17/19); 89.5% Sellmeier (17/19) - US 8,553,339 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L4 Bonded Resin | abbe | `Unmatched (optical resin layer; vendor not identified)` | Explicit unmatched/proprietary annotation |
| 28 | L15 Bonded Resin | abbe | `Unmatched (optical resin layer; vendor not identified)` | Explicit unmatched/proprietary annotation |

### [CANON 15-45mm f/2.8-5.6 (Canon PowerShot G1 X Mark III)](../../src/lens-data/canon/CanonPowerShotG1XIII1545mmf2856.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - JP 2018-106021 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 18A | GRP resin rear meniscus | abbe | `Optical resin / polymer (patent GRP)` | No catalog match |

### [CANON RF 45mm f/1.2 STM](../../src/lens-data/canon/CanonRF45mmf12STM.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - US 2026/0194735 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | L4 | abbe | `Unmatched (nd 1.71338 / νd 26.0)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA VARIO-PRAKTICAR 35-70mm f/2.7-3.5 MC](../../src/lens-data/carl-zeiss-jena/ZeissVarioPrakticar3570mmf2735.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - DE 3602859 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 10 | Element 6 | abbe | `Unmatched (Jena melt, n_e 1.66640 / ν_e 56.14; no verified compatible catalog dispersion)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 50mm f/1.4 G](../../src/lens-data/nikon/NikonAFSNikkor50mmf14G.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - JP 2015-041003 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 9 | Cement layer | abbe | `Unmatched (patent cement layer; nd=1.51400, νd=42.83)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR Z 26mm f/2.8](../../src/lens-data/nikon/NikonZ26f28.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - WO 2023/190222 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 14A | Element 8a (resin) | abbe | `Resin layer (patent composite asphere; chemistry and supplier unspecified)` | No catalog match |

### [NIKON NIKKOR-N AUTO 28mm f/2](../../src/lens-data/nikon/NikonNikkorN28mmf2.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - US 3,736,049

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 14 | Element 8 | abbe | `744479 — lanthanum flint (catalog unresolved; nd = 1.74443, νd = 47.9)` | No catalog match |

### [NIKON ZOOM-NIKKOR 8-24mm f/2.8-4.9 (Nikon COOLPIX 4300)](../../src/lens-data/nikon/NikonZoomNikkor824mmf2849Coolpix4300.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - JP 2003-177313 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 10A | Element 5 | abbe | `Unmatched (nd 1.60602 / νd 57.44)` | Explicit unmatched/proprietary annotation |

### [PENTAX DA 15mm f/4 ED AL Limited](../../src/lens-data/pentax/PentaxDA15mmf4EDALLimited.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - US 7,843,651 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 1 resin layer | abbe | `Unmatched (synthetic resin hybrid-asphere layer, nd=1.52972, vd=42.7)` | Explicit unmatched/proprietary annotation |

### [PENTAX DA 21mm f/3.2 AL Limited](../../src/lens-data/pentax/PentaxDA21mmf32Limited.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - US 7,411,746 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 12A | Hybrid resin layer | abbe | `Compound UV-curing resin (patent; no catalog glass match)` | No catalog match |

### [PENTAX FA 31mm f/1.8 AL Limited](../../src/lens-data/pentax/PentaxFA31mmf18ALLtd.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - US 6,560,042 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13 | Element 8 | abbe | `Unmatched (728403 lanthanum flint; no public coefficient row inside the d-line safety window)` | Explicit unmatched/proprietary annotation |

### [SCHNEIDER-KREUZNACH CINEGON 10mm f/1.8](../../src/lens-data/schneider-kreuznach/SchneiderCinegon1810.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - US 3,038,379

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 4 | abbe | `Unmatched (nd=1.5128, vd=57.2; public catalog identity unresolved)` | Explicit unmatched/proprietary annotation |

### [SONY E 35mm f/1.8 OSS](../../src/lens-data/sony/SonyE35mmf18.data.ts) - 88.9% trusted (8/9); 88.9% Sellmeier (8/9) - JP 2014-089352 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4A | L113 composite resin layer | abbe | `UV-curable optical resin (patent nd=1.540, νd=41.200)` | No catalog match |

### [NIKON AF-S DX NIKKOR 16-80mm f/2.8-4 E ED VR](../../src/lens-data/nikon/NikonAFSDXNikkor1680mmf284EEDVR.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - US 2018/0252903 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L21 Bonded Resin Layer | abbe | `Unmatched bonded aspherical resin (patent medium; no published dispersion coefficients)` | Explicit unmatched/proprietary annotation |
| 23A | L41 | abbe | `Unmatched (nd=1.79050, vd=45.0; glass-molded asphere)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S DX VR ZOOM-NIKKOR 18-200mm f/3.5-5.6 G IF-ED](../../src/lens-data/nikon/NikonAFSDXVRZoomNikkor18200mmf3556GIFED.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - US 2006/0072213 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L21r — Bonded Aspheric Resin Layer | abbe | `Unmatched (optical resin layer; patent nd=1.553890, νd=38.09)` | Explicit unmatched/proprietary annotation |
| 21A | L34r — Bonded Aspheric Resin Layer | abbe | `Unmatched (optical resin layer; patent nd=1.553890, νd=38.09)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 24-85mm f/3.5-4.5 G ED VR](../../src/lens-data/nikon/NikonAFSNikkor2485mmf3545GEDVR.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - JP 2011-221421 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L21 thin material region | abbe | `Unmatched (nd=1.53610, νd=41.42; thin aspheric-layer material)` | Explicit unmatched/proprietary annotation |
| 25A | L51 thin material region | abbe | `Unmatched (nd=1.53610, νd=41.42; thin aspheric-layer material)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 300mm f/4 E PF ED VR](../../src/lens-data/nikon/NikonAFSNIKKOR300mmf4EPFEDVR.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - JP 2015-102852 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | DOE resin 1 | abbe | `Unmatched (UV-curing DOE resin; patent nd=1.5278, vd=33.4)` | Explicit unmatched/proprietary annotation |
| 8 | DOE resin 2 | abbe | `Unmatched (UV-curing DOE resin; patent nd=1.5572, vd=50.0)` | Explicit unmatched/proprietary annotation |

### [PENTAX HD DA* 16-50mm f/2.8 ED PLM AW](../../src/lens-data/pentax/HDPentaxDA1650mmF28EDPLMAW.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - JP 2021-192088 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L21 Bonded Resin Layer | abbe | `Unmatched (optical resin, nd 1.52970 / νd 42.70)` | Explicit unmatched/proprietary annotation |
| 11 | L23 Bonded Resin Layer | abbe | `Unmatched (optical resin, nd 1.52970 / νd 42.70)` | Explicit unmatched/proprietary annotation |

### [SIGMA 18-50mm f/2.8-4.5 DC OS HSM](../../src/lens-data/sigma/Sigma1850mmf2845DCOSHSM.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - JP 2010-211056 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 1 resin layer | abbe | `Unmatched (hybrid optical resin; catalog identity unpublished)` | Explicit unmatched/proprietary annotation |
| 30A | Element 16 resin layer | abbe | `Unmatched (hybrid optical resin; catalog identity unpublished)` | Explicit unmatched/proprietary annotation |

### [SONGRAW AF 85mm f/1.2 MS](../../src/lens-data/songraw/SongRawAF85mmf12MS.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - CN 119667909 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.85 / νd 23.8)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nd 1.85 / νd 25.2)` | Explicit unmatched/proprietary annotation |

### [SONY DT 16-50mm f/2.8 SSM](../../src/lens-data/sony/SonyDT1650mmf28SSM.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - US 2012/0307129 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | G4 compound layer | abbe | `Unmatched (compound-asphere layer; material unspecified by patent)` | Explicit unmatched/proprietary annotation |
| 26 | G13 compound layer | abbe | `Unmatched (compound-asphere layer; material unspecified by patent)` | Explicit unmatched/proprietary annotation |

### [TAMRON 14-150mm f/3.5-5.8 Di III (C001)](../../src/lens-data/tamron/TamronC00114150mmf3558.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - US 2014/0347522 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7A | L4 Hybrid Resin Layer | abbe | `Unmatched (hybrid-asphere resin, nd=1.51460, vd=49.96)` | Explicit unmatched/proprietary annotation |
| 22 | Element 11 | abbe | `908334 class (catalog unresolved)` | No catalog match |

### [TAMRON AF 18-250mm f/3.5-6.3 Di II LD Aspherical [IF] MACRO (A18)](../../src/lens-data/tamron/TamronA1818250mmf3563DiII.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - JP 2008-003195 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Hybrid resin layer on Element 4 | abbe | `Unmatched (hybrid optical resin; spectrum unpublished)` | Explicit unmatched/proprietary annotation |
| 25A | Hybrid resin layer on Element 13 | abbe | `Unmatched (hybrid optical resin; spectrum unpublished)` | Explicit unmatched/proprietary annotation |

### [TAMRON SP AF 17-50mm f/2.8 XR Di II LD Aspherical [IF] (A16)](../../src/lens-data/tamron/TamronSPA161750mmf28.data.ts) - 88.9% trusted (16/18); 88.9% Sellmeier (16/18) - JP 2007-133138 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 thin layer (modeled resin) | abbe | `Unmatched (bonded asphere layer; no verified catalog identity)` | Explicit unmatched/proprietary annotation |
| 23A | Element 12 thin layer (modeled resin) | abbe | `Unmatched (bonded asphere layer; no verified catalog identity)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S DX ZOOM-NIKKOR 18-135mm f/3.5-5.6 G IF-ED](../../src/lens-data/nikon/NikonAFSDXZoomNikkor18135mmf3556GIFED.data.ts) - 88.2% trusted (15/17); 88.2% Sellmeier (15/17) - US 7,280,286 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | L21 resin layer | abbe | `Unmatched (nd 1.55389 / νd 38.1)` | Explicit unmatched/proprietary annotation |
| 28A | L53 resin layer | abbe | `Unmatched (nd 1.55389 / νd 38.1)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS ZUIKO DIGITAL ED 90-250mm f/2.8](../../src/lens-data/olympus/OlympusZuikoDigitalED90250mmf28.data.ts) - 88.2% trusted (15/17); 88.2% Sellmeier (15/17) - JP 2006-201524 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (fluor-crown ED glass; printed nd 1.49700, νd 79.3 matches no catalog row)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (fluor-crown ED glass; printed nd 1.49700, νd 79.3 matches no catalog row)` | Explicit unmatched/proprietary annotation |

### [CANON 10.2-30.6mm f/2-4.9 (Canon PowerShot G9 X)](../../src/lens-data/canon/CanonPowerShotG9X.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - JP 2016-161889 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 9 | L23 (G2n) | abbe | `Unmatched (special high-dispersion glass; patent points to an SnO-rich JP2012-193065 class)` | Explicit unmatched/proprietary annotation |

### [CANON NEW FD 400mm f/2.8 L](../../src/lens-data/canon/CanonNewFD400mmf28L.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - US 4,348,084

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13 | Element 8 | abbe | `Unmatched (nd 1.6175 / νd 55.0)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON 23mm f/2 (Fujifilm X100)](../../src/lens-data/fujifilm/FujifilmX10023mmf2.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - US 2012/0069456 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 10A | Element 6 | abbe | `Unmatched (569586 patent molded crown; no exact public catalog identity)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON 23mm f/2 (Fujifilm X100V)](../../src/lens-data/fujifilm/FujifilmX100V23mmf2.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - US 2020/0333569 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7A | Element 5 | abbe | `Unmatched (near TAFD33 (HOYA), Δnd = 0.0017; possibly precision-molded proprietary)` | Explicit unmatched/proprietary annotation |

### [MAMIYA SEKOR AF 150mm f/2.8 IF D](../../src/lens-data/mamiya/MamiyaSekorDAF150mmf28IF.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - JP 2001-183581 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13 | Element 7 | abbe | `Unmatched (nd=1.806098, νd=40.34; no exact current catalog identity)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 100mm f/2.8 Macro](../../src/lens-data/minolta/MinoltaAF100mmf28Macro.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - US 4,764,000

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13 | Element 7 | abbe | `807316 - dense lanthanum flint (patent nd=1.80741, vd=31.59; unresolved)` | No catalog match |

### [MINOLTA AF 135mm f/2.8 [T4.5] STF](../../src/lens-data/minolta/MinoltaSTF135mmf28T45.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - JP 1999-231209 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 9 | Element 5 | abbe | `507589 — bulk absorbing ND glass (catalog unresolved; patent α=0.55)` | No catalog match |

### [NIKON AF-S DX ZOOM-NIKKOR 18-55mm f/3.5-5.6 G ED II](../../src/lens-data/nikon/NikonAFSDXZoomNikkor1855mmf3556GEDII.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - US 2006/0007559 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | L1 bonded resin layer | abbe | `Unmatched (aspheric resin; trade name unpublished; patent nd=1.553890, vd=38.09)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS H.ZUIKO AUTO-S 42mm f/1.2](../../src/lens-data/olympus/OlympusPenFZuiko42mmf12.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - JP S42-5581 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13 | Element 8 | abbe | `Unmatched (nd 1.72 / νd 54)` | Explicit unmatched/proprietary annotation |

### [SCHNEIDER-KREUZNACH SUPER-SYMMAR HM 120mm f/5.6](../../src/lens-data/schneider-kreuznach/SchneiderSuperSymmarHM120mmf56.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - US 4,773,745

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13 | Element 8 | abbe | `Unmatched (479/587 low-index crown; vendor unspecified)` | Explicit unmatched/proprietary annotation |

### [SIGMA 19mm f/2.8 DN | Art](../../src/lens-data/sigma/Sigma19mmf28DNArt.data.ts) - 87.5% trusted (7/8); 87.5% Sellmeier (7/8) - JP 2013-029658 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 11 | Element 6 | abbe | `Unmatched (nd 1.77010 / νd 49.34)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON XF 18-135mm f/3.5-5.6 R LM OIS WR](../../src/lens-data/fujifilm/FujifilmFujinonXf18135mmf3556RLMOISWR.data.ts) - 87.5% trusted (14/16); 87.5% Sellmeier (14/16) - US 9,651,761 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 12A | L31 | abbe | `Unmatched (798453; nd=1.79839, νd=45.28)` | Explicit unmatched/proprietary annotation |
| 14A | L41 | abbe | `Unmatched (569585; nd=1.56867, νd=58.50)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S DX NIKKOR 10-24mm f/3.5-4.5 G ED](../../src/lens-data/nikon/NikonAFSDXNikkor1024mmf3545GED.data.ts) - 87.5% trusted (14/16); 87.5% Sellmeier (14/16) - US 8,169,718 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Gr1B thin composite layer | abbe | `Unmatched (thin composite-asphere layer coordinate 536412; no public catalog identity established)` | Explicit unmatched/proprietary annotation |
| 24A | Rear thin composite layer | abbe | `Unmatched (thin composite-asphere layer coordinate 515500; no public catalog identity established)` | Explicit unmatched/proprietary annotation |

### [SONY DT 18-135mm f/3.5-5.6 SAM](../../src/lens-data/sony/SonyDT18135mmf3556SAM.data.ts) - 87.5% trusted (14/16); 87.5% Sellmeier (14/16) - US 2013/0155294 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 resin layer | abbe | `Unmatched (optical resin layer; vendor not identified)` | Explicit unmatched/proprietary annotation |
| 23A | Element 12 resin layer | abbe | `Unmatched (optical resin layer; vendor not identified)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 14-24mm f/2.8 G ED](../../src/lens-data/nikon/NikonNikkorAFS1424mmf28.data.ts) - 86.7% trusted (13/15); 86.7% Sellmeier (13/15) - US 7,359,125 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element 3 resin layer | abbe | `554381 — hybrid-asphere resin layer (inferred; patent nd=1.55389, νd=38.09; not catalog glass)` | No catalog match |
| 22 | Element 12 | abbe | `Unmatched (lanthanum crown; patent nd=1.772789, νd=49.45; no catalog glass at this index)` | Explicit unmatched/proprietary annotation |

### [NIKON PC-E NIKKOR 24mm f/3.5 D ED](../../src/lens-data/nikon/NikonPCENikkor24mmf35DED.data.ts) - 86.7% trusted (13/15); 86.7% Sellmeier (13/15) - JP 2008-151949 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 1 (resin layer) | abbe | `Optical resin (source-listed layer; chemistry and cure unspecified)` | No catalog match |
| 7 | Element 3 (resin layer) | abbe | `Optical resin (source-listed layer; chemistry and cure unspecified)` | No catalog match |

### [SIGMA 10-20mm f/3.5 EX DC HSM](../../src/lens-data/sigma/Sigma1020mmf35EXDCHSM.data.ts) - 86.7% trusted (13/15); 86.7% Sellmeier (13/15) - JP 2010-243737 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5A | Element 3 resin layer | abbe | `Unmatched (thin aspherical resin layer; chemistry and supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 24A | Element 13 resin layer | abbe | `Unmatched (thin aspherical resin layer; chemistry and supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [VILTROX AF 50mm f/1.4 PRO](../../src/lens-data/viltrox/ViltroxAF50mmf14Pro.data.ts) - 86.7% trusted (13/15); 86.7% Sellmeier (13/15) - CN 120871380 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element 4 | abbe | `Unmatched (patent nd=1.949, νd=17.942; νd equals H-ZF88, so nd is probably a misprint of 1.946, unconfirmed; supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 21 | Element 12 | abbe | `Unmatched (patent nd=1.7292, νd=56.685; supplier unresolved)` | Explicit unmatched/proprietary annotation |

### [CANON EF 135mm f/2.8 Soft Focus](../../src/lens-data/canon/CanonEF135mmf28SoftFocus.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - US 4,826,301

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (1.62299/60.7; no catalog row at this printed pair; SK16 class comparison only)` | Explicit unmatched/proprietary annotation |

### [CANON NEW FD 800mm f/5.6 L](../../src/lens-data/canon/CanonNewFD800mmf56L.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - JP S55-100519 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (nd 1.54771 / νd 62.9)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM SUPER EBC FUJINON 24mm f/1.9 (Fujifilm Natura S)](../../src/lens-data/fujifilm/FujifilmNaturaS24mmf19.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - US 2006/0007561 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 10A | Element 6 | abbe | `Unmatched (nd=1.49023, νd=57.5; rear aspheric material, polymer identity unconfirmed)` | Explicit unmatched/proprietary annotation |

### [KODAK EKTAR 52mm f/1.5](../../src/lens-data/kodak/KodakEktar52mmf15.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - US 2,397,565

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element II | abbe | `Unmatched (vintage barium-flint class, N_D=1.617, V=38.5)` | Explicit unmatched/proprietary annotation |

### [KONICA HEXANON AR 57mm f/1.2](../../src/lens-data/konica/KonicaHexanonAR57mmf12.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - JP S47-19025

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8 | Element 5 | abbe | `Unmatched (patent nd 1.83060 / νd 36.5; supplier not disclosed)` | Explicit unmatched/proprietary annotation |

### [LEICA SUMMICRON 100mm f/2 (US 2,622,478 Design)](../../src/lens-data/leica/LeicaSummicronUS2622478.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - US 2,622,478 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 9 | Element 5 | abbe | `Unmatched (nd 1.58217 / ν 38.0)` | Explicit unmatched/proprietary annotation |

### [LEICA SUMMICRON 50mm f/2 Rigid / Dual Range](../../src/lens-data/leica/LeicaSummicronRigidDR50mmf2.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - DE 939956 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (patent nd 1.62237, ν 36.1; no exact catalog row)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 100mm f/2](../../src/lens-data/minolta/MinoltaAF100mmf2.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - JP 1987-244010 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8 | Element 5 | abbe | `Unmatched (781446 high-index mid-dispersion glass; no compatible public coefficient row)` | Explicit unmatched/proprietary annotation |

### [NIKON AF ZOOM-NIKKOR 28-80mm f/3.3-5.6 G](../../src/lens-data/nikon/NikonAFZoomNikkor2880mmf3356.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - US 5,485,314

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | L1 resin aspherical layer | abbe | `Optical resin (source compound layer; formulation and cure chemistry unspecified)` | No catalog match |

### [NIKON NIKKOR 18.5mm f/2.8 (Nikon COOLPIX A)](../../src/lens-data/nikon/NikonNikkor185mmf28CoolpixA.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - US 9,915,803 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 12 | Element 7 | abbe | `Unmatched (nd 1.79050 / νd 45.01)` | Explicit unmatched/proprietary annotation |

### [NIKON W-NIKKOR 35mm f/1.8](../../src/lens-data/nikon/NikonWNikkor35mmf18.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - US 2,896,506

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (vintage high-index crown, 662/577)` | Explicit unmatched/proprietary annotation |

### [SIGMA 24mm f/2.8 (Sigma DP2x)](../../src/lens-data/sigma/SigmaDP2X24mmf28.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - JP 2010-101979 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13 | Element 7 | abbe | `BaCD / SK family (various)` | No catalog match |

### [SONY E 20mm f/2.8](../../src/lens-data/sony/SonyE20mmf28.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - US 2014/0204265 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | L1 aspherical resin layer | abbe | `Unmatched (proprietary aspherical resin; patent nd=1.534, νd=41.71)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER COLOR-SKOPAR 28mm f/2.8 Aspherical SL IIs](../../src/lens-data/voigtlander/VoigtlanderColorSkopar28mmf28Aspherical.data.ts) - 85.7% trusted (6/7); 85.7% Sellmeier (6/7) - JP 2023-032663 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Cemented biconcave member | constant | `Unmatched (nd inferred from published FL; νd omitted by patent)` | Explicit unmatched/proprietary annotation |

### [CANON EF 17-40mm f/4 L USM](../../src/lens-data/canon/CanonEF1740mmf4LUSM.data.ts) - 85.7% trusted (12/14); 85.7% Sellmeier (12/14) - JP 2020-190696 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 (resin layer) | abbe | `Unmatched (replica resin, 1.52421/51.4)` | Explicit unmatched/proprietary annotation |
| 21A | Element 11 (resin layer) | abbe | `Unmatched (replica resin, 1.52421/51.4)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON XF 10-24mm f/4 R OIS](../../src/lens-data/fujifilm/FujifilmFujinonXf1024mmf4ROIS.data.ts) - 85.7% trusted (12/14); 85.7% Sellmeier (12/14) - US 2015/0131163 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `Unmatched (740491 coordinate)` | Explicit unmatched/proprietary annotation |
| 10A | Element 5 | abbe | `Unmatched (581592 coordinate)` | Explicit unmatched/proprietary annotation |

### [LAOWA 65mm f/2.8 2× Ultra Macro APO](../../src/lens-data/laowa/Laowa65mmf28MacroAPO.data.ts) - 85.7% trusted (12/14); 85.7% Sellmeier (12/14) - CN 110161666 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `Unmatched (source nd=1.77250, vd=53.00; supplier, melt and chemistry unspecified)` | Explicit unmatched/proprietary annotation |
| 16 | Element 10 | abbe | `Unmatched (patent nd=1.72916, νd=57.67; prior H-LAK52 candidate rejected on dispersion)` | Explicit unmatched/proprietary annotation |

### [NIKON AF ZOOM-NIKKOR 28-200mm f/3.5-5.6 G IF-ED](../../src/lens-data/nikon/NikonAFZoomNikkor28200mmf3556GIFED.data.ts) - 85.7% trusted (12/14); 85.7% Sellmeier (12/14) - US 6,621,643 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 — L21 resin layer | abbe | `Unmatched (optical resin, nd=1.553890, νd=38.09)` | Explicit unmatched/proprietary annotation |
| 25A | Element 13 — Gm L2 resin layer | abbe | `Unmatched (optical resin, nd=1.553890, νd=38.09)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 24mm f/1.4 G ED](../../src/lens-data/nikon/NikonNikkorAFS24mmf14G.data.ts) - 85.7% trusted (12/14); 85.7% Sellmeier (12/14) - US 8,416,512 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 14 | Cement layer 1 | abbe | `Patent cement medium (nd=1.51400, νd=42.83)` | No catalog match |
| 19 | Cement layer 2 | abbe | `Patent cement medium (nd=1.51400, νd=42.83)` | No catalog match |

### [NIKON AF-S NIKKOR 24mm f/1.8 G ED](../../src/lens-data/nikon/NikonAFSNikkor24mmf18GED.data.ts) - 85.7% trusted (12/14); 85.7% Sellmeier (12/14) - JP 2017-003807 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | L2 resin layer | abbe | `Unresolved hybrid resin (patent nd=1.51380, νd=53.0; chemistry/trade name unspecified)` | No catalog match |
| 22A | L12 resin layer | abbe | `Unresolved hybrid resin (patent nd=1.51380, νd=53.0; chemistry/trade name unspecified)` | No catalog match |

### [PENTAX SMC DA 16-45mm f/4 ED AL](../../src/lens-data/pentax/PentaxDA1645mmF4EDAL.data.ts) - 85.7% trusted (12/14); 85.7% Sellmeier (12/14) - US 7,106,520 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | L13 | abbe | `Unmatched (nd=1.52538, vd=56.3)` | Explicit unmatched/proprietary annotation |
| 19A | L41 resin | abbe | `Resin layer (patent hybrid asphere)` | No catalog match |

### [SCHNEIDER-KREUZNACH 28mm LS f/4.5 ASPHERICAL](../../src/lens-data/schneider-kreuznach/SchneiderKreuznach28mmLSf45.data.ts) - 85.7% trusted (12/14); 85.7% Sellmeier (12/14) - JP 2006-300972 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `Unmatched (patent nd 1.43875 / νd 90.9; no catalog match)` | Explicit unmatched/proprietary annotation |
| 21 | Element 12 | abbe | `Unmatched (patent nd 1.43875 / νd 90.9; no catalog match)` | Explicit unmatched/proprietary annotation |

### [SONY ZEISS VARIO-SONNAR T* 14.3-71.5mm f/2.8-4.8 (Sony Cyber-shot DSC-R1)](../../src/lens-data/sony/ZeissVarioSonnarT143715mmf2848SonyDCSR1.data.ts) - 85.7% trusted (12/14); 85.7% Sellmeier (12/14) - US 2008/0218875 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | G3 composite asphere layer | abbe | `Unmatched (composite asphere layer; bulk-glass supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 10A | G5 composite asphere layer | abbe | `Unmatched (composite asphere layer; bulk-glass supplier unresolved)` | Explicit unmatched/proprietary annotation |

### [TAMRON AF 18-270mm f/3.5-6.3 Di II VC LD ASPHERICAL [IF] MACRO (B003)](../../src/lens-data/tamron/TamronB00318270mmf3563DiIIVC.data.ts) - 85.7% trusted (18/21); 85.7% Sellmeier (18/21) - JP 2010-044103 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 hybrid layer | abbe | `Unmatched (hybrid asphere layer; chemistry unestablished, nd=1.51460, vd=49.96)` | Explicit unmatched/proprietary annotation |
| 24A | Element 13 hybrid layer | abbe | `Unmatched (hybrid asphere layer; chemistry unestablished, nd=1.53610, vd=41.20)` | Explicit unmatched/proprietary annotation |
| 28A | Element 15 hybrid layer | abbe | `Unmatched (hybrid asphere layer; chemistry unestablished, nd=1.51460, vd=49.96)` | Explicit unmatched/proprietary annotation |

### [SONY FE 28-70mm f/2 GM](../../src/lens-data/sony/SonyFE2870mmf2GM.data.ts) - 85.0% trusted (17/20); 85.0% Sellmeier (17/20) - WO 2025/263124 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 | abbe | `Unmatched (printed coordinates; no vendor row at either the d or the e line; nearest e-line rows are 0.0004 or more away)` | Explicit unmatched/proprietary annotation |
| 27A | Element 16 | abbe | `Unmatched (printed coordinates; no vendor row at either the d or the e line; nearest e-line row is HOYA M-TAFD305 at 1.85639, 0.00020 below)` | Explicit unmatched/proprietary annotation |
| 34 | Element 20 | abbe | `Unmatched (printed coordinates; no vendor row at either the d or the e line; nearest e-line row is HOYA M-TAFD305 at 1.85639, 0.00020 below)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-P DX NIKKOR 18-55mm f/3.5-5.6 G VR](../../src/lens-data/nikon/NikonAFPDX1855mmf3556G.data.ts) - 84.6% trusted (11/13); 84.6% Sellmeier (11/13) - US 10,690,896 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | L11 resin aspherical layer | abbe | `Resin layer (patent nd/vd; formulation unresolved)` | No catalog match |
| 20 | L61 plastic asphere | abbe | `Optical plastic (patent nd/vd; polymer identity unresolved)` | No catalog match |

### [NIKON FISHEYE-NIKKOR 6mm f/2.8](../../src/lens-data/nikon/NikonFisheyeNikkor6mmf28.data.ts) - 84.6% trusted (11/13); 84.6% Sellmeier (11/13) - US 3,737,214

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 11 | Source internal filter | constant | `Unmatched (source filter nd=1.51823; Abbe number not published)` | Explicit unmatched/proprietary annotation |
| 15 | Element 7 | abbe | `534554 — crown glass (patent nd=1.53375, νd=55.4; no current HIKARI catalog match)` | No catalog match |

### [CANON 28mm f/2.8](../../src/lens-data/canon/Canon28mmf28LTM.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - US 2,779,239

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (nd 1.6970 / νd 54.7)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA MC PANCOLAR 50mm f/1.8](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaMCPancolar50mmf18.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element III | abbe | `Unmatched (patent nd=1.5995, νd=35.2; no catalog row at these coordinates)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS SONNAR SUPERACHROMAT 250mm f/5.6 (Hasselblad V)](../../src/lens-data/carl-zeiss-oberkochen/ZeissSonnarSuperachromat250mmf56.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - US 3,883,229

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `LaFN8 class (Schott, obsolete, 735416; patent "LaFN 8")` | No catalog match |

### [LEITZ 100mm f/1.3 (US 2,297,452 Design)](../../src/lens-data/leica/LeitzUS2297452.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - US 2,297,452 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.5338 / ν 55.4)` | Explicit unmatched/proprietary annotation |

### [MAMIYA-SEKOR CS 35mm f/2.8](../../src/lens-data/mamiya/MamiyaSekorCS35mmf28.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - JP 1978-066222 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (nd=1.69480, νd=55.5; nearest public 697555 lanthanum-crown family)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD 50mm f/1.7](../../src/lens-data/minolta/Minolta50mmf17MD.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - JP S60-111215 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 10 | Element 6 | abbe | `Unmatched (781446 high-index mid-dispersion glass; no compatible public coefficient row)` | Explicit unmatched/proprietary annotation |

### [MINOLTA SUPER ROKKOR 5cm f/1.8](../../src/lens-data/minolta/MinoltaSuperRokkor5cmf18.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - JP S38-11587 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 4 | abbe | `Unmatched (patent nd 1.5749, νd 39.2; no exact catalog row; supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [PENTAX SMC TAKUMAR 6x7 600mm f/4](../../src/lens-data/pentax/PentaxSMCTakumar6x7600mmf4.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - US 3,502,393

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (512598 crown; no public catalog row)` | Explicit unmatched/proprietary annotation |

### [RUSSAR-21 60mm f/18 (Prototype Design)](../../src/lens-data/unattributed/Russar21.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - US 2,516,724 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (Lenzos L-67; nd=1.6395, vd=43.3; reference wavelength unstated)` | Explicit unmatched/proprietary annotation |

### [SCHACHT TRAVEGON 35mm f/3.5](../../src/lens-data/schacht/SchachtTravegon35mmf35.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - DE 1,020,809 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `Unmatched (nd 1.72019 / νd 50.3)` | Explicit unmatched/proprietary annotation |

### [SCHNEIDER-KREUZNACH SUPER-SYMMAR XL 110mm f/5.6 ASPHERIC](../../src/lens-data/schneider-kreuznach/SchneiderSuperSymmarXL110mmf56.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - US 5,870,234

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (Schott KF9; patent e-line ne=1.52583, ve=51.25 stored as nd/vd)` | Explicit unmatched/proprietary annotation |

### [YONGNUO YN 40mm f/2.8N](../../src/lens-data/yongnuo/YongnuoYN40mmf28N.data.ts) - 83.3% trusted (5/6); 83.3% Sellmeier (5/6) - CN 207216120 U

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 10A | Element 6 | abbe | `Unmatched (nd 1.829, νd 37.1; supplier and partial dispersion unknown)` | Explicit unmatched/proprietary annotation |

### [SIGMA 28mm f/1.8 EX DG ASPHERICAL MACRO](../../src/lens-data/sigma/Sigma28mmf18EXDGAsphericalMacro.data.ts) - 83.3% trusted (10/12); 83.3% Sellmeier (10/12) - JP 2001-330771 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5A | Element 3 resin layer | abbe | `Unmatched (hybrid optical resin; spectrum unpublished)` | Explicit unmatched/proprietary annotation |
| 14 | Element 6 resin layer | abbe | `Unmatched (hybrid optical resin; spectrum unpublished)` | Explicit unmatched/proprietary annotation |

### [VILTROX AF 14mm f/4 AIR](../../src/lens-data/viltrox/ViltroxAF14mmf4Air.data.ts) - 83.3% trusted (10/12); 83.3% Sellmeier (10/12) - CN 121091494 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 17 | Element 10 | abbe | `Unmatched (patent nd=1.78 / vd=25.7; rounded coordinates do not pass catalog guard)` | Explicit unmatched/proprietary annotation |
| 19A | Element 11 | abbe | `Unmatched (nd≈1.64, νd≈23.5)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS ZUIKO DIGITAL ED 7-14mm f/4.0](../../src/lens-data/olympus/OlympusZuikoDigitalED714mmf4.data.ts) - 83.3% trusted (15/18); 83.3% Sellmeier (15/18) - US 7,280,284 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13 | Element 7 | abbe | `Unmatched (patent nd=1.55715, νd=40.90; no catalog equivalent)` | Explicit unmatched/proprietary annotation |
| 16 | Element 9 | abbe | `Unmatched (patent nd=1.71628, νd=54.33; no catalog equivalent)` | Explicit unmatched/proprietary annotation |
| 17 | Element 10 | abbe | `Unmatched (patent nd=1.87753, νd=35.66; no catalog equivalent)` | Explicit unmatched/proprietary annotation |

### [TAMRON AF 28-200mm f/3.8-5.6 Super XR Aspherical [IF] MACRO](../../src/lens-data/tamron/TamronA0328200mmf3856.data.ts) - 83.3% trusted (15/18); 83.3% Sellmeier (15/18) - US 6,437,923 B1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7A | Element 4 resin layer | abbe | `Unmatched (composite-asphere resin; nd=1.53610, νd=41.2)` | Explicit unmatched/proprietary annotation |
| 17A | Element 8 resin layer | abbe | `Unmatched (composite-asphere resin; nd=1.53610, νd=41.2)` | Explicit unmatched/proprietary annotation |
| 29 | Element 13 resin layer | abbe | `Unmatched (composite-asphere resin; nd=1.53610, νd=41.2)` | Explicit unmatched/proprietary annotation |

### [TAMRON AF 28-300mm f/3.5-6.3 XR Di LD Aspherical [IF] MACRO](../../src/lens-data/tamron/TamronA06128300mmf3563.data.ts) - 83.3% trusted (15/18); 83.3% Sellmeier (15/18) - US 2003/0156333 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Bonded Resin Layer at 6A | abbe | `Unmatched (bonded aspheric resin; nd=1.53610, vd=41.2)` | Explicit unmatched/proprietary annotation |
| 16A | Bonded Resin Layer at 16A | abbe | `Unmatched (bonded aspheric resin; nd=1.53610, vd=41.2)` | Explicit unmatched/proprietary annotation |
| 28 | Bonded Resin Layer at 29A | abbe | `Unmatched (bonded aspheric resin; nd=1.53610, vd=41.2)` | Explicit unmatched/proprietary annotation |

### [CANON RF 7-14mm f/2.8-3.5 L FISHEYE STM](../../src/lens-data/canon/CanonRF714mmf2835LFisheyeSTM.data.ts) - 82.4% trusted (14/17); 82.4% Sellmeier (14/17) - JP 2026-024167 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| S6 | E3R | abbe | `Unmatched (nd 1.53344 / νd 52.7)` | Explicit unmatched/proprietary annotation |
| S12 | E7 | abbe | `Unmatched (nd 1.66565 / νd 35.6)` | Explicit unmatched/proprietary annotation |
| S22 | E12R | abbe | `Unmatched (nd 1.53344 / νd 52.7)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON XF 16-50mm f/2.8-4.8 R LM WR](../../src/lens-data/fujifilm/FujifilmFujinonXf1650mmf2848RLMWR.data.ts) - 81.8% trusted (9/11); 81.8% Sellmeier (9/11) - WO 2024/057734 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `Unmatched (nd=1.58510, νd=58.74)` | Explicit unmatched/proprietary annotation |
| 16A | Element 9 | abbe | `Unmatched (nd=1.58510, νd=58.74)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM SUPER EBC FUJINON 7.1-28.4mm f/2-2.8 (Fujifilm X10)](../../src/lens-data/fujifilm/FujifilmX1071284mmf228.data.ts) - 81.8% trusted (9/11); 81.8% Sellmeier (9/11) - US 2014/0133036 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 11A | G3 front asphere | abbe | `Unmatched (nd=1.803603, νd=40.28)` | Explicit unmatched/proprietary annotation |
| 16A | G3 negative asphere | abbe | `Unmatched (nd=1.803603, νd=40.28)` | Explicit unmatched/proprietary annotation |

### [LEICA SUMMILUX 28mm f/1.7 ASPH. (Leica Q, Q2, Q3)](../../src/lens-data/leica/Leica28mmf17.data.ts) - 81.8% trusted (9/11); 81.8% Sellmeier (9/11) - US 2016/0266350 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 12A | Element 6 | abbe | `877370 — high-index lanthanum glass (catalog unresolved; patent nd=1.87722, νd=37.0)` | No catalog match |
| 20A | Element 11 | abbe | `683330 — dense flint (catalog unresolved; patent nd=1.68250, νd=33.0; prior H-ZF52A label rejected)` | No catalog match |

### [NIKON R-UW AF FISHEYE-NIKKOR 13mm f/2.8](../../src/lens-data/nikon/NikonRUWAFNikkor13mmf28.data.ts) - 81.8% trusted (9/11); 81.8% Sellmeier (9/11) - US 5,579,169

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| WTR | element | constant | `(none)` | No glass annotation |
| 7 | G41 positive doublet element | abbe | `Unmatched dense flint (595355)` | Explicit unmatched/proprietary annotation |

### [PANASONIC LEICA DC VARIO-SUMMILUX 4.7-17.7mm f/1.4-2.3 (Panasonic Lumix DMC-LX7; Leica D-Lux 6)](../../src/lens-data/panasonic/LeicaDCVarioSummilux47177mmf1423PanasonicLX7.data.ts) - 81.8% trusted (9/11); 81.8% Sellmeier (9/11) - US 2015/0124127 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 20A | Element 10 | abbe | `684313 — Unmatched exact public catalog identity` | Explicit unmatched/proprietary annotation |
| 22A | Element 11 | abbe | `636239 — Unmatched exact public catalog identity` | Explicit unmatched/proprietary annotation |

### [PENTAX SMC FA 645 35mm f/3.5 AL [IF]](../../src/lens-data/pentax/Pentax645FA35mmf35AL.data.ts) - 81.8% trusted (9/11); 81.8% Sellmeier (9/11) - US 2001/0007512 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 2 synthetic-resin layer | abbe | `Unmatched (synthetic resin; patent nd=1.52700, νd=43.7)` | Explicit unmatched/proprietary annotation |
| 18 | Element 10 | abbe | `Unmatched (barium-crown vicinity; no exact public-catalog match)` | Explicit unmatched/proprietary annotation |

### [CANON RF 20mm f/1.4 L VCM](../../src/lens-data/canon/CanonRF20mmf14LVCM.data.ts) - 81.3% trusted (13/16); 81.3% Sellmeier (13/16) - US 2025/0389929 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 16 | G9 high-partial layer | abbe | `Unmatched (anonymous high-partial medium; nd1.57060, nu d20.08; BR production correlation only; chemistry, cure and supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 17 | G10 | abbe | `Unmatched (anonymous patent medium; H-ZBaF4 rejected by published partial mismatch; supplier, melt and chemistry unspecified)` | Explicit unmatched/proprietary annotation |
| 27 | G16 | abbe | `Unmatched (anonymous patent medium; H-ZBaF4 rejected by published partial mismatch; supplier, melt and chemistry unspecified)` | Explicit unmatched/proprietary annotation |

### [HASSELBLAD XCD 25mm f/2.5 V](../../src/lens-data/hasselblad/HasselbladXcd25mmF25V.data.ts) - 81.3% trusted (13/16); 81.3% Sellmeier (13/16) - US 2024/0329362 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | L3–L4 cement layer | abbe | `Optical cement (patent nd=1.56732, vd=42.8)` | No catalog match |
| 14 | L7–L8 cement layer | abbe | `Optical cement (patent nd=1.56732, vd=42.8)` | No catalog match |
| 25 | L12–L13 cement layer | abbe | `Optical cement (patent nd=1.56732, vd=42.8)` | No catalog match |

### [LAOWA 12mm f/2.8 Zero-D](../../src/lens-data/laowa/Laowa12mmf28ZeroD.data.ts) - 81.3% trusted (13/16); 81.3% Sellmeier (13/16) - CN 205720849 U

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `749547 - high-index crown class (patent nd=1.74916, vd=54.67; unresolved)` | No catalog match |
| 8 | Element 5 | abbe | `835447 - high-index lanthanum class (patent nd=1.83481, vd=44.72; unresolved)` | No catalog match |
| 19 | Element 12 | abbe | `904293 - dense flint class (patent nd=1.90366, vd=29.31; unresolved)` | No catalog match |

### [NIKON AF-S NIKKOR 20mm f/1.8 G ED](../../src/lens-data/nikon/NikonNikkorAFS20mmf18G.data.ts) - 81.3% trusted (13/16); 81.3% Sellmeier (13/16) - JP 2016-021011 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | L12 thin layer (modeled resin) | abbe | `514530 — modeled resin layer; source nd=1.51380/vd=53.0; chemistry and supplier unspecified` | No catalog match |
| 9 | LS cement layer | abbe | `514428 — patent cement layer (nd=1.51400, νd=42.8)` | No catalog match |
| 19 | Rear doublet cement layer | abbe | `514428 — patent cement layer (nd=1.51400, νd=42.8)` | No catalog match |

### [NIKON AI AF ZOOM-NIKKOR 24-120mm f/3.5-5.6 D IF](../../src/lens-data/nikon/NikonAFNikkor24120mmf3556D.data.ts) - 81.3% trusted (13/16); 81.3% Sellmeier (13/16) - US 5,734,508 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 17A | Element 4a — L21 Aspheric Resin | abbe | `Unmatched (hybrid aspheric resin, nd=1.49521, vd=56.3)` | Explicit unmatched/proprietary annotation |
| 18 | Element 4b — L21 Glass Substrate | abbe | `Unmatched (840434 high-index glass)` | Explicit unmatched/proprietary annotation |
| 20 | Element 5 — L22 | abbe | `Unmatched (840434 high-index glass)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS M.ZUIKO DIGITAL ED 12-200mm f/3.5-6.3](../../src/lens-data/olympus/OlympusMZuikoED12200mmf3563.data.ts) - 81.3% trusted (13/16); 81.3% Sellmeier (13/16) - JP 2020-154139 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8A | Element 5 | abbe | `Unmatched (1.80280, 40.55)` | Explicit unmatched/proprietary annotation |
| 16A | Element 9 | abbe | `Unmatched (1.76960, 49.30)` | Explicit unmatched/proprietary annotation |
| 26A | Element 15 | abbe | `Unmatched (1.80280, 40.55)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS M.ZUIKO DIGITAL ED 8-25mm f/4.0 PRO](../../src/lens-data/olympus/OlympusMZuiko825mmf4PRO.data.ts) - 81.3% trusted (13/16); 81.3% Sellmeier (13/16) - WO 2022/137385 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `Unmatched (nd 1.58253 / νd 59.32; moldable crown)` | Explicit unmatched/proprietary annotation |
| 18 | Element 11 | abbe | `Unmatched (nd 1.49650 / νd 81.53; moldable fluorophosphate crown)` | Explicit unmatched/proprietary annotation |
| 23A | Element 14 | abbe | `Unmatched (nd 1.49650 / νd 81.53; moldable fluorophosphate crown)` | Explicit unmatched/proprietary annotation |

### [AGFA COLOR-MAGNOLAR II 100mm f/4.5](../../src/lens-data/agfa/AgfaColorMagnolarII100mmf45.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - GB 775,944

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `Unmatched (540/509 crown-flint-boundary glass; no public catalog match located)` | Explicit unmatched/proprietary annotation |

### [AGFA COLOR-TELINEAR 90mm f/4](../../src/lens-data/agfa/AgfaColorTelinear90mmf4.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - US 2,819,651

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Lens III | abbe | `KzF4 class (Schott-Jena legacy short flint, 570/481)` | No catalog match |

### [CANON FL-F 500mm f/5.6](../../src/lens-data/canon/CanonFLF500mmf56.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - JP S47-8109 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (fluor crown, nd 1.48749 / νd 70.0)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM EBC FUJINON 90mm f/3.5 (Fujica GW690 Professional)](../../src/lens-data/fujifilm/FujifilmFujinon90mmf35GW690.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - JP S54-104335 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.734 / νd 51.3)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/3.5 (US 2,341,385 Design)](../../src/lens-data/kodak/KodakUS2341385.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - US 2,341,385 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8 | Element 5 | abbe | `Unmatched (nD 1.611 / ν 57.2)` | Explicit unmatched/proprietary annotation |

### [LEICA ELMAR-M 135mm f/4](../../src/lens-data/leica/LeicaElmarM135mmf4.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - DE 1,183,707 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (584/414 e-line light-flint class; LF5-adjacent, no exact public catalog match)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD 35mm f/2.8](../../src/lens-data/minolta/MinoltaMD35mmf28.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - US 3,936,153

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (lanthanum crown; printed 1.6583/58.5 recurs in Minolta patents but has no catalog row)` | Explicit unmatched/proprietary annotation |

### [NIKON AI NIKKOR 180mm f/2.8 ED](../../src/lens-data/nikon/NikonAINikkor180mmf28.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - US 4,338,001

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unresolved low-dispersion glass (source 1.50032/81.9; ED class inferred, composition unspecified)` | No catalog match |

### [PANASONIC LUMIX S 26mm f/8](../../src/lens-data/panasonic/PanasonicLumixS26mmF8.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - US 2025/0334777 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8 | Element 4 | abbe | `Unmatched (patent nd=1.69513, vd=24.0; no match in six supplier catalogs)` | Explicit unmatched/proprietary annotation |

### [SAMSUNG 30mm f/2](../../src/lens-data/samsung/Samsung30mmf2.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - US 2010/0149663 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (684316 dense-flint class; vendor unresolved)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER SUPER-DYNAREX 200mm f/4 (Bessamatic)](../../src/lens-data/voigtlander/VoigtlanderSuperDynarex200mmf4.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - US 3,388,956 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element IV | abbe | `Unmatched (758/316 dense flint; no catalog glass within 0.0001 in nd)` | Explicit unmatched/proprietary annotation |

### [WRAY UNILITE 50mm f/2](../../src/lens-data/wray/WrayUnilite50mmf2.data.ts) - 80.0% trusted (4/5); 80.0% Sellmeier (4/5) - US 2,499,264 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (nD 1.613 / V 57.6)` | Explicit unmatched/proprietary annotation |

### [CANON EF-M 15-45mm f/3.5-6.3 IS STM](../../src/lens-data/canon/CanonEFM1545mmf3563ISSTM.data.ts) - 80.0% trusted (8/10); 80.0% Sellmeier (8/10) - JP 2016-118658 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `Unmatched (nd=1.52996, nu_d=55.8; no exact defensible public-catalog identity found)` | Explicit unmatched/proprietary annotation |
| 17A | Element 9 | abbe | `Unmatched (nd=1.52996, nu_d=55.8; no exact defensible public-catalog identity found)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA FLEKTOGON 20mm f/4](../../src/lens-data/carl-zeiss-jena/ZeissFlektogon20mmf4.data.ts) - 80.0% trusted (8/10); 80.0% Sellmeier (8/10) - GB 978,797

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 10 | Element 6 | abbe | `Unmatched (728380; nearest current dense-barium-flint family outside Δn=0.003)` | Explicit unmatched/proprietary annotation |
| 13 | Element 8 | abbe | `Unmatched (678322; nearest SF5/ZF2 coordinate family outside Δn=0.003)` | Explicit unmatched/proprietary annotation |

### [LEICA ELMARIT-TL 18mm f/2.8 ASPH.](../../src/lens-data/leica/LeicaElmaritTL18mmf28.data.ts) - 80.0% trusted (8/10); 80.0% Sellmeier (8/10) - US 2020/0341238 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Bond layer 1 | abbe | `UV-curing resin (not counted as a glass element)` | No catalog match |
| 11 | Bond layer 2 | abbe | `UV-curing resin (not counted as a glass element)` | No catalog match |

### [NIKON IX-NIKKOR 20-60mm f/3.5-5.6](../../src/lens-data/nikon/NikonIXNikkor2060mmf3556.data.ts) - 80.0% trusted (8/10); 80.0% Sellmeier (8/10) - JP H08-334694 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 1 — aspherical resin | abbe | `Unmatched (nd 1.50625 / νd 55.63)` | Explicit unmatched/proprietary annotation |
| 16 | Element 8 | abbe | `Unmatched (nd 1.772789 / νd 49.45)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR Z 28mm f/2.8](../../src/lens-data/nikon/NikonZ28f28.data.ts) - 80.0% trusted (8/10); 80.0% Sellmeier (8/10) - WO 2022/071249 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 12 | Element 6 (resin layer) | abbe | `Resin layer (source coordinate; formulation unspecified)` | No catalog match |
| 14A | Element 7 | abbe | `531557 — source optical material (unmatched; supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [SIGMA MACRO 70mm f/2.8 EX DG](../../src/lens-data/sigma/Sigma70mmf28EXDGMacro.data.ts) - 80.0% trusted (8/10); 80.0% Sellmeier (8/10) - JP 2008-020656 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 11 | Element 6 | abbe | `Unmatched (anomalous-dispersion crown; catalog identity unresolved)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (anomalous-dispersion crown; catalog identity unresolved)` | Explicit unmatched/proprietary annotation |

### [SONY FE 24mm f/2.8 G](../../src/lens-data/sony/SonyFE24mmf28G.data.ts) - 80.0% trusted (8/10); 80.0% Sellmeier (8/10) - JP 2022-030896 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 2 resin layer | abbe | `Proprietary optical resin (patent nd=1.53610, vd=41.21)` | Explicit unmatched/proprietary annotation |
| 12A | Element 6 resin layer | abbe | `Proprietary optical resin (patent nd=1.53610, vd=41.21)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR-QD·C AUTO 15mm f/5.6](../../src/lens-data/nikon/NikonNikkor15mmf56.data.ts) - 80.0% trusted (12/15); 80.0% Sellmeier (12/15) - JP S48-71634 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 11 | Built-in filter | constant | `Unmatched (filter glass; Abbe number not published)` | Explicit unmatched/proprietary annotation |
| 13 | Element L6 | abbe | `Unmatched (841433 lanthanum dense flint coordinate; no coordinate-compatible catalog glass)` | Explicit unmatched/proprietary annotation |
| 25 | Element L13 | abbe | `Unmatched (448672 low-index crown coordinate; no coordinate-compatible catalog glass)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 28-75mm f/2.8 (D)](../../src/lens-data/minolta/MinoltaAF2875mmf28D.data.ts) - 80.0% trusted (16/20); 80.0% Sellmeier (16/20) - JP 2004-101739 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7A | L21 front resin asphere | abbe | `Unidentified thin-layer medium (resin interpretation; nd=1.53610, νd=41.2; chemistry/cure/supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 20A | L32 front resin asphere | abbe | `Unidentified thin-layer medium (resin interpretation; nd=1.53610, νd=41.2; chemistry/cure/supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 31 | L43 rear resin asphere | abbe | `Unidentified thin-layer medium (resin interpretation; nd=1.53610, νd=41.2; chemistry/cure/supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 34 | L44 rear resin asphere | abbe | `Unidentified thin-layer medium (resin interpretation; nd=1.53610, νd=41.2; chemistry/cure/supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [SIGMA APO 50-500mm f/4-6.3 EX RF HSM](../../src/lens-data/sigma/SigmaAPO50500mmf463EXRFHSM.data.ts) - 80.0% trusted (16/20); 80.0% Sellmeier (16/20) - JP 2001-108902 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (nd 1.497, vd 79.3; historical identity unresolved)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (nd 1.497, vd 79.3; historical identity unresolved)` | Explicit unmatched/proprietary annotation |
| 15 | Element 8 | abbe | `Unmatched (nd 1.497, vd 79.3; historical identity unresolved)` | Explicit unmatched/proprietary annotation |
| 17 | Element 9 | abbe | `Unmatched (nd 1.497, vd 79.3; historical identity unresolved)` | Explicit unmatched/proprietary annotation |

### [TAMRON SP AF 28-75mm f/2.8 XR Di LD Aspherical [IF] MACRO](../../src/lens-data/tamron/TamronSPA092875mmf28.data.ts) - 80.0% trusted (16/20); 80.0% Sellmeier (16/20) - US 7,075,731 B1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7A | Element 4 thin layer (modeled resin) | abbe | `Unmatched (hybrid/aspheric layer; nd=1.53610, νd=41.2)` | Explicit unmatched/proprietary annotation |
| 20A | Element 10 thin layer (modeled resin) | abbe | `Unmatched (hybrid/aspheric layer; nd=1.53610, νd=41.2)` | Explicit unmatched/proprietary annotation |
| 31 | Element 15 thin layer (modeled resin) | abbe | `Unmatched (hybrid/aspheric layer; nd=1.53610, νd=41.2)` | Explicit unmatched/proprietary annotation |
| 34 | Element 16 thin layer (modeled resin) | abbe | `Unmatched (hybrid/aspheric layer; nd=1.53610, νd=41.2)` | Explicit unmatched/proprietary annotation |

### [CANON RF 14mm f/1.4 L VCM](../../src/lens-data/canon/CanonRF14mmF14LVCM.data.ts) - 78.9% trusted (15/19); 78.9% Sellmeier (15/19) - US 2026/0235852 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (1.49700 / νd 81.7, UD position in Canon’s drawing)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 (GFn) | abbe | `Unmatched (1.43387 / νd 95.1, fluorite position in Canon’s drawing)` | Explicit unmatched/proprietary annotation |
| 19 | Bonded resin Gp | abbe | `Unmatched (patent resin, chemistry unspecified)` | Explicit unmatched/proprietary annotation |
| 20 | Element 12 | abbe | `Unmatched (1.66565 / νd 35.6, glass grade unspecified)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON XF 18-55mm f/2.8-4 R LM OIS](../../src/lens-data/fujifilm/FujifilmFujinonXf1855mmf284RLMOIS.data.ts) - 78.6% trusted (11/14); 78.6% Sellmeier (11/14) - US 2015/0177500 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6A | Element 4 | abbe | `691530 coordinate class (catalog unresolved)` | No catalog match |
| 11A | Element 6 | abbe | `803404 coordinate class (catalog unresolved)` | No catalog match |
| 19A | Element 11 | abbe | `691530 coordinate class (catalog unresolved)` | No catalog match |

### [CANON FD 35mm f/2 S.S.C. (I)](../../src/lens-data/canon/CanonFD35mmf2.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - US 3,748,022

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 9 | Element 5 | abbe | `774492 — dense lanthanum crown (no catalog equivalent; nd=1.7737, νd=49.2)` | No catalog match |
| 14 | Element 8 | abbe | `774492 — dense lanthanum crown (no catalog equivalent; nd=1.7737, νd=49.2)` | No catalog match |

### [KINOPTIK TEGEA 9.8mm f/1.8](../../src/lens-data/kinoptik/KinoptikTegea98mmf18.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - US 3,037,426

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element L8 | abbe | `Unmatched (nd=1.68129, vd=32.0; dense-flint region)` | Explicit unmatched/proprietary annotation |
| 4 | Element L9 | abbe | `Unmatched (nd=1.67400, vd=56.0)` | Explicit unmatched/proprietary annotation |

### [LEICA SUPER-ANGULON 21mm f/4](../../src/lens-data/leica/LeicaSuperAngulon21mmf4.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - DE 1,107,416 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.6583 / νd 57.49)` | Explicit unmatched/proprietary annotation |
| 11 | Element 8 | abbe | `Unmatched (nd 1.53375 / νd 55.37)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 28mm f/2](../../src/lens-data/minolta/MinoltaAF28mmf2.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - US 4,258,985

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 9 | Element 6 | abbe | `750504 - dense lanthanum crown class (catalog unresolved)` | No catalog match |
| 13 | Element 8 | abbe | `773501 - lanthanum flint (catalog unresolved)` | No catalog match |

### [MINOLTA AF 80-200mm f/4.5-5.6](../../src/lens-data/minolta/MinoltaAF80200mmf4556.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - JP H01-223410 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | L3 | abbe | `Unmatched (nd 1.75450 / νd 51.57)` | Explicit unmatched/proprietary annotation |
| 17 | L9 | abbe | `Unmatched (nd 1.75450 / νd 51.57)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 58mm f/1.4 G (Prototype Design)](../../src/lens-data/nikon/Nikon58f14GDesignCandidate.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - JP 2013-019993 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1A | Element 1 | abbe | `Unidentified glass (nd 1.74443, vd 49.53)` | Explicit unmatched/proprietary annotation |
| 14 | Element 9 | abbe | `Unidentified glass (same source coordinates as La)` | Explicit unmatched/proprietary annotation |

### [NIKON FISHEYE-NIKKOR Auto 16mm f/3.5](../../src/lens-data/nikon/NikonFisheyeNikkorAuto16mmf35.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - US 3,734,600

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8 | Built-in Filter | constant | `Unmatched (nd 1.51823 / νd unpublished)` | Explicit unmatched/proprietary annotation |
| 10 | Element 5 | abbe | `Unmatched (nd 1.52682 / νd 51.1)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS M.ZUIKO DIGITAL ED 14-42mm f/3.5-5.6](../../src/lens-data/olympus/OlympusMZuikoDigitalED1442mmf3556.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - JP 2010-186010 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `Unmatched (optical plastic, printed nd 1.52542 / νd 55.78; polymer unpublished)` | Explicit unmatched/proprietary annotation |
| 17A | Element 9 | abbe | `Unmatched (optical plastic, printed nd 1.52542 / νd 55.78; polymer unpublished)` | Explicit unmatched/proprietary annotation |

### [PENTAX SUPER-TAKUMAR 24mm f/3.5](../../src/lens-data/pentax/PentaxSuperTakumar24mmf35.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - US 3,545,845

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (nd 1.83630 / νd 30.4)` | Explicit unmatched/proprietary annotation |
| 14 | Element 8 | abbe | `Unmatched (nd 1.58487 / νd 53.0)` | Explicit unmatched/proprietary annotation |

### [SAMYANG AF 18mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF18mmf28.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - WO 2021/246545 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | L21 molded asphere | abbe | `Unmatched crown (514/637, PGM/BK7-family)` | Explicit unmatched/proprietary annotation |
| 15A | L81 rear asphere | abbe | `Unmatched lanthanum flint (770/493)` | Explicit unmatched/proprietary annotation |

### [SAMYANG AF 50mm f/1.4 FE](../../src/lens-data/samyang/SamyangAF50mmf14FE.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5A | Element 3 | abbe | `Unmatched (684313 class; catalog identity unresolved)` | Explicit unmatched/proprietary annotation |
| 13A | Element 7 | abbe | `Unmatched (684313 class; catalog identity unresolved)` | Explicit unmatched/proprietary annotation |

### [SONY E 30mm f/3.5 Macro](../../src/lens-data/sony/SonySEL30mmf35.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - JP 2012-159613 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | L111 resin asphere | abbe | `UV-curable optical resin (patent-listed nd/vd)` | No catalog match |
| 13 | L121 resin asphere | abbe | `UV-curable optical resin (patent-listed nd/vd)` | No catalog match |

### [YONGNUO YN 35mm f/2 S DF DSM](../../src/lens-data/yongnuo/YongnuoYN35mmf2SDFDSM.data.ts) - 77.8% trusted (7/9); 77.8% Sellmeier (7/9) - CN 113126266 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (patent nd 1.9014, νd 31.64)` | Explicit unmatched/proprietary annotation |
| 16A | Element 8 | abbe | `Unmatched (patent nd 1.79, νd 45.0)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 35-105mm f/3.5-4.5 New (v2)](../../src/lens-data/minolta/MinoltaAF35105mmf3545v2.data.ts) - 76.9% trusted (10/13); 76.9% Sellmeier (10/13) - US 4,871,239

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 17 | Element 10 | abbe | `807316 - high-index dense flint class (unresolved)` | No catalog match |
| 21A | Element 12 | abbe | `518523 - thin hybrid aspheric layer (unresolved)` | No catalog match |
| 22 | Element 13 | abbe | `805410 - dense lanthanum-flint / LASF-class glass (unresolved)` | No catalog match |

### [NIKON AF NIKKOR 18mm f/2.8 D](../../src/lens-data/nikon/NikonAFNikkor18mmf28D.data.ts) - 76.9% trusted (10/13); 76.9% Sellmeier (10/13) - WO 2021/039813 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | L1 | abbe | `Unmatched (nd 1.84042 / νd 43.34)` | Explicit unmatched/proprietary annotation |
| 7 | L4 | abbe | `Unmatched (nd 1.62731 / νd 59.30)` | Explicit unmatched/proprietary annotation |
| 12 | L7 | abbe | `Unmatched (nd 1.69911 / νd 27.83)` | Explicit unmatched/proprietary annotation |

### [LAOWA 15mm f/4.5 Zero-D Shift](../../src/lens-data/laowa/Laowa15mmf45ZeroDShift.data.ts) - 76.5% trusted (13/17); 76.5% Sellmeier (13/17) - CN 110955036 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (native nd=1.90000, vd=43.00; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (native nd=1.90000, vd=43.00; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 25 | Element 15 | abbe | `Unmatched (native nd=1.90366, vd=28.00; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 28 | Element 17 | abbe | `Unmatched (native nd=1.80781, vd=40.97; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |

### [SONY FE 16-35mm f/2.8 GM](../../src/lens-data/sony/SonyFE1635mmF28GM.data.ts) - 76.5% trusted (13/17); 76.5% Sellmeier (13/17) - WO 2018/139160 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 2 resin layer | abbe | `Unmatched (UV-cured resin layer of hybrid asphere, nd 1.5342 / νd 41.7)` | Explicit unmatched/proprietary annotation |
| 8 | Element 4 | abbe | `Unmatched (dense titanium flint, nd 1.912366 / νd 21.9; nearest catalog row outside runtime window)` | Explicit unmatched/proprietary annotation |
| 12 | Element 6 | abbe | `Unmatched (lanthanum flint, nd 1.834287 / νd 39.1)` | Explicit unmatched/proprietary annotation |
| 23 | Element 12 | abbe | `Unmatched (lanthanum dense flint, nd 1.901747 / νd 34.6)` | Explicit unmatched/proprietary annotation |

### [BAUSCH & LOMB 100mm f/5.6 (US 2,390,387 Design)](../../src/lens-data/bausch-lomb/BauschLombUS2390387.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 2,390,387 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.5170 / ν 64.5)` | Explicit unmatched/proprietary annotation |

### [BOOTH 300mm f/8 (US 1,156,743 Design)](../../src/lens-data/unattributed/BoothUS1156743.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 1,156,743 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | constant | `Unmatched (nD 1.6259, nF 1.6381, nG′ 1.6485)` | Explicit unmatched/proprietary annotation |

### [C. P. GOERZ DOGMAR 10cm f/4.5](../../src/lens-data/goerz/CPGoerzDogmar10cmf45.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 1,108,307 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (nD 1.54820 / V 46.1447811)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA 100mm f/6.3 (US 2,239,538 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS2239538.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 2,239,538 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.60801 / ν 45.0)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA TESSAR 100mm f/3.5 (US 1,741,947 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTessarUS1741947.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 1,741,947 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (nD 1.52648 / ν 51.4)` | Explicit unmatched/proprietary annotation |

### [COOKE AVIAR 8¼ in f/4.5](../../src/lens-data/cooke/CookeAviar825inf45.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - GB 113,590 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element II | abbe | `Unmatched (nD 1.5682 / V 43.4)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/2 (US 2,500,046 Design)](../../src/lens-data/kodak/KodakUS2500046.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 2,500,046 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (nD 1.617 / ν 38.5)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/3.5 (US 2,343,629 Design)](../../src/lens-data/kodak/KodakUS2343629.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 2,343,629 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.611 / ν 57.2)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/3.8 (US 2,231,699 Design)](../../src/lens-data/kodak/KodakUS2231699.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 2,231,699 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element IV | abbe | `Unmatched (nD 1.639 / V 55.5)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/4.5 (US 2,346,086 Design)](../../src/lens-data/kodak/KodakUS2346086.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 2,346,086 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element 4 | abbe | `Unmatched (nD 1.744 / ν 45.8)` | Explicit unmatched/proprietary annotation |

### [KONICA HEXANON 38mm f/2.8 (Konica C35)](../../src/lens-data/konica/KonicaHexanon38mmf28.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 3,615,126

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element 4 | abbe | `Unmatched (high-index dense flint, 831/265)` | Explicit unmatched/proprietary annotation |

### [LEITZ TELYT 200mm f/4 (Visoflex)](../../src/lens-data/leica/LeicaTelyt200mmf4.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - DE 1 096 057 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (LaF8-class lanthanum flint; historical OHARA LAF8 / Schott LaFN8 coordinates, no current catalog match)` | Explicit unmatched/proprietary annotation |

### [MEYER OPTIK GÖRLITZ ORESTEGOR 500mm f/5.6](../../src/lens-data/meyer-optik-goerlitz/MeyerOptikGorlitz500mmf56Orestegor.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - DE 1 980 417

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (510619 crown-class coordinate; supplier unresolved)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD TELE ROKKOR 135mm f/2.8](../../src/lens-data/minolta/Minolta135mmf28MDTeleRokkor.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - JP S51-62037 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 4 | abbe | `Unmatched (patent nd=1.73300, νd=28.2)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS LENS 35mm f/2.8 (Olympus μ[mju:]-II)](../../src/lens-data/olympus/OlympusMjuII35mmf28.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - JP 3610160 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 4 | abbe | `Unmatched (COP resin, Zeonex type; nd 1.52542 / νd 55.78)` | Explicit unmatched/proprietary annotation |

### [SCHACHT TRAVENAR 90mm f/2.8](../../src/lens-data/schacht/SchachtTravenar90mmf28.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 2,721,501

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Cemented positive lens | abbe | `Unmatched (nd=1.56536, nu_d=55.8; nearest BAK4/BAL14 family outside delta-n=0.003)` | Explicit unmatched/proprietary annotation |

### [SCHNEIDER-KREUZNACH XENAR 100mm f/3.5 (US 2,812,689 Design)](../../src/lens-data/schneider-kreuznach/SchneiderXenarUS2812689.data.ts) - 75.0% trusted (3/4); 75.0% Sellmeier (3/4) - US 2,812,689 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (nd 1.62364 / ν 36.7)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS BIOGON 21mm f/4.5](../../src/lens-data/carl-zeiss-oberkochen/ZeissBiogon21mmf45.data.ts) - 75.0% trusted (6/8); 75.0% Sellmeier (6/8) - US 2,721,499

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8 | Element 5 | abbe | `570575 — BaK-type barium crown (no exact catalog match)` | No catalog match |
| 9 | Element 6 | abbe | `625533 — SSK-type dense crown (no exact catalog match)` | No catalog match |

### [COOKE SERIES XV 12¼ in f/6.8](../../src/lens-data/cooke/CookeSeriesXV1225inf68.data.ts) - 75.0% trusted (6/8); 75.0% Sellmeier (6/8) - GB 376,044 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `Unmatched (nD 1.6437 / V 48.3, not yet in Chance's catalogue)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | abbe | `Unmatched (nD 1.6437 / V 48.3, not yet in Chance's catalogue)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON 95mm f/1.3 (US 2,718,174 Design)](../../src/lens-data/fujifilm/FujifilmFujinonUS2718174.data.ts) - 75.0% trusted (6/8); 75.0% Sellmeier (6/8) - US 2,718,174 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8 | Element 6 | abbe | `Unmatched (nd 1.6738 / νd 47.0)` | Explicit unmatched/proprietary annotation |
| 9 | Element 7 | abbe | `Unmatched (nd 1.6480 / νd 47.8)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 24mm f/2.8](../../src/lens-data/minolta/MinoltaAF24mmf28.data.ts) - 75.0% trusted (6/8); 75.0% Sellmeier (6/8) - US 4,759,619

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 13 | Element 7 | abbe | `Unmatched (patent nd 1.62135, νd 61.28; no catalog row at these coordinates)` | Explicit unmatched/proprietary annotation |
| 15 | Element 8 | abbe | `Unmatched (patent nd 1.65830, νd 58.52; no catalog row at these coordinates)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 400mm f/4.5 APO G](../../src/lens-data/minolta/MinoltaAF400mmf45APOG.data.ts) - 75.0% trusted (6/8); 75.0% Sellmeier (6/8) - JP 1996-327896 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (493836 Minolta AD/ED fluorophosphate; no compatible public coefficient row)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (493836 Minolta AD/ED fluorophosphate; no compatible public coefficient row)` | Explicit unmatched/proprietary annotation |

### [NIKON AI NIKKOR 35mm f/2](../../src/lens-data/nikon/NikonAINikkor35mmf2.data.ts) - 75.0% trusted (6/8); 75.0% Sellmeier (6/8) - US 3,507,558

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 9 | Element 6 | abbe | `Legacy 744/494 lanthanum-flint class (exact melt uncertain)` | No catalog match |
| 11 | Element 7 | abbe | `Legacy 767/462 dense lanthanum-flint class (exact melt uncertain)` | No catalog match |

### [NIKON NIKKOR Z 40mm f/2](../../src/lens-data/nikon/NikonNikkorZ40mmf2.data.ts) - 75.0% trusted (6/8); 75.0% Sellmeier (6/8) - JP 2021-189351 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 4 (resin) | abbe | `Unmatched (patent resin layer; chemistry and supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 11A | Element 6 (resin) | abbe | `Unmatched (patent resin layer; chemistry and supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [OLYMPUS M.ZUIKO DIGITAL 14-42mm f/3.5-5.6 II R](../../src/lens-data/olympus/OlympusMZuiko1442mmf3556II.data.ts) - 75.0% trusted (6/8); 75.0% Sellmeier (6/8) - US 8,994,842 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `Unmatched (moldable crown, 525/558 class)` | Explicit unmatched/proprietary annotation |
| 13A | Element 7 | abbe | `Unmatched (moldable crown, 531/557 class)` | Explicit unmatched/proprietary annotation |

### [VIVITAR SERIES 1 450mm f/4.5 VMC ASPHERICAL MIRROR](../../src/lens-data/vivitar/VivitarSeries1450mmf45.data.ts) - 75.0% trusted (6/8); 75.0% Sellmeier (6/8) - US 4,523,816

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1A | Aspheric corrector | abbe | `PMMA (methyl methacrylate; historical attribution, not catalog glass)` | No catalog match |
| 7 | G2 doublet 1 rear | abbe | `Unmatched (dense flint 728/261; no official HOYA or SUMITA catalog match)` | Explicit unmatched/proprietary annotation |

### [HASSELBLAD XCD 90mm f/2.5 V](../../src/lens-data/hasselblad/HasselbladXCD90mmf25V.data.ts) - 75.0% trusted (9/12); 75.0% Sellmeier (9/12) - JP 2022-099402 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | element | constant | `(none)` | No glass annotation |
| 10 | element | constant | `(none)` | No glass annotation |
| 14 | element | constant | `(none)` | No glass annotation |

### [LAOWA 180mm f/4.5 1.5× Ultra Macro APO](../../src/lens-data/laowa/Laowa180mmf45UltraMacroAPO.data.ts) - 75.0% trusted (9/12); 75.0% Sellmeier (9/12) - CN 120276109 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (crown, native 1.6180/68.00)` | Explicit unmatched/proprietary annotation |
| 14 | Element 8 | abbe | `Unmatched (high-index crown, native 1.8830/45.80)` | Explicit unmatched/proprietary annotation |
| 19 | Element 11 | abbe | `Unmatched (crown, native 1.7292/58.67)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MC ZOOM ROKKOR-X 40-80mm f/2.8](../../src/lens-data/minolta/Minolta4080mmf28MCZoomRokkorX.data.ts) - 75.0% trusted (9/12); 75.0% Sellmeier (9/12) - US 4,231,636

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 4 | abbe | `Unmatched (nd 1.6783 / νd 49.1)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (nd 1.6935 / νd 51.7)` | Explicit unmatched/proprietary annotation |
| 21 | Element 11 | abbe | `Unmatched (nd 1.7569 / νd 29.7)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD ZOOM 75-150mm f/4](../../src/lens-data/minolta/Minolta75150mmf40MDZoom.data.ts) - 75.0% trusted (9/12); 75.0% Sellmeier (9/12) - JP S56-150717 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| r7 | Element 5 | abbe | `Unmatched (621613 dense crown; no public catalog glass at this coordinate, nearest SK16 class at Δnd −0.0009, Δνd −1.0)` | Explicit unmatched/proprietary annotation |
| r9 | Element 6 | abbe | `Unmatched (750501 lanthanum crown/flint boundary; no public catalog glass at this coordinate)` | Explicit unmatched/proprietary annotation |
| rb | Element 10 | abbe | `Unmatched (807316 lanthanum dense flint; coordinate of discontinued Schott LaSF8, no public dispersion coefficients)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR Z 24-50mm f/4-6.3](../../src/lens-data/nikon/NikonNikkorZ2450mmf463.data.ts) - 75.0% trusted (9/12); 75.0% Sellmeier (9/12) - JP 2021-189377 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `COP resin (ZEONEX-type)` | No catalog match |
| 10 | Cement | abbe | `UV-cure adhesive` | No catalog match |
| 20A | Element 10 | abbe | `COP resin (ZEONEX-type)` | No catalog match |

### [SIGMA 24mm f/1.8 EX DG ASPHERICAL MACRO](../../src/lens-data/sigma/Sigma24mmf18EXDGAsphericalMacro.data.ts) - 75.0% trusted (9/12); 75.0% Sellmeier (9/12) - JP 2001-330771 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5A | Element 3 resin layer | abbe | `Unmatched (hybrid optical resin; spectrum unpublished)` | Explicit unmatched/proprietary annotation |
| 14 | Element 6 resin layer | abbe | `Unmatched (hybrid optical resin; spectrum unpublished)` | Explicit unmatched/proprietary annotation |
| 21 | Element 10 | abbe | `Unmatched (native 1.60625/63.1; no compatible catalog coordinate)` | Explicit unmatched/proprietary annotation |

### [CANON TS-E 24mm f/3.5 L II](../../src/lens-data/canon/CanonTSE24mmf35LII.data.ts) - 75.0% trusted (12/16); 75.0% Sellmeier (12/16) - US 2010/0208366 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 11 | Element 7 | abbe | `772361 — source coordinate; no compatible curve in checked vendor catalogs; historical supplier unresolved` | No catalog match |
| 15 | Element 9 | abbe | `678314 — source coordinate; no compatible curve in checked vendor catalogs; historical supplier unresolved` | No catalog match |
| 18 | Element 11 | abbe | `554522 — source coordinate; no compatible curve in checked vendor catalogs; historical supplier unresolved` | No catalog match |
| 19 | Element 12 | abbe | `842372 — source coordinate; no compatible curve in checked vendor catalogs; historical supplier unresolved` | No catalog match |

### [NIKON AF-P DX NIKKOR 10-20mm f/4.5-5.6 G VR](../../src/lens-data/nikon/NikonAFPDX1020mmf4556G.data.ts) - 75.0% trusted (12/16); 75.0% Sellmeier (12/16) - WO 2021/039813 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | L11 resin layer | abbe | `Resin layer (patent nd/vd; formulation unresolved)` | No catalog match |
| 4A | L12 resin layer | abbe | `Resin layer (patent nd/vd; formulation unresolved)` | No catalog match |
| 7 | L13 | abbe | `683548 - patent-specified glass (theta_gF=0.5501; unresolved)` | No catalog match |
| 25 | L41 | abbe | `531559 - patent-specified crown-like glass (theta_gF=0.5684; unresolved)` | No catalog match |

### [NIKON AI ZOOM-NIKKOR 360-1200mm f/11 ED](../../src/lens-data/nikon/NikonAIZoomNikkor3601200mmf11ED.data.ts) - 75.0% trusted (15/20); 75.0% Sellmeier (15/20) - US 3,743,384

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Front ED-type singlet | abbe | `Unresolved special low-dispersion medium (source 1.48606/81.5; composition and spectral anomaly unestablished)` | No catalog match |
| 3 | Front triplet positive | abbe | `Unresolved special low-dispersion medium (source 1.48606/81.5; composition and spectral anomaly unestablished)` | No catalog match |
| 11 | Hyperchromatic doublet negative | abbe | `Unresolved special low-dispersion medium (source 1.48606/81.5; composition and spectral anomaly unestablished)` | No catalog match |
| 19 | Compensator second doublet positive | abbe | `Unresolved special low-dispersion medium (source 1.48606/81.5; composition and spectral anomaly unestablished)` | No catalog match |
| 24 | Relay triplet positive | abbe | `Unresolved special low-dispersion medium (source 1.48606/81.5; composition and spectral anomaly unestablished)` | No catalog match |

### [LAOWA 105mm f/2 Smooth Trans Focus (STF)](../../src/lens-data/laowa/Laowa105mmf2STF.data.ts) - 72.7% trusted (8/11); 72.7% Sellmeier (8/11) - CN 104991330 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (flint; source nd 1.69449, vd 29.84)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (crown; source nd 1.55102, vd 66.41)` | Explicit unmatched/proprietary annotation |
| 15 | Element 8 (A) | abbe | `Unmatched (neutral-gray apodization glass; source nd 1.50400, vd 63.00)` | Explicit unmatched/proprietary annotation |

### [NIKON ZOOM-NIKKOR 28-45mm f/4.5](../../src/lens-data/nikon/NikonZoomNikkor2845mmf45.data.ts) - 72.7% trusted (8/11); 72.7% Sellmeier (8/11) - US 3,771,853 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `Unmatched 446672 — low-index crown (supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched 841433 — high-index crown (supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 15 | Element 10 | abbe | `Unmatched 841433 — high-index crown (supplier unresolved)` | Explicit unmatched/proprietary annotation |

### [VILTROX AF 50mm f/1.8 FE](../../src/lens-data/viltrox/ViltroxAF50mmf18FE.data.ts) - 72.7% trusted (8/11); 72.7% Sellmeier (8/11) - CN 211955966 U

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 (L11) | abbe | `Unmatched (nearest 626357 flint family; patent nd≈1.63, νd≈35.7)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 (L14) | abbe | `Unmatched (nearest 847238 dense-flint family; patent nd≈1.85, νd≈23.8)` | Explicit unmatched/proprietary annotation |
| 19 | Element 10 (L41) | abbe | `Unmatched (nd≈1.51, νd≈81.4 low-dispersion crown)` | Explicit unmatched/proprietary annotation |

### [NIKON ZOOM-NIKKOR ED 180-600mm f/8](../../src/lens-data/nikon/NikonZoomNikkorED180600mmf8.data.ts) - 72.2% trusted (13/18); 72.2% Sellmeier (13/18) - US 3,743,384

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (nd 1.48606 / νd 81.5)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (nd 1.59507 / νd 35.6)` | Explicit unmatched/proprietary annotation |
| 22 | Element 14 | abbe | `Unmatched (nd 1.48606 / νd 81.5)` | Explicit unmatched/proprietary annotation |
| 27 | Element 17 | abbe | `Unmatched (nd 1.76684 / νd 46.6)` | Explicit unmatched/proprietary annotation |
| 28 | Element 18 | abbe | `Unmatched (nd 1.59507 / νd 35.6)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS CONTAREX PLANAR 55mm f/1.4](../../src/lens-data/carl-zeiss-oberkochen/CarlZeissContarexPlanar55mmf14.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - DE 1,170,157 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 5 | abbe | `LaF10 (Schott 784438)` | No catalog match |
| 9 | Element 6 | abbe | `LaF10 (Schott 784438)` | No catalog match |

### [CARL ZEISS JENA 100mm f/2 (DE 700,699 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaDE700699.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - DE 700,699 C

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 4 | abbe | `Unmatched (nd 1.6883 / νd 31.2)` | Explicit unmatched/proprietary annotation |
| 9 | Element 7 | abbe | `Unmatched (nd 1.6689 / νd 48.8)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINON 18.5mm f/2.8 (Fujifilm X70)](../../src/lens-data/fujifilm/FujifilmX7018mmf28.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - US 2017/0075089 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8A | Element 5 | abbe | `Unmatched (moldable crown, nd = 1.56867, νd = 58.50)` | Explicit unmatched/proprietary annotation |
| 10A | Element 6 | abbe | `Unmatched (moldable flint, nd = 1.68201, νd = 31.43)` | Explicit unmatched/proprietary annotation |

### [KINOPTIK SUPER-TEGEA 1.9mm f/1.9 FISHEYE](../../src/lens-data/kinoptik/KinoptikSuperTegea19mmf19Fisheye.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - US 3,037,426

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element L18 | abbe | `Unmatched (681320-class; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 9 | Element L20 | abbe | `Unmatched (733284-class; supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [LEICA ELMARIT-R 35mm f/2.8](../../src/lens-data/leica/LeicaElmaritR35mmf28.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - FR 1,471,493

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element 4 | abbe | `Unmatched (SK16-class patent e-line value; no verified d-line catalog identity)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (dense flint; no confident public catalog match; patent n_e)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 50mm f/2.8 Macro](../../src/lens-data/minolta/MinoltaAF50mmf28Macro.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - JP S59-228220 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 4 | abbe | `Unmatched (patent nd 1.67339, νd 29.25; no catalog row at these coordinates)` | Explicit unmatched/proprietary annotation |
| 12 | Element 7 | abbe | `Unmatched (PMMA-type acrylic, which the patent permits for this element; nd 1.49140, νd 57.82)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF ZOOM 35-70mm f/4](../../src/lens-data/minolta/MinoltaAF3570mmf4.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - US 4,560,253

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Component I-2 resin layer | abbe | `UV-curing acrylic resin (patent thin transparent layer)` | No catalog match |
| 9 | Component II-3 | abbe | `750251 - dense/fluor flint (catalog unresolved)` | No catalog match |

### [MINOLTA MD ROKKOR 50mm f/1.4](../../src/lens-data/minolta/MinoltaRokkor50mmf14MD.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - US 4,182,550

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `789457 - high-index lanthanum flint (catalog unresolved)` | No catalog match |
| 10 | Element 6 | abbe | `Unmatched (781445 patent coordinate; vendor unresolved)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR 28mm f/2.8 (Nikon 28Ti)](../../src/lens-data/nikon/Nikon28Ti28mmf28.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - US 5,528,428

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `840433 - lanthanum flint (catalog unresolved; patent nd=1.84042, vd=43.3)` | No catalog match |
| 7 | Element 5 | abbe | `617308 - high-dispersion flint (catalog unresolved; patent nd=1.61750, vd=30.8)` | No catalog match |

### [NIKON NIKKOR-SW 75mm f/4.5](../../src/lens-data/nikon/NikonNikkorSW75mmf45.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - JP S53-57028 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `672388 — dense-flint/lanthanum coordinate class (vendor unresolved)` | No catalog match |
| 5 | Element 4 | abbe | `520701 — low-index high-Abbe crown coordinate class (vendor unresolved)` | No catalog match |

### [PANASONIC LUMIX G 14mm f/2.5 II ASPH.](../../src/lens-data/panasonic/PanasonicG14mmf25II.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - US 2013/0148006 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8 | Adhesive layer | abbe | `UV-curing optical cement (patent-listed nd=1.56732, νd=42.8)` | No catalog match |
| 13 | Element 6 | abbe | `Unmatched dense flint (684/313; nearest S-TIM28 / M-FD80 class is 689/311)` | Explicit unmatched/proprietary annotation |

### [SAMSUNG 45mm f/1.8](../../src/lens-data/samsung/Samsung45mmf18.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7) - US 2013/0314588 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (874287; nd=1.87387, νd=28.7)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (765249; nd=1.76495, νd=24.9)` | Explicit unmatched/proprietary annotation |

### [SAMYANG AF 35mm f/2.8 FE](../../src/lens-data/samyang/SamyangAF35mmf28FE.data.ts) - 71.4% trusted (5/7); 71.4% Sellmeier (5/7)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `Unmatched (printed coordinates; nearest e-line row is the 773496 class at 1.77621; no vendor row at either line)` | Explicit unmatched/proprietary annotation |
| 13A | Element 7 | abbe | `Unmatched (printed coordinates; nearest e-line row is the 689312 class at 1.69415; no vendor row at either line)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 100-400mm f/4.5-6.7 APO](../../src/lens-data/minolta/MinoltaAF100400mmf4567APO.data.ts) - 71.4% trusted (10/14); 71.4% Sellmeier (10/14) - JP H08-086961 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (493836 Minolta AD/ED fluorophosphate; no compatible public coefficient row)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (493836 Minolta AD/ED fluorophosphate; no compatible public coefficient row)` | Explicit unmatched/proprietary annotation |
| 21 | Element 12 | abbe | `Unmatched (nd 1.75450, νd 51.57)` | Explicit unmatched/proprietary annotation |
| 23 | Element 13 | abbe | `Unmatched (nd 1.67339, νd 29.25)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 180-400mm f/4 E TC1.4 FL ED VR](../../src/lens-data/nikon/NikonAFSNikkor180400mmf4ETC14.data.ts) - 71.4% trusted (20/28); 71.4% Sellmeier (20/28) - WO 2019/131993 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 20 | Element L23 | abbe | `804238 very-dense flint class (catalog unresolved)` | No catalog match |
| 35 | Element L43 | abbe | `815233 dense flint class (catalog unresolved)` | No catalog match |
| 36 | Element L44 | abbe | `633315 flint class (catalog unresolved)` | No catalog match |
| 38 | Element L45 | abbe | `726548 lanthanum crown class (catalog unresolved)` | No catalog match |
| 42 | Element L47 | abbe | `690570 crown class (catalog unresolved)` | No catalog match |
| 44 | Element L48 | abbe | `819287 dense flint class (catalog unresolved)` | No catalog match |
| 47 | Element L49 | abbe | `806418 lanthanum flint class (catalog unresolved)` | No catalog match |
| 48 | Element L410 | abbe | `627376 flint class (catalog unresolved)` | No catalog match |

### [FUJIFILM FUJINON XF 60mm f/2.4 R Macro](../../src/lens-data/fujifilm/FujifilmXF60mmf24R.data.ts) - 70.0% trusted (7/10); 70.0% Sellmeier (7/10) - US 2014/0247506 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element 4 | abbe | `667311 - dense flint (patent nd=1.66680, vd=31.1; no exact public catalog match)` | No catalog match |
| 9 | Element 5 | abbe | `Unmatched (patent nd=1.51742, listed vd=48.8; Table 17 implies vd~52.4; no resolver-safe catalog match)` | Explicit unmatched/proprietary annotation |
| 12A | Element 7 | abbe | `803404 - PGM lanthanum heavy flint (patent nd=1.80348, vd=40.4; no exact public catalog match)` | No catalog match |

### [MINOLTA MC FISH-EYE ROKKOR-OK 16mm f/2.8](../../src/lens-data/minolta/MinoltaMCFishEyeRokkorOK16mmf28.data.ts) - 70.0% trusted (7/10); 70.0% Sellmeier (7/10) - US 3,589,798

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 9 | Element G5 | abbe | `Unmatched (733282 dense flint; no compatible public coefficient row)` | Explicit unmatched/proprietary annotation |
| 14 | Element G8 | abbe | `Unmatched (733282 dense flint; no compatible public coefficient row)` | Explicit unmatched/proprietary annotation |
| 17 | Element G9 | abbe | `Unmatched (740375 high-index flint; no compatible public coefficient row)` | Explicit unmatched/proprietary annotation |

### [YONGNUO YN 16mm f/1.8 S DA DSM](../../src/lens-data/yongnuo/YongnuoYN16mmf18SDADSM.data.ts) - 70.0% trusted (7/10); 70.0% Sellmeier (7/10) - CN 214795390 U

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 4 | abbe | `Unmatched (patent nd 1.900696 / νd 37.05; no exact catalog row)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (patent nd 1.437 / νd 90.70; no exact catalog row)` | Explicit unmatched/proprietary annotation |
| 14A | Element 8 | abbe | `Unmatched (patent nd 1.726 / νd 54; no exact catalog row)` | Explicit unmatched/proprietary annotation |

### [LAOWA 90mm f/2.8 2× Ultra Macro APO](../../src/lens-data/laowa/Laowa90mmf28UltraMacroAPO.data.ts) - 69.2% trusted (9/13); 69.2% Sellmeier (9/13) - CN 116520542 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (native nd=1.88403, vd=43.00; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 | abbe | `Unmatched (native nd=1.88300, vd=43.00; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |
| 19 | Element 11 | abbe | `Unmatched (native nd=1.89786, vd=29.88; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |
| 21 | Element 12 | abbe | `Unmatched (native nd=1.83967, vd=43.30; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |

### [LAOWA ARGUS 45mm f/0.95 FF](../../src/lens-data/laowa/LaowaArgus45mmf095FF.data.ts) - 69.2% trusted (9/13); 69.2% Sellmeier (9/13) - CN 112285890 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 8 | Element 5 | abbe | `Unmatched (nd 1.69660, vd 28.87; no close catalog match)` | Explicit unmatched/proprietary annotation |
| 11 | Element 6 | abbe | `Unmatched (nd 1.64465, vd 33.02; no close catalog match)` | Explicit unmatched/proprietary annotation |
| 12 | Element 7 | abbe | `Unmatched (nd 1.83098, vd 46.00; no close catalog match)` | Explicit unmatched/proprietary annotation |
| 20 | Element 12 | abbe | `Unmatched (nd 1.64079, vd 33.41; no close catalog match)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD ZOOM 24-50mm f/4](../../src/lens-data/minolta/Minolta2450mmf4MDZoom.data.ts) - 69.2% trusted (9/13); 69.2% Sellmeier (9/13) - US 4,147,410

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (600644 phosphate-crown class; nearest current catalog coordinates sit at Δnd +0.003, outside the runtime window)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (711433 lanthanum-flint class; nearest catalog coordinate is HOYA LAFL4 at Δnd +0.0021, outside the relabel window)` | Explicit unmatched/proprietary annotation |
| 19 | Element 11 | abbe | `Unmatched (757297 lanthanum dense-flint class; no current catalog glass within Δnd 0.003 / Δνd 2)` | Explicit unmatched/proprietary annotation |
| 23 | Element 13 | abbe | `Unmatched (600644 phosphate-crown class; nearest current catalog coordinates sit at Δnd +0.003, outside the runtime window)` | Explicit unmatched/proprietary annotation |

### [PENTAX HD DA* 11-18mm f/2.8 ED DC AW](../../src/lens-data/pentax/PentaxD1118mmF28EDDCWR.data.ts) - 68.8% trusted (11/16); 68.8% Sellmeier (11/16) - US 2018/0164556 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 (glass body) | abbe | `Unmatched (780509 class; no defensible current-catalog identity recovered)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 (resin layer) | abbe | `Synthetic resin layer (patent-defined hybrid asphere)` | No catalog match |
| 6 | Element 4 | abbe | `Unmatched (810372 class; no defensible current-catalog identity recovered)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (850440 class; no defensible current-catalog identity recovered)` | Explicit unmatched/proprietary annotation |
| 14 | Element 9 | abbe | `Unmatched (564463 class; no defensible current-catalog identity recovered)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA TRIOTAR 100mm f/4.5 (US 1,892,162 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTriotarUS1892162.data.ts) - 66.7% trusted (2/3); 66.7% Sellmeier (2/3) - US 1,892,162 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element III | abbe | `Unmatched (nD 1.6423 / V 48.0)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/2.25 (US 2,391,114 Design)](../../src/lens-data/kodak/KodakUS2391114.data.ts) - 66.7% trusted (2/3); 66.7% Sellmeier (2/3) - US 2,391,114 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.755 / ν 47.2)` | Explicit unmatched/proprietary annotation |

### [NIKON 28mm f/3.5 (Nikon AF600 / AF600 QD)](../../src/lens-data/nikon/Nikon28mmf35MacroAf600QD.data.ts) - 66.7% trusted (2/3); 66.7% Sellmeier (2/3) - JP H06-235857 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (840433-class; no compatible catalog curve)` | Explicit unmatched/proprietary annotation |

### [TAYLOR 180mm f/4.9 (US 2,582,362 Design)](../../src/lens-data/unattributed/TaylorUS2582362.data.ts) - 66.7% trusted (2/3); 66.7% Sellmeier (2/3) - US 2,582,362 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | lineIndices | `Unmatched (BSC-2, nD 1.517 / ν 64.5)` | Measured red/blue indices; g is estimated, not measured |

### [CARL ZEISS JENA 100mm f/1.2 (US 2,141,733 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS2141733.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - US 2,141,733 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.6664 / V 48.6)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nd 1.6203 / V 60.2)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA CARDINAR 85mm f/2.8](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaCardinar85mmf28.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `Unmatched (FK3, Jena, nd 1.4648 / νd 65.1)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (SF8, Jena, nd 1.6919 / νd 30.9)` | Explicit unmatched/proprietary annotation |

### [COOKE 100mm f/3.5 (US 2,601,595 Design)](../../src/lens-data/cooke/CookeUS2601595.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - US 2,601,595 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `Unmatched (nD 1.6234 / ν 56.2)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.6234 / ν 56.2)` | Explicit unmatched/proprietary annotation |

### [COOKE 100mm f/4 (US 2,601,593 Design)](../../src/lens-data/cooke/CookeUS2601593.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - US 2,601,593 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (nD 1.610 / ν 37.5)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (nD 1.610 / ν 37.5)` | Explicit unmatched/proprietary annotation |

### [KINOPTIK TEGEA 5.7mm f/1.8](../../src/lens-data/kinoptik/KinoptikTegea57mmf18.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - US 3,037,426

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (681320-class; no compatible catalog curve)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (732280-class; no compatible catalog curve)` | Explicit unmatched/proprietary annotation |

### [LEICA MACRO-ELMARIT-R 60mm f/2.8](../../src/lens-data/leica/LeicaMacroElmaritR60mmf28.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - US 3,552,833

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (693/495 e-line; positive member of front cemented doublet)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (dense flint, 741/262 e-line; no close current HOYA/OHARA match)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD 50mm f/2](../../src/lens-data/minolta/Minolta50mmf20MD.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - US 4,444,473

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (683321 coordinate; supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (720521 coordinate; supplier unresolved)` | Explicit unmatched/proprietary annotation |

### [MINOLTA VARISOFT ROKKOR 85mm f/2.8](../../src/lens-data/minolta/MinoltaVarisoft85mmf28.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - US 4,124,276

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `749501 - lanthanum crown (catalog unresolved)` | No catalog match |
| 6 | Element 4 | abbe | `720521 - lanthanum crown (catalog unresolved)` | No catalog match |

### [NIKON AF NIKKOR 35mm f/2 D](../../src/lens-data/nikon/NikonAFNikkor35mmf2D.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - JP 2021-36283 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 4 | abbe | `Unmatched (805254 class; SF6-like nd/νd but partial dispersion incompatible)` | Explicit unmatched/proprietary annotation |
| 11 | Element 6 | abbe | `Unmatched (683548 class; patent partial dispersion retained as dPgF)` | Explicit unmatched/proprietary annotation |

### [NIKON AI NIKKOR 50mm f/1.8](../../src/lens-data/nikon/NikonAINikkor50mmf18.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - US 4,139,265

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.79631 / νd 40.8)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 | abbe | `Unmatched (nd 1.79631 / νd 40.8)` | Explicit unmatched/proprietary annotation |

### [NIKON PC MICRO-NIKKOR 85mm f/2.8 D](../../src/lens-data/nikon/NikonPCMicroNikkor85mmf28D.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - JP 4395913 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (nd 1.69350 / νd 53.75)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (nd 1.74442 / νd 49.52)` | Explicit unmatched/proprietary annotation |

### [RODENSTOCK SIRONAR 100mm f/5.6 (original convertible)](../../src/lens-data/rodenstock/RodenstockOriginalSironar100mmf56.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - DE 1 258 134 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (short flint of anomalous dispersion per the patent, ne 1.5543 / νe 49.3; no coordinate-equal catalog row)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (short flint of anomalous dispersion per the patent, ne 1.5543 / νe 49.3; no coordinate-equal catalog row)` | Explicit unmatched/proprietary annotation |

### [RODENSTOCK SIRONAR-N 100mm f/5.6](../../src/lens-data/rodenstock/RodenstockSironarN100mmf56.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - DE 27 29 831 B1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (vintage light-flint / BaLF-class; patent e-line values stored)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (vintage light-flint / BaLF-class; patent e-line values stored)` | Explicit unmatched/proprietary annotation |

### [RUSSAR-22 70mm f/8](../../src/lens-data/unattributed/Russar22.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - US 2,516,724 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (Lenzos L-67; code 640433)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (Lenzos L-3; reference wavelength unstated; flint coordinate class)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER 150mm f/2 (US 2,673,491 Design)](../../src/lens-data/voigtlander/VoigtlanderUS2673491.data.ts) - 66.7% trusted (4/6); 66.7% Sellmeier (4/6) - US 2,673,491 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element 4 | abbe | `Unmatched (nd 1.60266 / ν 38.4)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nd 1.65953 / ν 57)` | Explicit unmatched/proprietary annotation |

### [KMZ ZENITAR 50mm f/0.95](../../src/lens-data/kmz/KMZZenitar50mmf095.data.ts) - 66.7% trusted (6/9); 66.7% Sellmeier (6/9)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (patent nd=1.7441, νd=50.42; GOST STK19 at the d line, not in the glass catalog)` | Explicit unmatched/proprietary annotation |
| 11 | Element 6 | abbe | `Unmatched (patent nd=1.7441, νd=50.42; GOST STK19 at the d line, not in the glass catalog)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (patent nd=1.7441, νd=50.42; GOST STK19 at the d line, not in the glass catalog)` | Explicit unmatched/proprietary annotation |

### [NIKON AF-S NIKKOR 18-35mm f/3.5-4.5 G ED](../../src/lens-data/nikon/NikonAFSNikkor1835mmf3545GED.data.ts) - 66.7% trusted (12/18); 66.7% Sellmeier (12/18) - US 9,256,059 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | L2 composite resin | abbe | `Composite asphere resin (patent nd=1.51400, vd=53.00)` | No catalog match |
| 7 | L3 composite resin | abbe | `Composite asphere resin (patent nd=1.51400, vd=53.00)` | No catalog match |
| 12 | Cement 1 | abbe | `Optical cement (patent nd=1.51400, vd=42.80)` | No catalog match |
| 17 | Cement 2 | abbe | `Optical cement (patent nd=1.51400, vd=42.80)` | No catalog match |
| 21 | Cement 3 | abbe | `Optical cement (patent nd=1.51400, vd=42.80)` | No catalog match |
| 23 | Cement 4 | abbe | `Optical cement (patent nd=1.51400, vd=42.80)` | No catalog match |

### [LAOWA 58mm f/2.8 2× Ultra Macro APO](../../src/lens-data/laowa/Laowa58mmf28MacroAPO.data.ts) - 64.3% trusted (9/14); 64.3% Sellmeier (9/14) - CN 116520542 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `866450 - high-index lanthanum flint (patent nd=1.86665, vd=45.0)` | No catalog match |
| 15 | Element 9 | abbe | `Unmatched (patent nd=1.89782, νd=29.90; prior H-ZLAF68N annotation rejected on dispersion)` | Explicit unmatched/proprietary annotation |
| 18 | Element 10 | abbe | `Unmatched lanthanum flint (patent nd=1.79391, νd=47.17; not catalog H-LAF4)` | Explicit unmatched/proprietary annotation |
| 20 | Element 11 | abbe | `545486 - crown glass (patent nd=1.54517, vd=48.63)` | No catalog match |
| 21 | Element 12 | abbe | `Unmatched (patent nd=1.86602, νd=41.79; prior H-ZLAF55C annotation rejected on dispersion)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 70-200mm f/2.8 APO G (D) SSM](../../src/lens-data/minolta/MinoltaAF70200mmf28APO.data.ts) - 63.2% trusted (12/19); 63.2% Sellmeier (12/19) - JP 2004-109559 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `493836 - Minolta AD/ED fluorophosphate-type (nd=1.49310, vd=83.58; catalog unresolved)` | No catalog match |
| 4 | Element 3 | abbe | `493836 - Minolta AD/ED fluorophosphate-type (nd=1.49310, vd=83.58; catalog unresolved)` | No catalog match |
| 10 | Element 6 | abbe | `755516 - high-index crown (unresolved)` | No catalog match |
| 17 | Element 10 | abbe | `755516 - high-index crown (unresolved)` | No catalog match |
| 21 | Element 12 | abbe | `493836 - Minolta AD/ED fluorophosphate-type (nd=1.49310, vd=83.58; catalog unresolved)` | No catalog match |
| 25 | Element 14 | abbe | `781446 - high-index mid-dispersion glass (unresolved)` | No catalog match |
| 27 | Element 15 | abbe | `493836 - Minolta AD/ED fluorophosphate-type (nd=1.49310, vd=83.58; catalog unresolved)` | No catalog match |

### [P. ANGÉNIEUX RETROFOCUS TYPE R61 24mm f/3.5](../../src/lens-data/angenieux/AngenieuxRetrofocusR6124mmf35.data.ts) - 62.5% trusted (5/8); 62.5% Sellmeier (5/8) - FR 1,214,945

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (patent nD=1.6751, ν=32.3; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (patent nD=1.6751, ν=32.3; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (patent nD=1.6498, ν=33.7; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |

### [RODENSTOCK GRANDAGON-N 65mm f/4.5](../../src/lens-data/rodenstock/RodenstockGrandagonN65mmf45.data.ts) - 62.5% trusted (5/8); 62.5% Sellmeier (5/8) - DE 2444954 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 4 | abbe | `Unmatched barium-flint / short-flint class (patent e-line values)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched barium crown / BaK class (patent e-line values)` | Explicit unmatched/proprietary annotation |
| 9 | Element 7 | abbe | `Unmatched high-index barium-flint class (patent e-line values; Claim 4 prints v_e = 46.13)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER NOKTON Vintage Line 50mm f/1.5 Aspherical II VM](../../src/lens-data/voigtlander/VoigtlanderNokton50mmf15AsphericalVM.data.ts) - 62.5% trusted (5/8); 62.5% Sellmeier (5/8) - JP 2022-012964 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (nd=1.84202, vd=43.34; code 842433)` | Explicit unmatched/proprietary annotation |
| 10 | Element 5 | abbe | `Unmatched (nd=1.60286, vd=37.37; code 603374; near F5 class)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (nd=1.79316, vd=47.24; near 788474/475 lanthanum-flint class)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 24-105mm f/3.5-4.5 (D)](../../src/lens-data/minolta/MinoltaAF24105mmf3545D.data.ts) - 61.5% trusted (8/13); 61.5% Sellmeier (8/13) - JP 2000-187161 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (1.83350/21.00)` | Explicit unmatched/proprietary annotation |
| 2 | Cement layer | abbe | `Unmatched (patent cement layer; nd=1.51400, νd=42.83)` | Explicit unmatched/proprietary annotation |
| 7A | Element 4 | abbe | `Unmatched (1.85000/40.04)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (1.75450/51.57)` | Explicit unmatched/proprietary annotation |
| 24A | Element 12 | abbe | `Unmatched (1.77450/44.46)` | Explicit unmatched/proprietary annotation |

### [AGFA 100mm f/2.5 (US 2,672,788 Design)](../../src/lens-data/agfa/AgfaUS2672788.data.ts) - 60.0% trusted (3/5); 60.0% Sellmeier (3/5) - US 2,672,788 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `Unmatched (nd 1.62356 / ν 36.8)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nd 1.62356 / ν 36.8)` | Explicit unmatched/proprietary annotation |

### [BIELICKE 100mm f/2.5 (US 1,888,156 Design)](../../src/lens-data/unattributed/BielickeUS1888156.data.ts) - 60.0% trusted (3/5); 60.0% Sellmeier (3/5) - US 1,888,156 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.6580 / ν 51.4)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.6580 / ν 51.4)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA TELEPHOTO 100mm f/4 (US 2,171,274 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTelephotoUS2171274.data.ts) - 60.0% trusted (3/5); 60.0% Sellmeier (3/5) - US 2,171,274 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 4 | abbe | `Unmatched (nd 1.59667 / V 39.1, flint)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nd 1.67165 / V 32.3, dense flint)` | Explicit unmatched/proprietary annotation |

### [KODAK EKTAR 100mm f/3.5 (Kodak Medalist)](../../src/lens-data/kodak/KodakMedalistEktar100mmf35.data.ts) - 60.0% trusted (3/5); 60.0% Sellmeier (3/5) - US 2,279,384

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.611 / V 57.2)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nD 1.744 / V 45.7)` | Explicit unmatched/proprietary annotation |

### [LEICA ELMARIT-M 135mm f/2.8](../../src/lens-data/leica/LeicaElmaritM135mmf28.data.ts) - 60.0% trusted (3/5); 60.0% Sellmeier (3/5) - US 3,108,152

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Leitz proprietary / N-SK16-class crown (e-line source values)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Leitz proprietary / N-SK16-class crown (e-line source values)` | Explicit unmatched/proprietary annotation |

### [MEOPTA 100mm f/1.8 (US 2,543,856 Design)](../../src/lens-data/meopta/MeoptaUS2543856.data.ts) - 60.0% trusted (3/5); 60.0% Sellmeier (3/5) - US 2,543,856 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.65981 / ν 50.3)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.65981 / ν 50.3)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD 28mm f/2.8 (5 elements / 5 groups)](../../src/lens-data/minolta/Minolta28mmf28MDv2.data.ts) - 60.0% trusted (3/5); 60.0% Sellmeier (3/5) - US 4,493,536

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (805445 coordinate; supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (750251 coordinate; supplier unresolved)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR 600mm f/5.6 ED](../../src/lens-data/nikon/NikonNikkor600mmf56ED.data.ts) - 60.0% trusted (3/5); 60.0% Sellmeier (3/5) - JP S54-16854 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.50032 / νd 81.9)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (nd 1.52682 / νd 51.1)` | Explicit unmatched/proprietary annotation |

### [PENTAX SUPER-TAKUMAR 300mm f/4](../../src/lens-data/pentax/PentaxSuperTakumar300mmf4.data.ts) - 60.0% trusted (3/5); 60.0% Sellmeier (3/5) - US 3,502,394

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (patent nd 1.50977, νd 61.9; no catalog glass at this pair)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (patent nd 1.48749, νd 70.0; FK5-type crowns are 0.2 higher in νd)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER 100mm f/2.8 (DE 636,166 Design)](../../src/lens-data/voigtlander/VoigtlanderDE636166.data.ts) - 60.0% trusted (3/5); 60.0% Sellmeier (3/5) - DE 636,166 C

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element I | abbe | `Unmatched (nD 1.65772 / ν 51.2)` | Explicit unmatched/proprietary annotation |
| 6 | Element IV | abbe | `Unmatched (nD 1.65772 / ν 51.2)` | Explicit unmatched/proprietary annotation |

### [VILTROX AF 35mm f/1.8 FE](../../src/lens-data/viltrox/ViltroxAF35mmf18FE.data.ts) - 60.0% trusted (6/10); 60.0% Sellmeier (6/10) - CN 211955963 U

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (nd 1.85, vd 22.73 high-index flint class)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nd 1.83, vd 37.22 high-index lanthanum/flint class)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Dense-flint class (nd 1.85, vd 23.78; vendor unresolved)` | No catalog match |
| 16 | Element 9 | abbe | `Unmatched (ED-class 1.49/81.59; common 497816 family differs by delta-n about +0.007)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD FISHEYE ROKKOR-X 7.5mm f/4](../../src/lens-data/minolta/MinoltaMDFisheyeRokkorX75mmf4.data.ts) - 58.3% trusted (7/12); 58.3% Sellmeier (7/12) - US 4,009,943

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 3 | abbe | `Unmatched (source nd=1.5934, vd=34.8)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (source nd=1.5934, vd=34.8)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 (Built-in Filter) | abbe | `Unmatched (source nd=1.5186, vd=60.1)` | Explicit unmatched/proprietary annotation |
| 12 | Element 7 | abbe | `Unmatched (source nd=1.805, vd=41.0)` | Explicit unmatched/proprietary annotation |
| 19 | Element 12 | abbe | `Unmatched (source nd=1.4707, vd=67.4)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD ZOOM 50-135mm f/3.5](../../src/lens-data/minolta/Minolta50135mmf35MDZoom.data.ts) - 58.3% trusted (7/12); 58.3% Sellmeier (7/12) - US 4,192,577

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element G3 | abbe | `Unmatched (678490 lanthanum flint; no public catalog glass at this coordinate)` | Explicit unmatched/proprietary annotation |
| 8 | Element G5 | abbe | `Unmatched (658585 lanthanum crown; nearest LAK11 class at Δνd −1.2)` | Explicit unmatched/proprietary annotation |
| 14 | Element G8 | abbe | `Unmatched (621613 dense crown; no public catalog glass at this coordinate, nearest SK16 class at Δnd −0.0010, Δνd −1.0)` | Explicit unmatched/proprietary annotation |
| 17 | Element G10 | abbe | `Unmatched (807316 lanthanum dense flint; coordinate of discontinued Schott LaSF8, no public dispersion coefficients)` | Explicit unmatched/proprietary annotation |
| 19 | Element G11 | abbe | `Unmatched (621613 dense crown; no public catalog glass at this coordinate, nearest SK16 class at Δnd −0.0010, Δνd −1.0)` | Explicit unmatched/proprietary annotation |

### [PENTAX SMC DA 18-55mm f/3.5-5.6 AL](../../src/lens-data/pentax/PentaxDA1855mmF3556AL.data.ts) - 58.3% trusted (7/12); 58.3% Sellmeier (7/12) - US 7,307,794 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | L13 | abbe | `Unmatched (nd=1.52538, vd=56.3; code position 525563)` | Explicit unmatched/proprietary annotation |
| 9 | L21 | abbe | `Unmatched (nd=1.51601, vd=49.9; code position 516499)` | Explicit unmatched/proprietary annotation |
| 12 | L23 | abbe | `Unmatched (nd=1.84333, vd=24.2; code position 843242)` | Explicit unmatched/proprietary annotation |
| 17 | L41 | abbe | `Unmatched (nd=1.64118, vd=58.9; code position 641589)` | Explicit unmatched/proprietary annotation |
| 19 | L42 | abbe | `Unmatched (nd=1.51601, vd=50.6; code position 516506)` | Explicit unmatched/proprietary annotation |

### [BERTELE 100mm f/1.44 (US 2,600,610 Design)](../../src/lens-data/unattributed/BerteleUS2600610.data.ts) - 57.1% trusted (4/7); 57.1% Sellmeier (4/7) - US 2,600,610 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.6930 / ν 43.0)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nd 1.6929 / ν 52.4)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (nd 1.7229 / ν 28.5)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA 100mm f/2 (US 2,188,523 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS2188523.data.ts) - 57.1% trusted (4/7); 57.1% Sellmeier (4/7) - US 2,188,523 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 4 | abbe | `Unmatched (nd 1.6883 / ν 30.0)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | abbe | `Unmatched (nd 1.5150 / ν 50.0)` | Explicit unmatched/proprietary annotation |
| 9 | Element 7 | abbe | `Unmatched (nd 1.6682 / ν 48.8)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA FLEKTOGON 50mm f/4](../../src/lens-data/carl-zeiss-jena/ZeissFlektogon50mmf4.data.ts) - 57.1% trusted (4/7); 57.1% Sellmeier (4/7) - DE 1 157 000

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `682419 class (supplier unresolved)` | No catalog match |
| 6 | Element 4 | abbe | `682419 class (supplier unresolved)` | No catalog match |
| 10 | Element 7 | abbe | `681472 class (supplier unresolved)` | No catalog match |

### [KODAK 100mm f/1.9 (US 2,252,681 Design)](../../src/lens-data/kodak/KodakUS2252681.data.ts) - 57.1% trusted (4/7); 57.1% Sellmeier (4/7) - US 2,252,681 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (nD 1.611 / ν 57.2)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nD 1.744 / ν 45.8)` | Explicit unmatched/proprietary annotation |
| 10 | Element 7 | abbe | `Unmatched (nD 1.744 / ν 45.8)` | Explicit unmatched/proprietary annotation |

### [LEICA SUMMILUX-M 50mm f/1.4 I](../../src/lens-data/leica/LeicaSummiluxM50mmf14I.data.ts) - 57.1% trusted (4/7); 57.1% Sellmeier (4/7) - DE 1 045 120 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element I | abbe | `Unmatched (Leitz rare-earth borate glass; composition published in DE1045120)` | Explicit unmatched/proprietary annotation |
| 9 | Element VI | abbe | `Unmatched (Leitz rare-earth borate glass; composition published in DE1045120)` | Explicit unmatched/proprietary annotation |
| 11 | Element VII | abbe | `Unmatched (Leitz rare-earth borate glass; composition published in DE1045120)` | Explicit unmatched/proprietary annotation |

### [LAOWA 55mm f/2.8 Tilt-Shift 1× Macro](../../src/lens-data/laowa/Laowa55mmf28TiltShift1xMacro.data.ts) - 57.1% trusted (8/14); 57.1% Sellmeier (8/14) - CN 118671950 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (native nd=1.49700, vd=85.00; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (native nd=1.57371, vd=70.00; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 11 | Element 6 | abbe | `Unmatched (native nd=1.85561, vd=23.21; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 17 | Element 10 | abbe | `Unmatched (native nd=1.78451, vd=48.06; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 20 | Element 11 | abbe | `Unmatched (native nd=1.78346, vd=32.08; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 23 | Element 13 | abbe | `Unmatched (native nd=1.53878, vd=52.52; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |

### [PANASONIC LUMIX G VARIO 12-32mm f/3.5-5.6 ASPH. MEGA O.I.S.](../../src/lens-data/panasonic/PanasonicLumixGVario1232mmf3556MegaOIS.data.ts) - 55.6% trusted (5/9); 55.6% Sellmeier (5/9) - US 2015/0097989 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3A | Element 2 | abbe | `Unmatched (nd 1.80755, νd 40.9; no catalog glass with these values)` | Explicit unmatched/proprietary annotation |
| 8A | Element 4 | abbe | `Unmatched (nd 1.80755, νd 40.9; no catalog glass with these values)` | Explicit unmatched/proprietary annotation |
| 11 | element | constant | `(none)` | No glass annotation |
| 14A | Element 7 | abbe | `Unmatched (nd 1.5436, νd 56.0; no catalog glass with these values)` | Explicit unmatched/proprietary annotation |

### [PENTAX-02 STANDARD ZOOM 5-15mm f/2.8-4.5](../../src/lens-data/pentax/Pentax02StandardZoom515mmF2845.data.ts) - 55.6% trusted (5/9); 55.6% Sellmeier (5/9) - US 8,824,059 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | L11 compound-resin layer | abbe | `Unmatched (compound resin, nd=1.52972, vd=42.7)` | Explicit unmatched/proprietary annotation |
| 6 | L13 | abbe | `Unmatched (nd=1.74930, vd=51.1)` | Explicit unmatched/proprietary annotation |
| 11A | L31 | abbe | `Unmatched (nd=1.49283, vd=82.7)` | Explicit unmatched/proprietary annotation |
| 16A | L34 | abbe | `Unmatched (nd=1.51885, vd=65.8)` | Explicit unmatched/proprietary annotation |

### [ZEISS BATIS 40mm f/2 CF](../../src/lens-data/carl-zeiss-oberkochen/ZeissBatis240CF.data.ts) - 55.6% trusted (5/9); 55.6% Sellmeier (5/9) - JP 2019-191502 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (printed coordinates; no vendor row at either the d or the e line)` | Explicit unmatched/proprietary annotation |
| 10 | Element 5 | abbe | `Unmatched (printed coordinates; no vendor row at either the d or the e line)` | Explicit unmatched/proprietary annotation |
| 15 | Element 8 | abbe | `Unmatched (printed coordinates; no vendor row at either the d or the e line)` | Explicit unmatched/proprietary annotation |
| 17 | Element 9 | abbe | `Unmatched (printed coordinates; no vendor row at either the d or the e line)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER NOKTON 60mm f/0.95](../../src/lens-data/voigtlander/VoigtlanderNokton60mmf95.data.ts) - 54.5% trusted (6/11); 54.5% Sellmeier (6/11) - JP 2021-076740 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (656337 medium-flint class)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (852428 high-index lanthanum-crown class)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (578671 low-dispersion crown class)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (662331 APD flint; maker-marked, line data unpublished)` | Explicit unmatched/proprietary annotation |
| 14 | Element 8 | abbe | `Unmatched (876363 high-index lanthanum-flint class)` | Explicit unmatched/proprietary annotation |

### [SONY FE 400-800mm f/6.3-8 G OSS (Prototype Design)](../../src/lens-data/sony/SonyFE400800mmF638GOSS.data.ts) - 51.9% trusted (14/27); 51.9% Sellmeier (14/27) - WO 2024/154461 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element L22 | abbe | `729364 — catalog unresolved (supplier unconfirmed)` | No catalog match |
| 10 | Element L32 | abbe | `839196 — catalog unresolved (supplier unconfirmed)` | No catalog match |
| 12 | Element L33 | abbe | `868323 — catalog unresolved (supplier unconfirmed)` | No catalog match |
| 19 | Element L44 | abbe | `837333 — catalog unresolved (supplier unconfirmed)` | No catalog match |
| 21 | Element L51 | abbe | `958300 — catalog unresolved (supplier unconfirmed)` | No catalog match |
| 22 | Element L52 | abbe | `673343 — catalog unresolved (supplier unconfirmed)` | No catalog match |
| 24 | Element L61 | abbe | `721234 — catalog unresolved (supplier unconfirmed)` | No catalog match |
| 29 | Element L72 | abbe | `670266 — catalog unresolved (supplier unconfirmed)` | No catalog match |
| ... | ... | ... | ... | 5 more missing surfaces |

### [MILES 100mm f/6.3 (US 2,527,370 Design)](../../src/lens-data/unattributed/MilesUS2527370.data.ts) - 50.0% trusted (1/2); 50.0% Sellmeier (1/2) - US 2,527,370 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (ordinary window glass; nD 1.516 / ν 59.1)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA TOPOGON 66mm f/6.3 (US 2,031,792 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTopogonUS2031792.data.ts) - 50.0% trusted (2/4); 50.0% Sellmeier (2/4) - US 2,031,792 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.6201 / V 60.4)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (nD 1.6201 / V 60.4)` | Explicit unmatched/proprietary annotation |

### [COOKE 100mm f/6.3 (US 2,354,503 Design)](../../src/lens-data/cooke/CookeUS2354503.data.ts) - 50.0% trusted (2/4); 50.0% Sellmeier (2/4) - US 2,354,503 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (nD 1.676 / ν 32.3)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.652 / ν 33.5)` | Explicit unmatched/proprietary annotation |

### [ENNA MÜNCHEN TELE-SANDMAR 100mm f/4.5](../../src/lens-data/enna-munchen/EnnaMunchenTeleSandmar100mmf45.data.ts) - 50.0% trusted (2/4); 50.0% Sellmeier (2/4) - US 2,631,497 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (nD 1.74066 / V 27.2)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.72719 / V 28.0)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/1.9 (US 2,432,387 Design)](../../src/lens-data/kodak/KodakUS2432387.data.ts) - 50.0% trusted (2/4); 50.0% Sellmeier (2/4) - US 2,432,387 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.588 / ν 53.4)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.611 / ν 57.2)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/2 (US 2,158,179 Design)](../../src/lens-data/kodak/KodakUS2158179.data.ts) - 50.0% trusted (2/4); 50.0% Sellmeier (2/4) - US 2,158,179 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1′ | abbe | `Unmatched (nD 1.9007 / V 42.5)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4′ | abbe | `Unmatched (nD 1.9007 / V 42.5)` | Explicit unmatched/proprietary annotation |

### [NIKON SERIES E 135mm f/2.8](../../src/lens-data/nikon/NikonSeriesE135mmf28.data.ts) - 50.0% trusted (2/4); 50.0% Sellmeier (2/4) - US 4,303,314

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `620586 — patent crown glass (nd=1.62041, νd=58.6; no catalog match verified)` | No catalog match |
| 3 | Element 2 | abbe | `620586 — patent crown glass (nd=1.62041, νd=58.6; no catalog match verified)` | No catalog match |

### [CANON FD 300mm f/5.6 S.C.](../../src/lens-data/canon/CanonFD300mmf56SC.data.ts) - 50.0% trusted (3/6); 50.0% Sellmeier (3/6) - JP S47-8749 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.48749 / νd 70.0)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nd 1.48749 / νd 70.0)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nd 1.47069 / νd 67.2)` | Explicit unmatched/proprietary annotation |

### [KIRON 105mm f/2.8 MACRO 1:1](../../src/lens-data/kiron/Kiron105mmf28Macro.data.ts) - 50.0% trusted (3/6); 50.0% Sellmeier (3/6) - JP S61-67815 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.77250 / νd 49.20)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (nd 1.77250 / νd 49.20)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (nd 1.69835 / νd 30.10)` | Explicit unmatched/proprietary annotation |

### [LEICA SUMMICRON-C 40mm f/2](../../src/lens-data/leica/LeicaSummicronC40mmf2.data.ts) - 50.0% trusted (3/6); 50.0% Sellmeier (3/6) - DE 2 222 892 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (native e-line ne=1.81527, nu_e=45.06; supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (native e-line ne=1.81527, nu_e=45.06; supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (native e-line ne=1.69232, nu_e=49.18; supplier unresolved)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR 300mm f/4.5 ED](../../src/lens-data/nikon/NikonNikkor300mmf45ED.data.ts) - 50.0% trusted (3/6); 50.0% Sellmeier (3/6) - JP S54-16853 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.50032 / νd 81.9)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nd 1.61266 / νd 44.3)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nd 1.50032 / νd 81.9)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR 35mm f/2.8 (Nikon 35Ti)](../../src/lens-data/nikon/Nikon35Ti35mmf28.data.ts) - 50.0% trusted (3/6); 50.0% Sellmeier (3/6) - US 5,243,468

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unidentified light flint (no standard catalog match within Δnd=0.01, Δνd=1.0)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unidentified proprietary glass (possibly Nikon/Hoya c.1990; above-normal Abbe for nd class)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unidentified proprietary glass (possibly Nikon/Hoya c.1990; very high nd with above-average νd)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF APO TELE 200mm f/2.8](../../src/lens-data/minolta/MinoltaAF200mmf28.data.ts) - 50.0% trusted (4/8); 50.0% Sellmeier (4/8) - US 4,786,152

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `493836 - AD fluorophosphate crown (theta_gF = 0.539 patent-listed; catalog unresolved)` | No catalog match |
| 3 | Element 2 | abbe | `493836 - AD fluorophosphate crown (theta_gF = 0.539 patent-listed; catalog unresolved)` | No catalog match |
| 5 | Element 3 | abbe | `720521 - high-index lanthanum crown (catalog unresolved)` | No catalog match |
| 7 | Element 4 | abbe | `721334 - dense lanthanum flint (catalog unresolved)` | No catalog match |

### [P. ANGÉNIEUX TYPE M1 25mm f/0.95](../../src/lens-data/angenieux/AngenieuxTypeM125mmf095.data.ts) - 50.0% trusted (4/8); 50.0% Sellmeier (4/8) - US 2,701,982

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (vintage barium flint; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (vintage lanthanum crown; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |
| 11 | Element 7 | abbe | `Unmatched (vintage lanthanum crown; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |
| 13 | Element 8 | abbe | `Unmatched (vintage lanthanum crown; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |

### [PENTAX DA* 300mm f/4 ED [IF] SDM](../../src/lens-data/pentax/PentaxDAStar300mmF4EDIFSDM.data.ts) - 50.0% trusted (4/8); 50.0% Sellmeier (4/8) - US 7,715,116 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 5 | Element 13 | abbe | `Unmatched (lanthanum flint; patent 1.80000/44.1 is a design value with no catalog row)` | Explicit unmatched/proprietary annotation |
| 7 | Element 21 | abbe | `Unmatched (lanthanum flint; patent 1.79952/41.3 is a design value with no catalog row)` | Explicit unmatched/proprietary annotation |
| 11 | Element 32 | abbe | `Unmatched (lanthanum flint; patent 1.74260/44.4 is a design value with no catalog row)` | Explicit unmatched/proprietary annotation |
| 13 | Element 41 | abbe | `Unmatched (dense flint; patent 1.69883/29.6 is a design value with no catalog row)` | Explicit unmatched/proprietary annotation |

### [VILTROX AF 33mm f/1.4 E](../../src/lens-data/viltrox/ViltroxAF33mmf14E.data.ts) - 50.0% trusted (5/10); 50.0% Sellmeier (5/10) - CN 211826699 U

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element L11 | abbe | `Unmatched (717295-class dense flint; nd=1.71, νd=29.51)` | Explicit unmatched/proprietary annotation |
| 5 | Element L13 | abbe | `Unmatched (806333-class high-index flint; nd=1.81, νd=33.29)` | Explicit unmatched/proprietary annotation |
| 7 | Element L14 | abbe | `Unmatched (low-dispersion crown; nd=1.51, νd=81.59)` | Explicit unmatched/proprietary annotation |
| 10 | Element L21 | abbe | `Unmatched (847238-class dense flint; nd=1.85, νd=23.79)` | Explicit unmatched/proprietary annotation |
| 19 | Element L42 | abbe | `Unmatched (847238-class dense flint; nd=1.85, νd=23.79)` | Explicit unmatched/proprietary annotation |

### [LAOWA 200mm f/2 AF FF](../../src/lens-data/laowa/Laowa200mmf2AFFF.data.ts) - 50.0% trusted (6/12); 50.0% Sellmeier (6/12) - CN 120949408 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 6 | Element 4 | abbe | `Unmatched (dense flint, patent nd=1.89663, νd=22.56)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (dense flint, patent nd=1.87022, νd=21.86)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 | abbe | `Unmatched (dense flint, patent nd=1.78225, νd=24.07)` | Explicit unmatched/proprietary annotation |
| 15 | Element 8 | abbe | `Unmatched (low-dispersion crown, patent nd=1.61467, νd=62.96)` | Explicit unmatched/proprietary annotation |
| 19 | Element 10 | abbe | `Unmatched (patent nd=1.77236, νd=33.40)` | Explicit unmatched/proprietary annotation |
| 20 | Element 11 | abbe | `Unmatched (patent nd=1.64378, νd=30.70)` | Explicit unmatched/proprietary annotation |

### [PANASONIC LUMIX S 14-28mm f/4-5.6 MACRO](../../src/lens-data/panasonic/PanasonicLumixS1428mmF456.data.ts) - 50.0% trusted (9/18); 44.4% Sellmeier (8/18) - US 2024/0192475 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 7 | Element 4 | abbe | `Unmatched (patent dense-flint class; nd 1.67196, nu 31.5)` | Explicit unmatched/proprietary annotation |
| 10 | Element 5 | abbe | `Unmatched (patent high-index crown class; nd 1.77319, nu 49.6)` | Explicit unmatched/proprietary annotation |
| 11 | L5–L6 cement layer | abbe | `Optical cement (patent nd=1.56732, vd=42.8)` | No catalog match |
| 12 | Element 6 | abbe | `Unmatched (patent high-index flint class; nd 1.70147, nu 40.9)` | Explicit unmatched/proprietary annotation |
| 15 | L7–L8 cement layer | abbe | `Optical cement (patent nd=1.56732, vd=42.8)` | No catalog match |
| 20 | Element 10 | abbe | `Unmatched (patent dense-flint class; nd 1.81012, nu 21.2)` | Explicit unmatched/proprietary annotation |
| 23 | L11–L12 cement layer | abbe | `Optical cement (patent nd=1.56732, vd=42.8)` | No catalog match |
| 27 | L13–L14 cement layer | abbe | `Optical cement (patent nd=1.56732, vd=42.8)` | No catalog match |
| ... | ... | ... | ... | 1 more missing surface |

### [LAOWA 10mm f/2.8 Zero-D FF](../../src/lens-data/laowa/Laowa10mmf28ZeroDFF.data.ts) - 46.7% trusted (7/15); 46.7% Sellmeier (7/15) - CN 221303696 U

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.88300 / νd 45.00)` | Explicit unmatched/proprietary annotation |
| 3A | Element 2 | abbe | `Unmatched (nd 1.81667 / νd 45.18)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (nd 1.52306 / νd 60.80)` | Explicit unmatched/proprietary annotation |
| 12 | Element 7 | abbe | `Unmatched (nd 1.83437 / νd 41.98)` | Explicit unmatched/proprietary annotation |
| 17 | Element 11 | abbe | `Unmatched (nd 1.90325 / νd 27.29)` | Explicit unmatched/proprietary annotation |
| 21 | Element 13 | abbe | `Unmatched (nd 1.89249 / νd 33.04)` | Explicit unmatched/proprietary annotation |
| 22 | Element 14 | abbe | `Unmatched (nd 1.61202 / νd 39.42)` | Explicit unmatched/proprietary annotation |
| 24A | Element 15 | abbe | `Unmatched (nd 1.72665 / νd 48.06)` | Explicit unmatched/proprietary annotation |

### [PANASONIC LUMIX S PRO 16-35mm f/4](../../src/lens-data/panasonic/PanasonicLumixSPro1635mmf4.data.ts) - 46.2% trusted (6/13); 46.2% Sellmeier (6/13) - JP 2021-076829 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (691536; lanthanum-crown class)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 glass substrate | abbe | `Unmatched (712525; lanthanum-crown class)` | Explicit unmatched/proprietary annotation |
| 4 | Bonded resin layer P | abbe | `Unmatched (optical resin layer P; no glass-catalog identity)` | Explicit unmatched/proprietary annotation |
| 8 | Element 4 | abbe | `Unmatched (730262; dense-flint class)` | Explicit unmatched/proprietary annotation |
| 13 | Element 6 | abbe | `Unmatched (907303; ultra-high-index flint class)` | Explicit unmatched/proprietary annotation |
| 16A | Element 8 | abbe | `Unmatched (581465; barium-flint class; nearest public candidate J-BAF3, Δnd +0.00134, Δνd -0.02)` | Explicit unmatched/proprietary annotation |
| 19 | Element 10 | abbe | `Unmatched (810331; lanthanum-flint class; nearest public candidate J-LASFH6, Δnd -0.00430, Δνd +0.24)` | Explicit unmatched/proprietary annotation |

### [NIKON ULTRA-MICRO-NIKKOR 29.5mm f/1.2](../../src/lens-data/nikon/NikonUltraMicroNikkor295mmf12.data.ts) - 44.4% trusted (4/9); 44.4% Sellmeier (4/9) - GB 1,050,055

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched (F5-class patent e-line value; no verified d-line catalog identity)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched low-index crown 449/670 (patent e-line index stored)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched SF8-class dense flint (patent e-line index stored)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (LAK9-class patent e-line value; no verified d-line catalog identity)` | Explicit unmatched/proprietary annotation |
| 11 | Element 7 | abbe | `Unmatched (F8-class light flint; patent e-line index stored)` | Explicit unmatched/proprietary annotation |

### [DALLMEYER SEPTAC 100mm f/1.5 (GB 553,844 Design)](../../src/lens-data/dallmeyer/DallmeyerGB553844.data.ts) - 42.9% trusted (3/7); 42.9% Sellmeier (3/7) - GB 553,844 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.6436 / ν 48.3)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.6436 / ν 48.3)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nD 1.5100 / ν 64.5)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | abbe | `Unmatched (nD 1.6435 / ν 48.3)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA R-BIOTAR 100mm f/0.9 (US 1,967,836 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaRBiotarUS1967836.data.ts) - 40.0% trusted (2/5); 40.0% Sellmeier (2/5) - US 1,967,836 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.63753 / ν 56.1)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nd 1.75823 / ν 27.4)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (nd 1.75823 / ν 27.4)` | Explicit unmatched/proprietary annotation |

### [HASSELKUS & RICHMOND 195mm f/5.6 (US 2,116,264 Design)](../../src/lens-data/unattributed/HasselkusRichmondUS2116264.data.ts) - 40.0% trusted (2/5); 40.0% Sellmeier (2/5) - US 2,116,264 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element I | abbe | `Unmatched (Nd 1.6202 / V 60.4)` | Explicit unmatched/proprietary annotation |
| 7 | Element IV | abbe | `Unmatched (Nd 1.6202 / V 60.4)` | Explicit unmatched/proprietary annotation |
| 9 | Element V | abbe | `Unmatched (Nd 1.6202 / V 60.4)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/5.6 (US 2,380,207 Design)](../../src/lens-data/kodak/KodakUS2380207.data.ts) - 40.0% trusted (2/5); 40.0% Sellmeier (2/5) - US 2,380,207 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (nD 1.656 / ν 40.5)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (nD 1.755 / ν 47.2)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nD 1.755 / ν 47.2)` | Explicit unmatched/proprietary annotation |

### [KODAK 98mm f/7 (US 1,352,028 Design)](../../src/lens-data/kodak/KodakUS1352028.data.ts) - 40.0% trusted (2/5); 40.0% Sellmeier (2/5) - US 1,352,028 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (nD 1.52650 / V 58.4, silicate crown)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (nD 1.52110 / V 51.8, telescope flint)` | Explicit unmatched/proprietary annotation |
| 6 | Element 5 | abbe | `Unmatched (nD 1.61088 / V 57.2, barium crown)` | Explicit unmatched/proprietary annotation |

### [KODAK ENLARGING EKTAR 100mm f/4.5](../../src/lens-data/kodak/KodakEnlargingEktar100mmf45.data.ts) - 40.0% trusted (2/5); 40.0% Sellmeier (2/5) - US 2,279,384

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (vintage barium crown class, 611/572)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (vintage dense flint class, 605/382)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (vintage high-index lanthanum flint class, 744/458)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER SKOPARON 35mm f/3.5](../../src/lens-data/voigtlander/VoigtlanderSkoparon35mmf35.data.ts) - 40.0% trusted (2/5); 40.0% Sellmeier (2/5) - US 2,746,351 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (patent nd 1.46522, νd 65.2; the nearest catalog row, FK3, is 0.57 off in νd)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (patent nd 1.65770, νd 51.2; the nearest catalog rows, N-SSK5 and S-BSM25, are 0.32 off in νd)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (patent nd 1.60266, νd 38.4; the nearest catalog rows, F5 and E-F5, are 0.37 off in νd)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER APO-LANTHAR 50mm f/2 Aspherical](../../src/lens-data/voigtlander/VoigtlanderApoLanthar50f2.data.ts) - 40.0% trusted (4/10); 40.0% Sellmeier (4/10) - JP 2021-043376 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (patent glass; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 3A | Element 2 | abbe | `Unmatched (patent nd=1.85249, νd=42.08; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (patent glass; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 12 | Element 6 | abbe | `Unmatched (patent nd=1.70269, νd=34.87; partial dispersion unspecified)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (patent nd=1.79334, νd=47.18; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 16 | Element 9 | abbe | `Unmatched (patent nd=1.55362, νd=45.38; supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [LAOWA 100mm f/2.8 Tilt-Shift 1× Macro](../../src/lens-data/laowa/Laowa100mmf28TiltShift1xMacro.data.ts) - 38.5% trusted (5/13); 38.5% Sellmeier (5/13) - CN 118584637 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (native nd=1.53031, vd=67.42; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (native nd=1.87510, vd=45.25; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (native nd=1.89141, vd=33.77; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (native nd=1.78737, vd=23.92; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 | abbe | `Unmatched (native nd=1.91392, vd=23.35; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 16 | Element 9 | abbe | `Unmatched (native nd=1.88564, vd=21.55; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 19 | Element 11 | abbe | `Unmatched (native nd=1.90326, vd=27.29; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 23 | Element 13 | abbe | `Unmatched (native nd=1.87156, vd=41.46; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA 100mm f/1.4 (US 2,254,511 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS2254511.data.ts) - 37.5% trusted (3/8); 37.5% Sellmeier (3/8) - US 2,254,511 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.6202 / νd 60.3)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nd 1.4450 / νd 68.4)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (nd 1.7219 / νd 28.1)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | abbe | `Unmatched (nd 1.5150 / νd 50.0)` | Explicit unmatched/proprietary annotation |
| 9 | Element 7 | abbe | `Unmatched (nd 1.6689 / νd 48.8)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/1.5 (US 2,336,207 Design)](../../src/lens-data/kodak/KodakUS2336207.data.ts) - 37.5% trusted (3/8); 37.5% Sellmeier (3/8) - US 2,336,207 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.755 / ν 47.2)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.558 / ν 45.5)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | abbe | `Unmatched (nD 1.755 / ν 47.2)` | Explicit unmatched/proprietary annotation |
| 10 | Element 7 | abbe | `Unmatched (nD 1.617 / ν 38.5)` | Explicit unmatched/proprietary annotation |
| 11 | Element 8 | abbe | `Unmatched (nD 1.755 / ν 47.2)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AF 17-35mm f/3.5 G](../../src/lens-data/minolta/MinoltaAF1735mmf35G.data.ts) - 37.5% trusted (6/16); 37.5% Sellmeier (6/16) - JP H10-082954 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.85000, νd 40.04)` | Explicit unmatched/proprietary annotation |
| 3A | Element 2 aspheric layer | abbe | `Unmatched (aspheric layer, nd 1.52490, νd 49.06)` | Explicit unmatched/proprietary annotation |
| 4 | Element 2 | abbe | `Unmatched (nd 1.75450, νd 51.57)` | Explicit unmatched/proprietary annotation |
| 8 | Element 4 | abbe | `Unmatched (nd 1.80741, νd 31.59)` | Explicit unmatched/proprietary annotation |
| 12 | Element 6 | abbe | `Unmatched (nd 1.80741, νd 31.59)` | Explicit unmatched/proprietary annotation |
| 21 | Element 11 | abbe | `Unmatched (nd 1.83350, νd 21.00)` | Explicit unmatched/proprietary annotation |
| 22 | Element 12 | abbe | `Unmatched (nd 1.80500, νd 40.97)` | Explicit unmatched/proprietary annotation |
| 24 | Element 13 | abbe | `Unmatched (nd 1.49310, νd 83.58)` | Explicit unmatched/proprietary annotation |
| ... | ... | ... | ... | 2 more missing surfaces |

### [KODAK 100mm f/6.8 (US 1,880,393 Design)](../../src/lens-data/kodak/KodakUS1880393.data.ts) - 33.3% trusted (1/3); 33.3% Sellmeier (1/3) - US 1,880,393 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (barium crown, nD 1.611 / V 57.2)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (crown, nD 1.523 / V 59.0)` | Explicit unmatched/proprietary annotation |

### [LEICA TELYT-S 800mm f/6.3](../../src/lens-data/leica/LeicaTelytS800mmf63.data.ts) - 33.3% trusted (1/3); 33.3% Sellmeier (1/3) - US 3,536,379

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (Leitz proprietary/custom recipe; N-BAF10 coordinate-near only)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (Leitz proprietary fluorophosphate APD glass; exact recipe published)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA SONNAR 50mm f/2](../../src/lens-data/carl-zeiss-jena/ZeissJenaSonnar50f2.data.ts) - 33.3% trusted (2/6); 33.3% Sellmeier (2/6) - US 1,998,704

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched crown medium (patent optical constants; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (patent medium; supplier unspecified, patent nd=1.6711, νd=47.3)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (patent medium; supplier unspecified, patent nd=1.5647, νd=55.8)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | abbe | `Unmatched (patent medium; supplier unspecified, patent nd=1.6711, νd=47.3)` | Explicit unmatched/proprietary annotation |

### [COOKE 100mm f/2.5 (US 2,366,597 Design)](../../src/lens-data/cooke/CookeUS2366597.data.ts) - 33.3% trusted (2/6); 33.3% Sellmeier (2/6) - US 2,366,597 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.613 / ν 57.6)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nD 1.613 / ν 57.6)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nD 1.652 / ν 33.5)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | abbe | `Unmatched (nD 1.644 / ν 48.3)` | Explicit unmatched/proprietary annotation |

### [COOKE 27mm f/1.5 (US 1,955,617 Design)](../../src/lens-data/cooke/CookeUS1955617.data.ts) - 33.3% trusted (2/6); 33.3% Sellmeier (2/6) - US 1,955,617 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4 | Element 3 | abbe | `Unmatched (nD 1.6521 / ν 33.5, Chance 5093)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.6437 / ν 48.3)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nD 1.5635 / ν 42.9, Chance 8653)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (nD 1.6437 / ν 48.3)` | Explicit unmatched/proprietary annotation |

### [COOKE SPEED PANCHRO 1 in f/2 (US 1,955,591 Design)](../../src/lens-data/cooke/CookeSpeedPanchroUS1955591.data.ts) - 33.3% trusted (2/6); 33.3% Sellmeier (2/6) - US 1,955,591 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (Chance 8894, nD 1.6100 / V 53.3)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (Chance 3265, nD 1.6150 / V 56.1)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (Chance unnumbered new glass, nD 1.6437 / V 48.3)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (Chance 6665, nD 1.6234 / V 56.3)` | Explicit unmatched/proprietary annotation |

### [HASSELKUS & RICHMOND 100mm f/4 (GB 295,519 Design)](../../src/lens-data/unattributed/HasselkusRichmondGB295519.data.ts) - 33.3% trusted (2/6); 33.3% Sellmeier (2/6) - GB 295,519 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | constant | `Unmatched (nd 1.61071 / ng 1.62501)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | constant | `Unmatched (nd 1.55065 / ng 1.56616)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | constant | `Unmatched (nd 1.55065 / ng 1.56616)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | constant | `Unmatched (nd 1.61071 / ng 1.62501)` | Explicit unmatched/proprietary annotation |

### [LEITZ NOCTILUX 50mm f/1.2](../../src/lens-data/leica/LeitzNoctilux50mmf12.data.ts) - 33.3% trusted (2/6); 33.3% Sellmeier (2/6) - US 3,459,468

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (ne 1.821 / νe 45.2; no catalog row within the printed precision)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (ne 1.900 / νe 40.5; no catalog row within the printed precision)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (ne 1.844 / νe 30.0; no catalog row within the printed precision)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (ne 1.900 / νe 40.5; no catalog row within the printed precision)` | Explicit unmatched/proprietary annotation |

### [LEITZ SUMMAR 50mm f/2](../../src/lens-data/leica/LeitzSummar50mmf2.data.ts) - 33.3% trusted (2/6); 33.3% Sellmeier (2/6) - GB 423,468 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.6202 / νD 60.4; SK16-type dense crown)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.6202 / νD 60.4; SK16-type dense crown)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nD 1.6202 / νD 60.4; SK16-type dense crown)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (nD 1.6202 / νD 60.4; SK16-type dense crown)` | Explicit unmatched/proprietary annotation |

### [MEYER OPTIK GÖRLITZ DOUBLE-PLASMAT 135mm f/4.5 (patent model)](../../src/lens-data/meyer-optik-goerlitz/MeyerOptikGorlitz135mmf45DoublePlasmat.data.ts) - 33.3% trusted (2/6); 33.3% Sellmeier (2/6) - GB 135,853 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (621569 — historical D-line crown-class coordinate; supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (540473 — historical D-line low-index flint / LLF-FEL-class coordinate; supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (540473 — historical D-line low-index flint / LLF-FEL-class coordinate; supplier unresolved)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (621569 — historical D-line crown-class coordinate; supplier unresolved)` | Explicit unmatched/proprietary annotation |

### [PENTAX DA 70mm f/2.4 Limited](../../src/lens-data/pentax/PentaxDA70mmf24Limited.data.ts) - 33.3% trusted (2/6); 33.3% Sellmeier (2/6) - US 7,542,219 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 3 | Element 2 | abbe | `Unmatched lanthanum crown (682575; no exact current public catalog match)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched dense flint (794255; SF/S-TIH class)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched barium flint (676440; BaF/BaSF class)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (544601 light barium crown; not SUMITA BAK2)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA SONNAR 50mm f/1.5](../../src/lens-data/carl-zeiss-jena/ZeissSonnar50f15.data.ts) - 28.6% trusted (2/7); 28.6% Sellmeier (2/7) - US 1,975,678

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (supplier unspecified; patent nd=1.6375, νd=56.1)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (supplier unspecified; patent nd=1.6727, νd=47.3)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (patent ultra-low-index crown, nd=1.4075, νd=65.7; no practical catalog glass)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | abbe | `Unmatched (SSK51-class very dense crown, near N-SSK5; patent nd=1.6578, νd=51.2)` | Explicit unmatched/proprietary annotation |
| 9 | Element 7 | abbe | `Unmatched (supplier unspecified; patent nd=1.5488, νd=63.0)` | Explicit unmatched/proprietary annotation |

### [LEITZ 100mm f/1.3 (US 1,899,934 Figure 2 Design)](../../src/lens-data/leica/LeitzUS1899934Figure2.data.ts) - 28.6% trusted (2/7); 28.6% Sellmeier (2/7) - US 1,899,934 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.6240 / V 58.2)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.6240 / V 58.2)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nD 1.6219 / V 36.1)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.6242 / V 44.8)` | Explicit unmatched/proprietary annotation |
| 10 | Element 7 | abbe | `Unmatched (nD 1.6240 / V 58.2)` | Explicit unmatched/proprietary annotation |

### [RODENSTOCK APO-SIRONAR-W 150mm f/5.6](../../src/lens-data/rodenstock/RodenstockApoSironarW150mmf56.data.ts) - 28.6% trusted (2/7); 28.6% Sellmeier (2/7) - DE 3,907,928 C2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (520642 patent-rounded crown; no unique catalog identity)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nd=1.55 corrected from printed 1.69, vd=49.6 as printed; no unique catalog identity)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (460658 patent-rounded fluor-crown; no unique catalog identity)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 | abbe | `Unmatched (650396 patent-rounded short flint; no unique catalog identity)` | Explicit unmatched/proprietary annotation |
| 11 | Element 7 | abbe | `Unmatched (dense crown / short-flint class; patent-rounded nd=1.62, vd=53.2)` | Explicit unmatched/proprietary annotation |

### [COOKE 100mm f/2.67 (US 2,502,508 Design)](../../src/lens-data/cooke/CookeUS2502508.data.ts) - 25.0% trusted (1/4); 25.0% Sellmeier (1/4) - US 2,502,508 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.62250 / ν 60.4)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (nD 1.61380 / ν 57.5)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.51414 / ν 56.5)` | Explicit unmatched/proprietary annotation |

### [COOKE SERIES VIII TELEPHOTO 12 in f/6 (GB 198,958 Design)](../../src/lens-data/cooke/CookeSeriesVIIITelephotoGB198958.data.ts) - 25.0% trusted (1/4); 25.0% Sellmeier (1/4) - GB 198,958 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (nD 1.6515 / V 33.4, Parra-Mantois 6661)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nD 1.5732 / V 51.9, Parra-Mantois 6062)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (nD 1.6117 / V 37.4, Parra-Mantois 6695)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MC W.ROKKOR-X 35mm f/1.8](../../src/lens-data/minolta/MinoltaMCWRokkorX35mmf18.data.ts) - 25.0% trusted (2/8); 25.0% Sellmeier (2/8) - JP S45-39874 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 2 | Element 2 | abbe | `Unmatched (nd 1.6176, νd 52.7 as printed; no exact catalog row)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nd 1.6775, νd 55.4 as printed; no exact catalog row)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nd 1.6775, νd 55.4 as printed; no exact catalog row)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 | abbe | `Unmatched (nd 1.7080, νd 53.3 as printed; no exact catalog row)` | Explicit unmatched/proprietary annotation |
| 12 | Element 7 | abbe | `Unmatched (nd 1.7557, νd 27.2 as printed; no exact catalog row)` | Explicit unmatched/proprietary annotation |
| 13 | Element 8 | abbe | `Unmatched (nd 1.7080, νd 53.3 as printed; no exact catalog row)` | Explicit unmatched/proprietary annotation |

### [NIKON AF NIKKOR 85mm f/1.4 D IF](../../src/lens-data/nikon/Nikon85f14D.data.ts) - 22.2% trusted (2/9); 22.2% Sellmeier (2/9) - US 5,640,277 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (low-dispersion glass)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (high-index positive glass)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (high-dispersion flint)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (high-index positive glass)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (high-dispersion flint)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (very high-index positive glass)` | Explicit unmatched/proprietary annotation |
| 15 | Element 8 | abbe | `Unmatched (high-index positive glass)` | Explicit unmatched/proprietary annotation |

### [PANASONIC LEICA DG SUMMILUX 15mm f/1.7 ASPH.](../../src/lens-data/panasonic/PanasonicLeicaDG15mmf17.data.ts) - 22.2% trusted (2/9); 22.2% Sellmeier (2/9) - US 2015/0268449 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `FPL51 class (499/801, OHARA family)` | No catalog match |
| 3A | Element 2 | abbe | `585417 — light flint (patent nd=1.58542, nu_d=41.7)` | No catalog match |
| 5 | Element 3 | abbe | `882408 — high-index lanthanum glass (patent nd=1.88234, nu_d=40.8)` | No catalog match |
| 6 | Element 4 | abbe | `754260 — dense flint (patent nd=1.75409, nu_d=26.0)` | No catalog match |
| 8 | Element 5 | abbe | `916364 — high-index lanthanum glass (patent nd=1.91597, nu_d=36.4)` | No catalog match |
| 11 | Element 6 | abbe | `786275 — dense flint (patent nd=1.78630, nu_d=27.5)` | No catalog match |
| 12 | Element 7 | abbe | `769497 — lanthanum crown (patent nd=1.76864, nu_d=49.7)` | No catalog match |

### [COOKE 100mm f/2.8 (US 2,433,438 Design)](../../src/lens-data/cooke/CookeUS2433438.data.ts) - 20.0% trusted (1/5); 20.0% Sellmeier (1/5) - US 2,433,438 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.623 / ν 60.3)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (nD 1.699 / ν 30.5)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nD 1.623 / ν 60.3)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nD 1.613 / ν 57.6)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/6 (US 1,880,394 Design)](../../src/lens-data/kodak/KodakUS1880394.data.ts) - 20.0% trusted (1/5); 20.0% Sellmeier (1/5) - US 1,880,394 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.61088 / ν 57.2)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.61088 / ν 57.2)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.52301 / ν 50.5)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nD 1.61088 / ν 57.2)` | Explicit unmatched/proprietary annotation |

### [NIKON NIKKOR 800mm f/8 ED](../../src/lens-data/nikon/NikonNikkor800mmf8ED.data.ts) - 20.0% trusted (1/5); 20.0% Sellmeier (1/5) - JP S54-16855 B2

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.50032 / νd 81.9)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nd 1.61266 / νd 44.3)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (nd 1.51885 / νd 59.0)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (nd 1.62399 / νd 47.0)` | Explicit unmatched/proprietary annotation |

### [LEICA SUMMICRON-SL 50mm f/2 ASPH.](../../src/lens-data/leica/LeicaSummicronSl50mmF2Asph.data.ts) - 20.0% trusted (2/10); 20.0% Sellmeier (2/10) - JP 2022-182997 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (patent nd=1.85996, νd=30.5; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (patent nd=1.65794, νd=31.1; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 6 | L3–L4 cement layer | abbe | `Optical cement (patent nd=1.56732, vd=42.8)` | No catalog match |
| 7 | Element 4 | abbe | `Unmatched (patent nd=1.59269, νd=65.3; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 12A | Element 6 | abbe | `Unmatched (patent nd=1.51570, νd=55.8; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 14A | Element 7 | abbe | `Unmatched (patent nd=1.51607, νd=56.3; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 16A | Element 8 | abbe | `Unmatched (patent nd=1.51570, νd=55.8; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 18 | Element 9 | abbe | `Unmatched (patent nd=1.54157, νd=51.7; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA FLEKTOGON 35mm f/2.8](../../src/lens-data/carl-zeiss-jena/ZeissFlektogon35mmf28.data.ts) - 16.7% trusted (1/6); 16.7% Sellmeier (1/6) - US 2,793,565 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element I | abbe | `Unmatched (crown; patent nd = 1.6224, νd = 60.3)` | Explicit unmatched/proprietary annotation |
| 3 | Element II | abbe | `Unmatched (flint; patent nd = 1.6051, νd = 42.2)` | Explicit unmatched/proprietary annotation |
| 5 | Element III | abbe | `Unmatched (dense crown; patent nd = 1.6583, νd = 51.0)` | Explicit unmatched/proprietary annotation |
| 8 | Element V | abbe | `Unmatched (dense flint; patent nd = 1.7588, νd = 26.7)` | Explicit unmatched/proprietary annotation |
| 10 | Element VI | abbe | `Unmatched (crown; patent nd = 1.6224, νd = 60.3)` | Explicit unmatched/proprietary annotation |

### [KODAK AERO EKTAR 6 in f/3.5](../../src/lens-data/kodak/KodakAeroEktar6inf35.data.ts) - 16.7% trusted (1/6); 16.7% Sellmeier (1/6) - US 2,983,193

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (Kodak proprietary high-index lanthanum flint, 740/458)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (Kodak proprietary high-index crown, 693/562)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (Kodak proprietary dense flint, 683/309)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (Kodak proprietary lanthanum flint, 740/439)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (Kodak proprietary high-index lanthanum flint, 740/464)` | Explicit unmatched/proprietary annotation |

### [LEITZ 100mm f/2 (US 1,899,934 Figure 1 Design)](../../src/lens-data/leica/LeitzUS1899934Figure1.data.ts) - 16.7% trusted (1/6); 16.7% Sellmeier (1/6) - US 1,899,934 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.6185 / V 60.5)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.6185 / V 60.5)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.6034 / V 38.0)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (nD 1.6034 / V 38.0)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (nD 1.6580 / V 51.4)` | Explicit unmatched/proprietary annotation |

### [MINOLTA MD ROKKOR 45mm f/2](../../src/lens-data/minolta/MinoltaRokkor45mmf2MD.data.ts) - 16.7% trusted (1/6); 16.7% Sellmeier (1/6) - US 4,277,149

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `781445 - lanthanum flint (catalog unresolved)` | No catalog match |
| 3 | Element 2 | abbe | `750501 - lanthanum crown (catalog unresolved)` | No catalog match |
| 5 | Element 3 | abbe | `701301 - dense flint (catalog unresolved)` | No catalog match |
| 7 | Element 4 | abbe | `640353 - medium flint (catalog unresolved)` | No catalog match |
| 8 | Element 5 | abbe | `755501 - lanthanum crown (catalog unresolved)` | No catalog match |

### [APPLE WIDE 4.36mm f/1.6 (Apple iPhone 12)](../../src/lens-data/apple/AppleiPhone12MainWideCameraLens.data.ts) - 14.3% trusted (1/7); 14.3% Sellmeier (1/7) - US 2018/0364457 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4A | Element 2 | abbe | `Unmatched (545560 patent material coordinate)` | Explicit unmatched/proprietary annotation |
| 6A | Element 3 | abbe | `Unmatched (671195 patent material coordinate)` | Explicit unmatched/proprietary annotation |
| 8A | Element 4 | abbe | `Unmatched (545560 patent material coordinate)` | Explicit unmatched/proprietary annotation |
| 10A | Element 5 | abbe | `Unmatched (671195 patent material coordinate)` | Explicit unmatched/proprietary annotation |
| 12A | Element 6 | abbe | `Unmatched (545560 patent material coordinate)` | Explicit unmatched/proprietary annotation |
| 14A | Element 7 | abbe | `Unmatched (545560 patent material coordinate)` | Explicit unmatched/proprietary annotation |

### [BAUSCH & LOMB 100mm f/1.5 (US 2,124,356 Design)](../../src/lens-data/bausch-lomb/BauschLombUS2124356.data.ts) - 14.3% trusted (1/7); 14.3% Sellmeier (1/7) - US 2,124,356 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | L1 | abbe | `Unmatched (dense barium crown, nD 1.6369 / V 56.0)` | Explicit unmatched/proprietary annotation |
| 3 | L2 | abbe | `Unmatched (barium flint, nD 1.6707 / V 47.4)` | Explicit unmatched/proprietary annotation |
| 5 | L4 | abbe | `Unmatched (dense flint, nD 1.6890 / V 30.9)` | Explicit unmatched/proprietary annotation |
| 7 | L5 | abbe | `Unmatched (extra-dense barium crown, nD 1.6574 / V 50.8)` | Explicit unmatched/proprietary annotation |
| 8 | L6 | abbe | `Unmatched (barium light flint, nD 1.54832 / V 53.3)` | Explicit unmatched/proprietary annotation |
| 9 | L7 | abbe | `Unmatched (extra-dense barium crown, nD 1.6574 / V 50.8)` | Explicit unmatched/proprietary annotation |

### [COOKE 100mm f/1.5 (US 2,398,680 Design)](../../src/lens-data/cooke/CookeUS2398680.data.ts) - 14.3% trusted (1/7); 14.3% Sellmeier (1/7) - US 2,398,680 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.6135 / ν 59.3)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.6431 / ν 48.3)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nD 1.67605 / ν 32.3)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nD 1.7445 / ν 45.8)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (nD 1.613 / ν 59.3)` | Explicit unmatched/proprietary annotation |
| 11 | Element 7 | abbe | `Unmatched (nD 1.6135 / ν 59.3)` | Explicit unmatched/proprietary annotation |

### [NIKON AF ZOOM-MICRO NIKKOR 70-180mm f/4.5-5.6 D ED](../../src/lens-data/nikon/NikonAFZoomMicro70180mmf4556D.data.ts) - 11.1% trusted (2/18); 11.1% Sellmeier (2/18) - US 5,717,527

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (785261 dense flint)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (805255 dense flint)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (640600 crown)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (804339 high-index glass, dispersion unverified)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (740282 dense flint)` | Explicit unmatched/proprietary annotation |
| 11 | Element 6 | abbe | `Unmatched (773495 high-index crown)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (740282 dense flint)` | Explicit unmatched/proprietary annotation |
| 14 | Element 8 | abbe | `Unmatched (498825 ED-class glass)` | Explicit unmatched/proprietary annotation |
| ... | ... | ... | ... | 8 more missing surfaces |

### [EMIL BUSCH 210mm f/11 (US 759,537 Design)](../../src/lens-data/busch/EmilBuschUS759537.data.ts) - 0.0% trusted (0/2); 0.0% Sellmeier (0/2) - US 759,537 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | constant | `Unmatched (Schott O. 318; nD 1.6031, nG′ 1.62386, no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | constant | `Unmatched (Schott O. 802; nD 1.4967, nG′ 1.50627, no Abbe number printed)` | Explicit unmatched/proprietary annotation |

### [FRENCH LANDSCAPE f/12.1 (von Rohr 1899, Fig. 54)](../../src/lens-data/literature/FrenchLandscapeVonRohr1899.data.ts) - 0.0% trusted (0/2); 0.0% Sellmeier (0/2)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Old silicate flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 2 | Old silicate crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [GOERZ 100mm f/9 (US 1,643,865 Design)](../../src/lens-data/goerz/GoerzUS1643865.data.ts) - 0.0% trusted (0/2); 0.0% Sellmeier (0/2) - US 1,643,865 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.5096 / V 63.4, Sendlinger crown 510/634)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (nD 1.5490 / V 47.1, Sendlinger flint 549/471)` | Explicit unmatched/proprietary annotation |

### [STEINHEIL PERISKOP f/40 (von Rohr 1899, Fig. 109)](../../src/lens-data/literature/SteinheilPeriskop1865VonRohr1899.data.ts) - 0.0% trusted (0/2); 0.0% Sellmeier (0/2)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 3 | Crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA ANASTIGMAT-SATZLINSE 500mm f/13 (CH 6329 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaAnastigmatSatzlinse500mmf13CH6329.data.ts) - 0.0% trusted (0/3); 0.0% Sellmeier (0/3) - CH 6329

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Ordinary silicate crown | constant | `Unmatched (CH 6329 nD/nG₁ only, no nC or nF published)` | Explicit unmatched/proprietary annotation |
| 2 | Baryta light flint | constant | `Unmatched (CH 6329 nD/nG₁ only, no nC or nF published)` | Explicit unmatched/proprietary annotation |
| 3 | Heaviest baryta crown | constant | `Unmatched (CH 6329 nD/nG₁ only, no nC or nF published)` | Explicit unmatched/proprietary annotation |

### [DALLMEYER RAPID LANDSCAPE f/11 (von Rohr 1899, Fig. 77)](../../src/lens-data/literature/DallmeyerRapidLandscape1865VonRohr1899.data.ts) - 0.0% trusted (0/3); 0.0% Sellmeier (0/3)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 2 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 3 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/2.5 (US 1,620,339 Design)](../../src/lens-data/kodak/KodakUS1620339.data.ts) - 0.0% trusted (0/3); 0.0% Sellmeier (0/3) - US 1,620,339 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (white optical crown, nD 1.523 / V 59.0)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (dense flint, nD 1.617 / V 36.4)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (white optical crown, nD 1.523 / V 59.0)` | Explicit unmatched/proprietary annotation |

### [KODAK 100mm f/8 (US 1,658,365 Design)](../../src/lens-data/kodak/KodakUS1658365.data.ts) - 0.0% trusted (0/3); 0.0% Sellmeier (0/3) - US 1,658,365 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (barium crown, nD 1.611 / V 57.2)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (light flint, nD 1.575 / V 42.7)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (barium crown, nD 1.611 / V 57.2)` | Explicit unmatched/proprietary annotation |

### [NIKON UV-NIKKOR AUTO 55mm f/4](../../src/lens-data/nikon/NikonUvNikkor55mmf4.data.ts) - 0.0% trusted (0/3); 0.0% Sellmeier (0/3) - JP S42-9417 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched UV crown (BK7/S-BSL7 class; stored index is n365=1.537, not catalog nd)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched UV light flint (J-LLF2/S-TIL2 class; stored index is n365=1.56818, not catalog nd)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched UV crown (BK7/S-BSL7 class; stored index is n365=1.537, not catalog nd)` | Explicit unmatched/proprietary annotation |

### [BIELICKE 100mm f/2 (US 1,540,752 Design)](../../src/lens-data/unattributed/BielickeUS1540752.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 1,540,752 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element I | constant | `Unmatched (nD 1.60958, nG′ 1.62273; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 3 | Element II | constant | `Unmatched (nD 1.67330, nG′ 1.70141; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 5 | Element III | constant | `Unmatched (nD 1.60958, nG′ 1.62273; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 7 | Element IV | constant | `Unmatched (nD 1.60958, nG′ 1.62273; no Abbe number printed)` | Explicit unmatched/proprietary annotation |

### [BUSCH PANTOSKOP f/30.4 (von Rohr 1899, Fig. 108)](../../src/lens-data/literature/BuschPantoskop1865VonRohr1899.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 2 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 4 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 5 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [C. P. GOERZ 100mm f/3.5 (US 912,352 Design)](../../src/lens-data/goerz/CPGoerzUS912352.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 912,352 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.6141 / V 56.44; no glass name printed)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.6051 / V 38.15; no glass name printed)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (nD 1.5513 / V 45.19; no glass name printed)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (nD 1.6141 / V 56.44; no glass name printed)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA 100mm f/12.5 (US 895,045 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS895045.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 895,045 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | constant | `Unmatched (nD 1.6489, nG′ 1.6744; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | constant | `Unmatched (nD 1.6031, nG′ 1.6239; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | constant | `Unmatched (nD 1.5154, nG′ 1.5275; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | constant | `Unmatched (nD 1.6112, nG′ 1.6260; no Abbe number printed)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA ANASTIGMATLINSE f/12.5 (von Rohr 1899, Fig. 140)](../../src/lens-data/literature/CarlZeissJenaAnastigmatlinseVonRohr1899.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Lower-index negative (new pair) | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 2 | Higher-index positive (new pair) | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 3 | Lower-index positive (old pair) | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 4 | Higher-index negative (old pair) | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA PROTARLINSE 100mm f/12.5 (US 1,021,337 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaProtarlinseUS1021337.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 1,021,337 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | constant | `Unmatched (nD 1.4979 / nG′ 1.5074; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | constant | `Unmatched (nD 1.6227 / nG′ 1.6308 as printed; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 3 | Element 3 | constant | `Unmatched (nD 1.5813 / nG′ 1.5952; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 4 | Element 4 | constant | `Unmatched (nD 1.6275 / nG′ 1.6487; no Abbe number printed)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA SPHAEROGON 100mm f/8 (US 2,126,126 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaSphaerogonUS2126126.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 2,126,126 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.62313 / ν 57.0)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nd 1.51746 / ν 58.9)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (nd 1.55088 / ν 49.6)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nd 1.60284 / ν 60.6)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA TELEPHOTO 100mm f/6.3 (US 1,485,515 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaTelephotoUS1485515.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 1,485,515 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element I | constant | `Unmatched (nD 1.59234, nG′ 1.60464; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 3 | Element II | constant | `Unmatched (nD 1.59704, nG′ 1.61718; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 5 | Element III | constant | `Unmatched (nD 1.62410, nG′ 1.64732; no Abbe number printed)` | Explicit unmatched/proprietary annotation |
| 6 | Element IV | constant | `Unmatched (nD 1.49900, nG′ 1.50840; no Abbe number printed)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA TESSAR 144mm f/5.5](../../src/lens-data/carl-zeiss-jena/ZeissTessar144f55.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 721,240

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched patent medium (Abbe estimated; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched patent medium (Abbe estimated; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched patent medium (Abbe estimated; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched patent medium (Abbe estimated; supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [COOKE 10 in f/3.1 (US 1,484,853 Design)](../../src/lens-data/cooke/CookeUS1484853.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 1,484,853 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.509 / V 64.3, Chance type 646)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (nD 1.651 / V 33.5, Chance type 5093)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nD 1.509 / V 64.3, Chance type 646)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (nD 1.651 / V 33.5, Chance type 5093)` | Explicit unmatched/proprietary annotation |

### [COOKE 100mm f/4.5 (US 1,361,207 Example II Design)](../../src/lens-data/cooke/CookeUS1361207ExampleII.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 1,361,207 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element I | abbe | `Unmatched (nD 1.6116 / V 56.4, dense baryta crown)` | Explicit unmatched/proprietary annotation |
| 3 | Element II | abbe | `Unmatched (nD 1.6206 / V 36.2, heavy flint)` | Explicit unmatched/proprietary annotation |
| 5 | Element III | abbe | `Unmatched (nD 1.6206 / V 36.2, heavy flint)` | Explicit unmatched/proprietary annotation |
| 7 | Element IV | abbe | `Unmatched (nD 1.6116 / V 56.4, dense baryta crown)` | Explicit unmatched/proprietary annotation |

### [FUJIFILM FUJINAR 210mm f/4.5](../../src/lens-data/fujifilm/FujifilmFujinar210mmf45.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - JP S29-2685 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | constant | `Unmatched (N=1.6126; Abbe number and spectral reference not published)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | constant | `Unmatched (N=1.5783; Abbe number and spectral reference not published)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | constant | `Unmatched (N=1.5293; Abbe number and spectral reference not published)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | constant | `Unmatched (N=1.6227; Abbe number and spectral reference not published)` | Explicit unmatched/proprietary annotation |

### [GOERZ 100mm f/6 (US 2,383,115 Design)](../../src/lens-data/goerz/GoerzUS2383115.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 2,383,115 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.588 / ν 53.4)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.636 / ν 34.8)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (nD 1.636 / ν 34.8)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (nD 1.588 / ν 53.4)` | Explicit unmatched/proprietary annotation |

### [GOERZ DOUBLE OBJECTIVE 240mm f/7.6 (GB 1898/12,859 Design)](../../src/lens-data/goerz/GoerzDoubleObjective240mmf76GB189812859.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - GB 1898/12,859

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Heaviest baryta crown | abbe | `Unmatched (GB 1898/12,859 nD/νD only)` | Explicit unmatched/proprietary annotation |
| 3 | Borosilicate flint | abbe | `Unmatched (GB 1898/12,859 nD/νD only)` | Explicit unmatched/proprietary annotation |
| 5 | Borosilicate flint | abbe | `Unmatched (GB 1898/12,859 nD/νD only)` | Explicit unmatched/proprietary annotation |
| 7 | Heaviest baryta crown | abbe | `Unmatched (GB 1898/12,859 nD/νD only)` | Explicit unmatched/proprietary annotation |

### [KODAK ANASTIGMAT 100mm f/2 (US 1,620,337 Design)](../../src/lens-data/kodak/KodakAnastigmatUS1620337.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 1,620,337 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | L1 | abbe | `Unmatched (barium crown, nD 1.61088 / V 57.2)` | Explicit unmatched/proprietary annotation |
| 3 | L2 | abbe | `Unmatched (dense flint, nD 1.61680 / V 36.4)` | Explicit unmatched/proprietary annotation |
| 5 | L3 | abbe | `Unmatched (dense flint, nD 1.61680 / V 36.4)` | Explicit unmatched/proprietary annotation |
| 7 | L4 | abbe | `Unmatched (barium crown, nD 1.61088 / V 57.2)` | Explicit unmatched/proprietary annotation |

### [PETZVAL LANDSCAPE SECOND FORM f/8.1 (von Rohr 1899, Fig. 103)](../../src/lens-data/literature/PetzvalLandscape1856VonRohr1899.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 2 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 4 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 6 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [PROJECTION OPTICS 100mm f/2.2 (US 1,415,002 Design)](../../src/lens-data/projection-optics/ProjectionOpticsUS1415002.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 1,415,002 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element I | abbe | `Unmatched (crown, nD 1.5160 / V 63.8)` | Explicit unmatched/proprietary annotation |
| 2 | Element II | abbe | `Unmatched (flint, nD 1.6182 / V 36.4)` | Explicit unmatched/proprietary annotation |
| 4 | Element III | abbe | `Unmatched (flint, nD 1.6182 / V 36.4)` | Explicit unmatched/proprietary annotation |
| 6 | Element IV | abbe | `Unmatched (crown, nD 1.5160 / V 63.8)` | Explicit unmatched/proprietary annotation |

### [PROJECTION OPTICS SUPER-LITE 100mm f/2.2 (US 1,479,251 Design)](../../src/lens-data/projection-optics/ProjectionOpticsSuperLiteUS1479251.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 1,479,251 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element I | abbe | `Unmatched (borosilicate crown, nD 1.5160 / V 63.8)` | Explicit unmatched/proprietary annotation |
| 2 | Element II | abbe | `Unmatched (dense flint, nD 1.6182 / V 36.4)` | Explicit unmatched/proprietary annotation |
| 4 | Element III | abbe | `Unmatched (borosilicate crown, nD 1.5160 / V 63.8)` | Explicit unmatched/proprietary annotation |
| 5 | Element IV | abbe | `Unmatched (dense flint, nD 1.6182 / V 36.4)` | Explicit unmatched/proprietary annotation |

### [ROSS DOUBLET f/19.4 (von Rohr 1899, Fig. 76)](../../src/lens-data/literature/RossDoublet1864VonRohr1899.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 2 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 4 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 5 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [SCHNEIDER-KREUZNACH XENAR 200mm f/3.5 (US 2,084,714 Design)](../../src/lens-data/schneider-kreuznach/SchneiderXenarUS2084714.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - US 2,084,714 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.6202 / V 60.0; no glass name printed)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.5785 / V 42.3; no glass name printed)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (nD 1.5315 / V 49.1; no glass name printed)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.6202 / V 60.0; no glass name printed)` | Explicit unmatched/proprietary annotation |

### [STEINHEIL APLANAT SECOND FORM f/7.7 (von Rohr 1899, Fig. 111)](../../src/lens-data/literature/SteinheilAplanatSecondFormVonRohr1899.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Higher-index flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 2 | Lower-index flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 4 | Lower-index flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 5 | Higher-index flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER CEMENTED-REAR PETZVAL PORTRAIT f/3.5 (von Rohr 1899, Fig. 107)](../../src/lens-data/literature/VoigtlanderPortrait1878VonRohr1899.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 2 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 4 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 5 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER CINE-TELE-ANASTIGMAT 100mm f/4.5 (patent model)](../../src/lens-data/voigtlander/VoigtlanderCineTeleAnastigmat100mmf45.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4) - DE 444150 C

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (vintage crown; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (vintage flint; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (vintage light flint; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (vintage flint; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER PETZVAL LANDSCAPE FIRST FORM f/8.1 (von Rohr 1899, Fig. 101)](../../src/lens-data/literature/PetzvalLandscape1840VonRohr1899.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 2 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 4 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 6 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER PETZVAL PORTRAIT f/3.4 (von Rohr 1899, Fig. 100)](../../src/lens-data/literature/VoigtlanderPetzvalPortrait1840VonRohr1899.data.ts) - 0.0% trusted (0/4); 0.0% Sellmeier (0/4)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 2 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 4 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 6 | Old low-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [BOOTH 100mm f/3 (US 1,421,156 Design)](../../src/lens-data/unattributed/BoothUS1421156.data.ts) - 0.0% trusted (0/5); 0.0% Sellmeier (0/5) - US 1,421,156 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | constant | `Unmatched (nD 1.6109, nG′ 1.62411)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | constant | `Unmatched (nD 1.5485, nG′ 1.56424)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | constant | `Unmatched (nD 1.5485, nG′ 1.56424)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | constant | `Unmatched (nD 1.5485, nG′ 1.56424)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | constant | `Unmatched (nD 1.6109, nG′ 1.62411)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA ABBE–RUDOLPH TRIPLET f/7.2 (von Rohr 1899, Fig. 125)](../../src/lens-data/literature/CarlZeissJenaAbbeRudolphTripletVonRohr1899.data.ts) - 0.0% trusted (0/5); 0.0% Sellmeier (0/5)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Front collective lens | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 3 | Middle lens, front shell | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 4 | Middle lens, biconvex core | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 5 | Middle lens, rear shell | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 7 | Rear collective lens | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [COOKE 100mm f/2.5 (US 2,298,993 Design)](../../src/lens-data/cooke/CookeUS2298993.data.ts) - 0.0% trusted (0/5); 0.0% Sellmeier (0/5) - US 2,298,993 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.644 / ν 48.3)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.613 / ν 59.3)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (nD 1.652 / ν 33.5)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (nD 1.652 / ν 33.5)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (nD 1.644 / ν 48.3)` | Explicit unmatched/proprietary annotation |

### [SCHNEIDER-KREUZNACH TELE-XENAR 180mm f/4.5](../../src/lens-data/schneider-kreuznach/SchneiderTeleXenar180mmf45.data.ts) - 0.0% trusted (0/5); 0.0% Sellmeier (0/5) - DE 471565 C

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (BK7/BSL7-class coordinate; historical yellow-ray source; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (F2/PBM2-class coordinate; historical yellow-ray source; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (BK7/BSL7-class coordinate; historical yellow-ray source; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (SF2/H-ZF1A-class coordinate; historical yellow-ray source; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (source yellow-ray n=1.5250, v=62.3)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER DYNAR 100mm f/6](../../src/lens-data/voigtlander/VoigtlanderDynarF6.data.ts) - 0.0% trusted (0/5); 0.0% Sellmeier (0/5) - US 765,006 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Front crown | constant | `Unmatched (vintage heaviest baryta crown; patent nD=1.61330, nG′=1.62723)` | Explicit unmatched/proprietary annotation |
| 2 | Front flint | constant | `Unmatched (vintage light baryta flint; patent nD=1.56980, nG′=1.58410)` | Explicit unmatched/proprietary annotation |
| 4 | Central singlet | constant | `Unmatched (vintage heavy silicate flint; patent nD=1.60611, nG′=1.62424)` | Explicit unmatched/proprietary annotation |
| 6 | Rear silicate | constant | `Unmatched (vintage silicate glass; patent nD=1.53780, nG′=1.55143)` | Explicit unmatched/proprietary annotation |
| 7 | Rear crown | constant | `Unmatched (vintage heavy baryta crown; patent nD=1.61330, nG′=1.62723)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER HELIAR (Symmetric) f/4](../../src/lens-data/voigtlander/VoigtlanderHeliar.data.ts) - 0.0% trusted (0/5); 0.0% Sellmeier (0/5) - US 716,035

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element a (front) | abbe | `Unmatched Glass I (patent nD; estimated Abbe 42; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 2 | Element b (front) | abbe | `Unmatched Glass II (patent nD; estimated Abbe 57; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 4 | Element c (central) | abbe | `Unmatched Glass I (patent nD; estimated Abbe 42; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 6 | Element b′ (rear) | abbe | `Unmatched Glass II (patent nD; estimated Abbe 57; supplier unspecified)` | Explicit unmatched/proprietary annotation |
| 7 | Element a′ (rear) | abbe | `Unmatched Glass I (patent nD; estimated Abbe 42; supplier unspecified)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER HELIAR 100mm f/4.5 (Second Asymmetric Form)](../../src/lens-data/voigtlander/VoigtlanderHeliarF45SecondAsymmetric.data.ts) - 0.0% trusted (0/5); 0.0% Sellmeier (0/5) - DE 143889 C

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element a1 | constant | `Unmatched (DE143889C a1; historical nD/nG′ pair only)` | Explicit unmatched/proprietary annotation |
| 2 | Element b1 | constant | `Unmatched (DE143889C b1; historical nD/nG′ pair only)` | Explicit unmatched/proprietary annotation |
| 4 | Element c | constant | `Unmatched (DE143889C c; historical nD/nG′ pair only)` | Explicit unmatched/proprietary annotation |
| 6 | Element b2 | constant | `Unmatched (DE143889C b2; historical nD/nG′ pair only)` | Explicit unmatched/proprietary annotation |
| 7 | Element a2 | constant | `Unmatched (DE143889C a2; historical nD/nG′ pair only)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER TELE-DYNAR 100mm f/6.3 (patent-normalized)](../../src/lens-data/voigtlander/VoigtlanderTeleDynar100mmf63.data.ts) - 0.0% trusted (0/5); 0.0% Sellmeier (0/5) - DE 444150 C

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (vintage crown; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (vintage flint; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (vintage light flint; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (vintage crown; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (vintage flint; native sodium D coordinates)` | Explicit unmatched/proprietary annotation |

### [APPLE WIDE 4.10mm f/1.8 (Apple iPhone 7)](../../src/lens-data/apple/AppleiPhone7WideCameraLens.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - US 2016/0341934 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 4A | Element 1 | abbe | `Unmatched (patent-specified plastic, nd=1.545, vd=55.9)` | Explicit unmatched/proprietary annotation |
| 6A | Element 2 | abbe | `Unmatched (patent-specified plastic, nd=1.651, vd=21.5)` | Explicit unmatched/proprietary annotation |
| 8A | Element 3 | abbe | `Unmatched (patent-specified plastic, nd=1.651, vd=21.5)` | Explicit unmatched/proprietary annotation |
| 10A | Element 4 | abbe | `Unmatched (patent-specified plastic, nd=1.545, vd=55.9)` | Explicit unmatched/proprietary annotation |
| 12A | Element 5 | abbe | `Unmatched (patent-specified plastic, nd=1.545, vd=55.9)` | Explicit unmatched/proprietary annotation |
| 14A | Element 6 | abbe | `Unmatched (patent-specified plastic, nd=1.661, vd=20.4)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA 100mm f/6.3 (US 886,416 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaUS886416.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - US 886,416 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | constant | `Unmatched (nD 1.6240, nG′ 1.6448)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | constant | `Unmatched (nD 1.5832, nG′ 1.5972)` | Explicit unmatched/proprietary annotation |
| 3 | Element 3 | constant | `Unmatched (nD 1.4626, nG′ 1.4714)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | constant | `Unmatched (nD 1.4626, nG′ 1.4714)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | constant | `Unmatched (nD 1.5832, nG′ 1.5972)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | constant | `Unmatched (nD 1.6240, nG′ 1.6448)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA ORTHOMETAR 100mm f/4.5 (US 1,792,917 Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaOrthometarUS1792917.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - US 1,792,917 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element I | abbe | `Unmatched (nD 1.61087 / V 55.8 as printed; no catalog row)` | Explicit unmatched/proprietary annotation |
| 2 | Element II | abbe | `Unmatched (nD 1.53994 / V 47.4 as printed; no catalog row)` | Explicit unmatched/proprietary annotation |
| 4 | Element III | abbe | `Unmatched (nD 1.56064 / V 61.1 as printed; no catalog row)` | Explicit unmatched/proprietary annotation |
| 6 | Element IV | abbe | `Unmatched (nD 1.56064 / V 61.1 as printed; no catalog row)` | Explicit unmatched/proprietary annotation |
| 8 | Element V | abbe | `Unmatched (nD 1.53994 / V 47.4 as printed; no catalog row)` | Explicit unmatched/proprietary annotation |
| 9 | Element VI | abbe | `Unmatched (nD 1.61087 / V 55.8 as printed; no catalog row)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA PANCOLAR 50mm f/2](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaPancolar50mmf2.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - GB 850,117

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `SSK / LaK (Jena in-house, 662/561)` | No catalog match |
| 3 | Element 2 | abbe | `SSK / LaK (Jena in-house, 662/561)` | No catalog match |
| 4 | Element 3 | abbe | `Dense flint (672/323, Jena in-house; no exact public catalog match)` | No catalog match |
| 6 | Element 4 | abbe | `Special light flint (Jena in-house, 602/352)` | No catalog match |
| 7 | Element 5 | abbe | `SSK / LaK (Jena in-house, 662/561)` | No catalog match |
| 9 | Element 6 | abbe | `SSK / LaK (Jena in-house, 662/561)` | No catalog match |

### [CARL ZEISS JENA PLANAR f/3.3 (von Rohr 1899, Fig. 146)](../../src/lens-data/literature/CarlZeissJenaPlanarVonRohr1899.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | New high-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 3 | New high-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 4 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 6 | Flint | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 7 | New high-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |
| 9 | New high-index crown | constant | `Unmatched (historical nD only, no dispersion published)` | Explicit unmatched/proprietary annotation |

### [COOKE 100mm f/2 (US 2,319,171 Design)](../../src/lens-data/cooke/CookeUS2319171.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - US 2,319,171 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (dense barium flint; nD 1.644 / ν 48.3)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (dense barium flint; nD 1.644 / ν 48.3)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (potassium bromide crystal; nD 1.558 / ν 31.5)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (dense flint; nD 1.651 / ν 33.5)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (dense barium flint; nD 1.644 / ν 48.3)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (dense barium flint; nD 1.644 / ν 48.3)` | Explicit unmatched/proprietary annotation |

### [COOKE 108mm f/1.5 (US 1,797,202 Design)](../../src/lens-data/cooke/CookeUS1797202.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - US 1,797,202 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.5736 / V 57.7, Chance type 9002)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.5290 / V 51.6, Chance type 7863)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nD 1.6512 / V 33.5, Chance type 5093)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (nD 1.6512 / V 33.5, Chance type 5093)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (nD 1.6129 / V 59.3, Chance type 4873)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 | abbe | `Unmatched (nD 1.6129 / V 59.3, Chance type 4873)` | Explicit unmatched/proprietary annotation |

### [GOERZ DOPPEL-ANASTIGMAT SERIES III 240mm f/7.7](../../src/lens-data/goerz/GoerzDoppelAnastigmatSeriesIII240mmf77.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - DE 74437 C

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Heavy barium silicate crown | constant | `Unmatched (DE 74437 C nD/nG′ only, no nC or nF published)` | Explicit unmatched/proprietary annotation |
| 2 | Baryta light flint | constant | `Unmatched (DE 74437 C nD/nG′ only, no nC or nF published)` | Explicit unmatched/proprietary annotation |
| 3 | Soft silicate crown | constant | `Unmatched (DE 74437 C nD/nG′ only, no nC or nF published)` | Explicit unmatched/proprietary annotation |
| 5 | Soft silicate crown | constant | `Unmatched (DE 74437 C nD/nG′ only, no nC or nF published)` | Explicit unmatched/proprietary annotation |
| 6 | Baryta light flint | constant | `Unmatched (DE 74437 C nD/nG′ only, no nC or nF published)` | Explicit unmatched/proprietary annotation |
| 7 | Heavy barium silicate crown | constant | `Unmatched (DE 74437 C nD/nG′ only, no nC or nF published)` | Explicit unmatched/proprietary annotation |

### [MEYER OPTIK GÖRLITZ KINO-PLASMAT 100mm f/2](../../src/lens-data/meyer-optik-goerlitz/MeyerOptikGorlitz100mmf2KinoPlasmat.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - DE 401630

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | constant | `Unmatched (SK/BSM/BACD-family dense-crown coordinate; source D/G′ converted to d, supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | constant | `Unmatched (light-flint-class coordinate; source D/G′ converted to d, supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | constant | `Unmatched (F1-family coordinate; modern 626357 class match, source D/G′ converted to d, supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | constant | `Unmatched (F1-family coordinate; modern 626357 class match, source D/G′ converted to d, supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | constant | `Unmatched (light-flint-class coordinate; source D/G′ converted to d, supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | constant | `Unmatched (SK/BSM/BACD-family dense-crown coordinate; source D/G′ converted to d, supplier unconfirmed)` | Explicit unmatched/proprietary annotation |

### [MINOLTA AUTO TELE ROKKOR-PF 100mm f/2](../../src/lens-data/minolta/Minolta100mmf2AutoTeleRokkor.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - JP 1963-011590 B

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `680557 — supplier unresolved` | No catalog match |
| 3 | Element 2 | abbe | `683315 — supplier unresolved` | No catalog match |
| 4 | Element 3 | abbe | `680557 — supplier unresolved` | No catalog match |
| 6 | Element 4 | abbe | `668358 — supplier unresolved` | No catalog match |
| 8 | Element 5 | abbe | `575391 — supplier unresolved` | No catalog match |
| 10 | Element 6 | abbe | `704408 — supplier unresolved` | No catalog match |

### [STEINHEIL ORTHOSTIGMAT TYPE II 476mm f/4 (DE 88505 Design)](../../src/lens-data/steinheil/SteinheilOrthostigmatII476mmf4DE88505.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - DE 88505 C

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Baryta flint | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 2 | Borosilicate crown | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 3 | Ordinary light flint | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 5 | Ordinary light flint | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 6 | Borosilicate crown | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 7 | Baryta flint | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |

### [STEINHEIL ORTHOSTIGMAT TYPE II 493mm f/6.2 (DE 88505 Design)](../../src/lens-data/steinheil/SteinheilOrthostigmatII493mmf62DE88505.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - DE 88505 C

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Heaviest baryta crown | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 2 | High-dispersion crown | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 3 | Baryta light flint | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 5 | Baryta light flint | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 6 | High-dispersion crown | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 7 | Heaviest baryta crown | constant | `Unmatched (DE 88505 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |

### [VOIGTLÄNDER COLLINEAR TYPE II 150mm f/6.9 (DE 90482 Design)](../../src/lens-data/voigtlander/VoigtlanderCollinearTypeII150mmf69DE90482.data.ts) - 0.0% trusted (0/6); 0.0% Sellmeier (0/6) - DE 90482 C

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Baryta light flint | constant | `Unmatched (DE 90482 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 2 | High-dispersion crown | constant | `Unmatched (DE 90482 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 3 | Heaviest baryta crown | constant | `Unmatched (DE 90482 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 5 | Heaviest baryta crown | constant | `Unmatched (DE 90482 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 6 | High-dispersion crown | constant | `Unmatched (DE 90482 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |
| 7 | Baryta light flint | constant | `Unmatched (DE 90482 C nD/nF only, no nC published)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA PI-FLEKTOGON 30mm f/2.8 (Prototype Design)](../../src/lens-data/carl-zeiss-jena/CarlZeissJenaPIFlektogon30mmf28Printed1975ELine.data.ts) - 0.0% trusted (0/7); 0.0% Sellmeier (0/7)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Part 001.00 | constant | `Unmatched (Carl Zeiss Jena historical SK 609/564 (SK2); source n_e only)` | Explicit unmatched/proprietary annotation |
| 3 | Part 002.00 | constant | `Unmatched (Carl Zeiss Jena historical LaF 735/461; source n_e only)` | Explicit unmatched/proprietary annotation |
| 4 | Part 003.00 | constant | `Unmatched (Carl Zeiss Jena historical KzF 531/515 (KzF2); source n_e only)` | Explicit unmatched/proprietary annotation |
| 6 | Part 004.00 | constant | `Unmatched (Carl Zeiss Jena historical SF 734/281 (SF10); source n_e only)` | Explicit unmatched/proprietary annotation |
| 7 | Part 005.00 | constant | `Unmatched (Carl Zeiss Jena historical SK 622/600 (SK16); source n_e only)` | Explicit unmatched/proprietary annotation |
| 9 | Part 006.00 | constant | `Unmatched (Carl Zeiss Jena historical SK 666/561 (SK24); source n_e only)` | Explicit unmatched/proprietary annotation |
| 11 | Part 007.00 | constant | `Unmatched (Carl Zeiss Jena historical SK 625/566 (SK10); source n_e only)` | Explicit unmatched/proprietary annotation |

### [CARL ZEISS JENA SONNAR 50mm f/1.5 (US 2,186,621 Design)](../../src/lens-data/carl-zeiss-jena/ZeissJenaSonnar50mmf15US2186621.data.ts) - 0.0% trusted (0/7); 0.0% Sellmeier (0/7) - US 2,186,621

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `671472 — catalog coordinate (supplier unconfirmed)` | No catalog match |
| 3 | Element 2 | abbe | `671472 — catalog coordinate (supplier unconfirmed)` | No catalog match |
| 4 | Element 3 | abbe | `489701 — fluor-crown class (supplier unconfirmed)` | No catalog match |
| 5 | Element 4 | abbe | `Unmatched (739282 — dense-flint class; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (523509 — supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | abbe | `Unmatched (658512 — SSK-class dense crown, near N-SSK5; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |
| 9 | Element 7 | abbe | `Unmatched (589612 — crown class, near SK5; supplier unconfirmed)` | Explicit unmatched/proprietary annotation |

### [COOKE 1 in f/1.4 (US 2,019,985 Design)](../../src/lens-data/cooke/CookeUS2019985.data.ts) - 0.0% trusted (0/7); 0.0% Sellmeier (0/7) - US 2,019,985 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 5 | abbe | `Unmatched (nD 1.6135 / V 59.4)` | Explicit unmatched/proprietary annotation |
| 3 | Element 1 | abbe | `Unmatched (nD 1.6135 / V 59.4)` | Explicit unmatched/proprietary annotation |
| 4 | Element 2 | abbe | `Unmatched (nD 1.579 / V 40.4)` | Explicit unmatched/proprietary annotation |
| 6 | Element 3 | abbe | `Unmatched (nD 1.579 / V 40.4)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (nD 1.6437 / V 48.3)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (nD 1.6135 / V 59.4)` | Explicit unmatched/proprietary annotation |
| 11 | Element 7 | abbe | `Unmatched (nD 1.6135 / V 59.4)` | Explicit unmatched/proprietary annotation |

### [LEITZ SUMMAREX 85mm f/1.5](../../src/lens-data/leica/LeicaSummarex85mmf15.data.ts) - 0.0% trusted (0/7); 0.0% Sellmeier (0/7)

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (printed n 1.5523, ν 63.3; Hoya PCD3 coordinates if read at d)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (printed n 1.6202, ν 60.4; no exact catalog row)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (printed n 1.6727, ν 32.2; SF5 coordinates if read at d)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (printed n 1.5891, ν 61.4; SK5 coordinates if read at d)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (printed n 1.5317, ν 48.9; LLF6 coordinates if read at d)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (printed n 1.5523, ν 63.3; Hoya PCD3 coordinates if read at d)` | Explicit unmatched/proprietary annotation |
| 11 | Element 7 | abbe | `Unmatched (printed n 1.6202, ν 60.4; no exact catalog row)` | Explicit unmatched/proprietary annotation |

### [SAMSUNG 4.3mm f/1.5 (Samsung Galaxy S9)](../../src/lens-data/samsung/SamsungGalaxyS9MainWideCameraLens.data.ts) - 0.0% trusted (0/7); 0.0% Sellmeier (0/7) - US 2021/0149156 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1A | Element 1 | abbe | `Unmatched (544561 optical-material class; supplier unknown)` | Explicit unmatched/proprietary annotation |
| 3A | Element 2 | abbe | `Unmatched (661204 optical-material class; supplier unknown)` | Explicit unmatched/proprietary annotation |
| 5A | Element 3 | abbe | `Unmatched (544561 optical-material class; supplier unknown)` | Explicit unmatched/proprietary annotation |
| 7A | Element 4 | abbe | `Unmatched (544561 optical-material class; supplier unknown)` | Explicit unmatched/proprietary annotation |
| 9A | Element 5 | abbe | `Unmatched (661204 optical-material class; supplier unknown)` | Explicit unmatched/proprietary annotation |
| 11A | Element 6 | abbe | `Unmatched (639235 optical-material class; supplier unknown)` | Explicit unmatched/proprietary annotation |
| 13A | Element 7 | abbe | `Unmatched (534557 optical-material class; supplier unknown)` | Explicit unmatched/proprietary annotation |

### [SONY SONNAR T* FE 35mm f/2.8 ZA](../../src/lens-data/sony/SonyFE35mmf28ZA.data.ts) - 0.0% trusted (0/7); 0.0% Sellmeier (0/7) - JP 2015-041012 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `800255 - dense flint (patent nd=1.80000, vd=25.46; no exact public catalog match)` | No catalog match |
| 2 | Element 2 | abbe | `Unmatched (830427 patent-rounded lanthanum glass; vendor unresolved)` | Explicit unmatched/proprietary annotation |
| 5A | Element 3 | abbe | `Lanthanum flint (LAF class), 760/492 — unresolved; likely PGM-compatible proprietary melt` | Explicit unmatched/proprietary annotation |
| 7A | Element 4 | abbe | `Unmatched (580595 patent-rounded molded crown; vendor unresolved)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (830427 patent-rounded lanthanum glass; vendor unresolved)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 | abbe | `630346 - dense flint (patent nd=1.63000, vd=34.57; no exact public catalog match)` | No catalog match |
| 12A | Element 7 | abbe | `680312 - dense flint (patent nd=1.68000, vd=31.16; no exact public catalog match)` | No catalog match |

### [COOKE 100mm f/2 (US 2,130,760 Design)](../../src/lens-data/cooke/CookeUS2130760.data.ts) - 0.0% trusted (0/8); 0.0% Sellmeier (0/8) - US 2,130,760 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nD 1.613 / V 59.3)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (nD 1.621 / V 60.4)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nD 1.605 / V 38.2)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (nD 1.652 / V 33.5)` | Explicit unmatched/proprietary annotation |
| 7 | Element 5 | abbe | `Unmatched (nD 1.652 / V 33.5)` | Explicit unmatched/proprietary annotation |
| 8 | Element 6 | abbe | `Unmatched (nD 1.605 / V 38.2)` | Explicit unmatched/proprietary annotation |
| 9 | Element 7 | abbe | `Unmatched (nD 1.621 / V 60.4)` | Explicit unmatched/proprietary annotation |
| 11 | Element 8 | abbe | `Unmatched (nD 1.621 / V 60.4)` | Explicit unmatched/proprietary annotation |

### [THYPOCH KSANA 21mm f/3.5 ASPH.](../../src/lens-data/thypoch/ThypochKsana21mmf35.data.ts) - 0.0% trusted (0/8); 0.0% Sellmeier (0/8) - CN 118534627 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (low-dispersion crown)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (high-index flint)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (dense flint)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (lanthanum flint)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (high-index flint)` | Explicit unmatched/proprietary annotation |
| 11 | Element 6 | abbe | `Unmatched (high-index crown)` | Explicit unmatched/proprietary annotation |
| 12 | Element 7 | abbe | `Unmatched (dense flint)` | Explicit unmatched/proprietary annotation |
| 14A | Element 8 | abbe | `Unmatched (crown)` | Explicit unmatched/proprietary annotation |

### [THYPOCH SIMERA 50mm f/1.4 ASPH.](../../src/lens-data/thypoch/ThypochSimera50mmf14.data.ts) - 0.0% trusted (0/8); 0.0% Sellmeier (0/8) - CN 118244463 A

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (native nd=1.95000, vd=32.28; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (native nd=1.50000, vd=81.60; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (native nd=1.85000, vd=25.15; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |
| 7A | Element 4 | abbe | `Unmatched (native nd=1.77000, vd=49.24; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (native nd=1.60000, vd=38.01; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 | abbe | `Unmatched (native nd=1.88000, vd=39.22; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |
| 12 | Element 7 | abbe | `Unmatched (native nd=1.65000, vd=33.89; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |
| 14 | Element 8 | abbe | `Unmatched (native nd=1.88000, vd=39.22; no tight six-vendor coordinate match)` | Explicit unmatched/proprietary annotation |

### [LEICA NOCTILUX-M 35mm f/1.2 ASPH.](../../src/lens-data/leica/LeicaNoctiluxM35mmf12ASPH.data.ts) - 0.0% trusted (0/10); 0.0% Sellmeier (0/10) - US 2025/0271647 A1

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (patent ne=1.608, νe=38; supplier not disclosed)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (patent ne=2.007, νe=28; supplier not disclosed)` | Explicit unmatched/proprietary annotation |
| 4A | Element 3 | abbe | `Unmatched (patent ne=1.743, νe=48; supplier not disclosed)` | Explicit unmatched/proprietary annotation |
| 5 | Element 4 | abbe | `Unmatched (patent ne=1.760, νe=28; supplier not disclosed)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (patent ne=1.890, νe=40; supplier not disclosed)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (patent ne=1.732, νe=29; supplier not disclosed)` | Explicit unmatched/proprietary annotation |
| 10 | Element 7 | abbe | `Unmatched (patent ne=1.743, νe=48; supplier not disclosed)` | Explicit unmatched/proprietary annotation |
| 12 | Element 8 | abbe | `Unmatched (patent ne=1.945, νe=33; supplier not disclosed)` | Explicit unmatched/proprietary annotation |
| ... | ... | ... | ... | 2 more missing surfaces |

### [VILTROX AF 23mm f/1.4](../../src/lens-data/viltrox/ViltroxAF23mmf14E.data.ts) - 0.0% trusted (0/11); 0.0% Sellmeier (0/11) - CN 211826700 U

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.88, νd 40.79; coarse patent coordinates)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (printed nd 1.85 corrected to 1.83, νd 42.72; coarse patent coordinates)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (nd 1.85, νd 36.59; coarse patent coordinates)` | Explicit unmatched/proprietary annotation |
| 7 | Element 4 | abbe | `Unmatched (nd 1.51, νd 81.59; coarse patent coordinates)` | Explicit unmatched/proprietary annotation |
| 9 | Element 5 | abbe | `Unmatched (nd 1.48, νd 70.44; coarse patent coordinates)` | Explicit unmatched/proprietary annotation |
| 12 | Element 6 | abbe | `Unmatched (nd 1.85, νd 23.78; coarse patent coordinates)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (nd 1.73, νd 54.67; coarse patent coordinates)` | Explicit unmatched/proprietary annotation |
| 15 | Element 8 | abbe | `Unmatched (nd 1.93, νd 20.88; coarse patent coordinates)` | Explicit unmatched/proprietary annotation |
| ... | ... | ... | ... | 3 more missing surfaces |

### [VILTROX MF 20mm f/1.8](../../src/lens-data/viltrox/ViltroxMF20mmf18FE.data.ts) - 0.0% trusted (0/12); 0.0% Sellmeier (0/12) - CN 209606699 U

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (high-index crown; rounded patent coordinates)` | Explicit unmatched/proprietary annotation |
| 3 | Element 2 | abbe | `Unmatched (dense flint; rounded patent coordinates)` | Explicit unmatched/proprietary annotation |
| 5 | Element 3 | abbe | `Unmatched (high-index flint; rounded patent coordinates)` | Explicit unmatched/proprietary annotation |
| 6 | Element 4 | abbe | `Unmatched (low-dispersion crown; rounded patent coordinates)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (high-index flint; rounded patent coordinates)` | Explicit unmatched/proprietary annotation |
| 10 | Element 6 | abbe | `Unmatched (low-dispersion crown; rounded patent coordinates)` | Explicit unmatched/proprietary annotation |
| 13 | Element 7 | abbe | `Unmatched (low-dispersion crown; rounded patent coordinates)` | Explicit unmatched/proprietary annotation |
| 14 | Element 8 | abbe | `Unmatched (dense flint; rounded patent coordinates)` | Explicit unmatched/proprietary annotation |
| ... | ... | ... | ... | 4 more missing surfaces |

### [NIKON AF ZOOM-NIKKOR 35-105mm f/3.5-4.5 D IF](../../src/lens-data/nikon/NikonAFZoomNikkor35105mmf3545DIF.data.ts) - 0.0% trusted (0/13); 0.0% Sellmeier (0/13) - US 5,337,187

| Surface | Element | Runtime quality | Glass annotation | Reason |
|---|---|---|---|---|
| 1 | Element 1 | abbe | `Unmatched (nd 1.86074 / νd 23.0)` | Explicit unmatched/proprietary annotation |
| 2 | Element 2 | abbe | `Unmatched (nd 1.5186 / νd 70.1)` | Explicit unmatched/proprietary annotation |
| 4 | Element 3 | abbe | `Unmatched (nd 1.6516 / νd 58.5)` | Explicit unmatched/proprietary annotation |
| 6A | Element 4 | abbe | `Unmatched (nd 1.67025 / νd 57.6)` | Explicit unmatched/proprietary annotation |
| 8 | Element 5 | abbe | `Unmatched (nd 1.7481 / νd 52.3)` | Explicit unmatched/proprietary annotation |
| 9 | Element 6 | abbe | `Unmatched (nd 1.86074 / νd 23.0)` | Explicit unmatched/proprietary annotation |
| 11 | Element 7 | abbe | `Unmatched (nd 1.80458 / νd 25.5)` | Explicit unmatched/proprietary annotation |
| 14 | Element 8 | abbe | `Unmatched (nd 1.5186 / νd 70.1)` | Explicit unmatched/proprietary annotation |
| ... | ... | ... | ... | 5 more missing surfaces |


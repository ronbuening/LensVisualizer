# Nikon Nikkor 600mm f/5.6 ED, 1975 interchangeable head

**Purpose:** Replace the existing `nikon-nikkor-600mm-f56-ed` model, not add a second catalog entry. This is Nikon ED product 1292 / factory sheet 108-04-141, not the non-ED or the 1976 internal-focus design. The old US3774991 example remains relevant as an earlier precursor. Nothing here has been published to the live site.

## Source and production match

Yoshiyuki Shimizu; Nippon Kogaku Kogyo K.K. Japanese application S49-117053 filed October 14, 1974, published as JPS5143918A April 15, 1976; examined JPS5416854B2 June 26, 1979. Its sole embodiment is the table in Claim 1, repeated in the description. The examined table explicitly prints planar R6 and BFD 248.2 mm. The printed 8° field is the patent envelope; Nikon advertised 4°10′ for the production 35 mm lens.

[May 1976 Nikon production sheet 108-04-141](https://www.nocsensei.com/wp-content/uploads/2026/07/M_Cavina_Origine_Vetro_Nikon_ED_21.jpg), [Nikon dealer catalog (product 1292)](https://www.pacificrimcamera.com/rl/01037/01037.pdf), and [Nikon official history](https://imaging.nikon.com/imaging/information/story/0050/). Both prescriptions fit the topology of the factory image: 0.826 versus 0.863 px RMS across 78 sampled points, below discrimination of the raster alone. The later optical prescription has Nikon ED 1.50032/81.9 rather than the older glass. At infinity its independent cardinals agree notably better with the 1976 factory drawing:

| Quantity (mm) | Nikon factory | Japanese numerical prescription | Earlier US prescription |
| --- | ---: | ---: | ---: |
| First–last surface track | 300.0 | 300.0 | 300.0 |
| Back focus | 248.3 | 248.125786 | 246.874735 |
| H from first optical surface | −135.0 | −134.891764 | −137.652488 |
| H′ from first optical surface | −51.7 | −51.689827 | −53.123967 |

No curvature, glass coordinate or fixed spacing has been optically retuned. The analyzed image plane remains at the signed 248.2 mm from R9. Optical modeling is for the standard no-filter focusing carrier. The original Nikon head has no iris of its own: the computational stop represents an estimated carrier iris. Authentic rim and iris dimensions, optional 122 mm front or 52 mm AU-1 filters, and spectral melt curve were not measured.

## Qualification

Independent native replay against LensVisualizer main f05a9d6f4360fa4afe622c93904347b788efa171 reproduced the TypeScript, native JSON, geometry/ray receipt and MTF hashes exactly. Geometry, schema, roundtrip and typecheck pass with no validation override; minimum sampled co-radial gap 1.5 mm. Native and separate image ray coordinates agree within 4×10⁻¹³ mm. At infinity, helium d-line, on-axis and through retail ±2°05′, f/5.6 and f/8 were sampled. Approximated rim loss near the retail corner is not a measured brightness curve; the traced open-stop pupil area at the extreme is ~73.4% wide open and ~92.2% at f/8. Geometric MTF at 10/20/40 lp/mm is included at the fixed plane. The app's 35 mm reference corner is 2.06562°, slightly inside the separately tested 2.08333° retail half-field. Diffraction, broadband response and finite focus motion are not qualified. The product's 11 m minimum-focus specification is metadata only. Desktop/mobile UI acceptance is deferred to integration.

For replay, put the model TS, JSON and verify.mjs together beside an untouched `repo` checkout of the exact pin, with its dependencies available; run `node --import ./repo/scripts/ts-js-specifier-hook-register.mjs verify.mjs`. Overlay runner `fit.py` records geometry and assumes its adjacent factory image crop if regenerating the rendered overlay.

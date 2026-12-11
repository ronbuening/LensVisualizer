import type { LensDataV2Input } from "../../types/lensDataV2.js";
/** Private production-correlated reconstruction; signed vs estimated parts distinguished in analysis. */
const DATA = {
  "schema": 2,
  "key": "canon-ef-300mm-f4l-usm-nonis-powered-core",
  "maker": "Canon",
  "name": "CANON EF 300mm f/4L USM non-IS \u2014 powered-core reconstruction",
  "subtitle": "JP2812005B2 Example1; signed powered optics; inferred rear-cell focus; factory protector omitted",
  "visible": false,
  "catalog": {
    "lensMounts": [
      "canon-ef"
    ],
    "imageFormat": "135-full-frame",
    "elementCount": 7,
    "groupCount": 6,
    "focalLengthMm": {
      "marketing": 300,
      "design": 294.83
    },
    "fNumber": {
      "marketing": 4,
      "design": 4
    },
    "closeFocusM": {
      "marketing": 2.5
    },
    "specs": [
      "Original December1991 non-IS EF, not1997 IS",
      "7 powered elements/6groups; marketed8/7 includes front protector",
      "Printed f294.83; calculated literal d-line EFL295.0494mm",
      "Stop R11 signed; physical iris radius and rims inferred",
      "2.5m rear travel is calculated, not a factory cam",
      "Front protector omitted from this signed baseline"
    ]
  },
  "source": {
    "patentNumber": "JP 2812005 B2",
    "example": {
      "id": "1",
      "label": "Numerical Example 1"
    },
    "patentYear": 1998,
    "authors": [
      "Tsunefumi Tanaka"
    ],
    "assignees": [
      "Canon Inc."
    ]
  },
  "elements": [
    {
      "id": 1,
      "name": "E1",
      "label": "Powered element 1",
      "type": "Source spherical glass",
      "nd": 1.497,
      "vd": 81.6,
      "glass": "Signed nd/Vd only; production supplier/melt unverified",
      "role": "Literal powered prescription; clear aperture estimated"
    },
    {
      "id": 2,
      "name": "E2",
      "label": "Powered element 2",
      "type": "Source spherical glass",
      "nd": 1.48749,
      "vd": 70.2,
      "glass": "Signed nd/Vd only; production supplier/melt unverified",
      "role": "Literal powered prescription; clear aperture estimated"
    },
    {
      "id": 3,
      "name": "E3",
      "label": "Powered element 3",
      "type": "Source spherical glass",
      "nd": 1.8061,
      "vd": 41,
      "glass": "Signed nd/Vd only; production supplier/melt unverified",
      "role": "Literal powered prescription; clear aperture estimated"
    },
    {
      "id": 4,
      "name": "E4",
      "label": "Powered element 4",
      "type": "Source spherical glass",
      "nd": 1.497,
      "vd": 81.6,
      "glass": "Signed nd/Vd only; production supplier/melt unverified",
      "role": "Literal powered prescription; clear aperture estimated"
    },
    {
      "id": 5,
      "name": "E5",
      "label": "Powered element 5",
      "type": "Source spherical glass",
      "nd": 1.61484,
      "vd": 51.2,
      "glass": "Signed nd/Vd only; production supplier/melt unverified",
      "role": "Literal powered prescription; clear aperture estimated"
    },
    {
      "id": 6,
      "name": "E6",
      "label": "Powered element 6",
      "type": "Source spherical glass",
      "nd": 1.80518,
      "vd": 25.4,
      "glass": "Signed nd/Vd only; production supplier/melt unverified",
      "role": "Literal powered prescription; clear aperture estimated"
    },
    {
      "id": 7,
      "name": "E7",
      "label": "Powered element 7",
      "type": "Source spherical glass",
      "nd": 1.6223,
      "vd": 53.2,
      "glass": "Signed nd/Vd only; production supplier/melt unverified",
      "role": "Literal powered prescription; clear aperture estimated"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 111.51,
      "d": 11.51,
      "sd": 38,
      "medium": 1
    },
    {
      "label": "2",
      "R": -275.82,
      "d": 1,
      "sd": 38
    },
    {
      "label": "3",
      "R": 102.17,
      "d": 8.1,
      "sd": 36,
      "medium": 2
    },
    {
      "label": "4",
      "R": 685.63,
      "d": 5.95,
      "sd": 36
    },
    {
      "label": "5",
      "R": -342.39,
      "d": 4,
      "sd": 34,
      "medium": 3
    },
    {
      "label": "6",
      "R": 136.76,
      "d": 54.59,
      "sd": 34
    },
    {
      "label": "7",
      "R": 64.71,
      "d": 6.33,
      "sd": 24,
      "medium": 4
    },
    {
      "label": "8",
      "R": 915.27,
      "d": 0.26,
      "sd": 24
    },
    {
      "label": "9",
      "R": 45.35,
      "d": 3,
      "sd": 22,
      "medium": 5
    },
    {
      "label": "10",
      "R": 35.85,
      "d": 20.53,
      "sd": 22
    },
    {
      "label": "STO",
      "R": "flat"
    },
    {
      "label": "12",
      "R": 219.09,
      "d": 3.43,
      "sd": 17,
      "medium": 6
    },
    {
      "label": "13",
      "R": -383.31,
      "d": 1.7,
      "sd": 17,
      "medium": 7
    },
    {
      "label": "14",
      "R": 54.94,
      "sd": 17
    }
  ],
  "focus": {
    "closeFocusM": 2.5,
    "keyframes": [
      0.0,
      0.03125,
      0.0625,
      0.09375,
      0.125,
      0.15625,
      0.1875,
      0.21875,
      0.25,
      0.28125,
      0.3125,
      0.34375,
      0.375,
      0.40625,
      0.4375,
      0.46875,
      0.5,
      0.53125,
      0.5625,
      0.59375,
      0.625,
      0.65625,
      0.6875,
      0.71875,
      0.75,
      0.78125,
      0.8125,
      0.84375,
      0.875,
      0.90625,
      0.9375,
      0.96875,
      1.0
    ],
    "description": "Signed infinity optics, derived Gaussian sensor; R12-R14 rear translation calculated at33 inverse-distance samples to match Builder labels down to2.5m. All finite samples and interpolation are inferred, not signed travel or measured factory cam."
  },
  "gaps": {
    "STO": {
      "label": "Signed2mm at infinity; inferred rear-group imageward translation",
      "values": [
        [
          2.0,
          2.4561536587958672,
          2.91730577734967,
          3.3835442126174944,
          3.854959058248372,
          4.331642722633856,
          4.813690010538907,
          5.301198208520863,
          5.794267174360436,
          6.292999430742231,
          6.797500263441593,
          7.307877824291944,
          7.824243239228583,
          8.346710721726106,
          8.875397691971576,
          9.410424902141953,
          9.951916568182968,
          10.500000508518863,
          11.054808290156071,
          11.61647538268332,
          12.18514132071056,
          12.760949875336323,
          13.344049235282363,
          13.934592198390884,
          14.53273637423905,
          15.138644398695153,
          15.75248416131333,
          16.374429046547423,
          17.004658189856062,
          17.64335674987208,
          18.290716197923707,
          18.94693462631966,
          19.612217076952298
        ]
      ]
    },
    "14": {
      "label": "Derived BFL minus rear-group travel; fixed mechanical sensor",
      "values": [
        [
          121.25998063263205,
          120.80382697383618,
          120.34267485528238,
          119.87643642001456,
          119.40502157438368,
          118.92833790999819,
          118.44629062209314,
          117.95878242411119,
          117.46571345827161,
          116.96698120188982,
          116.46248036919046,
          115.9521028083401,
          115.43573739340347,
          114.91326991090594,
          114.38458294066048,
          113.8495557304901,
          113.30806406444908,
          112.75998012411318,
          112.20517234247598,
          111.64350524994873,
          111.0748393119215,
          110.49903075729573,
          109.91593139734968,
          109.32538843424116,
          108.727244258393,
          108.1213362339369,
          107.50749647131872,
          106.88555158608463,
          106.25532244277599,
          105.61662388275997,
          104.96926443470835,
          104.31304600631239,
          103.64776355567975
        ]
      ]
    }
  },
  "aperture": {
    "nominalFNumber": 4,
    "fStops": [
      4,
      5.6,
      8,
      11,
      16,
      22,
      32
    ],
    "maxFNumber": 32,
    "blades": 8
  },
  "layout": {
    "yScFill": 0.5
  }
} satisfies LensDataV2Input;
export default DATA;

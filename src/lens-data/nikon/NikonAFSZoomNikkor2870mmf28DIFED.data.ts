import type { LensDataV2Input } from "../../types/lensDataV2.js";

const LENS_DATA = {
  "schema": 2,
  "key": "nikon-afs-zoom-nikkor-28-70mm-f28d-if-ed",
  "maker": "Nikon",
  "name": "NIKON AF-S ZOOM-NIKKOR 28-70mm f/2.8 D IF-ED",
  "visible": false,
  "subtitle": "JP2000221399A Example 1 — three printed infinity anchors and labeled modeled compensation",
  "catalog": {
    "lensMounts": [
      "nikon-f"
    ],
    "imageFormat": "135-full-frame",
    "elementCount": 15,
    "groupCount": 11,
    "focalLengthMm": {
      "marketing": [
        28,
        70
      ],
      "design": [
        28.9,
        68
      ]
    },
    "fNumber": {
      "marketing": 2.8,
      "design": 2.9
    },
    "specs": [
      "15 ELEMENTS / 11 GROUPS",
      "R1 EXACT ODD + EVEN RADIAL ASPHERE",
      "PRINTED INFINITY 28.9 / 50 / 68 mm",
      "ESTIMATED IRIS / CLEAR APERTURES; NO FINITE FOCUS CAM",
      "INTERMEDIATE ZOOM POSITIONS CALCULATED, NOT FACTORY CAM"
    ]
  },
  "source": {
    "patentNumber": "JP 2000-221399 A",
    "patentYear": 2000,
    "example": {
      "label": "Example 1",
      "id": "1"
    },
    "authors": [
      "Naoko Fukuda"
    ],
    "assignees": [
      "Nikon Corporation"
    ],
    "sdSource": "heuristic"
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Element 1",
      "type": "Negative Meniscus",
      "nd": 1.58913,
      "vd": 61.09,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Element 2",
      "type": "Source glass element",
      "nd": 1.603001,
      "vd": 65.42,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Element 3",
      "type": "Source glass element",
      "nd": 1.860741,
      "vd": 23.01,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Element 4",
      "type": "Source glass element",
      "nd": 1.713,
      "vd": 53.93,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Element 5",
      "type": "Source glass element",
      "nd": 1.805182,
      "vd": 25.35,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 6,
      "name": "L6",
      "label": "Element 6",
      "type": "Source glass element",
      "nd": 1.6172,
      "vd": 54.01,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 7,
      "name": "L7",
      "label": "Element 7",
      "type": "Source glass element",
      "nd": 1.748099,
      "vd": 52.3,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 8,
      "name": "L8",
      "label": "Element 8",
      "type": "Source glass element",
      "nd": 1.79631,
      "vd": 40.9,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 9,
      "name": "L9",
      "label": "Element 9",
      "type": "Source glass element",
      "nd": 1.58267,
      "vd": 46.42,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 10,
      "name": "L10",
      "label": "Element 10",
      "type": "Source glass element",
      "nd": 1.5168,
      "vd": 64.1,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 11,
      "name": "L11",
      "label": "Element 11",
      "type": "Source glass element",
      "nd": 1.79504,
      "vd": 28.56,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 12,
      "name": "L12",
      "label": "Element 12",
      "type": "Source glass element",
      "nd": 1.716999,
      "vd": 48.04,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 13,
      "name": "L13",
      "label": "Element 13",
      "type": "Source glass element",
      "nd": 1.49782,
      "vd": 82.52,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 14,
      "name": "L14",
      "label": "Element 14",
      "type": "Source glass element",
      "nd": 1.49782,
      "vd": 82.52,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    },
    {
      "id": 15,
      "name": "L15",
      "label": "Element 15",
      "type": "Source glass element",
      "nd": 1.860741,
      "vd": 23.01,
      "indexReference": "d",
      "glass": "Published nd/Vd; production melt and supplier not established"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 67.3458,
      "sd": 29,
      "medium": 1,
      "d": 3,
      "asphere": {
        "K": 0.3833,
        "A3": -0.0000020769,
        "A4": 0.0000012131,
        "A5": 5.9076e-9,
        "A6": -1.1362e-10,
        "A7": 1.3887e-11,
        "A8": 3.7596e-13,
        "A9": -4.8676e-14,
        "A10": 1.1163e-15
      }
    },
    {
      "label": "2",
      "R": 30.5027,
      "sd": 23,
      "d": 15.2
    },
    {
      "label": "3",
      "R": -99.7243,
      "sd": 23,
      "medium": 2,
      "d": 2.5
    },
    {
      "label": "4",
      "R": 50.9837,
      "sd": 23,
      "d": 1
    },
    {
      "label": "5",
      "R": 46.7997,
      "sd": 24,
      "medium": 3,
      "d": 4.2
    },
    {
      "label": "6",
      "R": 79.1068,
      "sd": 24
    },
    {
      "label": "7",
      "R": 80.1248,
      "sd": 20,
      "medium": 4,
      "d": 3.5
    },
    {
      "label": "8",
      "R": 516.8586,
      "sd": 20,
      "d": 0.1
    },
    {
      "label": "9",
      "R": 115.5762,
      "sd": 18,
      "medium": 5,
      "d": 1.5
    },
    {
      "label": "10",
      "R": 29.2322,
      "sd": 17,
      "medium": 6,
      "d": 7
    },
    {
      "label": "11",
      "R": -138.1626,
      "sd": 17
    },
    {
      "label": "12",
      "R": 47.7723,
      "sd": 18,
      "medium": 7,
      "d": 4.2
    },
    {
      "label": "13",
      "R": 622.346,
      "sd": 18
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 2
    },
    {
      "label": "14",
      "R": -59.4951,
      "sd": 13,
      "medium": 8,
      "d": 2.5
    },
    {
      "label": "15",
      "R": -37.9847,
      "sd": 13,
      "medium": 9,
      "d": 1.5
    },
    {
      "label": "16",
      "R": 59.3537,
      "sd": 11.6,
      "d": 2.15
    },
    {
      "label": "17",
      "R": -94.7292,
      "sd": 11.6,
      "medium": 10,
      "d": 1.5
    },
    {
      "label": "18",
      "R": 30.2776,
      "sd": 13,
      "medium": 11,
      "d": 3.7
    },
    {
      "label": "19",
      "R": 286.5111,
      "sd": 13
    },
    {
      "label": "20",
      "R": 297.322,
      "sd": 18,
      "medium": 12,
      "d": 1.5
    },
    {
      "label": "21",
      "R": 37.6085,
      "sd": 15,
      "medium": 13,
      "d": 7
    },
    {
      "label": "22",
      "R": -37.6085,
      "sd": 15,
      "d": 0.1
    },
    {
      "label": "23",
      "R": 56.3467,
      "sd": 17,
      "medium": 14,
      "d": 6.2
    },
    {
      "label": "24",
      "R": -56.3467,
      "sd": 17,
      "d": 4
    },
    {
      "label": "25",
      "R": -33.0085,
      "sd": 18,
      "medium": 15,
      "d": 2
    },
    {
      "label": "26",
      "R": -61.8625,
      "sd": 18
    }
  ],
  "zoom": {
    "stations": [
      {
        "focalLengthMm": 28.9,
        "label": "Printed 28.9mm",
        "published": true
      },
      {
        "focalLengthMm": 29.17620921388077,
        "label": "Modeled 29.176mm",
        "published": false
      },
      {
        "focalLengthMm": 29.452455272525928,
        "label": "Modeled 29.452mm",
        "published": false
      },
      {
        "focalLengthMm": 29.732989569297057,
        "label": "Modeled 29.733mm",
        "published": false
      },
      {
        "focalLengthMm": 30.017928486365452,
        "label": "Modeled 30.018mm",
        "published": false
      },
      {
        "focalLengthMm": 30.307392837793916,
        "label": "Modeled 30.307mm",
        "published": false
      },
      {
        "focalLengthMm": 30.601508077725477,
        "label": "Modeled 30.602mm",
        "published": false
      },
      {
        "focalLengthMm": 30.900404520337677,
        "label": "Modeled 30.9mm",
        "published": false
      },
      {
        "focalLengthMm": 31.2042175723477,
        "label": "Modeled 31.204mm",
        "published": false
      },
      {
        "focalLengthMm": 31.513087978914402,
        "label": "Modeled 31.513mm",
        "published": false
      },
      {
        "focalLengthMm": 31.827162083849313,
        "label": "Modeled 31.827mm",
        "published": false
      },
      {
        "focalLengthMm": 32.14659210512023,
        "label": "Modeled 32.147mm",
        "published": false
      },
      {
        "focalLengthMm": 32.471536426709115,
        "label": "Modeled 32.472mm",
        "published": false
      },
      {
        "focalLengthMm": 32.802159907971486,
        "label": "Modeled 32.802mm",
        "published": false
      },
      {
        "focalLengthMm": 33.13863421173667,
        "label": "Modeled 33.139mm",
        "published": false
      },
      {
        "focalLengthMm": 33.4811381524908,
        "label": "Modeled 33.481mm",
        "published": false
      },
      {
        "focalLengthMm": 33.82985806609431,
        "label": "Modeled 33.83mm",
        "published": false
      },
      {
        "focalLengthMm": 34.184988202607855,
        "label": "Modeled 34.185mm",
        "published": false
      },
      {
        "focalLengthMm": 34.5467311439326,
        "label": "Modeled 34.547mm",
        "published": false
      },
      {
        "focalLengthMm": 34.91529824811734,
        "label": "Modeled 34.915mm",
        "published": false
      },
      {
        "focalLengthMm": 35.29091012234384,
        "label": "Modeled 35.291mm",
        "published": false
      },
      {
        "focalLengthMm": 35.67379712677748,
        "label": "Modeled 35.674mm",
        "published": false
      },
      {
        "focalLengthMm": 36.06419991166309,
        "label": "Modeled 36.064mm",
        "published": false
      },
      {
        "focalLengthMm": 36.462369990257976,
        "label": "Modeled 36.462mm",
        "published": false
      },
      {
        "focalLengthMm": 36.86857035042735,
        "label": "Modeled 36.869mm",
        "published": false
      },
      {
        "focalLengthMm": 37.283076107985615,
        "label": "Modeled 37.283mm",
        "published": false
      },
      {
        "focalLengthMm": 37.7061752051501,
        "label": "Modeled 37.706mm",
        "published": false
      },
      {
        "focalLengthMm": 38.13816915778927,
        "label": "Modeled 38.138mm",
        "published": false
      },
      {
        "focalLengthMm": 38.579373855493536,
        "label": "Modeled 38.579mm",
        "published": false
      },
      {
        "focalLengthMm": 39.030120418882305,
        "label": "Modeled 39.03mm",
        "published": false
      },
      {
        "focalLengthMm": 39.49075611898712,
        "label": "Modeled 39.491mm",
        "published": false
      },
      {
        "focalLengthMm": 39.961645364024285,
        "label": "Modeled 39.962mm",
        "published": false
      },
      {
        "focalLengthMm": 40.44317075939627,
        "label": "Modeled 40.443mm",
        "published": false
      },
      {
        "focalLengthMm": 40.93573424734768,
        "label": "Modeled 40.936mm",
        "published": false
      },
      {
        "focalLengthMm": 41.43975833335248,
        "label": "Modeled 41.44mm",
        "published": false
      },
      {
        "focalLengthMm": 41.95568740703867,
        "label": "Modeled 41.956mm",
        "published": false
      },
      {
        "focalLengthMm": 42.48398916626878,
        "label": "Modeled 42.484mm",
        "published": false
      },
      {
        "focalLengthMm": 43.02515615390515,
        "label": "Modeled 43.025mm",
        "published": false
      },
      {
        "focalLengthMm": 43.579707417807185,
        "label": "Modeled 43.58mm",
        "published": false
      },
      {
        "focalLengthMm": 44.1481903057533,
        "label": "Modeled 44.148mm",
        "published": false
      },
      {
        "focalLengthMm": 44.73118240826282,
        "label": "Modeled 44.731mm",
        "published": false
      },
      {
        "focalLengthMm": 45.32929366374161,
        "label": "Modeled 45.329mm",
        "published": false
      },
      {
        "focalLengthMm": 45.9431686420041,
        "label": "Modeled 45.943mm",
        "published": false
      },
      {
        "focalLengthMm": 46.57348902406438,
        "label": "Modeled 46.573mm",
        "published": false
      },
      {
        "focalLengthMm": 47.2209762981706,
        "label": "Modeled 47.221mm",
        "published": false
      },
      {
        "focalLengthMm": 47.8863946944146,
        "label": "Modeled 47.886mm",
        "published": false
      },
      {
        "focalLengthMm": 48.57055438292253,
        "label": "Modeled 48.571mm",
        "published": false
      },
      {
        "focalLengthMm": 49.27431496367417,
        "label": "Modeled 49.274mm",
        "published": false
      },
      {
        "focalLengthMm": 50,
        "label": "Printed 50mm",
        "published": true
      },
      {
        "focalLengthMm": 50.28086641905613,
        "label": "Modeled 50.281mm",
        "published": false
      },
      {
        "focalLengthMm": 50.565972981027485,
        "label": "Modeled 50.566mm",
        "published": false
      },
      {
        "focalLengthMm": 50.85396092303244,
        "label": "Modeled 50.854mm",
        "published": false
      },
      {
        "focalLengthMm": 51.144883492832804,
        "label": "Modeled 51.145mm",
        "published": false
      },
      {
        "focalLengthMm": 51.43879526734171,
        "label": "Modeled 51.439mm",
        "published": false
      },
      {
        "focalLengthMm": 51.73575219309746,
        "label": "Modeled 51.736mm",
        "published": false
      },
      {
        "focalLengthMm": 52.0358116282263,
        "label": "Modeled 52.036mm",
        "published": false
      },
      {
        "focalLengthMm": 52.33903238595882,
        "label": "Modeled 52.339mm",
        "published": false
      },
      {
        "focalLengthMm": 52.64547477976791,
        "label": "Modeled 52.645mm",
        "published": false
      },
      {
        "focalLengthMm": 52.9552006701991,
        "label": "Modeled 52.955mm",
        "published": false
      },
      {
        "focalLengthMm": 53.26827351346859,
        "label": "Modeled 53.268mm",
        "published": false
      },
      {
        "focalLengthMm": 53.5847584119073,
        "label": "Modeled 53.585mm",
        "published": false
      },
      {
        "focalLengthMm": 53.90472216633363,
        "label": "Modeled 53.905mm",
        "published": false
      },
      {
        "focalLengthMm": 54.22823333044161,
        "label": "Modeled 54.228mm",
        "published": false
      },
      {
        "focalLengthMm": 54.55536226729616,
        "label": "Modeled 54.555mm",
        "published": false
      },
      {
        "focalLengthMm": 54.886181208031644,
        "label": "Modeled 54.886mm",
        "published": false
      },
      {
        "focalLengthMm": 55.220764312854264,
        "label": "Modeled 55.221mm",
        "published": false
      },
      {
        "focalLengthMm": 55.55918773445569,
        "label": "Modeled 55.559mm",
        "published": false
      },
      {
        "focalLengthMm": 55.90152968394941,
        "label": "Modeled 55.902mm",
        "published": false
      },
      {
        "focalLengthMm": 56.24787049944849,
        "label": "Modeled 56.248mm",
        "published": false
      },
      {
        "focalLengthMm": 56.598292717409244,
        "label": "Modeled 56.598mm",
        "published": false
      },
      {
        "focalLengthMm": 56.952881146871604,
        "label": "Modeled 56.953mm",
        "published": false
      },
      {
        "focalLengthMm": 57.31172294673542,
        "label": "Modeled 57.312mm",
        "published": false
      },
      {
        "focalLengthMm": 57.67490770621874,
        "label": "Modeled 57.675mm",
        "published": false
      },
      {
        "focalLengthMm": 58.0425275286513,
        "label": "Modeled 58.043mm",
        "published": false
      },
      {
        "focalLengthMm": 58.41467711876765,
        "label": "Modeled 58.415mm",
        "published": false
      },
      {
        "focalLengthMm": 58.791453873670235,
        "label": "Modeled 58.791mm",
        "published": false
      },
      {
        "focalLengthMm": 59.17295797764535,
        "label": "Modeled 59.173mm",
        "published": false
      },
      {
        "focalLengthMm": 59.55929250102324,
        "label": "Modeled 59.559mm",
        "published": false
      },
      {
        "focalLengthMm": 59.95056350328547,
        "label": "Modeled 59.951mm",
        "published": false
      },
      {
        "focalLengthMm": 60.34688014063481,
        "label": "Modeled 60.347mm",
        "published": false
      },
      {
        "focalLengthMm": 60.74835477825419,
        "label": "Modeled 60.748mm",
        "published": false
      },
      {
        "focalLengthMm": 61.15510310749564,
        "label": "Modeled 61.155mm",
        "published": false
      },
      {
        "focalLengthMm": 61.56724426825433,
        "label": "Modeled 61.567mm",
        "published": false
      },
      {
        "focalLengthMm": 61.98490097679648,
        "label": "Modeled 61.985mm",
        "published": false
      },
      {
        "focalLengthMm": 62.40819965932887,
        "label": "Modeled 62.408mm",
        "published": false
      },
      {
        "focalLengthMm": 62.83727059161178,
        "label": "Modeled 62.837mm",
        "published": false
      },
      {
        "focalLengthMm": 63.27224804493822,
        "label": "Modeled 63.272mm",
        "published": false
      },
      {
        "focalLengthMm": 63.713270438820466,
        "label": "Modeled 63.713mm",
        "published": false
      },
      {
        "focalLengthMm": 64.16048050074683,
        "label": "Modeled 64.16mm",
        "published": false
      },
      {
        "focalLengthMm": 64.61402543339356,
        "label": "Modeled 64.614mm",
        "published": false
      },
      {
        "focalLengthMm": 65.07405708970171,
        "label": "Modeled 65.074mm",
        "published": false
      },
      {
        "focalLengthMm": 65.54073215625381,
        "label": "Modeled 65.541mm",
        "published": false
      },
      {
        "focalLengthMm": 66.01421234541394,
        "label": "Modeled 66.014mm",
        "published": false
      },
      {
        "focalLengthMm": 66.49466459672311,
        "label": "Modeled 66.495mm",
        "published": false
      },
      {
        "focalLengthMm": 66.98226128807569,
        "label": "Modeled 66.982mm",
        "published": false
      },
      {
        "focalLengthMm": 67.477180457235,
        "label": "Modeled 67.477mm",
        "published": false
      },
      {
        "focalLengthMm": 68,
        "label": "Printed 68mm",
        "published": true
      }
    ],
    "step": 0.004
  },
  "focus": {
    "closeFocusM": 1000000000000000,
    "description": "Infinity-only source prescriptions. No finite numerical pose is tabulated; G2A focusing direction is documented but no guessed travel or retail close-focus station is modeled."
  },
  "gaps": {
    "6": {
      "values": [
        [
          41.879,
          41.879
        ],
        [
          41.2530625,
          41.2530625
        ],
        [
          40.627125,
          40.627125
        ],
        [
          40.0011875,
          40.0011875
        ],
        [
          39.37525,
          39.37525
        ],
        [
          38.749312499999995,
          38.749312499999995
        ],
        [
          38.123374999999996,
          38.123374999999996
        ],
        [
          37.4974375,
          37.4974375
        ],
        [
          36.8715,
          36.8715
        ],
        [
          36.2455625,
          36.2455625
        ],
        [
          35.619625,
          35.619625
        ],
        [
          34.9936875,
          34.9936875
        ],
        [
          34.36775,
          34.36775
        ],
        [
          33.741812499999995,
          33.741812499999995
        ],
        [
          33.115874999999996,
          33.115874999999996
        ],
        [
          32.489937499999996,
          32.489937499999996
        ],
        [
          31.863999999999997,
          31.863999999999997
        ],
        [
          31.238062499999998,
          31.238062499999998
        ],
        [
          30.612125,
          30.612125
        ],
        [
          29.9861875,
          29.9861875
        ],
        [
          29.36025,
          29.36025
        ],
        [
          28.734312499999998,
          28.734312499999998
        ],
        [
          28.108375,
          28.108375
        ],
        [
          27.482437499999996,
          27.482437499999996
        ],
        [
          26.856499999999997,
          26.856499999999997
        ],
        [
          26.230562499999998,
          26.230562499999998
        ],
        [
          25.604625,
          25.604625
        ],
        [
          24.9786875,
          24.9786875
        ],
        [
          24.352749999999997,
          24.352749999999997
        ],
        [
          23.7268125,
          23.7268125
        ],
        [
          23.100875,
          23.100875
        ],
        [
          22.4749375,
          22.4749375
        ],
        [
          21.849,
          21.849
        ],
        [
          21.223062499999997,
          21.223062499999997
        ],
        [
          20.597125,
          20.597125
        ],
        [
          19.9711875,
          19.9711875
        ],
        [
          19.34525,
          19.34525
        ],
        [
          18.719312499999997,
          18.719312499999997
        ],
        [
          18.093375,
          18.093375
        ],
        [
          17.4674375,
          17.4674375
        ],
        [
          16.8415,
          16.8415
        ],
        [
          16.2155625,
          16.2155625
        ],
        [
          15.589624999999998,
          15.589624999999998
        ],
        [
          14.963687499999999,
          14.963687499999999
        ],
        [
          14.33775,
          14.33775
        ],
        [
          13.7118125,
          13.7118125
        ],
        [
          13.085874999999998,
          13.085874999999998
        ],
        [
          12.459937500000002,
          12.459937500000002
        ],
        [
          11.834,
          11.834
        ],
        [
          11.618125,
          11.618125
        ],
        [
          11.40225,
          11.40225
        ],
        [
          11.186375,
          11.186375
        ],
        [
          10.9705,
          10.9705
        ],
        [
          10.754624999999999,
          10.754624999999999
        ],
        [
          10.53875,
          10.53875
        ],
        [
          10.322875,
          10.322875
        ],
        [
          10.107,
          10.107
        ],
        [
          9.891124999999999,
          9.891124999999999
        ],
        [
          9.67525,
          9.67525
        ],
        [
          9.459375,
          9.459375
        ],
        [
          9.2435,
          9.2435
        ],
        [
          9.027625,
          9.027625
        ],
        [
          8.81175,
          8.81175
        ],
        [
          8.595875,
          8.595875
        ],
        [
          8.379999999999999,
          8.379999999999999
        ],
        [
          8.164124999999999,
          8.164124999999999
        ],
        [
          7.94825,
          7.94825
        ],
        [
          7.732375,
          7.732375
        ],
        [
          7.5165,
          7.5165
        ],
        [
          7.300624999999999,
          7.300624999999999
        ],
        [
          7.08475,
          7.08475
        ],
        [
          6.868874999999999,
          6.868874999999999
        ],
        [
          6.653,
          6.653
        ],
        [
          6.437124999999999,
          6.437124999999999
        ],
        [
          6.22125,
          6.22125
        ],
        [
          6.005375,
          6.005375
        ],
        [
          5.789499999999999,
          5.789499999999999
        ],
        [
          5.573625,
          5.573625
        ],
        [
          5.357749999999999,
          5.357749999999999
        ],
        [
          5.141874999999999,
          5.141874999999999
        ],
        [
          4.926,
          4.926
        ],
        [
          4.710125,
          4.710125
        ],
        [
          4.494249999999999,
          4.494249999999999
        ],
        [
          4.278375,
          4.278375
        ],
        [
          4.0625,
          4.0625
        ],
        [
          3.8466249999999995,
          3.8466249999999995
        ],
        [
          3.630750000000001,
          3.630750000000001
        ],
        [
          3.4148750000000003,
          3.4148750000000003
        ],
        [
          3.199,
          3.199
        ],
        [
          2.9831249999999994,
          2.9831249999999994
        ],
        [
          2.767249999999999,
          2.767249999999999
        ],
        [
          2.5513749999999984,
          2.5513749999999984
        ],
        [
          2.3354999999999997,
          2.3354999999999997
        ],
        [
          2.119624999999999,
          2.119624999999999
        ],
        [
          1.9037499999999987,
          1.9037499999999987
        ],
        [
          1.687875,
          1.687875
        ],
        [
          1.472,
          1.472
        ]
      ]
    },
    "11": {
      "values": [
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ],
        [
          7.198,
          7.198
        ]
      ]
    },
    "13": {
      "values": [
        [
          2.207,
          2.207
        ],
        [
          2.4668124999999996,
          2.4668124999999996
        ],
        [
          2.7266250000000003,
          2.7266250000000003
        ],
        [
          2.9864375,
          2.9864375
        ],
        [
          3.24625,
          3.24625
        ],
        [
          3.5060624999999996,
          3.5060624999999996
        ],
        [
          3.7658749999999994,
          3.7658749999999994
        ],
        [
          4.0256875,
          4.0256875
        ],
        [
          4.2855,
          4.2855
        ],
        [
          4.5453125,
          4.5453125
        ],
        [
          4.805125,
          4.805125
        ],
        [
          5.064937499999999,
          5.064937499999999
        ],
        [
          5.32475,
          5.32475
        ],
        [
          5.5845625,
          5.5845625
        ],
        [
          5.844375,
          5.844375
        ],
        [
          6.1041875,
          6.1041875
        ],
        [
          6.364000000000001,
          6.364000000000001
        ],
        [
          6.6238125,
          6.6238125
        ],
        [
          6.8836249999999986,
          6.8836249999999986
        ],
        [
          7.143437499999999,
          7.143437499999999
        ],
        [
          7.40325,
          7.40325
        ],
        [
          7.663062499999999,
          7.663062499999999
        ],
        [
          7.9228749999999994,
          7.9228749999999994
        ],
        [
          8.1826875,
          8.1826875
        ],
        [
          8.442499999999999,
          8.442499999999999
        ],
        [
          8.702312500000001,
          8.702312500000001
        ],
        [
          8.962125,
          8.962125
        ],
        [
          9.2219375,
          9.2219375
        ],
        [
          9.481750000000002,
          9.481750000000002
        ],
        [
          9.7415625,
          9.7415625
        ],
        [
          10.001375,
          10.001375
        ],
        [
          10.261187500000002,
          10.261187500000002
        ],
        [
          10.521,
          10.521
        ],
        [
          10.7808125,
          10.7808125
        ],
        [
          11.040625000000002,
          11.040625000000002
        ],
        [
          11.300437500000001,
          11.300437500000001
        ],
        [
          11.56025,
          11.56025
        ],
        [
          11.820062499999999,
          11.820062499999999
        ],
        [
          12.079874999999998,
          12.079874999999998
        ],
        [
          12.3396875,
          12.3396875
        ],
        [
          12.599499999999999,
          12.599499999999999
        ],
        [
          12.859312499999998,
          12.859312499999998
        ],
        [
          13.119125,
          13.119125
        ],
        [
          13.3789375,
          13.3789375
        ],
        [
          13.638749999999998,
          13.638749999999998
        ],
        [
          13.8985625,
          13.8985625
        ],
        [
          14.158375,
          14.158375
        ],
        [
          14.418187499999998,
          14.418187499999998
        ],
        [
          14.678,
          14.678
        ],
        [
          14.868770833333333,
          14.868770833333333
        ],
        [
          15.059541666666668,
          15.059541666666668
        ],
        [
          15.2503125,
          15.2503125
        ],
        [
          15.441083333333335,
          15.441083333333335
        ],
        [
          15.631854166666667,
          15.631854166666667
        ],
        [
          15.822625000000002,
          15.822625000000002
        ],
        [
          16.013395833333334,
          16.013395833333334
        ],
        [
          16.204166666666666,
          16.204166666666666
        ],
        [
          16.3949375,
          16.3949375
        ],
        [
          16.585708333333333,
          16.585708333333333
        ],
        [
          16.776479166666668,
          16.776479166666668
        ],
        [
          16.96725,
          16.96725
        ],
        [
          17.158020833333335,
          17.158020833333335
        ],
        [
          17.348791666666667,
          17.348791666666667
        ],
        [
          17.539562500000002,
          17.539562500000002
        ],
        [
          17.730333333333334,
          17.730333333333334
        ],
        [
          17.921104166666666,
          17.921104166666666
        ],
        [
          18.111875,
          18.111875
        ],
        [
          18.302645833333333,
          18.302645833333333
        ],
        [
          18.49341666666667,
          18.49341666666667
        ],
        [
          18.6841875,
          18.6841875
        ],
        [
          18.874958333333332,
          18.874958333333332
        ],
        [
          19.065729166666667,
          19.065729166666667
        ],
        [
          19.256500000000003,
          19.256500000000003
        ],
        [
          19.447270833333334,
          19.447270833333334
        ],
        [
          19.638041666666666,
          19.638041666666666
        ],
        [
          19.8288125,
          19.8288125
        ],
        [
          20.019583333333333,
          20.019583333333333
        ],
        [
          20.21035416666667,
          20.21035416666667
        ],
        [
          20.401125,
          20.401125
        ],
        [
          20.591895833333336,
          20.591895833333336
        ],
        [
          20.782666666666668,
          20.782666666666668
        ],
        [
          20.973437500000003,
          20.973437500000003
        ],
        [
          21.164208333333335,
          21.164208333333335
        ],
        [
          21.354979166666666,
          21.354979166666666
        ],
        [
          21.54575,
          21.54575
        ],
        [
          21.736520833333334,
          21.736520833333334
        ],
        [
          21.92729166666667,
          21.92729166666667
        ],
        [
          22.1180625,
          22.1180625
        ],
        [
          22.308833333333332,
          22.308833333333332
        ],
        [
          22.499604166666668,
          22.499604166666668
        ],
        [
          22.690375000000003,
          22.690375000000003
        ],
        [
          22.881145833333335,
          22.881145833333335
        ],
        [
          23.071916666666667,
          23.071916666666667
        ],
        [
          23.2626875,
          23.2626875
        ],
        [
          23.453458333333334,
          23.453458333333334
        ],
        [
          23.64422916666667,
          23.64422916666667
        ],
        [
          23.835,
          23.835
        ]
      ],
      "label": "Printed D13 minus estimated 2mm SP-to-R14; stop follows G3"
    },
    "19": {
      "values": [
        [
          14.295,
          14.295
        ],
        [
          14.140625,
          14.140625
        ],
        [
          13.98625,
          13.98625
        ],
        [
          13.831875,
          13.831875
        ],
        [
          13.6775,
          13.6775
        ],
        [
          13.523125,
          13.523125
        ],
        [
          13.36875,
          13.36875
        ],
        [
          13.214375,
          13.214375
        ],
        [
          13.06,
          13.06
        ],
        [
          12.905625,
          12.905625
        ],
        [
          12.751249999999999,
          12.751249999999999
        ],
        [
          12.596875,
          12.596875
        ],
        [
          12.442499999999999,
          12.442499999999999
        ],
        [
          12.288125,
          12.288125
        ],
        [
          12.13375,
          12.13375
        ],
        [
          11.979375000000001,
          11.979375000000001
        ],
        [
          11.825,
          11.825
        ],
        [
          11.670625,
          11.670625
        ],
        [
          11.51625,
          11.51625
        ],
        [
          11.361875,
          11.361875
        ],
        [
          11.2075,
          11.2075
        ],
        [
          11.053125,
          11.053125
        ],
        [
          10.89875,
          10.89875
        ],
        [
          10.744375,
          10.744375
        ],
        [
          10.59,
          10.59
        ],
        [
          10.435625,
          10.435625
        ],
        [
          10.28125,
          10.28125
        ],
        [
          10.126875,
          10.126875
        ],
        [
          9.9725,
          9.9725
        ],
        [
          9.818125,
          9.818125
        ],
        [
          9.66375,
          9.66375
        ],
        [
          9.509374999999999,
          9.509374999999999
        ],
        [
          9.355,
          9.355
        ],
        [
          9.200624999999999,
          9.200624999999999
        ],
        [
          9.04625,
          9.04625
        ],
        [
          8.891874999999999,
          8.891874999999999
        ],
        [
          8.7375,
          8.7375
        ],
        [
          8.583124999999999,
          8.583124999999999
        ],
        [
          8.42875,
          8.42875
        ],
        [
          8.274375,
          8.274375
        ],
        [
          8.12,
          8.12
        ],
        [
          7.965625,
          7.965625
        ],
        [
          7.811249999999999,
          7.811249999999999
        ],
        [
          7.656874999999999,
          7.656874999999999
        ],
        [
          7.5025,
          7.5025
        ],
        [
          7.348125,
          7.348125
        ],
        [
          7.19375,
          7.19375
        ],
        [
          7.039375,
          7.039375
        ],
        [
          6.885,
          6.885
        ],
        [
          6.784583333333333,
          6.784583333333333
        ],
        [
          6.684166666666666,
          6.684166666666666
        ],
        [
          6.58375,
          6.58375
        ],
        [
          6.483333333333333,
          6.483333333333333
        ],
        [
          6.382916666666667,
          6.382916666666667
        ],
        [
          6.2825,
          6.2825
        ],
        [
          6.182083333333333,
          6.182083333333333
        ],
        [
          6.081666666666666,
          6.081666666666666
        ],
        [
          5.981249999999999,
          5.981249999999999
        ],
        [
          5.880833333333333,
          5.880833333333333
        ],
        [
          5.7804166666666665,
          5.7804166666666665
        ],
        [
          5.68,
          5.68
        ],
        [
          5.579583333333333,
          5.579583333333333
        ],
        [
          5.479166666666666,
          5.479166666666666
        ],
        [
          5.37875,
          5.37875
        ],
        [
          5.278333333333333,
          5.278333333333333
        ],
        [
          5.1779166666666665,
          5.1779166666666665
        ],
        [
          5.0775,
          5.0775
        ],
        [
          4.977083333333333,
          4.977083333333333
        ],
        [
          4.876666666666666,
          4.876666666666666
        ],
        [
          4.776249999999999,
          4.776249999999999
        ],
        [
          4.675833333333333,
          4.675833333333333
        ],
        [
          4.575416666666666,
          4.575416666666666
        ],
        [
          4.475,
          4.475
        ],
        [
          4.374583333333333,
          4.374583333333333
        ],
        [
          4.274166666666666,
          4.274166666666666
        ],
        [
          4.17375,
          4.17375
        ],
        [
          4.073333333333332,
          4.073333333333332
        ],
        [
          3.9729166666666664,
          3.9729166666666664
        ],
        [
          3.8724999999999996,
          3.8724999999999996
        ],
        [
          3.772083333333333,
          3.772083333333333
        ],
        [
          3.6716666666666664,
          3.6716666666666664
        ],
        [
          3.5712499999999996,
          3.5712499999999996
        ],
        [
          3.4708333333333328,
          3.4708333333333328
        ],
        [
          3.3704166666666664,
          3.3704166666666664
        ],
        [
          3.2699999999999996,
          3.2699999999999996
        ],
        [
          3.1695833333333328,
          3.1695833333333328
        ],
        [
          3.0691666666666664,
          3.0691666666666664
        ],
        [
          2.9687499999999996,
          2.9687499999999996
        ],
        [
          2.8683333333333323,
          2.8683333333333323
        ],
        [
          2.7679166666666664,
          2.7679166666666664
        ],
        [
          2.6674999999999995,
          2.6674999999999995
        ],
        [
          2.5670833333333327,
          2.5670833333333327
        ],
        [
          2.466666666666667,
          2.466666666666667
        ],
        [
          2.366249999999999,
          2.366249999999999
        ],
        [
          2.2658333333333323,
          2.2658333333333323
        ],
        [
          2.1654166666666663,
          2.1654166666666663
        ],
        [
          2.065,
          2.065
        ]
      ]
    },
    "26": {
      "values": [
        [
          40.001,
          40.001
        ],
        [
          39.98562735317731,
          39.98562735317731
        ],
        [
          39.97531408993385,
          39.97531408993385
        ],
        [
          39.97020081674808,
          39.97020081674808
        ],
        [
          39.97043248474813,
          39.97043248474813
        ],
        [
          39.976158589132545,
          39.976158589132545
        ],
        [
          39.98753338011233,
          39.98753338011233
        ],
        [
          40.00471608613879,
          40.00471608613879
        ],
        [
          40.0278711502389,
          40.0278711502389
        ],
        [
          40.05716848034435,
          40.05716848034435
        ],
        [
          40.09278371456788,
          40.09278371456788
        ],
        [
          40.13489850245646,
          40.13489850245646
        ],
        [
          40.1837008033311,
          40.1837008033311
        ],
        [
          40.23938520291272,
          40.23938520291272
        ],
        [
          40.30215324953022,
          40.30215324953022
        ],
        [
          40.372213811312285,
          40.372213811312285
        ],
        [
          40.449783455880194,
          40.449783455880194
        ],
        [
          40.53508685418628,
          40.53508685418628
        ],
        [
          40.62835721027906,
          40.62835721027906
        ],
        [
          40.7298367189306,
          40.7298367189306
        ],
        [
          40.83977705322563,
          40.83977705322563
        ],
        [
          40.9584398843963,
          40.9584398843963
        ],
        [
          41.086097436386986,
          41.086097436386986
        ],
        [
          41.22303307785441,
          41.22303307785441
        ],
        [
          41.36954195455223,
          41.36954195455223
        ],
        [
          41.525931665317216,
          41.525931665317216
        ],
        [
          41.69252298517116,
          41.69252298517116
        ],
        [
          41.86965063937931,
          41.86965063937931
        ],
        [
          42.057664132668805,
          42.057664132668805
        ],
        [
          42.25692863821133,
          42.25692863821133
        ],
        [
          42.467825951419044,
          42.467825951419044
        ],
        [
          42.69075551409665,
          42.69075551409665
        ],
        [
          42.926135515040166,
          42.926135515040166
        ],
        [
          43.17440407378488,
          43.17440407378488
        ],
        [
          43.43602051488391,
          43.43602051488391
        ],
        [
          43.71146674085818,
          43.71146674085818
        ],
        [
          44.00124871280687,
          44.00124871280687
        ],
        [
          44.30589804861569,
          44.30589804861569
        ],
        [
          44.62597374976228,
          44.62597374976228
        ],
        [
          44.96206406891254,
          44.96206406891254
        ],
        [
          45.314788531838985,
          45.314788531838985
        ],
        [
          45.6848001287018,
          45.6848001287018
        ],
        [
          46.07278769143233,
          46.07278769143233
        ],
        [
          46.47947847587712,
          46.47947847587712
        ],
        [
          46.905640969530566,
          46.905640969530566
        ],
        [
          47.352087948142774,
          47.352087948142774
        ],
        [
          47.81967980727685,
          47.81967980727685
        ],
        [
          48.30932819806217,
          48.30932819806217
        ],
        [
          48.822,
          48.822
        ],
        [
          48.909623406185034,
          48.909623406185034
        ],
        [
          49.00044405933788,
          49.00044405933788
        ],
        [
          49.09451484668966,
          49.09451484668966
        ],
        [
          49.1918897979445,
          49.1918897979445
        ],
        [
          49.2926241207469,
          49.2926241207469
        ],
        [
          49.39677423747138,
          49.39677423747138
        ],
        [
          49.50439782339132,
          49.50439782339132
        ],
        [
          49.6155538462863,
          49.6155538462863
        ],
        [
          49.730302607550314,
          49.730302607550314
        ],
        [
          49.848705784867185,
          49.848705784867185
        ],
        [
          49.970826476521076,
          49.970826476521076
        ],
        [
          50.09672924741551,
          50.09672924741551
        ],
        [
          50.22648017687647,
          50.22648017687647
        ],
        [
          50.36014690831966,
          50.36014690831966
        ],
        [
          50.49779870086643,
          50.49779870086643
        ],
        [
          50.63950648299646,
          50.63950648299646
        ],
        [
          50.78534290833083,
          50.78534290833083
        ],
        [
          50.93538241364339,
          50.93538241364339
        ],
        [
          51.08970127920375,
          51.08970127920375
        ],
        [
          51.24837769156079,
          51.24837769156079
        ],
        [
          51.411491808881465,
          51.411491808881465
        ],
        [
          51.579125828965665,
          51.579125828965665
        ],
        [
          51.75136406006487,
          51.75136406006487
        ],
        [
          51.92829299463901,
          51.92829299463901
        ],
        [
          52.11000138619354,
          52.11000138619354
        ],
        [
          52.29658032934653,
          52.29658032934653
        ],
        [
          52.48812334328439,
          52.48812334328439
        ],
        [
          52.684726458773106,
          52.684726458773106
        ],
        [
          52.88648830890175,
          52.88648830890175
        ],
        [
          53.093510223745746,
          53.093510223745746
        ],
        [
          53.30589632914669,
          53.30589632914669
        ],
        [
          53.52375364981889,
          53.52375364981889
        ],
        [
          53.74719221700293,
          53.74719221700293
        ],
        [
          53.97632518090228,
          53.97632518090228
        ],
        [
          54.211268928149515,
          54.211268928149515
        ],
        [
          54.45214320456765,
          54.45214320456765
        ],
        [
          54.699071243503745,
          54.699071243503745
        ],
        [
          54.95217990003276,
          54.95217990003276
        ],
        [
          55.211599791344675,
          55.211599791344675
        ],
        [
          55.47746544364988,
          55.47746544364988
        ],
        [
          55.749915445956255,
          55.749915445956255
        ],
        [
          56.029092611095884,
          56.029092611095884
        ],
        [
          56.31514414440111,
          56.31514414440111
        ],
        [
          56.60822182045679,
          56.60822182045679
        ],
        [
          56.908482168382186,
          56.908482168382186
        ],
        [
          57.21608666612502,
          57.21608666612502
        ],
        [
          57.53120194428295,
          57.53120194428295
        ],
        [
          57.854,
          57.854
        ]
      ]
    }
  },
  "aperture": {
    "nominalFNumber": 2.9,
    "fStops": [
      2.9,
      4,
      5.6,
      8,
      11,
      16,
      22
    ],
    "maxFNumber": 22
  },
  "groups": [
    {
      "text": "G1",
      "fromSurface": "1",
      "toSurface": "6"
    },
    {
      "text": "G2A (focus direction only)",
      "fromSurface": "7",
      "toSurface": "11"
    },
    {
      "text": "G2B",
      "fromSurface": "12",
      "toSurface": "13"
    },
    {
      "text": "G3 + estimated iris",
      "fromSurface": "STO",
      "toSurface": "19"
    },
    {
      "text": "G4",
      "fromSurface": "20",
      "toSurface": "26"
    }
  ],
  "doublets": [
    {
      "text": "L5/L6",
      "fromSurface": "9",
      "toSurface": "11"
    },
    {
      "text": "L8/L9",
      "fromSurface": "14",
      "toSurface": "16"
    },
    {
      "text": "L10/L11",
      "fromSurface": "17",
      "toSurface": "19"
    },
    {
      "text": "L12/L13",
      "fromSurface": "20",
      "toSurface": "22"
    }
  ],
  "layout": {
    "yScFill": 0.65
  }
} satisfies LensDataV2Input;

export default LENS_DATA;

/**
 * Samsung NX mount SVG specification.
 *
 * Samsung's APS-C mirrorless bayonet uses a 25.5 mm register and a fully electronic interface.
 * The NX10 user manual documents clockwise attachment. Samsung's NX10, NX200 and NX300 body service
 * manuals and the 30 mm / 85 mm lens service manuals give the part counts (four mount-plate screws,
 * eight contacts split five interface + three power, a sprung lens-lock shaft and a lens-detect
 * pin) and near-frontal photographs of the body mount and lens rear. Body angles and diameters below
 * are scaled from those photographs. Lens lugs, pads and the lock slot are read from the FIG. 7
 * bottom views of three Samsung lens design patents (US D718,361 S, US D718,362 S, US D721,121 S):
 * undimensioned orthographic drawings of the lens rear, so their values stay `photo_scaled` and cite
 * `patent_figure` sources; their radii come from pixel ratios scaled by the photo-scaled 18 mm
 * contact radius. No dimensioned drawing or patent with stated mount geometry was found.
 *
 * Angle convention: camera-front frame, 0 deg at 12 o'clock, clockwise positive. `body-slot-n` is a body
 * retaining claw, not the open gap beside it, and the lens is drawn as mounted and locked, so each lens
 * lug sits behind the claw of the same number. The 60 deg lock rotation lives only in `lockGeometry`. Body photographs are front views (used as read); lens photographs are rear views
 * (converted with theta_front = (360 - theta_rear) mod 360).
 */

import type {
  CameraSideFeature,
  ContactFeature,
  LensSideFeature,
  MechanicalCoupling,
  MountSpecInput,
  ScrewGasketBaffle,
} from "../types/mount.js";
import { degListV, dirV, naV, unknownV, v } from "../optics/mount/authoring.js";
import { makeSimpleMountSpec, makeStandardAxialStack } from "./mountAuthoringShared.js";

const W = ["snx-1"];
const M = ["snx-2"];
const REF = [...W, ...M];
/** NX200 and NX300 service-manual front photographs of the body mount (camera-front view). */
const BODY_PHOTO = ["snx-3", "snx-4"];
/** 85 mm and 30 mm lens service-manual photographs of the lens rear (lens-rear view, mirrored here). */
const LENS_PHOTO = ["snx-6", "snx-7"];
/** Service manuals that list the mount parts by name and quantity. */
const PARTS = ["snx-3", "snx-4", "snx-5"];
/** Lens design-patent bottom views (lens-rear, orthographic): US D718,361 S and its sibling US D718,362 S. */
const LENS_DRAWING = ["snx-8", "snx-9"];
/** All three lens design-patent bottom views, for values on which all three agree. */
const LENS_DRAWINGS_ALL = [...LENS_DRAWING, "snx-10"];
/** Radii from US D718,361 S pixel ratios, scaled by the 18 mm contact radius photo-scaled from the bodies. */
const LENS_SCALED = ["snx-8", "snx-3", "snx-4"];
const PROFILE = "samsung-nx/base";

const THROAT_RADIUS_MM = 21;
/** Stand-in outer radius of the body claw band (published 42 mm throat + 2.5 mm); not scaled. */
const LUG_OUTER_RADIUS_MM = 23.5;
/** Lens bayonet barrel radius between the lugs, scaled from US D718,361 S FIG. 7 (about +/-0.7 mm). */
const LENS_LUG_INNER_RADIUS_MM = 20.6;
/** Lens lug outer radius, scaled from US D718,361 S FIG. 7 (about +/-0.7 mm). */
const LENS_LUG_OUTER_RADIUS_MM = 21.9;
const LUG_DEPTH_MM = 1.8;
const CAMERA_OUTER_RADIUS_MM = 30;
const LENS_OUTER_RADIUS_MM = 28.5;
const LENS_THROAT_RADIUS_MM = 20;
/** Lock pin, index dot and mount screws all sit on one circle of the body mount plate face. */
const PLATE_FACE_RADIUS_MM = 26.5;

/**
 * The three body retaining claws, numbered clockwise from the one at 12 o'clock. Claw ends read from two
 * body photographs (NX200 after removing 1.3 deg of photo roll, NX300). The open entry gaps between them
 * span 26-96, 163-217 and 271-332 deg.
 */
const BODY_SLOTS = [
  { centre: 359, start: 332, end: 26 },
  { centre: 129.5, start: 96, end: 163 },
  { centre: 244, start: 217, end: 271 },
];

/**
 * Lens lugs on a mounted, locked lens, read from US D718,361 S FIG. 7 (lens-rear view, mirrored to the
 * camera-front frame and turned so the pad-row centre sits at 12 o'clock). US D718,362 S agrees within
 * 1.5 deg. Each lug (57.6, 63.0 and 47.6 deg) sits behind the claw of the same number. The service-manual
 * photos gave 336-31, 87-150 and 228-277.
 */
const LENS_LUGS = [
  { centre: 2.7, start: 333.9, end: 31.5 },
  { centre: 120.2, start: 88.7, end: 151.7 },
  { centre: 249.1, start: 225.3, end: 272.9 },
];

const SLOT_NOTES =
  "body retaining claw, the solid part that holds a lens lug; the open entry gaps sit between the claws. Claw ends photo-scaled from the NX200 and NX300 service-manual front photos (reading error about 3-4 deg); radial band is a stand-in";
const LUG_NOTES =
  "lens bayonet lug drawn where it sits on a mounted lens, behind the body claw of the same number; ends read from the orthographic lens-rear drawing of US D718,361 S FIG. 7 (mirrored to the camera-front frame, pad-row centre at 12 o'clock), cross-checked against US D718,362 S and the 85 mm and 30 mm service-manual photos. The ends at 333.9, 31.5, 88.7 and 272.9 deg are drawn as tapered lead-ins 2.5-3 deg long, the ends at 151.7 and 225.3 deg as square steps; radial band scaled from the drawing's pixel ratios with the photo-scaled 18 mm contact radius as the scale";

const cameraSideFeatures: CameraSideFeature[] = [
  {
    featureId: "body-throat",
    featureType: "body_throat",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(0, "secondary", REF),
    startAngleDeg: v(0, "secondary", REF),
    endAngleDeg: v(360, "secondary", REF),
    innerRadiusMm: v(0, "secondary", REF),
    outerRadiusMm: v(THROAT_RADIUS_MM, "secondary", REF),
    depthMm: naV(),
    matesWith: "",
    shapeNotes: "42 mm throat opening as published; which diameter the 42 mm figure denotes is an open question",
  },
  {
    featureId: "body-mount-ring",
    featureType: "mount_ring",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(0, "photo_scaled", BODY_PHOTO),
    startAngleDeg: v(0, "photo_scaled", BODY_PHOTO),
    endAngleDeg: v(360, "photo_scaled", BODY_PHOTO),
    innerRadiusMm: v(THROAT_RADIUS_MM, "secondary", REF),
    outerRadiusMm: v(CAMERA_OUTER_RADIUS_MM, "photo_scaled", BODY_PHOTO),
    depthMm: naV(),
    matesWith: "",
    shapeNotes:
      "chrome mount plate (PLATE-MOUNT LENS); outer diameter photo-scaled against the stated body widths (NX200 116.5 mm, NX300 122 mm), about +/-2 mm; the raw readings are 61.6 mm and 61.3 mm, and 60 mm allows for the mount plane sitting nearer the camera than the body outline",
  },
  ...BODY_SLOTS.map(
    (slot, index): CameraSideFeature => ({
      featureId: `body-slot-${index + 1}`,
      featureType: "bayonet_receiving_slot",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(slot.centre, "photo_scaled", BODY_PHOTO),
      startAngleDeg: v(slot.start, "photo_scaled", BODY_PHOTO),
      endAngleDeg: v(slot.end, "photo_scaled", BODY_PHOTO),
      innerRadiusMm: v(THROAT_RADIUS_MM, "photo_scaled", REF),
      outerRadiusMm: v(LUG_OUTER_RADIUS_MM, "photo_scaled", REF),
      depthMm: v(LUG_DEPTH_MM, "photo_scaled", REF),
      matesWith: `lens-lug-${index + 1}`,
      shapeNotes: SLOT_NOTES,
    }),
  ),
  {
    featureId: "body-index-mark",
    featureType: "index_mark",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(300, "photo_scaled", BODY_PHOTO),
    startAngleDeg: unknownV(BODY_PHOTO),
    endAngleDeg: unknownV(BODY_PHOTO),
    innerRadiusMm: unknownV(BODY_PHOTO),
    outerRadiusMm: v(PLATE_FACE_RADIUS_MM, "photo_scaled", BODY_PHOTO),
    depthMm: naV(),
    matesWith: "lens-index-mark",
    shapeNotes:
      "red dot on the mount plate face, 15 deg anticlockwise of the upper-left plate screw (297 deg on the NX200 photo, 301 deg on the NX300 photo)",
  },
  {
    featureId: "body-lock-pin",
    featureType: "lock_pin",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(90, "photo_scaled", BODY_PHOTO),
    startAngleDeg: unknownV(BODY_PHOTO),
    endAngleDeg: unknownV(BODY_PHOTO),
    innerRadiusMm: unknownV(BODY_PHOTO),
    outerRadiusMm: v(PLATE_FACE_RADIUS_MM, "photo_scaled", BODY_PHOTO),
    depthMm: v(LUG_DEPTH_MM, "photo_scaled", REF),
    matesWith: "lens-lock-notch",
    shapeNotes:
      "sprung lock shaft (SHAFT LENS LOCK) through the mount plate face beside the lens-release button; 92 deg on the NX200 photo, 89 deg on the NX300 photo; protrusion is a stand-in",
  },
];

const lensSideFeatures: LensSideFeature[] = [
  {
    featureId: "lens-throat",
    featureType: "lens_throat",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(0, "secondary", REF),
    startAngleDeg: v(0, "secondary", REF),
    endAngleDeg: v(360, "secondary", REF),
    innerRadiusMm: v(0, "secondary", REF),
    outerRadiusMm: v(LENS_THROAT_RADIUS_MM, "photo_scaled", REF),
    thicknessMm: naV(),
    matesWith: "",
    shapeNotes: "rear opening (stand-in radius, lens-specific)",
  },
  {
    featureId: "lens-mount-ring",
    featureType: "lens_mount_ring",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(0, "photo_scaled", ["snx-7"]),
    startAngleDeg: v(0, "photo_scaled", ["snx-7"]),
    endAngleDeg: v(360, "photo_scaled", ["snx-7"]),
    innerRadiusMm: v(LENS_THROAT_RADIUS_MM, "photo_scaled", REF),
    outerRadiusMm: v(LENS_OUTER_RADIUS_MM, "photo_scaled", ["snx-7"]),
    thicknessMm: naV(),
    matesWith: "",
    shapeNotes:
      "lens flange ring; outer diameter photo-scaled on the 30 mm F2 against its stated 61.5 mm maximum barrel diameter (flange = 0.93 of the rear rim), about +/-2 mm",
  },
  ...LENS_LUGS.map(
    (lug, index): LensSideFeature => ({
      featureId: `lens-lug-${index + 1}`,
      featureType: "bayonet_lug",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(lug.centre, "photo_scaled", [...LENS_DRAWING, "snx-6"]),
      startAngleDeg: v(lug.start, "photo_scaled", [...LENS_DRAWING, "snx-6"]),
      endAngleDeg: v(lug.end, "photo_scaled", [...LENS_DRAWING, "snx-6"]),
      innerRadiusMm: v(LENS_LUG_INNER_RADIUS_MM, "photo_scaled", LENS_SCALED),
      outerRadiusMm: v(LENS_LUG_OUTER_RADIUS_MM, "photo_scaled", LENS_SCALED),
      thicknessMm: v(LUG_DEPTH_MM, "photo_scaled", REF),
      matesWith: `body-slot-${index + 1}`,
      shapeNotes: LUG_NOTES,
    }),
  ),
  {
    featureId: "lens-index-mark",
    featureType: "index_mark",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(300, "photo_scaled", ["snx-3", "snx-4", "snx-6"]),
    startAngleDeg: unknownV(["snx-6"]),
    endAngleDeg: unknownV(["snx-6"]),
    innerRadiusMm: unknownV(["snx-6"]),
    outerRadiusMm: v(LENS_OUTER_RADIUS_MM + 0.5, "photo_scaled", ["snx-6"]),
    thicknessMm: naV(),
    matesWith: "body-index-mark",
    shapeNotes:
      "red dot on the barrel just outside the flange, shown at the insertion alignment with the body dot; on the lens it sits in line with the centre of the contact bank, so it is at 12 o'clock once locked; radial position is lens-specific",
  },
  {
    featureId: "lens-lock-notch",
    featureType: "lock_notch",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(90, "photo_scaled", [...LENS_DRAWINGS_ALL, "snx-6"]),
    startAngleDeg: v(87.8, "photo_scaled", LENS_DRAWING),
    endAngleDeg: v(92.1, "photo_scaled", LENS_DRAWING),
    innerRadiusMm: v(25, "photo_scaled", LENS_SCALED),
    outerRadiusMm: v(28.2, "photo_scaled", LENS_SCALED),
    thicknessMm: v(LUG_DEPTH_MM, "photo_scaled", REF),
    matesWith: "body-lock-pin",
    shapeNotes:
      "oblong slot in the lens flange face, long axis radial, that receives the body lock shaft; at 9 o'clock in the 85 mm lens-rear photo with the contacts at top, and 89.9, 90.0 and 89.8 deg on the three design-patent bottom views, so 90 deg in the camera-front frame. Angular ends and radial extent (about 2.0 x 3.2 mm, centred at 26.6 mm) are scaled from US D718,361 S FIG. 7; thickness is a stand-in",
  },
];

const CONTACT_COUNT = 8;
const CONTACT_START_DEG = 328.5;
const CONTACT_STEP_DEG = 9;
const CONTACT_RADIUS_MM = 18;
const CONTACT_REFS = ["snx-3", "snx-4", "snx-6"];
const INTERFACE_CONTACT =
  "interface signal: one of SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB (per-pin order not established)";
const POWER_CONTACT = "power group: one of GND, DP, MP (per-pin order not established)";

/**
 * Lens pad centres on a locked lens, clockwise, from US D718,361 S FIG. 7 (US D718,362 S and
 * US D721,121 S agree within 0.4 deg). The pitch is 9 deg over pads 1-5, then about 10.5, 10.4 and
 * 8.4 deg; pad 6 is the wide one.
 */
const LENS_PAD_ANGLES = [327.3, 336.2, 345.2, 354.4, 3.4, 13.9, 24.3, 32.7];
/** Tangential pad widths scaled from the same drawing (pad 6 about 9 deg wide, pad 7 about 7 deg, the rest about 6 deg). */
const LENS_PAD_WIDTHS_MM = [1.9, 1.9, 1.9, 1.9, 1.9, 2.8, 2.2, 1.9];
/** Radial pad length scaled from the same drawing. */
const LENS_PAD_HEIGHT_MM = 2.1;

/**
 * Eight contacts numbered clockwise in the camera-front frame. Contacts 1-5 are the short
 * CONTACT-INTERFACE pins and 6-8 the longer CONTACT-IF POWER pins (NX200 exploded view, release
 * button side). Body pins keep the 9 deg pitch photo-scaled from the bodies, with stand-in size and
 * protrusion; lens pads are placed and sized from the design-patent drawings.
 */
const contacts: ContactFeature[] = [
  ...Array.from(
    { length: CONTACT_COUNT },
    (_, i): ContactFeature => ({
      side: "body",
      contactNo: i + 1,
      profileId: PROFILE,
      centerAngleDeg: v((CONTACT_START_DEG + i * CONTACT_STEP_DEG) % 360, "photo_scaled", CONTACT_REFS),
      centerRadiusMm: v(CONTACT_RADIUS_MM, "photo_scaled", CONTACT_REFS),
      widthMm: v(1.3, "photo_scaled", M),
      heightMm: v(2.8, "photo_scaled", M),
      shape: "pin",
      protrusionMm: v(0.4, "photo_scaled", M),
      function: i < 5 ? INTERFACE_CONTACT : POWER_CONTACT,
    }),
  ),
  ...LENS_PAD_ANGLES.map(
    (angle, i): ContactFeature => ({
      side: "lens",
      contactNo: i + 1,
      profileId: PROFILE,
      centerAngleDeg: v(angle, "photo_scaled", LENS_DRAWINGS_ALL),
      centerRadiusMm: v(CONTACT_RADIUS_MM, "photo_scaled", CONTACT_REFS),
      widthMm: v(LENS_PAD_WIDTHS_MM[i], "photo_scaled", LENS_SCALED),
      heightMm: v(LENS_PAD_HEIGHT_MM, "photo_scaled", LENS_SCALED),
      shape: "pad",
      protrusionMm: v(0, "photo_scaled", M),
      function: i < 5 ? INTERFACE_CONTACT : POWER_CONTACT,
    }),
  ),
];

const mechanicalCouplings: MechanicalCoupling[] = [
  {
    featureId: "lens-detect-pin",
    side: "body",
    profileId: PROFILE,
    centerAngleDeg: v(150, "photo_scaled", BODY_PHOTO),
    radiusMm: v(19.5, "photo_scaled", BODY_PHOTO),
    sizeOrTravel: "spring-loaded axial pin inside the throat (SHAFT LENS DETECT with SPRING LENS DETECT PIN)",
    function: "pressed by the mounted lens so the body's lens-detect switch reports a lens is attached",
    compatibilityNotes:
      "listed in the NX10, NX200 and NX300 service parts lists; 148 deg on the NX200 photo, 151 deg on the NX300 photo; the pin sits below the flange plane so its scaled radius is approximate",
  },
];

const screwsGasketsBaffles: ScrewGasketBaffle[] = [
  {
    featureId: "body-mount-screws",
    featureType: "mount_screws",
    side: "body",
    count: v(4, "service_manual", PARTS),
    pcdMm: v(2 * PLATE_FACE_RADIUS_MM, "photo_scaled", BODY_PHOTO),
    diameterMm: v(1.8, "photo_scaled", M),
    centerAnglesDeg: degListV([45, 135, 225, 315], "photo_scaled", BODY_PHOTO),
    shape: "round",
  },
];

const SAMSUNG_NX_MOUNT = makeSimpleMountSpec({
  mountId: "samsung-nx",
  displayLabel: "Samsung NX",
  projectNote: "Samsung NX APS-C mirrorless bayonet mount.",
  researchStatus: "partial",
  mvpStatus: "renderable",
  mechanism: "bayonet",
  lockType: "sprung_detent",
  profileId: PROFILE,
  refs: [...REF, ...PARTS, ...LENS_PHOTO, ...LENS_DRAWINGS_ALL, "snx-11"],
  mvpRequired: ["flange_focal_distance_mm", "nominal_throat_diameter_mm", "camera_mount_outer_diameter_mm"],
  conditionalCoreRequired: ["bayonet_lugs", "lock_pin", "index_mark"],
  variantRequired: ["electrical_contacts"],
  referenceGrade: ["exact_lug_geometry", "contact_pitch", "mount_outer_diameter"],
  appliesTo: "Samsung NX lenses and APS-C NX bodies, 2010–2015",
  adds: [
    "three-sector short-register bayonet with unequal sectors",
    "eight-contact fully electronic interface (five interface pins, three power pins)",
    "body-side sprung lock shaft and red mounting index on the mount plate face",
    "spring-loaded lens-detect pin inside the throat",
  ],
  removes: ["mechanical aperture and autofocus couplings"],
  changes: [
    "single base interface; NX Mini uses the separate, incompatible NX-M mount",
    "NX10 (2010), NX200 (2011) and NX300 (2013) service manuals show the same four-screw plate, eight contacts, index and lock positions; only the plate screw thread differs by body",
  ],
  flangeFocalDistanceMm: v(25.5, "secondary", [...W, "snx-11"]),
  nominalThroatDiameterMm: v(42, "secondary", W),
  effectiveClearApertureMm: v(42, "secondary", W),
  cameraMountOuterDiameterMm: v(2 * CAMERA_OUTER_RADIUS_MM, "photo_scaled", BODY_PHOTO),
  lensMountOuterDiameterMm: v(2 * LENS_OUTER_RADIUS_MM, "photo_scaled", ["snx-7"]),
  contactCount: v(CONTACT_COUNT, "service_manual", ["snx-3", "snx-5"]),
  lockGeometry: {
    insertionAngleDeg: v(0, "photo_scaled", M),
    lockAngleDeg: v(60, "photo_scaled", ["snx-3", "snx-4", "snx-6"]),
    lockRotationDeg: v(60, "photo_scaled", ["snx-3", "snx-4", "snx-6"]),
    lockRotationDirection: dirV("clockwise", "official", M),
  },
  cameraSideFeatures,
  lensSideFeatures,
  axialStack: makeStandardAxialStack({
    refs: [...REF, ...BODY_PHOTO],
    flangeFocalDistanceMm: 25.5,
    mountOuterDiameterMm: 2 * CAMERA_OUTER_RADIUS_MM,
    lugEngagementDiameterMm: 2 * LENS_LUG_OUTER_RADIUS_MM,
    sensorFilmDiameterMm: 28.35,
    includeElectricalPlane: true,
    electricalDiameterMm: 2 * CONTACT_RADIUS_MM,
  }).map((plane) =>
    plane.planeId === "bayonet_lug_engagement"
      ? { ...plane, diameterMm: v(2 * LENS_LUG_OUTER_RADIUS_MM, "photo_scaled", LENS_SCALED) }
      : plane,
  ),
  contacts,
  mechanicalCouplings,
  screwsGasketsBaffles,
  sourceRefs: [
    {
      ref: "snx-1",
      sourceType: "secondary",
      citation: "“Samsung NX-mount,” Wikipedia, revision of 2026-06-10 (oldid 1358645978). Accessed 2026-12-03.",
      liveUrl: "https://en.wikipedia.org/wiki/Samsung_NX-mount",
      archiveUrl: "https://en.wikipedia.org/w/index.php?title=Samsung_NX-mount&oldid=1358645978",
      archiveDate: "2026-12-03",
      appliesTo:
        "25.5 mm flange focal distance, 42 mm mount diameter, APS-C NX identity. Both figures sit in the comparison table without a citation; the table heads the 42 mm column “Ext. diameter”",
      confidence: "medium",
    },
    {
      ref: "snx-2",
      sourceType: "official",
      citation: "Samsung NX10 User Manual, version 1.3, pp. 17 and 21. Accessed 2026-08-02.",
      liveUrl: "https://www.samsung.com/ca/support/model/EV-NX10ZZBABCA/",
      archiveUrl: "https://nxfiles.nx.tc/files/NX10/Manual/NX10_English.pdf",
      archiveDate: "2026-08-02",
      appliesTo:
        "clockwise attachment and the mount/index/release arrangement; its illustrations were the first basis for the contact pad size, lug radial band and screw diameter stand-ins that are still unscaled",
      confidence: "medium",
    },
    {
      ref: "snx-3",
      sourceType: "service_manual",
      citation:
        "Samsung Electronics, NX200 Service Manual (NX200_ENG_SM_110921), 2011: p. 3-13 (PDF p. 26) front photo “Remove the 4 screws”, M.SCREW(M1.7X5/NI), and the mount-plate exploded photo; p. 7-4 (PDF p. 66) flange-back adjust value; p. 8-8 (PDF p. 81) Inner Mount Holder Assy exploded view and parts list. Accessed 2026-11-21.",
      liveUrl: "https://www.manualslib.com/manual/3738435/Samsung-Nx200.html",
      archiveUrl: "https://nxfiles.nx.tc/files/NX200/Service-Manual/NX200_ENG_SM_110921.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "camera-front view (angles used as read, less 1.3 deg photo roll taken from the four plate screws and the contact row): claw ends, index dot, lock shaft, lens-detect pin, screw positions, contact pitch; diameters scaled against the 116.5 mm body width. Stated in text or parts list: four plate screws, CONTACT-INTERFACE x5 and CONTACT-IF POWER x3, 25.55 mm flange-back adjust value",
      confidence: "medium",
    },
    {
      ref: "snx-4",
      sourceType: "service_manual",
      citation:
        "Samsung Electronics, NX300 Service Manual, 2013: p. 3-13 (PDF p. 27) Figs. 3-23 and 3-24, “Remove the 4 screws” and the PLATE-MOUNT LENS / MOUNT-INNER / SHAFT-LENS DETECT sequence; PDF p. 71 flange-back adjust specification; PDF pp. 9–10 body dimensions. Accessed 2026-11-21.",
      liveUrl: "https://www.manualslib.com/manual/1584164/Samsung-Nx300.html",
      archiveUrl: "https://nxfiles.nx.tc/files/NX300/Service-Manual/Samsung_NX300_Service_manual.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "camera-front view (angles used as read; the four plate screws show no photo roll): second reading of claw ends, index dot, lock shaft, lens-detect pin, screw positions and contact pitch; diameters scaled against the 122 mm body width. Stated in text: four plate screws, 25.55 mm flange-back adjust specification",
      confidence: "medium",
    },
    {
      ref: "snx-5",
      sourceType: "service_manual",
      citation:
        "Samsung Electronics, NX10 Service Manual: pp. 3-6 and 3-7 (PDF pp. 23–24) Mount Holder Assembly exploded view and parts list (MOUNT LENS, SCREW 2.0*6.0 PAN x4, SHAFT LENS LOCK, SHAFT LENS DETECT, ASSY-BASE IF PIN); p. 7-5 (PDF p. 53) Lens PCB signal names. Accessed 2026-11-21.",
      liveUrl: "https://www.manualslib.com/manual/1189368/Samsung-Nx10.html",
      archiveUrl: "https://nxfiles.nx.tc/files/NX10/Service-Manual/Samsung_NX10_Service_manual.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "part names and quantities for the first NX body: four mount-plate screws, lock and lens-detect shafts, and the eight interface signal names (SIO3_SCK, SIO3_MISO, SIO3_MOSI, LENS_SYNC, LENS_RB, GND, DP, MP); no angles or dimensions taken from it",
      confidence: "high",
    },
    {
      ref: "snx-6",
      sourceType: "service_manual",
      citation:
        "Samsung Electronics, NX Lens XL1103 (85 mm F1.4 ED SSA) Service Manual, 2011: p. 3-2 (PDF p. 11) Figs. 3-1 and 3-2, lens-rear photographs. Accessed 2026-11-21.",
      liveUrl: "https://www.manualslib.com/manual/4019926/Samsung-Nx-Lens-Xl1103.html",
      archiveUrl: "https://nxfiles.nx.tc/files/Lens/Service-Manual/XL1103_LENS_ENG_121024_85mm.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "lens-rear view, mirrored to the camera-front frame after removing 4.4 deg of photo roll (taken from the index dot and contact-row centre): lens lug ends, lock slot at 9 o'clock, red index in line with the contact-row centre (which with the body dot near 300 deg gives the 60 deg lock rotation), eight pads at about 9 deg pitch with a wider sixth pad",
      confidence: "medium",
    },
    {
      ref: "snx-7",
      sourceType: "service_manual",
      citation:
        "Samsung Electronics, NX Lens XL1012 (30 mm F2) Service Manual, 2011: p. 1-1 (PDF p. 3) “Max. Diameter x Length 61.5x21.5mm”; p. 2-1 (PDF p. 4) “Align the red mark on the lens with the red mark on the camera body … Rotate the lens clockwise until it locks into place”; p. 4-2 (PDF p. 14) lens-rear photograph. Accessed 2026-11-21.",
      liveUrl: "https://www.manualslib.com/manual/4032702/Samsung-Nx-Lens-Xl1012.html",
      archiveUrl: "https://nxfiles.nx.tc/files/Lens/Service-Manual/XL1012_LENS_ENG_121015_30mm.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "lens-rear view, mirrored to the camera-front frame (low-resolution photo, lens turned about 17 deg from the mounted orientation, corrected from the contact-row centre): second reading of the lens lug ends; lens flange diameter scaled against the stated 61.5 mm barrel diameter",
      confidence: "low",
    },
    {
      ref: "snx-8",
      sourceType: "patent_figure",
      citation:
        "K.-H. Noh (Samsung Electronics Co., Ltd.), “Camera lens,” US D718,361 S, filed 2013-07-05 (priority KR 30-2013-0000774, 2013-01-05), issued 2014-11-25: FIG. 7 bottom view, drawing sheet 7 of 7. Read from the 300 dpi sheet image, 2026-12-03.",
      liveUrl: "https://patents.google.com/patent/USD718361S1/en",
      archiveUrl: "https://patentimages.storage.googleapis.com/5c/35/75/9ad968b0830ef9/USD718361.pdf",
      archiveDate: "2026-12-03",
      appliesTo:
        "FIG. 7 is an undimensioned orthographic view of an NX lens from the rear: three bayonet lugs, eight pads with a wider third pad clockwise in that view, an oblong lock slot 90 deg anticlockwise of the pad-row centre, three flange screws. Read by circle fitting on the sheet image; angles converted with theta_front = (360 - theta_rear) mod 360 and turned so the pad-row centre sits at 12 o'clock (the locked orientation, from snx-6). Radii from pixel ratios (pad centres 370 px, lug outer edge 451 px, lens barrel between lugs 421-426 px, slot 513-579 px) scaled by the 18 mm contact radius photo-scaled from snx-3 and snx-4. Lens lugs, pad angles and sizes, and the lock-slot extent rest on it; all stay photo_scaled",
      confidence: "medium",
    },
    {
      ref: "snx-9",
      sourceType: "patent_figure",
      citation:
        "Samsung Electronics Co., Ltd., “Camera lens,” US D718,362 S, filed 2013-07-05 (priority KR 30-2013-0000775, 2013-01-05), issued 2014-11-25: FIG. 7 bottom view, drawing sheet 5 of 5. Read from the 300 dpi sheet image, 2026-12-03.",
      liveUrl: "https://patents.google.com/patent/USD718362S1/en",
      archiveUrl: "https://patentimages.storage.googleapis.com/1c/f1/58/19c3df3ac74b9d/USD718362.pdf",
      archiveDate: "2026-12-03",
      appliesTo:
        "second lens-rear view filed the same day as snx-8; converted the same way it gives lugs 332.6-31.1, 88.8-152.6 and 225.9-273.2 deg, pads within 0.2 deg of snx-8 and the lock slot at 90.0 deg. A check on snx-8, not an independent mount, since the two designs may share one mount part",
      confidence: "medium",
    },
    {
      ref: "snx-10",
      sourceType: "patent_figure",
      citation:
        "Samsung Electronics Co., Ltd., “Camera lens,” US D721,121 S, filed 2013-11-26 (priority KR 30-2013-0030761, 2013-06-14), issued 2015-01-13: FIG. 7 bottom view, drawing sheet 4 of 6 (mount drawn in broken lines). Read from the 300 dpi sheet image, 2026-12-03.",
      liveUrl: "https://patents.google.com/patent/USD721121S1/en",
      archiveUrl: "https://patentimages.storage.googleapis.com/ea/6b/30/52fd8e2e7c8b5a/USD721121.pdf",
      archiveDate: "2026-12-03",
      appliesTo:
        "lens-rear view of a different lens, converted the same way: eight pads within 0.4 deg of snx-8 with the same wide sixth pad, lock slot at 89.8 deg, lugs 2 and 3 at 86.2-151.4 and 224.9-271.5 deg (within 2 deg of snx-8), but lug 1 at 327.4-26.5 deg, about 5 deg anticlockwise of snx-8 and the photos",
      confidence: "low",
    },
    {
      ref: "snx-11",
      sourceType: "secondary",
      citation:
        "DPReview, “Samsung NX10 Preview,” 2010: Key Features list and the Samsung cross-section diagram comparing the NX10 with a DSLR. Accessed 2026-12-03.",
      liveUrl: "https://www.dpreview.com/previews/samsungnx10/",
      archiveUrl: "https://www.dpreview.com/wp-content/uploads/2013/01/2092566163-Images-xsectNX.jpeg",
      archiveDate: "2026-12-03",
      appliesTo:
        "“New Samsung NX mount (25.5mm flange-back distance)”; the reproduced Samsung diagram labels the NX10 mount-to-sensor distance 25.5 mm. No mount diameter is given",
      confidence: "medium",
    },
  ],
  openQuestions: [
    {
      issue:
        "No dimensioned drawing or patent with stated NX mount geometry was located. Body claw angles, lock rotation, body index, lock pin, lens-detect pin, body screw positions, body pin pitch and both outer diameters are scaled from service-manual photographs (angles about +/-3-4 deg, diameters about +/-2 mm). Lens lugs, lens pads and the lens lock slot are read from three undimensioned Samsung lens design-patent bottom views (snx-8 to snx-10, about +/-1 deg), so they stay photo_scaled. Searched in the first pass: Samsung NX10, NX200, NX300 and NX1 body service manuals and the 30 mm, 18-55 mm and 85 mm lens service manuals (parts lists and photos only, no mount drawings); Samsung patents KR10-2012-0138199 and KR10-2012-0138201 (lens communication, no geometry), KR101567816B1 / US8414204B2 lens adapter and US2010/0166417A1 (no dimensions or angles).",
      affectedFields: [
        "coreDimensions.cameraMountOuterDiameterMm",
        "coreDimensions.lensMountOuterDiameterMm",
        "cameraSideFeatures",
        "lensSideFeatures",
        "lockGeometry",
        "contacts",
        "mechanicalCouplings",
        "screwsGasketsBaffles",
      ],
      candidateValues: [],
      resolution:
        "Upgrade from a Samsung mechanical drawing, a mount patent with stated angles, or a measured NX body and lens. Searched in this pass (2026-12-03): Google Patents pages for Samsung lens and camera design patents (US D718,361 S, US D718,362 S and US D721,121 S used; US D709,119 S, US D721,752 S, US D700,230 S and US D635,604 S show no NX mount), web searches in English and Korean (삼성전자 교환렌즈 마운트 베이오넷 특허) for Samsung NX mount, lens-detect and contact patents (none found), DPReview's NX10 preview, the Wikipedia article's references, and searches for third-party NX adapter or body-cap drawings with dimensions (none found). A Samsung NX body design patent with a lens-off front view would put the body claws on the same footing as the lens lugs; none was identified.",
    },
    {
      issue:
        "The body claw radial band (21 to 23.5 mm), lug depth and thickness (1.8 mm), lens rear opening (20 mm radius), body pin width, height and protrusion, lock-pin protrusion and the drawn screw diameter are unscaled stand-ins carried over from the first draft. The lens lug band (20.6 to 21.9 mm), lens pad sizes and lock-slot extent now come from US D718,361 S pixel ratios, but their absolute scale rests on the photo-scaled 18 mm contact radius (about +/-0.7 mm on the lug radii). The drawing's lock-slot and pad radii agree in ratio with the photo-scaled 26.5 mm lock-pin and 18 mm contact radii (1.48 vs 1.47).",
      affectedFields: ["cameraSideFeatures", "lensSideFeatures", "contacts", "axialStack", "screwsGasketsBaffles"],
      candidateValues: [],
      resolution: "Measure a body mount plate, MOUNT-INNER ring and lens mount, or find a drawing.",
    },
    {
      issue:
        "The commonly published 42 mm mount diameter is secondary-sourced and it is unclear which diameter it denotes; Wikipedia's comparison table gives it without a citation under the heading “Ext. diameter”, which cannot be the mount plate (photo-scaled near 60 mm). Photo scaling puts the mount-plate opening near 45 mm and the claw-to-claw diameter near 40-42 mm. Scaled from US D718,361 S, the lens barrel between the lugs is about 41.2 mm across and the lug tips about 43.8 mm, so the body claw opening lies between them and 42 mm fits a throat (claw-to-claw) diameter.",
      affectedFields: ["coreDimensions.nominalThroatDiameterMm", "coreDimensions.effectiveClearApertureMm"],
      candidateValues: ["42 mm"],
      resolution:
        "Confirm whether 42 mm denotes the clear throat or another mount-diameter convention. Searched in this pass: DPReview's NX10 preview (gives 25.5 mm only), the Wikipedia article's references (none attached to the figure), Samsung newsroom NX articles (site did not answer).",
    },
    {
      issue:
        "Lens lug 1 differs between the design-patent lenses: US D718,361 S and US D718,362 S (and the 85 mm and 30 mm photos) put it at about 334-31.5 deg, while US D721,121 S, a different lens, puts it at about 327-26.5 deg. Lugs 2 and 3, the pads and the lock slot agree within 2 deg across all three. Either lens lug 1 varies between NX lenses or one drawing is inexact; the stored lugs follow US D718,361 S.",
      affectedFields: ["lensSideFeatures"],
      candidateValues: ["lug 1: 333.9-31.5", "lug 1: 327.4-26.5"],
      resolution: "Compare the rears of several NX lenses, or find a Samsung mount drawing.",
    },
    {
      issue:
        "The 25.5 mm register is secondary-sourced (Wikipedia, and DPReview's NX10 preview, which reproduces a Samsung diagram labelled 25.5 mm). The NX200 and NX300 service manuals give a mount-to-CMOS flange-back adjust value of 25.55 mm (-35/+15, printed “mm” but evidently micrometres), measured on a Kyoritsu RSM-5000; that band does not include 25.50 mm, so it may be a mechanical distance that allows for the sensor cover glass.",
      affectedFields: ["coreDimensions.flangeFocalDistanceMm", "axialStack"],
      candidateValues: ["25.5 mm", "25.55 mm"],
      resolution:
        "Find a Samsung statement of the design register, or establish what the service adjust value measures.",
    },
    {
      issue:
        "Contact functions are known only as groups: five interface pins (contacts 1-5) and three power pins (contacts 6-8, release-button side), with signal names from the NX10 Lens PCB. Which pin carries which signal is not established. The design-patent drawings show the lens pads unevenly pitched (9 deg over pads 1-5, then about 10.5, 10.4 and 8.4 deg) with pad 6 about 2.8 mm and pad 7 about 2.2 mm wide against 1.9 mm for the rest; the body pins keep the even 9 deg pitch read from the body photos, which leaves each pin within 2 deg of its pad, inside the photo error. No body drawing was found to settle the body pin spacing.",
      affectedFields: ["contacts"],
      candidateValues: [],
      resolution:
        "Trace an NX body contact block or lens flex to assign each signal to its pin; read the body pin spacing from a straight-on body photograph or drawing. Searched in this pass: web searches for an NX lens pinout or protocol write-up (none found).",
    },
    {
      issue:
        "Mount-plate screw thread differs by body: SCREW 2.0*6.0 PAN on the NX10, M1.7x5 on the NX200. The screw count (4) is from the parts lists; the pitch circle and 45 deg positions are photo-scaled, and the drawn diameter is a stand-in.",
      affectedFields: ["screwsGasketsBaffles"],
      candidateValues: ["M2.0 (NX10)", "M1.7 (NX200)"],
      resolution: "Minor feature; settle with a measured body or drawing.",
    },
  ],
  includeElectricalLayers: true,
  includeMechanicalLayers: true,
}) satisfies MountSpecInput;

export default SAMSUNG_NX_MOUNT;

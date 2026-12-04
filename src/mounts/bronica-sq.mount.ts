/**
 * Zenza Bronica SQ mount SVG specification.
 *
 * Still partial. SQ is the 6x6 Bronica leaf-shutter bayonet with an 85 mm register. Nothing here is
 * copied from the ETR or GS entries: the SQ arrangement comes from the SQ-A owner manual and from two
 * magazine strip-down reports on the SQ and SQ-A. Those give the four-claw count, the attach
 * direction, six contacts at the top of the mount and the clock positions of the shutter cocking
 * lugs and release catch, but no claw angles and no dimensioned drawing, so the claws are recorded in
 * the profile and open questions but not drawn. The contact angles are read from a near-square-on
 * public-domain photograph of an open SQ body, referenced to its index dot; a second photograph of an
 * SQ lens rear confirms the cocking lug clock positions. The cited Bronica patent is an ETR-era
 * filing kept as lineage only.
 */

import type {
  ContactFeature,
  ContactSide,
  MechanicalCoupling,
  MountProfileId,
  MountSpecInput,
} from "../types/mount.js";
import { degListV, dirV, naV, unknownV, v } from "../optics/mount/authoring.js";

const PROFILE: MountProfileId = "bronica-sq/base";

/** Register listings carried over from the original entry. */
const W = ["bsq-1", "bsq-2"];
/** US4063264A, lineage only. */
const P = ["bsq-p1"];
/** SQ-A owner manual. */
const OM = ["bsq-om"];
/** Modern Photography “Modern Tests” report on the SQ. */
const MT = ["bsq-mt"];
/** Popular Photography lab report on the SQ-A, May 1983. */
const PP = ["bsq-pp"];
/** Wikimedia Commons photograph of an open SQ body (camera front, near square-on). */
const PH1 = ["bsq-ph1"];
/** Wikimedia Commons photograph of an SQ lens rear (oblique, rectified by hand). */
const PH2 = ["bsq-ph2"];

/** "Lower right (looking into the open mount)" for the lens release catch, taken as 135°. */
const LOCK_CATCH_DEG = 135;

/**
 * Contact angles, numbered clockwise through 12 o'clock. Pin centroids read from the near-square-on
 * body photograph (bsq-ph1) about the fitted mount-ring centre and referenced to the orange index dot
 * (which reads 359.2° in the image), about ±2°. The two groups are not symmetric about the index: the
 * left group sits about 22° and the right group about 34° from 12 o'clock.
 */
const CONTACT_ANGLES = [331, 338, 346, 27, 34, 42];

function contactPin(side: ContactSide, index: number): ContactFeature {
  return {
    side,
    contactNo: index + 1,
    profileId: PROFILE,
    centerAngleDeg: v(CONTACT_ANGLES[index], "photo_scaled", side === "body" ? PH1 : [...PH1, ...PH2]),
    centerRadiusMm: unknownV([]),
    widthMm: unknownV([]),
    heightMm: unknownV([]),
    shape: side === "body" ? "spring-loaded pin" : "stud",
    protrusionMm: unknownV([]),
    function: "",
  };
}

function cockingLug(no: number, angleDeg: number, clock: string): MechanicalCoupling {
  return {
    featureId: `shutter-cocking-lug-${no}`,
    side: "both",
    profileId: PROFILE,
    centerAngleDeg: v(angleDeg, "secondary", [...MT, ...PH2]),
    radiusMm: unknownV([]),
    sizeOrTravel:
      "lug on the body shutter-cocking and trip ring; the lens stud runs in an arcuate slot marked by a red arc of roughly 40°, which on a mounted lens runs counterclockwise from the cocked position",
    function: "tensions and trips the leaf shutter in the lens",
    compatibilityNotes: `Stated as “about ${clock}” looking into the open mount, good to about ±15°; drawn in the cocked state, in which lenses are mounted and removed. The SQ lens-rear photograph (bsq-ph2), rectified and registered on the six contacts, puts the cocked lens studs at about 118–128° and 294–299°, which agrees. Radius not sourced. The cocked position is marked by green dots on body and lens.`,
  };
}

const BRONICA_SQ_MOUNT = {
  mountId: "bronica-sq",
  displayLabel: "Zenza Bronica SQ",
  projectNote: "Bronica SQ 6x6 medium-format SLR mount.",
  researchStatus: "partial",
  mvpStatus: "renderable",
  mechanism: "bayonet",
  lockType: "sprung_detent",

  mvp: {
    requiredViews: ["camera_side_front_view", "lens_side_rear_view", "axial_register_schematic"],
    requirementLevels: {
      mvpRequired: ["flange_focal_distance_mm", "nominal_throat_diameter_mm", "camera_mount_outer_diameter_mm"],
      conditionalCoreRequired: ["bayonet_lugs", "lock_pin", "index_mark"],
      variantRequired: ["leaf_shutter_couplings", "electrical_contacts"],
      mvpOptional: ["mount_screws"],
      referenceGrade: ["bayonet_lug_geometry", "shutter_cocking_coupling_positions", "contact_pin_positions"],
    },
    profileModel: {
      baseProfileId: PROFILE,
      selectedMvpProfileId: PROFILE,
      variantStrategy: "base_only",
      variantProfiles: [
        {
          profileId: PROFILE,
          profileType: "base",
          appliesTo: "Bronica SQ / SQ-A / SQ-Ai 6x6 leaf-shutter lenses and bodies",
          adds: [
            "four-claw bayonet",
            "pivoted lens-release catch",
            "two shutter cocking lugs on a rotating body ring",
            "six electrical contacts in two groups of three at the top of the mount",
          ],
          removes: ["separate mechanical aperture coupling (three of the six contacts carry the f-stop)"],
          changes: [
            "sources cover the SQ (1980) and SQ-A (1982); SQ-Ai and SQ-B bodies were not separately checked",
            "the cited Bronica patent is an ETR-era filing and supplies no SQ value",
          ],
          cameraSideOverlayLayers: ["camera-side-variant-electrical", "camera-side-variant-mechanical"],
          lensSideOverlayLayers: ["lens-side-variant-electrical", "lens-side-variant-mechanical"],
          status: "partial",
          sourceRefs: [...W, ...P, ...OM, ...MT, ...PP, ...PH1, ...PH2],
        },
      ],
    },
  },

  coreDimensions: {
    flangeFocalDistanceMm: v(85, "secondary", W),
    nominalThroatDiameterMm: unknownV([]),
    effectiveClearApertureMm: unknownV([]),
    cameraMountOuterDiameterMm: v(76, "conflicting", MT),
    lensMountOuterDiameterMm: unknownV([]),
    contactCount: v(6, "secondary", [...MT, ...PP]),
  },

  lockGeometry: {
    insertionAngleDeg: v(0, "secondary", MT),
    lockAngleDeg: v(20, "secondary", MT),
    lockRotationDeg: v(20, "secondary", MT),
    lockRotationDirection: dirV("counterclockwise", "official", [...OM, ...MT, ...PP]),
  },

  cameraSideFeatures: [
    {
      featureId: "body-throat",
      featureType: "body_throat",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(0, "secondary", MT),
      startAngleDeg: v(0, "secondary", MT),
      endAngleDeg: v(360, "secondary", MT),
      innerRadiusMm: v(0, "secondary", MT),
      outerRadiusMm: unknownV([]),
      depthMm: naV(),
      matesWith: "",
      shapeNotes: "throat opening; diameter not sourced, drawn as a placeholder",
    },
    {
      featureId: "body-mount-ring",
      featureType: "mount_ring",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(0, "secondary", MT),
      startAngleDeg: v(0, "secondary", MT),
      endAngleDeg: v(360, "secondary", MT),
      innerRadiusMm: unknownV([]),
      outerRadiusMm: v(38, "conflicting", MT),
      depthMm: naV(),
      matesWith: "",
      shapeNotes:
        "chromed brass body mount, described as “3 in. diameter” (76 mm) in the Modern Tests report; the same report's front photograph scales to about 83 mm against the 92 mm body width, so the round figure may describe the bore",
    },
    {
      featureId: "body-index-mark",
      featureType: "index_mark",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(0, "secondary", [...MT, ...PH1]),
      startAngleDeg: unknownV([]),
      endAngleDeg: unknownV([]),
      innerRadiusMm: unknownV([]),
      outerRadiusMm: unknownV([]),
      depthMm: naV(),
      matesWith: "lens-index-mark",
      shapeNotes:
        "orange dot on the body front above the lens mount, on the vertical through the mount centre in the square-on photograph (bsq-ph1), which is the angular reference for the contact readings; radius not sourced",
    },
    {
      featureId: "body-lock-pin",
      featureType: "lock_pin",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(LOCK_CATCH_DEG, "secondary", MT),
      startAngleDeg: unknownV([]),
      endAngleDeg: unknownV([]),
      innerRadiusMm: unknownV([]),
      outerRadiusMm: unknownV([]),
      depthMm: unknownV([]),
      matesWith: "lens-lock-notch",
      shapeNotes:
        "pivoted catch for the lens-release lock, described only as “on the lower right (looking into the open mount)”; 135° is that phrase taken at its centre, good to about ±25°; worked by the release tab in front of the shutter-speed dial",
    },
  ],

  lensSideFeatures: [
    {
      featureId: "lens-throat",
      featureType: "lens_throat",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(0, "secondary", MT),
      startAngleDeg: v(0, "secondary", MT),
      endAngleDeg: v(360, "secondary", MT),
      innerRadiusMm: v(0, "secondary", MT),
      outerRadiusMm: unknownV([]),
      thicknessMm: naV(),
      matesWith: "",
      shapeNotes: "rear opening; diameter not sourced, drawn as a placeholder",
    },
    {
      featureId: "lens-mount-ring",
      featureType: "lens_mount_ring",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(0, "secondary", MT),
      startAngleDeg: v(0, "secondary", MT),
      endAngleDeg: v(360, "secondary", MT),
      innerRadiusMm: unknownV([]),
      outerRadiusMm: unknownV([]),
      thicknessMm: naV(),
      matesWith: "",
      shapeNotes: "chrome-on-brass lens mount; diameters not sourced, drawn as a placeholder",
    },
    {
      featureId: "lens-index-mark",
      featureType: "index_mark",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(0, "secondary", MT),
      startAngleDeg: unknownV([]),
      endAngleDeg: unknownV([]),
      innerRadiusMm: unknownV([]),
      outerRadiusMm: unknownV([]),
      thicknessMm: naV(),
      matesWith: "body-index-mark",
      shapeNotes: "raised red dot that is aligned with the body's orange dot before the lens is turned",
    },
    {
      featureId: "lens-lock-notch",
      featureType: "lock_notch",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(LOCK_CATCH_DEG, "secondary", MT),
      startAngleDeg: unknownV([]),
      endAngleDeg: unknownV([]),
      innerRadiusMm: unknownV([]),
      outerRadiusMm: unknownV([]),
      thicknessMm: unknownV([]),
      matesWith: "body-lock-pin",
      shapeNotes:
        "lens-side seat for the body release catch; no source describes it, so it is stored at the catch's angle and nothing else about it is known",
    },
  ],

  axialStack: [
    {
      planeId: "flange_datum",
      zPositionMm: v(0, "secondary", W),
      thicknessMm: v(0, "secondary", W),
      diameterMm: v(76, "conflicting", MT),
    },
    {
      planeId: "sensor_film_plane",
      zPositionMm: v(-85, "secondary", W),
      thicknessMm: v(0, "secondary", W),
      diameterMm: v(78.6, "official", OM),
    },
  ],

  contacts: [
    ...CONTACT_ANGLES.map((_, index) => contactPin("body", index)),
    ...CONTACT_ANGLES.map((_, index) => contactPin("lens", index)),
  ],

  mechanicalCouplings: [cockingLug(1, 120, "4 o'clock"), cockingLug(2, 300, "10 o'clock")],

  screwsGasketsBaffles: [
    {
      featureId: "body-mount-screws",
      featureType: "mount_screws",
      side: "body",
      count: v(8, "secondary", PP),
      pcdMm: unknownV([]),
      diameterMm: unknownV([]),
      centerAnglesDeg: degListV("unknown", "unknown", []),
      shape: "round",
    },
  ],

  svgLayers: {
    mvpRequired: ["datum-axis", "camera-side-metal", "lens-side-metal", "axial-section", "uncertainty"],
    conditionalCoreRequired: ["clear-aperture", "camera-side-core-interface", "lens-side-core-interface"],
    variantRequired: [
      "camera-side-variant-electrical",
      "camera-side-variant-mechanical",
      "lens-side-variant-electrical",
      "lens-side-variant-mechanical",
    ],
  },

  sourceRefs: [
    {
      ref: "bsq-1",
      sourceType: "secondary",
      citation: "“Flange focal distance,” Wikipedia. Accessed 2026-06-06.",
      liveUrl: "https://en.wikipedia.org/wiki/Flange_focal_distance",
      archiveUrl: "https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397",
      archiveDate: "2026-12-03",
      appliesTo: "85.0 mm Zenza Bronica SQ register",
      confidence: "medium",
    },
    {
      ref: "bsq-2",
      sourceType: "secondary",
      citation: "“Bronica SQ,” Camera-wiki.org. Accessed 2026-06-06.",
      liveUrl: "https://camera-wiki.org/wiki/Bronica_SQ-Ai",
      archiveUrl: "https://camera-wiki.org/wiki/Bronica_SQ-Ai",
      archiveDate: "2026-06-06",
      appliesTo: "SQ system identity and leaf-shutter lens family",
      confidence: "medium",
    },
    {
      ref: "bsq-p1",
      sourceType: "patent",
      citation:
        "US4063264A, “Means for mounting an interchangeable lens on a single lens reflex camera,” Zenza Bronica Industries, filed 1976-07-26. Accessed 2026-06-06.",
      liveUrl: "https://patents.google.com/patent/US4063264A/en",
      archiveUrl: "https://patents.google.com/patent/US4063264A/en",
      archiveDate: "2026-06-06",
      appliesTo:
        "Lineage only. This is the ETR-era lens-shutter mount filing, four years before the SQ; it states no dimension or angle and no SQ value is taken from it",
      confidence: "low",
    },
    {
      ref: "bsq-om",
      sourceType: "official",
      citation:
        "Zenza Bronica SQ-A instruction manual: specifications, “Exchanging Lenses,” and the “Cocking pin” care note.",
      liveUrl: "https://butkus.org/chinon/bronica/bronica_sq-a/bronica_sq-a.htm",
      archiveUrl: "https://www.cameramanuals.org/bronica/bronica_sq-a.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "“Exclusive four-claw Bronica SQ bayonet mount”; orange dot on the body and red dot on the lens aligned, then the lens is turned counterclockwise to lock and clockwise to remove; cocking pins on lens and body; 55.6 x 55.6 mm frame (78.6 mm diagonal); body 92 mm wide",
      confidence: "high",
    },
    {
      ref: "bsq-mt",
      sourceType: "secondary",
      citation:
        "Modern Photography “Modern Tests” report on the Bronica SQ (headed “Bronica SQ: Pro 2¼ SLR System”), reprint 5M/11-83, Pacific Rim Camera reference library. Original issue date not printed on the reprint.",
      liveUrl: "https://www.pacificrimcamera.com/rl/rlBronicash.htm",
      archiveUrl: "https://www.pacificrimcamera.com/rl/01117/01117.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "Text, looking into the open mount (camera-front frame): four mounting lugs, “3 in. diameter” mount, six gold-plated spring-loaded contacts just inside the top of the mount, shutter-cocking lugs at about 10 and 4 o'clock, pivoted release catch at lower right, orange dot above the mount, counterclockwise to mount, about 20° clockwise to remove. Photographs on PDF p. 5: a body-front view, and a lens-rear view held upside down (rotated 180° and mirrored into the camera-front frame); the first pass scaled the contacts from these halftones (323–338° and 22–37°), now replaced by the sharper bsq-ph1 reading",
      confidence: "medium",
    },
    {
      ref: "bsq-pp",
      sourceType: "secondary",
      citation:
        "N. Goldberg and M. A. Frank, lab report on the Bronica SQ-A, Popular Photography, vol. 90, no. 5, May 1983, reprint 10M/12-83, Pacific Rim Camera reference library.",
      liveUrl: "https://www.pacificrimcamera.com/rl/rlBronicash.htm",
      archiveUrl: "https://www.pacificrimcamera.com/rl/01116/01116.pdf",
      archiveDate: "2026-11-21",
      appliesTo:
        "SQ-A strip-down: six front contacts (three carry the f-stop, two energize the shutter electromagnet, one is flash sync), four-claw body flange held by eight screws, shutter-cocking and trip ring in a ball race, short counterclockwise turn to mount",
      confidence: "medium",
    },
    {
      ref: "bsq-ph1",
      sourceType: "field_photo",
      citation:
        "Fg2, “Bronica SQ M3361.jpg” (Zenza Bronica SQ body with the lens and film back removed and the mirror up), Wikimedia Commons, 2006-05-27, public domain. Accessed 2026-12-03.",
      liveUrl: "https://commons.wikimedia.org/wiki/File:Bronica_SQ_M3361.jpg",
      archiveUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Bronica_SQ_M3361.jpg",
      archiveDate: "2026-12-03",
      appliesTo:
        "Camera-front view of an open SQ mount, nearly square-on (the chrome ring images as a circle to within about 4%), so angles are used unmirrored. Centre fitted to the outer edge of the chrome ring; the orange index dot reads 359.2°, and every angle is referenced to it. Used for the six contact pins (331, 338, 346 and 27, 34, 42°, about ±2°). No calibrated scale in the frame, so no radius is taken from it. One body of one model",
      confidence: "medium",
    },
    {
      ref: "bsq-ph2",
      sourceType: "field_photo",
      citation:
        "Fg2, “Bronica SQ M3358.jpg” (Zenza Bronica SQ with a Zenzanon-S 150 mm f/3.5 shown from the lens rear), Wikimedia Commons, 2006-05-26, public domain. Accessed 2026-12-03.",
      liveUrl: "https://commons.wikimedia.org/wiki/File:Bronica_SQ_M3358.jpg",
      archiveUrl: "https://upload.wikimedia.org/wikipedia/commons/8/80/Bronica_SQ_M3358.jpg",
      archiveDate: "2026-12-03",
      appliesTo:
        "Oblique lens-rear view (rear plate images as an ellipse of axis ratio about 0.85), rectified by hand and registered by matching its two groups of three contact pins to bsq-ph1, then mirrored with theta_front = (360 - theta_rear) mod 360. The lens is cocked (studs at the green dots). Gives the cocked shutter studs at about 118–128° and 294–299°, the red travel arcs running about 40° counterclockwise from them, and the lens red dot at about 342° on the locked lens. Rectification error about ±5°, so these values only check others",
      confidence: "low",
    },
  ],

  openQuestions: [
    {
      issue:
        "No source gives the clock positions, spans or radii of the four bayonet claws, so no claw is drawn; the four-claw count is recorded in the profile only. The earlier three lugs at 20°, 140° and 260° were unsourced and are removed.",
      affectedFields: ["cameraSideFeatures", "lensSideFeatures"],
      candidateValues: [],
      resolution:
        "Needs an SQ service manual, a factory mount drawing or a measured body and lens. Checked: SQ and SQ-A owner manuals, the SQ-A sales brochure, the Modern Photography SQ report and the Popular Photography SQ-A report. No SQ-specific Bronica patent was found. Pass 2 (2026-12-03): no SQ, SQ-A or SQ-Ai repair manual is online (butkus.org and the Pacific Rim Camera library hold only the ETRSi repair manual; forum threads report none); the Modern Photography SQ-A report (Nov. 1982), the Photomethods SQ-A report (Dec. 1986) and Tamron's Japanese SQ specification page give no claw geometry. The bsq-ph1 photograph shows the chrome ring and its inner lips, but the chrome reflections do not allow the claw ends to be read reliably. Google Patents searches (Zenza Bronica / ゼンザブロニカ / ZENZABURONIKA with bayonet, mount and shutter-charge terms) found only the ETR-era US4063264A / JPS5221036A (JPS6039212B2) family and JPS5850335Y2; a J-PlatPat applicant search for SQ-era (1979–1982) filings is still open.",
    },
    {
      issue:
        "Mount diameters are unresolved. The only stated figure is “3 in.” for the body mount, while the same report's front photograph scales to about 83 mm against the 92 mm body width. Throat, clear aperture and lens flange diameter have no source; the earlier 57, 70 and 68 mm figures were unsourced stand-ins and are removed.",
      affectedFields: [
        "coreDimensions.cameraMountOuterDiameterMm",
        "coreDimensions.nominalThroatDiameterMm",
        "coreDimensions.effectiveClearApertureMm",
        "coreDimensions.lensMountOuterDiameterMm",
      ],
      candidateValues: [76, 83],
      resolution:
        "Measure a body and lens, or find a dimensioned mount drawing. Pass 2: the square-on bsq-ph1 photograph has no reliable scale in the mount plane (the edges of the body front cannot be located well enough to use the 92 mm body width), so it was not used for diameters.",
    },
    {
      issue:
        "Cocking lug and release catch positions are clock-face descriptions (about ±15° and ±25°), and their radii are unknown. The rectified SQ lens-rear photograph (bsq-ph2) puts the cocked lens studs at about 118–128° and 294–299°, which supports the 4 and 10 o'clock statement; the first pass's 104° and 286° from the halftone lens-rear view are superseded. In the open-body photograph (bsq-ph1, mirror up, shutter state not known) a body pin stands at about 91° at about 0.79 of the chrome-ring radius, with a green dot at about 71° on the inner rim; it sits inside the lens studs' red travel arcs, so it may be the body cocking lug in the released position, but this is not confirmed and nothing is drawn for it. The 20° lock rotation is the report's “about 20°”; the lens red dot in bsq-ph2 reads about 342° once the lens contacts are registered on the body contacts, which implies a lock turn of about 18°.",
      affectedFields: ["mechanicalCouplings", "cameraSideFeatures", "lensSideFeatures", "lockGeometry"],
      candidateValues: [91, 118, 120, 128, 294, 299, 300],
      resolution: "Needs an SQ service drawing or a measured sample. The release catch was not identified in bsq-ph1.",
    },
    {
      issue:
        "Contact angles are read from the square-on bsq-ph1 photograph (about ±2°); pin circle radius and pin size are unknown, and no source says which of the six contacts carries which signal. In the photograph the pin radius steps outward clockwise within each group, so the pins may sit in straight blocks rather than on one circle. The rectified lens-rear photograph (bsq-ph2) puts the two lens groups about 62° apart against 56° on the body, inside its ±5° error.",
      affectedFields: ["contacts"],
      candidateValues: [],
      resolution: "Needs an SQ lens or body wiring diagram, or a measured lens rear.",
    },
    {
      issue:
        "The eight mount screws are counted on the SQ-A; their positions, pitch circle and size are unknown and they are not drawn. The 85 mm register still rests on secondary listings.",
      affectedFields: ["screwsGasketsBaffles", "coreDimensions.flangeFocalDistanceMm"],
      candidateValues: [],
      resolution:
        "An SQ repair manual would give both, as the ETRSi manual does for the ETR. Pass 2: bsq-ph1 shows small screw-like recesses near the inner edge of the ring at roughly 110, 141, 161, 217, 245 and 276°, but not all eight could be found or told apart from other holes, so none is drawn; Tamron's Japanese SQ page and the SQ-A reports give no register figure.",
    },
  ],
} satisfies MountSpecInput;

export default BRONICA_SQ_MOUNT;

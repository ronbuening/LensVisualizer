/**
 * Hasselblad XCD (X system) mount SVG specification.
 *
 * No dimensioned drawing of the X bayonet was located (no Hasselblad X-mount utility patent, no service
 * data). The body side is scaled from FIG. 3 of Hasselblad's 2016 camera design patent US D829,800 S
 * [xcd-p1f], an orthographic front elevation of a concept body whose mount matches the X1D User Guide
 * render [xcd-3] feature for feature: four ring screws on the axes, a nine-contact row centred at the
 * bottom, a pin beside the lens removal button and three body claws, four of whose six ends are visible
 * in the render and agree within about 4 deg. Lengths are scaled by taking the claw-tip circle as the
 * 61 mm throat [xcd-4]. No lens-rear figure was found, so each lens lug is drawn behind its claw at an
 * upper-bound arc (the shorter of the claw and its entry gap), and the lock rotation is not stated anywhere.
 *
 * `body-slot-n` is a body claw (the solid metal that retains a lug), numbered clockwise from the one
 * nearest 12 o'clock; the lens is drawn as mounted, so `lens-lug-n` sits behind claw n.
 */

import type {
  CameraSideFeature,
  ContactFeature,
  LensSideFeature,
  MountProfileId,
  MountSpecInput,
} from "../types/mount.js";
import { dirV, naV, unknownV, v } from "../optics/mount/authoring.js";
import { makeMountScrews, makeSimpleMountSpec } from "./mountAuthoringShared.js";

/** Wikipedia flange-distance table: register only. */
const WIKI = ["xcd-1"];
/** ISO3200.org reference page: states 18.14 mm, a 61 mm throat and three bayonet tabs. */
const ISO = ["xcd-4"];
/** Hasselblad X1D User Guide v1.8: attachment text (p. 52), sensor size (p. 10), body-mount render (p. 140). */
const GUIDE = ["xcd-3"];
/** US D829,800 S FIG. 3, the orthographic front elevation the body geometry is scaled from. */
const FIG = ["xcd-p1f"];
/** Design figure, cross-checked against the rectified X1D User Guide render. */
const FIG_GUIDE = ["xcd-p1f", "xcd-3"];
const PROFILE: MountProfileId = "hasselblad-xcd/base";

/*
 * Read off FIG. 3 at 300 dpi about the centre of the four ring screws (claw ends good to about 1 deg in
 * the figure). Scale: claw tips at 249.2 px are taken as the 61 mm throat, so 0.1224 mm per px.
 */
const THROAT_R = 30.5;
const CLAW_ROOT_R = 32.1; // ring bore where there is no claw, 262 px
const RING_OUTER_R = 38.1; // outer edge of the bayonet ring, 311.5 px
const SCREW_PCD = 69.7; // ring screws at 284.8 px
const LOCK_PIN_ANGLE_DEG = 132.5;
const LOCK_PIN_RADIUS_MM = 34.6; // 282.8 px
const CONTACT_COUNT = 9;
const CONTACT_START_DEG = 160.8;
const CONTACT_STEP_DEG = 4.8;
const CONTACT_RADIUS_MM = 27.1; // 221.5 px

/**
 * The three body claws, clockwise from the one nearest 12 o'clock. `entryGapDeg` is the open gap
 * anticlockwise of each claw (326.5-28, 74.5-127 and 207.5-268 deg), through which its lug enters.
 */
const CLAWS = [
  { n: 1, start: 28, end: 74.5, entryGapDeg: 61.5, note: "upper right" },
  { n: 2, start: 127, end: 207.5, entryGapDeg: 52.5, note: "bottom, behind the contact row" },
  { n: 3, start: 268, end: 326.5, entryGapDeg: 60.5, note: "upper left" },
] as const;

const clawCenter = (claw: (typeof CLAWS)[number]): number => (claw.start + claw.end) / 2;

const cameraSideFeatures: CameraSideFeature[] = [
  {
    featureId: "body-throat",
    featureType: "body_throat",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(0, "secondary", ISO),
    startAngleDeg: v(0, "secondary", ISO),
    endAngleDeg: v(360, "secondary", ISO),
    innerRadiusMm: v(0, "secondary", ISO),
    outerRadiusMm: v(THROAT_R, "secondary", ISO),
    depthMm: naV(),
    matesWith: "",
    shapeNotes: "61 mm circle through the claw tips (ISO3200.org); FIG. 3 is scaled to it",
  },
  {
    featureId: "body-mount-ring",
    featureType: "mount_ring",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(0, "photo_scaled", FIG),
    startAngleDeg: v(0, "photo_scaled", FIG),
    endAngleDeg: v(360, "photo_scaled", FIG),
    innerRadiusMm: v(CLAW_ROOT_R, "photo_scaled", FIG),
    outerRadiusMm: v(RING_OUTER_R, "photo_scaled", FIG),
    depthMm: naV(),
    matesWith: "",
    shapeNotes:
      "bayonet ring carrying the four ring screws; bore 64.2 mm where there is no claw, outer edge 76.2 mm, both scaled from US D829,800 FIG. 3",
  },
  ...CLAWS.map((claw) => ({
    featureId: `body-slot-${claw.n}`,
    featureType: "bayonet_receiving_slot",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(clawCenter(claw), "photo_scaled", FIG_GUIDE),
    startAngleDeg: v(claw.start, "photo_scaled", FIG_GUIDE),
    endAngleDeg: v(claw.end, "photo_scaled", FIG_GUIDE),
    innerRadiusMm: v(THROAT_R, "secondary", ISO),
    outerRadiusMm: v(CLAW_ROOT_R, "photo_scaled", FIG),
    depthMm: unknownV(FIG),
    matesWith: `lens-lug-${claw.n}`,
    shapeNotes: `body claw (${claw.note}), the solid metal that retains lens lug ${claw.n}; it stands about 1.6 mm in from the ring bore. Ends read from US D829,800 FIG. 3, an orthographic camera-front elevation (angles used as read). The three claws are 46.5, 80.5 and 58.5 deg long, so the lens can enter in one orientation only. In the X1D User Guide render (p. 140), rectified on the four ring screws, the claw ends show at about 124, 207, 270 and 330 deg`,
  })),
  {
    featureId: "body-index-mark",
    featureType: "index_mark",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(0, "photo_scaled", GUIDE),
    startAngleDeg: unknownV(GUIDE),
    endAngleDeg: unknownV(GUIDE),
    innerRadiusMm: unknownV(GUIDE),
    outerRadiusMm: v(RING_OUTER_R + 0.5, "photo_scaled", GUIDE),
    depthMm: naV(),
    matesWith: "lens-index-mark",
    shapeNotes:
      "red mark on the camera body; the user guide callout (p. 52, D) points to the top of the mount ring, no angle is stated and the mark itself is not drawn in the design figure",
  },
  {
    featureId: "body-lock-pin",
    featureType: "lock_pin",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(LOCK_PIN_ANGLE_DEG, "photo_scaled", FIG_GUIDE),
    startAngleDeg: unknownV(FIG),
    endAngleDeg: unknownV(FIG),
    innerRadiusMm: unknownV(FIG),
    outerRadiusMm: v(LOCK_PIN_RADIUS_MM, "photo_scaled", FIG),
    depthMm: unknownV(FIG),
    matesWith: "lens-lock-notch",
    shapeNotes:
      "round pin about 2.5 mm across on the ring face, 5.5 deg clockwise of the start of claw 2 and beside the lens removal button (US D829,800 FIG. 3: 132.5 deg; X1D User Guide render rectified on the ring screws: 132.5 deg). Neither source labels it, so its lock function is inferred",
  },
];

const lensSideFeatures: LensSideFeature[] = [
  {
    featureId: "lens-throat",
    featureType: "lens_throat",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(0, "secondary", ISO),
    startAngleDeg: v(0, "secondary", ISO),
    endAngleDeg: v(360, "secondary", ISO),
    innerRadiusMm: v(0, "secondary", ISO),
    outerRadiusMm: unknownV(ISO),
    thicknessMm: naV(),
    matesWith: "",
    shapeNotes: "rear opening of the lens; its diameter is not sourced, only that it passes the 61 mm throat",
  },
  {
    featureId: "lens-mount-ring",
    featureType: "lens_mount_ring",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(0, "secondary", ISO),
    startAngleDeg: v(0, "secondary", ISO),
    endAngleDeg: v(360, "secondary", ISO),
    innerRadiusMm: unknownV(ISO),
    outerRadiusMm: unknownV(ISO),
    thicknessMm: naV(),
    matesWith: "body-mount-ring",
    shapeNotes: "lens seating flange; no lens-rear figure or dimension was found",
  },
  ...CLAWS.map((claw) => {
    // Upper bound: the lug cannot be longer than the gap it enters through, nor (as drawn) its claw.
    const half = Math.min(claw.end - claw.start, claw.entryGapDeg) / 2;
    const center = clawCenter(claw);
    return {
      featureId: `lens-lug-${claw.n}`,
      featureType: "bayonet_lug",
      profileId: PROFILE,
      count: 1,
      centerAngleDeg: v(center, "photo_scaled", FIG),
      startAngleDeg: v(center - half, "photo_scaled", FIG),
      endAngleDeg: v(center + half, "photo_scaled", FIG),
      innerRadiusMm: v(THROAT_R, "secondary", ISO),
      outerRadiusMm: v(CLAW_ROOT_R, "photo_scaled", FIG),
      thicknessMm: unknownV(FIG),
      matesWith: `body-slot-${claw.n}`,
      shapeNotes: `lens lug drawn where it sits on a mounted lens, behind body claw ${claw.n} and centred on it. No lens-rear figure was found, so its own arc is not measured: it is drawn as the shorter of its claw and the ${claw.entryGapDeg} deg entry gap anticlockwise of the claw, which it must pass through, and that is an upper bound. Radii are the claw band, also an upper bound`,
    };
  }),
  {
    featureId: "lens-index-mark",
    featureType: "index_mark",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(0, "photo_scaled", GUIDE),
    startAngleDeg: unknownV(GUIDE),
    endAngleDeg: unknownV(GUIDE),
    innerRadiusMm: unknownV(GUIDE),
    outerRadiusMm: unknownV(GUIDE),
    thicknessMm: naV(),
    matesWith: "body-index-mark",
    shapeNotes: "red mark on the lens, lined up with the body red mark before turning (user guide p. 52)",
  },
  {
    featureId: "lens-lock-notch",
    featureType: "lock_notch",
    profileId: PROFILE,
    count: 1,
    centerAngleDeg: v(LOCK_PIN_ANGLE_DEG, "photo_scaled", FIG_GUIDE),
    startAngleDeg: unknownV(FIG),
    endAngleDeg: unknownV(FIG),
    innerRadiusMm: unknownV(FIG),
    outerRadiusMm: v(LOCK_PIN_RADIUS_MM, "photo_scaled", FIG),
    thicknessMm: unknownV(FIG),
    matesWith: "body-lock-pin",
    shapeNotes: "stored at the body pin position, where it sits on a locked lens; no lens-rear figure was found",
  },
];

const contacts: ContactFeature[] = (["body", "lens"] as const).flatMap((side) =>
  Array.from({ length: CONTACT_COUNT }, (_, index) => ({
    side,
    contactNo: index + 1,
    profileId: PROFILE,
    centerAngleDeg: v(Math.round((CONTACT_START_DEG + index * CONTACT_STEP_DEG) * 10) / 10, "photo_scaled", FIG_GUIDE),
    centerRadiusMm: v(CONTACT_RADIUS_MM, "photo_scaled", FIG),
    widthMm: unknownV(FIG),
    heightMm: unknownV(FIG),
    shape: side === "body" ? "pin" : "pad",
    protrusionMm: unknownV(FIG),
    function: "",
  })),
);

const HASSELBLAD_XCD_MOUNT = makeSimpleMountSpec({
  mountId: "hasselblad-xcd",
  displayLabel: "Hasselblad XCD",
  projectNote: "Hasselblad XCD mirrorless medium-format bayonet mount.",
  researchStatus: "partial",
  mvpStatus: "renderable",
  mechanism: "bayonet",
  lockType: "sprung_detent",
  profileId: PROFILE,
  refs: [...WIKI, ...ISO, ...GUIDE, ...FIG],
  mvpRequired: ["flange_focal_distance_mm", "nominal_throat_diameter_mm", "camera_mount_outer_diameter_mm"],
  conditionalCoreRequired: ["bayonet_lugs", "lock_pin", "index_mark", "electrical_contacts"],
  referenceGrade: ["exact_lug_geometry", "contact_pinout"],
  appliesTo: "Hasselblad XCD lenses and X-system bodies (X1D, X1D II, X2D, 907X)",
  adds: [
    "short-register mirrorless medium-format bayonet with three body claws",
    "nine-contact row at the bottom of the throat",
  ],
  removes: ["SLR mirror box spacing"],
  changes: [
    "single base interface: the maker lists XCD lenses for all X-system and 907X cameras, and no source shows a change in drawn geometry between bodies",
    "body claws, ring, ring screws, lock pin and contact row are scaled from the US D829,800 front elevation and cross-checked on the X1D User Guide render; the lens lug arcs and the lens flange are not sourced",
  ],
  flangeFocalDistanceMm: v(18.14, "secondary", [...WIKI, ...ISO]),
  nominalThroatDiameterMm: v(61, "secondary", ISO),
  effectiveClearApertureMm: v(61, "secondary", ISO),
  cameraMountOuterDiameterMm: v(RING_OUTER_R * 2, "photo_scaled", FIG),
  lensMountOuterDiameterMm: unknownV(FIG),
  contactCount: v(CONTACT_COUNT, "secondary", FIG_GUIDE),
  lockGeometry: {
    insertionAngleDeg: v(0, "photo_scaled", GUIDE),
    lockAngleDeg: unknownV(GUIDE),
    lockRotationDeg: unknownV(GUIDE),
    lockRotationDirection: dirV("clockwise", "official", GUIDE),
  },
  cameraSideFeatures,
  lensSideFeatures,
  axialStack: [
    {
      planeId: "flange_datum",
      zPositionMm: v(0, "secondary", WIKI),
      thicknessMm: v(0, "secondary", WIKI),
      diameterMm: v(RING_OUTER_R * 2, "photo_scaled", FIG),
    },
    {
      planeId: "bayonet_lug_engagement",
      zPositionMm: unknownV(FIG),
      thicknessMm: unknownV(FIG),
      diameterMm: v(CLAW_ROOT_R * 2, "photo_scaled", FIG),
    },
    {
      planeId: "electrical_contact_plane",
      zPositionMm: unknownV(FIG),
      thicknessMm: unknownV(FIG),
      diameterMm: v(CONTACT_RADIUS_MM * 2, "photo_scaled", FIG),
    },
    {
      planeId: "sensor_film_plane",
      zPositionMm: v(-18.14, "secondary", [...WIKI, ...ISO]),
      thicknessMm: v(0, "secondary", WIKI),
      diameterMm: v(54.78, "official", GUIDE),
    },
  ],
  contacts,
  screwsGasketsBaffles: [makeMountScrews(FIG_GUIDE, 4, SCREW_PCD, 3.5, [0, 90, 180, 270])],
  sourceRefs: [
    {
      ref: "xcd-1",
      sourceType: "secondary",
      citation: "“Flange focal distance,” Wikipedia, revision 1389053397 (2026-12-01). Accessed 2026-12-03.",
      liveUrl: "https://en.wikipedia.org/wiki/Flange_focal_distance",
      archiveUrl: "https://en.wikipedia.org/w/index.php?title=Flange_focal_distance&oldid=1389053397",
      archiveDate: "2026-12-03",
      appliesTo:
        "18.14 mm (+0.05/−0.00) Hasselblad XCD register; the row cites no source and the table gives no throat diameter",
      confidence: "medium",
    },
    {
      ref: "xcd-3",
      sourceType: "official",
      citation:
        "Victor Hasselblad AB, X1D User Guide, version 1.8, 2017-12-19, p. 10 (sensor dimensions), pp. 51–52 (Remove and Attach a Lens) and p. 140 (Clean the Sensor Filter). The archive copy is an earlier 124-page edition with the same sections on pp. 51 and 123. Accessed 2026-12-03.",
      liveUrl: "https://cdn.hasselblad.com/manuals/x1d/current/en.pdf",
      archiveUrl: "https://www.manualslib.com/manual/1232924/Hasselblad-X1d.html",
      archiveDate: "2026-11-21",
      appliesTo:
        "text: sensor 43.8 × 32.9 mm (54.78 mm diagonal); red mark on lens to red mark on body, then turn the lens clockwise to lock (the p. 52 arrow shows this as seen from the camera front); lens removal button at the lower right of the front. Figures: rendered camera-front views of the body mount, slightly oblique, so no angle was mirrored. In the p. 140 render (1439 px wide), rectified with a homography that puts the four ring screws on the axes, the pin reads 132.5 deg at 0.99 of the screw circle and the claw ends show at about 124, 207, 270 and 330 deg; nine contact pins at the bottom of the throat; index callout at the top of the ring. No dimensions or angles are printed",
      confidence: "medium",
    },
    {
      ref: "xcd-4",
      sourceType: "secondary",
      citation: "“Hasselblad XCD mount lenses,” ISO3200.org reference page. Accessed 2026-11-21.",
      liveUrl: "https://iso3200.org/blog/references/hasselblad-xcd-mount-lenses/",
      archiveUrl: "https://iso3200.org/blog/?page_id=1085",
      archiveDate: "2026-11-21",
      appliesTo:
        "text: a bayonet mount with three tabs, a flange focal distance of 18.14 mm and a throat diameter of 61 mm, fully electronic with no mechanical linkage. It cites no source for these figures and gives no angle",
      confidence: "low",
    },
    {
      ref: "xcd-p1f",
      sourceType: "patent_figure",
      citation:
        "P. Heyden, assignor to Hasselblad S.a.r.l., US D829,800 S, “Camera” (filed 2017-02-22, granted 2018-10-02; priority EM 003379072-0001 of 2016-09-14), FIG. 3 (front elevation view). Undimensioned design drawing, scaled for this spec. Accessed 2026-12-03.",
      liveUrl: "https://patents.google.com/patent/USD829800/en",
      archiveUrl: "https://patentimages.storage.googleapis.com/72/c4/84/eca0229caa621b/USD829800.pdf",
      archiveDate: "2026-12-03",
      appliesTo:
        "FIG. 3 is an orthographic front elevation, so angles are in the camera-front frame and none were mirrored. The design is a 2016 Hasselblad concept body, not the X1D, and the patent does not name the mount; it is taken as the XCD bayonet because its four ring screws on the axes, nine-contact row centred at 180 deg and pin at 132.5 deg match the X1D User Guide render, and the four claw ends that render shows agree within about 4 deg. Read at 300 dpi about the screw centre: claws at 28 to 74.5, 127 to 207.5 and 268 to 326.5 deg (ends good to about 1 deg in the figure); claw tips 249.2 px, ring bore 262 px, ring screws 284.8 px (heads about 3.5 mm), ring outer edge 311.5 px, pin 282.8 px, contact row 221.5 px with nine contacts on a 4.8 deg pitch. Lengths scaled by taking the claw-tip circle as the 61 mm throat (0.1224 mm per px). The continuation US D868,868 S repeats the same figures",
      confidence: "medium",
    },
  ],
  openQuestions: [
    {
      issue:
        "Lens lug arcs, the lens flange and the lens rear opening are not sourced: no lens-rear figure, photograph with a second stable copy, or dimension was found. Each lens lug is drawn centred behind its claw at the shorter of the claw and its entry gap (46.5, 52.5 and 58.5 deg), an upper bound; claw 2 (80.5 deg) is longer than any entry gap (52.5 to 61.5 deg), so at least that lug is shorter than its claw.",
      affectedFields: ["lensSideFeatures", "coreDimensions.lensMountOuterDiameterMm"],
      candidateValues: [],
      resolution:
        "Needs a square-on XCD lens-rear photograph or a lens design drawing. Searched 2026-12-03: Google Patents design patents of Hasselblad S.a.r.l. and Victor Hasselblad AB (US D795,325 X1D camera, drawn with the body cap on; US D829,800 and D868,868 concept body; no XCD lens design found), XCD 2,5/38V and XCD 20-35 quick start guides (no rear view), X1D guide pp. 52 and 140 (no lens rear), Lensrentals blog search for an XCD teardown (none), Chinese search for 维克多哈苏 镜头 卡口 (no hit). Japanese design registrations (意匠, JP1587264S is the concept body) and EUIPO designs for XCD lenses were not searched.",
    },
    {
      issue:
        "The lock rotation is not stated: the user guide gives only the clockwise direction. If each lug turns from the centre of the gap anticlockwise of its claw to the claw centre, the turn is about 54 deg (claw 1), 66 deg (claw 2) and 60 deg (claw 3), so the claw layout bounds it but does not fix it. The earlier 60 deg value was an unsourced stand-in.",
      affectedFields: ["lockGeometry.lockRotationDeg", "lockGeometry.lockAngleDeg"],
      candidateValues: ["54 to 66 (gap centre to claw centre)"],
      resolution: "Upgrade from a lens-rear figure, service data or a measured rotation between the red marks.",
    },
    {
      issue:
        "Every radius rests on taking the 61 mm throat of one secondary page as the claw-tip circle of US D829,800 FIG. 3. If 61 mm is instead the ring bore, all lengths shrink by 5 percent (claw tips 58 mm, ring outer 72.5 mm, screw circle 66.3 mm). The design figure is undimensioned, and its body is a concept, not the X1D; the claw ends (good to about 1 deg in the figure) agree with the oblique X1D render only within about 4 deg.",
      affectedFields: [
        "cameraSideFeatures",
        "coreDimensions.cameraMountOuterDiameterMm",
        "contacts",
        "screwsGasketsBaffles",
        "axialStack",
      ],
      candidateValues: [61, 58],
      resolution:
        "Replace with Hasselblad service data, a dimensioned third-party X-mount drawing, or a calibrated measurement of a body. Claw thickness and the axial positions of the claw and contact planes are not given anywhere.",
    },
    {
      issue:
        "Contact pad size, protrusion and pinout are not sourced; the nine contacts are counted on the body in both figures, and the lens pads are assumed to mate one to one. FIG. 3 also draws an unlabelled 2.3 mm circle at 0 deg and 27.2 mm radius inside the top of the throat, in the gap between claws 3 and 1, below the top ring screw; the X1D render shows a small feature at the same place. Its function is unknown and it is not drawn.",
      affectedFields: ["contacts", "coreDimensions.contactCount"],
      candidateValues: [],
      resolution: "Replace with service data or a measured sample.",
    },
    {
      issue:
        "The user guide's red-mark callout and the top ring screw fall at the same place in the figures; whether the red mark is a separate dot beside that screw is not visible, and the design figure does not draw it. The pin scaled as the lock pin is not labelled in either source.",
      affectedFields: ["cameraSideFeatures.body-index-mark", "cameraSideFeatures.body-lock-pin"],
      candidateValues: [],
      resolution: "Check against a straight-on photograph of the body mount with a known scale.",
    },
    {
      issue:
        "The 18.14 mm register and 61 mm throat have no maker-stated value: Hasselblad's X1D guide, X2D II data sheet and XCD lens data sheets do not print them, and the adapter lengths Hasselblad lists (XH 53 mm, XV 64 mm, XPan 21.4 mm) are overall lengths, not register differences. Wikipedia now adds a +0.05/−0.00 tolerance to the register, also without a citation.",
      affectedFields: ["coreDimensions.flangeFocalDistanceMm", "coreDimensions.nominalThroatDiameterMm"],
      candidateValues: [],
      resolution: "Upgrade if Hasselblad publishes the mount dimensions or a service drawing is found.",
    },
  ],
  includeElectricalLayers: true,
}) satisfies MountSpecInput;

export default HASSELBLAD_XCD_MOUNT;

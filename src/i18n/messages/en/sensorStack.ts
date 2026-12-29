import type { Message } from "../../types.js";

/** The control that chooses which camera sensor glass the rays pass through. */
export const sensorStack = {
  /* Names of the control for a screen reader. */
  "sensorStack.label": "Sensor glass",
  "sensorStack.labelA": "Sensor glass for lens A",
  "sensorStack.labelB": "Sensor glass for lens B",
  /* The button in the top bar, in capitals: keep these short. */
  "sensorStack.button.source": "SENSOR: SOURCE",
  "sensorStack.button.none": "SENSOR: NO GLASS",
  "sensorStack.button.simulated": "SENSOR: {thickness} mm",
  /* A camera simulation that still needs a mount or a glass. */
  "sensorStack.button.choose": "SENSOR: CHOOSE",
  /* The choice cannot be honoured, so the source prescription is shown. */
  "sensorStack.button.problem": "SENSOR: SOURCE (!)",
  "sensorStack.intro":
    "Choose a camera profile to see how the glass in front of its sensor affects focus and aberrations.",
  "sensorStack.view": "Prescription shown",
  "sensorStack.view.source": "Source prescription",
  "sensorStack.view.none": "No sensor glass",
  "sensorStack.view.compare": "Compare glass",
  "sensorStack.compareNote":
    "Compare the optical effect of a sensor stack at the image plane. This does not establish camera or adapter compatibility.",
  "sensorStack.profile.choose": "Choose sensor glass",
  "sensorStack.problem.choose-glass": "Choose a glass profile to compare with the source.",
  "sensorStack.view.camera": "Camera simulation",
  "sensorStack.reset": "Reset to source",
  "sensorStack.mount": "Lens mount",
  "sensorStack.profile.filter": "Filter sensor glass",
  "sensorStack.profile.noMatches": "No matching sensor glass.",
  "sensorStack.profile.adapted": "Adapted to {mount}",
  "sensorStack.mount.choose": "Choose a mount",
  "sensorStack.profile": "Sensor glass",
  "sensorStack.profile.auto": "Default for this camera",
  /* {name} is the English name of a sensor-glass profile. */
  "sensorStack.profile.autoNamed": "Default: {name}",
  "sensorStack.profile.sourceStack": "Default: the source's own glass",
  "sensorStack.profile.none": "No verified default",
  "sensorStack.plane": "Image plane",
  "sensorStack.plane.fixed": "Keep position",
  "sensorStack.plane.refocused": "Refocus",
  "sensorStack.plane.fixedNote":
    "The image plane stays where the source has it, so other glass also defocuses the image.",
  "sensorStack.plane.refocusedNote":
    "The image plane moves to hold paraxial focus, which leaves the aberrations of the glass alone.",
  "sensorStack.plane.airNote":
    "The source counts its back focus as air, so the image plane is placed where the source focuses.",
  /* What is on screen. */
  "sensorStack.shown.source": "Showing the source prescription.",
  "sensorStack.shown.sourceStack": "The source already lists its own sensor glass, so the default leaves it in place.",
  "sensorStack.shown.identical": "This glass is the source's own, so nothing changes.",
  "sensorStack.shown.sourceNoGlass": "The source lists no sensor glass.",
  /* Beside the sentence above, once glass is simulated. */
  "sensorStack.shown.designUnknown":
    "It does not say whether the design allows for any, so this result can be better or worse than the real lens.",
  "sensorStack.shown.sourceAsAir": "The prescription gives an air-equivalent back focus.",
  "sensorStack.glass": {
    one: "{thickness} mm of glass in {count} layer",
    other: "{thickness} mm of glass in {count} layers",
  },
  "sensorStack.replaces": "Replaces {thickness} mm of glass in the source.",
  "sensorStack.frontGap": "Air ahead of the glass: {gap} mm at the first zoom and focus position.",
  /* {role} is one of the layer names below. */
  "sensorStack.layer": "{role}: {thickness} mm, nd {nd}, νd {vd}, then {gap} mm of air",
  "sensorStack.role.coverGlass": "Cover glass",
  "sensorStack.role.lowPassFilter": "Low-pass filter",
  "sensorStack.role.infraredCutFilter": "Infrared-cut filter",
  "sensorStack.role.sensorStack": "Cover glass and filters",
  "sensorStack.role.opticalFilter": "Filter",
  "sensorStack.role.protectiveWindow": "Protective window",
  "sensorStack.role.prism": "Prism",
  "sensorStack.role.unresolved": "Plate of unknown purpose",
  "sensorStack.role.unreviewed": "Plate, not reviewed",
  "sensorStack.focus.behind": "Paraxial focus shifts back by {shift} mm relative to the image plane.",
  "sensorStack.focus.ahead": "Paraxial focus shifts forward by {shift} mm relative to the image plane.",
  "sensorStack.focus.held": "Paraxial focus is unchanged relative to the image plane.",
  "sensorStack.planeMoved.back": "The image plane moved {shift} mm away from the lens.",
  "sensorStack.planeMoved.forward": "The image plane moved {shift} mm toward the lens.",
  "sensorStack.conjugates":
    "The source's close-focus distances no longer hold, so analyses that need them are unavailable at close focus.",
  /* Where a profile's thicknesses come from. */
  "sensorStack.kind.measured": "Measured on a camera",
  "sensorStack.kind.patentEquivalent": "Design value from patents",
  "sensorStack.kind.estimated": "Estimate",
  "sensorStack.assumptions": "Assumptions",
  "sensorStack.sources": "Sources",
  "sensorStack.evidence": "How the source identifies it",
  /* Why the source prescription is shown instead of a simulation. */
  "sensorStack.problem.unreviewed":
    "Nobody has checked this lens's back focus against its source yet, so no camera can be simulated.",
  "sensorStack.problem.unresolved":
    "The source does not settle what the glass behind this lens is, so it is left as printed.",
  "sensorStack.problem.no-sensor": "The source describes a system without a digital sensor.",
  "sensorStack.problem.folded": "Camera simulation does not support folded or mirror systems.",
  "sensorStack.problem.perspective-control": "Camera simulation does not support lenses with shift or tilt.",
  "sensorStack.problem.curved-image": "Camera simulation does not support a curved image surface.",
  "sensorStack.problem.scheduled-plate-gap":
    "The source moves the sensor glass with focus, which cannot be carried over to other glass.",
  "sensorStack.problem.plate-ahead-of-converter":
    "A plate of the lens sits ahead of the converter, so the glass behind it cannot be replaced.",
  "sensorStack.problem.finite-focus":
    "This lens is modeled at fixed distances, which a defocused image plane contradicts. Choose Refocus.",
  "sensorStack.problem.already-simulated": "A camera is already simulated behind this lens.",
  "sensorStack.problem.clearance": "This glass does not fit between the lens and the image plane.",
  "sensorStack.problem.unknown-mount": "This lens is not made for the chosen camera mount.",
  "sensorStack.problem.choose-mount": "This lens is made for several mounts. Choose one to simulate its camera.",
  "sensorStack.problem.unknown-profile": "The chosen sensor glass is no longer available.",
  "sensorStack.problem.profile-mount": "The chosen sensor glass belongs to a different camera mount.",
  "sensorStack.problem.default-off": "Automatic sensor glass is turned off for this lens. Choose a glass below.",
  "sensorStack.problem.no-default":
    "The evidence for this mount's cameras disagrees, so there is no verified default. Choose a glass below.",
} as const satisfies Record<string, Message>;

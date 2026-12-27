import type { Message } from "../../types.js";

/** The Aberrations and Coma tabs: spherical aberration, field curves, astigmatism, ray fans and spots. */
export const aberrations = {
  /* Section 1: spherical aberration (SA). */
  "aberrations.sa.intrinsicTitle": "Intrinsic Lens-Axis Spherical Aberration (Classical)",
  "aberrations.sa.intrinsic": "This established SA result stays in the lens frame and describes the lens itself.",
  "aberrations.sa.intrinsicWithField":
    "This established SA result stays in the lens frame and describes the lens itself. The fixed-sensor field result below is recomputed for the active tilt/shift pose.",
  "aberrations.sa.title": "Spherical Aberration",
  "aberrations.sa.helpLabel": "Spherical aberration help",
  "aberrations.sa.helpZonal":
    "Zonal SA is the marginal focus minus the innermost transmitted focus, signed along the final ray direction. The chart shows longitudinal focus by fraction of the active stop radius, relative to the datum zone. Front blur is upstream of the annulus best focus and rear blur is downstream. The analysis follows the designed ray path and excludes stray light.",
  "aberrations.sa.help":
    "Each zone is the axial ray aimed at that fraction of the real aperture stop's radius, as in OpticStudio with ray aiming and in CODE V; when an element rim vignettes the outermost zone, the next one stands in. The chart shows the one-sided real-ray transverse fan at the common best-focus plane, referenced to the near-axis real ray; the scalar SA metric still uses symmetric +/- ray pairing so clipped zones are rejected cleanly. The front/rear blur row is a separate on-axis diagnostic traced from circular pupil bundles at a standardized defocus around best focus, so visible edge-bright vs center-bright behavior is derived from the blur itself rather than inferred from LSA sign alone.",
  "aberrations.sa.undercorrected": "(undercorrected)",
  "aberrations.sa.overcorrected": "(overcorrected)",
  "aberrations.sa.neutral": "(neutral)",
  "aberrations.sa.zonalAcross": "Zonal SA across the annulus ",
  "aberrations.sa.stopRadii": "Stop radii {inner}–{outer} mm · datum at {datum} mm",
  "aberrations.sa.blurUnavailable": "Front / rear blur unavailable. {reason}",
  "aberrations.sa.blurTitleZonal":
    "Front/rear blur character from transmitted rays at ±{offset} mm around the annulus best focus.",
  "aberrations.sa.blurTitle":
    "Front/rear blur character: on-axis circular bundles traced at ±{offset} mm around best focus, circularized radially, and classified from center-to-rim brightness. This reflects visible blur structure directly and is separate from the over/under-corrected lens-state label.",
  "aberrations.sa.blur": "FRONT / REAR BLUR",
  /* {character} is charts.edgeBright, charts.centerBright or charts.neutral. */
  "aberrations.sa.blurFront": "Front {character}",
  "aberrations.sa.blurRear": "Rear {character}",
  "aberrations.sa.blurDetail": "(±{offset} mm, C/R {front} / {rear})",
  "aberrations.sa.spreadTitle":
    "Best-focus spread: RMS spread of the sampled on-axis real rays at the best-fit image plane for the current state. This remains focus-responsive because the best-focus plane is solved from the current bundle.",
  "aberrations.sa.spread": "BEST-FOCUS SPREAD",
  "aberrations.sa.spreadDetail": "(peak {peak}, shift {shift} mm)",
  "aberrations.sa.lsaTitle":
    "Longitudinal spherical aberration (LSA): axial focus shift of the marginal real ray vs. a near-axis real-ray reference. Negative = undercorrected (marginal focus closer to lens).",
  "aberrations.sa.lsa": "LSA",
  "aberrations.sa.diagramZonal":
    "Longitudinal focus by pupil zone, relative to the annulus datum and signed along the final ray direction.",
  "aberrations.sa.diagram":
    "One-sided real-ray transverse spherical-aberration profile at the common best-focus plane versus pupil zone, referenced to the near-axis real ray.",
  "aberrations.sa.pupilZone": "Pupil zone",
  "aberrations.sa.axisZonal": "Longitudinal SA from annulus datum (µm)",
  "aberrations.sa.axis": "One-sided real-ray transverse SA at best focus (µm)",
  /* Section 2: field curves. T is tangential, S is sagittal. */
  "aberrations.fieldUnavailable": "Movement-aware field analysis is unavailable.",
  "aberrations.curves.title": "Field Curves",
  "aberrations.curves.titleZone": "Field Curves · Annulus-zone focus",
  "aberrations.curves.helpLabel": "Field curves help",
  "aberrations.curves.helpZone":
    "The tangential focus is the crossing of the meridional reference pair. The sagittal focus is the symmetric pair’s crossing of the meridional plane. Shifts are relative to the axial focus of the same zone and account for image-surface sag.",
  "aberrations.curves.zoneUnavailable": "Annulus-zone field focus is unavailable for this lens state.",
  "aberrations.curves.help":
    "Parabasal and real-ray tangential/sagittal field curves with Petzval reference. The real-ray curves trace fans aimed at positions on the real aperture stop, as in OpticStudio with ray aiming and in CODE V; the parabasal curves keep a 0.01 mm ray pair about the chief ray. A field whose surviving fan does not reach a quarter of the stop radius on both sides of the chief ray has no real-ray point, since a one-sided fan reads coma as defocus. Astigmatic split is in the section below.",
  "aberrations.curves.introZone":
    "The central obstruction blocks the chief ray, so parabasal curves are unavailable. The chart shows tangential and sagittal annulus-zone focus with the Petzval reference.",
  "aberrations.curves.intro":
    "The first chart shows parabasal tangential and sagittal field curves with the Petzval reference. The second chart shows the real-ray field curves from dense bundle solves.",
  "aberrations.curves.captionParabasal":
    "Parabasal tangential and sagittal field curves with Petzval reference. Negative values are fore (toward lens); positive values are aft (toward sensor).",
  "aberrations.curves.captionReal": "Real-ray tangential and sagittal field curves from dense bundle solves.",
  "aberrations.curves.captionChromaticZone":
    "Per-wavelength best-focus curves. Each color shows tangential (solid) and sagittal (dashed) focus shift. The spread uses the widest separation between any two channels.",
  "aberrations.curves.captionChromatic":
    "Per-wavelength best-focus curves. Each color shows tangential (solid) and sagittal (dashed) focus shift. Wider R/B separation indicates stronger chromatic focus variation across the field.",
  "aberrations.curves.outerTitle": "Tangential and sagittal shifts at the last plotted annulus-zone field.",
  "aberrations.curves.edgeTitlePlane":
    "Edge-field parabasal tangential and sagittal shifts relative to the image plane.",
  "aberrations.curves.edgeTitleSurface":
    "Edge-field parabasal tangential and sagittal shifts relative to the image surface.",
  "aberrations.curves.outerTS": "OUTER T / S",
  "aberrations.curves.edgeTS": "EDGE T / S",
  "aberrations.curves.chromTitleZone":
    "Widest separation between any two channels in tangential or sagittal best focus across the sampled fields.",
  "aberrations.curves.chromTitle":
    "Maximum chromatic focus spread: largest R-to-B tangential or sagittal best-focus separation across all sampled fields.",
  "aberrations.curves.chromSpread": "CHROM SPREAD",
  "aberrations.plot.unusable": "Unable to compute usable field-curve diagnostics for this lens state.",
  "aberrations.plot.reachesEdge": "Curves reach 100% of the current half-field with a whole reference pair.",
  "aberrations.plot.endsAt": "Last plotted sample at {percent}% of the current half-field.",
  "aberrations.plot.pairIncomplete":
    "Last plotted sample at {percent}% of the current half-field. The reference pair is incomplete at the next sample.",
  "aberrations.plot.zoneUnsolved":
    "Last plotted sample at {percent}% of the current half-field. The annulus-zone focus cannot be solved at the next sample.",
  "aberrations.plot.labelZone":
    "Annulus-zone field curves. Tangential and sagittal focus shifts from the axial zone datum, with the Petzval reference.",
  "aberrations.plot.labelRealPlane":
    "Real-ray field curves. The solid tangential trace and dashed sagittal trace show where each off-axis ray bundle reaches best focus relative to the image plane.",
  "aberrations.plot.labelRealSurface":
    "Real-ray field curves. The solid tangential trace and dashed sagittal trace show where each off-axis ray bundle reaches best focus relative to the image surface.",
  "aberrations.plot.labelParabasalPlane":
    "Parabasal field-curvature plot. Tangential and sagittal field curves relative to the image plane, with Petzval reference overlay.",
  "aberrations.plot.labelParabasalSurface":
    "Parabasal field-curvature plot. Tangential and sagittal field curves relative to the image surface, with Petzval reference overlay.",
  "aberrations.plot.tangentialPlane": "Tangential plane",
  "aberrations.plot.tangentialCurve": "Tangential field curve",
  "aberrations.plot.sagittalPlane": "Sagittal plane",
  "aberrations.plot.sagittalCurve": "Sagittal field curve",
  "aberrations.plot.noteZone": "Annulus-zone focus. Positive follows the final ray leg.",
  "aberrations.plot.noteReal": "Real-ray field curves with independent scale and checkpoint markers.",
  "aberrations.plot.noteParabasal": "Parabasal field curves with independent scale.",
  "aberrations.plot.flatPlane": "Dotted: a flat plane at the vertex",
  "aberrations.plot.petzval": "Petzval reference",
  "aberrations.petzval.label":
    "Petzval reference curve. This chart shows the Petzval surface moving fore or aft of the current image plane as field position increases from center to edge.",
  "aberrations.petzval.axis": "Fore / aft deviation (mm)",
  "aberrations.petzval.aft": "Aft: toward sensor",
  "aberrations.petzval.fore": "Fore: toward lens",
  "aberrations.petzval.noteSurface": "Petzval reference relative to the image surface.",
  "aberrations.petzval.notePlane": "Petzval reference relative to the current image plane.",
  "aberrations.petzval.capped": "Scale capped to image circle",
  /* Section 3: astigmatism, the distance between the T and S focus. */
  "aberrations.astig.title": "Astigmatism",
  "aberrations.astig.titleZone": "Astigmatism · Annulus-zone focus",
  "aberrations.astig.helpLabel": "Astigmatism help",
  "aberrations.astig.helpZone":
    "Absolute tangential–sagittal separation from the same annulus-zone foci shown in Field Curves.",
  "aberrations.astig.zoneUnavailable": "Annulus-zone astigmatism is unavailable for this lens state.",
  "aberrations.astig.help":
    "Tangential-sagittal focus separation on its own scale. The upper chart uses parabasal rays; the lower chart uses dense real-ray bundle solves.",
  "aberrations.astig.introZone":
    "The chart shows the annulus-zone astigmatic split. The central obstruction blocks parabasal rays.",
  "aberrations.astig.intro":
    "These charts plot the tangential-sagittal best-focus difference on its own scale, keeping astigmatic split readable even when field curves shift far from the image plane.",
  "aberrations.astig.captionParabasal":
    "Parabasal tangential-sagittal split. Larger values indicate stronger astigmatic separation.",
  "aberrations.astig.captionReal": "Real-ray tangential-sagittal split from traced bundle solves.",
  "aberrations.astig.maxTitleZone": "Maximum annulus-zone split across the plotted field.",
  "aberrations.astig.maxTitleParabasal": "Maximum parabasal tangential-sagittal split across sampled field positions.",
  "aberrations.astig.maxTitleReal": "Maximum real-ray tangential-sagittal split across sampled field positions.",
  "aberrations.astig.outerTitleZone": "Annulus-zone split at the last plotted field.",
  "aberrations.astig.outerTitle":
    "Outermost tangential-sagittal split. When the real-ray solve differs materially, both values are shown.",
  "aberrations.astig.zoneMax": "ZONE MAX SPLIT",
  "aberrations.astig.parabasalMax": "PARA MAX SPLIT",
  "aberrations.astig.realMax": "REAL MAX SPLIT",
  "aberrations.astig.outer": "OUTER SPLIT",
  "aberrations.astig.outerBoth": "Para {parabasal} / Real {real}",
  "aberrations.astig.unusable": "Unable to compute usable in-circle astigmatism diagnostics for this lens state.",
  "aberrations.astig.plotZone": "Annulus-zone astigmatism split",
  "aberrations.astig.plotParabasal": "Parabasal astigmatism split",
  "aberrations.astig.plotReal": "Real-ray astigmatism split",
  "aberrations.astig.plotLabelZone": "Annulus-zone astigmatism plot showing the tangential-sagittal focus separation.",
  "aberrations.astig.plotLabelParabasal":
    "Parabasal astigmatism plot showing tangential-sagittal focus separation across the field.",
  "aberrations.astig.plotLabelReal":
    "Real-ray astigmatism plot showing tangential-sagittal best-focus separation from traced ray bundles.",
  "aberrations.astig.zeroSplit": "Zero split",
  "aberrations.astig.axis": "Tangential-sagittal split (mm)",
  "aberrations.astig.noteZone": "Absolute T–S separation at the annulus zone.",
  "aberrations.astig.noteParabasal": "Parabasal tangential-sagittal split across the image circle.",
  "aberrations.astig.noteReal": "Real-ray tangential-sagittal split across the image circle.",
  /* Field curves by wavelength. */
  "aberrations.chroma.labelZone":
    "Annulus-zone chromatic field curvature. {channels} tangential (solid) and sagittal (dashed) foci relative to the common axial zone datum.",
  "aberrations.chroma.label":
    "Chromatic field curvature. {channels} tangential (solid) and sagittal (dashed) parabasal field curves show how dispersion shifts the best-focus surface per wavelength across the field.",
  /* These two share one short line; the legend above them names the curves T/S. */
  "aberrations.chroma.solid": "Solid = tangential",
  "aberrations.chroma.dashed": "Dashed = sagittal",
} as const satisfies Record<`aberrations.${string}`, Message>;

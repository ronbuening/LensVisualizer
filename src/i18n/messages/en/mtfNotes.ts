import type { Message } from "../../types.js";

/** What the MTF engine reports about a request, a field or an error; `mtfNoteText.ts` picks the message for each code. */
export const mtfNotes = {
  /* Kind of light used. Goes in front of "MTF" in the sentences about missing glass data. */
  "mtfNotes.spectrum.reference": "Reference-wavelength",
  "mtfNotes.spectrum.single": "Single-wavelength",
  "mtfNotes.spectrum.cdf": "C/d/F",
  "mtfNotes.spectrum.photopic": "Photopic",
  /* What a glass's data lacks. Fills {gap} below, always after "because" or a colon, so write a clause that fits there. {line} is a spectral line such as d. */
  "mtfNotes.gap.partialDispersion": "a low-dispersion glass (ν{line} {vd}) has no partial-dispersion data",
  "mtfNotes.gap.eLine": "an e-line glass has no catalog dispersion data",
  "mtfNotes.gap.abbe": "a glass has no Abbe number",
  "mtfNotes.gap.span": "a glass has no usable measured dispersion span",
  "mtfNotes.spectrumUnavailable":
    "{spectrum} MTF is unavailable because {gap}. Reference-wavelength MTF remains available.",
  "mtfNotes.spectrumFallback": "{spectrum} MTF is unavailable because {gap}; showing the reference wavelength.",
  /* The index and Abbe number at one spectral line; {line} is its letter. Several are joined with " / ". */
  "mtfNotes.reference": "n{line} and ν{line}",
  "mtfNotes.dispersion.reference": {
    one: "Dispersion of one glass is estimated from {references}.",
    other: "Dispersion of {count} glasses is estimated from {references}.",
  },
  "mtfNotes.dispersion.partial": {
    one: "Dispersion of one glass is estimated from measured red/blue indices with an estimated g index.",
    other: "Dispersion of {count} glasses is estimated from measured red/blue indices with an estimated g index.",
  },
  /* {total}, {some} and {rest} are each one of the glass counts below. */
  "mtfNotes.dispersion.both":
    "Dispersion of {total} is estimated from {references} ({some}) and measured red/blue indices with an estimated g index ({rest}).",
  /* Counts lens elements made of glass, not kinds of glass. */
  "mtfNotes.dispersion.glasses": { one: "one glass", other: "{count} glasses" },
  "mtfNotes.glasses.reference": {
    one: "One glass has only {references}; its dispersion is estimated from normal-line partial dispersions.",
    other:
      "{count} glasses have only {references}; their dispersion is estimated from normal-line partial dispersions.",
  },
  "mtfNotes.glasses.partial": {
    one: "One glass has measured red/blue indices with an estimated g index.",
    other: "{count} glasses have measured red/blue indices with an estimated g index.",
  },
  "mtfNotes.glasses.effect": "Primary color stays exact but secondary spectrum is approximate.",
  /* Why a request is refused. */
  "mtfNotes.fisheye":
    "MTF is unavailable for fisheye projections; the field axis needs a projection mapping rather than image height along one meridian.",
  "mtfNotes.folded": "Geometric MTF on a generalized path requires coaxial surfaces.",
  "mtfNotes.annular":
    "MTF is unavailable for annular apertures; diffraction needs optical-path differences across the central obstruction.",
  "mtfNotes.diffractive":
    "MTF is unavailable for diffractive surfaces; spectral results need a model of the wavelength-dependent diffraction order.",
  "mtfNotes.blocking":
    "MTF is unavailable for blocking surfaces; the pupil model assumes a sequential refractive path.",
  "mtfNotes.tiltedPlane":
    "MTF requires an image plane perpendicular to the optical axis; tilted-plane direction cosines are not modeled.",
  "mtfNotes.backwardPlane":
    "MTF requires a forward-facing image plane; the image-space direction-cosine model assumes a positive axial normal.",
  "mtfNotes.physicalFrame":
    "MTF field maps and shifted scans require a known frame size, a flat sensor perpendicular to the optical axis and a rotationally symmetric refractive lens.",
  "mtfNotes.movement": "MTF needs a known lens position with zero tilt.",
  "mtfNotes.foldedDiffraction":
    "Diffraction-corrected MTF is unavailable here. The sheared-ray estimator reads phase from landings along the shear, which gives incorrect phase across a central obstruction. The estimator still needs validation on folded paths and optical-path capture through reflections.",
  "mtfNotes.obstructedDiffraction":
    "Diffraction-corrected MTF is unavailable because the sheared-ray estimator gives incorrect phase across a central obstruction.",
  "mtfNotes.bothGeometric":
    "This comparison uses geometric MTF for both lenses because one or both lenses have no diffraction estimate.",
  "mtfNotes.foldedDistance":
    "MTF on this optical path is available at infinity focus only: finite-distance launch is not modelled yet.",
  "mtfNotes.finiteStation": "MTF requires a source-certified finite focus station.",
  "mtfNotes.documentedStation":
    "Finite MTF requires an explicitly documented focus/zoom station and object-distance convention. Use infinity or a documented station; interpolated focus states are unavailable.",
  "mtfNotes.wavelength": "Single-wavelength MTF requires a finite wavelength from {min} to {max} nm.",
  "mtfNotes.request": "MTF requires finite physical apertures, fields and image-space frequencies.",
  "mtfNotes.focusMode": "MTF requires an explicit image-plane focus mode.",
  "mtfNotes.method": "MTF method must be geometric or diffraction.",
  "mtfNotes.unverifiedScale": "Prescription scale needs verification before reporting lp/mm.",
  "mtfNotes.mixedReferences": "Mixed d/D/e indices need physical wavelength data for every glass.",
  /* What the model assumes, as a list under "Model assumptions". */
  "mtfNotes.simulation": "Simulation of the authored prescription, not a measured production lens.",
  "mtfNotes.circularIris": "Circular iris; authored clear apertures and glass values may be approximate.",
  "mtfNotes.excluded":
    "Excludes coatings, manufacturing errors, omitted sensor stacks, polarization and sensor processing.",
  "mtfNotes.convergenceScope": "Numerical convergence does not establish the accuracy of the source prescription.",
  "mtfNotes.cylindricalImage":
    "Cylindrical image surface (R = {radius} mm): field heights and frequencies are measured on the unrolled film, along the viewed frame direction.",
  "mtfNotes.curvedImage":
    "Curved image surface (R = {radius} mm): field heights are lateral heights and frequencies are measured in the image's x/y projection.",
  "mtfNotes.isotropicPoint":
    "Finite source is an isotropic point; field angles are measured from the first surface vertex.",
  "mtfNotes.scale":
    "The prescription focal length ({design} mm) differs from the marketed {marketed} mm by {percent} %; lp/mm are reported at the prescription's scale.",
  "mtfNotes.referencesConverted":
    "Mixed d/D/e references are converted to the d line with compatible catalog dispersion, anchored to each authored index.",
  "mtfNotes.cdfEstimate":
    "Three-line C/d/F estimate with equal incident intensity weights, one image plane and preserved lateral color; not a broadband camera response.",
  "mtfNotes.singleEstimate":
    "Single-wavelength estimate at {wavelength} nm; field launch and axial focus use this line alone.",
  "mtfNotes.photopicEstimate":
    "Nine-point Gauss-Legendre photopic quadrature (470-650 nm, CIE 1924 V(λ) on an equal-energy source) with one image plane and preserved lateral color; not a specific camera's spectral response.",
  "mtfNotes.catalogProxies":
    "Compatible catalog glasses supply spectral proxies anchored to the authored indices, not proof of production glass identity or MTF accuracy.",
  "mtfNotes.shiftSign":
    "Positive focus shifts follow the authored image-plane normal (+z). On a returning beam, a positive shift shortens the final ray leg.",
  "mtfNotes.geometric":
    "Geometric MTF excludes diffraction and can overstate contrast for well-corrected lenses near the diffraction limit.",
  "mtfNotes.diffraction":
    "Diffraction-corrected MTF is computed from the traced rays: the pupil is sheared against itself and each overlap takes its phase from where the rays land. It includes the diffraction of the lens's actual aperture; it is a scalar estimate, without polarization or coating effects.",
  /* The outcome at one image height. A grid is the pattern of samples across the pupil; it is refined until the result is stable. */
  "mtfNotes.waiting": "Waiting to be traced.",
  "mtfNotes.converged": "Sampling converged within {tolerance} MTF.",
  "mtfNotes.unconverged": "Sampling has not converged within {tolerance} MTF.",
  "mtfNotes.noBand": "No requested positive frequency is in the convergence band (through {band} lp/mm).",
  "mtfNotes.phaseUnresolved": "Pupil sampling has not resolved the requested phase variation.",
  "mtfNotes.secondComparison": "Sparse-frequency convergence needs a second consecutive grid comparison.",
  "mtfNotes.noChief": "No valid chief ray reaches the image plane.",
  "mtfNotes.noReference": "No complete field reference reaches the image plane along the design path.",
  "mtfNotes.noChiefAtHeight": "No valid chief ray reaches this image height.",
  "mtfNotes.noRays": "No rays reach this image height through the model's clear apertures.",
  "mtfNotes.littlePupil": "Too little pupil remains to estimate MTF.",
  "mtfNotes.launchPlane":
    "This field launches from the bounding sphere, which the stop lattice does not cover: its pupil is sampled in equal cells of the launch plane, not evenly on the stop.",
  "mtfNotes.clippedChief":
    "A clear aperture stops the chief ray at this height; the curve comes from the part of the beam that still passes.",
  "mtfNotes.openBorder": "Transmitted rays reach the edge of the sampled pupil region; some flux may be missing.",
  /* {reasons} lists the reasons with their counts. */
  "mtfNotes.aimFailed": "No sample of the {cells}-cell stop lattice could be aimed at {wavelength} nm ({reasons}).",
  "mtfNotes.aimCount": "{reason}: {count}",
  "mtfNotes.aimChief": "The stop-centre chief is unaimed too ({reason}).",
  "mtfNotes.outsideModel":
    "Outside the modeled field: beyond {height} mm the model's clear apertures pass no light, or no chief ray to place it by.",
  "mtfNotes.outsideAnnulus": "Outside the modeled field: the complete field reference reaches {height} mm.",
  /* Pupil samples without a result; {details} is one or two of the sentences below. */
  "mtfNotes.unresolved": {
    one: "{count} pupil sample could not be aimed or traced: {details}",
    other: "{count} pupil samples could not be aimed or traced: {details}",
  },
  "mtfNotes.unresolvedBound": {
    one: "{count} beside the transmitted beam carries {share}% of flux and is omitted; MTF error ≤ {bound}.",
    other: "{count} beside the transmitted beam carry {share}% of flux and are omitted; MTF error ≤ {bound}.",
  },
  "mtfNotes.unresolvedFoldedBound": {
    one: "{count} beside the transmitted beam carries {share}% of flux and is omitted; MTF error from omitted flux ≤ {bound}.",
    other:
      "{count} beside the transmitted beam carry {share}% of flux and are omitted; MTF error from omitted flux ≤ {bound}.",
  },
  "mtfNotes.unresolvedDiffraction": {
    one: "{count} beside the transmitted beam carries {share}% of flux and is omitted; the diffraction estimate does not account for this flux.",
    other:
      "{count} beside the transmitted beam carry {share}% of flux and are omitted; the diffraction estimate does not account for this flux.",
  },
  "mtfNotes.unresolvedAway": {
    one: "{count} touches no transmitted cell and is not counted.",
    other: "{count} touch no transmitted cell and are not counted.",
  },
  "mtfNotes.tooMuchUnresolved": {
    one: "{count} pupil sample beside the transmitted beam could not be aimed or traced and carries {share}% of its flux, too much for an MTF estimate.",
    other:
      "{count} pupil samples beside the transmitted beam could not be aimed or traced and carry {share}% of its flux, too much for an MTF estimate.",
  },
  "mtfNotes.moreAway": {
    one: "{count} more touches no transmitted cell.",
    other: "{count} more touch no transmitted cell.",
  },
  "mtfNotes.offPath": {
    one: "{count} off-path pupil sample was excluded from the transmitted beam.",
    other: "{count} off-path pupil samples were excluded from the transmitted beam.",
  },
  "mtfNotes.straddling":
    "{share}% of the sheared ray pairs straddle a gap in the transmitted beam; the diffraction estimate approximates their phase.",
  "mtfNotes.undersampled":
    "Unwrapped phase changes by more than a quarter cycle between neighboring lit pupil cells at {frequency} lp/mm and above.",
  "mtfNotes.unconfirmed":
    "The preceding grid undersampled phase at {frequency} lp/mm and above, so it cannot confirm convergence there.",
  "mtfNotes.noFiner": "No grid finer than {size} cells gave a curve; at {failed} cells: {failure}",
  /* Why a calculation stopped. */
  "mtfNotes.error.heldNotFinite": "Held MTF image-plane shift must be finite.",
  "mtfNotes.error.heldOutside": "Held MTF image plane is outside the final physical ray legs.",
  "mtfNotes.error.heldBefore": "Held MTF image plane lies in front of the last surface.",
  "mtfNotes.error.worker": "MTF background calculation failed. Try again or reduce sampling.",
} as const satisfies Record<`mtfNotes.${string}`, Message>;

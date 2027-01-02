// Figure 18 of the diffractive-optics series: zero-order and second-order foci of the 500mm PF model, the geometric
// boundaries of the footprints they imply at the sensor, and their reach from just outside
// the frame. Boundaries only: nothing here stands for brightness.
//
// The marks below were computed for the article from the Surface & Stop catalog models and are
// kept as drawn; this component only supplies the theme colors.

import { memo } from "react";
import { DoFigure, doColors } from "./doDiagramShared.js";

const UnwantedOrderGeometryDiagram = memo(function UnwantedOrderGeometryDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);

  return (
    <DoFigure
      width={640}
      height={476}
      label="Zero-order and second-order foci of the 500mm PF model with the diaphragm fixed, the geometric boundaries of the 1 to 3 mm footprints they imply at the sensor, and their reach from just outside the frame"
      colors={c}
      title="zero-order and second-order light in the 500mm PF model, diaphragm fixed at f/5.75"
    >
      <line x1="142" y1="44" x2="158" y2="44" stroke={c.lineC} strokeWidth="2" strokeLinecap="round" />
      <text x="164" y="48" fill={c.label}>
        C 656 nm
      </text>
      <line x1="236.8" y1="44" x2="252.8" y2="44" stroke={c.lineD} strokeWidth="2" strokeLinecap="round" />
      <text x="258.8" y="48" fill={c.label}>
        d 588 nm
      </text>
      <line x1="331.6" y1="44" x2="347.6" y2="44" stroke={c.lineF} strokeWidth="2" strokeLinecap="round" />
      <text x="353.6" y="48" fill={c.label}>
        F 486 nm
      </text>
      <line x1="426.4" y1="44" x2="442.4" y2="44" stroke={c.lineG} strokeWidth="2" strokeLinecap="round" />
      <text x="448.4" y="48" fill={c.label}>
        g 436 nm
      </text>
      <text x="32" y="76" fill={c.label}>
        second order (solid): focuses ahead
      </text>
      <text x="32" y="90" fill={c.muted} fontSize="10.5">
        C −13.9 · d −12.6 · F −10.6 · g −9.5 mm
      </text>
      <text x="612" y="76" fill={c.label} textAnchor="end">
        zero order (dashed): would focus behind
      </text>
      <text x="612" y="90" fill={c.muted} fontSize="10.5" textAnchor="end">
        g +10.9 · F +12.2 · d +15.1 · C +17.1 mm
      </text>
      <line x1="32" y1="158" x2="612" y2="158" stroke={c.grid} strokeWidth="1" />
      <line x1="306.32" y1="106" x2="306.32" y2="210" stroke={c.label} strokeWidth="1.5" />
      <text x="306.32" y="98" fill={c.label} textAnchor="middle">
        sensor
      </text>
      <path
        d="M306.32,114.8 L87.74,158 L306.32,201.2"
        fill="none"
        stroke={c.lineC}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M306.32,119.53 L109.22,158 L306.32,196.47"
        fill="none"
        stroke={c.lineD}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M306.32,126.29 L140.87,158 L306.32,189.71"
        fill="none"
        stroke={c.lineF}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M306.32,129.71 L157.34,158 L306.32,186.29"
        fill="none"
        stroke={c.lineG}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M306.32,117.51 L573.61,158 L306.32,198.49"
        fill="none"
        stroke={c.lineC}
        strokeWidth="1.5"
        strokeLinecap="butt"
        strokeLinejoin="round"
        strokeDasharray="5,3"
      />
      <path
        d="M306.32,121.59 L543.06,158 L306.32,194.41"
        fill="none"
        stroke={c.lineD}
        strokeWidth="1.5"
        strokeLinecap="butt"
        strokeLinejoin="round"
        strokeDasharray="5,3"
      />
      <path
        d="M306.32,127.85 L498.05,158 L306.32,188.15"
        fill="none"
        stroke={c.lineF}
        strokeWidth="1.5"
        strokeLinecap="butt"
        strokeLinejoin="round"
        strokeDasharray="5,3"
      />
      <path
        d="M306.32,130.92 L476.72,158 L306.32,185.08"
        fill="none"
        stroke={c.lineG}
        strokeWidth="1.5"
        strokeLinecap="butt"
        strokeLinejoin="round"
        strokeDasharray="5,3"
      />
      <circle cx="87.74" cy="158" r="4.5" fill={c.lineC} stroke={c.bg} strokeWidth="2" />
      <text x="87.74" y="136.79" fill={c.label} textAnchor="middle">
        C
      </text>
      <circle cx="109.22" cy="158" r="4.5" fill={c.lineD} stroke={c.bg} strokeWidth="2" />
      <text x="109.22" y="140.86" fill={c.label} textAnchor="middle">
        d
      </text>
      <circle cx="140.87" cy="158" r="4.5" fill={c.lineF} stroke={c.bg} strokeWidth="2" />
      <text x="140.87" y="139.5" fill={c.label} textAnchor="middle">
        F
      </text>
      <circle cx="157.34" cy="158" r="4.5" fill={c.lineG} stroke={c.bg} strokeWidth="2" />
      <text x="157.34" y="136.24" fill={c.label} textAnchor="middle">
        g
      </text>
      <circle cx="573.61" cy="158" r="4.5" fill={c.lineC} stroke={c.bg} strokeWidth="2" />
      <text x="573.61" y="134.6" fill={c.label} textAnchor="middle">
        C
      </text>
      <circle cx="543.06" cy="158" r="4.5" fill={c.lineD} stroke={c.bg} strokeWidth="2" />
      <text x="543.06" y="139.46" fill={c.label} textAnchor="middle">
        d
      </text>
      <circle cx="498.05" cy="158" r="4.5" fill={c.lineF} stroke={c.bg} strokeWidth="2" />
      <text x="498.05" y="138.55" fill={c.label} textAnchor="middle">
        F
      </text>
      <circle cx="476.72" cy="158" r="4.5" fill={c.lineG} stroke={c.bg} strokeWidth="2" />
      <text x="476.72" y="135.32" fill={c.label} textAnchor="middle">
        g
      </text>
      <line x1="32" y1="216" x2="612" y2="216" stroke={c.axis} strokeWidth="1" />
      <line x1="71.19" y1="216" x2="71.19" y2="220" stroke={c.tick} strokeWidth="1" />
      <text x="71.19" y="232" fill={c.muted} fontSize="10.5" textAnchor="middle">
        −15
      </text>
      <line x1="149.57" y1="216" x2="149.57" y2="220" stroke={c.tick} strokeWidth="1" />
      <text x="149.57" y="232" fill={c.muted} fontSize="10.5" textAnchor="middle">
        −10
      </text>
      <line x1="227.95" y1="216" x2="227.95" y2="220" stroke={c.tick} strokeWidth="1" />
      <text x="227.95" y="232" fill={c.muted} fontSize="10.5" textAnchor="middle">
        −5
      </text>
      <line x1="306.32" y1="216" x2="306.32" y2="220" stroke={c.tick} strokeWidth="1" />
      <text x="306.32" y="232" fill={c.muted} fontSize="10.5" textAnchor="middle">
        0
      </text>
      <line x1="384.7" y1="216" x2="384.7" y2="220" stroke={c.tick} strokeWidth="1" />
      <text x="384.7" y="232" fill={c.muted} fontSize="10.5" textAnchor="middle">
        +5
      </text>
      <line x1="463.08" y1="216" x2="463.08" y2="220" stroke={c.tick} strokeWidth="1" />
      <text x="463.08" y="232" fill={c.muted} fontSize="10.5" textAnchor="middle">
        +10
      </text>
      <line x1="541.46" y1="216" x2="541.46" y2="220" stroke={c.tick} strokeWidth="1" />
      <text x="541.46" y="232" fill={c.muted} fontSize="10.5" textAnchor="middle">
        +15
      </text>
      <text x="320" y="247" fill={c.muted} fontSize="10.5" textAnchor="middle">
        distance from the sensor along the axis (mm); heights drawn at twice this scale
      </text>
      <text x="32" y="276" fill={c.label}>
        geometric footprint boundaries, to scale
      </text>
      <circle cx="72" cy="332" r="36.16" fill="none" stroke={c.lineC} strokeWidth="1.5" />
      <circle cx="72" cy="332" r="32.51" fill="none" stroke={c.lineD} strokeWidth="1.5" />
      <circle cx="72" cy="332" r="26.93" fill="none" stroke={c.lineF} strokeWidth="1.5" />
      <circle cx="72" cy="332" r="24.18" fill="none" stroke={c.lineG} strokeWidth="1.5" />
      <text x="72" y="388" fill={c.label} textAnchor="middle">
        f/5.75
      </text>
      <text x="72" y="402" fill={c.muted} fontSize="10.5" textAnchor="middle">
        1.73–2.58 mm
      </text>
      <circle cx="172" cy="332" r="25.99" fill="none" stroke={c.lineC} strokeWidth="1.5" />
      <circle cx="172" cy="332" r="23.37" fill="none" stroke={c.lineD} strokeWidth="1.5" />
      <circle cx="172" cy="332" r="19.36" fill="none" stroke={c.lineF} strokeWidth="1.5" />
      <circle cx="172" cy="332" r="17.38" fill="none" stroke={c.lineG} strokeWidth="1.5" />
      <text x="172" y="388" fill={c.label} textAnchor="middle">
        f/8
      </text>
      <text x="172" y="402" fill={c.muted} fontSize="10.5" textAnchor="middle">
        1.24–1.86 mm
      </text>
      <circle cx="262" cy="332" r="18.9" fill="none" stroke={c.lineC} strokeWidth="1.5" />
      <circle cx="262" cy="332" r="17" fill="none" stroke={c.lineD} strokeWidth="1.5" />
      <circle cx="262" cy="332" r="14.08" fill="none" stroke={c.lineF} strokeWidth="1.5" />
      <circle cx="262" cy="332" r="12.64" fill="none" stroke={c.lineG} strokeWidth="1.5" />
      <text x="262" y="388" fill={c.label} textAnchor="middle">
        f/11
      </text>
      <text x="262" y="402" fill={c.muted} fontSize="10.5" textAnchor="middle">
        0.90–1.35 mm
      </text>
      <text x="167" y="422" fill={c.muted} fontSize="10.5" textAnchor="middle">
        zero order shown; second order 4–7% wider
      </text>
      <line x1="34" y1="440" x2="62" y2="440" stroke={c.label} strokeWidth="1.5" />
      <line x1="34" y1="437" x2="34" y2="443" stroke={c.label} strokeWidth="1.5" />
      <line x1="62" y1="437" x2="62" y2="443" stroke={c.label} strokeWidth="1.5" />
      <text x="70" y="444" fill={c.muted} fontSize="10.5">
        1 mm
      </text>
      <text x="348" y="276" fill={c.label}>
        a source just outside the frame
      </text>
      <rect x="348" y="288" width="62" height="88" fill={c.accentWash} />
      <text x="379" y="302" fill={c.muted} fontSize="10.5" textAnchor="middle">
        picture
      </text>
      <line x1="410" y1="284" x2="410" y2="380" stroke={c.label} strokeWidth="1.5" />
      <circle cx="446.16" cy="332" r="36.16" fill="none" stroke={c.lineC} strokeWidth="1.5" />
      <circle cx="446.16" cy="332" r="1.8" fill={c.lineC} />
      <path
        d="M453.11,332 L462.11,332 M457.61,327.5 L457.61,336.5"
        fill="none"
        stroke={c.label}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="461.61" y1="327" x2="491.61" y2="302" stroke={c.tick} strokeWidth="1" />
      <text x="495.61" y="302" fill={c.label} fontSize="10.5">
        the source's own
      </text>
      <text x="495.61" y="315" fill={c.label} fontSize="10.5">
        image, in focus
      </text>
      <text x="490.32" y="344" fill={c.muted} fontSize="10.5">
        its zero-order
      </text>
      <text x="490.32" y="357" fill={c.muted} fontSize="10.5">
        footprint, C line
      </text>
      <line x1="410" y1="388" x2="457.61" y2="388" stroke={c.label} strokeWidth="1" />
      <line x1="410" y1="385" x2="410" y2="391" stroke={c.label} strokeWidth="1" />
      <line x1="457.61" y1="385" x2="457.61" y2="391" stroke={c.label} strokeWidth="1" />
      <text x="433.8" y="402" fill={c.label} fontSize="10.5" textAnchor="middle">
        1.7 mm
      </text>
      <text x="348" y="420" fill={c.muted} fontSize="10.5">
        the boundary still touches the picture with
      </text>
      <text x="348" y="433" fill={c.muted} fontSize="10.5">
        the source 1.7 mm outside the long edge, or
      </text>
      <text x="348" y="446" fill={c.muted} fontSize="10.5">
        2.0 mm outside a corner: paraxial model with
      </text>
      <text x="348" y="459" fill={c.muted} fontSize="10.5">
        the stop as its only aperture (see Table B4)
      </text>
    </DoFigure>
  );
});

export default UnwantedOrderGeometryDiagram;

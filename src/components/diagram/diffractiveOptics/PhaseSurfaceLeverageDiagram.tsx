// Figure 21 of the diffractive-optics series: where the phase surface sits along the track of each diffractive design,
// and the marginal-ray and chief-ray heights on it.
//
// The marks below were computed for the article from the Surface & Stop catalog models and are
// kept as drawn; this component only supplies the theme colors.

import { memo } from "react";
import { DoFigure, doColors } from "./doDiagramShared.js";

const PhaseSurfaceLeverageDiagram = memo(function PhaseSurfaceLeverageDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);

  return (
    <DoFigure
      width={640}
      height={411}
      label="Phase-surface position along the track, the marginal-ray and chief-ray heights at it, and the relative marginal height and its square, for six fixed-focal-length designs and three states of the zoom"
      colors={c}
      title="where the phase surface sits, and how high the rays strike it"
    >
      <text x="262" y="52" fill={c.label} textAnchor="middle">
        position along the track
      </text>
      <path
        d="M181,60.38 L186.62,66 L181,71.62 L175.38,66 Z"
        fill={c.warm}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <text x="192" y="70" fill={c.label} fontSize="10.5">
        phase surface
      </text>
      <line x1="287.9" y1="66" x2="303.9" y2="66" stroke={c.muted} strokeWidth="2" strokeLinecap="round" />
      <text x="309.9" y="70" fill={c.label} fontSize="10.5">
        stop
      </text>
      <text x="451" y="52" fill={c.label} textAnchor="middle">
        ray height (mm)
      </text>
      <circle cx="379" cy="66" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="390" y="70" fill={c.label} fontSize="10.5">
        marginal
      </text>
      <rect x="453.35" y="61.95" width="8.1" height="8.1" fill={c.violet} stroke={c.bg} strokeWidth="2" />
      <text x="468.4" y="70" fill={c.label} fontSize="10.5">
        |chief|
      </text>
      <text x="566" y="52" fill={c.label} textAnchor="end">
        y ÷ y
        <tspan dy="2.6" fontSize="8.58">
          1
        </tspan>
      </text>
      <text x="626" y="52" fill={c.label} textAnchor="end">
        squared
      </text>
      <line x1="384" y1="88" x2="384" y2="333" stroke={c.axis} strokeWidth="1" />
      <text x="384" y="348" fill={c.muted} fontSize="10.5" textAnchor="middle">
        0
      </text>
      <line x1="410.8" y1="88" x2="410.8" y2="333" stroke={c.grid} strokeWidth="1" />
      <text x="410.8" y="348" fill={c.muted} fontSize="10.5" textAnchor="middle">
        10
      </text>
      <line x1="437.6" y1="88" x2="437.6" y2="333" stroke={c.grid} strokeWidth="1" />
      <text x="437.6" y="348" fill={c.muted} fontSize="10.5" textAnchor="middle">
        20
      </text>
      <line x1="464.4" y1="88" x2="464.4" y2="333" stroke={c.grid} strokeWidth="1" />
      <text x="464.4" y="348" fill={c.muted} fontSize="10.5" textAnchor="middle">
        30
      </text>
      <line x1="491.2" y1="88" x2="491.2" y2="333" stroke={c.grid} strokeWidth="1" />
      <text x="491.2" y="348" fill={c.muted} fontSize="10.5" textAnchor="middle">
        40
      </text>
      <line x1="518" y1="88" x2="518" y2="333" stroke={c.grid} strokeWidth="1" />
      <text x="518" y="348" fill={c.muted} fontSize="10.5" textAnchor="middle">
        50
      </text>
      <text x="172" y="348" fill={c.muted} fontSize="10.5">
        front vertex
      </text>
      <text x="352" y="348" fill={c.muted} fontSize="10.5" textAnchor="end">
        image plane
      </text>
      <text x="16" y="104" fill={c.label}>
        AF-S 300mm f/4E PF
      </text>
      <line x1="172" y1="100" x2="352" y2="100" stroke={c.axis} strokeWidth="1" />
      <line x1="172" y1="96" x2="172" y2="104" stroke={c.axis} strokeWidth="1" />
      <line x1="352" y1="96" x2="352" y2="104" stroke={c.axis} strokeWidth="1" />
      <line x1="264.46" y1="93" x2="264.46" y2="107" stroke={c.muted} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M199.15,94.75 L204.4,100 L199.15,105.25 L193.9,100 Z"
        fill={c.warm}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <line x1="384" y1="100" x2="463.67" y2="100" stroke={c.tick} strokeWidth="1" />
      <rect x="434.37" y="96.22" width="7.56" height="7.56" fill={c.violet} stroke={c.bg} strokeWidth="2" />
      <circle cx="463.67" cy="100" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="566" y="104" fill={c.label} textAnchor="end">
        0.83
      </text>
      <text x="626" y="104" fill={c.label} textAnchor="end">
        0.68
      </text>
      <text x="16" y="131" fill={c.label}>
        AF-S 500mm f/5.6E PF
      </text>
      <line x1="172" y1="127" x2="352" y2="127" stroke={c.axis} strokeWidth="1" />
      <line x1="172" y1="123" x2="172" y2="131" stroke={c.axis} strokeWidth="1" />
      <line x1="352" y1="123" x2="352" y2="131" stroke={c.axis} strokeWidth="1" />
      <line x1="264.19" y1="120" x2="264.19" y2="134" stroke={c.muted} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M199.65,121.75 L204.9,127 L199.65,132.25 L194.4,127 Z"
        fill={c.warm}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <line x1="384" y1="127" x2="477.6" y2="127" stroke={c.tick} strokeWidth="1" />
      <rect x="427.01" y="123.22" width="7.56" height="7.56" fill={c.violet} stroke={c.bg} strokeWidth="2" />
      <circle cx="477.6" cy="127" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="566" y="131" fill={c.label} textAnchor="end">
        0.82
      </text>
      <text x="626" y="131" fill={c.label} textAnchor="end">
        0.67
      </text>
      <text x="16" y="158" fill={c.label}>
        Z 800mm f/6.3
      </text>
      <line x1="172" y1="154" x2="352" y2="154" stroke={c.axis} strokeWidth="1" />
      <line x1="172" y1="150" x2="172" y2="158" stroke={c.axis} strokeWidth="1" />
      <line x1="352" y1="150" x2="352" y2="158" stroke={c.axis} strokeWidth="1" />
      <line x1="283.17" y1="147" x2="283.17" y2="161" stroke={c.muted} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M225.85,148.75 L231.1,154 L225.85,159.25 L220.6,154 Z"
        fill={c.warm}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <line x1="384" y1="154" x2="477.76" y2="154" stroke={c.tick} strokeWidth="1" />
      <rect x="436.42" y="150.22" width="7.56" height="7.56" fill={c.violet} stroke={c.bg} strokeWidth="2" />
      <circle cx="477.76" cy="154" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="566" y="158" fill={c.label} textAnchor="end">
        0.58
      </text>
      <text x="626" y="158" fill={c.label} textAnchor="end">
        0.33
      </text>
      <text x="16" y="185" fill={c.label}>
        EF 400mm f/4 DO
      </text>
      <line x1="172" y1="181" x2="352" y2="181" stroke={c.axis} strokeWidth="1" />
      <line x1="172" y1="177" x2="172" y2="185" stroke={c.axis} strokeWidth="1" />
      <line x1="352" y1="177" x2="352" y2="185" stroke={c.axis} strokeWidth="1" />
      <line x1="265.28" y1="174" x2="265.28" y2="188" stroke={c.muted} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M178.6,175.75 L183.85,181 L178.6,186.25 L173.35,181 Z"
        fill={c.warm}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <line x1="384" y1="181" x2="507.77" y2="181" stroke={c.tick} strokeWidth="1" />
      <rect x="451.45" y="177.22" width="7.56" height="7.56" fill={c.violet} stroke={c.bg} strokeWidth="2" />
      <circle cx="507.77" cy="181" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="566" y="185" fill={c.label} textAnchor="end">
        0.97
      </text>
      <text x="626" y="185" fill={c.label} textAnchor="end">
        0.94
      </text>
      <text x="16" y="212" fill={c.label}>
        RF 600mm F11
      </text>
      <line x1="172" y1="208" x2="352" y2="208" stroke={c.axis} strokeWidth="1" />
      <line x1="172" y1="204" x2="172" y2="212" stroke={c.axis} strokeWidth="1" />
      <line x1="352" y1="204" x2="352" y2="212" stroke={c.axis} strokeWidth="1" />
      <line x1="244.75" y1="201" x2="244.75" y2="215" stroke={c.muted} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M179.66,202.75 L184.91,208 L179.66,213.25 L174.41,208 Z"
        fill={c.warm}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <line x1="384" y1="208" x2="448.01" y2="208" stroke={c.tick} strokeWidth="1" />
      <rect x="416.41" y="204.22" width="7.56" height="7.56" fill={c.violet} stroke={c.bg} strokeWidth="2" />
      <circle cx="448.01" cy="208" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="566" y="212" fill={c.label} textAnchor="end">
        0.93
      </text>
      <text x="626" y="212" fill={c.label} textAnchor="end">
        0.86
      </text>
      <text x="16" y="239" fill={c.label}>
        RF 800mm F11
      </text>
      <line x1="172" y1="235" x2="352" y2="235" stroke={c.axis} strokeWidth="1" />
      <line x1="172" y1="231" x2="172" y2="239" stroke={c.axis} strokeWidth="1" />
      <line x1="352" y1="231" x2="352" y2="239" stroke={c.axis} strokeWidth="1" />
      <line x1="267.6" y1="228" x2="267.6" y2="242" stroke={c.muted} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M201.14,229.75 L206.39,235 L201.14,240.25 L195.89,235 Z"
        fill={c.warm}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <line x1="384" y1="235" x2="447.34" y2="235" stroke={c.tick} strokeWidth="1" />
      <rect x="425.26" y="231.22" width="7.56" height="7.56" fill={c.violet} stroke={c.bg} strokeWidth="2" />
      <circle cx="447.34" cy="235" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="566" y="239" fill={c.label} textAnchor="end">
        0.69
      </text>
      <text x="626" y="239" fill={c.label} textAnchor="end">
        0.47
      </text>
      <line x1="16" y1="249.5" x2="626" y2="249.5" stroke={c.grid} strokeWidth="1" />
      <text x="16" y="266" fill={c.label}>
        EF 70–300 DO, wide
      </text>
      <line x1="172" y1="262" x2="352" y2="262" stroke={c.axis} strokeWidth="1" />
      <line x1="172" y1="258" x2="172" y2="266" stroke={c.axis} strokeWidth="1" />
      <line x1="352" y1="258" x2="352" y2="266" stroke={c.axis} strokeWidth="1" />
      <line x1="233.89" y1="255" x2="233.89" y2="269" stroke={c.muted} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M180.16,256.75 L185.41,262 L180.16,267.25 L174.91,262 Z"
        fill={c.warm}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <line x1="384" y1="262" x2="409.59" y2="262" stroke={c.tick} strokeWidth="1" />
      <rect x="405.81" y="258.22" width="7.56" height="7.56" fill={c.violet} stroke={c.bg} strokeWidth="2" />
      <circle cx="404.38" cy="262" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="566" y="266" fill={c.label} textAnchor="end">
        0.97
      </text>
      <text x="626" y="266" fill={c.label} textAnchor="end">
        0.94
      </text>
      <text x="16" y="293" fill={c.label}>
        EF 70–300 DO, middle
      </text>
      <line x1="172" y1="289" x2="352" y2="289" stroke={c.axis} strokeWidth="1" />
      <line x1="172" y1="285" x2="172" y2="293" stroke={c.axis} strokeWidth="1" />
      <line x1="352" y1="285" x2="352" y2="293" stroke={c.axis} strokeWidth="1" />
      <line x1="254.59" y1="282" x2="254.59" y2="296" stroke={c.muted} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M178.38,283.75 L183.63,289 L178.38,294.25 L173.13,289 Z"
        fill={c.warm}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <line x1="384" y1="289" x2="436.23" y2="289" stroke={c.tick} strokeWidth="1" />
      <rect x="432.45" y="285.22" width="7.56" height="7.56" fill={c.violet} stroke={c.bg} strokeWidth="2" />
      <circle cx="418.9" cy="289" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="566" y="293" fill={c.label} textAnchor="end">
        0.97
      </text>
      <text x="626" y="293" fill={c.label} textAnchor="end">
        0.94
      </text>
      <text x="16" y="320" fill={c.label}>
        EF 70–300 DO, tele
      </text>
      <line x1="172" y1="316" x2="352" y2="316" stroke={c.axis} strokeWidth="1" />
      <line x1="172" y1="312" x2="172" y2="320" stroke={c.axis} strokeWidth="1" />
      <line x1="352" y1="312" x2="352" y2="320" stroke={c.axis} strokeWidth="1" />
      <line x1="261.42" y1="309" x2="261.42" y2="323" stroke={c.muted} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M177.62,310.75 L182.87,316 L177.62,321.25 L172.37,316 Z"
        fill={c.warm}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <line x1="384" y1="316" x2="449.04" y2="316" stroke={c.tick} strokeWidth="1" />
      <rect x="431.21" y="312.22" width="7.56" height="7.56" fill={c.violet} stroke={c.bg} strokeWidth="2" />
      <circle cx="449.04" cy="316" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="566" y="320" fill={c.label} textAnchor="end">
        0.97
      </text>
      <text x="626" y="320" fill={c.label} textAnchor="end">
        0.94
      </text>
      <text x="320" y="371" fill={c.muted} fontSize="10.5" textAnchor="middle">
        y ÷ y
        <tspan dy="2.6" fontSize="8.19">
          1
        </tspan>
        <tspan dy="-2.6">: marginal-ray height at the surface as a fraction of its height at the first surface</tspan>
      </text>
      <text x="320" y="385" fill={c.muted} fontSize="10.5" textAnchor="middle">
        |chief|: magnitude of the chief-ray height there, for the image corner at 21.63 mm
      </text>
      <text x="320" y="399" fill={c.muted} fontSize="10.5" textAnchor="middle">
        ray heights of the model's axial and corner beams, not the radii of elements
      </text>
    </DoFigure>
  );
});

export default PhaseSurfaceLeverageDiagram;

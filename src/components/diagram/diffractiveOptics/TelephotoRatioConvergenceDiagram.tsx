// Figure 22 of the diffractive-optics series: telephoto ratio against peak convergence ratio for the six
// fixed-focal-length designs and the three states of the two 70-300mm zooms.
//
// The marks below were computed for the article from the Surface & Stop catalog models and are
// kept as drawn; this component only supplies the theme colors.

import { memo } from "react";
import { DoFigure, doColors } from "./doDiagramShared.js";

const TelephotoRatioConvergenceDiagram = memo(function TelephotoRatioConvergenceDiagram({
  isDark,
}: {
  isDark: boolean;
}) {
  const c = doColors(isDark);

  return (
    <DoFigure
      width={640}
      height={388}
      label="Telephoto ratio against peak convergence ratio in air: six diffractive primes between 0.47 and 0.65, and a diffractive zoom shorter than its conventional counterpart at each of the three settings compared"
      colors={c}
      title="how short the lens is against how hard its front group converges the beam"
    >
      <line x1="64" y1="304.99" x2="606" y2="304.99" stroke={c.grid} strokeWidth="1" />
      <line x1="64" y1="258.23" x2="606" y2="258.23" stroke={c.grid} strokeWidth="1" />
      <line x1="64" y1="152.32" x2="606" y2="152.32" stroke={c.grid} strokeWidth="1" />
      <line x1="64" y1="112.35" x2="606" y2="112.35" stroke={c.grid} strokeWidth="1" />
      <line x1="64" y1="56" x2="606" y2="56" stroke={c.grid} strokeWidth="1" />
      <text x="56" y="308.99" fill={c.muted} textAnchor="end">
        0.5
      </text>
      <text x="56" y="262.23" fill={c.muted} textAnchor="end">
        0.7
      </text>
      <text x="56" y="212.67" fill={c.muted} textAnchor="end">
        1
      </text>
      <text x="56" y="156.32" fill={c.muted} textAnchor="end">
        1.5
      </text>
      <text x="56" y="116.35" fill={c.muted} textAnchor="end">
        2
      </text>
      <text x="56" y="60" fill={c.muted} textAnchor="end">
        3
      </text>
      <line x1="136.27" y1="336" x2="136.27" y2="340" stroke={c.tick} strokeWidth="1" />
      <text x="136.27" y="353" fill={c.muted} textAnchor="middle">
        2
      </text>
      <line x1="226.6" y1="336" x2="226.6" y2="340" stroke={c.tick} strokeWidth="1" />
      <text x="226.6" y="353" fill={c.muted} textAnchor="middle">
        2.5
      </text>
      <line x1="316.93" y1="336" x2="316.93" y2="340" stroke={c.tick} strokeWidth="1" />
      <text x="316.93" y="353" fill={c.muted} textAnchor="middle">
        3
      </text>
      <line x1="407.27" y1="336" x2="407.27" y2="340" stroke={c.tick} strokeWidth="1" />
      <text x="407.27" y="353" fill={c.muted} textAnchor="middle">
        3.5
      </text>
      <line x1="497.6" y1="336" x2="497.6" y2="340" stroke={c.tick} strokeWidth="1" />
      <text x="497.6" y="353" fill={c.muted} textAnchor="middle">
        4
      </text>
      <line x1="587.93" y1="336" x2="587.93" y2="340" stroke={c.tick} strokeWidth="1" />
      <text x="587.93" y="353" fill={c.muted} textAnchor="middle">
        4.5
      </text>
      <line x1="64" y1="336" x2="606" y2="336" stroke={c.axis} strokeWidth="1" />
      <line x1="64" y1="56" x2="64" y2="336" stroke={c.axis} strokeWidth="1" />
      <line x1="64" y1="208.67" x2="606" y2="208.67" stroke={c.muted} strokeWidth="1.5" strokeDasharray="6,4" />
      <text x="604" y="201.67" fill={c.muted} fontSize="10.5" textAnchor="end">
        T = 1: track equals focal length
      </text>
      <text x="335" y="372" fill={c.muted} textAnchor="middle">
        peak convergence ratio in air
      </text>
      <text x="20" y="196" fill={c.muted} textAnchor="middle" transform="rotate(-90 20 196)">
        telephoto ratio T (log scale)
      </text>
      <path
        d="M118.74,79.95 L161.06,144.92 L204.96,236.59"
        fill="none"
        stroke={c.violet}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M118.74,74.49 L123.93,83.88 L113.55,83.88 Z"
        fill={c.violet}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <text x="108.74" y="83.95" fill={c.muted} fontSize="10.5" textAnchor="end">
        wide
      </text>
      <path
        d="M161.06,139.46 L166.25,148.85 L155.88,148.85 Z"
        fill={c.violet}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <text x="151.06" y="148.92" fill={c.muted} fontSize="10.5" textAnchor="end">
        middle
      </text>
      <path
        d="M204.96,231.13 L210.14,240.52 L199.77,240.52 Z"
        fill={c.violet}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <text x="194.96" y="240.59" fill={c.muted} fontSize="10.5" textAnchor="end">
        tele
      </text>
      <path
        d="M208.09,112.76 L224.68,170.27 L314.03,254.26"
        fill="none"
        stroke={c.warm}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="204.31" y="108.98" width="7.56" height="7.56" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <text x="218.09" y="116.76" fill={c.muted} fontSize="10.5">
        wide
      </text>
      <rect x="220.9" y="166.49" width="7.56" height="7.56" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <text x="234.68" y="174.27" fill={c.muted} fontSize="10.5">
        middle
      </text>
      <rect x="310.25" y="250.48" width="7.56" height="7.56" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <text x="324.03" y="258.26" fill={c.muted} fontSize="10.5">
        tele
      </text>
      <circle cx="303.16" cy="268.97" r="4.8" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="294.16" y="272.97" fill={c.label} textAnchor="end">
        300 PF
      </text>
      <circle cx="359.53" cy="286.69" r="4.8" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="350.53" y="290.69" fill={c.label} textAnchor="end">
        500 PF
      </text>
      <circle cx="440.56" cy="303.77" r="4.8" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="431.56" y="307.77" fill={c.label} textAnchor="end">
        Z 800
      </text>
      <circle cx="448.25" cy="267.71" r="4.8" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="457.25" y="271.71" fill={c.label}>
        EF 400 DO
      </text>
      <circle cx="563.41" cy="306.89" r="4.8" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="563.41" y="295.89" fill={c.label} textAnchor="middle">
        RF 600
      </text>
      <circle cx="515.96" cy="313.53" r="4.8" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="506.96" y="317.53" fill={c.label} textAnchor="end">
        RF 800
      </text>
      <rect x="331.04" y="76.04" width="7.92" height="7.92" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <text x="348" y="84" fill={c.label}>
        EF 70–300 DO zoom, three states
      </text>
      <path
        d="M335,92.28 L340.43,102.12 L329.57,102.12 Z"
        fill={c.violet}
        stroke={c.bg}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      <text x="348" y="102" fill={c.label}>
        EF 70–300 IS USM, conventional
      </text>
      <circle cx="335" cy="116" r="4.4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="348" y="120" fill={c.label}>
        fixed-focal-length diffractive designs
      </text>
      <text x="330" y="140" fill={c.muted} fontSize="10.5">
        lines join zoom states in order; not a fit
      </text>
    </DoFigure>
  );
});

export default TelephotoRatioConvergenceDiagram;

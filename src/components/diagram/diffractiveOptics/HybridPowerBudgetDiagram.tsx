// Figure 7 of the diffractive-optics series: the share of the total power each component carries in an N-BK7 and F2
// achromat, an N-BK7 and diffractive hybrid, and a hybrid corrected at three wavelengths.
//
// The marks below were computed for the article from the Surface & Stop catalog models and are
// kept as drawn; this component only supplies the theme colors.

import { memo } from "react";
import { DoFigure, doColors } from "./doDiagramShared.js";

const HybridPowerBudgetDiagram = memo(function HybridPowerBudgetDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);

  return (
    <DoFigure
      width={640}
      height={330}
      label="Power shares of an N-BK7 and F2 achromat, an N-BK7 and diffractive hybrid, and a three-wavelength hybrid"
      colors={c}
      title="share of the total power carried by each component (thin lenses in contact)"
    >
      <text x="48" y="240.05" fill={c.muted} textAnchor="end">
        −1
      </text>
      <text x="48" y="196.79" fill={c.muted} textAnchor="end">
        0
      </text>
      <text x="48" y="153.53" fill={c.muted} textAnchor="end">
        1
      </text>
      <text x="48" y="110.28" fill={c.muted} textAnchor="end">
        2
      </text>
      <text x="141" y="50" fill={c.label} textAnchor="middle">
        N-BK7 + F2
      </text>
      <text x="141" y="64" fill={c.muted} fontSize="10.5" textAnchor="middle">
        corrected at C and F
      </text>
      <line x1="56" y1="236.05" x2="226" y2="236.05" stroke={c.grid} strokeWidth="1" />
      <line x1="56" y1="149.53" x2="226" y2="149.53" stroke={c.grid} strokeWidth="1" />
      <line x1="56" y1="106.28" x2="226" y2="106.28" stroke={c.grid} strokeWidth="1" />
      <line x1="56" y1="192.79" x2="226" y2="192.79" stroke={c.axis} strokeWidth="1" />
      <path
        d="M99,192.79 L99,96.94 Q99,92.94 103,92.94 L117,92.94 Q121,92.94 121,96.94 L121,192.79 Z"
        fill={c.accent}
      />
      <text x="110" y="86.94" fill={c.label} textAnchor="middle">
        2.31
      </text>
      <text x="110" y="282" fill={c.muted} fontSize="10.5" textAnchor="middle">
        N-BK7
      </text>
      <path
        d="M161,192.79 L161,245.38 Q161,249.38 165,249.38 L179,249.38 Q183,249.38 183,245.38 L183,192.79 Z"
        fill={c.violet}
      />
      <text x="172" y="264.38" fill={c.label} textAnchor="middle">
        −1.31
      </text>
      <text x="172" y="282" fill={c.muted} fontSize="10.5" textAnchor="middle">
        F2
      </text>
      <line x1="56" y1="149.53" x2="226" y2="149.53" stroke={c.muted} strokeWidth="1.5" strokeDasharray="6,4" />
      <text x="331" y="50" fill={c.label} textAnchor="middle">
        N-BK7 + diffractive
      </text>
      <text x="331" y="64" fill={c.muted} fontSize="10.5" textAnchor="middle">
        corrected at C and F
      </text>
      <line x1="246" y1="236.05" x2="416" y2="236.05" stroke={c.grid} strokeWidth="1" />
      <line x1="246" y1="149.53" x2="416" y2="149.53" stroke={c.grid} strokeWidth="1" />
      <line x1="246" y1="106.28" x2="416" y2="106.28" stroke={c.grid} strokeWidth="1" />
      <line x1="246" y1="192.79" x2="416" y2="192.79" stroke={c.axis} strokeWidth="1" />
      <path
        d="M289,192.79 L289,155.74 Q289,151.74 293,151.74 L307,151.74 Q311,151.74 311,155.74 L311,192.79 Z"
        fill={c.accent}
      />
      <text x="300" y="145.74" fill={c.label} textAnchor="middle">
        0.949
      </text>
      <text x="300" y="282" fill={c.muted} fontSize="10.5" textAnchor="middle">
        N-BK7
      </text>
      <path
        d="M351,192.79 L351,192.79 Q351,190.58 353.21,190.58 L370.79,190.58 Q373,190.58 373,192.79 L373,192.79 Z"
        fill={c.warm}
      />
      <text x="362" y="184.58" fill={c.label} textAnchor="middle">
        0.051
      </text>
      <text x="362" y="282" fill={c.muted} fontSize="10.5" textAnchor="middle">
        diffractive
      </text>
      <line x1="246" y1="149.53" x2="416" y2="149.53" stroke={c.muted} strokeWidth="1.5" strokeDasharray="6,4" />
      <text x="521" y="50" fill={c.label} textAnchor="middle">
        N-BK7 + F2 + diffractive
      </text>
      <text x="521" y="64" fill={c.muted} fontSize="10.5" textAnchor="middle">
        corrected at C, F, and g
      </text>
      <line x1="436" y1="236.05" x2="606" y2="236.05" stroke={c.grid} strokeWidth="1" />
      <line x1="436" y1="149.53" x2="606" y2="149.53" stroke={c.grid} strokeWidth="1" />
      <line x1="436" y1="106.28" x2="606" y2="106.28" stroke={c.grid} strokeWidth="1" />
      <line x1="436" y1="192.79" x2="606" y2="192.79" stroke={c.axis} strokeWidth="1" />
      <path
        d="M452,192.79 L452,116.23 Q452,112.23 456,112.23 L470,112.23 Q474,112.23 474,116.23 L474,192.79 Z"
        fill={c.accent}
      />
      <text x="463" y="106.23" fill={c.label} textAnchor="middle">
        1.862
      </text>
      <text x="463" y="282" fill={c.muted} fontSize="10.5" textAnchor="middle">
        N-BK7
      </text>
      <path
        d="M510,192.79 L510,226.82 Q510,230.82 514,230.82 L528,230.82 Q532,230.82 532,226.82 L532,192.79 Z"
        fill={c.violet}
      />
      <text x="521" y="245.82" fill={c.label} textAnchor="middle">
        −0.879
      </text>
      <text x="521" y="282" fill={c.muted} fontSize="10.5" textAnchor="middle">
        F2
      </text>
      <path
        d="M568,192.79 L568,192.79 Q568,192.07 568.72,192.07 L589.28,192.07 Q590,192.07 590,192.79 L590,192.79 Z"
        fill={c.warm}
      />
      <text x="579" y="186.07" fill={c.label} textAnchor="middle">
        0.017
      </text>
      <text x="579" y="282" fill={c.muted} fontSize="10.5" textAnchor="middle">
        diffractive
      </text>
      <line x1="436" y1="149.53" x2="606" y2="149.53" stroke={c.muted} strokeWidth="1.5" strokeDasharray="6,4" />
      <text x="224" y="143.53" fill={c.muted} fontSize="10.5" textAnchor="end">
        total = 1
      </text>
      <text x="320" y="316" fill={c.muted} fontSize="10.5" textAnchor="middle">
        a bar below zero is a negative component that the positive one must outweigh
      </text>
    </DoFigure>
  );
});

export default HybridPowerBudgetDiagram;

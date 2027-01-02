// Figure 17 of the diffractive-optics series: paraxial focus against wavelength for the six fixed-focal-length models,
// as designed and with the phase surface's dispersion frozen at its d-line value.
//
// The marks below were computed for the article from the Surface & Stop catalog models and are
// kept as drawn; this component only supplies the theme colors.

import { memo } from "react";
import { DoFigure, doColors } from "./doDiagramShared.js";

const DispersionFrozenDiagram = memo(function DispersionFrozenDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);

  return (
    <DoFigure
      width={640}
      height={632}
      label="Focus against wavelength for six models, as designed and with the phase surface's dispersion frozen: the frozen curves run several millimeters short in the blue, and a finer strip shows the as-designed residual of each"
      colors={c}
      title="paraxial focus relative to the d line (mm); below zero focuses short"
    >
      <line x1="150" y1="44" x2="166" y2="44" stroke={c.accent} strokeWidth="2" strokeLinecap="round" />
      <text x="172" y="48" fill={c.label}>
        as designed
      </text>
      <line x1="266.6" y1="44" x2="282.6" y2="44" stroke={c.warm} strokeWidth="2" strokeLinecap="round" />
      <text x="288.6" y="48" fill={c.label}>
        phase-surface dispersion frozen at d
      </text>
      <text x="58" y="94" fill={c.label}>
        AF-S 300mm f/4E PF
      </text>
      <line x1="58" y1="227" x2="228" y2="227" stroke={c.grid} strokeWidth="1" />
      <text x="51" y="231" fill={c.muted} fontSize="10.5" textAnchor="end">
        −8
      </text>
      <line x1="58" y1="187" x2="228" y2="187" stroke={c.grid} strokeWidth="1" />
      <text x="51" y="191" fill={c.muted} fontSize="10.5" textAnchor="end">
        −4
      </text>
      <line x1="58" y1="107" x2="228" y2="107" stroke={c.grid} strokeWidth="1" />
      <text x="51" y="111" fill={c.muted} fontSize="10.5" textAnchor="end">
        +4
      </text>
      <text x="51" y="151" fill={c.muted} fontSize="10.5" textAnchor="end">
        0
      </text>
      <line x1="58" y1="147" x2="228" y2="147" stroke={c.axis} strokeWidth="1" />
      <line x1="58" y1="102" x2="58" y2="232" stroke={c.axis} strokeWidth="1" />
      <path
        d="M69.87,158.8 L103.26,155.36 L170.59,147 L216.2,141.4"
        fill="none"
        stroke={c.warm}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="69.87" cy="158.8" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="103.26" cy="155.36" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="170.59" cy="147" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="216.2" cy="141.4" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <path
        d="M69.87,146.6 L103.26,147.17 L170.59,147 L216.2,147"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="69.87" cy="146.6" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="103.26" cy="147.17" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="170.59" cy="147" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="216.2" cy="147" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="66" y="115" fill={c.muted} fontSize="10.5">
        F–C frozen −1.40 mm
      </text>
      <text x="66" y="128" fill={c.muted} fontSize="10.5">
        designed −0.017 mm
      </text>
      <line x1="58" y1="302" x2="228" y2="302" stroke={c.grid} strokeWidth="1" />
      <text x="51" y="306" fill={c.muted} fontSize="10.5" textAnchor="end">
        −0.3
      </text>
      <line x1="58" y1="242" x2="228" y2="242" stroke={c.grid} strokeWidth="1" />
      <text x="51" y="246" fill={c.muted} fontSize="10.5" textAnchor="end">
        +0.3
      </text>
      <text x="51" y="276" fill={c.muted} fontSize="10.5" textAnchor="end">
        0
      </text>
      <line x1="58" y1="272" x2="228" y2="272" stroke={c.axis} strokeWidth="1" />
      <line x1="58" y1="242" x2="58" y2="302" stroke={c.axis} strokeWidth="1" />
      <path
        d="M69.87,268.04 L103.26,273.71 L170.59,272 L216.2,272.01"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="69.87" cy="268.04" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="103.26" cy="273.71" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="170.59" cy="272" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="216.2" cy="272.01" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="222" y="254" fill={c.muted} fontSize="10.5" textAnchor="end">
        span 57 µm
      </text>
      <line x1="69.87" y1="302" x2="69.87" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="69.87" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        g
      </text>
      <line x1="103.26" y1="302" x2="103.26" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="103.26" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        F
      </text>
      <line x1="170.59" y1="302" x2="170.59" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="170.59" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        d
      </text>
      <line x1="216.2" y1="302" x2="216.2" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="216.2" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        C
      </text>
      <text x="248" y="94" fill={c.label}>
        AF-S 500mm f/5.6E PF
      </text>
      <line x1="248" y1="227" x2="418" y2="227" stroke={c.grid} strokeWidth="1" />
      <line x1="248" y1="187" x2="418" y2="187" stroke={c.grid} strokeWidth="1" />
      <line x1="248" y1="107" x2="418" y2="107" stroke={c.grid} strokeWidth="1" />
      <line x1="248" y1="147" x2="418" y2="147" stroke={c.axis} strokeWidth="1" />
      <line x1="248" y1="102" x2="248" y2="232" stroke={c.axis} strokeWidth="1" />
      <path
        d="M259.87,181.61 L293.26,170.53 L360.59,147 L406.2,131.02"
        fill="none"
        stroke={c.warm}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="259.87" cy="181.61" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="293.26" cy="170.53" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="360.59" cy="147" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="406.2" cy="131.02" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <path
        d="M259.87,147.14 L293.26,147.27 L360.59,147 L406.2,147.25"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="259.87" cy="147.14" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="293.26" cy="147.27" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="360.59" cy="147" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="406.2" cy="147.25" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="256" y="115" fill={c.muted} fontSize="10.5">
        F–C frozen −3.95 mm
      </text>
      <text x="256" y="128" fill={c.muted} fontSize="10.5">
        designed −0.001 mm
      </text>
      <line x1="248" y1="302" x2="418" y2="302" stroke={c.grid} strokeWidth="1" />
      <line x1="248" y1="242" x2="418" y2="242" stroke={c.grid} strokeWidth="1" />
      <line x1="248" y1="272" x2="418" y2="272" stroke={c.axis} strokeWidth="1" />
      <line x1="248" y1="242" x2="248" y2="302" stroke={c.axis} strokeWidth="1" />
      <path
        d="M259.87,273.35 L293.26,274.67 L360.59,272 L406.2,274.53"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="259.87" cy="273.35" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="293.26" cy="274.67" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="360.59" cy="272" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="406.2" cy="274.53" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="412" y="254" fill={c.muted} fontSize="10.5" textAnchor="end">
        span 27 µm
      </text>
      <line x1="259.87" y1="302" x2="259.87" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="259.87" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        g
      </text>
      <line x1="293.26" y1="302" x2="293.26" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="293.26" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        F
      </text>
      <line x1="360.59" y1="302" x2="360.59" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="360.59" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        d
      </text>
      <line x1="406.2" y1="302" x2="406.2" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="406.2" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        C
      </text>
      <text x="438" y="94" fill={c.label}>
        Z 800mm f/6.3
      </text>
      <line x1="438" y1="227" x2="608" y2="227" stroke={c.grid} strokeWidth="1" />
      <line x1="438" y1="187" x2="608" y2="187" stroke={c.grid} strokeWidth="1" />
      <line x1="438" y1="107" x2="608" y2="107" stroke={c.grid} strokeWidth="1" />
      <line x1="438" y1="147" x2="608" y2="147" stroke={c.axis} strokeWidth="1" />
      <line x1="438" y1="102" x2="438" y2="232" stroke={c.axis} strokeWidth="1" />
      <path
        d="M449.87,187.11 L483.26,173.95 L550.59,147 L596.2,127.9"
        fill="none"
        stroke={c.warm}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="449.87" cy="187.11" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="483.26" cy="173.95" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="550.59" cy="147" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="596.2" cy="127.9" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <path
        d="M449.87,147.14 L483.26,146.74 L550.59,147 L596.2,147.19"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="449.87" cy="147.14" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="483.26" cy="146.74" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="550.59" cy="147" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="596.2" cy="147.19" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="446" y="115" fill={c.muted} fontSize="10.5">
        F–C frozen −4.60 mm
      </text>
      <text x="446" y="128" fill={c.muted} fontSize="10.5">
        designed +0.045 mm
      </text>
      <line x1="438" y1="302" x2="608" y2="302" stroke={c.grid} strokeWidth="1" />
      <line x1="438" y1="242" x2="608" y2="242" stroke={c.grid} strokeWidth="1" />
      <line x1="438" y1="272" x2="608" y2="272" stroke={c.axis} strokeWidth="1" />
      <line x1="438" y1="242" x2="438" y2="302" stroke={c.axis} strokeWidth="1" />
      <path
        d="M449.87,273.42 L483.26,269.37 L550.59,272 L596.2,273.86"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="449.87" cy="273.42" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="483.26" cy="269.37" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="550.59" cy="272" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="596.2" cy="273.86" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="602" y="254" fill={c.muted} fontSize="10.5" textAnchor="end">
        span 45 µm
      </text>
      <line x1="449.87" y1="302" x2="449.87" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="449.87" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        g
      </text>
      <line x1="483.26" y1="302" x2="483.26" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="483.26" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        F
      </text>
      <line x1="550.59" y1="302" x2="550.59" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="550.59" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        d
      </text>
      <line x1="596.2" y1="302" x2="596.2" y2="306" stroke={c.tick} strokeWidth="1" />
      <text x="596.2" y="318" fill={c.muted} fontSize="10.5" textAnchor="middle">
        C
      </text>
      <text x="58" y="344" fill={c.label}>
        EF 400mm f/4 DO
      </text>
      <line x1="58" y1="477" x2="228" y2="477" stroke={c.grid} strokeWidth="1" />
      <text x="51" y="481" fill={c.muted} fontSize="10.5" textAnchor="end">
        −8
      </text>
      <line x1="58" y1="437" x2="228" y2="437" stroke={c.grid} strokeWidth="1" />
      <text x="51" y="441" fill={c.muted} fontSize="10.5" textAnchor="end">
        −4
      </text>
      <line x1="58" y1="357" x2="228" y2="357" stroke={c.grid} strokeWidth="1" />
      <text x="51" y="361" fill={c.muted} fontSize="10.5" textAnchor="end">
        +4
      </text>
      <text x="51" y="401" fill={c.muted} fontSize="10.5" textAnchor="end">
        0
      </text>
      <line x1="58" y1="397" x2="228" y2="397" stroke={c.axis} strokeWidth="1" />
      <line x1="58" y1="352" x2="58" y2="482" stroke={c.axis} strokeWidth="1" />
      <path
        d="M69.87,428.1 L103.26,418.47 L170.59,397 L216.2,383.6"
        fill="none"
        stroke={c.warm}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="69.87" cy="428.1" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="103.26" cy="418.47" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="170.59" cy="397" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="216.2" cy="383.6" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <path
        d="M69.87,396.91 L103.26,397.51 L170.59,397 L216.2,397.98"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="69.87" cy="396.91" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="103.26" cy="397.51" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="170.59" cy="397" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="216.2" cy="397.98" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="66" y="365" fill={c.muted} fontSize="10.5">
        F–C frozen −3.49 mm
      </text>
      <text x="66" y="378" fill={c.muted} fontSize="10.5">
        designed +0.047 mm
      </text>
      <line x1="58" y1="552" x2="228" y2="552" stroke={c.grid} strokeWidth="1" />
      <text x="51" y="556" fill={c.muted} fontSize="10.5" textAnchor="end">
        −0.3
      </text>
      <line x1="58" y1="492" x2="228" y2="492" stroke={c.grid} strokeWidth="1" />
      <text x="51" y="496" fill={c.muted} fontSize="10.5" textAnchor="end">
        +0.3
      </text>
      <text x="51" y="526" fill={c.muted} fontSize="10.5" textAnchor="end">
        0
      </text>
      <line x1="58" y1="522" x2="228" y2="522" stroke={c.axis} strokeWidth="1" />
      <line x1="58" y1="492" x2="58" y2="552" stroke={c.axis} strokeWidth="1" />
      <path
        d="M69.87,521.06 L103.26,527.13 L170.59,522 L216.2,531.85"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="69.87" cy="521.06" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="103.26" cy="527.13" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="170.59" cy="522" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="216.2" cy="531.85" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="222" y="504" fill={c.muted} fontSize="10.5" textAnchor="end">
        span 108 µm
      </text>
      <line x1="69.87" y1="552" x2="69.87" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="69.87" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        g
      </text>
      <text x="69.87" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        436
      </text>
      <line x1="103.26" y1="552" x2="103.26" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="103.26" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        F
      </text>
      <text x="103.26" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        486
      </text>
      <line x1="170.59" y1="552" x2="170.59" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="170.59" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        d
      </text>
      <text x="170.59" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        588
      </text>
      <line x1="216.2" y1="552" x2="216.2" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="216.2" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        C
      </text>
      <text x="216.2" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        656
      </text>
      <text x="248" y="344" fill={c.label}>
        RF 600mm F11
      </text>
      <line x1="248" y1="477" x2="418" y2="477" stroke={c.grid} strokeWidth="1" />
      <line x1="248" y1="437" x2="418" y2="437" stroke={c.grid} strokeWidth="1" />
      <line x1="248" y1="357" x2="418" y2="357" stroke={c.grid} strokeWidth="1" />
      <line x1="248" y1="397" x2="418" y2="397" stroke={c.axis} strokeWidth="1" />
      <line x1="248" y1="352" x2="248" y2="482" stroke={c.axis} strokeWidth="1" />
      <path
        d="M259.87,463.76 L293.26,442.7 L360.59,397 L406.2,367.27"
        fill="none"
        stroke={c.warm}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="259.87" cy="463.76" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="293.26" cy="442.7" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="360.59" cy="397" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="406.2" cy="367.27" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <path
        d="M259.87,395.37 L293.26,396.45 L360.59,397 L406.2,399.77"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="259.87" cy="395.37" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="293.26" cy="396.45" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="360.59" cy="397" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="406.2" cy="399.77" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="256" y="365" fill={c.muted} fontSize="10.5">
        F–C frozen −7.54 mm
      </text>
      <text x="256" y="378" fill={c.muted} fontSize="10.5">
        designed +0.332 mm
      </text>
      <line x1="248" y1="552" x2="418" y2="552" stroke={c.grid} strokeWidth="1" />
      <line x1="248" y1="492" x2="418" y2="492" stroke={c.grid} strokeWidth="1" />
      <line x1="248" y1="522" x2="418" y2="522" stroke={c.axis} strokeWidth="1" />
      <line x1="248" y1="492" x2="248" y2="552" stroke={c.axis} strokeWidth="1" />
      <path
        d="M259.87,505.73 L293.26,516.48 L360.59,522 L406.2,549.71"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="259.87" cy="505.73" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="293.26" cy="516.48" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="360.59" cy="522" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="406.2" cy="549.71" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="412" y="504" fill={c.muted} fontSize="10.5" textAnchor="end">
        span 440 µm
      </text>
      <line x1="259.87" y1="552" x2="259.87" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="259.87" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        g
      </text>
      <text x="259.87" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        436
      </text>
      <line x1="293.26" y1="552" x2="293.26" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="293.26" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        F
      </text>
      <text x="293.26" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        486
      </text>
      <line x1="360.59" y1="552" x2="360.59" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="360.59" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        d
      </text>
      <text x="360.59" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        588
      </text>
      <line x1="406.2" y1="552" x2="406.2" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="406.2" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        C
      </text>
      <text x="406.2" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        656
      </text>
      <text x="438" y="344" fill={c.label}>
        RF 800mm F11
      </text>
      <line x1="438" y1="477" x2="608" y2="477" stroke={c.grid} strokeWidth="1" />
      <line x1="438" y1="437" x2="608" y2="437" stroke={c.grid} strokeWidth="1" />
      <line x1="438" y1="357" x2="608" y2="357" stroke={c.grid} strokeWidth="1" />
      <line x1="438" y1="397" x2="608" y2="397" stroke={c.axis} strokeWidth="1" />
      <line x1="438" y1="352" x2="438" y2="482" stroke={c.axis} strokeWidth="1" />
      <path
        d="M449.87,474.51 L483.26,449.33 L550.59,397 L596.2,362.32"
        fill="none"
        stroke={c.warm}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="449.87" cy="474.51" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="483.26" cy="449.33" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="550.59" cy="397" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="596.2" cy="362.32" r="4" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <path
        d="M449.87,399.09 L483.26,397.92 L550.59,397 L596.2,398.93"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="449.87" cy="399.09" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="483.26" cy="397.92" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="550.59" cy="397" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="596.2" cy="398.93" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="446" y="365" fill={c.muted} fontSize="10.5">
        F–C frozen −8.70 mm
      </text>
      <text x="446" y="378" fill={c.muted} fontSize="10.5">
        designed +0.101 mm
      </text>
      <line x1="438" y1="552" x2="608" y2="552" stroke={c.grid} strokeWidth="1" />
      <line x1="438" y1="492" x2="608" y2="492" stroke={c.grid} strokeWidth="1" />
      <line x1="438" y1="522" x2="608" y2="522" stroke={c.axis} strokeWidth="1" />
      <line x1="438" y1="492" x2="438" y2="552" stroke={c.axis} strokeWidth="1" />
      <path
        d="M449.87,542.88 L483.26,531.22 L550.59,522 L596.2,541.31"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="449.87" cy="542.88" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="483.26" cy="531.22" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="550.59" cy="522" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="596.2" cy="541.31" r="4" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="602" y="504" fill={c.muted} fontSize="10.5" textAnchor="end">
        span 209 µm
      </text>
      <line x1="449.87" y1="552" x2="449.87" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="449.87" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        g
      </text>
      <text x="449.87" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        436
      </text>
      <line x1="483.26" y1="552" x2="483.26" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="483.26" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        F
      </text>
      <text x="483.26" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        486
      </text>
      <line x1="550.59" y1="552" x2="550.59" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="550.59" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        d
      </text>
      <text x="550.59" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        588
      </text>
      <line x1="596.2" y1="552" x2="596.2" y2="556" stroke={c.tick} strokeWidth="1" />
      <text x="596.2" y="568" fill={c.muted} fontSize="10.5" textAnchor="middle">
        C
      </text>
      <text x="596.2" y="581" fill={c.muted} fontSize="10.5" textAnchor="middle">
        656
      </text>
      <text x="320" y="66" fill={c.muted} fontSize="10.5" textAnchor="middle">
        upper panels: one scale for all six · lower strips: as designed alone, scale ten times finer
      </text>
      <text x="320" y="606" fill={c.muted} fontSize="10.5" textAnchor="middle">
        wavelength (nm): the g, F, d, and C lines, the four at which the models are traced
      </text>
      <text x="320" y="620" fill={c.muted} fontSize="10.5" textAnchor="middle">
        line segments are guides between those four points; span is the largest minus the smallest focus
      </text>
    </DoFigure>
  );
});

export default DispersionFrozenDiagram;

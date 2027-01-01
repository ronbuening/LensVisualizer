// Figure 16 of the diffractive-optics series: what each element of the three Nikon models adds to the F-C and g-F
// focal differences, with the phase surface, ED elements and SR element distinguished.
//
// The marks below were computed for the article from the Surface & Stop catalog models and are
// kept as drawn; this component only supplies the theme colors.

import { memo } from "react";
import { DoFigure, doColors } from "./doDiagramShared.js";

const ChromaticContributionsDiagram = memo(function ChromaticContributionsDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);

  return (
    <DoFigure
      width={640}
      height={612}
      label="Element-by-element axial color terms for the three Nikon models: large glass terms of both signs, and a phase-surface term that equals their net"
      colors={c}
      title="what each element adds to the F–C and g–F focal differences (mm)"
    >
      <rect x="58" y="39" width="10" height="10" fill={c.warm} rx="2" />
      <text x="73" y="48" fill={c.label} fontSize="10.5">
        phase surface
      </text>
      <rect x="168.9" y="39" width="10" height="10" fill={c.accent} rx="2" />
      <text x="183.9" y="48" fill={c.label} fontSize="10.5">
        ED element
      </text>
      <rect x="260.9" y="39" width="10" height="10" fill={c.violet} rx="2" />
      <text x="275.9" y="48" fill={c.label} fontSize="10.5">
        SR element
      </text>
      <rect x="352.9" y="39" width="10" height="10" fill={c.other} rx="2" />
      <text x="367.9" y="48" fill={c.label} fontSize="10.5">
        other glass, resin layers
      </text>
      <rect x="58" y="57" width="10" height="10" fill={c.label} rx="2" />
      <text x="73" y="66" fill={c.label} fontSize="10.5">
        left bar of each pair, filled: F–C
      </text>
      <rect x="301.9" y="57.7" width="8.6" height="8.6" fill={c.bg} rx="1.5" stroke={c.label} strokeWidth="1.4" />
      <text x="316.2" y="66" fill={c.label} fontSize="10.5">
        right bar, outlined: g–F
      </text>
      <text x="58" y="94" fill={c.label}>
        AF-S 300mm f/4E PF
      </text>
      <text x="624" y="94" fill={c.muted} fontSize="10.5" textAnchor="end">
        F–C: glass −1.40, phase surface +1.38, net −0.017 mm
      </text>
      <text x="624" y="107" fill={c.muted} fontSize="10.5" textAnchor="end">
        g–F: glass −0.35, phase surface +0.41, net +0.057 mm
      </text>
      <line x1="58" y1="200" x2="624" y2="200" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="203.5" fill={c.muted} fontSize="10.5" textAnchor="end">
        −10
      </text>
      <line x1="58" y1="178" x2="624" y2="178" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="181.5" fill={c.muted} fontSize="10.5" textAnchor="end">
        −5
      </text>
      <text x="52" y="159.5" fill={c.muted} fontSize="10.5" textAnchor="end">
        0
      </text>
      <line x1="58" y1="134" x2="624" y2="134" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="137.5" fill={c.muted} fontSize="10.5" textAnchor="end">
        +5
      </text>
      <line x1="58" y1="112" x2="624" y2="112" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="115.5" fill={c.muted} fontSize="10.5" textAnchor="end">
        +10
      </text>
      <path
        d="M63.89,156 L63.89,174.13 Q63.89,177.13 66.89,177.13 L68.89,177.13 Q71.89,177.13 71.89,174.13 L71.89,156 Z"
        fill={c.other}
      />
      <path
        d="M74.59,156 L74.59,163.49 Q74.59,166.49 77.59,166.49 L78.19,166.49 Q81.19,166.49 81.19,163.49 L81.19,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="76.39" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 76.39 206)">
        L11
      </text>
      <path
        d="M93.68,156 L93.68,182.68 Q93.68,185.68 96.68,185.68 L98.68,185.68 Q101.68,185.68 101.68,182.68 L101.68,156 Z"
        fill={c.accent}
      />
      <path
        d="M104.38,156 L104.38,168.28 Q104.38,171.28 107.38,171.28 L107.98,171.28 Q110.98,171.28 110.98,168.28 L110.98,156"
        fill={c.bg}
        stroke={c.accent}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="106.18" y="206" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 106.18 206)">
        L12
      </text>
      <path
        d="M123.47,156 L123.47,130.84 Q123.47,127.84 126.47,127.84 L128.47,127.84 Q131.47,127.84 131.47,130.84 L131.47,156 Z"
        fill={c.other}
      />
      <path
        d="M134.17,156 L134.17,143.48 Q134.17,140.48 137.17,140.48 L137.77,140.48 Q140.77,140.48 140.77,143.48 L140.77,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="135.97" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 135.97 206)">
        L13
      </text>
      <path
        d="M153.26,156 L153.26,162.27 Q153.26,165.27 156.26,165.27 L158.26,165.27 Q161.26,165.27 161.26,162.27 L161.26,156 Z"
        fill={c.other}
      />
      <path
        d="M163.96,156 L163.96,157.26 Q163.96,160.26 166.96,160.26 L167.56,160.26 Q170.56,160.26 170.56,157.26 L170.56,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="165.76" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 165.76 206)">
        L14
      </text>
      <path
        d="M183.05,156 L183.05,156 Q183.05,156.07 183.12,156.07 L190.98,156.07 Q191.05,156.07 191.05,156 L191.05,156 Z"
        fill={c.other}
      />
      <text x="195.55" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 195.55 206)">
        DOE-R1
      </text>
      <path
        d="M212.84,156 L212.84,152.92 Q212.84,149.92 215.84,149.92 L217.84,149.92 Q220.84,149.92 220.84,152.92 L220.84,156 Z"
        fill={c.warm}
      />
      <path
        d="M223.54,156 L223.54,156 Q223.54,154.91 224.64,154.91 L229.05,154.91 Q230.14,154.91 230.14,156 L230.14,156"
        fill={c.bg}
        stroke={c.warm}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="225.34" y="206" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 225.34 206)">
        phase
      </text>
      <path
        d="M242.63,156 L242.63,156 Q242.63,156.07 242.71,156.07 L250.56,156.07 Q250.63,156.07 250.63,156 L250.63,156 Z"
        fill={c.other}
      />
      <text x="255.13" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 255.13 206)">
        DOE-R2
      </text>
      <path
        d="M272.42,156 L272.42,119.93 Q272.42,116.93 275.42,116.93 L277.42,116.93 Q280.42,116.93 280.42,119.93 L280.42,156 Z"
        fill={c.other}
      />
      <path
        d="M283.12,156 L283.12,137.14 Q283.12,134.14 286.12,134.14 L286.72,134.14 Q289.72,134.14 289.72,137.14 L289.72,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="284.92" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 284.92 206)">
        L15
      </text>
      <path
        d="M302.21,156 L302.21,174.16 Q302.21,177.16 305.21,177.16 L307.21,177.16 Q310.21,177.16 310.21,174.16 L310.21,156 Z"
        fill={c.other}
      />
      <path
        d="M312.91,156 L312.91,163.41 Q312.91,166.41 315.91,166.41 L316.51,166.41 Q319.51,166.41 319.51,163.41 L319.51,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="314.71" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 314.71 206)">
        L16
      </text>
      <path
        d="M332,156 L332,164.96 Q332,167.96 335,167.96 L337,167.96 Q340,167.96 340,164.96 L340,156 Z"
        fill={c.other}
      />
      <path
        d="M342.7,156 L342.7,159.27 Q342.7,162.27 345.7,162.27 L346.3,162.27 Q349.3,162.27 349.3,159.27 L349.3,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="344.5" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 344.5 206)">
        L21
      </text>
      <path
        d="M361.79,156 L361.79,138.2 Q361.79,135.2 364.79,135.2 L366.79,135.2 Q369.79,135.2 369.79,138.2 L369.79,156 Z"
        fill={c.other}
      />
      <path
        d="M372.49,156 L372.49,148.51 Q372.49,145.51 375.49,145.51 L376.09,145.51 Q379.09,145.51 379.09,148.51 L379.09,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="374.29" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 374.29 206)">
        L22
      </text>
      <path
        d="M391.58,156 L391.58,144.94 Q391.58,141.94 394.58,141.94 L396.58,141.94 Q399.58,141.94 399.58,144.94 L399.58,156 Z"
        fill={c.other}
      />
      <path
        d="M402.28,156 L402.28,151.58 Q402.28,148.58 405.28,148.58 L405.88,148.58 Q408.88,148.58 408.88,151.58 L408.88,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="404.08" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 404.08 206)">
        L23
      </text>
      <path
        d="M421.37,156 L421.37,165.27 Q421.37,168.27 424.37,168.27 L426.37,168.27 Q429.37,168.27 429.37,165.27 L429.37,156 Z"
        fill={c.other}
      />
      <path
        d="M432.07,156 L432.07,159.32 Q432.07,162.32 435.07,162.32 L435.67,162.32 Q438.67,162.32 438.67,159.32 L438.67,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="433.87" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 433.87 206)">
        L24
      </text>
      <path
        d="M451.16,156 L451.16,166.54 Q451.16,169.54 454.16,169.54 L456.16,169.54 Q459.16,169.54 459.16,166.54 L459.16,156 Z"
        fill={c.other}
      />
      <path
        d="M461.86,156 L461.86,160.48 Q461.86,163.48 464.86,163.48 L465.46,163.48 Q468.46,163.48 468.46,160.48 L468.46,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="463.66" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 463.66 206)">
        L25
      </text>
      <path
        d="M480.95,156 L480.95,148.18 Q480.95,145.18 483.95,145.18 L485.95,145.18 Q488.95,145.18 488.95,148.18 L488.95,156 Z"
        fill={c.other}
      />
      <path
        d="M491.65,156 L491.65,153.84 Q491.65,150.84 494.65,150.84 L495.25,150.84 Q498.25,150.84 498.25,153.84 L498.25,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="493.45" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 493.45 206)">
        L26
      </text>
      <path
        d="M510.74,156 L510.74,154.01 Q510.74,151.01 513.74,151.01 L515.74,151.01 Q518.74,151.01 518.74,154.01 L518.74,156 Z"
        fill={c.other}
      />
      <path
        d="M521.44,156 L521.44,156 Q521.44,154 523.44,154 L526.03,154 Q528.04,154 528.04,156 L528.04,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="523.24" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 523.24 206)">
        L27
      </text>
      <path
        d="M540.53,156 L540.53,158.94 Q540.53,161.94 543.53,161.94 L545.53,161.94 Q548.53,161.94 548.53,158.94 L548.53,156 Z"
        fill={c.other}
      />
      <path
        d="M551.23,156 L551.23,156 Q551.23,158.66 553.89,158.66 L555.16,158.66 Q557.83,158.66 557.83,156 L557.83,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="553.03" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 553.03 206)">
        L28
      </text>
      <path
        d="M570.32,156 L570.32,155.28 Q570.32,152.28 573.32,152.28 L575.32,152.28 Q578.32,152.28 578.32,155.28 L578.32,156 Z"
        fill={c.other}
      />
      <path
        d="M581.02,156 L581.02,156 Q581.02,154.64 582.38,154.64 L586.25,154.64 Q587.62,154.64 587.62,156 L587.62,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="582.82" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 582.82 206)">
        L29
      </text>
      <path
        d="M600.11,156 L600.11,156 Q600.11,158.68 602.78,158.68 L605.43,158.68 Q608.11,158.68 608.11,156 L608.11,156 Z"
        fill={c.other}
      />
      <path
        d="M610.81,156 L610.81,156 Q610.81,156.72 611.52,156.72 L616.69,156.72 Q617.41,156.72 617.41,156 L617.41,156"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="612.61" y="206" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 612.61 206)">
        L30
      </text>
      <line x1="58" y1="156" x2="624" y2="156" stroke={c.axis} strokeWidth="1" />
      <text x="58" y="266" fill={c.label}>
        AF-S 500mm f/5.6E PF
      </text>
      <text x="624" y="266" fill={c.muted} fontSize="10.5" textAnchor="end">
        F–C: glass −3.97, phase surface +3.97, net −0.001 mm
      </text>
      <text x="624" y="279" fill={c.muted} fontSize="10.5" textAnchor="end">
        g–F: glass −1.16, phase surface +1.17, net +0.013 mm
      </text>
      <line x1="58" y1="372" x2="624" y2="372" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="375.5" fill={c.muted} fontSize="10.5" textAnchor="end">
        −20
      </text>
      <line x1="58" y1="354.4" x2="624" y2="354.4" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="357.9" fill={c.muted} fontSize="10.5" textAnchor="end">
        −10
      </text>
      <text x="52" y="340.3" fill={c.muted} fontSize="10.5" textAnchor="end">
        0
      </text>
      <line x1="58" y1="319.2" x2="624" y2="319.2" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="322.7" fill={c.muted} fontSize="10.5" textAnchor="end">
        +10
      </text>
      <line x1="58" y1="301.6" x2="624" y2="301.6" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="305.1" fill={c.muted} fontSize="10.5" textAnchor="end">
        +20
      </text>
      <line x1="58" y1="284" x2="624" y2="284" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="287.5" fill={c.muted} fontSize="10.5" textAnchor="end">
        +30
      </text>
      <path
        d="M61.86,336.8 L61.86,355.32 Q61.86,358.32 64.86,358.32 L66.86,358.32 Q69.86,358.32 69.86,355.32 L69.86,336.8 Z"
        fill={c.other}
      />
      <path
        d="M72.56,336.8 L72.56,344.48 Q72.56,347.48 75.56,347.48 L76.16,347.48 Q79.16,347.48 79.16,344.48 L79.16,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="74.36" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 74.36 378)">
        L11
      </text>
      <path
        d="M87.59,336.8 L87.59,361.49 Q87.59,364.49 90.59,364.49 L92.59,364.49 Q95.59,364.49 95.59,361.49 L95.59,336.8 Z"
        fill={c.other}
      />
      <path
        d="M98.29,336.8 L98.29,347.74 Q98.29,350.74 101.29,350.74 L101.89,350.74 Q104.89,350.74 104.89,347.74 L104.89,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="100.09" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 100.09 378)">
        L12
      </text>
      <path
        d="M113.32,336.8 L113.32,300.43 Q113.32,297.43 116.32,297.43 L118.32,297.43 Q121.32,297.43 121.32,300.43 L121.32,336.8 Z"
        fill={c.other}
      />
      <path
        d="M124.02,336.8 L124.02,318.33 Q124.02,315.33 127.02,315.33 L127.62,315.33 Q130.62,315.33 130.62,318.33 L130.62,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="125.82" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 125.82 378)">
        L13
      </text>
      <path
        d="M139.05,336.8 L139.05,348.03 Q139.05,351.03 142.05,351.03 L144.05,351.03 Q147.05,351.03 147.05,348.03 L147.05,336.8 Z"
        fill={c.other}
      />
      <path
        d="M149.75,336.8 L149.75,340.71 Q149.75,343.71 152.75,343.71 L153.35,343.71 Q156.35,343.71 156.35,340.71 L156.35,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="151.55" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 151.55 378)">
        L14
      </text>
      <text x="177.27" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 177.27 378)">
        GDa
      </text>
      <path
        d="M190.5,336.8 L190.5,332.81 Q190.5,329.81 193.5,329.81 L195.5,329.81 Q198.5,329.81 198.5,332.81 L198.5,336.8 Z"
        fill={c.warm}
      />
      <path
        d="M201.2,336.8 L201.2,336.8 Q201.2,335.44 202.56,335.44 L206.44,335.44 Q207.8,335.44 207.8,336.8 L207.8,336.8"
        fill={c.bg}
        stroke={c.warm}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="203" y="378" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 203 378)">
        phase
      </text>
      <text x="228.73" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 228.73 378)">
        GDb
      </text>
      <path
        d="M241.95,336.8 L241.95,305.2 Q241.95,302.2 244.95,302.2 L246.95,302.2 Q249.95,302.2 249.95,305.2 L249.95,336.8 Z"
        fill={c.other}
      />
      <path
        d="M252.65,336.8 L252.65,321 Q252.65,318 255.65,318 L256.25,318 Q259.25,318 259.25,321 L259.25,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="254.45" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 254.45 378)">
        L15
      </text>
      <path
        d="M267.68,336.8 L267.68,352.48 Q267.68,355.48 270.68,355.48 L272.68,355.48 Q275.68,355.48 275.68,352.48 L275.68,336.8 Z"
        fill={c.other}
      />
      <path
        d="M278.38,336.8 L278.38,342.93 Q278.38,345.93 281.38,345.93 L281.98,345.93 Q284.98,345.93 284.98,342.93 L284.98,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="280.18" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 280.18 378)">
        L16
      </text>
      <path
        d="M293.41,336.8 L293.41,344.68 Q293.41,347.68 296.41,347.68 L298.41,347.68 Q301.41,347.68 301.41,344.68 L301.41,336.8 Z"
        fill={c.other}
      />
      <path
        d="M304.11,336.8 L304.11,339.52 Q304.11,342.52 307.11,342.52 L307.71,342.52 Q310.71,342.52 310.71,339.52 L310.71,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="305.91" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 305.91 378)">
        L21
      </text>
      <path
        d="M319.14,336.8 L319.14,324.22 Q319.14,321.22 322.14,321.22 L324.14,321.22 Q327.14,321.22 327.14,324.22 L327.14,336.8 Z"
        fill={c.other}
      />
      <path
        d="M329.84,336.8 L329.84,331.93 Q329.84,328.93 332.84,328.93 L333.44,328.93 Q336.44,328.93 336.44,331.93 L336.44,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="331.64" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 331.64 378)">
        L22
      </text>
      <path
        d="M344.86,336.8 L344.86,326.3 Q344.86,323.3 347.86,323.3 L349.86,323.3 Q352.86,323.3 352.86,326.3 L352.86,336.8 Z"
        fill={c.other}
      />
      <path
        d="M355.56,336.8 L355.56,332.98 Q355.56,329.98 358.56,329.98 L359.16,329.98 Q362.16,329.98 362.16,332.98 L362.16,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="357.36" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 357.36 378)">
        L31
      </text>
      <path
        d="M370.59,336.8 L370.59,343.01 Q370.59,346.01 373.59,346.01 L375.59,346.01 Q378.59,346.01 378.59,343.01 L378.59,336.8 Z"
        fill={c.other}
      />
      <path
        d="M381.29,336.8 L381.29,338.13 Q381.29,341.13 384.29,341.13 L384.89,341.13 Q387.89,341.13 387.89,338.13 L387.89,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="383.09" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 383.09 378)">
        L32
      </text>
      <path
        d="M396.32,336.8 L396.32,344.94 Q396.32,347.94 399.32,347.94 L401.32,347.94 Q404.32,347.94 404.32,344.94 L404.32,336.8 Z"
        fill={c.other}
      />
      <path
        d="M407.02,336.8 L407.02,339.69 Q407.02,342.69 410.02,342.69 L410.62,342.69 Q413.62,342.69 413.62,339.69 L413.62,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="408.82" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 408.82 378)">
        L33
      </text>
      <path
        d="M422.05,336.8 L422.05,334.81 Q422.05,331.81 425.05,331.81 L427.05,331.81 Q430.05,331.81 430.05,334.81 L430.05,336.8 Z"
        fill={c.accent}
      />
      <path
        d="M432.75,336.8 L432.75,336.8 Q432.75,334.79 434.75,334.79 L437.34,334.79 Q439.35,334.79 439.35,336.8 L439.35,336.8"
        fill={c.bg}
        stroke={c.accent}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="434.55" y="378" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 434.55 378)">
        L34
      </text>
      <path
        d="M447.77,336.8 L447.77,335.53 Q447.77,332.53 450.77,332.53 L452.77,332.53 Q455.77,332.53 455.77,335.53 L455.77,336.8 Z"
        fill={c.accent}
      />
      <path
        d="M458.47,336.8 L458.47,336.8 Q458.47,335.16 460.11,335.16 L463.44,335.16 Q465.07,335.16 465.07,336.8 L465.07,336.8"
        fill={c.bg}
        stroke={c.accent}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="460.27" y="378" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 460.27 378)">
        L35
      </text>
      <path
        d="M473.5,336.8 L473.5,347.7 Q473.5,350.7 476.5,350.7 L478.5,350.7 Q481.5,350.7 481.5,347.7 L481.5,336.8 Z"
        fill={c.other}
      />
      <path
        d="M484.2,336.8 L484.2,341.2 Q484.2,344.2 487.2,344.2 L487.8,344.2 Q490.8,344.2 490.8,341.2 L490.8,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="486" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 486 378)">
        L36
      </text>
      <path
        d="M499.23,336.8 L499.23,336.71 Q499.23,333.71 502.23,333.71 L504.23,333.71 Q507.23,333.71 507.23,336.71 L507.23,336.8 Z"
        fill={c.accent}
      />
      <path
        d="M509.93,336.8 L509.93,336.8 Q509.93,335.82 510.91,335.82 L515.55,335.82 Q516.53,335.82 516.53,336.8 L516.53,336.8"
        fill={c.bg}
        stroke={c.accent}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="511.73" y="378" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 511.73 378)">
        L37
      </text>
      <path
        d="M524.95,336.8 L524.95,331.99 Q524.95,328.99 527.95,328.99 L529.95,328.99 Q532.95,328.99 532.95,331.99 L532.95,336.8 Z"
        fill={c.other}
      />
      <path
        d="M535.65,336.8 L535.65,336.14 Q535.65,333.14 538.65,333.14 L539.25,333.14 Q542.25,333.14 542.25,336.14 L542.25,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="537.45" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 537.45 378)">
        L38
      </text>
      <path
        d="M550.68,336.8 L550.68,338.25 Q550.68,341.25 553.68,341.25 L555.68,341.25 Q558.68,341.25 558.68,338.25 L558.68,336.8 Z"
        fill={c.other}
      />
      <path
        d="M561.38,336.8 L561.38,336.8 Q561.38,338.62 563.2,338.62 L566.17,338.62 Q567.98,338.62 567.98,336.8 L567.98,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="563.18" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 563.18 378)">
        L39
      </text>
      <path
        d="M576.41,336.8 L576.41,339.28 Q576.41,342.28 579.41,342.28 L581.41,342.28 Q584.41,342.28 584.41,339.28 L584.41,336.8 Z"
        fill={c.other}
      />
      <path
        d="M587.11,336.8 L587.11,336.8 Q587.11,339.25 589.56,339.25 L591.25,339.25 Q593.71,339.25 593.71,336.8 L593.71,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="588.91" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 588.91 378)">
        L310
      </text>
      <path
        d="M602.14,336.8 L602.14,332.75 Q602.14,329.75 605.14,329.75 L607.14,329.75 Q610.14,329.75 610.14,332.75 L610.14,336.8 Z"
        fill={c.other}
      />
      <path
        d="M612.84,336.8 L612.84,336.07 Q612.84,333.07 615.84,333.07 L616.44,333.07 Q619.44,333.07 619.44,336.07 L619.44,336.8"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="614.64" y="378" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 614.64 378)">
        L311
      </text>
      <line x1="58" y1="336.8" x2="624" y2="336.8" stroke={c.axis} strokeWidth="1" />
      <text x="58" y="438" fill={c.label}>
        Z 800mm f/6.3
      </text>
      <text x="624" y="438" fill={c.muted} fontSize="10.5" textAnchor="end">
        F–C: glass −4.64, phase surface +4.68, net +0.045 mm
      </text>
      <text x="624" y="451" fill={c.muted} fontSize="10.5" textAnchor="end">
        g–F: glass −1.40, phase surface +1.36, net −0.040 mm
      </text>
      <line x1="58" y1="544" x2="624" y2="544" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="547.5" fill={c.muted} fontSize="10.5" textAnchor="end">
        −40
      </text>
      <text x="52" y="518.17" fill={c.muted} fontSize="10.5" textAnchor="end">
        0
      </text>
      <line x1="58" y1="485.33" x2="624" y2="485.33" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="488.83" fill={c.muted} fontSize="10.5" textAnchor="end">
        +40
      </text>
      <line x1="58" y1="456" x2="624" y2="456" stroke={c.grid} strokeWidth="1" />
      <text x="52" y="459.5" fill={c.muted} fontSize="10.5" textAnchor="end">
        +80
      </text>
      <path
        d="M60.32,514.67 L60.32,519.91 Q60.32,522.91 63.32,522.91 L65.32,522.91 Q68.32,522.91 68.32,519.91 L68.32,514.67 Z"
        fill={c.other}
      />
      <path
        d="M71.02,514.67 L71.02,515.33 Q71.02,518.33 74.02,518.33 L74.62,518.33 Q77.62,518.33 77.62,515.33 L77.62,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="72.82" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 72.82 550)">
        L11
      </text>
      <path
        d="M82.96,514.67 L82.96,527.62 Q82.96,530.62 85.96,530.62 L87.96,530.62 Q90.96,530.62 90.96,527.62 L90.96,514.67 Z"
        fill={c.other}
      />
      <path
        d="M93.66,514.67 L93.66,519.41 Q93.66,522.41 96.66,522.41 L97.26,522.41 Q100.26,522.41 100.26,519.41 L100.26,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="95.46" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 95.46 550)">
        L12
      </text>
      <path
        d="M105.6,514.67 L105.6,515.02 Q105.6,518.02 108.6,518.02 L110.6,518.02 Q113.6,518.02 113.6,515.02 L113.6,514.67 Z"
        fill={c.other}
      />
      <path
        d="M116.3,514.67 L116.3,514.67 Q116.3,515.74 117.37,515.74 L121.83,515.74 Q122.9,515.74 122.9,514.67 L122.9,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="118.1" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 118.1 550)">
        L13
      </text>
      <text x="140.74" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 140.74 550)">
        Epf-A
      </text>
      <path
        d="M150.88,514.67 L150.88,514.23 Q150.88,511.23 153.88,511.23 L155.88,511.23 Q158.88,511.23 158.88,514.23 L158.88,514.67 Z"
        fill={c.warm}
      />
      <path
        d="M161.58,514.67 L161.58,514.67 Q161.58,514.17 162.08,514.17 L167.68,514.17 Q168.18,514.17 168.18,514.67 L168.18,514.67"
        fill={c.bg}
        stroke={c.warm}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="163.38" y="550" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 163.38 550)">
        phase
      </text>
      <text x="186.02" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 186.02 550)">
        Epf-B
      </text>
      <path
        d="M196.16,514.67 L196.16,521.21 Q196.16,524.21 199.16,524.21 L201.16,524.21 Q204.16,524.21 204.16,521.21 L204.16,514.67 Z"
        fill={c.other}
      />
      <path
        d="M206.86,514.67 L206.86,515.92 Q206.86,518.92 209.86,518.92 L210.46,518.92 Q213.46,518.92 213.46,515.92 L213.46,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="208.66" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 208.66 550)">
        L14
      </text>
      <path
        d="M218.8,514.67 L218.8,467.41 Q218.8,464.41 221.8,464.41 L223.8,464.41 Q226.8,464.41 226.8,467.41 L226.8,514.67 Z"
        fill={c.other}
      />
      <path
        d="M229.5,514.67 L229.5,489.01 Q229.5,486.01 232.5,486.01 L233.1,486.01 Q236.1,486.01 236.1,489.01 L236.1,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="231.3" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 231.3 550)">
        L15
      </text>
      <path
        d="M241.44,514.67 L241.44,521.11 Q241.44,524.11 244.44,524.11 L246.44,524.11 Q249.44,524.11 249.44,521.11 L249.44,514.67 Z"
        fill={c.accent}
      />
      <path
        d="M252.14,514.67 L252.14,515.97 Q252.14,518.97 255.14,518.97 L255.74,518.97 Q258.74,518.97 258.74,515.97 L258.74,514.67"
        fill={c.bg}
        stroke={c.accent}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="253.94" y="550" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 253.94 550)">
        L16
      </text>
      <path
        d="M264.08,514.67 L264.08,498.41 Q264.08,495.41 267.08,495.41 L269.08,495.41 Q272.08,495.41 272.08,498.41 L272.08,514.67 Z"
        fill={c.other}
      />
      <path
        d="M274.78,514.67 L274.78,507.44 Q274.78,504.44 277.78,504.44 L278.38,504.44 Q281.38,504.44 281.38,507.44 L281.38,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="276.58" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 276.58 550)">
        L17
      </text>
      <path
        d="M286.72,514.67 L286.72,540.32 Q286.72,543.32 289.72,543.32 L291.72,543.32 Q294.72,543.32 294.72,540.32 L294.72,514.67 Z"
        fill={c.violet}
      />
      <path
        d="M297.42,514.67 L297.42,528.85 Q297.42,531.85 300.42,531.85 L301.02,531.85 Q304.02,531.85 304.02,528.85 L304.02,514.67"
        fill={c.bg}
        stroke={c.violet}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="299.22" y="550" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 299.22 550)">
        L18
      </text>
      <path
        d="M309.36,514.67 L309.36,514.46 Q309.36,511.46 312.36,511.46 L314.36,511.46 Q317.36,511.46 317.36,514.46 L317.36,514.67 Z"
        fill={c.other}
      />
      <path
        d="M320.06,514.67 L320.06,514.67 Q320.06,513.69 321.04,513.69 L325.68,513.69 Q326.66,513.69 326.66,514.67 L326.66,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="321.86" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 321.86 550)">
        L21
      </text>
      <path
        d="M332,514.67 L332,508.55 Q332,505.55 335,505.55 L337,505.55 Q340,505.55 340,508.55 L340,514.67 Z"
        fill={c.other}
      />
      <path
        d="M342.7,514.67 L342.7,512.94 Q342.7,509.94 345.7,509.94 L346.3,509.94 Q349.3,509.94 349.3,512.94 L349.3,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="344.5" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 344.5 550)">
        L31
      </text>
      <path
        d="M354.64,514.67 L354.64,519.46 Q354.64,522.46 357.64,522.46 L359.64,522.46 Q362.64,522.46 362.64,519.46 L362.64,514.67 Z"
        fill={c.other}
      />
      <path
        d="M365.34,514.67 L365.34,515.53 Q365.34,518.53 368.34,518.53 L368.94,518.53 Q371.94,518.53 371.94,515.53 L371.94,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="367.14" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 367.14 550)">
        L32
      </text>
      <path
        d="M377.28,514.67 L377.28,514.18 Q377.28,511.18 380.28,511.18 L382.28,511.18 Q385.28,511.18 385.28,514.18 L385.28,514.67 Z"
        fill={c.other}
      />
      <path
        d="M387.98,514.67 L387.98,514.67 Q387.98,513.45 389.2,513.45 L393.36,513.45 Q394.58,513.45 394.58,514.67 L394.58,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="389.78" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 389.78 550)">
        L33
      </text>
      <path
        d="M399.92,514.67 L399.92,514.45 Q399.92,511.45 402.92,511.45 L404.92,511.45 Q407.92,511.45 407.92,514.45 L407.92,514.67 Z"
        fill={c.accent}
      />
      <path
        d="M410.62,514.67 L410.62,514.67 Q410.62,513.58 411.71,513.58 L416.13,513.58 Q417.22,513.58 417.22,514.67 L417.22,514.67"
        fill={c.bg}
        stroke={c.accent}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="412.42" y="550" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 412.42 550)">
        L34
      </text>
      <path
        d="M422.56,514.67 L422.56,517.59 Q422.56,520.59 425.56,520.59 L427.56,520.59 Q430.56,520.59 430.56,517.59 L430.56,514.67 Z"
        fill={c.other}
      />
      <path
        d="M433.26,514.67 L433.26,514.67 Q433.26,517.56 436.15,517.56 L436.97,517.56 Q439.86,517.56 439.86,514.67 L439.86,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="435.06" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 435.06 550)">
        L35
      </text>
      <path
        d="M445.2,514.67 L445.2,518.38 Q445.2,521.38 448.2,521.38 L450.2,521.38 Q453.2,521.38 453.2,518.38 L453.2,514.67 Z"
        fill={c.other}
      />
      <path
        d="M455.9,514.67 L455.9,514.76 Q455.9,517.76 458.9,517.76 L459.5,517.76 Q462.5,517.76 462.5,514.76 L462.5,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="457.7" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 457.7 550)">
        L36
      </text>
      <path
        d="M467.84,514.67 L467.84,514.67 Q467.84,512.66 469.84,512.66 L473.84,512.66 Q475.84,512.66 475.84,514.67 L475.84,514.67 Z"
        fill={c.accent}
      />
      <path
        d="M478.54,514.67 L478.54,514.67 Q478.54,514.12 479.09,514.12 L484.59,514.12 Q485.14,514.12 485.14,514.67 L485.14,514.67"
        fill={c.bg}
        stroke={c.accent}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="480.34" y="550" fill={c.label} fontSize="10.5" textAnchor="end" transform="rotate(-90 480.34 550)">
        L37
      </text>
      <path
        d="M490.48,514.67 L490.48,509.44 Q490.48,506.44 493.48,506.44 L495.48,506.44 Q498.48,506.44 498.48,509.44 L498.48,514.67 Z"
        fill={c.other}
      />
      <path
        d="M501.18,514.67 L501.18,513.5 Q501.18,510.5 504.18,510.5 L504.78,510.5 Q507.78,510.5 507.78,513.5 L507.78,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="502.98" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 502.98 550)">
        L38
      </text>
      <path
        d="M513.12,514.67 L513.12,517.11 Q513.12,520.11 516.12,520.11 L518.12,520.11 Q521.12,520.11 521.12,517.11 L521.12,514.67 Z"
        fill={c.other}
      />
      <path
        d="M523.82,514.67 L523.82,514.67 Q523.82,517.17 526.32,517.17 L527.92,517.17 Q530.42,517.17 530.42,514.67 L530.42,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="525.62" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 525.62 550)">
        L39
      </text>
      <path
        d="M535.76,514.67 L535.76,517.42 Q535.76,520.42 538.76,520.42 L540.76,520.42 Q543.76,520.42 543.76,517.42 L543.76,514.67 Z"
        fill={c.other}
      />
      <path
        d="M546.46,514.67 L546.46,514.67 Q546.46,517.38 549.17,517.38 L550.35,517.38 Q553.06,517.38 553.06,514.67 L553.06,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="548.26" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 548.26 550)">
        L310
      </text>
      <path
        d="M558.4,514.67 L558.4,512.82 Q558.4,509.82 561.4,509.82 L563.4,509.82 Q566.4,509.82 566.4,512.82 L566.4,514.67 Z"
        fill={c.other}
      />
      <path
        d="M569.1,514.67 L569.1,514.67 Q569.1,512.68 571.09,512.68 L573.71,512.68 Q575.7,512.68 575.7,514.67 L575.7,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="570.9" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 570.9 550)">
        L311
      </text>
      <path
        d="M581.04,514.67 L581.04,519.41 Q581.04,522.41 584.04,522.41 L586.04,522.41 Q589.04,522.41 589.04,519.41 L589.04,514.67 Z"
        fill={c.other}
      />
      <path
        d="M591.74,514.67 L591.74,515.69 Q591.74,518.69 594.74,518.69 L595.34,518.69 Q598.34,518.69 598.34,515.69 L598.34,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="593.54" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 593.54 550)">
        L312
      </text>
      <path
        d="M603.68,514.67 L603.68,510.11 Q603.68,507.11 606.68,507.11 L608.68,507.11 Q611.68,507.11 611.68,510.11 L611.68,514.67 Z"
        fill={c.other}
      />
      <path
        d="M614.38,514.67 L614.38,513.42 Q614.38,510.42 617.38,510.42 L617.98,510.42 Q620.98,510.42 620.98,513.42 L620.98,514.67"
        fill={c.bg}
        stroke={c.other}
        strokeWidth="1.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <text x="616.18" y="550" fill={c.muted} fontSize="10.5" textAnchor="end" transform="rotate(-90 616.18 550)">
        L313
      </text>
      <line x1="58" y1="514.67" x2="624" y2="514.67" stroke={c.axis} strokeWidth="1" />
      <text x="320" y="600" fill={c.muted} fontSize="10.5" textAnchor="middle">
        elements in optical order, front of the lens at left; each model has its own vertical scale
      </text>
    </DoFigure>
  );
});

export default ChromaticContributionsDiagram;

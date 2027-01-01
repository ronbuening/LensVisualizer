// Figure 11 of the diffractive-optics series: first-order scalar efficiency against wavelength for a single layer in air
// and for the two-material pair listed in the 500mm PF's patent.
//
// The marks below were computed for the article from the Surface & Stop catalog models and are
// kept as drawn; this component only supplies the theme colors.

import { memo } from "react";
import { DoFigure, doColors } from "./doDiagramShared.js";

const BlazeConditionDiagram = memo(function BlazeConditionDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);

  return (
    <DoFigure
      width={640}
      height={344}
      label="First-order efficiency against wavelength: a single layer falls to 60 percent at the g line, the two-material pair stays above 98 percent"
      colors={c}
      title="idealized first-order efficiency, each surface set to one wave at the d line"
    >
      <line x1="64" y1="280" x2="606" y2="280" stroke={c.grid} strokeWidth="1" />
      <text x="56" y="284" fill={c.muted} textAnchor="end">
        50%
      </text>
      <line x1="64" y1="236.4" x2="606" y2="236.4" stroke={c.grid} strokeWidth="1" />
      <text x="56" y="240.4" fill={c.muted} textAnchor="end">
        60%
      </text>
      <line x1="64" y1="192.8" x2="606" y2="192.8" stroke={c.grid} strokeWidth="1" />
      <text x="56" y="196.8" fill={c.muted} textAnchor="end">
        70%
      </text>
      <line x1="64" y1="149.2" x2="606" y2="149.2" stroke={c.grid} strokeWidth="1" />
      <text x="56" y="153.2" fill={c.muted} textAnchor="end">
        80%
      </text>
      <line x1="64" y1="105.6" x2="606" y2="105.6" stroke={c.grid} strokeWidth="1" />
      <text x="56" y="109.6" fill={c.muted} textAnchor="end">
        90%
      </text>
      <line x1="64" y1="62" x2="606" y2="62" stroke={c.grid} strokeWidth="1" />
      <text x="56" y="66" fill={c.muted} textAnchor="end">
        100%
      </text>
      <line x1="64" y1="280" x2="606" y2="280" stroke={c.axis} strokeWidth="1" />
      <line x1="64" y1="62" x2="64" y2="280" stroke={c.axis} strokeWidth="1" />
      <line x1="588.25" y1="62" x2="588.25" y2="284" stroke={c.tick} strokeWidth="1" />
      <text x="588.25" y="297" fill={c.label} textAnchor="middle">
        C
      </text>
      <text x="588.25" y="310" fill={c.muted} fontSize="10.5" textAnchor="middle">
        656
      </text>
      <line x1="430.45" y1="62" x2="430.45" y2="284" stroke={c.tick} strokeWidth="1" />
      <text x="430.45" y="297" fill={c.label} textAnchor="middle">
        d
      </text>
      <text x="430.45" y="310" fill={c.muted} fontSize="10.5" textAnchor="middle">
        588
      </text>
      <line x1="197.51" y1="62" x2="197.51" y2="284" stroke={c.tick} strokeWidth="1" />
      <text x="197.51" y="297" fill={c.label} textAnchor="middle">
        F
      </text>
      <text x="197.51" y="310" fill={c.muted} fontSize="10.5" textAnchor="middle">
        486
      </text>
      <line x1="81.99" y1="62" x2="81.99" y2="284" stroke={c.tick} strokeWidth="1" />
      <text x="81.99" y="297" fill={c.label} textAnchor="middle">
        g
      </text>
      <text x="81.99" y="310" fill={c.muted} fontSize="10.5" textAnchor="middle">
        436
      </text>
      <text x="335" y="332" fill={c.muted} textAnchor="middle">
        wavelength (nm), between the g and C lines
      </text>
      <text x="20" y="171" fill={c.muted} textAnchor="middle" transform="rotate(-90 20 171)">
        first-order efficiency
      </text>
      <path
        d="M81.99,235.27 L84.29,232.67 L86.59,230.09 L88.9,227.54 L91.2,225 L93.5,222.48 L95.8,219.98 L98.1,217.49 L100.4,215.03 L102.7,212.59 L105,210.17 L107.31,207.76 L109.61,205.38 L111.91,203.02 L114.21,200.68 L116.51,198.36 L118.81,196.06 L121.11,193.78 L123.41,191.53 L125.71,189.29 L128.02,187.07 L130.32,184.88 L132.62,182.71 L134.92,180.56 L137.22,178.43 L139.52,176.32 L141.82,174.23 L144.12,172.17 L146.43,170.12 L148.73,168.1 L151.03,166.1 L153.33,164.12 L155.63,162.17 L157.93,160.23 L160.23,158.32 L162.53,156.43 L164.83,154.55 L167.14,152.71 L169.44,150.88 L171.74,149.07 L174.04,147.29 L176.34,145.53 L178.64,143.79 L180.94,142.07 L183.24,140.37 L185.55,138.7 L187.85,137.04 L190.15,135.41 L192.45,133.79 L194.75,132.2 L197.05,130.63 L199.35,129.08 L201.65,127.56 L203.96,126.05 L206.26,124.56 L208.56,123.1 L210.86,121.65 L213.16,120.23 L215.46,118.82 L217.76,117.44 L220.06,116.08 L222.36,114.73 L224.67,113.41 L226.97,112.11 L229.27,110.82 L231.57,109.56 L233.87,108.32 L236.17,107.09 L238.47,105.89 L240.77,104.7 L243.08,103.54 L245.38,102.39 L247.68,101.27 L249.98,100.16 L252.28,99.07 L254.58,98 L256.88,96.94 L259.18,95.91 L261.48,94.9 L263.79,93.9 L266.09,92.92 L268.39,91.96 L270.69,91.02 L272.99,90.09 L275.29,89.18 L277.59,88.29 L279.89,87.42 L282.2,86.56 L284.5,85.73 L286.8,84.9 L289.1,84.1 L291.4,83.31 L293.7,82.54 L296,81.79 L298.3,81.05 L300.6,80.33 L302.91,79.62 L305.21,78.93 L307.51,78.26 L309.81,77.6 L312.11,76.96 L314.41,76.33 L316.71,75.72 L319.01,75.13 L321.32,74.54 L323.62,73.98 L325.92,73.43 L328.22,72.89 L330.52,72.37 L332.82,71.86 L335.12,71.37 L337.42,70.89 L339.73,70.43 L342.03,69.97 L344.33,69.54 L346.63,69.11 L348.93,68.71 L351.23,68.31 L353.53,67.93 L355.83,67.56 L358.13,67.2 L360.44,66.86 L362.74,66.53 L365.04,66.21 L367.34,65.9 L369.64,65.61 L371.94,65.33 L374.24,65.06 L376.54,64.81 L378.85,64.56 L381.15,64.33 L383.45,64.11 L385.75,63.9 L388.05,63.71 L390.35,63.52 L392.65,63.35 L394.95,63.18 L397.25,63.03 L399.56,62.89 L401.86,62.76 L404.16,62.64 L406.46,62.53 L408.76,62.43 L411.06,62.34 L413.36,62.27 L415.66,62.2 L417.97,62.14 L420.27,62.09 L422.57,62.06 L424.87,62.03 L427.17,62.01 L429.47,62 L431.77,62 L434.07,62.01 L436.37,62.03 L438.68,62.06 L440.98,62.1 L443.28,62.14 L445.58,62.2 L447.88,62.26 L450.18,62.33 L452.48,62.42 L454.78,62.5 L457.09,62.6 L459.39,62.71 L461.69,62.82 L463.99,62.94 L466.29,63.07 L468.59,63.21 L470.89,63.36 L473.19,63.51 L475.49,63.67 L477.8,63.84 L480.1,64.02 L482.4,64.2 L484.7,64.39 L487,64.59 L489.3,64.79 L491.6,65 L493.9,65.22 L496.21,65.45 L498.51,65.68 L500.81,65.92 L503.11,66.16 L505.41,66.41 L507.71,66.67 L510.01,66.93 L512.31,67.2 L514.62,67.48 L516.92,67.76 L519.22,68.05 L521.52,68.34 L523.82,68.64 L526.12,68.95 L528.42,69.26 L530.72,69.58 L533.02,69.9 L535.33,70.23 L537.63,70.56 L539.93,70.9 L542.23,71.24 L544.53,71.59 L546.83,71.95 L549.13,72.31 L551.43,72.67 L553.74,73.04 L556.04,73.41 L558.34,73.79 L560.64,74.17 L562.94,74.56 L565.24,74.95 L567.54,75.35 L569.84,75.75 L572.14,76.16 L574.45,76.56 L576.75,76.98 L579.05,77.4 L581.35,77.82 L583.65,78.24 L585.95,78.67 L588.25,79.11"
        fill="none"
        stroke={c.warm}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M81.99,62.88 L84.29,63.06 L86.59,63.25 L88.9,63.44 L91.2,63.64 L93.5,63.85 L95.8,64.06 L98.1,64.27 L100.4,64.49 L102.7,64.7 L105,64.92 L107.31,65.13 L109.61,65.34 L111.91,65.55 L114.21,65.76 L116.51,65.96 L118.81,66.16 L121.11,66.36 L123.41,66.55 L125.71,66.73 L128.02,66.91 L130.32,67.08 L132.62,67.25 L134.92,67.41 L137.22,67.56 L139.52,67.71 L141.82,67.85 L144.12,67.99 L146.43,68.12 L148.73,68.24 L151.03,68.35 L153.33,68.46 L155.63,68.56 L157.93,68.65 L160.23,68.74 L162.53,68.82 L164.83,68.89 L167.14,68.96 L169.44,69.02 L171.74,69.07 L174.04,69.11 L176.34,69.15 L178.64,69.19 L180.94,69.22 L183.24,69.24 L185.55,69.25 L187.85,69.26 L190.15,69.27 L192.45,69.27 L194.75,69.26 L197.05,69.25 L199.35,69.23 L201.65,69.21 L203.96,69.18 L206.26,69.15 L208.56,69.11 L210.86,69.07 L213.16,69.03 L215.46,68.98 L217.76,68.93 L220.06,68.87 L222.36,68.81 L224.67,68.75 L226.97,68.68 L229.27,68.61 L231.57,68.54 L233.87,68.46 L236.17,68.39 L238.47,68.3 L240.77,68.22 L243.08,68.13 L245.38,68.05 L247.68,67.96 L249.98,67.86 L252.28,67.77 L254.58,67.67 L256.88,67.57 L259.18,67.48 L261.48,67.38 L263.79,67.27 L266.09,67.17 L268.39,67.07 L270.69,66.96 L272.99,66.86 L275.29,66.75 L277.59,66.64 L279.89,66.54 L282.2,66.43 L284.5,66.32 L286.8,66.21 L289.1,66.11 L291.4,66 L293.7,65.89 L296,65.78 L298.3,65.68 L300.6,65.57 L302.91,65.46 L305.21,65.36 L307.51,65.25 L309.81,65.15 L312.11,65.04 L314.41,64.94 L316.71,64.84 L319.01,64.74 L321.32,64.64 L323.62,64.54 L325.92,64.44 L328.22,64.34 L330.52,64.25 L332.82,64.16 L335.12,64.06 L337.42,63.97 L339.73,63.88 L342.03,63.79 L344.33,63.71 L346.63,63.62 L348.93,63.54 L351.23,63.46 L353.53,63.38 L355.83,63.3 L358.13,63.23 L360.44,63.15 L362.74,63.08 L365.04,63.01 L367.34,62.95 L369.64,62.88 L371.94,62.82 L374.24,62.76 L376.54,62.7 L378.85,62.64 L381.15,62.59 L383.45,62.53 L385.75,62.48 L388.05,62.44 L390.35,62.39 L392.65,62.35 L394.95,62.31 L397.25,62.27 L399.56,62.23 L401.86,62.2 L404.16,62.17 L406.46,62.14 L408.76,62.12 L411.06,62.09 L413.36,62.07 L415.66,62.05 L417.97,62.04 L420.27,62.03 L422.57,62.02 L424.87,62.01 L427.17,62 L429.47,62 L431.77,62 L434.07,62 L436.37,62.01 L438.68,62.02 L440.98,62.03 L443.28,62.04 L445.58,62.06 L447.88,62.08 L450.18,62.1 L452.48,62.12 L454.78,62.15 L457.09,62.18 L459.39,62.21 L461.69,62.25 L463.99,62.28 L466.29,62.32 L468.59,62.37 L470.89,62.41 L473.19,62.46 L475.49,62.51 L477.8,62.57 L480.1,62.62 L482.4,62.68 L484.7,62.74 L487,62.81 L489.3,62.88 L491.6,62.95 L493.9,63.02 L496.21,63.09 L498.51,63.17 L500.81,63.25 L503.11,63.34 L505.41,63.42 L507.71,63.51 L510.01,63.6 L512.31,63.7 L514.62,63.79 L516.92,63.89 L519.22,63.99 L521.52,64.1 L523.82,64.2 L526.12,64.31 L528.42,64.42 L530.72,64.54 L533.02,64.66 L535.33,64.78 L537.63,64.9 L539.93,65.02 L542.23,65.15 L544.53,65.28 L546.83,65.41 L549.13,65.55 L551.43,65.68 L553.74,65.82 L556.04,65.96 L558.34,66.11 L560.64,66.26 L562.94,66.41 L565.24,66.56 L567.54,66.71 L569.84,66.87 L572.14,67.03 L574.45,67.19 L576.75,67.35 L579.05,67.52 L581.35,67.69 L583.65,67.86 L585.95,68.03 L588.25,68.2"
        fill="none"
        stroke={c.accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="588.25" cy="79.11" r="4.5" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="588.25" cy="68.2" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="430.45" cy="62" r="4.5" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="430.45" cy="62" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="197.51" cy="130.32" r="4.5" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="197.51" cy="69.24" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <circle cx="81.99" cy="235.27" r="4.5" fill={c.warm} stroke={c.bg} strokeWidth="2" />
      <circle cx="81.99" cy="62.88" r="4.5" fill={c.accent} stroke={c.bg} strokeWidth="2" />
      <text x="90.99" y="250.27" fill={c.label}>
        60%
      </text>
      <text x="81.99" y="53.88" fill={c.label} textAnchor="middle">
        99.8%
      </text>
      <text x="206.51" y="145.32" fill={c.label}>
        84%
      </text>
      <text x="197.51" y="60.24" fill={c.label} textAnchor="middle">
        98.3%
      </text>
      <text x="586.25" y="98.11" fill={c.label} textAnchor="end">
        96%
      </text>
      <text x="586.25" y="59.2" fill={c.label} textAnchor="end">
        98.6%
      </text>
      <line x1="300" y1="146" x2="316" y2="146" stroke={c.accent} strokeWidth="2" strokeLinecap="round" />
      <text x="322" y="150" fill={c.label}>
        two-material pair, 500mm PF patent
      </text>
      <text x="322" y="164" fill={c.muted} fontSize="10.5">
        n
        <tspan dy="2.6" fontSize="8.19">
          d
        </tspan>
        <tspan dy="-2.6" dx="6.3">
          1.5278 and 1.5571, ν
        </tspan>
        <tspan dy="2.6" fontSize="8.19">
          d
        </tspan>
        <tspan dy="-2.6" dx="6.3">
          33.41 and 49.74
        </tspan>
      </text>
      <text x="322" y="178" fill={c.muted} fontSize="10.5">
        P
        <tspan dy="2.6" fontSize="8.19">
          g,F
        </tspan>
        <tspan dy="-2.6" dx="6.3">
          0.6329 and 0.5625; step about 20 µm
        </tspan>
      </text>
      <line x1="300" y1="196" x2="316" y2="196" stroke={c.warm} strokeWidth="2" strokeLinecap="round" />
      <text x="322" y="200" fill={c.label}>
        single layer in air
      </text>
      <text x="322" y="214" fill={c.muted} fontSize="10.5">
        the n
        <tspan dy="2.6" fontSize="8.19">
          d
        </tspan>
        <tspan dy="-2.6" dx="6.3">
          1.5571 resin alone, about 1.1 µm deep
        </tspan>
      </text>
      <text x="300" y="240" fill={c.muted} fontSize="10.5">
        computed curves, not measurements: indices
      </text>
      <text x="300" y="253" fill={c.muted} fontSize="10.5">
        interpolated between the four marked lines
      </text>
    </DoFigure>
  );
});

export default BlazeConditionDiagram;

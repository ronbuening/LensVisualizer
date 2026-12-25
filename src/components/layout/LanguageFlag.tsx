/**
 * LanguageFlag — the flag beside a language's name in the menu of languages.
 *
 * An emoji where the browser has flags, else a small drawing: Chrome and Edge on Windows show the two letters of a flag
 * emoji instead. Prerendered pages contain the emoji. The name beside it says everything, so the flag is hidden from
 * screen readers.
 */

import type { ReactElement } from "react";
import type { LocaleId } from "../../i18n/locales.js";

const EMOJI: Record<LocaleId, string> = { en: "🇺🇸", de: "🇩🇪", ja: "🇯🇵", ko: "🇰🇷" };

/** Drawn 36 × 24 units large, in the proportions of each flag's own description. */
const DRAWING: Record<LocaleId, ReactElement> = {
  en: (
    <>
      <path d="M0 0h36v24H0z" fill="#fff" />
      <path
        d="M0 .92h36M0 4.62h36M0 8.31h36M0 12h36M0 15.69h36M0 19.38h36M0 23.08h36"
        stroke="#b22234"
        strokeWidth={1.85}
      />
      <path d="M0 0h14.4v12.92H0z" fill="#3c3b6e" />
      {/* The stars, as rows of dots: they are less than a pixel large. */}
      <path
        d="M1.4 1.6h12M2.8 4h9M1.4 6.4h12M2.8 8.8h9M1.4 11.2h12"
        stroke="#fff"
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeDasharray="0 2.88"
      />
    </>
  ),
  de: (
    <>
      <path d="M0 0h36v8H0z" />
      <path d="M0 8h36v8H0z" fill="#d00" />
      <path d="M0 16h36v8H0z" fill="#ffce00" />
    </>
  ),
  ja: (
    <>
      <path d="M0 0h36v24H0z" fill="#fff" />
      <circle cx={18} cy={12} r={7.2} fill="#bc002d" />
    </>
  ),
  ko: (
    <>
      <path d="M0 0h36v24H0z" fill="#fff" />
      <g transform="translate(18 12) rotate(33.69)">
        <circle r={6} fill="#0047a0" />
        <path d="M-6 0A6 6 0 0 1 6 0A3 3 0 0 0 0 0A3 3 0 0 1-6 0Z" fill="#cd2e3a" />
        {/* Three whole bars at the upper left, three broken ones at the lower right. */}
        <path
          d="M-12.5-3v6M-11-3v6M-9.5-3v6M9.5-3v2.6M9.5 .4v2.6M11-3v2.6M11 .4v2.6M12.5-3v2.6M12.5 .4v2.6"
          stroke="#000"
        />
      </g>
      <g transform="translate(18 12) rotate(-33.69)">
        {/* Whole, broken, whole at the lower left; broken, whole, broken at the upper right. */}
        <path
          d="M-12.5-3v6M-11-3v2.6M-11 .4v2.6M-9.5-3v6M9.5-3v2.6M9.5 .4v2.6M11-3v6M12.5-3v2.6M12.5 .4v2.6"
          stroke="#000"
        />
      </g>
    </>
  ),
};

/**
 * Whether the browser draws a flag for the two letters of a flag emoji. One flag is narrower than its letters set side
 * by side. Where that cannot be measured, as in the prerender, the emoji is used.
 */
function hasFlagEmoji(): boolean {
  if (typeof OffscreenCanvas === "undefined") return true;
  const context = new OffscreenCanvas(1, 1).getContext("2d");
  if (!context) return true;
  context.font = "16px sans-serif";
  const width = (text: string) => context.measureText(text).width;
  const [first, second] = EMOJI.en;
  return width(EMOJI.en) < 0.8 * (width(first) + width(second));
}

let usesEmoji: boolean | undefined;

export default function LanguageFlag({ locale }: { locale: LocaleId }) {
  usesEmoji ??= hasFlagEmoji();
  if (usesEmoji) return <span aria-hidden="true">{EMOJI[locale]}</span>;
  return (
    <svg width={18} height={12} viewBox="0 0 36 24" aria-hidden="true" style={{ outline: "0.5px solid #8888" }}>
      {DRAWING[locale]}
    </svg>
  );
}

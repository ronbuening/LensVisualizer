/**
 * ChromaticControls — Master chromatic toggle and R/G/B channel buttons.
 *
 * Shows a "COLOR" master toggle with an RGB icon, and when active,
 * individual R/G/B channel buttons for selective wavelength display.
 */
import { toggleGroup, toggleBtn, chromChannelBtn } from "../../utils/style/styles.js";
import { CHROMATIC_CHANNEL_ORDER } from "../../optics/chromatic.js";
import { chromaticChannelWavelengthLabel } from "../display/chromaticChannelText.js";
import type { ChromaticChannel, RefractiveIndexReferenceLine } from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import { msg } from "../../i18n/viewerMsg.js";

interface ChromaticControlsProps {
  t: Theme;
  showChromatic: boolean;
  onShowChromaticChange?: (value: boolean) => void;
  chromR: boolean;
  chromG: boolean;
  chromB: boolean;
  chromV: boolean;
  onChromRChange?: (value: boolean) => void;
  onChromGChange?: (value: boolean) => void;
  onChromBChange?: (value: boolean) => void;
  onChromVChange?: (value: boolean) => void;
  /** Lines the lens's channels are traced at; "e" names C′/e/F′ in the tooltips. */
  channelReference?: RefractiveIndexReferenceLine;
}

export default function ChromaticControls({
  t,
  showChromatic,
  onShowChromaticChange,
  chromR,
  chromG,
  chromB,
  chromV,
  onChromRChange,
  onChromGChange,
  onChromBChange,
  onChromVChange,
  channelReference = "d",
}: ChromaticControlsProps) {
  const channelControls = {
    R: { active: chromR, set: onChromRChange, color: t.rayChromR },
    G: { active: chromG, set: onChromGChange, color: t.rayChromG },
    B: { active: chromB, set: onChromBChange, color: t.rayChromB },
    V: { active: chromV, set: onChromVChange, color: t.rayChromV },
  } satisfies Record<ChromaticChannel, { active: boolean; set?: (value: boolean) => void; color: string }>;
  const channels = CHROMATIC_CHANNEL_ORDER.map((ch) => ({ ch, ...channelControls[ch] }));

  return (
    <div style={toggleGroup(t, { width: "100%" })}>
      <button
        onClick={() => onShowChromaticChange?.(!showChromatic)}
        style={toggleBtn(t, showChromatic, { hasRightBorder: showChromatic })}
      >
        <svg width="14" height="11" viewBox="0 0 14 11" style={{ flexShrink: 0 }}>
          <line
            x1="0"
            y1="1"
            x2="14"
            y2="1"
            stroke={showChromatic ? t.rayChromR : "rgba(128,128,128,0.3)"}
            strokeWidth="1.5"
          />
          <line
            x1="0"
            y1="4"
            x2="14"
            y2="4"
            stroke={showChromatic ? t.rayChromG : "rgba(128,128,128,0.3)"}
            strokeWidth="1.5"
          />
          <line
            x1="0"
            y1="7"
            x2="14"
            y2="7"
            stroke={showChromatic ? t.rayChromB : "rgba(128,128,128,0.3)"}
            strokeWidth="1.5"
          />
          <line
            x1="0"
            y1="10"
            x2="14"
            y2="10"
            stroke={showChromatic && chromV ? t.rayChromV : "rgba(128,128,128,0.3)"}
            strokeWidth="1.5"
          />
        </svg>
        <span>{msg("viewer.rays.color")}</span>
      </button>
      {showChromatic &&
        channels.map(({ ch, active, set, color }, idx) => (
          <button
            key={ch}
            onClick={() => set?.(!active)}
            style={chromChannelBtn(t, active, idx < 3)}
            title={chromaticChannelWavelengthLabel(ch, channelReference)}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: active ? color : "rgba(128,128,128,0.3)",
                display: "inline-block",
              }}
            />
            <span>{ch}</span>
          </button>
        ))}
    </div>
  );
}

import type { Theme } from "../../types/theme.js";
import { msg } from "../../i18n/viewerMsg.js";

interface SliderResetButtonProps {
  /** The whole action, e.g. "Reset shift to center". */
  label: string;
  value: number;
  onReset: () => void;
  t: Theme;
}

/** Compact per-axis reset action shared by single-lens and comparison sliders. */
export default function SliderResetButton({ label, value, onReset, t }: SliderResetButtonProps) {
  const centered = Math.abs(value) <= 1e-9;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={centered}
      onClick={onReset}
      style={{
        borderRadius: 10,
        cursor: centered ? "default" : "pointer",
        padding: "3px 8px",
        fontSize: 8,
        fontFamily: "inherit",
        letterSpacing: "0.08em",
        background: t.toggleBg,
        border: `1px solid ${t.toggleBorder}`,
        color: t.muted,
        opacity: centered ? 0.45 : 1,
        transition: "opacity 0.2s",
      }}
    >
      {msg("viewer.reset")}
    </button>
  );
}

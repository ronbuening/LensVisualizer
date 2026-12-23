/**
 * CollapseButton — reusable LESS/MORE toggle pill used by DiagramHeader,
 * SliderControl, and DiagramLegend.
 */

import type { CSSProperties } from "react";
import type { Theme } from "../../types/theme.js";
import { collapseBtn } from "../../utils/style/styles.js";
import { msg } from "../../i18n/msg.js";

interface CollapseButtonProps {
  expanded: boolean;
  onToggle: () => void;
  theme: Theme;
  /** Static label shown regardless of state (e.g. "LEGEND"). Omit for LESS/MORE. */
  label?: string;
  /** Id of the region this button shows and hides. */
  controls?: string;
  style?: CSSProperties;
}

export default function CollapseButton({ expanded, onToggle, theme: t, label, controls, style }: CollapseButtonProps) {
  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={onToggle}
      /* Japanese may break between any two characters, so a tight row would stack a short label. */
      style={{ ...collapseBtn(t), whiteSpace: "nowrap", ...style }}
    >
      <span>{label ?? (expanded ? msg("viewer.less") : msg("viewer.more"))}</span>
      <span style={{ fontSize: 11, lineHeight: 1 }}>{expanded ? "\u25B4" : "\u25BE"}</span>
    </button>
  );
}

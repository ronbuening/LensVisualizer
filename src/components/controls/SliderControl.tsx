/**
 * SliderControl — Reusable slider with label, value display, range input,
 * endpoint labels, and optional collapsible description section.
 *
 * `track` swaps the range input and its endpoint labels for another control (the station buttons of
 * patent-positions mode) while the label, readout, action slot, and collapsible section stay in place.
 */
import type { ReactNode } from "react";
import { SLIDER_LABEL, SLIDER_VALUE_BASE, sliderInput } from "../../utils/style/styles.js";
import CollapseButton from "./CollapseButton.js";
import type { Theme } from "../../types/theme.js";

interface SliderControlProps {
  t: Theme;
  compact: boolean;
  useSideLayout: boolean;
  label: string;
  /** Width the label column takes to line the readouts up, given back when the row is too tight for it. */
  labelMinWidth: number;
  displayValue: string;
  displayValueStyle?: React.CSSProperties;
  /** Secondary reading shown small beside the value, e.g. a marketed figure. */
  displayNote?: string;
  /** Sets a long note on a line of its own under the value. */
  noteBelow?: boolean;
  value: number;
  step: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
  onPointerDown?: () => void;
  onPointerUp?: () => void;
  minLabel: string;
  centerLabel?: string;
  maxLabel: string;
  disabled?: boolean;
  disabledReason?: string;
  /** Flex basis for horizontal (non-side) layout */
  flexBasis?: string;
  /** Whether to show the collapsible toggle */
  collapsible?: boolean;
  expanded?: boolean;
  onExpandedChange?: (value: boolean) => void;
  action?: ReactNode;
  /** Replaces the range input and endpoint labels; `value`, `step`, and the endpoint labels are then unused. */
  track?: ReactNode;
  /** Content shown when expanded (or always if not collapsible) */
  children?: ReactNode;
}

export default function SliderControl({
  t,
  compact,
  useSideLayout,
  label,
  labelMinWidth,
  displayValue,
  displayValueStyle,
  displayNote,
  noteBelow = false,
  value,
  step,
  min = 0,
  max = 1,
  onChange,
  onPointerDown,
  onPointerUp,
  minLabel,
  centerLabel,
  maxLabel,
  disabled = false,
  disabledReason,
  flexBasis = "200px",
  collapsible,
  expanded,
  onExpandedChange,
  action,
  track,
  children,
}: SliderControlProps) {
  const sliderRowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    opacity: disabled ? 0.42 : 1,
    filter: disabled ? "grayscale(1)" : undefined,
    transition: "opacity 0.2s, filter 0.2s",
  };
  const sliderStyle: React.CSSProperties = {
    ...sliderInput(t),
    cursor: disabled ? "not-allowed" : "pointer",
    accentColor: disabled ? t.focusEndpoint : t.sliderAccent,
  };
  const rangeInput = (
    <input
      aria-label={label}
      /* A screen reader would otherwise read the 0–1 slider position, not the distance or f-number it stands for. */
      aria-valuetext={displayValue || undefined}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      disabled={disabled}
      onPointerDown={disabled ? undefined : onPointerDown}
      onChange={(e) => {
        if (!disabled) onChange?.(parseFloat(e.target.value));
      }}
      onPointerUp={disabled ? undefined : onPointerUp}
      style={centerLabel ? { ...sliderStyle, width: "100%" } : sliderStyle}
    />
  );

  return (
    <div
      style={
        useSideLayout
          ? { padding: compact ? "10px 14px" : "14px 22px", borderBottom: `1px solid ${t.panelDivider}` }
          : {
              flex: `1 1 ${flexBasis}`,
              padding: compact ? "10px 14px" : "14px 22px",
              borderRight: `1px solid ${t.panelDivider}`,
            }
      }
    >
      {/* The label starts at its text and the note at its longest word; the buttons keep their width. Spare room goes to
          the label's alignment padding first, then to the note, so a tight row wraps the note and closes up the padding
          before it pushes a button past the edge. */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: noteBelow ? "4px 10px" : 10,
          marginBottom: 8,
          ...(noteBelow && { flexWrap: "wrap" }),
        }}
      >
        <span
          style={{
            ...SLIDER_LABEL,
            color: t.label,
            flex: "1000 0 auto",
            minWidth: "max-content",
            maxWidth: labelMinWidth,
          }}
        >
          {label}
        </span>
        <span style={{ ...SLIDER_VALUE_BASE, color: t.focusDist, ...displayValueStyle }}>{displayValue}</span>
        {displayNote && (
          <span
            style={{
              fontSize: 9.5,
              color: t.desc,
              /* Japanese and Korean would otherwise break inside a word. */
              wordBreak: "keep-all",
              ...(noteBelow
                ? { order: 1, flexBasis: "100%" }
                : { flex: "1 0 auto", width: "min-content", maxWidth: "max-content", lineHeight: 1 }),
            }}
          >
            {displayNote}
          </span>
        )}
        {action && (
          <span
            style={{ marginLeft: "auto", display: "flex", alignItems: "center", flexShrink: 0, whiteSpace: "nowrap" }}
          >
            {action}
          </span>
        )}
        {collapsible && (
          <CollapseButton
            expanded={!!expanded}
            onToggle={() => onExpandedChange?.(!expanded)}
            theme={t}
            style={{ marginLeft: action ? 0 : "auto", flexShrink: 0 }}
          />
        )}
      </div>
      <div style={sliderRowStyle} title={disabled ? disabledReason : undefined}>
        {track ? (
          <div style={{ flex: 1, minWidth: 0 }}>{track}</div>
        ) : (
          <>
            <span style={{ fontSize: 9, color: t.focusEndpoint }}>{minLabel}</span>
            {centerLabel ? (
              <div style={{ flex: 1, minWidth: 0 }}>
                {rangeInput}
                <div style={{ marginTop: 5, textAlign: "center", fontSize: 9, color: t.focusEndpoint }}>
                  {centerLabel}
                </div>
              </div>
            ) : (
              rangeInput
            )}
            <span style={{ fontSize: 9, color: t.focusEndpoint }}>{maxLabel}</span>
          </>
        )}
      </div>
      {children}
    </div>
  );
}

/**
 * Top bar — lens selector dropdowns, compare toggle button, and about buttons.
 * Receives named callbacks so it has no knowledge of the reducer shape.
 */

import { memo, useMemo } from "react";
import type { Theme } from "../../types/theme.js";
import { headerStrip, labelStyle as makeLabelStyle, toggleBtn, toggleGroup } from "../../utils/style/styles.js";
import type { OpticalConfigurationOption } from "../../utils/catalog/lensCatalog.js";
import type { TeleconverterOption } from "../../utils/catalog/teleconverterCatalog.js";
import AboutButtonRow from "../display/AboutButtonRow.js";
import LensSelector from "../controls/LensSelector.js";
import SensorStackControl from "../controls/SensorStackControl.js";
import type { SensorStackControlState } from "../controls/SensorStackControl.js";
import TeleconverterControl from "../controls/TeleconverterControl.js";
import { msg } from "../../i18n/viewerMsg.js";

interface TopBarProps {
  theme: Theme;
  isWide: boolean;
  lensKeyA: string;
  lensKeyB: string;
  comparing: boolean;
  showCompareBtn: boolean;
  onSwitchLensA: (key: string) => void;
  onSwitchLensB: (key: string) => void;
  onSwapLenses: () => void;
  onToggleCompare: () => void;
  onOpenAboutSite: () => void;
  onOpenAboutAuthor: () => void;
  onOpenOpticsPrimer: () => void;
  onOpenAberrationsPrimer: () => void;
  catalogKeys: string[];
  catalogNames: Record<string, string>;
  /** Lenses opened lately on this device, newest first; the pickers offer them behind a toggle. */
  recentLensKeys: readonly string[];
  configurationOptions: ReadonlyArray<OpticalConfigurationOption>;
  activeConfigurationKey: string;
  onConfigurationChange: (key: string) => void;
  /** Converters that fit the single-lens prescription or comparison pane A; empty hides the control. */
  teleconverterOptions: ReadonlyArray<TeleconverterOption>;
  activeTeleconverterKey: string | null;
  /** Converters that fit comparison pane B; only read while comparing. */
  teleconverterOptionsB: ReadonlyArray<TeleconverterOption>;
  activeTeleconverterKeyB: string | null;
  onTeleconverterChange: (panel: "a" | "b", key: string | null) => void;
  /** Camera choice of the single-lens view or comparison pane A; null hides the control. */
  sensorStackA: SensorStackControlState | null;
  /** Camera choice of comparison pane B; only read while comparing. */
  sensorStackB: SensorStackControlState | null;
  onSensorStackChange: (panel: "a" | "b", token: string | null) => void;
}

const LENS_FILTER = { placeholder: msg("viewer.lensFilter"), noMatches: msg("viewer.lensFilterNone") };

function TopBar({
  theme: t,
  isWide,
  lensKeyA,
  lensKeyB,
  comparing,
  showCompareBtn,
  onSwitchLensA,
  onSwitchLensB,
  onSwapLenses,
  onToggleCompare,
  onOpenAboutSite,
  onOpenAboutAuthor,
  onOpenOpticsPrimer,
  onOpenAberrationsPrimer,
  catalogKeys,
  catalogNames,
  recentLensKeys,
  configurationOptions,
  activeConfigurationKey,
  onConfigurationChange,
  teleconverterOptions,
  activeTeleconverterKey,
  teleconverterOptionsB,
  activeTeleconverterKeyB,
  onTeleconverterChange,
  sensorStackA,
  sensorStackB,
  onSensorStackChange,
}: TopBarProps) {
  const lStyle = makeLabelStyle(t);

  const lensOptions = useMemo(
    () => catalogKeys.map((key) => ({ key, label: catalogNames[key] })),
    [catalogKeys, catalogNames],
  );
  const recentLenses = useMemo(() => ({ keys: recentLensKeys, label: msg("viewer.recentLenses") }), [recentLensKeys]);
  const selectorStyle = useMemo(() => ({ flex: isWide ? "0 1 280px" : "1 1 0%", minWidth: 0 }), [isWide]);

  return (
    <div
      style={{
        ...headerStrip(t, { padding: isWide ? "12px 24px" : "10px 12px" }),
        display: "flex",
        alignItems: "center",
        gap: isWide ? 12 : 8,
        flexWrap: "wrap",
      }}
    >
      <span style={lStyle}>{comparing ? msg("viewer.lensA") : msg("viewer.lens")}</span>
      <LensSelector
        theme={t}
        isWide={isWide}
        value={lensKeyA}
        options={lensOptions}
        onChange={onSwitchLensA}
        style={selectorStyle}
        filter={LENS_FILTER}
        recent={recentLenses}
      />

      {!comparing && configurationOptions.length > 1 && (
        <>
          <span style={lStyle}>{msg("viewer.config")}</span>
          <div role="group" aria-label={msg("viewer.configLabel")} style={toggleGroup(t)}>
            {configurationOptions.map((option, index) => (
              <button
                key={option.key}
                type="button"
                aria-pressed={activeConfigurationKey === option.key}
                onClick={() => onConfigurationChange(option.key)}
                style={toggleBtn(t, activeConfigurationKey === option.key, {
                  hasRightBorder: index < configurationOptions.length - 1,
                  padding: isWide ? "5px 10px" : "5px 7px",
                })}
              >
                {option.label}
              </button>
            ))}
          </div>
        </>
      )}

      <TeleconverterControl
        theme={t}
        isWide={isWide}
        options={teleconverterOptions}
        activeKey={activeTeleconverterKey}
        onChange={(key) => onTeleconverterChange("a", key)}
        ariaLabel={comparing ? msg("viewer.teleconverterA") : msg("viewer.teleconverter")}
        selectorStyle={selectorStyle}
      />

      {sensorStackA && (
        <SensorStackControl
          theme={t}
          isWide={isWide}
          state={sensorStackA}
          onChange={(token) => onSensorStackChange("a", token)}
          ariaLabel={comparing ? msg("sensorStack.labelA") : msg("sensorStack.label")}
        />
      )}

      {comparing && (
        <button
          onClick={onSwapLenses}
          title={msg("viewer.swapLenses")}
          style={{
            background: "none",
            border: `1.5px solid ${t.sliderAccent}40`,
            borderRadius: 6,
            padding: "4px 8px",
            cursor: "pointer",
            color: t.muted,
            fontFamily: "inherit",
            fontSize: 14,
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          ⇄
        </button>
      )}

      {comparing && (
        <>
          <span style={lStyle}>{msg("viewer.lensB")}</span>
          <LensSelector
            theme={t}
            isWide={isWide}
            value={lensKeyB}
            options={lensOptions}
            onChange={onSwitchLensB}
            style={selectorStyle}
            filter={LENS_FILTER}
            recent={recentLenses}
          />
          <TeleconverterControl
            theme={t}
            isWide={isWide}
            options={teleconverterOptionsB}
            activeKey={activeTeleconverterKeyB}
            onChange={(key) => onTeleconverterChange("b", key)}
            ariaLabel={msg("viewer.teleconverterB")}
            selectorStyle={selectorStyle}
          />
          {sensorStackB && (
            <SensorStackControl
              theme={t}
              isWide={isWide}
              state={sensorStackB}
              onChange={(token) => onSensorStackChange("b", token)}
              ariaLabel={msg("sensorStack.labelB")}
            />
          )}
        </>
      )}

      {showCompareBtn && (
        <button
          onClick={onToggleCompare}
          style={{
            backgroundColor: comparing ? t.toggleActiveBg : t.selectorBg,
            border: `1.5px solid ${comparing ? t.sliderAccent : `${t.sliderAccent}40`}`,
            borderRadius: 6,
            padding: isWide ? "5px 14px" : "5px 10px",
            cursor: "pointer",
            fontSize: 10,
            color: comparing ? t.toggleActiveText : t.selectorText,
            fontFamily: "inherit",
            letterSpacing: "0.08em",
            flexShrink: 0,
            boxShadow: `0 0 6px ${t.sliderAccent}18`,
            transition: "all 0.3s",
          }}
        >
          {comparing ? msg("viewer.exitCompare") : msg("viewer.compare")}
        </button>
      )}

      {isWide && <div style={{ flex: 1 }} />}
      {isWide && (
        <AboutButtonRow
          theme={t}
          isWide={isWide}
          onOpenOpticsPrimer={onOpenOpticsPrimer}
          onOpenAberrationsPrimer={onOpenAberrationsPrimer}
          onOpenAboutSite={onOpenAboutSite}
          onOpenAboutAuthor={onOpenAboutAuthor}
          showLabel
        />
      )}
    </div>
  );
}

export default memo(TopBar);

/**
 * ViewerChrome — top-level navigation and shared chrome for LensViewer.
 *
 * Keeps the main orchestrator focused on state and cross-feature wiring while
 * this component renders the breadcrumb, selector bar, comparison/mobile
 * control strips, and diagram/analysis view toggles.
 */

import { memo, useState, type ComponentProps } from "react";
import BreadcrumbBar from "../BreadcrumbBar.js";
import CardinalControls from "../../controls/CardinalControls.js";
import ControlsBar from "../ControlsBar.js";
import TopBar from "../TopBar.js";
import type { SensorStackControlState } from "../../controls/SensorStackControl.js";
import ViewToggleBar from "../ViewToggleBar.js";
import { ENABLE_ANALYSIS_VIEW, ENABLE_CARDINAL_ELEMENTS } from "../../../utils/featureFlags.js";
import { SET_RAY_TOGGLE } from "../../../utils/state/lensReducer.js";
import { headerStrip, toggleBtn, toggleGroup } from "../../../utils/style/styles.js";
import type { Theme } from "../../../types/theme.js";
import type { DesktopView, MobileView } from "../../../types/state.js";
import type { OpticalConfigurationOption } from "../../../utils/catalog/lensCatalog.js";
import type { TeleconverterOption } from "../../../utils/catalog/teleconverterCatalog.js";
import { msg } from "../../../i18n/viewerMsg.js";

interface ViewerChromeProps {
  theme: Theme;
  isWide: boolean;
  comparing: boolean;
  lensKeyA: string;
  lensKeyB: string;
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
  recentLensKeys: readonly string[];
  configurationOptions: ReadonlyArray<OpticalConfigurationOption>;
  activeConfigurationKey: string;
  onConfigurationChange: (key: string) => void;
  teleconverterOptions: ReadonlyArray<TeleconverterOption>;
  activeTeleconverterKey: string | null;
  teleconverterOptionsB: ReadonlyArray<TeleconverterOption>;
  activeTeleconverterKeyB: string | null;
  onTeleconverterChange: (panel: "a" | "b", key: string | null) => void;
  sensorStackA: SensorStackControlState | null;
  sensorStackB: SensorStackControlState | null;
  onSensorStackChange: (panel: "a" | "b", token: string | null) => void;
  controlsBarProps: Omit<ComponentProps<typeof ControlsBar>, "compact" | "showScaleMode">;
  mobileView: MobileView;
  onMobileViewChange: (value: MobileView) => void;
  showDesktopToggle: boolean;
  desktopViewOptions: ReadonlyArray<{ label: string; val: DesktopView }>;
  effectiveDesktopView: DesktopView;
  onDesktopViewChange: (value: DesktopView) => void;
}

function ViewerChrome({
  theme: t,
  isWide,
  comparing,
  lensKeyA,
  lensKeyB,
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
  controlsBarProps,
  mobileView,
  onMobileViewChange,
  showDesktopToggle,
  desktopViewOptions,
  effectiveDesktopView,
  onDesktopViewChange,
}: ViewerChromeProps) {
  const [mobileControlPage, setMobileControlPage] = useState<"standard" | "cardinals">("standard");
  const effectiveMobileView = ENABLE_ANALYSIS_VIEW ? mobileView : "diagram";
  const showMobileControlSwitcher =
    ENABLE_CARDINAL_ELEMENTS && !isWide && !comparing && effectiveMobileView === "diagram";

  const mobileControlArrows = showMobileControlSwitcher ? (
    <div
      style={{
        ...headerStrip(t, { padding: "6px 12px" }),
        display: "flex",
        justifyContent: "center",
        borderBottom: "none",
      }}
    >
      <div style={toggleGroup(t, { width: 90 })}>
        <button
          aria-label={msg("viewer.rays.show")}
          onClick={() => setMobileControlPage("standard")}
          style={toggleBtn(t, mobileControlPage === "standard", { hasRightBorder: true, padding: "5px 8px" })}
        >
          <span>{"\u2039"}</span>
        </button>
        <button
          aria-label={msg("viewer.cardinals.show")}
          onClick={() => setMobileControlPage("cardinals")}
          style={toggleBtn(t, mobileControlPage === "cardinals", { hasRightBorder: false, padding: "5px 8px" })}
        >
          <span>{"\u203A"}</span>
        </button>
      </div>
    </div>
  ) : null;

  return (
    <>
      <BreadcrumbBar theme={t} isWide={isWide} lensKey={lensKeyA} />

      <TopBar
        theme={t}
        isWide={isWide}
        lensKeyA={lensKeyA}
        lensKeyB={lensKeyB}
        comparing={comparing}
        showCompareBtn={showCompareBtn}
        onSwitchLensA={onSwitchLensA}
        onSwitchLensB={onSwitchLensB}
        onSwapLenses={onSwapLenses}
        onToggleCompare={onToggleCompare}
        onOpenAboutSite={onOpenAboutSite}
        onOpenAboutAuthor={onOpenAboutAuthor}
        onOpenOpticsPrimer={onOpenOpticsPrimer}
        onOpenAberrationsPrimer={onOpenAberrationsPrimer}
        catalogKeys={catalogKeys}
        catalogNames={catalogNames}
        recentLensKeys={recentLensKeys}
        configurationOptions={configurationOptions}
        activeConfigurationKey={activeConfigurationKey}
        onConfigurationChange={onConfigurationChange}
        teleconverterOptions={teleconverterOptions}
        activeTeleconverterKey={activeTeleconverterKey}
        teleconverterOptionsB={teleconverterOptionsB}
        activeTeleconverterKeyB={activeTeleconverterKeyB}
        onTeleconverterChange={onTeleconverterChange}
        sensorStackA={sensorStackA}
        sensorStackB={sensorStackB}
        onSensorStackChange={onSensorStackChange}
      />

      {comparing && <ControlsBar {...controlsBarProps} compact={false} showScaleMode={true} inlineGroups={isWide} />}

      {ENABLE_ANALYSIS_VIEW && !isWide && !comparing && (
        <ViewToggleBar
          theme={t}
          options={
            [
              { label: msg("viewer.view.diagram"), val: "diagram" },
              { label: msg("viewer.view.analysis"), val: "description" },
            ] as const
          }
          activeValue={mobileView}
          onChange={onMobileViewChange}
          width={220}
        />
      )}

      {ENABLE_ANALYSIS_VIEW && showDesktopToggle && (
        <ViewToggleBar
          theme={t}
          options={desktopViewOptions}
          activeValue={effectiveDesktopView}
          onChange={onDesktopViewChange}
        />
      )}

      {mobileControlArrows}

      {!isWide &&
        !comparing &&
        effectiveMobileView === "diagram" &&
        (!showMobileControlSwitcher || mobileControlPage === "standard") && (
          <ControlsBar {...controlsBarProps} compact={true} showScaleMode={false} />
        )}

      {showMobileControlSwitcher && mobileControlPage === "cardinals" && (
        <div
          style={{
            ...headerStrip(t, { padding: "6px 12px" }),
            display: "flex",
            justifyContent: "center",
          }}
        >
          <CardinalControls
            t={t}
            compact={true}
            showCardinals={controlsBarProps.showCardinals}
            onShowCardinalsChange={(value) =>
              controlsBarProps.dispatch({ type: SET_RAY_TOGGLE, field: "showCardinals", value })
            }
            showCardinalFocal={controlsBarProps.showCardinalFocal}
            onShowCardinalFocalChange={(value) =>
              controlsBarProps.dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalFocal", value })
            }
            showCardinalPrincipal={controlsBarProps.showCardinalPrincipal}
            onShowCardinalPrincipalChange={(value) =>
              controlsBarProps.dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalPrincipal", value })
            }
            showCardinalNodal={controlsBarProps.showCardinalNodal}
            onShowCardinalNodalChange={(value) =>
              controlsBarProps.dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalNodal", value })
            }
            showCardinalDimensions={controlsBarProps.showCardinalDimensions}
            onShowCardinalDimensionsChange={(value) =>
              controlsBarProps.dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalDimensions", value })
            }
            showCardinalEfl={controlsBarProps.showCardinalEfl}
            onShowCardinalEflChange={(value) =>
              controlsBarProps.dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalEfl", value })
            }
            showCardinalBfd={controlsBarProps.showCardinalBfd}
            onShowCardinalBfdChange={(value) =>
              controlsBarProps.dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalBfd", value })
            }
            showCardinalFfd={controlsBarProps.showCardinalFfd}
            onShowCardinalFfdChange={(value) =>
              controlsBarProps.dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalFfd", value })
            }
            showCardinalHiatus={controlsBarProps.showCardinalHiatus}
            onShowCardinalHiatusChange={(value) =>
              controlsBarProps.dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalHiatus", value })
            }
            showCardinalTotalTrack={controlsBarProps.showCardinalTotalTrack}
            onShowCardinalTotalTrackChange={(value) =>
              controlsBarProps.dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalTotalTrack", value })
            }
          />
        </div>
      )}
    </>
  );
}

export default memo(ViewerChrome);

import type { ReactNode } from "react";
import { Link } from "react-router";
import PageNavBar from "../layout/PageNavBar.js";
import { LensDispatchContext, LensStateContext, PanelStateContext } from "../../utils/state/LensContext.js";
import { SET_DARK, SET_HIGH_CONTRAST } from "../../utils/state/lensReducer.js";
import { FULL_VIEW_HEIGHT } from "../../utils/style/styles.js";
import { darkPreferenceFromThemeMode, nextThemeMode } from "../../utils/theme/themePreferences.js";
import type { BuilderViewer } from "./useBuilderViewer.js";

const NO_URL_UPDATE = () => {};

interface BuilderFrameProps {
  viewer: BuilderViewer;
  /** Breadcrumb entries after "Home /". */
  breadcrumb: ReactNode;
  children: ReactNode;
}

/** Page chrome and viewer contexts shared by the lens builder and the preview of a shared lens. */
export default function BuilderFrame({ viewer, breadcrumb, children }: BuilderFrameProps) {
  const { state, dispatch, isWide, theme, themeMode } = viewer;
  return (
    <LensStateContext.Provider value={{ state, theme, isWide, updateURLWithSliders: NO_URL_UPDATE }}>
      <PanelStateContext.Provider value={state.panels}>
        <LensDispatchContext.Provider value={dispatch}>
          <div
            style={{
              background: theme.bg,
              color: theme.body,
              fontFamily: "'JetBrains Mono','SF Mono','Fira Code',monospace",
              minHeight: FULL_VIEW_HEIGHT,
              ...(isWide
                ? { height: FULL_VIEW_HEIGHT, display: "flex", flexDirection: "column", overflow: "hidden" }
                : {}),
              transition: "background 0.3s,color 0.3s",
            }}
          >
            <div style={isWide ? { flex: "0 0 auto" } : undefined}>
              <PageNavBar
                theme={theme}
                themeMode={themeMode}
                highContrast={state.display.highContrast}
                onToggleTheme={() =>
                  dispatch({ type: SET_DARK, dark: darkPreferenceFromThemeMode(nextThemeMode(themeMode)) })
                }
                onToggleHC={() => dispatch({ type: SET_HIGH_CONTRAST, highContrast: !state.display.highContrast })}
              >
                <Link to="/" style={{ color: theme.descLinkColor, textDecoration: "none" }}>
                  Home
                </Link>
                <span style={{ color: theme.muted, margin: "0 0.35em" }}>/</span>
                {breadcrumb}
              </PageNavBar>
            </div>
            {children}
          </div>
        </LensDispatchContext.Provider>
      </PanelStateContext.Provider>
    </LensStateContext.Provider>
  );
}

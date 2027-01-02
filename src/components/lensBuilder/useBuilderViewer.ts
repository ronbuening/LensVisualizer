import type { Dispatch } from "react";
import type { RuntimeLens } from "../../types/optics.js";
import type { LensAction, LensState } from "../../types/state.js";
import type { Theme } from "../../types/theme.js";
import useLensState from "../../utils/state/useLensState.js";
import usePreferences from "../../utils/state/usePreferences.js";
import useMediaQuery from "../../utils/useMediaQuery.js";
import {
  resolveActiveTheme,
  resolveDarkPreference,
  themeModeFromDarkPreference,
  type ThemeMode,
} from "../../utils/theme/themePreferences.js";
import { useActiveHoliday } from "../../utils/theme/useActiveHoliday.js";

export interface BuilderViewer {
  state: LensState;
  dispatch: Dispatch<LensAction>;
  isWide: boolean;
  theme: Theme;
  themeMode: ThemeMode;
}

/**
 * Viewer state for a lens that is not in the catalog. Theme and ray-toggle preferences are shared with the lens pages.
 * @param lensKey - key of the lens first shown
 * @param lens - lens on screen; undefined while none can be drawn
 */
export default function useBuilderViewer(lensKey: string, lens: RuntimeLens | undefined): BuilderViewer {
  const [state, dispatch, isWide] = useLensState([lensKey], lensKey, undefined, lens);
  usePreferences(state);
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)", { ssrDefault: true, clientOnly: true });
  const holiday = useActiveHoliday();
  const themeMode = themeModeFromDarkPreference(state.display.dark);
  const theme = resolveActiveTheme(
    themeMode,
    resolveDarkPreference(state.display.dark, systemDark),
    state.display.highContrast,
    holiday,
  );
  return { state, dispatch, isWide, theme, themeMode };
}

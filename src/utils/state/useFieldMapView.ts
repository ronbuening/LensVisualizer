/** The field map's view, read from and written to its own URL parameter so a copied link reopens the same map. */
import { useMemo, useSyncExternalStore } from "react";
import {
  DEFAULT_FIELD_MAP_VIEW,
  FIELD_MAP_URL_PARAM,
  encodeFieldMapView,
  parseFieldMapView,
  type FieldMapView,
} from "./fieldMapUrlState.js";

const CHANGE_EVENT = "lensvis:field-map-view";
const getSearch = () => (typeof window === "undefined" ? "" : window.location.search);
const getServerSearch = () => "";
const subscribe = (listener: () => void) => {
  window.addEventListener("popstate", listener);
  window.addEventListener(CHANGE_EVENT, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener(CHANGE_EVENT, listener);
  };
};

function replaceView(view: FieldMapView): void {
  const url = new URL(window.location.href);
  const value = encodeFieldMapView(view);
  if (value) {
    url.searchParams.set("v", "1");
    url.searchParams.set(FIELD_MAP_URL_PARAM, value);
  } else url.searchParams.delete(FIELD_MAP_URL_PARAM);
  window.history.replaceState(window.history.state, "", url.href);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * @returns the current view (the default without a valid `fm` parameter) and an updater that rewrites the parameter
 */
export function useFieldMapView(): [FieldMapView, (patch: Partial<FieldMapView>) => void] {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const view = useMemo(() => parseFieldMapView(search) ?? DEFAULT_FIELD_MAP_VIEW, [search]);
  return [view, (patch) => replaceView({ ...view, ...patch })];
}

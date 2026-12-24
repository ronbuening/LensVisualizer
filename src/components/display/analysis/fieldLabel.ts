import { msg } from "../../../i18n/viewerMsg.js";

/** Name a field by its share of the half field: "Center" on the axis, then "25%" and so on. */
export function fieldFractionLabel(fieldFraction: number): string {
  return fieldFraction === 0 ? msg("charts.center") : `${Number((fieldFraction * 100).toFixed(2))}%`;
}

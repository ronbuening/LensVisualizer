/** The image projected on the sensor is rotated 180° from the upright photograph. */
import type { Theme } from "../../../../types/theme.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { toggleBtn, toggleGroup } from "../../../../utils/style/styles.js";

export function mapAxis(axis: { xMm: number; yMm: number }, photo: boolean) {
  return photo ? { xMm: -axis.xMm, yMm: -axis.yMm } : axis;
}

export default function FieldMapOrientation({
  photo,
  onChange,
  t,
}: {
  photo: boolean;
  onChange: (value: boolean) => void;
  t: Theme;
}) {
  return (
    <div role="group" aria-label={msg("fieldMap.orientation")} style={toggleGroup(t)}>
      {[true, false].map((value) => (
        <button
          type="button"
          key={String(value)}
          aria-pressed={photo === value}
          style={toggleBtn(t, photo === value, { hasRightBorder: value, padding: "5px 9px" })}
          onClick={() => onChange(value)}
        >
          {msg(value ? "fieldMap.photo" : "fieldMap.sensor")}
        </button>
      ))}
    </div>
  );
}

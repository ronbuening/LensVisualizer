/** Reader-facing description of a curved image surface, shared by the legend, inspector and Summary tab. */
import { msg } from "../../i18n/viewerMsg.js";
import type { ImageSurfaceShape } from "../../optics/types.js";

/**
 * Describe a curved image surface by its kind and vertex radius, and how a cylinder meets the drawn section.
 *
 * @param shape - curved image surface
 * @returns e.g. "sphere R −69.3 mm" or "cylinder R −90.0 mm, curved in this section"
 */
export function describeImageSurface(shape: ImageSurfaceShape): string {
  const radius = `R ${shape.radius < 0 ? "−" : ""}${Math.abs(shape.radius).toFixed(1)} mm`;
  if (shape.kind === "cylindrical") {
    const angle = shape.cylinderAngle ?? 0;
    if (angle === 0) return msg("diagram.imageShape.cylinderCurved", { radius });
    return angle === Math.PI / 2
      ? msg("diagram.imageShape.cylinderStraight", { radius })
      : msg("diagram.imageShape.cylinderOblique", { radius });
  }
  return shape.kind === "aspheric"
    ? msg("diagram.imageShape.asphere", { radius })
    : msg("diagram.imageShape.sphere", { radius });
}

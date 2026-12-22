/**
 * Image-frame geometry for the field map: the declared format rectangle and where the optical axis lands in it.
 *
 * Coordinates are mm on the image plane with the frame centre at the origin, x along the frame's long side and y down
 * its short side.
 */

import { imageFormatMetadata } from "../../../utils/catalog/lensTaxonomy.js";

/** The area a field map draws. */
export interface FieldMapFrame {
  /** Declared format rectangle in mm; null when the lens declares no format, so only the image circle is drawn. */
  rect: { widthMm: number; heightMm: number } | null;
  /** Where the optical axis meets the image plane, relative to the frame centre, in mm. */
  axis: { xMm: number; yMm: number };
}

/**
 * Resolve the frame a lens images onto.
 *
 * A lens without a declared format gets no rectangle: assuming full frame would crop its map at a frame it may not
 * cover.
 *
 * @param imageFormat - `catalog.imageFormat` of the lens
 * @param axis - optical-axis landing point relative to the frame centre in mm; the centre when omitted
 * @returns frame rectangle, when declared, and axis point
 */
export function fieldMapFrame(imageFormat: unknown, axis: { xMm: number; yMm: number } = { xMm: 0, yMm: 0 }) {
  const format = imageFormatMetadata(imageFormat);
  const frame: FieldMapFrame = {
    rect: format ? { widthMm: format.widthMm, heightMm: format.heightMm } : null,
    axis,
  };
  return frame;
}

/**
 * Largest distance from the optical axis to a point of the frame.
 *
 * @param frame - frame rectangle and axis point
 * @returns distance to the farthest corner in mm, or null without a rectangle
 */
export function fieldMapFrameReachMm(frame: FieldMapFrame): number | null {
  if (!frame.rect) return null;
  const dx = frame.rect.widthMm / 2 + Math.abs(frame.axis.xMm);
  const dy = frame.rect.heightMm / 2 + Math.abs(frame.axis.yMm);
  return Math.hypot(dx, dy);
}

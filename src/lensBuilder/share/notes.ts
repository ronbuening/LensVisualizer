/** What a shared link carries of a draft: everything that is drawn, traced or editable in the builder's form. */
import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Drops explanatory text that came with a catalog lens. The form cannot edit it, it can describe the original and not
 * the edited design, and it would take about a third of the link. Patent and literature sources stay, and so do the texts
 * something reads: misprint corrections, omissions and focus conjugates (the MTF tab) and the sensor-stack note, without
 * which some lenses fail validation.
 * @param draft - draft to share
 * @returns the draft without its notes; glass fields come in the order the link format recognizes
 */
export function withoutNotes(draft: LensDataV2Input): LensDataV2Input {
  const { subtitle: _subtitle, publishedAt: _publishedAt, ...rest } = draft;
  const shared: LensDataV2Input = {
    ...rest,
    elements: draft.elements.map(
      ({ id, name, label, type, nd, vd, glass, role: _role, apdNote: _apdNote, ...element }) => ({
        ...{ id, name, label, type, nd },
        ...(vd === undefined ? {} : { vd }),
        ...(glass === undefined ? {} : { glass }),
        ...element,
      }),
    ),
    focus: { ...draft.focus },
  };
  delete shared.focus.description;
  if (draft.catalog) {
    const { specs: _specs, ...catalog } = draft.catalog;
    shared.catalog = catalog;
  }
  if (draft.aberrationControl) {
    const { description: _description, ...control } = draft.aberrationControl;
    shared.aberrationControl = control;
  }
  return shared;
}

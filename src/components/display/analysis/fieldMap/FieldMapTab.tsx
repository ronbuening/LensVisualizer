/** FieldMapTab — analysis drawer tab that draws field measures across the image frame. */

import type { AnalysisComputationContext } from "../../../../optics/analysis.js";
import type { PreparedOpticalState } from "../../../../optics/types.js";
import type { RuntimeLens } from "../../../../types/optics.js";
import type { Theme } from "../../../../types/theme.js";
import type { AnalysisDrawerInputs } from "../../../layout/lensDiagram/analysisTabRenderers.js";

export interface FieldMapTabProps {
  L: RuntimeLens;
  t: Theme;
  zPos: number[];
  preparedState: PreparedOpticalState;
  analysisContext?: AnalysisComputationContext;
  inputs: AnalysisDrawerInputs;
}

export default function FieldMapTab({ t }: FieldMapTabProps) {
  return (
    <section style={{ color: t.value, fontSize: 12 }} aria-label="Field map">
      <h3 style={{ margin: "0 0 4px", fontSize: 14 }}>Field map</h3>
    </section>
  );
}

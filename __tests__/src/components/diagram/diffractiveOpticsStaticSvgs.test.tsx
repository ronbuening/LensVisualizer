/**
 * Static SVG generator and sync guard for the diffractive-optics article figures; staticFigureSvgs.tsx explains
 * the files and the check. Regenerate with `npm run generate:do-figure-svgs`, which sets DO_FIGURE_SVGS_WRITE=1.
 */
import { describe, it } from "vitest";
import { env } from "node:process";
import type { ComponentType } from "react";
import ThreeMeaningsDiagram from "../../../../src/components/diagram/diffractiveOptics/ThreeMeaningsDiagram.js";
import PhaseToZonesDiagram from "../../../../src/components/diagram/diffractiveOptics/PhaseToZonesDiagram.js";
import OrdersAndBlazeDiagram from "../../../../src/components/diagram/diffractiveOptics/OrdersAndBlazeDiagram.js";
import ModelScopeDiagram from "../../../../src/components/diagram/diffractiveOptics/ModelScopeDiagram.js";
import ReversedColorDiagram from "../../../../src/components/diagram/diffractiveOptics/ReversedColorDiagram.js";
import DispersionMapDiagram from "../../../../src/components/diagram/diffractiveOptics/DispersionMapDiagram.js";
import HybridPowerBudgetDiagram from "../../../../src/components/diagram/diffractiveOptics/HybridPowerBudgetDiagram.js";
import TelephotoPackagingDiagram from "../../../../src/components/diagram/diffractiveOptics/TelephotoPackagingDiagram.js";
import StrayLightMechanismsDiagram from "../../../../src/components/diagram/diffractiveOptics/StrayLightMechanismsDiagram.js";
import LayerStructuresDiagram from "../../../../src/components/diagram/diffractiveOptics/LayerStructuresDiagram.js";
import BlazeConditionDiagram from "../../../../src/components/diagram/diffractiveOptics/BlazeConditionDiagram.js";
import PlacementDiagram from "../../../../src/components/diagram/diffractiveOptics/PlacementDiagram.js";
import DesignsNormalizedTrackDiagram from "../../../../src/components/diagram/diffractiveOptics/DesignsNormalizedTrackDiagram.js";
import DesignsCommonScaleDiagram from "../../../../src/components/diagram/diffractiveOptics/DesignsCommonScaleDiagram.js";
import SpecialElementsDiagram from "../../../../src/components/diagram/diffractiveOptics/SpecialElementsDiagram.js";
import ChromaticContributionsDiagram from "../../../../src/components/diagram/diffractiveOptics/ChromaticContributionsDiagram.js";
import DispersionFrozenDiagram from "../../../../src/components/diagram/diffractiveOptics/DispersionFrozenDiagram.js";
import UnwantedOrderGeometryDiagram from "../../../../src/components/diagram/diffractiveOptics/UnwantedOrderGeometryDiagram.js";
import ZoomStatesDiagram from "../../../../src/components/diagram/diffractiveOptics/ZoomStatesDiagram.js";
import LikeForLikeDiagram from "../../../../src/components/diagram/diffractiveOptics/LikeForLikeDiagram.js";
import PhaseSurfaceLeverageDiagram from "../../../../src/components/diagram/diffractiveOptics/PhaseSurfaceLeverageDiagram.js";
import TelephotoRatioConvergenceDiagram from "../../../../src/components/diagram/diffractiveOptics/TelephotoRatioConvergenceDiagram.js";
import { checkStaticFigureSvgs } from "./staticFigureSvgs.js";

const FIGURES: ReadonlyArray<[string, ComponentType<{ isDark: boolean }>]> = [
  ["01-three-meanings", ThreeMeaningsDiagram],
  ["02-phase-to-zones", PhaseToZonesDiagram],
  ["03-orders-and-blaze", OrdersAndBlazeDiagram],
  ["04-model-scope", ModelScopeDiagram],
  ["05-reversed-color", ReversedColorDiagram],
  ["06-dispersion-map", DispersionMapDiagram],
  ["07-hybrid-power-budget", HybridPowerBudgetDiagram],
  ["08-telephoto-packaging", TelephotoPackagingDiagram],
  ["09-stray-light-mechanisms", StrayLightMechanismsDiagram],
  ["10-layer-structures", LayerStructuresDiagram],
  ["11-blaze-condition", BlazeConditionDiagram],
  ["12-placement", PlacementDiagram],
  ["13-designs-normalized-track", DesignsNormalizedTrackDiagram],
  ["14-designs-common-scale", DesignsCommonScaleDiagram],
  ["15-special-elements", SpecialElementsDiagram],
  ["16-chromatic-contributions", ChromaticContributionsDiagram],
  ["17-dispersion-frozen", DispersionFrozenDiagram],
  ["18-unwanted-order-geometry", UnwantedOrderGeometryDiagram],
  ["19-zoom-states", ZoomStatesDiagram],
  ["20-like-for-like", LikeForLikeDiagram],
  ["21-phase-surface-leverage", PhaseSurfaceLeverageDiagram],
  ["22-telephoto-ratio-convergence", TelephotoRatioConvergenceDiagram],
];

describe("diffractive-optics static figure SVGs", () => {
  it("keeps the committed theme-switching fallbacks in sync with the components", () => {
    checkStaticFigureSvgs({
      outDir: "public/diagrams/diffractive-optics",
      sourceDir: "src/components/diagram/diffractiveOptics/",
      generateScript: "generate:do-figure-svgs",
      write: env.DO_FIGURE_SVGS_WRITE === "1",
      prefix: "do",
      figures: FIGURES,
    });
  });
});

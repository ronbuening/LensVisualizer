/**
 * Static SVG generator and sync guard for the spherical-aberration article figures; staticFigureSvgs.tsx explains
 * the files and the check. Regenerate with `npm run generate:sa-figure-svgs`, which sets SA_FIGURE_SVGS_WRITE=1.
 */
import { describe, it } from "vitest";
import { env } from "node:process";
import type { ComponentType } from "react";
import CausticDiagram from "../../../../src/components/diagram/sphericalAberration/CausticDiagram.js";
import ThreeDescriptionsDiagram from "../../../../src/components/diagram/sphericalAberration/ThreeDescriptionsDiagram.js";
import ZonalCurvesDiagram from "../../../../src/components/diagram/sphericalAberration/ZonalCurvesDiagram.js";
import CoreHaloDiagram from "../../../../src/components/diagram/sphericalAberration/CoreHaloDiagram.js";
import ApertureSweepDiagram from "../../../../src/components/diagram/sphericalAberration/ApertureSweepDiagram.js";
import FrontRearDefocusDiagram from "../../../../src/components/diagram/sphericalAberration/FrontRearDefocusDiagram.js";
import SpherochromatismDiagram from "../../../../src/components/diagram/sphericalAberration/SpherochromatismDiagram.js";
import LensBendingDiagram from "../../../../src/components/diagram/sphericalAberration/LensBendingDiagram.js";
import DesignGoalsDiagram from "../../../../src/components/diagram/sphericalAberration/DesignGoalsDiagram.js";

import { checkStaticFigureSvgs } from "./staticFigureSvgs.js";

const FIGURES: ReadonlyArray<[string, ComponentType<{ isDark: boolean }>]> = [
  ["01-caustic", CausticDiagram],
  ["02-three-descriptions", ThreeDescriptionsDiagram],
  ["03-zonal-curves", ZonalCurvesDiagram],
  ["04-core-halo", CoreHaloDiagram],
  ["05-aperture-sweep", ApertureSweepDiagram],
  ["06-front-rear-defocus", FrontRearDefocusDiagram],
  ["07-spherochromatism", SpherochromatismDiagram],
  ["08-lens-bending", LensBendingDiagram],
  ["09-design-goals", DesignGoalsDiagram],
];

describe("spherical-aberration static figure SVGs", () => {
  it("keeps the committed theme-switching fallbacks in sync with the components", () => {
    checkStaticFigureSvgs({
      outDir: "public/diagrams/spherical-aberration",
      sourceDir: "src/components/diagram/sphericalAberration/",
      generateScript: "generate:sa-figure-svgs",
      write: env.SA_FIGURE_SVGS_WRITE === "1",
      prefix: "sa",
      figures: FIGURES,
    });
  });
});

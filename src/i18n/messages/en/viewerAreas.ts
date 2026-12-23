/** English messages of the lens viewer and its analysis tabs; they load with the viewer. */

import { aberrations } from "./aberrations.js";
import { analysis } from "./analysis.js";
import { bokeh } from "./bokeh.js";
import { charts } from "./charts.js";
import { chromatic } from "./chromatic.js";
import { coma } from "./coma.js";
import { diagram } from "./diagram.js";
import { distortion } from "./distortion.js";
import { fieldMap } from "./fieldMap.js";
import { perspective } from "./perspective.js";
import { reasons } from "./reasons.js";
import { summary } from "./summary.js";
import { viewer } from "./viewer.js";
import { vignetting } from "./vignetting.js";

export const viewerAreas = {
  ...aberrations,
  ...analysis,
  ...bokeh,
  ...charts,
  ...chromatic,
  ...coma,
  ...diagram,
  ...distortion,
  ...fieldMap,
  ...perspective,
  ...reasons,
  ...summary,
  ...viewer,
  ...vignetting,
};

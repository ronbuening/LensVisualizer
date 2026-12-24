/** English messages of the lens viewer and its analysis tabs; they load with the viewer. */

import { aberrations } from "./aberrations.js";
import { analysis } from "./analysis.js";
import { bokeh } from "./bokeh.js";
import { charts } from "./charts.js";
import { chromatic } from "./chromatic.js";
import { coma } from "./coma.js";
import { compare } from "./compare.js";
import { diagram } from "./diagram.js";
import { distortion } from "./distortion.js";
import { fieldMap } from "./fieldMap.js";
import { mtf } from "./mtf.js";
import { mtfData } from "./mtfData.js";
import { mtfImage } from "./mtfImage.js";
import { mtfNotes } from "./mtfNotes.js";
import { perspective } from "./perspective.js";
import { reasons } from "./reasons.js";
import { sensorStack } from "./sensorStack.js";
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
  ...compare,
  ...diagram,
  ...distortion,
  ...fieldMap,
  ...mtf,
  ...mtfData,
  ...mtfImage,
  ...mtfNotes,
  ...perspective,
  ...reasons,
  ...sensorStack,
  ...summary,
  ...viewer,
  ...vignetting,
};

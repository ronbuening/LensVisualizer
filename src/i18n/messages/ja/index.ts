import type { Translation } from "../../types.js";
import { aberrations } from "./aberrations.js";
import { analysis } from "./analysis.js";
import { bokeh } from "./bokeh.js";
import { charts } from "./charts.js";
import { chromatic } from "./chromatic.js";
import { coma } from "./coma.js";
import { common } from "./common.js";
import { diagram } from "./diagram.js";
import { distortion } from "./distortion.js";
import { fieldMap } from "./fieldMap.js";
import { home } from "./home.js";
import { library } from "./library.js";
import { nav } from "./nav.js";
import { pages } from "./pages.js";
import { perspective } from "./perspective.js";
import { reasons } from "./reasons.js";
import { search } from "./search.js";
import { summary } from "./summary.js";
import { taxonomy } from "./taxonomy.js";
import { viewer } from "./viewer.js";
import { vignetting } from "./vignetting.js";

export const ja = {
  ...aberrations,
  ...analysis,
  ...bokeh,
  ...charts,
  ...chromatic,
  ...coma,
  ...common,
  ...diagram,
  ...distortion,
  ...fieldMap,
  ...home,
  ...library,
  ...nav,
  ...pages,
  ...perspective,
  ...reasons,
  ...search,
  ...summary,
  ...taxonomy,
  ...viewer,
  ...vignetting,
} satisfies Translation;

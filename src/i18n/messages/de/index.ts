import type { Translation } from "../../types.js";
import { aberrations } from "./aberrations.js";
import { analysis } from "./analysis.js";
import { articles } from "./articles.js";
import { bokeh } from "./bokeh.js";
import { charts } from "./charts.js";
import { chromatic } from "./chromatic.js";
import { coma } from "./coma.js";
import { common } from "./common.js";
import { compare } from "./compare.js";
import { diagram } from "./diagram.js";
import { distortion } from "./distortion.js";
import { fieldMap } from "./fieldMap.js";
import { home } from "./home.js";
import { library } from "./library.js";
import { maps } from "./maps.js";
import { mtf } from "./mtf.js";
import { mtfData } from "./mtfData.js";
import { mtfImage } from "./mtfImage.js";
import { mtfNotes } from "./mtfNotes.js";
import { nav } from "./nav.js";
import { pages } from "./pages.js";
import { perspective } from "./perspective.js";
import { reasons } from "./reasons.js";
import { search } from "./search.js";
import { sensorStack } from "./sensorStack.js";
import { summary } from "./summary.js";
import { taxonomy } from "./taxonomy.js";
import { viewer } from "./viewer.js";
import { vignetting } from "./vignetting.js";

export const de = {
  ...aberrations,
  ...analysis,
  ...articles,
  ...bokeh,
  ...charts,
  ...chromatic,
  ...coma,
  ...common,
  ...compare,
  ...diagram,
  ...distortion,
  ...fieldMap,
  ...home,
  ...library,
  ...maps,
  ...mtf,
  ...mtfData,
  ...mtfImage,
  ...mtfNotes,
  ...nav,
  ...pages,
  ...perspective,
  ...reasons,
  ...search,
  ...sensorStack,
  ...summary,
  ...taxonomy,
  ...viewer,
  ...vignetting,
} satisfies Translation;

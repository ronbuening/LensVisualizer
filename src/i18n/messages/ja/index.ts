import type { Translation } from "../../types.js";
import { analysis } from "./analysis.js";
import { common } from "./common.js";
import { diagram } from "./diagram.js";
import { home } from "./home.js";
import { library } from "./library.js";
import { nav } from "./nav.js";
import { pages } from "./pages.js";
import { search } from "./search.js";
import { taxonomy } from "./taxonomy.js";
import { viewer } from "./viewer.js";

export const ja = {
  ...analysis,
  ...common,
  ...diagram,
  ...home,
  ...library,
  ...nav,
  ...pages,
  ...search,
  ...taxonomy,
  ...viewer,
} satisfies Translation;

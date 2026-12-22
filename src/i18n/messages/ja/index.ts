import type { Translation } from "../../types.js";
import { analysis } from "./analysis.js";
import { common } from "./common.js";
import { home } from "./home.js";
import { library } from "./library.js";
import { nav } from "./nav.js";
import { pages } from "./pages.js";
import { search } from "./search.js";
import { taxonomy } from "./taxonomy.js";

export const ja = {
  ...analysis,
  ...common,
  ...home,
  ...library,
  ...nav,
  ...pages,
  ...search,
  ...taxonomy,
} satisfies Translation;

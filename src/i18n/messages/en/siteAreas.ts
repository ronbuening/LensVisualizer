/** English messages of every page; they load with the app. */

import { articles } from "./articles.js";
import { common } from "./common.js";
import { home } from "./home.js";
import { library } from "./library.js";
import { nav } from "./nav.js";
import { pages } from "./pages.js";
import { search } from "./search.js";
import { taxonomy } from "./taxonomy.js";

export const siteAreas = { ...articles, ...common, ...home, ...library, ...nav, ...pages, ...search, ...taxonomy };

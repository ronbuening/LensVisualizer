import type { Translation } from "../../types.js";
import { analysis } from "./analysis.js";
import { nav } from "./nav.js";
import { pages } from "./pages.js";

export const ja = { ...nav, ...pages, ...analysis } satisfies Translation;

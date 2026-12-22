import type { TranslationOf } from "../../types.js";
import type { nav as source } from "../en/nav.js";

export const nav = {
  "nav.home": "ホーム",
  "nav.makers": "メーカー",
  "nav.mounts": "マウント",
} satisfies TranslationOf<typeof source>;

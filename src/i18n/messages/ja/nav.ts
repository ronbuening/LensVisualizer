import type { TranslationOf } from "../../types.js";
import type { nav as source } from "../en/nav.js";

export const nav = {
  "nav.home": "ホーム",
  "nav.search": "検索",
  "nav.lenses": "レンズ",
  "nav.lensLibrary": "レンズライブラリー",
  "nav.makers": "メーカー",
  "nav.mounts": "マウント",
  "nav.formats": "フォーマット",
  "nav.teleconverters": "テレコンバーター",
  "nav.patents": "特許",
  "nav.authors": "発明者",
  "nav.relationships": "関係図",
  "nav.articles": "記事",
  "nav.updates": "更新情報",
  "nav.language": "言語：{language}",
} satisfies TranslationOf<typeof source>;

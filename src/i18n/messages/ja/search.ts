import type { TranslationOf } from "../../types.js";
import type { search as source } from "../en/search.js";

export const search = {
  "search.title": "レンズ特許と発明者を検索",
  "search.description": "Surface & Stopを、カメラ用レンズの名称、光学特許の番号、発明者名で検索できます。",
  "search.structuredName": "レンズ特許検索",
  "search.heading": "カタログを検索",
  "search.intro": "レンズ名や特許番号からインタラクティブなレンズ断面図を探せます。発明者ごとの特許一覧も開けます。",
  "search.box.label": "カタログ検索",
  "search.box.inputLabel": "レンズ・特許・発明者を検索",
  "search.box.placeholder": "レンズ名・特許番号・発明者名",
  "search.box.submit": "検索",
  "search.suggestions.label": "検索候補",
  "search.suggestions.none": "一致する項目はありません。",
  "search.suggestions.all": "すべての結果を見る →",
  "search.suggestions.author": { other: "発明者・特許{count}件" },
  "search.suggestions.teleconverter": "テレコンバーター・{factor}×",
  "search.suggestions.patent": "特許・{lens}",
  "search.suggestions.unnamedPatent": "特許",
  "search.suggestions.lens": "レンズ",
  "search.results.prompt":
    "レンズやテレコンバーターの名称、公開された特許番号、発明者名を入力すると、カタログを検索できます。",
  "search.results.none":
    "「{query}」に一致する結果はありません。名称を短くするか、特許番号を記号なしで入力してください。",
  "search.results.count": { other: "「{query}」の検索結果：{count}件" },
  "search.results.limit": "最初の{limit}件を表示しています。条件を絞り込んでください。",
  "search.results.lenses": "レンズ名",
  "search.results.patents": "特許番号",
  "search.results.teleconverterMeta": { other: "— {factor}×・対応レンズ{count}本" },
  "search.results.authorMeta": { other: "— 特許{count}件" },
} satisfies TranslationOf<typeof source>;

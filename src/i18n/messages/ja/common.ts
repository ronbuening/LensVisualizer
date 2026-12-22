import type { TranslationOf } from "../../types.js";
import type { common as source } from "../en/common.js";

export const common = {
  "common.updated": "（更新：{date}）",
  "common.espacenet.view": "{patent}をEspacenetで見る",
  "common.espacenet.link": "Espacenetの{patent}（新しいタブで開きます）",
  "common.citation.view": "引用元のページを見る",
  "common.citation.link": "{title}、引用元ページのスキャン（新しいタブで開きます）",
  "common.theme.auto": "自動",
  "common.theme.dark": "ダーク",
  "common.theme.light": "ライト",
  "common.theme.cycle": "テーマ：{theme}。テーマを切り替える",
  "common.articleTag.article": "記事",
  "common.articleTag.guide": "ガイド",
  "common.articleTag.announcement": "お知らせ",
  "common.draft.label": "下書きの翻訳",
  "common.draft.text":
    "この日本語訳は、まだ確認を受けていない下書きです。誤りがある場合や、英語のまま表示される箇所があります。",
  "common.draft.dismiss": "閉じる",
  "common.noNamedInventor": "発明者の記載なし",
  "common.noNamedAssignee": "出願人・譲受人の記載なし",
  "common.noPatentMetadata": "特許情報なし",
  "common.decade": "{decade}年代",
  "common.unknownYear": "年不明",
  "common.unknownMount": "マウント不明",
  "common.unknownFormat": "フォーマット不明",
  "common.lensCount": { other: "{count}本" },
  "common.patentCount": { other: "特許{count}件" },
} satisfies TranslationOf<typeof source>;

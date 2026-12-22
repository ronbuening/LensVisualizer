import type { TranslationOf } from "../../types.js";
import type { pages as source } from "../en/pages.js";

export const pages = {
  "pages.mount.title": "{mount}用レンズの構成図",
  "pages.mount.heading": "{mount}用レンズ",
  "pages.diagramCount": { other: "インタラクティブなレンズ構成図 {count}点" },
  "pages.mount.description":
    "特許データに基づく{mount}用レンズの構成図{count}点を、光線追跡と光学解析で詳しく見られます。",
  "pages.mount.descriptionWithSummary":
    "{summary} 特許データに基づく{mount}用レンズの構成図{count}点を、光学解析で詳しく見られます。",
  "pages.mount.makersLabel": "このマウント用のレンズがあるメーカー",
  "pages.mounts.heading": "レンズマウント",
  "pages.mounts.description":
    "特許データに基づくカメラ用レンズの構成図をマウント別に掲載しています。対応マウント：{mounts}。",
  "pages.mounts.jumpLabel": "マウントへ移動",
  "pages.lensCount": { other: "（{count}本）" },
  "pages.formats.heading": "レンズのフォーマット",
  "pages.formats.description":
    "特許データに基づくカメラ用レンズの構成図をフォーマット別に掲載しています。対応フォーマット：{formats}。",
  "pages.formats.jumpLabel": "フォーマットへ移動",
  "pages.format.title": "{format}用レンズの構成図",
  "pages.format.heading": "{format}用レンズ",
  "pages.format.description":
    "特許データに基づく{format}用レンズの構成図{count}点を、光線追跡と光学解析で詳しく見られます。",
  "pages.format.descriptionWithSummary":
    "{summary} 特許データに基づく{format}用レンズの構成図{count}点を、光学解析で詳しく見られます。",
  "pages.format.size": { other: "画面サイズ {width} × {height} mm・インタラクティブなレンズ構成図 {count}点" },
  "pages.makers.heading": "レンズメーカー",
  "pages.makers.description":
    "特許データに基づくレンズ断面図をメーカー別に掲載しています：{makers}。光線追跡と光学解析に対応しています。",
  "pages.makers.jumpLabel": "メーカーへ移動",
  "pages.maker.facts": { other: "{place}・{count}本" },
  "pages.maker.founded": "{year}年創業・",
  "pages.maker.title": "{maker}のレンズ断面図",
  "pages.maker.heading": "{maker}のレンズ",
  "pages.maker.description":
    "特許などの資料に基づく{maker}のレンズ断面図{count}点を、光線追跡と光学解析で詳しく見られます。",
  "pages.maker.notableDesigns": "代表的な設計：{designs}",
  "pages.maker.mountsLabel": "このメーカーが使用したマウント",
  "pages.maker.empty": "{maker}のレンズ断面図はまだ公開されていません。",
  "pages.authors.heading": "レンズ特許の発明者",
  "pages.authors.description": {
    other: "光学特許に名前のある発明者{count}名を一覧し、関連する特許とインタラクティブなレンズ構成図を開けます。",
  },
  "pages.authors.intro": {
    other:
      "Surface & Stopのカタログに登場する発明者は{count}名です。共同の特許によるつながりは{map}で見られます。略歴のある発明者には印をつけています。",
  },
  "pages.authors.mapLink": "特許関係図",
  "pages.authors.controls": "発明者一覧の表示設定",
  "pages.authors.sortBy": "並べ替え",
  "pages.authors.sortLabel": "発明者を並べ替え",
  "pages.authors.sortName": "名前順",
  "pages.authors.sortPatents": "特許件数順",
  "pages.authors.assigneeFilter": "企業・出願人",
  "pages.authors.filterAll": { other: "すべての企業・出願人（発明者{count}名）" },
  "pages.authors.filterAssignee": { other: "{assignee}（発明者{count}名・{patents}）" },
  "pages.authors.filterUnassigned": { other: "出願人の記載なし（発明者{count}名）" },
  "pages.authors.statusAll": "発明者{shown}名、出願人{assignees}者を表示しています。",
  "pages.authors.statusUnassigned": "発明者{total}名のうち{shown}名は、特許に出願人の記載がありません。",
  "pages.authors.statusAssignee": "発明者{total}名のうち、{assignee}の{shown}名を表示しています。",
  "pages.authors.selectedAssignee": "選択した出願人",
  "pages.authors.biography": "略歴",
  "pages.authors.cardMeta": { other: "{patents}・レンズ構成図{count}点" },
  "pages.authors.noAssignee": "特許に出願人の記載なし",
  "pages.authors.assignees": { other: "出願人：" },
  "pages.author.title": "{author} — レンズ特許の発明者",
  "pages.author.description": {
    other: "{author}を発明者とする光学特許{count}件と、関連するインタラクティブなレンズ構成図を見られます。",
  },
  "pages.author.patentsName": "{author}の特許",
  "pages.author.lensPatentsName": "{author}のレンズ特許",
  "pages.author.summary": { other: "関連する特許{count}件、{diagrams}。" },
  "pages.author.sources": "出典：",
  "pages.author.mapLink": "関係図で見る →",
  "pages.author.groupBy": "グループ分け",
  "pages.author.byAssignee": "出願人",
  "pages.author.byCoauthor": "共同発明者",
  "pages.author.assigneeSections": "出願人別の項目",
  "pages.author.coauthorSections": "共同発明者別の項目",
  "pages.author.soleInventor": "単独発明",
  "pages.patent.assignees": "出願人：{names}",
  "pages.patent.alsoAssigned": "ほかの出願人：{names}",
  "pages.patent.inventors": "発明者：",
  "pages.patents.heading": "国・出願人別のレンズ特許",
  "pages.patents.description": {
    other: "光学特許{count}件を公開国と出願人別に掲載し、それぞれのインタラクティブなレンズ構成図へリンクしています。",
  },
  "pages.patents.listName": "レンズ特許",
  "pages.patents.intro": {
    other:
      "Surface & Stopのカタログの出典となった特許は{count}件です。国は、特許番号の先頭にある発行機関を示します。WO公開は「国際（WIPO）」に掲載しています。",
  },
  "pages.patents.note":
    "共同出願の特許は、それぞれの出願人の項目に掲載しています。出願人が公表されていない特許は「{fallback}」にまとめています。特許番号を選ぶと、Espacenetの検索結果が新しいタブで開きます。",
  "pages.patents.countries": "国",
  "pages.patents.countriesLabel": "特許の国別の項目",
  "pages.patents.countryMeta": "{code}・{patents}",
  "pages.teleconverters.description":
    "特許データに基づくリアテレコンバーターを一覧し、対応レンズに取り付けて、組み合わせた光学系の光線追跡ができます。",
  "pages.teleconverters.intro":
    "リアテレコンバーターは、レンズとカメラの間に取り付けて焦点距離を伸ばす光学系です。それ自体は絞りを持たないため、マスターレンズに取り付けた状態で表示します。テレコンバーターを開いて、組み合わせるレンズを選んでください。",
  "pages.teleconverters.empty": "公開中のテレコンバーターはまだありません。",
  "pages.teleconverters.count": { other: "公開中のテレコンバーター：{count}本" },
  "pages.teleconverters.groupLabel": "テレコンバーターのグループ分け",
  "pages.teleconverters.hostCount": { other: "（対応レンズ{count}本）" },
  "pages.teleconverters.universal": "・汎用",
  "pages.teleconverter.title": "{name} — テレコンバーターの光学設計",
  "pages.teleconverter.description": {
    other:
      "{name}：{mounts}用の{factor}×リアテレコンバーター。対応レンズ{count}本に取り付けて、組み合わせた光学系の光線追跡ができます。",
  },
  "pages.teleconverter.heading": "{mounts}用の{factor}×リアテレコンバーター",
  "pages.teleconverter.hidden": "非公開のテスト用モデルです。公開カタログには含まれません。",
  "pages.teleconverter.universal":
    "汎用テレコンバーター：同じマウントで後玉の後ろに余裕のあるカタログ内のレンズなら、どれにも取り付けられます。テレコンバーター自体は絞りを持たないため、マスターレンズに取り付けた状態で表示します。レンズの絞りがそのまま光学系全体の絞りとなり、焦点距離とF値はどちらもコンバーターの倍率分だけ大きくなります。",
  "pages.teleconverter.dedicated":
    "専用テレコンバーター：対応するよう設計されたレンズにのみ取り付けられます。テレコンバーター自体は絞りを持たないため、マスターレンズに取り付けた状態で表示します。レンズの絞りがそのまま光学系全体の絞りとなり、焦点距離とF値はどちらもコンバーターの倍率分だけ大きくなります。",
  "pages.teleconverter.hosts": { other: "レンズに取り付ける（{count}本）" },
  "pages.teleconverter.noHosts": "このテレコンバーターに対応するレンズは、まだカタログにありません。",
  "pages.notFound.title": "ページが見つかりません",
  "pages.notFound.text": "ページが見つかりません。",
  "pages.notFound.home": "Surface & Stopのホームへ",
  "pages.notFound.lenses": "すべてのレンズを見る",
  "pages.lens.title": "{lens} — 光学断面図と光線追跡",
  "pages.lens.descriptionPatent": "{lens}：{source}に基づく光学解析、インタラクティブな光線追跡、収差の解析ツール。",
  "pages.lens.descriptionLiterature":
    "{lens}：{source}に掲載されたデータに基づく光学解析、インタラクティブな光線追跡、収差の解析ツール。",
  "pages.lens.description": "{lens}：特許に基づく光学解析、インタラクティブな光線追跡、収差の解析ツール。",
  "pages.lens.analysis": "解説",
  "pages.lens.analysisNote": "詳しい解説は、上のビューアーで読めます。",
  "pages.lens.focusMechanism": "ピント合わせの仕組み",
  "pages.lens.elements": "光学エレメント（{count}枚）",
  "pages.lens.elementsModeled": "光学エレメント（{count}枚、モデル上の媒質{media}個）",
  "pages.lens.element": "エレメント",
  "pages.lens.type": "種類",
  "pages.lens.glass": "硝材",
  "pages.compare.breadcrumb": "比較",
  "pages.compare.title": "{a}と{b} — レンズの比較",
  "pages.compare.description": "{a}と{b}を並べて比較。光線追跡、絞り、ピント、色収差をインタラクティブに比べられます。",
  "pages.compare.note": "上のビューアーで、並べて比較できます。",
} satisfies TranslationOf<typeof source>;

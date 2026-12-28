import type { TranslationOf } from "../../types.js";
import type { home as source } from "../en/home.js";

export const home = {
  "home.title": "インタラクティブなレンズ断面図ビューアー",
  "home.description":
    "実在するカメラ用レンズの設計を、インタラクティブな断面図で探索できます。光線追跡、ピントと絞りの調整、各レンズの詳細表示、色収差の解析に対応。光学特許のデータに基づいています。",
  "home.logoAlt": "Surface & Stopのレンズマーク",
  "home.tagline": "カメラ用レンズのインタラクティブ断面図ビューアー",
  "home.intro":
    "光学特許のデータから再現した、実在するカメラ用レンズの設計を探索できます。複数枚構成の光学系に光線を通し、ピントと絞りをリアルタイムで動かし、レンズ1枚ごとの詳細を調べ、色収差を解析できます。",
  "home.search.heading": "レンズや発明者を探す",
  "home.search.description":
    "レンズ名、特許番号、発明者名で検索できます。完全に一致した場合は、そのページを直接開きます。",
  "home.cards.libraryCount": { other: "インタラクティブな断面図 {count}点" },
  "home.cards.makers": "メーカーから探す",
  "home.cards.makerCount": { other: "{count}社" },
  "home.cards.viewer": "ビューアーを開く",
  "home.cards.viewerFallback": "レンズを見る",
  "home.cards.builder": "レンズビルダー",
  "home.cards.builderDescription": "自分でレンズを設計し、その場で光線追跡",
  "home.cards.new": "新機能",
  "home.cards.startHere": "はじめての方へ",
  "home.cards.startHereDescription": "レンズ設計は初めてですか？ 基礎から始めましょう →",
  "home.indexes.label": "カタログの索引",
  "home.indexes.heading": "索引から探す",
  "home.viewed.label": "最近開いたレンズ",
  "home.viewed.heading": "最近見たレンズ",
  "home.viewed.clear": "消去",
  "home.recent.heading": "最近追加したレンズ",
  "home.recent.all": "すべての更新を見る →",
  "home.articles.heading": "記事とガイド",
  "home.articles.all": "すべての記事を見る →",
  "home.stats.models": "特許に基づく光学モデル",
  "home.stats.articles": { other: "幅広いテーマの記事とガイド {count}本" },
  "home.aboutSite": "Surface & Stopについて",
  "home.aboutAuthor": "運営者について",
  "home.feeds.lenses": "新着レンズのRSS",
  "home.feeds.articles": "新着記事のRSS",
  "home.feeds.changelog": "更新履歴のRSS",
  "home.sitemap": "サイトマップ",
} satisfies TranslationOf<typeof source>;

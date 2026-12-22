import type { TranslationOf } from "../../types.js";
import type { pages as source } from "../en/pages.js";

export const pages = {
  "pages.mount.title": "{mount}用レンズの構成図",
  "pages.mount.heading": "{mount}用レンズ",
  "pages.mount.diagramCount": { other: "インタラクティブなレンズ構成図 {count}点" },
  "pages.mount.description":
    "特許データに基づく{mount}用レンズの構成図{count}点を、光線追跡と光学解析で詳しく見られます。",
  "pages.mount.descriptionWithSummary":
    "{summary} 特許データに基づく{mount}用レンズの構成図{count}点を、光学解析で詳しく見られます。",
  "pages.mount.makersLabel": "このマウント用のレンズがあるメーカー",

  "pages.mounts.heading": "レンズマウント",
  "pages.mounts.description":
    "特許データに基づくカメラ用レンズの構成図をマウント別に掲載しています。対応マウント：{mounts}。",
  "pages.mounts.jumpLabel": "マウントへ移動",
  "pages.mounts.lensCount": { other: "（{count}本）" },
} satisfies TranslationOf<typeof source>;

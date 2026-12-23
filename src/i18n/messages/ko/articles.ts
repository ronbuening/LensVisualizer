import type { TranslationOf } from "../../types.js";
import type { articles as source } from "../en/articles.js";

export const articles = {
  "articles.description":
    "광학 설계, 렌즈 수차, 카메라 렌즈의 원리를 설명하는 영어 글과 가이드 {count}편을 모았습니다.",
  "articles.heading": "모든 글",
  "articles.intro": "광학 설계와 렌즈 기술에 관한 영어 글과 가이드 {count}편입니다.",
  "articles.feed": "새 글 구독",
  "articles.gettingStarted": "시작하기",
  "articles.series": "{count}부작 시리즈",
  "articles.toc.title": "이 페이지의 내용",
  "articles.toc.open": "목차 열기",
  "articles.toc.close": "목차 닫기",
  "articles.toc.show": "목차",
  "articles.toc.hide": "닫기",
  "articles.updates.description":
    "Surface & Stop의 최근 업데이트입니다. 새로 추가된 렌즈와 함께 새 기능, 수정, 개선 사항의 변경 내역(영어)을 볼 수 있으며, 그 이전의 업데이트는 월별 보관함에 있습니다.",
  "articles.updates.intro":
    "{months}의 변경 내역(영어)과 새로 추가된 렌즈입니다. 월별 보관 페이지도 따로 마련되어 있습니다.",
  "articles.updates.changelog": "변경 내역",
  "articles.updates.changelogFeed": "변경 내역 구독",
  "articles.updates.noChangelog": "해당 월의 변경 내역이 없습니다.",
  "articles.updates.lenses": "추가된 렌즈",
  "articles.updates.noLenses": "해당 월에 추가된 렌즈가 없습니다.",
  "articles.updates.archive": "월별 보관함",
  "articles.updates.monthTitle": "{month} 업데이트",
  "articles.updates.monthDescription": "{month} Surface & Stop의 모든 변경 사항: {entries}, {diagrams}.",
  "articles.updates.monthIntro": "{month}의 업데이트: {entries}, {lenses}.",
  "articles.updates.entries": { other: "변경 내역 {count}건" },
  "articles.updates.newLenses": { other: "새로 추가된 렌즈 {count}개" },
  "articles.updates.newDiagrams": { other: "새로 추가된 렌즈 구성도 {count}개" },
  "articles.updates.count": { other: "업데이트 {count}건" },
  "articles.updates.lensCount": { other: "렌즈 {count}개" },
  "articles.changeType.feature": "신규",
  "articles.changeType.fix": "수정",
  "articles.changeType.lens": "렌즈",
  "articles.changeType.improvement": "개선",
  "articles.changeType.article": "글",
} satisfies TranslationOf<typeof source>;

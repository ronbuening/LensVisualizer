import type { TranslationOf } from "../../types.js";
import type { home as source } from "../en/home.js";

export const home = {
  "home.title": "인터랙티브 렌즈 단면도 뷰어",
  "home.description":
    "실제 카메라 렌즈의 설계를 인터랙티브 단면도로 살펴볼 수 있습니다. 광선 추적, 초점과 조리개 조절, 개별 렌즈 정보, 색수차 분석을 지원하며, 광학 특허 데이터를 바탕으로 합니다.",
  "home.logoAlt": "Surface & Stop 렌즈 마크",
  "home.tagline": "카메라 렌즈의 인터랙티브 단면도 뷰어",
  "home.intro":
    "광학 특허 데이터로 재현한 실제 카메라 렌즈의 설계를 살펴볼 수 있습니다. 여러 매로 구성된 광학계에 광선을 통과시키고, 초점과 조리개를 실시간으로 조절하며, 개별 렌즈를 자세히 확인하고 색수차를 분석할 수 있습니다.",
  "home.search.heading": "렌즈·발명자 찾기",
  "home.search.description":
    "렌즈 이름, 특허 번호, 발명자 이름으로 검색합니다. 정확히 일치하면 해당 페이지가 바로 열립니다.",
  "home.cards.libraryCount": { other: "인터랙티브 구성도 {count}개" },
  "home.cards.makers": "제조사별 보기",
  "home.cards.makerCount": { other: "제조사 {count}곳" },
  "home.cards.viewer": "뷰어 열기",
  "home.cards.viewerFallback": "렌즈 살펴보기",
  "home.cards.builder": "렌즈 빌더",
  "home.cards.builderDescription": "렌즈를 직접 설계하고 실시간으로 광선 추적",
  "home.cards.new": "신규",
  "home.cards.startHere": "시작하기",
  "home.cards.startHereDescription": "렌즈 설계가 처음이라면 기초부터 →",
  "home.indexes.label": "카탈로그 색인",
  "home.indexes.heading": "색인으로 찾기",
  "home.viewed.label": "최근에 연 렌즈",
  "home.viewed.heading": "최근 본 렌즈",
  "home.viewed.clear": "지우기",
  "home.recent.heading": "최근 추가된 렌즈",
  "home.recent.all": "모든 업데이트 보기 →",
  "home.articles.heading": "글과 가이드",
  "home.articles.all": "모든 글 보기 →",
  "home.stats.models": "특허에 기반한 광학 모델",
  "home.stats.articles": { other: "다양한 주제의 글과 가이드 {count}편" },
  "home.aboutSite": "Surface & Stop 소개",
  "home.aboutAuthor": "제작자 소개",
  "home.feeds.lenses": "새 렌즈 RSS",
  "home.feeds.articles": "새 글 RSS",
  "home.feeds.changelog": "변경 내역 RSS",
  "home.sitemap": "사이트맵",
} satisfies TranslationOf<typeof source>;

import type { TranslationOf } from "../../types.js";
import type { nav as source } from "../en/nav.js";

export const nav = {
  "nav.home": "홈",
  "nav.search": "검색",
  "nav.lenses": "렌즈",
  "nav.lensLibrary": "렌즈 라이브러리",
  "nav.makers": "제조사",
  "nav.mounts": "마운트",
  "nav.formats": "포맷",
  "nav.teleconverters": "텔레컨버터",
  "nav.patents": "특허",
  "nav.authors": "발명자",
  "nav.relationships": "관계도",
  "nav.articles": "글",
  "nav.updates": "업데이트",
  "nav.language": "언어: {language}",
} satisfies TranslationOf<typeof source>;

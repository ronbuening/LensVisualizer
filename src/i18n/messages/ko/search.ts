import type { TranslationOf } from "../../types.js";
import type { search as source } from "../en/search.js";

export const search = {
  "search.title": "렌즈 특허·발명자 검색",
  "search.description": "Surface & Stop에서 카메라 렌즈 이름, 광학 특허 번호, 발명자 이름으로 검색할 수 있습니다.",
  "search.structuredName": "렌즈 특허 검색",
  "search.heading": "카탈로그 검색",
  "search.intro":
    "이름이나 특허 번호로 인터랙티브 렌즈 구성도를 찾을 수 있습니다. 발명자별 관련 특허 목록도 열 수 있습니다.",
  "search.box.label": "카탈로그 검색",
  "search.box.inputLabel": "렌즈·특허·발명자 검색",
  "search.box.placeholder": "렌즈 이름, 특허 번호, 발명자",
  "search.box.submit": "검색",
  "search.suggestions.label": "카탈로그 검색 제안",
  "search.suggestions.none": "일치하는 항목이 없습니다.",
  "search.suggestions.all": "모든 결과 보기 →",
  "search.suggestions.author": { other: "발명자 · 특허 {count}건" },
  "search.suggestions.teleconverter": "텔레컨버터 · {factor}×",
  "search.suggestions.patent": "특허 · {lens}",
  "search.suggestions.unnamedPatent": "특허",
  "search.suggestions.lens": "렌즈",
  "search.results.prompt":
    "렌즈나 텔레컨버터 이름, 공개된 특허 번호 또는 발명자 이름을 입력하면 카탈로그를 검색합니다.",
  "search.results.none":
    "“{query}”에 대한 검색 결과가 없습니다. 이름을 더 짧게 입력하거나 특허 번호를 문장 부호 없이 입력하세요.",
  "search.results.count": { other: "“{query}” 검색 결과 {count}건" },
  "search.results.limit": "처음 {limit}건을 표시합니다. 검색어를 더 구체적으로 입력하세요.",
  "search.results.lenses": "렌즈 이름",
  "search.results.patents": "특허 번호",
  "search.results.teleconverterMeta": { other: "— {factor}× · 호환 렌즈 {count}개" },
  "search.results.authorMeta": { other: "— 특허 {count}건" },
} satisfies TranslationOf<typeof source>;

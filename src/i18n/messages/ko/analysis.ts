import type { TranslationOf } from "../../types.js";
import type { analysis as source } from "../en/analysis.js";

export const analysis = {
  "analysis.summary.label": "요약",
  "analysis.summary.description": "현재 초점, 줌, 조리개에서의 주요 근축값과 대표 수차.",
  "analysis.aberrations.label": "수차",
  "analysis.aberrations.description": "구면수차, 상면만곡, 비점수차.",
  "analysis.chromatic.label": "색수차",
  "analysis.chromatic.description": "축상 색수차(LoCA)와 배율 색수차(TCA). 파장별 초점과 광선 팬도 함께 표시합니다.",
  "analysis.coma.label": "코마수차",
  "analysis.coma.description": "축외 광선의 도달 분포와 광선 팬으로 화면 각 위치의 코마 플레어를 보여 줍니다.",
  "analysis.mtf.label": "MTF",
  "analysis.mtf.description": "현재 렌즈 설정에서 상고와 공간 주파수에 따라 계산한 콘트라스트 재현.",
  "analysis.bokeh.label": "보케",
  "analysis.bokeh.description": "화면 각 위치에서 초점이 벗어난 점상의 형태와 구조.",
  "analysis.distortion.label": "왜곡",
  "analysis.distortion.description": "배럴형·핀쿠션형 왜곡수차. 직선이 화면 주변부로 갈수록 휘는 모습을 보여 줍니다.",
  "analysis.breathing.label": "브리딩",
  "analysis.breathing.description": "초점을 무한대에서 근접으로 옮길 때 일어나는 화각과 초점거리의 변화.",
  "analysis.breathing.descriptionFixedFocus": "고정 초점이므로 표시할 브리딩이 없습니다",
  "analysis.breathing.descriptionFinite": "가장 먼 초점에서 근접 초점까지 옮길 때 일어나는 화각과 초점거리의 변화.",
  "analysis.breathing.descriptionFinitePair": "각 렌즈의 초점 범위에서 일어나는 화각과 초점거리의 변화.",
  "analysis.vignetting.label": "비네팅",
  "analysis.vignetting.description": "화면 중심에서 모서리까지의 상대 조도와 주변 광량 저하.",
  "analysis.pupils.label": "동공",
  "analysis.pupils.description": "입사동과 출사동의 위치, 그리고 화각에 따른 이동.",
  "analysis.fieldMap.label": "화면 맵",
  "analysis.fieldMap.description": "두 가지 측정값을 등고선과 색으로 화면 전체에 겹쳐 표시합니다.",
  "analysis.drawerLabel": "{tab} 분석",
  "analysis.held": "슬라이더를 멈추면 갱신됩니다.",
  "analysis.foldedNotice":
    "반사경으로 접힌 광로입니다. 분석에는 설계 광로를 지나는 광선만 포함하며, 미광, 배플, 반사경의 반사율은 모델링하지 않습니다.",
  "analysis.movementNotice":
    "틸트나 시프트를 적용하는 동안에는 이 분석 탭을 사용할 수 없습니다. 각 항목이 고정 센서를 기준으로 한 추적을 지원할 때까지, 렌즈가 중앙에 있을 때의 계산은 표시하지 않습니다.",
  "analysis.fisheyeNotice":
    "원형 어안 투영({projection}): 화각 {field}°. 투영을 반영하는 탭은 기울기로 안전하게 계산할 수 있는 범위를 넘는 화각에서도 방향 벡터로 광선을 추적합니다. 기울기만 사용하는 항목은 검증된 추적 범위 안에서만 계산합니다.",
  "analysis.fisheyeCircleNotice":
    "원형 어안 투영({projection}): 화각 {field}°, 이미지 서클 {circle}\u00a0mm. 투영을 반영하는 탭은 기울기로 안전하게 계산할 수 있는 범위를 넘는 화각에서도 방향 벡터로 광선을 추적합니다. 기울기만 사용하는 항목은 검증된 추적 범위 안에서만 계산합니다.",
  "analysis.equidistant": "등거리",
  "analysis.equisolid": "등입체각",
} satisfies TranslationOf<typeof source>;

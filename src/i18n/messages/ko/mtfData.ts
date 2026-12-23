import type { TranslationOf } from "../../types.js";
import type { mtfData as source } from "../en/mtfData.js";

export const mtfData = {
  "mtfData.warning": "이 그래프의 데이터 제한",
  "mtfData.warningCount": "이 그래프의 데이터 제한({count}건)",
  "mtfData.notesCount": "이 렌즈의 데이터에 관한 참고 사항({count}건)",
  "mtfData.showAnyway": "그래도 표시",
  "mtfData.atStation": "{station}: {text}",
  "mtfData.namesMore": "{names} 외 {count}매",
  "mtfData.namesInLens": "렌즈의 {names}",
  "mtfData.namesInConverter": "텔레컨버터의 {names}",
  "mtfData.referenceOnly":
    "{gap} 이 렌즈 데이터로는 {spectrum} MTF를 계산할 수 없습니다. 그래프는 기준 파장 {wavelength}\u00a0nm만으로 계산한 것이므로 색수차가 빠져 있습니다.",
  "mtfData.partialLine": {
    other:
      "유리 렌즈 {total}매 중 {count}매는 적색·청색 굴절률의 실측값은 있지만 g선 굴절률의 실측값이 없어, g선을 추정했습니다.",
  },
  "mtfData.partialLineOthers": {
    other: "다른 {count}매는 {references} 값만 알려져 있어 분산을 추정했습니다.",
  },
  "mtfData.partialLineNames": "추정한 렌즈: {names}.",
  "mtfData.everyGlass": "모든 유리가 {references} 값만 알려져 있어 분산은 모두 추정값입니다.",
  "mtfData.someGlasses": {
    other: "유리 렌즈 {total}매 중 {count}매({names})는 {references} 값만 알려져 있어 분산을 추정했습니다.",
  },
  "mtfData.estimatedLine": "선택한 파장의 굴절률은 추정값입니다.",
  "mtfData.estimatedPhotopic": "1차 색수차는 정확하지만, 이 명소시 곡선의 2차 스펙트럼은 근삿값입니다.",
  "mtfData.estimatedCdf": "1차 색수차는 정확하지만, 이 C/d/F 곡선의 2차 스펙트럼은 근삿값입니다.",
  "mtfData.planeInFront":
    "데이터에 지정된 상면이 이 렌즈 데이터의 근축 초점보다 {offset}\u00a0mm 앞에 있습니다. 즉 렌즈 데이터의 백포커스가 면 데이터와 맞지 않습니다.",
  "mtfData.planeBehind":
    "데이터에 지정된 상면이 이 렌즈 데이터의 근축 초점보다 {offset}\u00a0mm 뒤에 있습니다. 즉 렌즈 데이터의 백포커스가 면 데이터와 맞지 않습니다.",
  "mtfData.planeRefocused": "이 곡선은 설계 상면 대신 축상 최적 초점에 맞춰 초점을 재조정한 것입니다.",
  "mtfData.planeOutOfFocus": "이 곡선은 데이터에 지정된 상면에서 계산한 것으로, 초점이 맞지 않은 상태입니다.",
  "mtfData.fieldEndsAperture":
    "모델링한 유효경 때문에 화면이 {edge}\u00a0mm에서 끝나, 포맷 모서리인 {corner}\u00a0mm에 미치지 못합니다.",
  "mtfData.fieldEndsAnnulus":
    "모델링한 화면은 고리 영역의 기준 광선 쌍이 온전하지 않게 되는 {edge}\u00a0mm에서 끝나, 포맷 모서리인 {corner}\u00a0mm에 미치지 못합니다.",
  "mtfData.uncharted": {
    other: "화면 위치 {total}개 중 {count}개는 그 바깥에 있어 그래프에 표시하지 않습니다.",
  },
  "mtfData.scale":
    "렌즈 데이터의 초점거리({design}\u00a0mm)는 제조사 표기 {marketed}\u00a0mm와 {percent}% 다릅니다. 따라서 lp/mm 단위의 주파수는 실제 생산된 렌즈가 아니라 렌즈 데이터의 축척에 따른 값입니다.",
  "mtfData.omittedCoefficients": { other: "출처에 {surfaces}번 면의 비구면 계수가 빠져 있습니다: {note}" },
  "mtfData.omittedTerms": { other: "출처에 {surfaces}번 면의 비구면 항 일부가 비어 있습니다: {note}" },
  "mtfData.omittedTermsZero": "이 곡선은 해당 항을 0으로 보고 계산한 것입니다.",
  "mtfData.omittedEquation": { other: "출처에 {surfaces}번 면의 비구면 식이 없거나 모호합니다: {note}" },
  "mtfData.omittedEquationRead": "이 곡선은 여기에 기록된 해석을 바탕으로 합니다.",
  "mtfData.standIn": "이 곡선은 렌즈 자체가 아니라, 대신 모델링한 설계의 특성을 나타냅니다.",
  "mtfData.aperturesEstimated": "축외 곡선은 출처에 적힌 값이 아니라 추정하거나 재구성한 유효경에 따라 달라집니다.",
  "mtfData.aperturesMeasured":
    "출처의 도면에서 측정한 유효경에는 측정 불확도가 있으며, 축외 곡선은 그 측정값에 따라 달라집니다.",
  "mtfData.erratumOne":
    "인쇄된 값 하나({surface}번 면, {field})가 출처 자체의 데이터와 모순되어 여기서는 바로잡았습니다. 출처에 인쇄된 값: {printed}, 이 렌즈 데이터에 사용한 값: {applied}.",
  "mtfData.erratumMany": "인쇄된 값 {count}개({values})가 출처 자체의 데이터와 모순되어 여기서는 바로잡았습니다.",
  "mtfData.erratumValue": "{surface}번 면, {field}",
  "mtfData.erratumPlane": "평면(곡률반경 무한대)",
  "mtfData.inconsistent":
    "출처의 렌즈 데이터에 모순이 있고 그 원인을 가려내지 못했으므로, 이 곡선은 인쇄된 표를 그대로 계산한 것입니다: {notes}",
  "mtfData.foldedModel": "유효 반경은 추정값입니다. 모델에는 배플, 미광, 거울의 반사율이 포함되지 않습니다.",
  "mtfData.foldedDisc": "중앙 차폐의 반지름은 데이터에 지정된 차폐판 {label}에 따라 {radius}\u00a0mm로 정합니다.",
  "mtfData.foldedAnnulus":
    "광선 추적에는 데이터에 지정된 차폐 형상을 사용합니다. 고리 영역 기준의 안쪽 반지름은 {radius}\u00a0mm로 합니다.",
  "mtfData.tracedScale":
    "고리 영역 광선 쌍을 추적해 구한 상의 축척({traced}\u00a0mm)은 데이터에 적힌 설계 초점거리({declared}\u00a0mm)와 {percent}% 다릅니다. 주파수에는 추적으로 구한 축척을 사용합니다.",
} satisfies TranslationOf<typeof source>;

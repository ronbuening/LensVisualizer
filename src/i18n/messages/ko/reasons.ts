import type { TranslationOf } from "../../types.js";
import type { reasons as source } from "../en/reasons.js";

export const reasons = {
  "reasons.finiteFocus":
    "유한 거리 전용 렌즈에서는 아직 사용할 수 없습니다. 이 분석은 무한대에 있는 물체를 추적합니다.",
  "reasons.finiteFocusMovedPupils":
    "유한 거리 전용 렌즈에서는 아직 사용할 수 없습니다. 원근 제어의 동공 샘플링은 무한대에 있는 물체를 추적합니다.",
  "reasons.axialFieldCurvature": "접힌 광로에서 상면만곡과 비점수차를 구하려면 광축에 수직인 상면이 필요합니다.",
  "reasons.axialComa": "접힌 광로에서 코마수차를 분석하려면 광축에 수직인 상면이 필요합니다.",
  "reasons.axialChromatic": "접힌 광로에서 색수차를 분석하려면 광축에 수직인 상면이 필요합니다.",
  "reasons.axialDistortion": "접힌 광로의 왜곡수차를 구하려면 광축에 수직인 상면이 필요합니다.",
  "reasons.axialVignetting": "접힌 광로에서 비네팅을 구하려면 광축에 수직인 상면이 필요합니다.",
  "reasons.axialMtf": "접힌 광로에서 MTF를 구하려면 광축에 수직인 상면이 필요합니다.",
  "reasons.axialWorkingFNumber": "접힌 광로에서 유효 F값을 구하려면 광축에 수직인 상면이 필요합니다.",
  "reasons.obstructedStop": "중앙 차폐가 있는 조리개에서는 이 분석 항목을 아직 사용할 수 없습니다.",
  "reasons.vignettingMovedPath": "이 광로의 비네팅은 틸트와 시프트가 없는 중앙 상태에서만 사용할 수 있습니다.",
  "reasons.fieldMovedPath":
    "틸트나 시프트를 적용하는 동안에는 이 광로에서 고정 센서 기준의 화면 분석을 사용할 수 없습니다.",
  "reasons.notMovementAware":
    "이 분석 항목은 아직 틸트와 시프트를 반영하지 않습니다. 틸트나 시프트를 적용하는 동안에는 렌즈가 중앙에 있을 때의 결과를 표시하지 않습니다.",
  "reasons.breathingFolded": "포커스 브리딩을 구하려면 근축 1차 계산이 필요하지만, 이 접힌 광로에는 아직 없습니다.",
  "reasons.finiteLaunch": "이 광로에서는 유한 거리에서 출발하는 광선을 아직 모델링하지 않았습니다.",
  "reasons.sphericalSidePlane": "옆을 향한 상면에서는 구면수차를 지원하지 않습니다.",
  "reasons.annulusPairBlocked": "이 조리개에서는 M1 고리 영역의 기준 광선 쌍이 가려집니다.",
  "reasons.focusVirtual": "축상 초점이 마지막 면보다 상류에 있는 허초점입니다.",
  "reasons.raysParallel": "통과한 광선이 서로 평행하므로, 유한한 거리에서 광축과 만나지 않습니다.",
  "reasons.tooFewPairs": "설계 광로를 따르는 광선 쌍이 너무 적어 구면수차를 계산할 수 없습니다.",
  "reasons.noOpenMarginal": "열린 고리 영역을 통과하는 주변광선 후보가 없습니다.",
  "reasons.noMarginalPair": "설계 광로를 따르는 주변광선 쌍이 없습니다.",
  "reasons.bestFocusUnreachable":
    "샘플링한 광선 가운데 마지막 면을 지난 뒤 최적 상면에 도달하지 못하는 광선이 있습니다.",
  "reasons.apertureClosed": "조리개가 닫혀 있습니다.",
  "reasons.defocusTooSmall": "디포커스 양이 너무 작아 보케 특성을 분류할 수 없습니다(최소 0.5\u00a0µm).",
  "reasons.noAxialField": "축상 화면 위치의 광선 조건을 구할 수 없습니다.",
  "reasons.noTransmittedAnnulus": "이 조리개에서는 빛이 통과하는 고리 영역이 없습니다.",
  "reasons.tooFewBlurRays": "상에 도달하는 설계 광로의 광선이 너무 적어 보케 특성을 분류할 수 없습니다.",
  "reasons.noAxialDirection": "마지막 광선 다발에 축 방향 성분이 없습니다.",
  "reasons.defocusPlanesUnreachable": "마지막 면을 지난 뒤 두 디포커스면에 모두 도달하는 광선이 너무 적습니다.",
} satisfies TranslationOf<typeof source>;

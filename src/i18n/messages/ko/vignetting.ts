import type { TranslationOf } from "../../types.js";
import type { vignetting as source } from "../en/vignetting.js";

export const vignetting = {
  "vignetting.title": "비네팅 / 상대 조도",
  "vignetting.helpLabel": "비네팅 도움말",
  "vignetting.help":
    "광선 통과율: 실제 구경 조리개 전체에 규칙적인 격자로 놓은 광선 가운데 모든 개구를 통과해 상면에 도달하는 비율입니다. OpticStudio의 Vignetting Diagram과 같은 방식으로 광선을 셉니다. 흡수나 코팅 손실을 포함하지 않는 기하광학적 절댓값이므로, 렌즈 테두리가 축상 광선 다발을 자르면 축상에서도 100%보다 낮습니다. 근접 초점에서는 각 화각의 광선이 초점이 맞은 물체면 위의 한 점에서 출발하며, 따로 안내가 있으면 무한대에서 들어옵니다. 화각은 어느 경우에나 주광선의 각도입니다. 상대 조도: OpticStudio와 마찬가지로 Rimmer의 방법으로 계산합니다. 투과한 각 광선을 기준 구면을 거쳐 결상점에 대응시키고, 상 공간의 방향 코사인으로 나타낸 광선 다발의 투영 입체각에 내부 투과율과 n′²의 가중치를 적용한 뒤 축상의 값으로 나눕니다.",
  "vignetting.helpDesign":
    "광선 통과율은 설계 광로를 지나 상면에 도달하는 광선 수를 축상에서 도달하는 광선 수로 나눈 값입니다. 상대 조도는 내부 투과율과 n′²의 가중치를 적용한 Rimmer의 투영 입체각을 축상의 값으로 나눈 값입니다. 중앙 차폐가 있는 조리개에서는 고리 영역의 두 기준 광선이 모두 상면에 도달해야 상대 조도의 기준이 정해집니다.",
  "vignetting.edgeUnvignetted": "주변부 광선 통과율",
  "vignetting.edgeIllumination": "주변부 상대 조도",
  "vignetting.field": "화각",
  "vignetting.obstruction": "공칭 중앙 차폐",
  "vignetting.obstructionOver": "개구 면적 대비 차폐판 면적",
  "vignetting.axialOpen": "축상 개구율",
  "vignetting.infinityObject.moved":
    "틸트나 시프트를 적용하는 동안에는 비네팅을 여전히 물체가 무한대에 있는 것으로 추적하므로, 이 촬영 거리에서 화면 모서리의 밝기는 근삿값입니다.",
  "vignetting.infinityObject.designPath":
    "반사 렌즈와 중앙 차폐가 있는 렌즈는 여전히 물체가 무한대에 있는 것으로 추적하므로, 이 촬영 거리에서 화면 모서리의 밝기는 근삿값입니다.",
  "vignetting.infinityObject.noRealObject":
    "이 설정에서는 모델링한 간격으로 초점이 맞는 실제 물체가 없습니다. 따라서 비네팅은 물체가 무한대에 있는 것으로 추적하며, 화면 모서리의 밝기는 근삿값입니다.",
  "vignetting.noteCovered": "축상에서 데이터에 지정된 차폐판이 현재 개구 전체를 가립니다.",
  "vignetting.noteNominal": "공칭 중앙 차폐는 데이터에 지정된 차폐판으로 구합니다.",
  "vignetting.noteShare":
    "광선 통과율은 축상에서 가려지지 않은 광선 다발에 대한 값입니다. 광로를 이탈한 광선은 두 곡선에서 모두 제외합니다.",
  "vignetting.noteEdge": "주변부: 차폐 {obstructed} · 광로 이탈 {offPath} · 비네팅 {vignetted}",
  "vignetting.noteUnaimed": "조리개 샘플 {count}개는 광선을 조준할 수 없어 두 수치에서 모두 제외했습니다.",
  "vignetting.noteUnresolved": "광선 {count}개는 설계 광로에서 추적을 끝내지 못하고 멈췄습니다.",
  "vignetting.noteFailed": "광선 {count}개는 수치 계산상의 이유로 추적에 실패해 두 수치에서 모두 제외했습니다.",
  "vignetting.noteEffect":
    "이런 광선이 광선 다발과 맞닿아 있으면 상대 조도가 대략 그 비율만큼, 최대 약 0.35%까지 달라질 수 있습니다. 이보다 많으면 그 화각의 값은 표시하지 않습니다.",
  "vignetting.chart.noData": "데이터가 부족해 비네팅 곡선을 그릴 수 없습니다.",
  "vignetting.chart.yAxis": "조도",
  "vignetting.chart.unvignetted": "광선 통과율",
  "vignetting.chart.relative": "상대 조도",
  "vignetting.reason.invalidState": "비네팅을 계산하려면 이 렌즈 상태의 조리개 반지름과 화각이 0보다 커야 합니다.",
  "vignetting.reason.unsupportedPath":
    "조리개 격자는 어안 투영, 회절면이나 기울어진 광학면, 결상 광로가 확정되지 않은 접힌 광학계를 지원하지 않습니다.",
  "vignetting.reason.tiltedPlane":
    "비네팅을 계산하려면 중심이 광축에 있고, 광축에 수직이며, 광축 방향을 향한 상면이 필요합니다.",
  "vignetting.reason.boundingSphere":
    "이 렌즈의 가장 넓은 화각에서는 광선이 경계 구면에서 출발하며, 조리개 격자는 이를 지원하지 않습니다.",
  "vignetting.reason.noLaunch": "이 화각의 광선을 출발시킬 주광선이 없음",
  "vignetting.reason.tooManyLost": "조준하거나 추적하지 못한 조리개 샘플이 1%를 넘음",
  "vignetting.reason.noImagePoint": "상대 조도에 필요한 주광선의 결상점이 없음",
  "vignetting.reason.noAnnulus": "상대 조도에 필요한 고리 영역의 두 기준 광선이 모두 상면에 도달하지는 않음",
  "vignetting.reason.sphereMissed": "기준 구면을 벗어나는 광선이 있어 상대 조도를 계산하지 않음",
  "vignetting.reason.notLocalized": "광선이 결상점에서 너무 멀리 벗어나 Rimmer의 방법을 적용할 수 없음",
  "vignetting.reason.unresolved":
    "광선 다발과 맞닿은 샘플 중 조준하거나 추적하지 못한 샘플이 투과한 샘플의 0.35%를 넘음",
  "vignetting.reason.cosineFolds": "방향 코사인 공간에서 광선 다발이 접혀 Rimmer의 방법을 적용할 수 없음",
  "vignetting.reason.tooThin": "광선 다발이 너무 가늘어 계산용 셀을 구성할 수 없음",
  "vignetting.reason.noAxis": "상대 조도에 필요한 축상의 값이 없음",
  "vignetting.reason.noImagePointDesign": "상대 조도에 필요한 결상점과 출사동이 없음",
  "vignetting.reason.noAxisDesign": "정규화에 필요한 축상 광선 다발의 측정값이 없음",
  "vignetting.fieldGap": "{angle}°: {reason}",
  "vignetting.fieldGaps": "값이 없는 화각 — {fields}.",
  "vignetting.noSample": "측정된 샘플이 없습니다.",
  "vignetting.lastSample": "마지막으로 측정된 샘플은 화각 {angle}° 위치입니다.",
  "vignetting.pairLimit": "고리 영역의 광선쌍이 온전한 한계 화각: {angle}°.",
  "vignetting.pupils.title": "동공 수차(화각에 따른 EP·XP 이동)",
  "vignetting.pupils.paraxialEp": "근축 EP Z",
  "vignetting.pupils.paraxialXp": "근축 XP Z",
  "vignetting.pupils.fromStop": "조리개 기준",
  "vignetting.pupils.fromLastSurface": "마지막 면 기준",
  "vignetting.pupils.fromStopShort": "조리개 기준",
  "vignetting.pupils.telecentric": "∞(텔레센트릭)",
  "vignetting.pupils.needCollimated": "화각에 따른 동공 이동을 구하려면 물체 쪽 광선 다발이 평행광이어야 합니다.",
  "vignetting.pupils.unusable": "이 렌즈 상태에서는 동공 수차를 계산할 수 없습니다.",
  "vignetting.pupils.maxEp": "최대 EP 이동",
  "vignetting.pupils.maxXp": "최대 XP 이동",
  "vignetting.pupils.epZ": "EP Z",
  "vignetting.pupils.noData": "데이터가 부족해 동공 수차 곡선을 그릴 수 없습니다.",
  "vignetting.pupils.yAxis": "이동(mm)",
  "vignetting.pupils.xpTelecentric": "XP는 ∞(텔레센트릭)",
  "vignetting.pupils.epShift": "EP 이동",
  "vignetting.pupils.xpShift": "XP 이동",
  "vignetting.pupils.gapPair": "값이 없는 첫 샘플은 {field} 위치이며, 여기서 고리 영역의 광선쌍이 온전하지 않습니다.",
  "vignetting.pupils.gapUndefined":
    "값이 없는 첫 샘플은 {field} 위치이며, 여기서 고리 영역의 광선으로 유한한 동공 이동을 정할 수 없습니다.",
  "vignetting.pupils.gapField": "{angle}°({share}%)",
  "vignetting.pupils.noExit": "출사동의 이동을 구할 수 없습니다.",
  "vignetting.pupils.exitEnds": "출사동 곡선은 {angle}°(반화각의 {share}%)에서 끝납니다.",
} satisfies TranslationOf<typeof source>;

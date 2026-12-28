import type { TranslationOf } from "../../types.js";
import type { mtfNotes as source } from "../en/mtfNotes.js";

export const mtfNotes = {
  "mtfNotes.spectrum.reference": "기준 파장",
  "mtfNotes.spectrum.single": "단일 파장",
  "mtfNotes.spectrum.cdf": "C/d/F",
  "mtfNotes.spectrum.photopic": "명소시",
  "mtfNotes.gap.partialDispersion": "저분산 유리(ν{line} {vd})의 부분분산 데이터가 없어",
  "mtfNotes.gap.eLine": "e선 기준 유리의 카탈로그 분산 데이터가 없어",
  "mtfNotes.gap.abbe": "아베수가 없는 유리가 있어",
  "mtfNotes.gap.span": "실측 분산 폭을 사용할 수 없는 유리가 있어",
  "mtfNotes.spectrumUnavailable": "{gap} {spectrum} MTF를 계산할 수 없습니다. 기준 파장 MTF는 계속 사용할 수 있습니다.",
  "mtfNotes.spectrumFallback": "{gap} {spectrum} MTF를 계산할 수 없으므로, 기준 파장으로 표시합니다.",
  "mtfNotes.reference": "n{line}·ν{line}",
  "mtfNotes.dispersion.reference": { other: "유리 렌즈 {count}매의 분산은 {references} 값으로 추정했습니다." },
  "mtfNotes.dispersion.partial": {
    other: "유리 렌즈 {count}매의 분산은 적색·청색의 실측 굴절률과 추정한 g선 굴절률로 추정했습니다.",
  },
  "mtfNotes.dispersion.both":
    "{total}의 분산은 추정값입니다. 추정 근거: {references} 값({some}), 적색·청색의 실측 굴절률과 추정한 g선 굴절률({rest}).",
  "mtfNotes.dispersion.glasses": { other: "유리 렌즈 {count}매" },
  "mtfNotes.glasses.reference": {
    other: "유리 렌즈 {count}매는 {references} 값만 알려져 있어, 정상 유리 기준선의 부분분산으로 분산을 추정했습니다.",
  },
  "mtfNotes.glasses.partial": {
    other: "유리 렌즈 {count}매는 적색·청색 굴절률이 실측값이고 g선 굴절률은 추정값입니다.",
  },
  "mtfNotes.glasses.effect": "1차 색수차는 정확하지만 2차 스펙트럼은 근삿값입니다.",
  "mtfNotes.fisheye":
    "어안 투영에서는 MTF를 계산할 수 없습니다. 화면 축에 한 자오선을 따른 상고가 아니라 투영 방식에 따른 대응 관계가 필요합니다.",
  "mtfNotes.folded": "접힌 광로의 기하광학적 MTF를 계산하려면 모든 면이 같은 축 위에 있어야 합니다.",
  "mtfNotes.annular":
    "고리 모양 개구에서는 MTF를 계산할 수 없습니다. 회절 계산에 중앙 차폐를 가로지르는 광로차가 필요합니다.",
  "mtfNotes.diffractive":
    "회절면이 있는 렌즈에서는 MTF를 계산할 수 없습니다. 스펙트럼 계산에 파장에 따라 달라지는 회절 차수의 모델이 필요합니다.",
  "mtfNotes.blocking":
    "차폐면이 있는 렌즈에서는 MTF를 계산할 수 없습니다. 동공 모델은 면을 차례로 지나는 굴절 광로를 가정합니다.",
  "mtfNotes.tiltedPlane":
    "MTF를 계산하려면 광축에 수직인 상면이 필요합니다. 기울어진 상면의 방향 코사인은 모델링하지 않았습니다.",
  "mtfNotes.backwardPlane":
    "MTF를 계산하려면 앞쪽을 향한 상면이 필요합니다. 상공간의 방향 코사인 모델은 축 방향 법선이 양(+)이라고 가정합니다.",
  "mtfNotes.physicalFrame":
    "MTF 필드 맵과 시프트 측정에는 알려진 프레임 크기, 광축에 수직인 평면 센서와 회전 대칭 굴절 렌즈가 필요합니다.",
  "mtfNotes.movement": "MTF를 계산하려면 렌즈 위치를 알아야 하며 틸트는 0°여야 합니다.",
  "mtfNotes.foldedDiffraction":
    "여기서는 회절을 반영한 MTF를 계산할 수 없습니다. 이 추정 방식은 동공을 자신과 어긋나게 겹치고, 어긋난 방향의 광선 도달 위치에서 위상을 읽으므로, 중앙 차폐를 가로지르는 위상이 올바르지 않습니다. 접힌 광로에서의 검증과, 반사를 거치는 광로 길이의 계산도 아직 필요합니다.",
  "mtfNotes.obstructedDiffraction":
    "동공을 어긋나게 겹치는 추정 방식으로는 중앙 차폐를 가로지르는 위상이 올바르지 않으므로, 회절을 반영한 MTF를 계산할 수 없습니다.",
  "mtfNotes.bothGeometric":
    "한쪽 또는 양쪽 렌즈에 회절 추정값이 없어, 이 비교에서는 두 렌즈 모두 기하광학적 MTF를 사용합니다.",
  "mtfNotes.foldedDistance":
    "이 광로의 MTF는 무한대 초점에서만 계산할 수 있습니다. 유한 거리에서 출발하는 광선은 아직 모델링하지 않았습니다.",
  "mtfNotes.finiteStation": "MTF를 계산하려면 출처로 확인된 유한 거리 초점 위치가 필요합니다.",
  "mtfNotes.documentedStation":
    "유한 거리의 MTF를 계산하려면 초점·줌 위치와 물체 거리의 기준이 명시적으로 기록되어 있어야 합니다. 무한대나 기록된 위치를 사용하세요. 보간한 초점 상태에서는 계산할 수 없습니다.",
  "mtfNotes.wavelength": "단일 파장 MTF를 계산하려면 {min}~{max}\u00a0nm의 유한한 파장이 필요합니다.",
  "mtfNotes.request": "MTF를 계산하려면 실제 개구, 화면 위치, 상공간 주파수가 모두 유한해야 합니다.",
  "mtfNotes.focusMode": "MTF를 계산하려면 상면의 초점 방식을 명시해야 합니다.",
  "mtfNotes.method": "MTF 계산 방식은 기하광학적 방식이나 회절 반영 방식이어야 합니다.",
  "mtfNotes.unverifiedScale": "lp/mm로 표시하려면 먼저 렌즈 데이터의 축척을 확인해야 합니다.",
  "mtfNotes.mixedReferences": "d선, D선, e선 굴절률이 섞여 있어, 모든 유리에 물리적 파장 데이터가 필요합니다.",
  "mtfNotes.simulation": "데이터에 지정된 렌즈 설계를 시뮬레이션한 것이며, 실제 생산된 렌즈를 측정한 결과가 아닙니다.",
  "mtfNotes.circularIris": "조리개는 원형으로 가정합니다. 데이터에 지정된 유효경과 유리 값은 근삿값일 수 있습니다.",
  "mtfNotes.excluded": "코팅, 제조 오차, 데이터에 빠진 센서 앞 광학 부재, 편광, 센서의 신호 처리는 포함하지 않습니다.",
  "mtfNotes.convergenceScope": "수치 계산이 수렴해도 출처의 렌즈 데이터가 정확하다는 것이 입증되지는 않습니다.",
  "mtfNotes.cylindricalImage":
    "원통형 상면(R = {radius}\u00a0mm): 상고와 주파수는 펼친 필름 위에서, 표시 중인 프레임 방향을 따라 측정합니다.",
  "mtfNotes.curvedImage":
    "곡면 상면(R = {radius}\u00a0mm): 상고는 광축에서 수직으로 잰 높이이며, 주파수는 상을 x/y 평면에 투영해 측정합니다.",
  "mtfNotes.isotropicPoint": "유한 거리의 광원은 등방성 점광원이며, 화각은 첫 번째 면의 정점에서 측정합니다.",
  "mtfNotes.scale":
    "렌즈 데이터의 초점거리({design}\u00a0mm)는 제조사 표기 {marketed}\u00a0mm와 {percent}% 다릅니다. lp/mm는 렌즈 데이터의 축척으로 표시합니다.",
  "mtfNotes.referencesConverted":
    "d선, D선, e선이 섞인 기준 굴절률은 호환되는 카탈로그 분산값을 이용해, 데이터에 지정된 각 굴절률을 기준점으로 삼아 d선 값으로 환산했습니다.",
  "mtfNotes.cdfEstimate":
    "C, d, F 세 파장에 의한 추정입니다. 입사 강도의 가중치는 같고, 상면은 하나이며, 배율 색수차는 그대로 유지합니다. 카메라의 광대역 응답이 아닙니다.",
  "mtfNotes.singleEstimate":
    "{wavelength}\u00a0nm 단일 파장에 의한 추정입니다. 화면 위치별 광선의 출발 조건과 축상 초점도 이 파장만으로 구합니다.",
  "mtfNotes.photopicEstimate":
    "9점 가우스-르장드르 구적법에 의한 명소시 계산입니다(470~650\u00a0nm, 등에너지 광원에 CIE 1924 V(λ) 적용). 상면은 하나이며, 배율 색수차는 그대로 유지합니다. 특정 카메라의 분광 응답이 아닙니다.",
  "mtfNotes.catalogProxies":
    "파장별 굴절률은 데이터에 지정된 굴절률에 맞춘, 호환되는 카탈로그 유리로 대신합니다. 실제 생산에 쓰인 유리의 종류나 MTF의 정확도를 입증하는 것은 아닙니다.",
  "mtfNotes.shiftSign":
    "초점 이동은 데이터에 지정된 상면의 법선(+z) 방향이 양(+)입니다. 되돌아오는 광선 다발에서는 양의 이동으로 마지막 광선 구간이 짧아집니다.",
  "mtfNotes.geometric":
    "기하광학적 MTF는 회절을 포함하지 않으므로, 회절 한계에 가깝게 수차가 잘 보정된 렌즈에서는 콘트라스트가 실제보다 높게 나올 수 있습니다.",
  "mtfNotes.diffraction":
    "회절을 반영한 MTF는 추적한 광선으로 계산합니다. 동공을 자신과 어긋나게 겹치고, 겹친 부분마다 광선이 도달하는 위치에서 위상을 구합니다. 렌즈의 실제 개구에 의한 회절을 포함하지만, 편광과 코팅의 영향은 포함하지 않는 스칼라 추정값입니다.",
  "mtfNotes.waiting": "추적 대기 중입니다.",
  "mtfNotes.converged": "샘플링이 MTF 차이 {tolerance} 이내로 수렴했습니다.",
  "mtfNotes.unconverged": "샘플링이 MTF 차이 {tolerance} 이내로 수렴하지 않았습니다.",
  "mtfNotes.noBand": "수렴 판정 범위({band}\u00a0lp/mm까지)에 요청한 양의 주파수가 없습니다.",
  "mtfNotes.phaseUnresolved": "동공 샘플링이 요청한 위상 변화를 충분히 분해하지 못했습니다.",
  "mtfNotes.secondComparison": "수렴 판정에 쓸 주파수가 적으므로, 격자 비교를 한 번 더 연속으로 통과해야 합니다.",
  "mtfNotes.noChief": "상면에 도달하는 유효한 주광선이 없습니다.",
  "mtfNotes.noReference": "설계 광로를 따라 상면에 도달하는 온전한 화면 기준 광선이 없습니다.",
  "mtfNotes.noChiefAtHeight": "이 상고에 도달하는 유효한 주광선이 없습니다.",
  "mtfNotes.noRays": "모델의 유효경을 지나 이 상고에 도달하는 광선이 없습니다.",
  "mtfNotes.littlePupil": "남은 동공이 너무 작아 MTF를 추정할 수 없습니다.",
  "mtfNotes.launchPlane":
    "이 화면 위치의 광선은 조리개 위의 격자가 다루지 않는 경계 구에서 출발합니다. 따라서 동공은 조리개 위에서 고른 간격이 아니라, 출발면을 같은 크기의 칸으로 나누어 샘플링합니다.",
  "mtfNotes.clippedChief":
    "이 상고에서는 주광선이 유효경에 가려집니다. 곡선은 광선 다발 가운데 통과하는 부분으로 구한 것입니다.",
  "mtfNotes.openBorder":
    "통과한 광선이 샘플링한 동공 영역의 가장자리에 닿아 있습니다. 광량의 일부가 빠졌을 수 있습니다.",
  "mtfNotes.aimFailed":
    "{wavelength}\u00a0nm에서 조리개 위 {cells}분할 격자의 샘플을 하나도 조준할 수 없었습니다({reasons}).",
  "mtfNotes.aimCount": "{reason}: {count}개",
  "mtfNotes.aimChief": "조리개 중심을 지나는 주광선도 조준할 수 없었습니다({reason}).",
  "mtfNotes.outsideModel":
    "모델링한 화면의 바깥입니다. {height}\u00a0mm보다 바깥에서는 모델의 유효경을 지나는 빛이 없거나, 위치를 정할 주광선이 없습니다.",
  "mtfNotes.outsideAnnulus":
    "모델링한 화면의 바깥입니다. 화면 기준 광선이 온전하게 갖춰지는 범위는 {height}\u00a0mm까지입니다.",
  "mtfNotes.unresolved": { other: "동공 샘플 {count}개를 조준하거나 추적할 수 없었습니다. {details}" },
  "mtfNotes.unresolvedBound": {
    other: "통과하는 광선 다발에 맞닿은 {count}개(광량의 {share}%)는 제외했습니다. MTF 오차는 {bound} 이하입니다.",
  },
  "mtfNotes.unresolvedFoldedBound": {
    other:
      "통과하는 광선 다발에 맞닿은 {count}개(광량의 {share}%)는 제외했습니다. 제외한 광량에 의한 MTF 오차는 {bound} 이하입니다.",
  },
  "mtfNotes.unresolvedDiffraction": {
    other:
      "통과하는 광선 다발에 맞닿은 {count}개(광량의 {share}%)는 제외했습니다. 회절 추정에는 이 광량이 반영되지 않습니다.",
  },
  "mtfNotes.unresolvedAway": { other: "{count}개는 빛이 통과하는 칸에 닿지 않으므로 집계하지 않았습니다." },
  "mtfNotes.tooMuchUnresolved": {
    other:
      "통과하는 광선 다발에 맞닿은 동공 샘플 {count}개를 조준하거나 추적할 수 없었습니다. 광선 다발 광량의 {share}%에 해당하며, MTF를 추정하기에는 너무 많습니다.",
  },
  "mtfNotes.moreAway": { other: "그 밖의 {count}개는 빛이 통과하는 칸에 닿지 않습니다." },
  "mtfNotes.offPath": { other: "광로를 벗어난 동공 샘플 {count}개를 통과하는 광선 다발에서 제외했습니다." },
  "mtfNotes.straddling":
    "동공을 어긋나게 겹친 광선 쌍의 {share}%가 통과하는 광선 다발의 빈틈을 사이에 두고 있습니다. 회절 추정에서는 그 위상을 근사합니다.",
  "mtfNotes.undersampled":
    "{frequency}\u00a0lp/mm 이상에서는 빛이 통과하는 이웃한 동공 칸 사이에서, 연속으로 펼친 위상이 4분의 1주기를 넘게 변합니다.",
  "mtfNotes.unconfirmed":
    "직전 격자는 {frequency}\u00a0lp/mm 이상에서 위상을 샘플링하기에 부족했으므로, 그 범위의 수렴을 확인할 수 없습니다.",
  "mtfNotes.noFiner": "{size}분할보다 촘촘한 격자에서는 곡선을 얻지 못했습니다. {failed}분할의 결과: {failure}",
  "mtfNotes.error.heldNotFinite": "고정한 MTF 상면의 이동량은 유한한 값이어야 합니다.",
  "mtfNotes.error.heldOutside": "고정한 MTF 상면이 실제 광선의 마지막 구간 밖에 있습니다.",
  "mtfNotes.error.heldBefore": "고정한 MTF 상면이 마지막 면보다 앞에 있습니다.",
  "mtfNotes.error.worker": "백그라운드 MTF 계산에 실패했습니다. 다시 시도하거나 샘플링을 줄이세요.",
} satisfies TranslationOf<typeof source>;

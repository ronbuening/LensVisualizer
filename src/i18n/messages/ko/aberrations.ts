import type { TranslationOf } from "../../types.js";
import type { aberrations as source } from "../en/aberrations.js";

export const aberrations = {
  "aberrations.sa.intrinsicTitle": "렌즈 광축상의 구면수차(렌즈 고유)",
  "aberrations.sa.intrinsic": "이 구면수차는 렌즈 좌표계에서 구한 렌즈 자체의 값입니다.",
  "aberrations.sa.intrinsicWithField":
    "이 구면수차는 렌즈 좌표계에서 구한 렌즈 자체의 값입니다. 아래의 고정 센서 기준 화면 결과는 현재 틸트·시프트 상태에 맞춰 다시 계산합니다.",
  "aberrations.sa.title": "구면수차",
  "aberrations.sa.helpLabel": "구면수차 도움말",
  "aberrations.sa.helpZonal":
    "고리 영역의 구면수차는 주변광선의 초점에서 가장 안쪽 투과 광선의 초점을 뺀 값이며, 최종 광선의 진행 방향을 기준으로 부호를 붙입니다. 그래프는 기준 존에 대한 축 방향 초점 위치를 현재 조리개 반지름에 대한 비율별로 나타냅니다. 전방 보케는 광선이 고리 영역의 최적 초점에 이르기 전, 후방 보케는 지난 뒤의 상입니다. 설계 광로만 추적하며 미광은 제외합니다.",
  "aberrations.sa.help":
    "각 존은 실제 구경 조리개 반지름의 해당 비율 위치로 조준한 축상 광선입니다(광선 조준(ray aiming)을 켠 OpticStudio나 CODE V와 같은 방식). 가장 바깥쪽 존이 렌즈 테두리에서 잘리면 그다음 존으로 대신합니다. 그래프는 공통 최적 상면에서 실제 광선의 한쪽 횡수차를 축 근방의 실제 광선을 기준으로 나타냅니다. 구면수차 수치는 대칭인 ± 광선쌍으로 구하므로 잘린 존은 제외됩니다. 전방/후방 보케는 별도의 축상 진단으로, 최적 초점 앞뒤의 정해진 디포커스 위치까지 원형 광선 다발을 추적합니다. 따라서 가장자리가 밝은지 중심이 밝은지는 LSA의 부호만으로 추정하지 않고 보케 자체에서 판정합니다.",
  "aberrations.sa.undercorrected": "(보정 부족)",
  "aberrations.sa.overcorrected": "(보정 과잉)",
  "aberrations.sa.neutral": "(중립)",
  "aberrations.sa.zonalAcross": "고리 영역 전체의 구면수차 ",
  "aberrations.sa.stopRadii": "조리개 반지름 {inner}–{outer}\u00a0mm · 기준 {datum}\u00a0mm",
  "aberrations.sa.blurUnavailable": "전방/후방 보케를 계산할 수 없습니다. {reason}",
  "aberrations.sa.blurTitleZonal":
    "고리 영역의 최적 초점에서 ±{offset}\u00a0mm 떨어진 위치의 투과 광선으로 구한 전방/후방 보케 특성.",
  "aberrations.sa.blurTitle":
    "전방/후방 보케 특성: 최적 초점에서 ±{offset}\u00a0mm 떨어진 위치까지 축상의 원형 광선 다발을 추적해 반경별로 평균한 뒤, 중심과 가장자리의 밝기로 분류합니다. 눈에 보이는 보케 구조를 직접 나타내며, 보정 부족·보정 과잉이라는 렌즈 상태 표시와는 별개입니다.",
  "aberrations.sa.blur": "전방 / 후방 보케",
  "aberrations.sa.blurFront": "전방: {character}",
  "aberrations.sa.blurRear": "후방: {character}",
  "aberrations.sa.blurDetail": "(±{offset}\u00a0mm, 중심/가장자리 {front} / {rear})",
  "aberrations.sa.spreadTitle":
    "최적 초점 퍼짐: 현재 상태에서 가장 잘 맞는 상면에 도달한 축상 실제 광선 샘플의 RMS 퍼짐. 최적 상면을 현재 광선 다발로 구하므로 초점 조절에 따라 값이 달라집니다.",
  "aberrations.sa.spread": "최적 초점 퍼짐",
  "aberrations.sa.spreadDetail": "(최대 {peak}, 이동 {shift}\u00a0mm)",
  "aberrations.sa.lsaTitle":
    "종구면수차(LSA): 축 근방의 실제 광선을 기준으로 한 실제 주변광선의 축 방향 초점 이동. 음수는 보정 부족(주변광선의 초점이 렌즈에 더 가까움)을 뜻합니다.",
  "aberrations.sa.lsa": "LSA",
  "aberrations.sa.diagramZonal":
    "동공 존별 축 방향 초점 위치. 고리 영역의 기준에 대한 값이며, 최종 광선의 진행 방향을 기준으로 부호를 붙입니다.",
  "aberrations.sa.diagram":
    "공통 최적 상면에서 실제 광선의 한쪽 횡구면수차를, 축 근방의 실제 광선을 기준으로 동공 존별로 나타낸 그래프.",
  "aberrations.sa.pupilZone": "동공 존",
  "aberrations.sa.axisZonal": "고리 영역 기준 종구면수차(µm)",
  "aberrations.sa.axis": "최적 초점의 횡구면수차(µm)",
  "aberrations.fieldUnavailable": "틸트·시프트를 반영한 화면 분석을 사용할 수 없습니다.",
  "aberrations.curves.title": "상면만곡",
  "aberrations.curves.titleZone": "상면만곡 · 고리 영역 초점",
  "aberrations.curves.helpLabel": "상면만곡 도움말",
  "aberrations.curves.helpZone":
    "탄젠셜 초점은 자오면 안의 기준 광선쌍이 만나는 점이고, 새지털 초점은 대칭인 광선쌍이 자오면과 만나는 점입니다. 초점 이동은 같은 존의 축상 초점을 기준으로 하며, 곡면 상면의 새그를 반영합니다.",
  "aberrations.curves.zoneUnavailable": "이 렌즈 상태에서는 고리 영역의 화면 초점을 계산할 수 없습니다.",
  "aberrations.curves.help":
    "주광선 근방(parabasal) 광선과 실제 광선으로 구한 탄젠셜/새지털 상면만곡을 페츠발 상면과 함께 나타냅니다. 실제 광선 곡선은 실제 구경 조리개 위의 위치로 조준한 광선 팬을 추적합니다(광선 조준(ray aiming)을 켠 OpticStudio나 CODE V와 같은 방식). 주광선 근방 곡선은 주광선 둘레 0.01\u00a0mm의 광선쌍을 사용합니다. 남은 광선 팬이 주광선의 어느 한쪽에서라도 조리개 반지름의 4분의 1에 미치지 못하는 화면 위치에는 실제 광선의 점을 표시하지 않습니다. 한쪽으로 치우친 팬에서는 코마수차가 디포커스로 나타나기 때문입니다. 비점격차는 아래 항목에 있습니다.",
  "aberrations.curves.introZone":
    "중앙 차폐가 주광선을 막으므로 주광선 근방 곡선은 구할 수 없습니다. 그래프는 고리 영역의 탄젠셜 초점과 새지털 초점을 페츠발 상면과 함께 나타냅니다.",
  "aberrations.curves.intro":
    "첫 번째 그래프는 주광선 근방 광선의 탄젠셜·새지털 상면만곡을 페츠발 상면과 함께 나타냅니다. 두 번째 그래프는 조밀한 광선 다발로 구한 실제 광선의 상면만곡입니다.",
  "aberrations.curves.captionParabasal":
    "주광선 근방 광선의 탄젠셜·새지털 상면만곡과 페츠발 상면. 음수는 앞(렌즈 쪽), 양수는 뒤(센서 쪽)입니다.",
  "aberrations.curves.captionReal": "조밀한 광선 다발로 구한 실제 광선의 탄젠셜·새지털 상면만곡.",
  "aberrations.curves.captionChromaticZone":
    "파장별 최적 초점 곡선. 각 색은 탄젠셜(실선)과 새지털(파선)의 초점 이동을 나타냅니다. 초점 폭은 두 채널 사이의 가장 큰 간격입니다.",
  "aberrations.curves.captionChromatic":
    "파장별 최적 초점 곡선. 각 색은 탄젠셜(실선)과 새지털(파선)의 초점 이동을 나타냅니다. R과 B의 간격이 넓을수록 화면 전체에서 색에 따른 초점 변화가 큽니다.",
  "aberrations.curves.outerTitle": "그래프의 가장 바깥쪽 화면 위치에서 고리 영역의 탄젠셜·새지털 초점 이동.",
  "aberrations.curves.edgeTitlePlane": "화면 주변부에서 상면을 기준으로 한 주광선 근방 광선의 탄젠셜·새지털 초점 이동.",
  "aberrations.curves.edgeTitleSurface":
    "화면 주변부에서 곡면 상면을 기준으로 한 주광선 근방 광선의 탄젠셜·새지털 초점 이동.",
  "aberrations.curves.outerTS": "외곽 T / S",
  "aberrations.curves.edgeTS": "주변부 T / S",
  "aberrations.curves.chromTitleZone":
    "계산한 화면 위치 전체에서 두 채널의 탄젠셜 또는 새지털 최적 초점이 가장 크게 벌어진 간격.",
  "aberrations.curves.chromTitle":
    "색에 따른 최대 초점 폭: 계산한 모든 화면 위치에서 R과 B의 탄젠셜 또는 새지털 최적 초점이 가장 크게 벌어진 간격.",
  "aberrations.curves.chromSpread": "파장별 초점 폭",
  "aberrations.plot.unusable": "이 렌즈 상태에서는 유효한 상면만곡을 계산할 수 없습니다.",
  "aberrations.plot.reachesEdge": "기준 광선쌍이 온전한 상태로 곡선이 현재 반화각의 100%까지 이어집니다.",
  "aberrations.plot.endsAt": "마지막 샘플은 현재 반화각의 {percent}% 위치입니다.",
  "aberrations.plot.pairIncomplete":
    "마지막 샘플은 현재 반화각의 {percent}% 위치입니다. 다음 샘플에서는 기준 광선쌍이 온전하지 않습니다.",
  "aberrations.plot.zoneUnsolved":
    "마지막 샘플은 현재 반화각의 {percent}% 위치입니다. 다음 샘플에서는 고리 영역의 초점을 구할 수 없습니다.",
  "aberrations.plot.labelZone":
    "고리 영역의 상면만곡. 축상 고리 영역 기준에서 잰 탄젠셜·새지털 초점 이동을 페츠발 상면과 함께 나타냅니다.",
  "aberrations.plot.labelRealPlane":
    "실제 광선의 상면만곡. 실선(탄젠셜)과 파선(새지털)은 축외 광선 다발의 최적 초점 위치를 상면을 기준으로 나타냅니다.",
  "aberrations.plot.labelRealSurface":
    "실제 광선의 상면만곡. 실선(탄젠셜)과 파선(새지털)은 축외 광선 다발의 최적 초점 위치를 곡면 상면을 기준으로 나타냅니다.",
  "aberrations.plot.labelParabasalPlane":
    "주광선 근방 광선의 상면만곡 그래프. 상면을 기준으로 한 탄젠셜·새지털 곡선에 페츠발 상면을 겹쳐 나타냅니다.",
  "aberrations.plot.labelParabasalSurface":
    "주광선 근방 광선의 상면만곡 그래프. 곡면 상면을 기준으로 한 탄젠셜·새지털 곡선에 페츠발 상면을 겹쳐 나타냅니다.",
  "aberrations.plot.tangentialPlane": "탄젠셜면",
  "aberrations.plot.tangentialCurve": "탄젠셜 상면",
  "aberrations.plot.sagittalPlane": "새지털면",
  "aberrations.plot.sagittalCurve": "새지털 상면",
  "aberrations.plot.noteZone": "고리 영역 초점. 최종 광선의 진행 방향이 양수입니다.",
  "aberrations.plot.noteReal": "실제 광선의 상면만곡. 눈금은 독립적이며 점은 대표 위치입니다.",
  "aberrations.plot.noteParabasal": "주광선 근방 광선의 상면만곡. 눈금은 독립적입니다.",
  "aberrations.plot.flatPlane": "점선: 정점을 지나는 평면",
  "aberrations.plot.petzval": "페츠발 상면",
  "aberrations.petzval.label":
    "페츠발 상면 곡선. 화면 위치가 중심에서 주변부로 갈수록 페츠발 상면이 현재 상면의 앞뒤로 얼마나 벗어나는지 나타냅니다.",
  "aberrations.petzval.axis": "앞뒤 편차(mm)",
  "aberrations.petzval.aft": "뒤: 센서 쪽",
  "aberrations.petzval.fore": "앞: 렌즈 쪽",
  "aberrations.petzval.noteSurface": "곡면 상면을 기준으로 한 페츠발 상면.",
  "aberrations.petzval.notePlane": "현재 상면을 기준으로 한 페츠발 상면.",
  "aberrations.petzval.capped": "눈금은 이미지 서클까지",
  "aberrations.astig.title": "비점수차",
  "aberrations.astig.titleZone": "비점수차 · 고리 영역 초점",
  "aberrations.astig.helpLabel": "비점수차 도움말",
  "aberrations.astig.helpZone":
    "상면만곡 항목에 표시한 고리 영역 초점에서 구한, 탄젠셜과 새지털 사이 간격의 절댓값입니다.",
  "aberrations.astig.zoneUnavailable": "이 렌즈 상태에서는 고리 영역의 비점수차를 계산할 수 없습니다.",
  "aberrations.astig.help":
    "탄젠셜 초점과 새지털 초점의 간격(비점격차)을 독립된 눈금으로 나타냅니다. 위 그래프는 주광선 근방 광선을, 아래 그래프는 조밀한 실제 광선 다발을 사용합니다.",
  "aberrations.astig.introZone": "그래프는 고리 영역의 비점격차를 나타냅니다. 주광선 근방 광선은 중앙 차폐에 막힙니다.",
  "aberrations.astig.intro":
    "탄젠셜과 새지털의 최적 초점 차이를 독립된 눈금으로 그리므로, 상면만곡 곡선이 상면에서 크게 벗어나도 비점격차를 읽을 수 있습니다.",
  "aberrations.astig.captionParabasal": "주광선 근방 광선의 비점격차. 값이 클수록 비점수차가 큽니다.",
  "aberrations.astig.captionReal": "추적한 광선 다발로 구한 실제 광선의 비점격차.",
  "aberrations.astig.maxTitleZone": "그래프의 화면 범위에서 고리 영역 비점격차의 최댓값.",
  "aberrations.astig.maxTitleParabasal": "계산한 화면 위치에서 주광선 근방 광선의 비점격차 최댓값.",
  "aberrations.astig.maxTitleReal": "계산한 화면 위치에서 실제 광선의 비점격차 최댓값.",
  "aberrations.astig.outerTitleZone": "그래프의 가장 바깥쪽 화면 위치에서 고리 영역의 비점격차.",
  "aberrations.astig.outerTitle":
    "가장 바깥쪽 화면 위치의 비점격차. 실제 광선으로 구한 값이 크게 다르면 두 값을 모두 표시합니다.",
  "aberrations.astig.zoneMax": "고리 영역 최대 격차",
  "aberrations.astig.parabasalMax": "주광선 근방 최대 격차",
  "aberrations.astig.realMax": "실제 광선 최대 격차",
  "aberrations.astig.outer": "외곽 격차",
  "aberrations.astig.outerBoth": "주광선 근방 {parabasal} / 실제 광선 {real}",
  "aberrations.astig.unusable": "이 렌즈 상태에서는 이미지 서클 안의 유효한 비점수차를 계산할 수 없습니다.",
  "aberrations.astig.plotZone": "고리 영역의 비점격차",
  "aberrations.astig.plotParabasal": "주광선 근방 비점격차",
  "aberrations.astig.plotReal": "실제 광선 비점격차",
  "aberrations.astig.plotLabelZone": "고리 영역의 탄젠셜 초점과 새지털 초점의 간격을 나타내는 비점수차 그래프.",
  "aberrations.astig.plotLabelParabasal":
    "주광선 근방 광선의 탄젠셜 초점과 새지털 초점의 간격을 화면 전체에 걸쳐 나타내는 비점수차 그래프.",
  "aberrations.astig.plotLabelReal":
    "추적한 실제 광선 다발로 구한 탄젠셜과 새지털의 최적 초점 간격을 나타내는 비점수차 그래프.",
  "aberrations.astig.zeroSplit": "격차 없음",
  "aberrations.astig.axis": "비점격차(mm)",
  "aberrations.astig.noteZone": "고리 영역에서 T와 S 사이 간격의 절댓값.",
  "aberrations.astig.noteParabasal": "이미지 서클 전체에서 주광선 근방 광선의 비점격차.",
  "aberrations.astig.noteReal": "이미지 서클 전체에서 실제 광선의 비점격차.",
  "aberrations.chroma.labelZone":
    "고리 영역의 파장별 상면만곡. {channels} 채널의 탄젠셜(실선) 초점과 새지털(파선) 초점을 공통된 축상 고리 영역 기준에 대해 나타냅니다.",
  "aberrations.chroma.label":
    "파장별 상면만곡. {channels} 채널의 주광선 근방 탄젠셜(실선) 곡선과 새지털(파선) 곡선은 분산 때문에 최적 상면이 파장마다 화면 전체에서 어떻게 이동하는지 나타냅니다.",
  "aberrations.chroma.solid": "실선 = T",
  "aberrations.chroma.dashed": "파선 = S",
} satisfies TranslationOf<typeof source>;

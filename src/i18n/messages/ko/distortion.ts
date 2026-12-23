import type { TranslationOf } from "../../types.js";
import type { distortion as source } from "../en/distortion.js";

export const distortion = {
  "distortion.noPerspective": "틸트·시프트 추적 정보를 사용할 수 없습니다.",
  "distortion.title": "직선 투영 왜곡수차(F-Tan(theta))",
  "distortion.titleZone": "고리 영역 평균 왜곡수차(F-Tan(theta))",
  "distortion.titleEquidistant": "등거리 투영 잔차",
  "distortion.titleEquisolid": "등입체각 투영 잔차",
  "distortion.introZone":
    "열린 고리 영역을 지나는 두 광선의 평균 도달 위치에는 그 영역의 코마수차 성분이 포함됩니다. 이상적인 상고는 축 근방에서 구한 상의 축척과 평행광 화각의 탄젠트로 구합니다.",
  "distortion.introFolded":
    "실제 주광선은 접힌 설계 광로를 따라 상면에 도달합니다. 이상적인 상고는 축 근방에서 구한 상의 축척과 평행광 화각의 탄젠트로 구합니다.",
  "distortion.introEquidistant":
    "데이터에 지정된 등거리 어안 투영을 기준으로, 같은 상고에서 계산합니다. 의도된 어안 투영을 직선 투영의 배럴형 왜곡으로 다루지 않고, 그 투영에서 벗어난 잔차를 나타냅니다.",
  "distortion.introEquisolid":
    "데이터에 지정된 등입체각 어안 투영을 기준으로, 같은 상고에서 계산합니다. 의도된 어안 투영을 직선 투영의 배럴형 왜곡으로 다루지 않고, 그 투영에서 벗어난 잔차를 나타냅니다.",
  "distortion.intro":
    "축 근방의 직선 투영을 기준으로, 같은 상고에서 계산합니다. 유한 거리에 초점을 맞춘 경우에는 각 주광선이 출발한 물체점의 근축상을 기준으로 합니다. 곡선은 1차원이지만, 아래의 화면 격자는 같은 직선 투영 기준에 대해 실제 주광선의 상 위치를 현재 이미지 서클 전체에서 추적한 결과입니다. 포커스 브리딩은 왜곡수차와 따로 표시합니다.",
  "distortion.gridHeading": "추적한 화면 격자",
  "distortion.gridNoteFolded":
    "파선은 이상적인 직선 투영 격자입니다. 실선은 측정한 반경 방향의 대응 관계를 각 칸의 방위로 회전시킨 것이며, 기준을 구할 수 없는 곳에서 끝납니다.",
  "distortion.gridNoteEquidistant":
    "파선은 현재 추적 화각에 맞춰 잘라낸 이상적인 등거리 투영 격자입니다. 실선은 같은 2차원 화면 샘플에 대해 추적한 주광선의 상 위치입니다.",
  "distortion.gridNoteEquisolid":
    "파선은 현재 추적 화각에 맞춰 잘라낸 이상적인 등입체각 투영 격자입니다. 실선은 같은 2차원 화면 샘플에 대해 추적한 주광선의 상 위치입니다.",
  "distortion.gridNote":
    "파선은 현재 이미지 서클에 맞춰 잘라낸 이상적인 직선 투영 격자입니다. 실선은 같은 2차원 화면 샘플에 대해 추적한 주광선의 상 위치이며, 반경 방향의 근사가 아니라 실제로 추적한 결과입니다.",
  "distortion.unusable": "이 렌즈 상태에서는 왜곡수차 곡선을 계산할 수 없습니다.",
  "distortion.cornerTraceFailed": "모서리의 왜곡수차를 구할 수 없습니다 — 모서리에서 주광선 추적에 실패했습니다.",
  "distortion.cornerHeightMissed":
    "모서리의 왜곡수차를 구할 수 없습니다 — 주광선이 모서리의 목표 상고에 도달하지 못했습니다.",
  "distortion.cornerNoChief": "모서리에 도달하는 주광선이 없습니다.",
  "distortion.cornerNoDesignChief": "설계 광로의 주광선이 모서리에 도달하지 못합니다.",
  "distortion.cornerNoAnnulus": "고리 영역의 광선쌍이 온전한 상태로 모서리에 도달하지 못합니다.",
  "distortion.edgeTraceFailed": "모서리까지 온전히 도달하는 주광선이 없음",
  "distortion.edgeHeightMissed": "주광선이 모서리의 목표 상고에 도달하지 못함",
  "distortion.pincushion": "핀쿠션형",
  "distortion.barrel": "배럴형",
  "distortion.outward": "바깥쪽 잔차",
  "distortion.inward": "안쪽 잔차",
  "distortion.edge": "주변부",
  "distortion.corner": "모서리",
  "distortion.height": "상고",
  "distortion.lastHeight": "추적한 최대 상고",
  "distortion.angle": "화각",
  "distortion.chart.noData": "데이터가 부족해 왜곡수차 곡선을 그릴 수 없습니다.",
  "distortion.chart.lastTraced": "마지막 추적값: {value}",
  "distortion.chart.xAxis": "상고(주변부 대비 %)",
  "distortion.chart.yAxis": "왜곡수차(%)",
  "distortion.chart.yAxisResidual": "잔차(%)",
  "distortion.chart.zero": "왜곡 없음",
  "distortion.chart.zeroResidual": "잔차 없음",
  "distortion.grid.equidistant": "이상적인 등거리 투영 격자",
  "distortion.grid.equisolid": "이상적인 등입체각 투영 격자",
  "distortion.grid.rectilinear": "이상적인 직선 투영 격자",
  "distortion.grid.labelZone": "고리 영역 평균으로 구한 반경 방향 화면 격자. 실선은 기준이 온전한 한계에서 끝납니다.",
  "distortion.grid.labelChief": "주광선으로 구한 반경 방향 화면 격자. 실선은 기준이 온전한 한계에서 끝납니다.",
  "distortion.grid.label":
    "추적한 주광선의 화면 격자. 파선: 현재 이미지 서클에 맞춰 잘라낸 {grid}. 실선: 같은 2차원 화면 샘플에 대해 추적한 주광선의 상 위치.",
  "distortion.grid.dashed": "파선 = {grid}",
  "distortion.grid.solidZone": "실선 = 고리 영역 평균(반경 방향)",
  "distortion.grid.solidChief": "실선 = 주광선(반경 방향)",
  "distortion.grid.solid": "실선 = 추적한 주광선 격자",
  "distortion.grid.footerRadial": "기준이 온전한 한계 안에서 반경 방향 대응을 회전",
  "distortion.grid.footer": "현재 이미지 서클 안의 실제 2차원 화면 추적",
  "distortion.breathing.fixed": "고정 초점이므로 표시할 브리딩이 없습니다",
  "distortion.breathing.currentWith": "현재 브리딩: {percent}%. {reason}",
  "distortion.breathing.title": "포커스 브리딩 — 렌즈 고유",
  "distortion.breathing.intro":
    "현재 줌 위치에서 초점 범위 전체에 걸친 유효 초점거리의 변화입니다. 렌즈 전체를 움직이는 틸트와 시프트는 이 고유 곡선에 영향을 주지 않습니다.",
  "distortion.breathing.xAxis": "초점 위치",
  "distortion.breathing.yAxis": "EFL 변화(%)",
  "distortion.breathing.middle": "중간",
  "distortion.breathing.current": "현재",
  "distortion.breathing.focus": "초점",
  "distortion.breathing.close": "근접",
} satisfies TranslationOf<typeof source>;

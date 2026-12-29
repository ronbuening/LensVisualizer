import type { TranslationOf } from "../../types.js";
import type { distortion as source } from "../en/distortion.js";

export const distortion = {
  "distortion.noPerspective": "シフト・ティルトの追跡を利用できません。",
  "distortion.title": "歪曲収差（F-Tan(theta)）",
  "distortion.titleZone": "輪帯平均の歪曲収差（F-Tan(theta)）",
  "distortion.titleEquidistant": "等距離射影からの残差",
  "distortion.titleEquisolid": "等立体角射影からの残差",
  "distortion.introZone":
    "開いた輪帯を通る2本の光線の平均の到達位置には、輪帯のコマ収差の成分が含まれます。理想の像高は、近軸付近の倍率と、平行光線の画角の正接から求めます。",
  "distortion.introFolded":
    "実際の主光線は、反射光学系の設計光路を通って像面に届きます。理想の像高は、近軸付近の倍率と、平行光線の画角の正接から求めます。",
  "distortion.introEquidistant":
    "定められた等距離射影を基準に、同じ像高で計算します。魚眼の射影そのものを樽型の歪曲とはみなさず、射影からの残りの誤差を示します。",
  "distortion.introEquisolid":
    "定められた等立体角射影を基準に、同じ像高で計算します。魚眼の射影そのものを樽型の歪曲とはみなさず、射影からの残りの誤差を示します。",
  "distortion.intro":
    "近軸付近の直線的な射影を基準に、同じ像高で計算します。有限距離では、各主光線の物点の近軸像を基準とします。曲線は1次元ですが、下の格子は、同じ基準に対する実際の主光線の像の位置を、現在のイメージサークル全体で追跡しています。ブリージングは歪曲収差とは別に示します。",
  "distortion.gridHeading": "追跡した画面の格子",
  "distortion.gridNoteFolded":
    "破線は理想の直線的な格子です。実線は、測定した半径方向の対応を各方位に回転したもので、基準が得られないところで終わります。",
  "distortion.gridNoteEquidistant":
    "破線は、現在の追跡範囲で切り取った理想の等距離射影の格子です。実線は、同じ画面上の点について追跡した主光線の像の位置です。",
  "distortion.gridNoteEquisolid":
    "破線は、現在の追跡範囲で切り取った理想の等立体角射影の格子です。実線は、同じ画面上の点について追跡した主光線の像の位置です。",
  "distortion.gridNote":
    "破線は、現在のイメージサークルで切り取った理想の直線的な格子です。実線は、同じ画面上の点について追跡した主光線の像の位置で、半径方向の近似ではなく実際の追跡結果です。",
  "distortion.unusable": "この状態では、歪曲収差の曲線を計算できません。",
  "distortion.cornerTraceFailed": "画面隅の歪曲収差を計算できません — 隅で主光線の追跡に失敗しました。",
  "distortion.cornerHeightMissed": "画面隅の歪曲収差を計算できません — 主光線が隅の像高に届きません。",
  "distortion.cornerNoChief": "画面の隅に届く主光線がありません。",
  "distortion.cornerNoDesignChief": "設計光路の主光線は画面の隅に届きません。",
  "distortion.cornerNoAnnulus": "輪帯の基準光線対の両方は画面の隅に届きません。",
  "distortion.edgeTraceFailed": "画面の隅に届く主光線がありません",
  "distortion.edgeHeightMissed": "主光線が隅の像高に届きません",
  "distortion.pincushion": "糸巻き型",
  "distortion.barrel": "樽型",
  "distortion.outward": "外向きの残差",
  "distortion.inward": "内向きの残差",
  "distortion.edge": "端",
  "distortion.corner": "隅",
  "distortion.height": "像高",
  "distortion.lastHeight": "追跡できた最後の像高",
  "distortion.angle": "画角",
  "distortion.chart.noData": "データが足りないため、歪曲収差の曲線を描けません。",
  "distortion.chart.lastTraced": "追跡できた最後の値：{value}",
  "distortion.chart.xAxis": "像高（端に対する%）",
  "distortion.chart.yAxis": "歪曲収差（%）",
  "distortion.chart.yAxisResidual": "残差（%）",
  "distortion.chart.zero": "歪曲なし",
  "distortion.chart.zeroResidual": "残差なし",
  "distortion.grid.equidistant": "理想の等距離射影の格子",
  "distortion.grid.equisolid": "理想の等立体角射影の格子",
  "distortion.grid.rectilinear": "理想の直線的な格子",
  "distortion.grid.labelZone": "輪帯平均による画面の格子。実線は、基準がそろう範囲で終わります。",
  "distortion.grid.labelChief": "主光線による画面の格子。実線は、基準がそろう範囲で終わります。",
  "distortion.grid.label":
    "追跡した主光線の格子。破線は現在のイメージサークルで切り取った{grid}、実線は同じ画面上の点について追跡した主光線の像の位置です。",
  "distortion.grid.dashed": "破線＝{grid}",
  "distortion.grid.solidZone": "実線＝輪帯平均の画面",
  "distortion.grid.solidChief": "実線＝主光線の画面（半径方向）",
  "distortion.grid.solid": "実線＝追跡した主光線の画面",
  "distortion.grid.footerRadial": "基準がそろう範囲で、半径方向の対応を回転",
  "distortion.grid.footer": "現在のイメージサークル内の2次元の追跡結果",
  "distortion.breathing.fixed": "固定焦点のため、ブリージングはありません",
  "distortion.breathing.currentWith": "現在のブリージング：{percent}%。{reason}",
  "distortion.breathing.title": "ブリージング — レンズ固有",
  "distortion.breathing.intro":
    "現在のズーム位置での、ピント範囲全体にわたる実効焦点距離の変化。レンズ全体のティルトやシフトでは変わりません。",
  "distortion.breathing.xAxis": "ピント位置",
  "distortion.breathing.yAxis": "焦点距離の変化（%）",
  "distortion.breathing.middle": "中間",
  "distortion.breathing.current": "現在",
  "distortion.breathing.focus": "ピント",
  "distortion.breathing.close": "近距離",
} satisfies TranslationOf<typeof source>;

import type { TranslationOf } from "../../types.js";
import type { aberrations as source } from "../en/aberrations.js";

export const aberrations = {
  "aberrations.sa.intrinsicTitle": "レンズ光軸上の球面収差（レンズ固有）",
  "aberrations.sa.intrinsic": "この球面収差はレンズ自体の値で、シフトやティルトの影響を受けません。",
  "aberrations.sa.intrinsicWithField":
    "この球面収差はレンズ自体の値で、シフトやティルトの影響を受けません。下の固定センサー上の結果は、現在のティルト／シフトに合わせて計算し直しています。",
  "aberrations.sa.title": "球面収差",
  "aberrations.sa.helpLabel": "球面収差の説明",
  "aberrations.sa.helpZonal":
    "輪帯の球面収差は、周縁の焦点から最も内側の透過輪帯の焦点を引いた値で、射出光線の向きに符号を付けます。グラフは、現在の絞り半径に対する比ごとに、基準輪帯からの光軸方向の焦点位置を示します。前ボケは輪帯の最良焦点より手前、後ボケは奥です。設計どおりの光路だけを追跡し、迷光は含みません。",
  "aberrations.sa.help":
    "各輪帯は、実際の絞り半径に対する比に照準した軸上光線です（OpticStudioのray aimingやCODE Vと同じ方式）。最も外側の輪帯がレンズの縁でけられる場合は、次の輪帯で代用します。グラフは、共通の最良焦点面での片側の横収差を、近軸付近の実光線を基準に示します。球面収差の数値は上下対称の光線対から求めるため、けられた輪帯は除かれます。前後のボケは別の軸上診断で、最良焦点の前後の決まったデフォーカス量で円形の光束を追跡します。縁が明るいか中心が明るいかは、LSAの符号からの推定ではなく、ボケそのものから判定します。",
  "aberrations.sa.undercorrected": "（補正不足）",
  "aberrations.sa.overcorrected": "（補正過剰）",
  "aberrations.sa.neutral": "（中立）",
  "aberrations.sa.zonalAcross": "輪帯全体の球面収差 ",
  "aberrations.sa.stopRadii": "絞り半径 {inner}～{outer} mm・基準 {datum} mm",
  "aberrations.sa.blurUnavailable": "前後のボケを計算できません。{reason}",
  "aberrations.sa.blurTitleZonal": "輪帯の最良焦点から±{offset} mmの位置での、透過光線による前後のボケの性質。",
  "aberrations.sa.blurTitle":
    "前後のボケの性質：最良焦点から±{offset} mmの位置で軸上の円形光束を追跡し、半径方向に平均して、中心と縁の明るさから分類します。見えるボケの構造を直接表すもので、補正過剰・補正不足の表示とは別の指標です。",
  "aberrations.sa.blur": "前ボケ／後ボケ",
  "aberrations.sa.blurFront": "前：{character}",
  "aberrations.sa.blurRear": "後：{character}",
  "aberrations.sa.blurDetail": "（±{offset} mm、中心／縁 {front} / {rear}）",
  "aberrations.sa.spreadTitle":
    "最良焦点での広がり：現在の状態で最もよく合う像面での、軸上実光線のRMS半径。最良焦点面を現在の光束から求めるため、ピントの変化にも応じます。",
  "aberrations.sa.spread": "最良焦点での広がり",
  "aberrations.sa.spreadDetail": "（最大 {peak}、移動 {shift} mm）",
  "aberrations.sa.lsaTitle":
    "縦の球面収差（LSA）：近軸付近の実光線を基準とした、周縁光線の焦点の光軸方向のずれ。負の値は補正不足（周縁の焦点がレンズに近い）です。",
  "aberrations.sa.lsa": "LSA",
  "aberrations.sa.diagramZonal":
    "瞳の輪帯ごとの光軸方向の焦点位置。輪帯の基準に対する値で、射出光線の向きに符号を付けています。",
  "aberrations.sa.diagram":
    "共通の最良焦点面での片側の横球面収差を、瞳の輪帯ごとに、近軸付近の実光線を基準として示したグラフ。",
  "aberrations.sa.pupilZone": "瞳の輪帯",
  "aberrations.sa.axisZonal": "輪帯の基準からの縦の球面収差（µm）",
  "aberrations.sa.axis": "最良焦点での片側の横球面収差（µm）",
  "aberrations.fieldUnavailable": "シフト・ティルトに対応した画面解析を利用できません。",
  "aberrations.curves.title": "像面湾曲",
  "aberrations.curves.titleZone": "像面湾曲・輪帯の焦点",
  "aberrations.curves.helpLabel": "像面湾曲の説明",
  "aberrations.curves.helpZone":
    "タンジェンシャル焦点はメリジオナル面内の基準光線対の交点、サジタル焦点は対称な光線対がメリジオナル面と交わる点です。焦点移動は同じ輪帯の軸上焦点を基準とし、像面のサグも考慮しています。",
  "aberrations.curves.zoneUnavailable": "この状態では、輪帯の画面焦点を計算できません。",
  "aberrations.curves.help":
    "近軸近傍光線と実光線によるタンジェンシャル／サジタルの像面湾曲を、ペッツバール像面とともに示します。実光線の曲線は、実際の絞り上の位置に照準した光線群を追跡します（OpticStudioのray aimingやCODE Vと同じ方式）。近軸近傍の曲線は、主光線のまわり0.01 mmの光線対を使います。残った光線群が主光線の両側で絞り半径の4分の1に届かない視野には、実光線の点を描きません。片側だけの光線群では、コマ収差がデフォーカスとして現れるためです。非点隔差は下の項目にあります。",
  "aberrations.curves.introZone":
    "中心遮蔽が主光線を遮るため、近軸近傍の曲線は計算できません。グラフは、輪帯のタンジェンシャル焦点とサジタル焦点をペッツバール像面とともに示します。",
  "aberrations.curves.intro":
    "上のグラフは近軸近傍光線によるタンジェンシャルとサジタルの像面湾曲をペッツバール像面とともに、下のグラフは多数の実光線から求めた像面湾曲を示します。",
  "aberrations.curves.captionParabasal":
    "近軸近傍光線によるタンジェンシャルとサジタルの像面湾曲と、ペッツバール像面。負の値は前（レンズ側）、正の値は後（センサー側）です。",
  "aberrations.curves.captionReal": "多数の実光線から求めた、タンジェンシャルとサジタルの像面湾曲。",
  "aberrations.curves.captionChromaticZone":
    "波長ごとの最良焦点の曲線。各色で、タンジェンシャル（実線）とサジタル（破線）の焦点移動を示します。広がりは、任意の2波長の最大の差です。",
  "aberrations.curves.captionChromatic":
    "波長ごとの最良焦点の曲線。各色で、タンジェンシャル（実線）とサジタル（破線）の焦点移動を示します。RとBの差が大きいほど、画面内での波長による焦点の変化が大きくなります。",
  "aberrations.curves.outerTitle": "描画した最も外側の視野での、輪帯のタンジェンシャルとサジタルの焦点移動。",
  "aberrations.curves.edgeTitlePlane": "画面端での、像面を基準とした近軸近傍のタンジェンシャルとサジタルの焦点移動。",
  "aberrations.curves.edgeTitleSurface":
    "画面端での、湾曲像面を基準とした近軸近傍のタンジェンシャルとサジタルの焦点移動。",
  "aberrations.curves.outerTS": "外側 T / S",
  "aberrations.curves.edgeTS": "端 T / S",
  "aberrations.curves.chromTitleZone":
    "計算した視野での、任意の2波長間のタンジェンシャルまたはサジタル最良焦点の最大の差。",
  "aberrations.curves.chromTitle":
    "波長による焦点の最大の広がり：計算したすべての視野での、RとBのタンジェンシャルまたはサジタル最良焦点の最大の差。",
  "aberrations.curves.chromSpread": "波長による広がり",
  "aberrations.plot.unusable": "この状態では、像面湾曲を計算できません。",
  "aberrations.plot.reachesEdge": "基準光線対がそろったまま、曲線は現在の半画角の100%に達します。",
  "aberrations.plot.endsAt": "最後の点は現在の半画角の{percent}%です。",
  "aberrations.plot.pairIncomplete": "最後の点は現在の半画角の{percent}%です。次の点では基準光線対がそろいません。",
  "aberrations.plot.zoneUnsolved": "最後の点は現在の半画角の{percent}%です。次の点では輪帯の焦点を求められません。",
  "aberrations.plot.labelZone":
    "輪帯の像面湾曲。軸上輪帯の基準からのタンジェンシャルとサジタルの焦点移動と、ペッツバール像面。",
  "aberrations.plot.labelRealPlane":
    "実光線による像面湾曲。実線のタンジェンシャルと破線のサジタルが、軸外の各光束の最良焦点の位置を像面を基準に示します。",
  "aberrations.plot.labelRealSurface":
    "実光線による像面湾曲。実線のタンジェンシャルと破線のサジタルが、軸外の各光束の最良焦点の位置を湾曲像面を基準に示します。",
  "aberrations.plot.labelParabasalPlane":
    "近軸近傍光線による像面湾曲のグラフ。像面を基準としたタンジェンシャルとサジタルの曲線に、ペッツバール像面を重ねています。",
  "aberrations.plot.labelParabasalSurface":
    "近軸近傍光線による像面湾曲のグラフ。湾曲像面を基準としたタンジェンシャルとサジタルの曲線に、ペッツバール像面を重ねています。",
  "aberrations.plot.tangentialPlane": "タンジェンシャル面",
  "aberrations.plot.tangentialCurve": "タンジェンシャル像面",
  "aberrations.plot.sagittalPlane": "サジタル面",
  "aberrations.plot.sagittalCurve": "サジタル像面",
  "aberrations.plot.noteZone": "輪帯の焦点。射出光線の向きが正です。",
  "aberrations.plot.noteReal": "実光線による像面湾曲。独立した目盛りで、点は計算した視野です。",
  "aberrations.plot.noteParabasal": "近軸近傍の像面湾曲。独立した目盛りです。",
  "aberrations.plot.flatPlane": "点線：頂点を通る平面",
  "aberrations.plot.petzval": "ペッツバール像面",
  "aberrations.petzval.label":
    "ペッツバール像面の曲線。中心から端へ視野位置が進むにつれて、ペッツバール像面が現在の像面の前後にどう動くかを示します。",
  "aberrations.petzval.axis": "前後のずれ（mm）",
  "aberrations.petzval.aft": "後：センサー側",
  "aberrations.petzval.fore": "前：レンズ側",
  "aberrations.petzval.noteSurface": "湾曲像面を基準としたペッツバール像面。",
  "aberrations.petzval.notePlane": "現在の像面を基準としたペッツバール像面。",
  "aberrations.petzval.capped": "目盛りはイメージサークルまで",
  "aberrations.astig.title": "非点収差",
  "aberrations.astig.titleZone": "非点収差・輪帯の焦点",
  "aberrations.astig.helpLabel": "非点収差の説明",
  "aberrations.astig.helpZone": "像面湾曲の項目に示した輪帯の焦点から求めた、タンジェンシャルとサジタルの差の絶対値。",
  "aberrations.astig.zoneUnavailable": "この状態では、輪帯の非点収差を計算できません。",
  "aberrations.astig.help":
    "タンジェンシャルとサジタルの焦点の差（非点隔差）を独立した目盛りで示します。上のグラフは近軸近傍光線、下のグラフは多数の実光線を使います。",
  "aberrations.astig.introZone": "グラフは輪帯の非点隔差を示します。近軸近傍光線は中心遮蔽に遮られます。",
  "aberrations.astig.intro":
    "タンジェンシャルとサジタルの最良焦点の差を独立した目盛りで描くため、像面湾曲が像面から大きく離れていても非点隔差を読み取れます。",
  "aberrations.astig.captionParabasal": "近軸近傍光線による非点隔差。値が大きいほど、非点収差が大きくなります。",
  "aberrations.astig.captionReal": "実光線の光束から求めた非点隔差。",
  "aberrations.astig.maxTitleZone": "描画した視野での、輪帯の非点隔差の最大値。",
  "aberrations.astig.maxTitleParabasal": "計算した視野での、近軸近傍の非点隔差の最大値。",
  "aberrations.astig.maxTitleReal": "計算した視野での、実光線による非点隔差の最大値。",
  "aberrations.astig.outerTitleZone": "描画した最も外側の視野での、輪帯の非点隔差。",
  "aberrations.astig.outerTitle": "最も外側の視野での非点隔差。実光線の結果と大きく異なる場合は、両方の値を示します。",
  "aberrations.astig.zoneMax": "輪帯の最大隔差",
  "aberrations.astig.parabasalMax": "近軸近傍の最大隔差",
  "aberrations.astig.realMax": "実光線の最大隔差",
  "aberrations.astig.outer": "外側の隔差",
  "aberrations.astig.outerBoth": "近軸近傍 {parabasal} / 実光線 {real}",
  "aberrations.astig.unusable": "この状態では、イメージサークル内の非点収差を計算できません。",
  "aberrations.astig.plotZone": "輪帯の非点隔差",
  "aberrations.astig.plotParabasal": "近軸近傍の非点隔差",
  "aberrations.astig.plotReal": "実光線の非点隔差",
  "aberrations.astig.plotLabelZone": "輪帯のタンジェンシャル焦点とサジタル焦点の差を示す、非点収差のグラフ。",
  "aberrations.astig.plotLabelParabasal":
    "近軸近傍光線によるタンジェンシャル焦点とサジタル焦点の差を、視野全体で示す非点収差のグラフ。",
  "aberrations.astig.plotLabelReal":
    "実光線の光束によるタンジェンシャルとサジタルの最良焦点の差を示す、非点収差のグラフ。",
  "aberrations.astig.zeroSplit": "隔差なし",
  "aberrations.astig.axis": "非点隔差（mm）",
  "aberrations.astig.noteZone": "輪帯でのTとSの差の絶対値。",
  "aberrations.astig.noteParabasal": "イメージサークル内での、近軸近傍の非点隔差。",
  "aberrations.astig.noteReal": "イメージサークル内での、実光線の非点隔差。",
  "aberrations.chroma.labelZone":
    "輪帯の波長別像面湾曲。共通の軸上輪帯を基準とした、{channels}のタンジェンシャル焦点（実線）とサジタル焦点（破線）。",
  "aberrations.chroma.label":
    "波長別の像面湾曲。{channels}のタンジェンシャル（実線）とサジタル（破線）の近軸近傍の曲線が、分散による最良焦点面の波長ごとのずれを示します。",
  "aberrations.chroma.solid": "実線＝T",
  "aberrations.chroma.dashed": "破線＝S",
} satisfies TranslationOf<typeof source>;

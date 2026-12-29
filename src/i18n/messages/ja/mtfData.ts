import type { TranslationOf } from "../../types.js";
import type { mtfData as source } from "../en/mtfData.js";

export const mtfData = {
  "mtfData.warning": "このグラフのデータには不足があります",
  "mtfData.warningCount": "このグラフのデータには不足があります（{count}件）",
  "mtfData.notesCount": "このレンズのデータに関する注記（{count}件）",
  "mtfData.showAnyway": "それでもグラフを表示",
  "mtfData.atStation": "{station}：{text}",
  "mtfData.namesMore": "{names}ほか{count}枚",
  "mtfData.namesInLens": "レンズの{names}",
  "mtfData.namesInConverter": "コンバーターの{names}",
  "mtfData.referenceOnly":
    "{gap}ため、このデータでは{spectrum}MTFを計算できません。グラフは基準波長{wavelength} nmだけの計算で、色収差を含みません。",
  "mtfData.partialLine": {
    other: "ガラス{total}枚のうち{count}枚は、赤と青の屈折率が実測値ですが、g線の実測値がなく、g線は推定値です。",
  },
  "mtfData.partialLineOthers": { other: "ほかの{count}枚は{references}しか分からず、分散は推定値です。" },
  "mtfData.partialLineNames": "推定したガラス：{names}。",
  "mtfData.everyGlass": "どのガラスも{references}しか分からないため、分散はすべて推定値です。",
  "mtfData.someGlasses": {
    other: "ガラス{total}枚のうち{count}枚（{names}）は{references}しか分からず、分散は推定値です。",
  },
  "mtfData.estimatedLine": "選択した波長での屈折率は推定値です。",
  "mtfData.estimatedPhotopic": "1次の色収差は正確ですが、この明所視の曲線では、2次スペクトルは近似です。",
  "mtfData.estimatedCdf": "1次の色収差は正確ですが、このC/d/Fの曲線では、2次スペクトルは近似です。",
  "mtfData.planeInFront":
    "データの像面は、このデータの近軸焦点より{offset} mm手前にあります。レンズデータのバックフォーカスが、面のデータと一致していません。",
  "mtfData.planeBehind":
    "データの像面は、このデータの近軸焦点より{offset} mm後ろにあります。レンズデータのバックフォーカスが、面のデータと一致していません。",
  "mtfData.planeRefocused": "この曲線は、設計像面ではなく、軸上の最良焦点に合わせ直したものです。",
  "mtfData.planeOutOfFocus": "この曲線はデータの像面での値で、焦点が外れています。",
  "mtfData.fieldEndsAperture": "モデルの有効径により、視野は{edge} mmで終わり、画面の隅の{corner} mmに届きません。",
  "mtfData.fieldEndsAnnulus":
    "モデルの視野は、輪帯の基準光線の組がそろわなくなる{edge} mmで終わり、画面の隅の{corner} mmに届きません。",
  "mtfData.uncharted": { other: "視野位置{total}か所のうち{count}か所はその外側にあり、グラフには表示しません。" },
  "mtfData.scale":
    "データの焦点距離（{design} mm）は、公称の{marketed} mmと{percent}%異なります。lp/mmの空間周波数は、製品ではなくデータの縮尺での値です。",
  "mtfData.omittedCoefficients": { other: "出典には、第{surfaces}面の非球面係数の記載がありません：{note}" },
  "mtfData.omittedTerms": { other: "出典では、第{surfaces}面の非球面の一部の項が空欄です：{note}" },
  "mtfData.omittedTermsZero": "この曲線は、その項を0として計算しています。",
  "mtfData.omittedEquation": { other: "出典には、第{surfaces}面の非球面の式がないか、式があいまいです：{note}" },
  "mtfData.omittedEquationRead": "この曲線は、上の解釈に基づいています。",
  "mtfData.standIn": "この曲線は、レンズそのものではなく、代わりに用いたモデルの性能を示します。",
  "mtfData.aperturesEstimated": "軸外の曲線は、出典の記載ではなく、推定または復元した有効径に左右されます。",
  "mtfData.aperturesMeasured":
    "有効径は出典の図から測ったもので、測定の誤差があります。軸外の曲線は、その測定値に左右されます。",
  "mtfData.erratumOne":
    "印刷された値（第{surface}面の{field}）が、出典のほかのデータと矛盾するため、ここでは訂正しています。出典の値は{printed}、このデータの値は{applied}です。",
  "mtfData.erratumMany":
    "印刷された{count}か所の値（{values}）が、出典のほかのデータと矛盾するため、ここでは訂正しています。",
  "mtfData.erratumValue": "第{surface}面の{field}",
  "mtfData.erratumPlane": "平面（半径無限大）",
  "mtfData.inconsistent":
    "出典のデータには矛盾があり、原因を特定できていません。この曲線は、印刷された表のままのデータによるものです：{notes}",
  "mtfData.foldedModel": "有効半径は推定値です。モデルには、遮光板、迷光、鏡の反射率を含めていません。",
  "mtfData.foldedDisc": "中心遮蔽の半径は、データの遮蔽板{label}による{radius} mmです。",
  "mtfData.foldedAnnulus": "光線追跡には、データの遮蔽の形状を使います。輪帯の基準の内側の半径は{radius} mmです。",
  "mtfData.tracedScale":
    "輪帯の光線の組から求めた像の縮尺（{traced} mm）は、設計焦点距離（{declared} mm）と{percent}%異なります。空間周波数には、光線から求めた縮尺を使います。",
} satisfies TranslationOf<typeof source>;

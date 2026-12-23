import type { TranslationOf } from "../../types.js";
import type { analysis as source } from "../en/analysis.js";

export const analysis = {
  "analysis.summary.label": "概要",
  "analysis.summary.description": "現在のピント位置、ズーム、絞りでの近軸量と主な収差。",
  "analysis.aberrations.label": "収差",
  "analysis.aberrations.description": "球面収差、像面湾曲、非点収差。",
  "analysis.chromatic.label": "色収差",
  "analysis.chromatic.description":
    "軸上色収差（LoCA）と倍率色収差（TCA）。波長ごとの焦点位置と光線収差図も表示します。",
  "analysis.coma.label": "コマ収差",
  "analysis.coma.description": "軸外光線の到達分布と光線収差図で、画面各部のコマフレアを示します。",
  "analysis.mtf.label": "MTF",
  "analysis.mtf.description": "現在のレンズ設定での、像高と空間周波数に対するコントラスト再現の計算値。",
  "analysis.bokeh.label": "ボケ",
  "analysis.bokeh.description": "画面各部での、ピントの外れた点像の形と構造。",
  "analysis.distortion.label": "歪曲収差",
  "analysis.distortion.description": "樽型・糸巻き型の歪曲収差。画面周辺に向かって直線がどう曲がるかを示します。",
  "analysis.breathing.label": "ブリージング",
  "analysis.breathing.description": "無限遠から近距離へピントを動かしたときの、画角と焦点距離の変化。",
  "analysis.breathing.descriptionFixedFocus": "固定焦点のため、表示するブリージングはありません",
  "analysis.breathing.descriptionFinite": "最も遠いピント位置から近距離までの、画角と焦点距離の変化。",
  "analysis.breathing.descriptionFinitePair": "各レンズのピント範囲での、画角と焦点距離の変化。",
  "analysis.vignetting.label": "周辺減光",
  "analysis.vignetting.description": "画面中心から四隅までの相対照度と光量低下。",
  "analysis.pupils.label": "瞳",
  "analysis.pupils.description": "入射瞳と射出瞳の位置、および画角による移動。",
  "analysis.fieldMap.label": "像面マップ",
  "analysis.fieldMap.description": "2つの評価量を、等高線と色で画面全体に重ねて表示します。",
  "analysis.drawerLabel": "{tab}の解析",
  "analysis.held": "スライダーを止めると更新します。",
  "analysis.foldedNotice":
    "反射鏡を使う光学系です。解析は設計光路の光線だけを数えます。迷光、バッフル、鏡の反射率はモデル化していません。",
  "analysis.movementNotice":
    "ティルトまたはシフト中は、このタブを利用できません。各項目が固定センサー上の追跡に対応するまで、レンズが中央にあるときの計算は表示しません。",
  "analysis.fisheyeNotice":
    "円周魚眼の射影（{projection}）：画角{field}°。射影に対応したタブは、広い画角でも光線の方向ベクトルを使って追跡します。対応していない項目は、検証済みの範囲だけを計算します。",
  "analysis.fisheyeCircleNotice":
    "円周魚眼の射影（{projection}）：画角{field}°、イメージサークル{circle} mm。射影に対応したタブは、広い画角でも光線の方向ベクトルを使って追跡します。対応していない項目は、検証済みの範囲だけを計算します。",
  "analysis.equidistant": "等距離射影",
  "analysis.equisolid": "等立体角射影",
} satisfies TranslationOf<typeof source>;

import type { TranslationOf } from "../../types.js";
import type { reasons as source } from "../en/reasons.js";

export const reasons = {
  "reasons.finiteFocus": "有限距離専用レンズではまだ利用できません。この解析は無限遠の物体を追跡します。",
  "reasons.finiteFocusMovedPupils":
    "有限距離専用レンズではまだ利用できません。シフト・ティルト時の瞳の計算は無限遠の物体を追跡します。",
  "reasons.axialFieldCurvature": "反射光学系の像面湾曲と非点収差には、光軸に垂直な像面が必要です。",
  "reasons.axialComa": "反射光学系のコマ収差の解析には、光軸に垂直な像面が必要です。",
  "reasons.axialChromatic": "反射光学系の色収差の解析には、光軸に垂直な像面が必要です。",
  "reasons.axialDistortion": "反射光学系の歪曲収差には、光軸に垂直な像面が必要です。",
  "reasons.axialVignetting": "反射光学系の周辺減光には、光軸に垂直な像面が必要です。",
  "reasons.axialMtf": "反射光学系のMTFには、光軸に垂直な像面が必要です。",
  "reasons.axialWorkingFNumber": "反射光学系の実効F値には、光軸に垂直な像面が必要です。",
  "reasons.obstructedStop": "この解析は、中心遮蔽のある絞りではまだ利用できません。",
  "reasons.vignettingMovedPath": "この光学系の周辺減光は、シフトとティルトが中央のときだけ利用できます。",
  "reasons.fieldMovedPath": "この光学系では、ティルトまたはシフト中に固定センサー上の画面解析を利用できません。",
  "reasons.notMovementAware":
    "この解析はまだシフト・ティルトに対応していません。ティルトまたはシフト中は、レンズが中央にあるときの結果を表示しません。",
  "reasons.breathingFolded": "この反射光学系では近軸計算がまだできないため、ブリージングを求められません。",
  "reasons.finiteLaunch": "この光学系では、有限距離の物点からの光線をまだモデル化していません。",
  "reasons.sphericalSidePlane": "横向きの像面では球面収差を計算できません。",
  "reasons.annulusPairBlocked": "この絞りでは、主鏡（M1）の輪帯の基準光線対が遮られます。",
  "reasons.focusVirtual": "軸上の焦点は、最後の面より手前にできる虚像です。",
  "reasons.raysParallel": "射出光線が平行なため、光軸との交点がありません。",
  "reasons.tooFewPairs": "設計光路を通る光線対が少なすぎるため、球面収差を計算できません。",
  "reasons.noOpenMarginal": "開いた輪帯を通過する周縁光線がありません。",
  "reasons.noMarginalPair": "設計光路を通る周縁光線対がありません。",
  "reasons.bestFocusUnreachable": "最後の面を出た後、最良焦点面に届かない光線があります。",
  "reasons.apertureClosed": "絞りが閉じています。",
  "reasons.defocusTooSmall": "デフォーカス量が小さすぎるため、ボケを分類できません（最小0.5 µm）。",
  "reasons.noAxialField": "軸上の光線条件を求められません。",
  "reasons.noTransmittedAnnulus": "この絞りでは、光を通す輪帯がありません。",
  "reasons.tooFewBlurRays": "像面に届く設計光路の光線が少なすぎるため、ボケを分類できません。",
  "reasons.noAxialDirection": "射出光束に光軸方向の成分がありません。",
  "reasons.defocusPlanesUnreachable": "最後の面を出た後、前後のデフォーカス面の両方に届く光線が少なすぎます。",
} satisfies TranslationOf<typeof source>;

import type { TranslationOf } from "../../types.js";
import type { mtfNotes as source } from "../en/mtfNotes.js";

export const mtfNotes = {
  "mtfNotes.spectrum.reference": "基準波長の",
  "mtfNotes.spectrum.single": "単一波長の",
  "mtfNotes.spectrum.cdf": "C/d/Fの",
  "mtfNotes.spectrum.photopic": "明所視の",
  "mtfNotes.gap.partialDispersion": "低分散ガラス（ν{line} {vd}）の部分分散データがない",
  "mtfNotes.gap.eLine": "e線基準のガラスについて、カタログの分散データがない",
  "mtfNotes.gap.abbe": "アッベ数のないガラスがある",
  "mtfNotes.gap.span": "実測値から分散を求められないガラスがある",
  "mtfNotes.spectrumUnavailable": "{gap}ため、{spectrum}MTFは計算できません。基準波長のMTFは計算できます。",
  "mtfNotes.spectrumFallback": "{gap}ため、{spectrum}MTFは計算できません。基準波長で表示しています。",
  "mtfNotes.reference": "n{line}とν{line}",
  "mtfNotes.dispersion.reference": { other: "ガラス{count}枚の分散は、{references}からの推定値です。" },
  "mtfNotes.dispersion.partial": {
    other: "ガラス{count}枚の分散は、赤と青の実測屈折率と、推定したg線の屈折率から求めています。",
  },
  "mtfNotes.dispersion.both":
    "{total}の分散は推定値です。{some}は{references}から、{rest}は赤と青の実測屈折率と推定したg線の屈折率から求めています。",
  "mtfNotes.dispersion.glasses": { other: "ガラス{count}枚" },
  "mtfNotes.glasses.reference": {
    other: "ガラス{count}枚は{references}しか分からず、分散は標準線上の部分分散から推定しています。",
  },
  "mtfNotes.glasses.partial": { other: "ガラス{count}枚は、赤と青の屈折率が実測値で、g線の屈折率は推定値です。" },
  "mtfNotes.glasses.effect": "1次の色収差は正確ですが、2次スペクトルは近似です。",
  "mtfNotes.fisheye":
    "魚眼レンズのMTFは計算できません。視野の軸に、1本の子午線に沿った像高ではなく、射影方式による対応付けが必要です。",
  "mtfNotes.folded": "反射光学系の幾何光学的MTFを計算できるのは、すべての面が同じ軸上にある場合だけです。",
  "mtfNotes.annular": "輪帯状の開口のMTFは計算できません。回折の計算に、中心遮蔽をまたぐ光路差が必要です。",
  "mtfNotes.diffractive":
    "回折面のあるレンズのMTFは計算できません。波長ごとの結果に、波長で変わる回折次数のモデルが必要です。",
  "mtfNotes.blocking":
    "遮蔽面のあるレンズのMTFは計算できません。瞳のモデルは、面を順に通る屈折光路を前提にしています。",
  "mtfNotes.tiltedPlane": "MTFの計算には、光軸に垂直な像面が必要です。傾いた像面での方向余弦はモデル化していません。",
  "mtfNotes.backwardPlane":
    "MTFの計算には、前方を向いた像面が必要です。像空間の方向余弦のモデルは、光軸方向に正の法線を前提にしています。",
  "mtfNotes.physicalFrame":
    "MTF分布図とシフト時の測定には、既知の画面寸法、光軸に垂直な平面センサー、回転対称の屈折レンズが必要です。",
  "mtfNotes.movement": "MTFには、レンズ位置が既知でティルトが0°であることが必要です。",
  "mtfNotes.foldedDiffraction":
    "この光学系では、回折を考慮したMTFを計算できません。この計算は、ずらした瞳どうしの光線の到達位置から位相を読み取るため、中心遮蔽をまたぐ位相が正しく求まりません。反射光路での検証と、反射を含む光路長の取得もまだ必要です。",
  "mtfNotes.obstructedDiffraction":
    "ずらした瞳を使う計算では、中心遮蔽をまたぐ位相が正しく求まらないため、回折を考慮したMTFを計算できません。",
  "mtfNotes.bothGeometric":
    "一方または両方のレンズで回折を計算できないため、この比較ではどちらのレンズにも幾何光学的MTFを使います。",
  "mtfNotes.foldedDistance":
    "この光路のMTFは、無限遠でだけ計算できます。有限距離からの光線はまだモデル化していません。",
  "mtfNotes.finiteStation": "MTFの計算には、出典で確認できる有限距離のピント位置が必要です。",
  "mtfNotes.documentedStation":
    "有限距離のMTFには、出典に明記されたピントとズームの位置、および物体距離の測り方が必要です。無限遠か、出典に記載のある位置を選んでください。補間したピント位置では計算できません。",
  "mtfNotes.wavelength": "単一波長のMTFには、{min}～{max} nmの波長を指定してください。",
  "mtfNotes.request": "MTFの計算には、有限の開口、視野、像側の空間周波数が必要です。",
  "mtfNotes.focusMode": "MTFの計算には、像面の決め方の指定が必要です。",
  "mtfNotes.method": "MTFの計算方法は、幾何光学的か回折考慮のどちらかにしてください。",
  "mtfNotes.unverifiedScale": "lp/mmで示すには、データの縮尺を確認する必要があります。",
  "mtfNotes.mixedReferences": "d線、D線、e線の屈折率が混在しているため、すべてのガラスに実際の波長のデータが必要です。",
  "mtfNotes.simulation": "レンズデータに基づくシミュレーションで、製品を測定した結果ではありません。",
  "mtfNotes.circularIris": "絞りは円形とします。有効径とガラスの値は近似の場合があります。",
  "mtfNotes.excluded":
    "コーティング、製造誤差、データにないセンサー前面の光学部材、偏光、センサーでの処理は含みません。",
  "mtfNotes.convergenceScope": "計算が収束しても、出典のデータが正確であることの保証にはなりません。",
  "mtfNotes.cylindricalImage":
    "円筒状の像面（R = {radius} mm）：像高と空間周波数は、広げたフィルム上で、表示中の画面方向に沿って測ります。",
  "mtfNotes.curvedImage":
    "湾曲像面（R = {radius} mm）：像高は光軸からの横方向の高さで、空間周波数は像のx/y平面への投影で測ります。",
  "mtfNotes.isotropicPoint": "有限距離の光源は、全方向に均等に光る点とします。画角は第1面の頂点から測ります。",
  "mtfNotes.scale":
    "データの焦点距離（{design} mm）は、公称の{marketed} mmと{percent} %異なります。lp/mmはデータの縮尺での値です。",
  "mtfNotes.referencesConverted":
    "d線、D線、e線が混在する屈折率は、適合するカタログの分散を使い、データの各屈折率を基準にd線に換算しています。",
  "mtfNotes.cdfEstimate":
    "C、d、Fの3本の線による推定です。入射強度の重みは等しく、像面は1つで、倍率色収差を含みます。カメラの広い波長域での応答ではありません。",
  "mtfNotes.singleEstimate":
    "{wavelength} nmの単一波長による推定です。視野の光線と軸上の焦点も、この波長だけで求めます。",
  "mtfNotes.photopicEstimate":
    "9点のガウス・ルジャンドル求積による明所視の計算です（470～650 nm、等エネルギー光源にCIE 1924のV(λ)を適用）。像面は1つで、倍率色収差を含みます。特定のカメラの分光感度ではありません。",
  "mtfNotes.catalogProxies":
    "波長ごとの屈折率には、データの屈折率に合わせた、適合するカタログのガラスを使います。実際の硝材やMTFの正確さを示すものではありません。",
  "mtfNotes.shiftSign":
    "焦点移動の正の向きは、データの像面の法線（+z）の向きです。折り返した光束では、正の移動で最後の光路が短くなります。",
  "mtfNotes.geometric":
    "幾何光学的MTFは回折を含まないため、回折限界に近い、収差のよく補正されたレンズではコントラストが高めに出ることがあります。",
  "mtfNotes.diffraction":
    "回折を考慮したMTFは、追跡した光線から計算します。瞳をそれ自身に対してずらし、重なった部分の位相を光線の到達位置から求めます。レンズの実際の開口による回折を含みます。スカラー近似の推定値で、偏光とコーティングの影響は含みません。",
  "mtfNotes.waiting": "追跡待ちです。",
  "mtfNotes.converged": "計算は、MTFの差{tolerance}以内に収束しました。",
  "mtfNotes.unconverged": "計算は、MTFの差{tolerance}以内に収束していません。",
  "mtfNotes.noBand": "収束を判定する範囲（{band} lp/mmまで）に、指定された正の空間周波数がありません。",
  "mtfNotes.phaseUnresolved": "瞳のサンプル数が足りず、位相の変化を捉えきれていません。",
  "mtfNotes.secondComparison": "空間周波数の数が少ないため、収束の判定には、格子の比較がもう1回続けて必要です。",
  "mtfNotes.noChief": "像面に届く有効な主光線がありません。",
  "mtfNotes.noReference": "設計光路に沿って像面に届く、視野の基準光線の組がありません。",
  "mtfNotes.noChiefAtHeight": "この像高に届く有効な主光線がありません。",
  "mtfNotes.noRays": "モデルの有効径を通ってこの像高に届く光線がありません。",
  "mtfNotes.littlePupil": "残る瞳が小さすぎるため、MTFを推定できません。",
  "mtfNotes.launchPlane":
    "この視野の光線は、絞り上の格子では扱えない外接球から出ます。そのため瞳は、絞り上で均等にではなく、出射面を等分して計算しています。",
  "mtfNotes.clippedChief": "この像高では、主光線が有効径でけられます。曲線は、光束のうち通過した部分から求めています。",
  "mtfNotes.openBorder":
    "通過した光線が、計算した瞳の範囲の端に達しています。光量の一部が含まれていない可能性があります。",
  "mtfNotes.aimFailed":
    "{wavelength} nmでは、絞り上の{cells}分割の格子のどの点にも光線を合わせられませんでした（{reasons}）。",
  "mtfNotes.aimCount": "{reason} {count}",
  "mtfNotes.aimChief": "絞りの中心を通る主光線も合わせられませんでした（{reason}）。",
  "mtfNotes.outsideModel":
    "モデルの視野の外です。{height} mmより外では、モデルの有効径を光が通らないか、位置を決める主光線がありません。",
  "mtfNotes.outsideAnnulus": "モデルの視野の外です。視野の基準光線の組がそろうのは{height} mmまでです。",
  "mtfNotes.unresolved": { other: "瞳の{count}点は、光線を合わせられないか、追跡できませんでした。{details}" },
  "mtfNotes.unresolvedBound": {
    other: "このうち、通過する光束に接する{count}点（光量の{share}%）を除いています。MTFの誤差は{bound}以下です。",
  },
  "mtfNotes.unresolvedFoldedBound": {
    other:
      "このうち、通過する光束に接する{count}点（光量の{share}%）を除いています。除いた光量によるMTFの誤差は{bound}以下です。",
  },
  "mtfNotes.unresolvedDiffraction": {
    other:
      "このうち、通過する光束に接する{count}点（光量の{share}%）を除いています。回折の計算は、この光量を考慮していません。",
  },
  "mtfNotes.unresolvedAway": { other: "{count}点は、通過した部分に接していないため、数に含めていません。" },
  "mtfNotes.tooMuchUnresolved": {
    other:
      "通過する光束に接する瞳の{count}点に、光線を合わせられないか、追跡できませんでした。光量の{share}%にあたり、MTFを推定するには多すぎます。",
  },
  "mtfNotes.moreAway": { other: "ほかの{count}点は、通過した部分に接していません。" },
  "mtfNotes.offPath": { other: "光路外の瞳の{count}点を、通過する光束から除きました。" },
  "mtfNotes.straddling":
    "ずらした光線の組の{share}%が、通過する光束の途切れをまたいでいます。回折の計算では、その位相を近似しています。",
  "mtfNotes.undersampled":
    "{frequency} lp/mm以上では、光の通る隣り合った瞳の点の間で、位相が4分の1周期を超えて変化します。",
  "mtfNotes.unconfirmed":
    "1つ前の格子は{frequency} lp/mm以上の位相を捉えきれていないため、その範囲の収束を確認できません。",
  "mtfNotes.noFiner": "{size}分割より細かい格子では曲線を求められませんでした。{failed}分割での結果：{failure}",
  "mtfNotes.error.heldNotFinite": "固定した像面の移動量が有限の値ではありません。",
  "mtfNotes.error.heldOutside": "固定した像面が、光線の最後の光路の範囲の外にあります。",
  "mtfNotes.error.heldBefore": "固定した像面が、最後の面より前にあります。",
  "mtfNotes.error.worker": "MTFの計算に失敗しました。もう一度試すか、サンプリングを減らしてください。",
} satisfies TranslationOf<typeof source>;

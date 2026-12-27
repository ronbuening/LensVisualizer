/** MTF stays outside render-time optics; requests execute only in the mounted tab's worker. */
import type { Theme } from "../../../types/theme.js";
import { msg } from "../../../i18n/viewerMsg.js";
import MtfControls from "./mtf/MtfControls.js";
import MtfDataWarning from "./mtf/MtfDataWarning.js";
import { MTF_DISCLAIMER } from "./mtf/mtfExportContext.js";
import {
  MtfAssumptions,
  MtfDetails,
  MtfLensHeader,
  MtfModelActions,
  MtfModelChart,
  MtfSettingsNotice,
  MtfStatus,
} from "./mtf/MtfSections.js";
import useMtfTabModel, { type MtfTabModelInput } from "./mtf/useMtfTabModel.js";

export { mtfFieldFractions } from "./mtf/useMtfTabModel.js";

interface MtfTabProps extends Omit<MtfTabModelInput, "shared" | "enabled"> {
  t: Theme;
}

export default function MtfTab({ t, ...input }: MtfTabProps) {
  const model = useMtfTabModel(input);
  const { preferences, spectrum, isSweep, chartResult } = model;
  return (
    <section style={{ color: t.value, fontSize: 12 }} aria-label={msg("mtf.title")}>
      <h3 style={{ margin: "0 0 4px", fontSize: 14 }}>{msg("mtf.title")}</h3>
      <MtfSettingsNotice model={model} t={t} />
      <MtfLensHeader model={model} t={t} />
      <MtfControls
        t={t}
        preferences={preferences}
        method={model.options.method}
        diffractionUnavailable={model.diffractionUnavailable}
        folded={input.L.isFoldedOptics}
        onChange={model.updatePreferences}
        slowFieldSteps={spectrum.spectrum !== "reference" && spectrum.spectrum !== "single"}
        comparisonFNumbers={model.comparisonFNumbers}
        comparisonFNumber={model.comparisonFNumber}
        result={model.shown}
        isZoom={model.zoomSweepAvailable}
      />
      <MtfStatus model={model} t={t} />
      <MtfDataWarning
        limitations={isSweep || chartResult ? model.warningLimitations : []}
        withholdChart={!isSweep}
        acknowledged={model.warningAcknowledged}
        onAcknowledge={model.acknowledgeWarning}
        t={t}
        actions={<MtfModelActions model={model} t={t} />}
        details={<MtfDetails model={model} t={t} />}
      >
        <MtfModelChart model={model} t={t} />
      </MtfDataWarning>
      <p style={{ color: t.muted, margin: "4px 0" }}>{MTF_DISCLAIMER}</p>
      <MtfAssumptions model={model} t={t} />
    </section>
  );
}

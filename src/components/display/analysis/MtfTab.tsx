/** MTF stays outside render-time optics; requests execute only in the mounted tab's worker. */
import { useState } from "react";
import type { MtfChartFrequency } from "../../../utils/state/mtfPreferences.js";
import MtfFieldMap from "./mtf/MtfFieldMap.js";
import type { Theme } from "../../../types/theme.js";
import type { MtfMapShiftSide } from "../../../types/mtf.js";
import { msg } from "../../../i18n/viewerMsg.js";
import MtfControls from "./mtf/MtfControls.js";
import MtfDataWarning from "./mtf/MtfDataWarning.js";
import HeldHeight from "./mtf/HeldHeight.js";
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
  const [fieldMap, setFieldMap] = useState(false);
  const [frequency, setFrequency] = useState<MtfChartFrequency>(30);
  const [mapShiftSide, setMapShiftSide] = useState<MtfMapShiftSide>("short");
  const model = useMtfTabModel({ ...input, fieldMap, mapShiftSide });
  const map = !!model.options.fieldMap;
  const display = map ? { ...model, preferences: { ...model.preferences, frequencies: [frequency] } } : model;
  const { preferences, spectrum, isSweep, chartResult } = model;
  // A tilted chart or a map is withdrawn while its replacement is calculated; keep its place meanwhile.
  const busy = model.running || model.stale || model.comparison.running || model.sweep.running;
  return (
    <section style={{ color: t.value, fontSize: 12 }} aria-label={msg("mtf.title")}>
      <h3 style={{ margin: "0 0 4px", fontSize: 14 }}>{msg("mtf.title")}</h3>
      <HeldHeight hold={busy}>
        <MtfSettingsNotice model={model} t={t} />
        <MtfLensHeader model={model} t={t} />
      </HeldHeight>
      <MtfControls
        t={t}
        preferences={preferences}
        method={model.options.method}
        diffractionUnavailable={model.diffractionUnavailable}
        folded={input.L.isFoldedOptics}
        shifted={!!model.support.shiftedSensor || !!model.support.fieldMap?.shiftMm}
        tilted={!!model.support.tilt}
        map={
          model.support.tilt
            ? undefined
            : {
                active: map,
                frequency,
                select: setFrequency,
                open: () => {
                  setFieldMap(true);
                  if (model.view !== "field") model.updatePreferences({ view: "field" });
                },
              }
        }
        onChange={(patch) => {
          if (patch.view) setFieldMap(false);
          model.updatePreferences(patch);
        }}
        slowFieldSteps={spectrum.spectrum !== "reference" && spectrum.spectrum !== "single"}
        comparisonFNumbers={model.comparisonFNumbers}
        comparisonFNumber={model.comparisonFNumber}
        result={model.shown}
        isZoom={model.zoomSweepAvailable}
      />
      <HeldHeight hold={busy}>
        <MtfStatus model={model} t={t} />
      </HeldHeight>
      <HeldHeight hold={busy}>
        <MtfDataWarning
          limitations={isSweep || chartResult ? model.warningLimitations : []}
          withholdChart={!isSweep}
          acknowledged={model.warningAcknowledged}
          onAcknowledge={model.acknowledgeWarning}
          t={t}
          actions={<MtfModelActions model={display} t={t} link={!map} />}
          details={
            <HeldHeight hold={busy}>
              <MtfDetails model={display} t={t} />
            </HeldHeight>
          }
        >
          <HeldHeight hold={busy}>
            {map ? (
              <MtfFieldMap
                model={model}
                frequency={frequency}
                shiftSide={mapShiftSide}
                onShiftSide={setMapShiftSide}
                t={t}
              />
            ) : (
              <MtfModelChart model={model} t={t} />
            )}
          </HeldHeight>
        </MtfDataWarning>
      </HeldHeight>
      <p style={{ color: t.muted, margin: "4px 0" }}>{MTF_DISCLAIMER}</p>
      <MtfAssumptions model={model} t={t} />
    </section>
  );
}

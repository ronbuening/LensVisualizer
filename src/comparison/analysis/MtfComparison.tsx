/**
 * MtfComparison — the MTF tab for two lenses: one control row, then the same section of each lens in every row.
 *
 * Both models are created here, above any layout choice, so each lens keeps its worker and cache while the
 * presentation changes (`COMPARISON_ANALYSIS_PLAN.md`, Constraints).
 */

import { useMemo, useState, type ReactNode } from "react";
import { AnalysisNotice } from "../../components/layout/lensDiagram/AnalysisDrawerContent.js";
import { unionDomains } from "../../components/display/analysis/charts/chartMath.js";
import { mtfChartDomain } from "../../components/display/analysis/MtfChart.js";
import MtfControls from "../../components/display/analysis/mtf/MtfControls.js";
import MtfDataWarning, {
  MtfWarningCover,
  mtfWarningShowsNotes,
} from "../../components/display/analysis/mtf/MtfDataWarning.js";
import { MTF_EXPORT_DISCLAIMER } from "../../components/display/analysis/mtf/mtfExportContext.js";
import {
  MtfAssumptions,
  MtfDetails,
  MtfLensHeader,
  MtfModelActions,
  MtfModelChart,
  MtfSettingsNotice,
  MtfStatus,
} from "../../components/display/analysis/mtf/MtfSections.js";
import useMtfTabModel, {
  mtfSharedOptions,
  type MtfSharedOptions,
  type MtfTabModel,
  type MtfTabModelInput,
} from "../../components/display/analysis/mtf/useMtfTabModel.js";
import type { ComparisonSide } from "./comparisonAnalysisStore.js";
import type { ComparisonLensColumn, ComparisonTabProps } from "./comparisonTabs.js";
import ComparisonTabFrame, { type ComparisonRow } from "./ComparisonTabFrame.js";

/** Where the reader's pointer is, in the x units of the chart it is over. */
interface LinkedCrosshair {
  side: ComparisonSide;
  x: number;
}

export default function MtfComparison({ a, b, t }: ComparisonTabProps) {
  const lensA = a.feed.L;
  const lensB = b.feed.L;
  const fNumberA = a.session.renderer.inputs.fNumber;
  const fNumberB = b.session.renderer.inputs.fNumber;
  const shared = useMemo(
    () =>
      mtfSharedOptions([
        { L: lensA, fNumber: fNumberA },
        { L: lensB, fNumber: fNumberB },
      ]),
    [lensA, fNumberA, lensB, fNumberB],
  );
  const modelA = useMtfTabModel(modelInput(a, shared));
  const modelB = useMtfTabModel(modelInput(b, shared));
  const [sharedAxes, setSharedAxes] = useState(true);
  const [crosshair, setCrosshair] = useState<LinkedCrosshair | null>(null);

  const lenses = [
    { column: a, model: modelA, other: modelB },
    { column: b, model: modelB, other: modelA },
  ] as const;
  const domain = sharedAxes
    ? unionDomains(
        lenses.map(({ column, model }) =>
          column.session.guard || !model.chartResult
            ? null
            : mtfChartDomain(model.chartResult, model.view, model.sweepSamples),
        ),
      )
    : null;
  const onCrosshair = (side: ComparisonSide) => (x: number | null) =>
    setCrosshair((current) => (x === null ? (current?.side === side ? null : current) : { side, x }));

  /** One row: the same section of each lens, empty for a lens whose tab is guarded. */
  const row = (id: string, section: (lens: (typeof lenses)[number]) => ReactNode): ComparisonRow => {
    const [cellA, cellB] = lenses.map((lens) => (lens.column.session.guard ? null : section(lens)));
    return { id, a: cellA, b: cellB };
  };
  const state = ({ column, model }: (typeof lenses)[number]) => (
    <>
      {column.session.notices.map((notice) => (
        <AnalysisNotice key={notice} t={t}>
          {notice}
        </AnalysisNotice>
      ))}
      {column.session.guard ? (
        <AnalysisNotice t={t}>{column.session.guard.text}</AnalysisNotice>
      ) : (
        <>
          <MtfLensHeader model={model} t={t} />
          <MtfStatus model={model} t={t} />
        </>
      )}
    </>
  );
  const rows: ComparisonRow[] = [
    { id: "state", a: state(lenses[0]), b: state(lenses[1]) },
    row("chart", ({ column, model, other }) => (
      <MtfDataWarning
        {...warningProps(model)}
        t={t}
        /* Keeps both charts on one line when only the other lens lists data notes. */
        reserveNotes={mtfWarningShowsNotes(warningProps(other))}
      >
        <MtfModelChart
          model={model}
          t={t}
          domain={domain}
          crosshairX={crosshair && crosshair.side !== column.side ? crosshair.x : null}
          onCrosshairChange={onCrosshair(column.side)}
        />
      </MtfDataWarning>
    )),
    row("actions", ({ model }) => <MtfModelActions model={model} t={t} />),
    row("details", ({ model }) => (
      <MtfWarningCover {...warningProps(model)}>
        <MtfDetails model={model} t={t} />
      </MtfWarningCover>
    )),
    row("assumptions", ({ model }) => <MtfAssumptions model={model} t={t} />),
  ];

  return (
    <ComparisonTabFrame
      t={t}
      a={a}
      b={b}
      rows={rows}
      dimWhenHeld
      cellStyle={{ color: t.value, fontSize: 12 }}
      controls={
        <div style={{ color: t.value, fontSize: 12 }}>
          <MtfSettingsNotice model={modelA} t={t} />
          <MtfControls
            t={t}
            preferences={modelA.preferences}
            onChange={modelA.updatePreferences}
            slowFieldSteps={lenses.some(({ model }) => slowFieldSteps(model))}
            comparisonFNumbers={shared.comparisonFNumbers}
            comparisonFNumber={modelA.comparisonFNumber}
            result={modelA.shown ?? modelB.shown}
            isZoom={shared.zoomSweepAvailable}
          />
          <label style={{ display: "inline-flex", alignItems: "center", gap: 4, color: t.muted, cursor: "pointer" }}>
            <input type="checkbox" checked={sharedAxes} onChange={(event) => setSharedAxes(event.target.checked)} />
            <span>Shared axes</span>
          </label>
        </div>
      }
      footer={<p style={{ color: t.muted, fontSize: 12, margin: 0 }}>{MTF_EXPORT_DISCLAIMER}</p>}
    />
  );
}

/** One lens's model inputs, from the values its session is showing. */
function modelInput({ session }: ComparisonLensColumn, shared: MtfSharedOptions): MtfTabModelInput {
  const { L, preparedState, analysisContext, inputs } = session.renderer;
  return {
    L,
    preparedState,
    analysisContext,
    currentEPSD: inputs.currentEPSD,
    currentPhysStopSD: inputs.currentPhysStopSD,
    fNumber: inputs.fNumber,
    focalLengthMm: inputs.dynamicEFL,
    movementActive: analysisContext?.movementActive,
    shared,
    enabled: !session.guard,
  };
}

function warningProps(model: MtfTabModel) {
  return {
    limitations: model.isSweep || model.chartResult ? model.warningLimitations : [],
    withholdChart: !model.isSweep,
    acknowledged: model.warningAcknowledged,
    onAcknowledge: model.acknowledgeWarning,
  };
}

function slowFieldSteps(model: MtfTabModel): boolean {
  return model.spectrum.spectrum !== "reference" && model.spectrum.spectrum !== "single";
}

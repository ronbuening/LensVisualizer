/**
 * MtfComparison — the MTF tab for two lenses: one control row, then the same section of each lens in every row.
 *
 * Overlay replaces the two charts with one that carries both lenses, and adds their differences.
 *
 * Both models are created here, above any layout choice, so each lens keeps its worker and cache while the
 * presentation changes (`COMPARISON_ANALYSIS_PLAN.md`, Constraints).
 */

import { useContext, useMemo, useState, type ReactNode } from "react";
import { AnalysisNotice } from "../../components/layout/lensDiagram/AnalysisDrawerContent.js";
import { unionDomains } from "../../components/display/analysis/charts/chartMath.js";
import { mtfChartDomain } from "../../components/display/analysis/mtf/mtfChartSeries.js";
import { MtfCopyLinkButton } from "../../components/display/analysis/mtf/MtfActions.js";
import MtfControls from "../../components/display/analysis/mtf/MtfControls.js";
import HeldHeight from "../../components/display/analysis/mtf/HeldHeight.js";
import MtfDataWarning, {
  MtfWarningCover,
  mtfWarningShowsNotes,
} from "../../components/display/analysis/mtf/MtfDataWarning.js";
import MtfComparisonChart from "../../components/display/analysis/mtf/MtfComparisonChart.js";
import MtfComparisonTable from "../../components/display/analysis/mtf/MtfComparisonTable.js";
import { MTF_DISCLAIMER } from "../../components/display/analysis/mtf/mtfExportContext.js";
import { mtfNoteText } from "../../components/display/analysis/mtf/mtfNoteText.js";
import { buildMtfOverlay } from "../../components/display/analysis/mtf/mtfOverlay.js";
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
import { resolveMtfMethod } from "../../optics/mtf.js";
import type { MtfNote } from "../../types/mtf.js";
import { msg } from "../../i18n/viewerMsg.js";
import type { ComparisonSide } from "./comparisonAnalysisStore.js";
import type { ComparisonLensColumn, ComparisonTabProps } from "./comparisonTabs.js";
import ComparisonTabFrame, { ComparisonFrameLayoutContext, type ComparisonRow } from "./ComparisonTabFrame.js";
import { buildMtfLink } from "../../utils/state/mtfUrlState.js";

/** Where the reader's pointer is, in the x units of the chart it is over. */
interface LinkedCrosshair {
  side: ComparisonSide;
  x: number;
}

/** Why neither lens is charted with diffraction when only one of them could be. */
const TILT_GEOMETRIC: MtfNote = { code: "tilt-diffraction" };
const BOTH_GEOMETRIC: MtfNote = { code: "both-geometric" };

export default function MtfComparison({ a, b, t, presentation }: ComparisonTabProps) {
  const lensA = a.feed.L;
  const lensB = b.feed.L;
  const fNumberA = a.session.renderer.inputs.fNumber;
  const fNumberB = b.session.renderer.inputs.fNumber;
  const stateA = a.session.renderer.preparedState;
  const stateB = b.session.renderer.preparedState;
  const tilted = !!(
    a.session.renderer.analysisContext?.request.pose?.movement.tiltDeg ||
    b.session.renderer.analysisContext?.request.pose?.movement.tiltDeg
  );
  const needsGeometric =
    resolveMtfMethod(stateA, "diffraction").diffractionUnavailable ||
    resolveMtfMethod(stateB, "diffraction").diffractionUnavailable;
  const diffractionUnavailable = tilted ? TILT_GEOMETRIC : needsGeometric ? BOTH_GEOMETRIC : null;
  const shared = useMemo(
    () => ({
      ...mtfSharedOptions([
        { L: lensA, fNumber: fNumberA, zoomT: stateA.zoomT },
        { L: lensB, fNumber: fNumberB, zoomT: stateB.zoomT },
      ]),
      diffractionUnavailable,
    }),
    [lensA, fNumberA, stateA.zoomT, lensB, fNumberB, stateB.zoomT, diffractionUnavailable],
  );
  const modelA = useMtfTabModel(modelInput(a, shared));
  const modelB = useMtfTabModel(modelInput(b, shared));
  const [sharedAxes, setSharedAxes] = useState(true);
  const [crosshair, setCrosshair] = useState<LinkedCrosshair | null>(null);

  const lenses = [
    { column: a, model: modelA, other: modelB },
    { column: b, model: modelB, other: modelA },
  ] as const;
  // A signed sensor scan and an ordinary image-height curve have different origins.
  const shifted = lenses.some(({ model }) => model.support.shiftedSensor);
  const mixedAxes = modelA.view === "field" && !!modelA.support.shiftedSensor !== !!modelB.support.shiftedSensor;
  const domain =
    sharedAxes && !mixedAxes
      ? unionDomains(
          lenses.map(({ column, model }) =>
            column.session.guard || !model.chartResult
              ? null
              : mtfChartDomain(model.chartResult, model.view, model.sweepSamples),
          ),
        )
      : null;
  const stacked = useContext(ComparisonFrameLayoutContext) === "stacked";
  /* Each model still drops its diagnostic estimates when its own request changes; the one toggle sets both, and
     reads as on only while every lens with a current chart shows them. */
  const diagnosable = lenses.filter(({ column, model }) => !column.session.guard && model.shown && !model.displayStale);
  const lensActions = ({ column, model }: (typeof lenses)[number]) =>
    column.session.guard ? null : (
      <MtfModelActions
        model={model}
        t={t}
        variant="menu"
        menuLabel={msg("compare.lensActions", { side: column.side.toUpperCase() })}
        link={false}
      />
    );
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
          <HeldHeight hold={model.busy}>
            <MtfLensHeader model={model} t={t} />
          </HeldHeight>
          <HeldHeight hold={model.busy}>
            <MtfStatus model={model} t={t} diagnosticToggle={false} />
          </HeldHeight>
        </>
      )}
    </>
  );
  const sideBySideChart = row("chart", ({ column, model, other }) => (
    <MtfDataWarning
      {...warningProps(model)}
      t={t}
      /* Keeps both charts on one line when only the other lens lists data notes. */
      reserveNotes={mtfWarningShowsNotes(warningProps(other))}
    >
      <HeldHeight hold={model.busy}>
        <MtfModelChart
          model={model}
          t={t}
          domain={domain}
          crosshairX={!mixedAxes && crosshair && crosshair.side !== column.side ? crosshair.x : null}
          onCrosshairChange={onCrosshair(column.side)}
        />
      </HeldHeight>
    </MtfDataWarning>
  ));
  /* Sweeps place each lens's stations on its own axis, so they are compared side by side whatever is chosen. */
  const overlay = presentation === "overlay" && !modelA.isSweep && !shifted;
  const overlayModel = overlay
    ? buildMtfOverlay(
        lenses.flatMap(({ column, model }) =>
          /* A lens behind a guard or an unacknowledged data warning contributes no curve. */
          column.session.guard || !model.chartResult || model.warningBlocked
            ? []
            : [
                {
                  side: column.side,
                  name: column.feed.L.source.name,
                  result: model.chartResult,
                  diagnostic: model.diagnostic,
                  stale: model.displayStale,
                },
              ],
        ),
        modelA.view === "frequency" ? "frequency" : "field",
        modelA.preferences.frequencies,
        modelA.preferences.frequencyField,
        t,
      )
    : null;
  const comparedApertures = lenses.some(({ model }) => model.comparisonEnabled);
  const limitDrawn =
    modelA.preferences.diffractionLimit && lenses.some(({ model }) => model.options.method === "diffraction");
  const sideOnly =
    comparedApertures || limitDrawn
      ? msg(
          !limitDrawn
            ? "compare.mtf.sideOnlyAperture"
            : comparedApertures
              ? "compare.mtf.sideOnlyBoth"
              : "compare.mtf.sideOnlyLimit",
          { fNumber: modelA.comparisonFNumber },
        )
      : null;
  const overlayBusy = lenses.some(({ column, model }) => !column.session.guard && model.busy);
  const overlayRows: ComparisonRow[] = overlayModel
    ? [
        /* Each lens's own chart stays mounted, out of view, so its warning and its SVG and PNG export keep working. */
        row("chart", ({ model }) => (
          <MtfDataWarning {...warningProps(model)} t={t}>
            <div hidden>
              <MtfModelChart model={model} t={t} />
            </div>
          </MtfDataWarning>
        )),
        {
          id: "overlay",
          /* The row stays while either lens recalculates, so the overlay keeps its place. */
          full:
            overlayModel.curves.length || overlayBusy ? (
              <HeldHeight hold={overlayBusy}>
                {overlayModel.curves.length ? (
                  <>
                    {sideOnly ? (
                      <p role="note" style={{ color: t.muted, margin: "0 0 4px" }}>
                        {sideOnly}
                      </p>
                    ) : null}
                    <MtfComparisonChart model={overlayModel} t={t} />
                    <MtfComparisonTable model={overlayModel} t={t} />
                  </>
                ) : null}
              </HeldHeight>
            ) : null,
        },
      ]
    : [];
  const rows: ComparisonRow[] = [
    { id: "state", a: state(lenses[0]), b: state(lenses[1]) },
    ...(overlayModel ? overlayRows : [sideBySideChart]),
    /* Without column headers, each lens's copy and export stay in a row of their own. */
    ...(stacked ? [row("actions", ({ model }) => <MtfModelActions model={model} t={t} link={false} />)] : []),
    row("details", ({ model }) => (
      <MtfWarningCover {...warningProps(model)}>
        <HeldHeight hold={model.busy}>
          <MtfDetails model={model} t={t} />
        </HeldHeight>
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
      headerActions={stacked ? undefined : { a: lensActions(lenses[0]), b: lensActions(lenses[1]) }}
      cellStyle={{ color: t.value, fontSize: 12 }}
      controls={
        <div style={{ color: t.value, fontSize: 12 }}>
          <MtfSettingsNotice model={modelA} t={t} />
          {diffractionUnavailable ? (
            <p role="note" style={{ color: t.muted, margin: "4px 0" }}>
              {mtfNoteText(diffractionUnavailable)}
            </p>
          ) : null}
          <MtfControls
            t={t}
            tilted={tilted}
            shifted={shifted}
            preferences={modelA.preferences}
            method={modelA.options.method ?? modelA.preferences.method}
            diffractionUnavailable={diffractionUnavailable}
            folded={lensA.isFoldedOptics === lensB.isFoldedOptics ? lensA.isFoldedOptics : "mixed"}
            onChange={modelA.updatePreferences}
            slowFieldSteps={lenses.some(({ model }) => slowFieldSteps(model))}
            comparisonFNumbers={shared.comparisonFNumbers}
            comparisonFNumber={modelA.comparisonFNumber}
            result={modelA.shown ?? modelB.shown}
            isZoom={shared.zoomSweepAvailable}
          />
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 14px", color: t.muted }}>
            {overlayModel || mixedAxes ? null : (
              <label style={{ display: "inline-flex", alignItems: "center", gap: 4, cursor: "pointer" }}>
                <input type="checkbox" checked={sharedAxes} onChange={(event) => setSharedAxes(event.target.checked)} />
                <span>{msg("compare.mtf.sharedAxes")}</span>
              </label>
            )}
            {diagnosable.length > 0 ? (
              <label style={{ display: "inline-flex", alignItems: "center", gap: 4, cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={diagnosable.every(({ model }) => model.diagnostic)}
                  onChange={(event) => diagnosable.forEach(({ model }) => model.setDiagnostic(event.target.checked))}
                />
                <span>{msg("mtf.limits.diagnostic")}</span>
              </label>
            ) : null}
            <MtfCopyLinkButton getLink={() => buildMtfLink(window.location.href, modelA.preferences)} t={t} />
          </div>
          {presentation === "overlay" && !overlayModel ? (
            <span role="note" style={{ color: t.muted }}>
              {msg(shifted ? "compare.movementNote" : "compare.mtf.sweepsSideBySide")}
            </span>
          ) : null}
        </div>
      }
      footer={<p style={{ color: t.muted, fontSize: 12, margin: 0 }}>{MTF_DISCLAIMER}</p>}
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

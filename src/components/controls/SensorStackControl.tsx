/**
 * SensorStackControl — chooses which camera sensor glass stands behind a lens, and says what the choice came to.
 *
 * Rendered by TopBar once per pane, including when the source cannot support substitution.
 * The button always names what is on screen; the panel holds the choices, the physical glass, where its numbers come
 * from and what they assume. The source prescription is one click away in every state, a failed one included.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../../types/theme.js";
import type { CanonicalLens } from "../../optics/buildLens.js";
import type { SensorStackLayer } from "../../types/sensorStack.js";
import {
  GLASS_COMPARISONS,
  type SensorStackOptions,
  type SensorStackProfileOption,
  type SensorStackResolution,
} from "../../utils/catalog/sensorStackCatalog.js";
import { isLensMountId } from "../../utils/catalog/lensTaxonomy.js";
import type { LensMountId } from "../../utils/catalog/lensTaxonomy.js";
import {
  GLASS_ONLY,
  AUTOMATIC_SENSOR_STACK,
  parseSensorStackToken,
  sensorStackToken,
} from "../../utils/state/sensorStackToken.js";
import type { SensorStackSelection } from "../../utils/state/sensorStackToken.js";
import { labelStyle as makeLabelStyle, toggleBtn, toggleGroup } from "../../utils/style/styles.js";
import { ENGLISH_CONTENT_LANG, LOCALE } from "../../i18n/pageLocale.js";
import { mountLabel } from "../../i18n/taxonomyLabels.js";
import { displayList, sentences } from "../../i18n/lists.js";
import { msg } from "../../i18n/viewerMsg.js";
import { textRun } from "../../utils/text.js";
import DropdownPanel from "../layout/DropdownPanel.js";
import LensSelector from "./LensSelector.js";

export interface SensorStackControlState {
  /** The selection in state; null is the source prescription. */
  token: string | null;
  /** What can be chosen once the lens is loaded. */
  options: SensorStackOptions | null;
  resolution: SensorStackResolution;
  /** Plates of the prescription on screen, simulated ones included. */
  plates: NonNullable<CanonicalLens["rearPlates"]>;
  policy: CanonicalLens["sensorStack"] | null;
}

interface SensorStackControlProps {
  theme: Theme;
  isWide: boolean;
  state: SensorStackControlState;
  onChange: (token: string | null) => void;
  ariaLabel: string;
}

const PANEL_WIDTH = 380;
const VIEWPORT_MARGIN = 8;
const PROFILE_FILTER = {
  placeholder: msg("sensorStack.profile.filter"),
  noMatches: msg("sensorStack.profile.noMatches"),
};
const pickerStyle = { width: "100%", minWidth: 0, fontSize: 12 };
/** Below this a focus or plane movement prints as zero. */
const SHOWN_SHIFT_MM = 0.0005;

const mm = (value: number, decimals = 2) => value.toFixed(decimals);

/** A simulation carries its own assembly, so read the original gap from its descriptor. */
function sourceHasNoSensorGlass({ policy, resolution }: SensorStackControlState): boolean {
  const source = resolution.status === "simulated" ? resolution.simulation.sourceState : policy?.source;
  return source === "none" || source === "air";
}

/** Whether a simulation only waits for the reader to pick something, which is no error. */
const awaitsChoice = (resolution: SensorStackResolution) =>
  resolution.status === "unavailable" &&
  (resolution.problem === "choose-mount" ||
    resolution.problem === "choose-glass" ||
    resolution.problem === "no-default");

export default function SensorStackControl({ theme: t, isWide, state, onChange, ariaLabel }: SensorStackControlProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number; width: number; maxHeight: number } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const { resolution } = state;

  useEffect(() => {
    if (open) dialogRef.current?.focus({ preventScroll: true });
  }, [open]);

  const closePanel = () => {
    setOpen(false);
    if (dialogRef.current?.contains(document.activeElement)) triggerRef.current?.focus({ preventScroll: true });
  };

  const openPanel = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const width = Math.min(PANEL_WIDTH, window.innerWidth - 2 * VIEWPORT_MARGIN);
    const left = Math.max(VIEWPORT_MARGIN, Math.min(rect.left, window.innerWidth - width - VIEWPORT_MARGIN));
    const top = rect.bottom + 2;
    setPos({ top, left, width, maxHeight: Math.max(200, window.innerHeight - top - VIEWPORT_MARGIN) });
    setOpen(true);
  }, []);

  const simulated = resolution.status === "simulated";
  const asking = awaitsChoice(resolution);
  const failed = resolution.status === "unavailable" && !asking;
  const buttonText = simulated
    ? msg("sensorStack.button.simulated", { thickness: mm(resolution.simulation.glassMm) })
    : asking
      ? msg("sensorStack.button.choose")
      : failed
        ? msg("sensorStack.button.problem")
        : msg(sourceHasNoSensorGlass(state) ? "sensorStack.button.none" : "sensorStack.button.source");
  const accent = failed ? t.error : t.sliderAccent;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${ariaLabel}. ${buttonText}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={open ? () => setOpen(false) : openPanel}
        style={{
          backgroundColor: simulated ? t.toggleActiveBg : t.selectorBg,
          border: `1.5px solid ${simulated || asking || failed ? accent : `${t.sliderAccent}40`}`,
          borderRadius: 6,
          padding: isWide ? "5px 12px" : "5px 9px",
          cursor: "pointer",
          fontSize: 10,
          color: failed ? t.error : simulated ? t.toggleActiveText : t.selectorText,
          fontFamily: "inherit",
          letterSpacing: "0.08em",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        {buttonText}
      </button>
      {open && (
        <DropdownPanel open={open} pos={pos} triggerRef={triggerRef} onClose={closePanel} theme={t}>
          <div ref={dialogRef} tabIndex={-1} role="dialog" aria-label={ariaLabel} style={{ outline: "none" }}>
            <SensorStackPanel theme={t} isWide={isWide} state={state} onChange={onChange} />
          </div>
        </DropdownPanel>
      )}
    </>
  );
}

function SensorStackPanel({ theme: t, isWide, state, onChange }: Omit<SensorStackControlProps, "ariaLabel">) {
  const { token, options, resolution } = state;
  const selection = parseSensorStackToken(token);
  const refusal = options ? options.refusal : "unreviewed";
  const canSimulate = refusal === null;
  const compare = options?.comparisonOnly || selection?.mountId === GLASS_ONLY;
  const noGlass = sourceHasNoSensorGlass(state);
  const offerComparison = noGlass && canSimulate && !compare && selection === null;
  const change = (part: Partial<SensorStackSelection>) =>
    onChange(sensorStackToken({ ...(selection ?? AUTOMATIC_SENSOR_STACK), ...part }));
  const text: CSSProperties = { margin: 0, fontSize: 11.5, lineHeight: 1.5, color: t.body };

  return (
    <div style={{ padding: 14, display: "grid", gap: 12 }}>
      {canSimulate && (
        <p style={{ ...text, color: t.muted }}>{msg(compare ? "sensorStack.compareNote" : "sensorStack.intro")}</p>
      )}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        <div role="group" aria-label={msg("sensorStack.view")} style={toggleGroup(t)}>
          <button
            type="button"
            aria-pressed={selection === null}
            onClick={() => onChange(null)}
            style={toggleBtn(t, selection === null, { hasRightBorder: true, padding: "6px 9px" })}
          >
            {msg(noGlass ? "sensorStack.view.none" : "sensorStack.view.source")}
          </button>
          <button
            type="button"
            aria-pressed={selection !== null}
            disabled={!canSimulate && selection === null}
            onClick={() => selection === null && change(compare ? { mountId: GLASS_ONLY } : {})}
            style={{
              ...toggleBtn(t, selection !== null, { hasRightBorder: false, padding: "6px 9px" }),
              ...(!canSimulate && selection === null ? { opacity: 0.5, cursor: "not-allowed" } : {}),
            }}
          >
            {msg(compare ? "sensorStack.view.compare" : "sensorStack.view.camera")}
          </button>
        </div>
        {(selection !== null || offerComparison) && (
          <button
            type="button"
            onClick={() => (offerComparison ? change({ mountId: GLASS_ONLY }) : onChange(null))}
            style={{
              background: "none",
              border: "none",
              padding: "4px 2px",
              color: t.sliderAccent,
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 11,
              textDecoration: "underline",
            }}
          >
            {msg(offerComparison ? "sensorStack.view.compare" : "sensorStack.reset")}
          </button>
        )}
      </div>

      <div role="status" aria-live="polite" style={{ display: "grid", gap: 6 }}>
        {selection === null && refusal !== null ? (
          <p style={text}>{msg(`sensorStack.problem.${refusal}`)}</p>
        ) : resolution.status === "unavailable" ? (
          <p style={{ ...text, color: awaitsChoice(resolution) ? t.value : t.error }}>
            {sentences([msg(`sensorStack.problem.${resolution.problem}`), msg("sensorStack.shown.source")])}
          </p>
        ) : resolution.status === "source-stack" ? (
          <p style={text}>{msg("sensorStack.shown.sourceStack")}</p>
        ) : null}
      </div>

      {selection !== null && options && canSimulate && (
        <SensorStackChoices
          theme={t}
          isWide={isWide}
          state={state}
          options={options}
          selection={selection}
          change={change}
        />
      )}
      {resolution.status === "simulated" ? (
        <SimulationDetails theme={t} resolution={resolution} />
      ) : (
        <SourceDetails theme={t} state={state} />
      )}
    </div>
  );
}

/** Keep thickness and the estimate marker visible even when a camera name needs two lines on a phone. */
function profileOption({ id, profile, adaptedMount }: SensorStackProfileOption, t: Theme, automatic = false) {
  const thickness = `${mm(profile.layers.reduce((sum, layer) => sum + layer.thicknessMm, 0))} mm`;
  const name = automatic ? msg("sensorStack.profile.autoNamed", { name: profile.name }) : profile.name;
  const lang = automatic ? undefined : ENGLISH_CONTENT_LANG;
  const label = `${name} (${thickness})`;
  const estimate = profile.kind === "estimated" ? msg("sensorStack.kind.estimated") : null;
  const marker = estimate && (
    <span lang={LOCALE} style={{ fontSize: 10.5, letterSpacing: 0, color: t.sliderAccent }}>
      {estimate}
    </span>
  );
  return {
    key: automatic ? "" : id,
    label: estimate ? displayList([label, estimate]) : label,
    lang,
    trigger: estimate && (
      <span style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span lang={lang} style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
          {name}
        </span>
        <span>{`(${thickness})`}</span>
        {marker}
      </span>
    ),
    row: (
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          height: "100%",
          fontSize: 12,
          letterSpacing: "0.015em",
          lineHeight: 1.2,
        }}
      >
        <span style={{ flex: 1, whiteSpace: "normal" }}>
          <span>{name}</span>
          {adaptedMount && (
            <span lang={LOCALE} style={{ display: "block", fontSize: 10.5, color: t.muted }}>
              {msg("sensorStack.profile.adapted", { mount: mountLabel(adaptedMount) })}
            </span>
          )}
        </span>
        <span style={{ display: "grid", justifyItems: "end", fontVariantNumeric: "tabular-nums" }}>
          <span>{thickness}</span>
          {marker}
        </span>
      </span>
    ),
  };
}

function SensorStackChoices({
  theme: t,
  isWide,
  state: { resolution },
  options,
  selection,
  change,
}: {
  theme: Theme;
  isWide: boolean;
  state: SensorStackControlState;
  options: SensorStackOptions;
  selection: SensorStackSelection;
  change: (part: Partial<SensorStackSelection>) => void;
}) {
  const label = makeLabelStyle(t);
  const mountId: LensMountId | null =
    resolution.status === "source"
      ? null
      : (resolution.mountId ??
        (selection.mountId !== null && isLensMountId(selection.mountId) ? selection.mountId : null));
  const listed = mountId !== null && options.mounts.includes(mountId);
  const comparing = selection.mountId === GLASS_ONLY;
  const profiles = comparing ? GLASS_COMPARISONS : (listed && options.profiles[mountId]) || [];
  const chosen = profiles.find((option) => option.id === selection.profileId);
  const defaultOption = profiles.find((option) => option.isDefault);
  const autoLabel = comparing
    ? msg("sensorStack.profile.choose")
    : resolution.status === "source-stack"
      ? msg("sensorStack.profile.sourceStack")
      : !listed || selection.profileId !== null
        ? msg("sensorStack.profile.auto")
        : msg("sensorStack.profile.none");
  const asAir = resolution.status === "simulated" && resolution.simulation.sourceState === "airEquivalent";

  return (
    <div style={{ display: "grid", gap: 10 }}>
      {!comparing && (options.comparisonOnly || (listed && !profiles.length)) && (
        <button
          type="button"
          style={toggleBtn(t, false, { hasRightBorder: false, padding: "6px 9px" })}
          onClick={() => change({ mountId: GLASS_ONLY, profileId: null })}
        >
          {msg("sensorStack.view.compare")}
        </button>
      )}
      {!comparing && !options.comparisonOnly && options.mounts.length > 1 && (
        <div style={{ display: "grid", gap: 4, minWidth: 0 }}>
          <span style={label}>{msg("sensorStack.mount")}</span>
          <LensSelector
            theme={t}
            isWide={isWide}
            style={pickerStyle}
            ariaLabel={msg("sensorStack.mount")}
            value={listed ? mountId : ""}
            options={[
              ...(listed ? [] : [{ key: "", label: msg("sensorStack.mount.choose"), disabled: true }]),
              ...options.mounts.map((mount) => ({
                key: mount,
                label: mountLabel(mount),
                disabled: !options.profiles[mount]?.length,
              })),
            ]}
            onChange={(key) => change({ mountId: key, profileId: null })}
          />
        </div>
      )}
      {(comparing || (listed && profiles.length > 0)) && (
        <div style={{ display: "grid", gap: 4, minWidth: 0 }}>
          <span style={label}>{msg("sensorStack.profile")}</span>
          <LensSelector
            theme={t}
            isWide={isWide}
            style={pickerStyle}
            ariaLabel={msg("sensorStack.profile")}
            value={chosen?.id ?? ""}
            filter={PROFILE_FILTER}
            rowHeight={46}
            options={[
              defaultOption && !comparing
                ? profileOption(defaultOption, t, true)
                : { key: "", label: autoLabel, disabled: comparing },
              ...profiles.map((option) => profileOption(option, t)),
              ...(comparing ? [] : [{ key: GLASS_ONLY, label: msg("sensorStack.view.compare") }]),
            ]}
            onChange={(key) =>
              change(key === GLASS_ONLY ? { mountId: GLASS_ONLY, profileId: null } : { profileId: key || null })
            }
          />
          {chosen?.adaptedMount && (
            <span style={{ color: t.muted, fontSize: 11 }}>
              {msg("sensorStack.profile.adapted", { mount: mountLabel(chosen.adaptedMount) })}
            </span>
          )}
        </div>
      )}
      {((comparing && chosen) || (!comparing && (listed || options.mounts.length === 0))) && (
        <div style={{ display: "grid", gap: 4 }}>
          <span style={label}>{msg("sensorStack.plane")}</span>
          {asAir ? null : (
            <div role="group" aria-label={msg("sensorStack.plane")} style={{ ...toggleGroup(t), justifySelf: "start" }}>
              <button
                type="button"
                aria-pressed={!selection.refocused}
                onClick={() => change({ refocused: false })}
                style={toggleBtn(t, !selection.refocused, { hasRightBorder: true, padding: "5px 9px" })}
              >
                {msg("sensorStack.plane.fixed")}
              </button>
              <button
                type="button"
                aria-pressed={selection.refocused}
                onClick={() => change({ refocused: true })}
                style={toggleBtn(t, selection.refocused, { hasRightBorder: false, padding: "5px 9px" })}
              >
                {msg("sensorStack.plane.refocused")}
              </button>
            </div>
          )}
          <span style={{ fontSize: 10.5, lineHeight: 1.45, color: t.muted }}>
            {asAir
              ? msg("sensorStack.plane.airNote")
              : selection.refocused
                ? msg("sensorStack.plane.refocusedNote")
                : msg("sensorStack.plane.fixedNote")}
          </span>
        </div>
      )}
    </div>
  );
}

function Details({
  theme: t,
  title,
  badge,
  children,
}: {
  theme: Theme;
  title: string;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={title}
      style={{
        border: `1px solid ${t.panelDivider}`,
        borderRadius: 6,
        padding: 10,
        display: "grid",
        gap: 6,
        fontSize: 11,
        lineHeight: 1.5,
        color: t.body,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "baseline" }}>
        <strong style={{ color: t.value }}>{title}</strong>
        {badge && (
          <span
            style={{
              border: `1px solid ${t.sliderAccent}60`,
              borderRadius: 4,
              padding: "0 6px",
              color: t.sliderAccent,
            }}
          >
            {badge}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

const listStyle: CSSProperties = { margin: 0, paddingLeft: 16, display: "grid", gap: 3 };

function layerText(layer: Pick<SensorStackLayer, "thicknessMm" | "nd" | "vd" | "gapAfterMm">, role: string): string {
  return msg("sensorStack.layer", {
    role,
    thickness: mm(layer.thicknessMm, 3),
    nd: layer.nd.toFixed(4),
    vd: layer.vd.toFixed(1),
    gap: mm(layer.gapAfterMm, 3),
  });
}

function SimulationDetails({
  theme: t,
  resolution: { simulation, identical },
}: {
  theme: Theme;
  resolution: Extract<SensorStackResolution, { status: "simulated" }>;
}) {
  const { profile, focusShiftMm, imagePlaneShiftMm, sourceState } = simulation;
  const shift = (value: number) => mm(Math.abs(value), 3);
  return (
    <Details
      theme={t}
      title={msg("sensorStack.glass", { count: profile.layers.length, thickness: mm(simulation.glassMm) })}
      badge={msg(`sensorStack.kind.${profile.kind}`)}
    >
      <span lang={ENGLISH_CONTENT_LANG}>{profile.name}</span>
      <ul style={listStyle}>
        {profile.layers.map((layer, index) => (
          <li key={index}>{layerText(layer, msg(`sensorStack.role.${layer.role}`))}</li>
        ))}
      </ul>
      {identical ? (
        <span>{msg("sensorStack.shown.identical")}</span>
      ) : (
        <>
          <span>
            {sourceState === "assembly"
              ? msg("sensorStack.replaces", { thickness: mm(simulation.sourceGlassMm) })
              : sourceState === "air"
                ? simulation.mountId === null
                  ? msg("sensorStack.shown.sourceNoGlass")
                  : sentences([msg("sensorStack.shown.sourceNoGlass"), msg("sensorStack.shown.designUnknown")])
                : msg("sensorStack.shown.sourceAsAir")}
          </span>
          <span>{msg("sensorStack.frontGap", { gap: mm(simulation.frontGapMm, 3) })}</span>
          <strong style={{ color: Math.abs(focusShiftMm) > SHOWN_SHIFT_MM ? t.error : t.value }}>
            {Math.abs(focusShiftMm) <= SHOWN_SHIFT_MM
              ? msg("sensorStack.focus.held")
              : focusShiftMm > 0
                ? msg("sensorStack.focus.behind", { shift: shift(focusShiftMm) })
                : msg("sensorStack.focus.ahead", { shift: shift(focusShiftMm) })}
          </strong>
          {Math.abs(imagePlaneShiftMm) > SHOWN_SHIFT_MM && (
            <span>
              {imagePlaneShiftMm > 0
                ? msg("sensorStack.planeMoved.back", { shift: shift(imagePlaneShiftMm) })
                : msg("sensorStack.planeMoved.forward", { shift: shift(imagePlaneShiftMm) })}
            </span>
          )}
          {simulation.droppedConjugates && <span>{msg("sensorStack.conjugates")}</span>}
        </>
      )}
      {profile.assumptions && (
        <div>
          <span style={{ color: t.muted }}>{msg("sensorStack.assumptions")}</span>
          <div lang={ENGLISH_CONTENT_LANG}>{profile.assumptions}</div>
        </div>
      )}
      <details>
        <summary style={{ cursor: "pointer", color: t.muted }}>{msg("sensorStack.sources")}</summary>
        <ul lang={ENGLISH_CONTENT_LANG} style={{ ...listStyle, overflowWrap: "anywhere" }}>
          {profile.sources.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </details>
    </Details>
  );
}

/** The glass of the source prescription, and how its source identifies it. */
function SourceDetails({ theme: t, state: { plates, policy } }: { theme: Theme; state: SensorStackControlState }) {
  if (plates.length === 0) {
    if (!policy) return null;
    return (
      <Details
        theme={t}
        title={
          policy.source === "airEquivalent" ? msg("sensorStack.shown.sourceAsAir") : msg("sensorStack.view.source")
        }
      >
        {policy.note && <span lang={ENGLISH_CONTENT_LANG}>{policy.note}</span>}
      </Details>
    );
  }
  const total = plates.reduce((sum, plate) => sum + plate.thicknessMm, 0);
  return (
    <Details
      theme={t}
      title={msg("sensorStack.glass", { count: plates.length, thickness: mm(total) })}
      badge={msg("sensorStack.view.source")}
    >
      <ul style={listStyle}>
        {plates.map((plate, index) => (
          <li key={index}>
            <span>
              {layerText(
                plate,
                plate.identity ? msg(`sensorStack.role.${plate.identity.role}`) : msg("sensorStack.role.unreviewed"),
              )}
            </span>
            {plate.identity && (
              <details>
                <summary style={{ cursor: "pointer", color: t.muted }}>{msg("sensorStack.evidence")}</summary>
                <span lang={ENGLISH_CONTENT_LANG} style={{ overflowWrap: "anywhere" }}>
                  {textRun(plate.identity.evidence, plate.source && ` (${plate.source})`)}
                </span>
              </details>
            )}
          </li>
        ))}
      </ul>
      {policy?.note && <span lang={ENGLISH_CONTENT_LANG}>{policy.note}</span>}
    </Details>
  );
}

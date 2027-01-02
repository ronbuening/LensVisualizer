import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import ClientOnly from "../components/ClientOnly.js";
import SEOHead from "../components/SEOHead.js";
import SingleLensContent from "../components/layout/SingleLensContent.js";
import BuilderErrorBoundary from "../components/lensBuilder/BuilderErrorBoundary.js";
import BuilderFrame from "../components/lensBuilder/BuilderFrame.js";
import { builderButtonStyle } from "../components/lensBuilder/CommitInput.js";
import SharedLensPreview from "../components/lensBuilder/SharedLensPreview.js";
import useBuilderViewer from "../components/lensBuilder/useBuilderViewer.js";
import { restoreDraft, STORAGE_KEY, BACKUP_KEY } from "../lensBuilder/storage.js";
import { parseUntrustedDraft } from "../lensBuilder/untrusted.js";
import BuilderEditor from "../components/lensBuilder/BuilderEditor.js";
import { createTemplate, copyCatalogInput, validateDraft } from "../lensBuilder/draft.js";
import type { DraftValidation } from "../lensBuilder/draft.js";
import { exportJson } from "../lensBuilder/serialize.js";
import { sharedLensValue } from "../lensBuilder/share/shareLink.js";
import type { LensDataV2Input } from "../types/lensDataV2.js";
import { publicAuthoredInputForKey } from "../utils/catalog/lensCatalog.js";
import { setGlobalErrorTelemetryId } from "../utils/errorBeacon.js";

export function LensBuilder() {
  const [revision, setRevision] = useState(0);
  const [resetNotice, setResetNotice] = useState("");
  const { hash } = useLocation();
  const navigate = useNavigate();
  const shared = sharedLensValue(hash);
  /* A shared draft on its way from the preview to the editor, which keeps its own copy from the first render. */
  const [incoming, setIncoming] = useState<LensDataV2Input | null>(null);
  useEffect(() => {
    /* After a preview the editor mounts again and must restore the autosave, even if an earlier one was reset. */
    if (shared !== null) setRevision(0);
    else setIncoming(null);
  }, [shared]);

  // Uncaught errors here may quote draft text; window-level reports carry only the builder's constant id.
  useEffect(() => {
    setGlobalErrorTelemetryId("lens-builder");
    return () => setGlobalErrorTelemetryId(undefined);
  }, []);

  const openBuilder = () => void navigate("/lens-builder/");
  const reset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(BACKUP_KEY);
      setResetNotice("");
    } catch {
      setResetNotice("Draft reset, but browser storage could not be cleared.");
    }
    setRevision((value) => value + 1);
  };
  if (shared !== null)
    return (
      <BuilderErrorBoundary key={shared} onReset={openBuilder} resetLabel="Open the lens builder">
        <SharedLensPreview
          value={shared}
          onEditCopy={(draft) => {
            setIncoming(draft);
            openBuilder();
          }}
        />
      </BuilderErrorBoundary>
    );
  return (
    <BuilderErrorBoundary key={revision} onReset={reset}>
      <LensBuilderEditor skipRestore={revision > 0} incoming={incoming} onReset={reset} resetNotice={resetNotice} />
    </BuilderErrorBoundary>
  );
}

function LensBuilderEditor({
  skipRestore,
  incoming,
  onReset,
  resetNotice,
}: {
  skipRestore: boolean;
  /** Draft the reader chose to edit in place of the autosave; read on the first render only. */
  incoming: LensDataV2Input | null;
  onReset: () => void;
  resetNotice: string;
}) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [initial] = useState(() => {
    const saved = skipRestore ? { notice: "", hasBackup: false } : restoreDraft(localStorage);
    if (incoming) return { ...saved, draft: incoming, saved: false };
    const from = new URLSearchParams(search).get("from");
    const input = !skipRestore && from ? publicAuthoredInputForKey(from) : undefined;
    let copied: LensDataV2Input | undefined;
    let notice = saved.notice;
    if (!saved.draft && !saved.hasBackup && input) {
      try {
        copied = copyCatalogInput(input);
      } catch {
        notice = "Catalog copy failed the draft input rules. Started from the template.";
      }
    }
    return { ...saved, notice, draft: saved.draft ?? copied ?? createTemplate(), saved: !!saved.draft };
  });
  const [storageMessage, setStorageMessage] = useState(resetNotice);
  const [recoveryNotice, setRecoveryNotice] = useState(initial.notice);
  const [hasBackup, setHasBackup] = useState(initial.hasBackup);
  const [preserveOriginal, setPreserveOriginal] = useState(!!initial.preserveOriginal);
  const discardBackup = () => {
    try {
      localStorage.removeItem(BACKUP_KEY);
      if (preserveOriginal) localStorage.removeItem(STORAGE_KEY);
      setPreserveOriginal(false);
      setHasBackup(false);
      setRecoveryNotice("");
    } catch {
      setStorageMessage("Could not discard backup: browser storage is unavailable.");
    }
  };
  const [draft, setDraft] = useState(initial.draft);
  const [localEdits, setLocalEdits] = useState(false);
  const [editorRevision, setEditorRevision] = useState(0);
  const [baseline, setBaseline] = useState(initial.saved ? "" : exportJson(initial.draft));
  const [build, setBuild] = useState(() => {
    const result = validateDraft(initial.draft);
    const fallback = validateDraft(createTemplate());
    if (!fallback.ok) throw new Error(fallback.issues.join("\n"));
    return { result, lens: result.ok ? result.lens : fallback.lens, draft: initial.draft };
  });
  const viewer = useBuilderViewer(initial.draft.key, build.lens);
  const { state, isWide, theme } = viewer;
  /* The element whose editor card is hovered or focused; the diagram highlights it like its own hover. */
  const [highlight, setHighlight] = useState<number | null>(null);
  const handledSearch = useRef<string | null>(null);

  useEffect(() => {
    if (handledSearch.current === search) return;
    const first = handledSearch.current === null;
    handledSearch.current = search;
    const params = new URLSearchParams(search);
    const key = params.get("from");
    if (key === null) return;
    /* Drop the one-shot parameter so a reload restores the autosave instead of asking again. */
    params.delete("from");
    const rest = params.toString();
    void navigate({ pathname, search: rest ? `?${rest}` : "", hash }, { replace: true });
    const input = publicAuthoredInputForKey(key);
    if (!input || (first && !initial.saved)) return;
    if (window.confirm("Replace the current draft with a copy of this catalog lens?")) {
      let next: LensDataV2Input;
      try {
        next = copyCatalogInput(input);
      } catch {
        setStorageMessage("Catalog copy failed the draft input rules.");
        return;
      }
      setDraft(next);
      setBaseline(exportJson(next));
      setLocalEdits(false);
      setEditorRevision((revision) => revision + 1);
    }
  }, [search, pathname, hash, navigate, initial.saved]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const result: DraftValidation = validateDraft(draft);
      setBuild((previous) => ({ result, lens: result.ok ? result.lens : previous.lens, draft }));
    }, 250);
    return () => clearTimeout(timer);
  }, [draft]);

  // Save the built draft, not the typed one: this effect runs only after the diagram has rendered it, so a draft that
  // hangs the render is never stored to hang the next visit. Invalid drafts still save; they render the last good lens.
  const builtDraft = build.draft;
  useEffect(() => {
    // Reset clears storage until the next edit; never immediately recreate the removed autosave.
    if (preserveOriginal || (skipRestore && builtDraft === initial.draft)) return;
    try {
      localStorage.setItem(STORAGE_KEY, exportJson(builtDraft));
      setStorageMessage("");
    } catch {
      setStorageMessage("Autosave failed: browser storage is unavailable or full. Export JSON to keep your changes.");
    }
  }, [builtDraft, preserveOriginal, skipRestore, initial.draft]);

  const replace = (next: LensDataV2Input) => {
    const parsed = parseUntrustedDraft(next);
    if (!parsed.ok) {
      setStorageMessage(parsed.issues.join("\n"));
      return false;
    }
    next = parsed.draft;
    if (
      (localEdits || exportJson(draft) !== baseline) &&
      !window.confirm("Replace the modified draft? Unsaved edits will be lost.")
    )
      return false;
    setDraft(next);
    setBaseline(exportJson(next));
    setLocalEdits(false);
    setEditorRevision((revision) => revision + 1);
    return true;
  };
  return (
    <BuilderFrame
      viewer={viewer}
      breadcrumb={
        <>
          <span style={{ color: theme.body }}>Lens builder</span>
          <button
            type="button"
            onClick={onReset}
            style={{
              ...builderButtonStyle(theme),
              display: "inline-flex",
              verticalAlign: "middle",
              padding: "1px 8px",
              marginLeft: 12,
            }}
          >
            Reset draft
          </button>
        </>
      }
    >
      <main style={isWide ? { flex: "1 1 auto", minHeight: 0, overflow: "hidden" } : undefined}>
        <SingleLensContent
          theme={theme}
          isWide={isWide}
          effectiveDesktopView="both"
          showDesktopToggle={false}
          mobileView="diagram"
          telemetryId="lens-builder"
          lensKey={build.lens.source.key}
          runtimeLens={build.lens}
          markdown={null}
          showPhotoSearch={false}
          showExport={false}
          highlightElementId={highlight}
          sidePanel={
            <BuilderErrorBoundary key={editorRevision} onReset={onReset} theme={theme}>
              <BuilderEditor
                key={editorRevision}
                onDirty={() => setLocalEdits(true)}
                draft={draft}
                theme={theme}
                validation={build.result}
                pending={draft !== build.draft}
                focusT={state.sliders.focusT}
                storageMessage={[recoveryNotice, storageMessage].filter(Boolean).join(" ")}
                hasBackup={hasBackup}
                onDiscardBackup={discardBackup}
                onChange={setDraft}
                onReplace={replace}
                isWide={isWide}
                selectedElementId={state.panels.selectedElementId}
                onHighlight={setHighlight}
              />
            </BuilderErrorBoundary>
          }
        />
      </main>
    </BuilderFrame>
  );
}

export default function LensBuilderPage() {
  return (
    <>
      <SEOHead
        title="Build your own lens"
        description="Experimental optical prescription editor"
        robots="noindex,nofollow"
      />
      <ClientOnly>
        <LensBuilder />
      </ClientOnly>
    </>
  );
}

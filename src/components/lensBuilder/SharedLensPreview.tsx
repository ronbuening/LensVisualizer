import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import SingleLensContent from "../layout/SingleLensContent.js";
import { validateDraft, type DraftValidation } from "../../lensBuilder/draft.js";
import { openSharedLens } from "../../lensBuilder/share/shareLink.js";
import { hasSavedWork } from "../../lensBuilder/storage.js";
import type { LensDataV2Input } from "../../types/lensDataV2.js";
import BuilderFrame from "./BuilderFrame.js";
import { builderButtonStyle } from "./CommitInput.js";
import useBuilderViewer from "./useBuilderViewer.js";

type Opened =
  | { status: "loading" }
  | { status: "failed"; message: string }
  | { status: "open"; draft: LensDataV2Input; validation: DraftValidation };

/** The header links a cited scan; in a lens anyone may have written, that address could lead anywhere. */
function withoutCitationLink(draft: LensDataV2Input): LensDataV2Input {
  const literature = draft.source?.literature;
  if (!literature?.url) return draft;
  const { url: _url, ...citation } = literature;
  return { ...draft, source: { ...draft.source, literature: citation } };
}

interface SharedLensPreviewProps {
  /** Value of the link's `lens` parameter. */
  value: string;
  /** Opens the builder with the shared draft as the reader's own. */
  onEditCopy: (draft: LensDataV2Input) => void;
}

/**
 * Read-only view of a lens that arrived in a link. It never touches the reader's saved draft: only "Edit a copy"
 * does, after a question when that draft holds work.
 */
export default function SharedLensPreview({ value, onEditCopy }: SharedLensPreviewProps) {
  const [opened, setOpened] = useState<Opened>({ status: "loading" });
  useEffect(() => {
    let current = true;
    void openSharedLens(value).then((result) => {
      if (!current) return;
      setOpened(
        result.ok
          ? { status: "open", draft: result.draft, validation: validateDraft(withoutCitationLink(result.draft)) }
          : { status: "failed", message: result.message },
      );
    });
    return () => {
      current = false;
    };
  }, [value]);
  const lens = opened.status === "open" && opened.validation.ok ? opened.validation.lens : undefined;
  const viewer = useBuilderViewer("shared-lens", lens);
  const { theme: t, isWide } = viewer;
  const editCopy = (draft: LensDataV2Input) => {
    if (
      hasSavedWork(localStorage) &&
      !window.confirm(
        "Replace your saved draft with a copy of this shared lens? To keep your draft, cancel, open it and export it first.",
      )
    )
      return;
    onEditCopy(draft);
  };
  const button: CSSProperties = {
    ...builderButtonStyle(t),
    border: `1px solid ${t.sliderAccent}`,
    color: t.title,
    fontSize: 11,
    minHeight: isWide ? 26 : 36,
  };
  return (
    <BuilderFrame
      viewer={viewer}
      breadcrumb={
        <>
          <Link to="/lens-builder/" style={{ color: t.descLinkColor, textDecoration: "none" }}>
            Lens builder
          </Link>
          <span style={{ color: t.muted, margin: "0 0.35em" }}>/</span>
          <span style={{ color: t.body }}>Shared lens</span>
        </>
      }
    >
      <main
        style={
          isWide
            ? { flex: "1 1 auto", minHeight: 0, overflow: "hidden", display: "flex", flexDirection: "column" }
            : undefined
        }
      >
        <section
          aria-label="Shared lens"
          style={{
            flex: "0 0 auto",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "6px 12px",
            padding: isWide ? "8px 24px" : "8px 12px",
            background: t.panelBg,
            borderBottom: `1px solid ${t.panelBorder}`,
            fontSize: 11,
            lineHeight: 1.5,
          }}
        >
          <div role="status" style={{ flex: "1 1 320px", minWidth: 0, overflowWrap: "anywhere" }}>
            {opened.status === "loading" ? (
              <p style={{ margin: 0, color: t.muted }}>Opening the shared lens…</p>
            ) : opened.status === "failed" ? (
              <p style={{ margin: 0, color: t.error }}>{opened.message}</p>
            ) : (
              <>
                <p style={{ margin: 0 }}>
                  A visitor shared this lens. It is not part of the Surface &amp; Stop library, and nobody has checked
                  its name, data or sources.
                </p>
                {!opened.validation.ok && (
                  <>
                    <p style={{ margin: "4px 0 0", color: t.error }}>It cannot be drawn:</p>
                    <ul style={{ margin: 0, paddingLeft: 16, color: t.error }}>
                      {opened.validation.issues.map((issue, i) => (
                        <li key={i}>{issue}</li>
                      ))}
                    </ul>
                  </>
                )}
              </>
            )}
          </div>
          {opened.status === "open" && (
            <button type="button" style={button} onClick={() => editCopy(opened.draft)}>
              Edit a copy
            </button>
          )}
          <Link to="/lens-builder/" style={{ color: t.descLinkColor }}>
            Open my own draft
          </Link>
        </section>
        {lens && (
          <div style={isWide ? { flex: "1 1 auto", minHeight: 0 } : undefined}>
            <SingleLensContent
              theme={t}
              isWide={isWide}
              effectiveDesktopView="diagram"
              showDesktopToggle={false}
              mobileView="diagram"
              telemetryId="lens-builder"
              lensKey={lens.source.key}
              runtimeLens={lens}
              markdown={null}
              showPhotoSearch={false}
              showExport={false}
            />
          </div>
        )}
      </main>
    </BuilderFrame>
  );
}

import { useState, type CSSProperties } from "react";
import { buildShareLink, LONG_LINK_CHARACTERS } from "../../lensBuilder/share/shareLink.js";
import type { LensDataV2Input } from "../../types/lensDataV2.js";
import type { Theme } from "../../types/theme.js";
import { builderInputStyle } from "./CommitInput.js";

/** Safari allows a copy only during the click, so it must receive the link as a promise before the encoder loads. */
async function copyWhenReady(text: Promise<string>): Promise<void> {
  if (typeof ClipboardItem === "function" && typeof navigator.clipboard?.write === "function") {
    const blob = text.then((value) => new Blob([value], { type: "text/plain" }));
    /* A refused copy may never read this promise; the caller reports a failed link from its own. */
    blob.catch(() => {});
    await navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })]);
  } else await navigator.clipboard.writeText(await text);
}

interface ShareLinkControlProps {
  draft: LensDataV2Input;
  theme: Theme;
  /** True while the draft is invalid or rebuilding. */
  disabled: boolean;
  touch: boolean;
  buttonStyle: CSSProperties;
}

/** "Copy link" and, below the toolbar row, the link it made for the draft as it stands. */
export default function ShareLinkControl({ draft, theme: t, disabled, touch, buttonStyle }: ShareLinkControlProps) {
  const [made, setMade] = useState<{ draft: LensDataV2Input; link?: string; copied?: boolean; error?: string }>();
  const copyLink = async () => {
    const link = buildShareLink(draft);
    let copied = true;
    try {
      await copyWhenReady(link);
    } catch {
      copied = false;
    }
    try {
      setMade({ draft, link: await link, copied });
    } catch (e) {
      setMade({ draft, error: e instanceof Error ? e.message : String(e) });
    }
  };
  /* An edited draft needs a new link, so the old one goes away with the first edit. */
  const current = made?.draft === draft ? made : undefined;
  return (
    <>
      <button
        type="button"
        title="Copy a link that holds this lens, without its notes"
        disabled={disabled}
        style={buttonStyle}
        onClick={() => void copyLink()}
      >
        Copy link
      </button>
      <div role="status" style={{ flex: "1 1 100%", minWidth: 0, fontSize: 11, lineHeight: 1.45 }}>
        {current?.error && <p style={{ margin: 0, color: t.error }}>{current.error}</p>}
        {current?.link && (
          <>
            <input
              readOnly
              aria-label="Share link"
              value={current.link}
              onFocus={(e) => e.target.select()}
              style={{ ...builderInputStyle(t, false, touch), width: "100%", boxSizing: "border-box" }}
            />
            <p style={{ margin: "3px 0 0", color: t.muted }}>
              {`${
                current.copied
                  ? `Link copied (${current.link.length.toLocaleString("en")} characters).`
                  : "The browser blocked copying. Copy the link from the field above."
              } Anyone with it can open this lens in this state with no notes. Use JSON to retain notes. New edits will need a new link.`}
            </p>
            {current.link.length > LONG_LINK_CHARACTERS && (
              <p style={{ margin: "3px 0 0", color: t.label }}>
                Some chat apps cut off or refuse links this long. JSON Export is the safer way to send this lens.
              </p>
            )}
          </>
        )}
      </div>
    </>
  );
}

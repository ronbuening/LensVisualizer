/**
 * DescriptionPanel — renders lens analysis markdown with theme-aware styling.
 *
 * Each lens can ship an optional `.analysis.md` file (loaded by lensCatalog.js).
 * This component renders that markdown via react-markdown with GFM support,
 * overriding every HTML element with inline-styled equivalents so the output
 * follows the active theme without any external CSS.
 *
 * Used by LensViewer in the "analysis" pane (desktop right column / mobile tab).
 */

import type { CSSProperties } from "react";
import ThemedMarkdown from "../markdown/ThemedMarkdown.js";
import type { Theme } from "../../types/theme.js";
import { msg } from "../../i18n/viewerMsg.js";
import { ENGLISH_CONTENT_LANG } from "../../i18n/pageLocale.js";

interface DescriptionPanelProps {
  markdown: string | null | undefined;
  theme: Theme;
}

const WRAPPER_STYLE: CSSProperties = { padding: "16px 24px 24px", fontSize: 12, lineHeight: 1.7 };
const EMPTY_STATE_STYLE: CSSProperties = { padding: 32, fontSize: 12, fontStyle: "italic" };

export default function DescriptionPanel({ markdown, theme: t }: DescriptionPanelProps) {
  /* undefined = analysis exists but its code-split chunk is still loading */
  if (markdown === undefined) {
    return <div style={{ ...EMPTY_STATE_STYLE, color: t.muted }}>{msg("viewer.description.loading")}</div>;
  }
  if (!markdown) {
    return <div style={{ ...EMPTY_STATE_STYLE, color: t.muted }}>{msg("viewer.description.none")}</div>;
  }
  return (
    <div lang={ENGLISH_CONTENT_LANG} style={WRAPPER_STYLE}>
      <ThemedMarkdown markdown={markdown} theme={t} variant="description" />
    </div>
  );
}

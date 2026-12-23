/**
 * Error reporting utilities — builds pre-filled GitHub issue URLs
 * so users can report bugs with full context in one click.
 * The issues are in English in every language of the site.
 */

import type { LocaleId } from "../i18n/locales.js";

export const REPO_URL: string = "https://github.com/ronbuening/LensVisualizer";

const MAX_BODY_LENGTH: number = 6000;

interface IssueContext {
  component?: string;
  lensKey?: string;
  /** React component stack from ErrorInfo.componentStack */
  componentStack?: string;
  extra?: string;
}

/**
 * Build a GitHub "New Issue" URL pre-filled with error details.
 *
 * @param error    — the caught error object
 * @param context  — optional context
 * @returns full URL to open a new GitHub issue
 */
export function buildIssueURL(error: Error, context: IssueContext = {}): string {
  const comp: string = context.component || "Unknown";
  const msg: string = error?.message || "Unknown error";
  const title: string = `[Bug] ${comp}: ${msg.length > 80 ? msg.slice(0, 77) + "..." : msg}`;

  const sections: string[] = ["## Error", "```", msg, "```"];

  if (error?.stack) {
    sections.push("", "<details><summary>Stack trace</summary>", "", "```", error.stack, "```", "</details>");
  }

  if (context.componentStack) {
    sections.push(
      "",
      "<details><summary>Component stack</summary>",
      "",
      "```",
      context.componentStack.trim(),
      "```",
      "</details>",
    );
  }

  sections.push("", "## Context", `- **Component:** ${comp}`);
  if (context.lensKey) sections.push(`- **Lens:** ${context.lensKey}`);
  if (typeof navigator !== "undefined") sections.push(`- **Browser:** ${navigator.userAgent}`);
  sections.push(`- **Timestamp:** ${new Date().toISOString()}`);

  if (context.extra) {
    sections.push("", "## Additional Info", context.extra);
  }

  let body: string = sections.join("\n");
  if (body.length > MAX_BODY_LENGTH) {
    body = body.slice(0, MAX_BODY_LENGTH - 80) + "\n\n_(truncated — paste full stack trace from browser console)_";
  }

  return newIssueURL(title, body);
}

/**
 * Build a GitHub "New Issue" URL for a mistake in a translation.
 *
 * @param locale - the translation's language
 * @param page - address of the page with the mistake; without it the reader fills it in
 * @returns full URL to open a new GitHub issue
 */
export function translationIssueURL(locale: LocaleId, page?: URL | Location): string {
  const language = new Intl.DisplayNames("en", { type: "language" }).of(locale);
  return newIssueURL(
    `[Translation] ${language}${page ? `: ${page.pathname}` : ""}`,
    [
      `- **Language:** ${language}`,
      `- **Page:** ${page?.href ?? ""}`,
      "",
      "## What is wrong",
      "",
      "",
      "## Better wording",
      "",
      "",
    ].join("\n"),
  );
}

function newIssueURL(title: string, body: string): string {
  return `${REPO_URL}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

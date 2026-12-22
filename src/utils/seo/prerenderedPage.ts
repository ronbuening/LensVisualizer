/**
 * The prerendered page as the fallback for a client start that failed.
 *
 * Every route is prerendered with its own content. When the scripts for the current route cannot be loaded, that
 * static page is still a complete document (title, canonical URL, JSON-LD, text, links), and mounting the app would
 * replace it with an error screen that says less. `main.tsx` leaves it in place and adds a notice instead.
 */

import { PRERENDERED_HEAD_ATTRIBUTE } from "./prerenderedHead.js";
import { canonicalPagePath } from "./siteUrls.js";

const NOTICE_ID = "page-load-notice";

/**
 * Whether the document still holds the prerendered page of this path.
 *
 * Client-only routes are served another route's shell (compare URLs get the home page), so content in `#root` is
 * not enough: the prerendered canonical URL has to name the path.
 *
 * @param pathname - the location's path
 * @param doc - the document to inspect
 * @returns true when `#root` holds this path's own static content
 */
export function hasPrerenderedPageFor(pathname: string, doc: Document = document): boolean {
  const canonical = doc.head
    .querySelector(`link[rel="canonical"][${PRERENDERED_HEAD_ATTRIBUTE}]`)
    ?.getAttribute("href");
  if (!canonical || !doc.getElementById("root")?.firstElementChild) return false;
  try {
    return new URL(canonical).pathname === canonicalPagePath(pathname);
  } catch {
    return false;
  }
}

/**
 * Tell the reader the static page is all that loaded, with a way to try again.
 *
 * @param reload - retries the page load
 * @param doc - the document to add the notice to
 */
export function showPageLoadNotice(reload: () => void, doc: Document = document): void {
  if (doc.getElementById(NOTICE_ID)) return;
  const notice = doc.createElement("div");
  notice.id = NOTICE_ID;
  notice.setAttribute("role", "alert");
  notice.style.cssText =
    "position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;flex-wrap:wrap;gap:0.75rem;" +
    "align-items:center;justify-content:center;padding:0.75rem 1rem;background:#1c1c1c;color:#e0e0e0;" +
    "border-top:1px solid #444;font:0.8rem 'JetBrains Mono','SF Mono','Fira Code',monospace";
  const message = doc.createElement("span");
  message.textContent = "This page's interactive features could not be loaded. You are viewing its static version.";
  const retry = doc.createElement("button");
  retry.type = "button";
  retry.textContent = "Reload";
  retry.style.cssText =
    "padding:0.3rem 0.9rem;background:transparent;color:#7ec8e3;border:1px solid #7ec8e3;border-radius:4px;" +
    "font:inherit;cursor:pointer";
  retry.addEventListener("click", reload);
  notice.append(message, retry);
  doc.body.append(notice);
  /* The bar is fixed to the viewport; leave room so it never covers the end of the page. */
  doc.body.style.paddingBottom = `${notice.offsetHeight}px`;
}

// @vitest-environment jsdom
/**
 * Guards what a failed client start leaves on screen: the route's own prerendered page stays, with a notice, and
 * another route's shell does not count as this page. Kept because no corpus sweep exercises a failed script load.
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import { PRERENDERED_HEAD_ATTRIBUTE } from "../../../../src/utils/seo/prerenderedHead.js";
import { hasPrerenderedPageFor, showPageLoadNotice } from "../../../../src/utils/seo/prerenderedPage.js";

function staticPage(canonical: string, body: string): void {
  document.head.innerHTML = `<link rel="canonical" href="${canonical}" ${PRERENDERED_HEAD_ATTRIBUTE}="">`;
  document.body.innerHTML = `<div id="root">${body}</div>`;
}

afterEach(() => {
  document.head.innerHTML = "";
  document.body.innerHTML = "";
});

describe("hasPrerenderedPageFor", () => {
  it("recognizes the page prerendered for the path, with or without its trailing slash", () => {
    staticPage("https://surfaceandstop.com/lens/some-lens/", "<h1>Some lens</h1>");
    expect(hasPrerenderedPageFor("/lens/some-lens/")).toBe(true);
    expect(hasPrerenderedPageFor("/lens/some-lens")).toBe(true);
  });

  it("rejects another route's shell and an empty root", () => {
    staticPage("https://surfaceandstop.com/", "<h1>Home</h1>");
    expect(hasPrerenderedPageFor("/compare/a/b/")).toBe(false);
    staticPage("https://surfaceandstop.com/lens/some-lens/", "");
    expect(hasPrerenderedPageFor("/lens/some-lens/")).toBe(false);
  });

  it("ignores a canonical link the client rendered itself", () => {
    staticPage("https://surfaceandstop.com/lens/some-lens/", "<h1>Some lens</h1>");
    document.head.querySelector("link")!.removeAttribute(PRERENDERED_HEAD_ATTRIBUTE);
    expect(hasPrerenderedPageFor("/lens/some-lens/")).toBe(false);
  });
});

describe("showPageLoadNotice", () => {
  it("adds one notice beside the static content and reloads from its button", () => {
    staticPage("https://surfaceandstop.com/lens/some-lens/", "<h1>Some lens</h1>");
    const reload = vi.fn();
    showPageLoadNotice(reload);
    showPageLoadNotice(reload);

    expect(document.querySelectorAll('[role="alert"]')).toHaveLength(1);
    expect(document.querySelector("#root h1")?.textContent).toBe("Some lens");
    document.querySelector<HTMLButtonElement>('[role="alert"] button')!.click();
    expect(reload).toHaveBeenCalledTimes(1);
  });
});

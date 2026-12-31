/**
 * StaticThemedFigure — draws a static two-theme SVG figure inline, in the page theme.
 *
 * A figure file under public/diagrams/ holds a dark and a light drawing in `do-dark` and `do-light` groups behind a
 * prefers-color-scheme query. Shown as an <img>, the file picks its drawing from the system setting, or from nothing
 * at all in browsers that do not evaluate that query inside an image, so it cannot follow the theme toggle. This
 * component reads the file once, keeps both groups, and renders the one the page theme asks for as ordinary inline
 * SVG elements. The <img> stays as the prerendered and no-script form, and as the fallback when the file cannot be
 * read.
 */

import { createElement, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export interface TwoThemeSvg {
  viewBox: string;
  ariaLabel: string;
  dark: Element;
  light: Element;
}

/* Drawing elements the figure files use. Anything else in a file is left out. */
const DRAWN = new Set(["g", "rect", "circle", "line", "path", "text", "tspan"]);

/**
 * Parse a two-theme figure file.
 *
 * @param text - the SVG file's text
 * @returns its viewBox, label and two theme groups, or null when the file is not in the two-theme form
 */
export function parseTwoThemeSvg(text: string): TwoThemeSvg | null {
  const root = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
  const viewBox = root.getAttribute("viewBox");
  const group = (name: string) =>
    Array.from(root.children).find((child) => child.localName === "g" && child.getAttribute("class") === name);
  const dark = group("do-dark");
  const light = group("do-light");
  if (root.localName !== "svg" || !viewBox || !dark || !light) return null;
  return { viewBox, ariaLabel: root.getAttribute("aria-label") ?? "", dark, light };
}

/** Turn a parsed SVG element into React elements; `stroke-width` becomes `strokeWidth`, and so on. */
function toReact(node: Element, key: number): ReactNode {
  if (!DRAWN.has(node.localName)) return null;
  const props: Record<string, string | number> = { key };
  for (const { name, value } of Array.from(node.attributes)) {
    if (name === "class") continue;
    props[name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())] = value;
  }
  const holdsText = node.localName === "text" || node.localName === "tspan";
  const children = Array.from(node.childNodes).map((child, index) => {
    if (child.nodeType === 1) return toReact(child as Element, index);
    return holdsText && child.nodeType === 3 ? child.textContent : null;
  });
  return createElement(node.localName, props, ...children);
}

/* One read per file for the life of the page; a theme change or a second mount reuses it. */
const pending = new Map<string, Promise<TwoThemeSvg | null>>();
const loaded = new Map<string, TwoThemeSvg | null>();

function loadFigure(src: string): Promise<TwoThemeSvg | null> {
  let request = pending.get(src);
  if (!request) {
    request = fetch(src)
      .then((response) => (response.ok ? response.text() : null))
      .then((text) => (text === null ? null : parseTwoThemeSvg(text)))
      .catch(() => null)
      .then((figure) => {
        loaded.set(src, figure);
        return figure;
      });
    pending.set(src, request);
  }
  return request;
}

interface StaticThemedFigureProps {
  src: string;
  alt: string;
  isDark: boolean;
}

export default function StaticThemedFigure({ src, alt, isDark }: StaticThemedFigureProps) {
  /* undefined: not read yet. null: the file could not be read, so the <img> stays. */
  const [figure, setFigure] = useState<TwoThemeSvg | null | undefined>(() => loaded.get(src));

  useEffect(() => {
    let current = true;
    void loadFigure(src).then((result) => {
      if (current) setFigure(result);
    });
    return () => {
      current = false;
    };
  }, [src]);

  const drawing = useMemo(() => (figure ? toReact(isDark ? figure.dark : figure.light, 0) : null), [figure, isDark]);

  if (figure && drawing) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={figure.viewBox}
        width="100%"
        role="img"
        aria-label={figure.ariaLabel || alt}
        style={{ display: "block" }}
      >
        {drawing}
      </svg>
    );
  }

  /* Until the file is read, the image would show its dark drawing on a light page in some browsers; keep its
   * space but hide it for that moment. A failed read shows the image whatever the theme. */
  return (
    <img
      src={src}
      alt={alt}
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        colorScheme: isDark ? "dark" : "light",
        visibility: isDark || figure === null ? "visible" : "hidden",
      }}
    />
  );
}

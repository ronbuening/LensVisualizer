/**
 * Shared portal-based dropdown panel component.
 *
 * Renders children in a fixed-position overlay via ReactDOM.createPortal,
 * using the same selectorBg/selectorBlur/sliderAccent theme tokens as LensSelector.
 * Handles Escape and outside-mousedown close. The container div ref is forwarded
 * so callers can imperatively scroll within the panel (e.g. LensSelector).
 */

import { createContext, forwardRef, useContext, useRef } from "react";
import ReactDOM from "react-dom";
import type { RefObject } from "react";
import type { Theme } from "../../types/theme.js";
import useDismissableDropdown from "../hooks/useDismissableDropdown.js";

/** A nested selector opens in its own body portal, outside the panel that owns its trigger. */
const ChildPanel = createContext<RefObject<HTMLDivElement | null> | null>(null);

export interface DropdownPanelPos {
  top: number;
  /** Anchor the bottom edge here when the trigger is near the bottom of the viewport. */
  above?: boolean;
  /** Left edge (px). Mutually exclusive with `right`. */
  left?: number;
  /** Right edge distance from viewport right (px). Use for right-aligned panels. */
  right?: number;
  /** Fixed width (px). Omit for intrinsic/auto width. */
  width?: number;
  /** Maximum height (px). Omit for no constraint. */
  maxHeight?: number;
}

interface DropdownPanelProps {
  open: boolean;
  pos: DropdownPanelPos | null;
  /** Ref to the trigger element — excluded from outside-click detection. */
  triggerRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  theme: Theme;
  children: React.ReactNode;
}

const DropdownPanel = forwardRef<HTMLDivElement, DropdownPanelProps>(function DropdownPanel(
  { open, pos, triggerRef, onClose, theme: t, children },
  ref,
) {
  const parent = useContext(ChildPanel);
  const child = useRef<HTMLDivElement>(null);
  const innerRef = useDismissableDropdown<HTMLDivElement>(open, triggerRef, onClose, child);

  // Merge forwarded ref with local ref so we can use both
  const setRef = (el: HTMLDivElement | null) => {
    innerRef.current = el;
    if (parent) parent.current = el;
    if (typeof ref === "function") {
      ref(el);
    } else if (ref) {
      ref.current = el;
    }
  };

  if (!open || !pos) return null;

  const panel = (
    <div
      ref={setRef}
      style={{
        position: "fixed",
        top: pos.top,
        transform: pos.above ? "translateY(-100%)" : undefined,
        ...(pos.right != null ? { right: pos.right } : { left: pos.left }),
        ...(pos.width != null ? { width: pos.width } : {}),
        ...(pos.maxHeight != null ? { maxHeight: pos.maxHeight, overflowY: "scroll" } : {}),
        backgroundColor: t.selectorBg,
        backdropFilter: t.selectorBlur ? "blur(20px)" : undefined,
        WebkitBackdropFilter: t.selectorBlur ? "blur(20px)" : undefined,
        border: `1.5px solid ${t.sliderAccent}40`,
        borderRadius: 6,
        boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
        zIndex: 9999,
        fontFamily: "inherit",
        willChange: "transform",
      }}
    >
      <ChildPanel.Provider value={child}>{children}</ChildPanel.Provider>
    </div>
  );

  return ReactDOM.createPortal(panel, document.body);
});

export default DropdownPanel;

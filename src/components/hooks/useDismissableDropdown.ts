import { useEffect, useRef, type RefObject } from "react";

/**
 * Close an open dropdown on Escape or a mousedown outside its trigger and panel.
 * The returned ref belongs on the dropdown panel element.
 */
export default function useDismissableDropdown<T extends HTMLElement>(
  open: boolean,
  triggerRef: RefObject<HTMLElement | null>,
  onClose: () => void,
  childPanel?: RefObject<HTMLElement | null>,
): RefObject<T | null> {
  const panelRef = useRef<T>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape" && !childPanel?.current) onCloseRef.current();
    };
    const handleMouseDown = (event: MouseEvent): void => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      if (childPanel?.current?.contains(target)) return;
      onCloseRef.current();
    };

    document.addEventListener("keydown", handleKeyDown);
    /* Inspect a nested list before its option selects on mousedown and removes the portal. */
    const capture = childPanel !== undefined;
    document.addEventListener("mousedown", handleMouseDown, capture);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown, capture);
    };
  }, [open, triggerRef, childPanel]);

  return panelRef;
}

/** Keeps a block from collapsing while its content is recalculated, so what follows it stays where it was. */
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * While `hold` is set the block is never shorter than it was just before, nor than it has been since.
 * It returns to its natural height when `hold` clears.
 */
export default function HeldHeight({ hold, children }: { hold: boolean; children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  /** Natural height of the last finished state. */
  const [settled, setSettled] = useState(0);
  /** Tallest natural height during the current hold. */
  const [peak, setPeak] = useState(0);
  const [wasHeld, setWasHeld] = useState(hold);
  if (wasHeld !== hold) {
    setWasHeld(hold);
    setPeak(0);
  }
  useLayoutEffect(() => {
    const node = content.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    // The observer also reports the size once on attaching, which covers the change of `hold` itself.
    const observer = new ResizeObserver(() => {
      const height = node.offsetHeight;
      if (hold) setPeak((tallest) => Math.max(tallest, height));
      else setSettled(height);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [hold]);
  const minHeight = hold ? Math.max(settled, peak) : 0;
  return (
    <div style={minHeight ? { minHeight } : undefined}>
      {/* A flow root keeps the children's margins inside the measured height. */}
      <div ref={content} style={{ display: "flow-root" }}>
        {children}
      </div>
    </div>
  );
}

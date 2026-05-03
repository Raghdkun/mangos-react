import { useEffect, useState, type RefObject } from "react";

/**
 * Returns a 0..1 progress value for how much the element has scrolled past
 * the viewport top relative to its scrollable height.
 *
 * mode "pin"  — element is taller than viewport, sticky pin pattern.
 *               progress = -top / (height - vh)
 * mode "enter" — element entering / leaving viewport.
 *               progress = (vh - top) / (height + vh)
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  mode: "pin" | "enter" = "pin",
): number {
  const [p, setP] = useState(0);

  useEffect(() => {
    const handler = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let value = 0;
      if (mode === "pin") {
        const total = el.offsetHeight - vh;
        value = total > 0 ? -r.top / total : 0;
      } else {
        const total = el.offsetHeight + vh;
        value = (vh - r.top) / total;
      }
      setP(Math.max(0, Math.min(1, value)));
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, [ref, mode]);

  return p;
}

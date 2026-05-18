import { useEffect } from "react";

/**
 * Observes every `.reveal` element in the current page and toggles
 * `is-visible` as it scrolls into view. Re-runs whenever `deps` change
 * (e.g. on route change) so freshly mounted sections are observed.
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

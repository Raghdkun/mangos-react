import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { RouterProvider, useRouter } from "./router";
import { SplitLanding } from "./sections/SplitLanding";
import { BarPage } from "./pages/BarPage";
import { GrillPage } from "./pages/GrillPage";
import { MenuItemPage } from "./pages/MenuItemPage";

function resolvePage(path: string) {
  const seg = path.split("/").filter(Boolean);

  if (seg[1] === "menu" && seg[2] && (seg[0] === "bar" || seg[0] === "grill")) {
    return <MenuItemPage key={`${seg[0]}-${seg[2]}`} variant={seg[0]} itemId={seg[2]} />;
  }
  if (seg[0] === "bar") return <BarPage key="bar" />;
  if (seg[0] === "grill") return <GrillPage key="grill" />;
  return <SplitLanding key="door" />;
}

function Shell() {
  const { path } = useRouter();
  const lenis = useLenis();

  // Reset scroll position on every route change.
  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [path, lenis]);

  // Smooth in-page anchor navigation (menu / hookah / craft jumps).
  useEffect(() => {
    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const section = document.querySelector(href) as HTMLElement | null;
      if (!section) return;

      event.preventDefault();

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (lenis && !prefersReducedMotion) {
        lenis.scrollTo(section, { offset: -24, duration: 1.15 });
      } else {
        section.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      }
    };

    document.addEventListener("click", onAnchorClick);
    return () => document.removeEventListener("click", onAnchorClick);
  }, [lenis]);

  return (
    <>
      <div className="grain" />
      {resolvePage(path)}
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <ReactLenis
        root
        options={{
          duration: 1.25,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.95,
          syncTouch: true,
          touchMultiplier: 1,
        }}
      >
        <Shell />
      </ReactLenis>
    </RouterProvider>
  );
}

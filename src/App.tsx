import { useEffect } from "react";
import { ReactLenis } from "lenis/react";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { Story } from "./sections/Story";
import { SplitReveal } from "./sections/SplitReveal";
import { BarIntro, HookahRail, BarMenu, Cocktails } from "./sections/Bar";
import { GrillBridge, GrillIntro, GrillStory, GrillMenu } from "./sections/Grill";
import { Gallery, Reviews, Events, Order, Locations, Footer } from "./sections/Misc";

export default function App() {
  // Reveal-on-scroll behavior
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
  }, []);

  // Smooth anchor navigation across the entire site.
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
      const maybeLenis = (window as unknown as { lenis?: { scrollTo?: (el: Element, opts?: object) => void } }).lenis;

      if (maybeLenis && typeof maybeLenis.scrollTo === "function" && !prefersReducedMotion) {
        maybeLenis.scrollTo(section, { offset: -24, duration: 1.15 });
      } else {
        section.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      }
    };

    document.addEventListener("click", onAnchorClick);
    return () => document.removeEventListener("click", onAnchorClick);
  }, []);

  return (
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
      <div className="grain" />
      <Nav />
      <Hero />
      <Story />
      <SplitReveal />
      <BarIntro />
      <HookahRail />
      <BarMenu />
      <Cocktails />
      <GrillBridge />
      <GrillIntro />
      <GrillStory />
      <GrillMenu />
      <Gallery />
      <Reviews />
      <Events />
      <Order />
      <Locations />
      <Footer />
    </ReactLenis>
  );
}

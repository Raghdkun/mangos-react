import { useEffect, useState } from "react";
import { NAV, NAV_CTA, SITE } from "../data/content";
import { Link } from "../router";

const LIGHT_SECTIONS = [
  ".grill-act",
  ".grill-story",
  ".grill-sig",
  ".grill-menu",
  ".gallery-photo",
  ".visit.light",
  ".item-page.light",
];

export function PageNav({ variant }: { variant: "bar" | "grill" }) {
  const { links, cross } = NAV[variant];
  const [onLightBg, setOnLightBg] = useState(false);

  useEffect(() => {
    const parseRgb = (value: string): [number, number, number] | null => {
      const m = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
      if (!m) return null;
      return [Number(m[1]), Number(m[2]), Number(m[3])];
    };

    const resolveBackgroundColor = (node: Element | null): string | null => {
      let current: Element | null = node;
      while (current && current !== document.documentElement) {
        const style = window.getComputedStyle(current);
        const bg = style.backgroundColor;
        if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") return bg;
        current = current.parentElement;
      }
      return window.getComputedStyle(document.body).backgroundColor;
    };

    const updateNavTheme = () => {
      const nav = document.querySelector(".page-nav");
      const navRect = nav?.getBoundingClientRect();
      const sampleY = navRect
        ? Math.min(window.innerHeight - 2, Math.max(1, Math.floor(navRect.bottom - 6)))
        : Math.min(window.innerHeight - 2, 96);

      const sampleXs = [0.2, 0.5, 0.8].map((r) => Math.floor(window.innerWidth * r));
      let lightVotes = 0;
      let totalVotes = 0;

      for (const sampleX of sampleXs) {
        const stack = document.elementsFromPoint(sampleX, sampleY);
        let target: Element | null = null;

        for (const el of stack) {
          if (!(el instanceof HTMLElement)) continue;
          if (el.closest(".page-nav")) continue;
          if (el.classList.contains("grain")) continue;
          target = el.closest("section") ?? el;
          break;
        }

        if (!target) continue;

        totalVotes += 1;
        if (LIGHT_SECTIONS.some((selector) => target?.matches(selector))) {
          lightVotes += 1;
          continue;
        }

        const bg = resolveBackgroundColor(target);
        const rgb = bg ? parseRgb(bg) : null;
        if (!rgb) continue;
        const [r, g, b] = rgb;
        const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        if (luminance > 142) lightVotes += 1;
      }

      if (!totalVotes) return;
      setOnLightBg(lightVotes >= 2);
    };

    updateNavTheme();
    window.addEventListener("scroll", updateNavTheme, { passive: true });
    window.addEventListener("resize", updateNavTheme);

    return () => {
      window.removeEventListener("scroll", updateNavTheme);
      window.removeEventListener("resize", updateNavTheme);
    };
  }, []);

  return (
    <nav className={`page-nav ${onLightBg ? "nav-on-light" : "nav-on-dark"}`}>
      <Link to="/" className="mark" aria-label="Back to entrance">
        <img src={SITE.assets.logo} alt={SITE.name} className="mark-logo" />
        <span className="sr-only">{SITE.name} — back to entrance</span>
      </Link>
      <div className="nav-links">
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        <Link to={cross.to} className="nav-cross">
          {cross.label} →
        </Link>
      </div>
      <a className="nav-cta" href={NAV_CTA.href}>
        {NAV_CTA.label}
      </a>
    </nav>
  );
}

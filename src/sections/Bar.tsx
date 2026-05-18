import { useEffect, useRef, useState } from "react";
import { COCKTAILS, COCKTAILS_HEADER, HOOKAH_FLAVORS, HOOKAH_HEADER } from "../data/content";
import { Rich } from "../components/Rich";
import { Hookah } from "../components/visuals/Hookah";
import { Cocktail } from "../components/visuals/Cocktail";

export function HookahRail() {
  const ref = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLDivElement>(null);
  const [tx, setTx] = useState(0);
  const [headerOpacity, setHeaderOpacity] = useState(1);
  const leadInWidth = "clamp(18rem, 34vw, 28rem)";

  useEffect(() => {
    const handler = () => {
      if (!ref.current || !trackRef.current) return;
      const r = ref.current.getBoundingClientRect();
      const total = ref.current.offsetHeight - window.innerHeight;
      const p = Math.max(0, Math.min(1, -r.top / total));
      const trackW = trackRef.current.scrollWidth;
      const max = trackW - window.innerWidth;
      setTx(-p * max);

      if (headerRef.current && firstCardRef.current) {
        const headerRect = headerRef.current.getBoundingClientRect();
        const firstCardRect = firstCardRef.current.getBoundingClientRect();
        const gap = firstCardRect.left - headerRect.right;
        const fadeStart = 56;
        const fadeEnd = -56;
        const nextOpacity = p <= 0.02
          ? 1
          : Math.max(0, Math.min(1, (gap - fadeEnd) / (fadeStart - fadeEnd)));
        setHeaderOpacity(nextOpacity);
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <section className="hookah-rail" ref={ref}>
      <div className="hookah-pin">
        <div
          className="hookah-header"
          ref={headerRef}
          style={{ opacity: headerOpacity, transform: `translate3d(0, ${(1 - headerOpacity) * -16}px, 0)` }}
        >
          <div className="eyebrow" style={{ color: "var(--gold)" }}>
            {HOOKAH_HEADER.eyebrow}
          </div>
          <h3 style={{ marginTop: 16 }}>
            <Rich text={HOOKAH_HEADER.title} />
          </h3>
        </div>
        <div className="hookah-track" ref={trackRef} style={{ transform: `translate3d(${tx}px, 0, 0)` }}>
          <div aria-hidden="true" style={{ flex: `0 0 ${leadInWidth}` }} />
          {HOOKAH_FLAVORS.map((f, i) => (
            <div key={i} className="hookah-card" ref={i === 0 ? firstCardRef : undefined}>
              <div className="glow" style={{ background: `radial-gradient(circle, ${f.glow}, transparent 70%)` }} />
              <div className="num">
                {f.num} / {HOOKAH_FLAVORS.length.toString().padStart(2, "0")}
              </div>
              <div className="visual">
                <Hookah size={300} color="#d4a548" glow={f.glow} />
              </div>
              <div>
                <h4>{f.name}</h4>
                <div className="flavors">{f.flavors}</div>
                <div className="price">{f.price}</div>
              </div>
            </div>
          ))}
          <div aria-hidden="true" style={{ flex: "0 0 8vw" }} />
        </div>
      </div>
    </section>
  );
}

export function Cocktails() {
  return (
    <section className="cocktails">
      <div className="cocktails-head">
        <div className="eyebrow" style={{ color: "var(--gold)" }}>
          {COCKTAILS_HEADER.eyebrow}
        </div>
        <h3 style={{ marginTop: 16 }}>
          <Rich text={COCKTAILS_HEADER.title} />
        </h3>
      </div>
      <div className="cocktail-row">
        {COCKTAILS.map((c, i) => (
          <div key={i} className="cocktail reveal">
            <div className="glass">
              <Cocktail kind={c.kind} color={c.color} />
            </div>
            <h5>{c.name}</h5>
            <div className="ingr">{c.ingr}</div>
            <div className="px">${c.px}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

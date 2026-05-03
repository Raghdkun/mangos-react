import { useEffect, useRef, useState } from "react";
import { BAR_FOOD, COCKTAILS, HOOKAH_FLAVORS } from "../data/menu";
import { Hookah } from "../components/visuals/Hookah";
import { Cocktail } from "../components/visuals/Cocktail";

export function BarIntro() {
  return (
    <section className="bar-act" id="bar">
      <div className="bar-intro">
        <div className="lhs">
          <h2>
            SHORT
            <br />
            NORTH
            <br />
            NIGHTS<span>turned all the way up</span>
          </h2>
        </div>
        <div className="rhs">
          <p>
            The patio is heated. The hookah is glowing. The kitchen is open till midnight. Walk in for a drink, stay
            for the wings, end up booking the back room for next weekend's birthday. That's how it goes.
          </p>
          <div className="stats">
            <div className="stat">
              <div className="num">12+</div>
              <div className="lbl">Hookah Flavors</div>
            </div>
            <div className="stat">
              <div className="num">365</div>
              <div className="lbl">Days On The Patio</div>
            </div>
            <div className="stat">
              <div className="num">1AM</div>
              <div className="lbl">Last Call Friday</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
            Exceptional Hookah
          </div>
          <h3 style={{ marginTop: 16 }}>
            House blends.
            <br />
            <em>Custom LED.</em>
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

export function BarMenu() {
  return (
    <section className="bar-menu" id="menu">
      <div className="bar-menu-grid">
        <div className="menu-block reveal">
          <h4>
            Starters <small>Made to share</small>
          </h4>
          {BAR_FOOD.starters.map((it, i) => (
            <div key={i} className="menu-item">
              <div>
                <div className="name">{it.name}</div>
                <div className="desc">{it.desc}</div>
              </div>
              <div className="price">${it.price}</div>
            </div>
          ))}
        </div>
        <div className="menu-block reveal">
          <h4>
            Mains <small>Hand-held & loaded</small>
          </h4>
          {BAR_FOOD.mains.map((it, i) => (
            <div key={i} className="menu-item">
              <div>
                <div className="name">{it.name}</div>
                <div className="desc">{it.desc}</div>
              </div>
              <div className="price">${it.price}</div>
            </div>
          ))}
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
          Behind The Bar
        </div>
        <h3 style={{ marginTop: 16 }}>
          Pour with <em>purpose.</em>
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

import { Hookah } from "../components/visuals/Hookah";
import { Rich } from "../components/Rich";
import { BAR_HERO } from "../data/content";

export function BarHero() {
  return (
    <section className="bar-hero" id="top">
      <div className="bar-hero-ambient" aria-hidden="true" />
      <div className="bar-hero-visual" aria-hidden="true">
        <Hookah size={620} color="#d4a548" glow="#ff7a3d" />
      </div>
      <div className="bar-hero-inner">
        <div className="bar-hero-eyebrow he-1">{BAR_HERO.eyebrow}</div>
        <h1 className="bar-hero-title he-2">
          <Rich text={BAR_HERO.title} />
        </h1>
        <p className="bar-hero-sub he-3">{BAR_HERO.sub}</p>
        <div className="bar-hero-cta he-4">
          {BAR_HERO.ctas.map((c) => (
            <a key={c.label} className={c.style === "primary" ? "btn-primary" : "btn-ghost"} href={c.href}>
              {c.label}
            </a>
          ))}
        </div>
      </div>
      <div className="bar-hero-meta he-4">
        {BAR_HERO.meta.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </section>
  );
}

import { FoodImage } from "../components/visuals/FoodImage";
import { Rich } from "../components/Rich";
import { GRILL_HERO } from "../data/content";

export function GrillHero() {
  return (
    <section className="grill-hero" id="top">
      <div className="grill-hero-media" aria-hidden="true">
        <FoodImage seed={GRILL_HERO.seed} w={2000} h={1300} alt="" eager className="grill-hero-img" />
        <div className="grill-hero-scrim" />
      </div>
      <div className="grill-hero-inner">
        <div className="grill-hero-eyebrow he-1">{GRILL_HERO.eyebrow}</div>
        <h1 className="grill-hero-title he-2">
          <Rich text={GRILL_HERO.title} />
        </h1>
        <p className="grill-hero-sub he-3">{GRILL_HERO.sub}</p>
        <div className="grill-hero-cta he-4">
          {GRILL_HERO.ctas.map((c) => (
            <a
              key={c.label}
              className={c.style === "primary" ? "btn-primary grill" : "btn-ghost on-photo"}
              href={c.href}
            >
              {c.label}
            </a>
          ))}
        </div>
      </div>
      <div className="grill-hero-meta he-4">
        {GRILL_HERO.meta.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </section>
  );
}

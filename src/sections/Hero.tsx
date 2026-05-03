import { useEffect, useRef, useState } from "react";
import { Mango3D } from "../components/visuals/Mango3D";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [tHero, setTHero] = useState(0);

  useEffect(() => {
    const handler = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / window.innerHeight));
      setTHero(p);
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const line1Op = 1 - tHero * 3;
  const line2Op = Math.max(0, Math.min(1, (tHero - 0.2) * 3.5));
  const line3Op = Math.max(0, Math.min(1, (tHero - 0.55) * 3));
  const orbScale = 0.6 + tHero * 1.4;
  const orbOp = 1 - tHero * 1.5;

  return (
    <section className="hero" id="top" ref={ref}>
      <div
        className="mango-orb"
        style={{
          transform: `translate(-50%, -50%) scale(${orbScale}) rotate(${tHero * 180}deg)`,
          opacity: orbOp,
        }}
      >
        <Mango3D size={520} />
      </div>
      <div className="hero-rail">
        <span
          className="hero-line"
          style={{
            opacity: line1Op,
            transform: `translateY(${tHero * -100}px)`,
            position: "absolute",
            left: 0,
            right: 0,
          }}
        >
          come
        </span>
        <span
          className="hero-line mega"
          style={{
            opacity: line2Op,
            transform: `translateY(${(0.5 - tHero) * 200}px) scale(${0.8 + line2Op * 0.2})`,
            position: "absolute",
            left: 0,
            right: 0,
          }}
        >
          MANGO
        </span>
        <span
          className="hero-script"
          style={{
            opacity: line3Op,
            transform: `translateY(${(0.85 - tHero) * 150}px)`,
            position: "absolute",
            left: 0,
            right: 0,
          }}
        >
          with us
        </span>
      </div>
      <div className="hero-meta">
        <div>21 Smith Pl · Columbus OH</div>
        <div className="center">
          <div>Scroll</div>
          <div className="scroll-cue"></div>
        </div>
        <div>Est. Short North</div>
      </div>
    </section>
  );
}

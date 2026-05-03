import { useRef } from "react";
import { STORY_FRAMES } from "../data/menu";
import { useScrollProgress } from "../hooks/useScrollProgress";

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const p = useScrollProgress(ref, "pin");
  const active = Math.floor(Math.min(0.999, p) * STORY_FRAMES.length);

  return (
    <section className="story" ref={ref}>
      <div className="story-pin">
        <div className="story-progress">
          {STORY_FRAMES.map((_, i) => (
            <span key={i} className={i === active ? "is-active" : ""} />
          ))}
        </div>
        <div className="story-stack" style={{ height: 360 }}>
          {STORY_FRAMES.map((f, i) => (
            <div key={i} className={`story-frame ${i === active ? "is-active" : ""}`}>
              <div className="eyebrow">{f.eyebrow}</div>
              <h2>{f.h}</h2>
              <p>{f.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

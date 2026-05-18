import { useRef } from "react";
import { GRILL_INTRO, GRILL_STORY } from "../data/content";
import { Rich } from "../components/Rich";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { PlateGrill } from "../components/visuals/Plate";

export function GrillIntro() {
  return (
    <section className="grill-act" id="grill">
      <div className="grill-intro">
        <div>
          <div className="eyebrow" style={{ color: "var(--terra)" }}>
            {GRILL_INTRO.eyebrow}
          </div>
          <h2 style={{ marginTop: 24 }}>
            <Rich text={GRILL_INTRO.title} />
          </h2>
        </div>
        <div>
          <p>{GRILL_INTRO.p}</p>
          <div className="meta">
            {GRILL_INTRO.meta.map((m) => (
              <div className="meta-item" key={m.k}>
                <div className="k">{m.k}</div>
                <div className="v">{m.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function GrillStory() {
  const ref = useRef<HTMLElement>(null);
  const p = useScrollProgress(ref, "pin");
  const active = Math.floor(Math.min(0.999, p) * GRILL_STORY.length);

  const visuals = [
    <div
      key="0"
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(135deg, #2a1a0e, #5a3818)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <PlateGrill size={420} />
    </div>,
    <div
      key="1"
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(135deg, #5a3818, #a0522d)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="420" height="420" viewBox="-200 -200 400 400">
        {(
          [
            [-90, -90, "#e85a1a"],
            [90, -90, "#f5c451"],
            [-90, 90, "#7a3818"],
            [90, 90, "#6b7244"],
          ] as const
        ).map(([x, y, c], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx="80" ry="22" fill="#3a2410" />
            <ellipse cx={x} cy={y - 6} rx="74" ry="18" fill={c} />
            <ellipse cx={x - 20} cy={y - 12} rx="14" ry="4" fill="#fff" opacity="0.25" />
          </g>
        ))}
      </svg>
    </div>,
    <div
      key="2"
      style={{
        width: "100%",
        height: "100%",
        background: "radial-gradient(circle at 50% 60%, #ff6a1a, #2a1a0e 70%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="420" height="420" viewBox="-200 -200 400 400">
        {[180, 200, 220, 240].map((y) => (
          <line key={y} x1="-180" y1={y - 200} x2="180" y2={y - 200} stroke="#0a0908" strokeWidth="4" />
        ))}
        {(
          [
            [-100, 0],
            [-30, 0],
            [40, 0],
            [110, 0],
          ] as const
        ).map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="28" ry="20" fill={i % 2 ? "#a0522d" : "#7a3818"} />
        ))}
        <line x1="-180" y1="0" x2="180" y2="0" stroke="#5a4220" strokeWidth="3" />
        {(
          [
            [-150, 80],
            [-70, 100],
            [10, 90],
            [80, 100],
            [140, 80],
          ] as const
        ).map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="14" fill="#ff6a1a" opacity="0.7" />
        ))}
      </svg>
    </div>,
  ];

  return (
    <section className="grill-story" ref={ref}>
      <div className="grill-story-pin">
        <div className="gs-text">
          {GRILL_STORY.map((f, i) => (
            <div key={i} className={`gs-frame ${i === active ? "is-active" : ""}`}>
              <div className="eyebrow">{f.eyebrow}</div>
              <h3>{f.h}</h3>
              <p>{f.p}</p>
            </div>
          ))}
        </div>
        <div className="gs-visual">
          {visuals.map((v, i) => (
            <div key={i} className={`gs-visual-frame ${i === active ? "is-active" : ""}`}>
              {v}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


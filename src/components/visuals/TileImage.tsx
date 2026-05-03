import { useId, type ReactNode } from "react";
import type { TileKind } from "../../types";
import { Hookah } from "./Hookah";
import { Cocktail } from "./Cocktail";
import { PlateMezze } from "./Plate";

type Props = { kind: TileKind; label?: string; tag?: string };

export function TileImage({ kind, label, tag }: Props) {
  const uid = useId().replace(/:/g, "");
  const idNight = `t-night-${uid}`;
  const idBg = `bg-${uid}`;
  const idC = `bg-c-${uid}`;
  const idI = `bg-i-${uid}`;
  const idG = `bg-g-${uid}`;

  const visuals: Record<TileKind, ReactNode> = {
    nightlife: (
      <svg width="100%" height="100%" viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={idNight} cx="0.3" cy="0.3" r="0.8">
            <stop offset="0%" stopColor="#ff599e" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0a0908" />
          </radialGradient>
        </defs>
        <rect width="360" height="460" fill={`url(#${idNight})`} />
        <circle cx="280" cy="120" r="60" fill="#48c6ff" opacity="0.4" />
        <g transform="translate(180 280)">
          <Hookah size={250} color="#d4a548" glow="#ff599e" />
        </g>
      </svg>
    ),
    bottles: (
      <svg width="100%" height="100%" viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={idBg} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a0e08" />
            <stop offset="100%" stopColor="#3a1808" />
          </linearGradient>
        </defs>
        <rect width="360" height="460" fill={`url(#${idBg})`} />
        {[60, 130, 200, 270].map((x, i) => (
          <g key={i} transform={`translate(${x} 200)`}>
            <rect x="-22" y="-80" width="44" height="160" fill={["#3a2410", "#5a3818", "#7a4a1a", "#3a2410"][i]} rx="2" />
            <rect x="-16" y="-105" width="32" height="30" fill="#1a0e08" />
            <rect x="-22" y="-30" width="44" height="40" fill="#d4a548" opacity="0.4" />
          </g>
        ))}
        <ellipse cx="180" cy="380" rx="220" ry="20" fill="#d4a548" opacity="0.15" />
      </svg>
    ),
    patio: (
      <svg width="100%" height="100%" viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={idBg} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a1a0e" />
            <stop offset="100%" stopColor="#0a0908" />
          </linearGradient>
        </defs>
        <rect width="360" height="460" fill={`url(#${idBg})`} />
        <path d="M 0 60 Q 90 100 180 80 Q 270 60 360 100" stroke="#d4a548" strokeWidth="0.5" fill="none" />
        {[40, 90, 140, 190, 240, 290, 340].map((x, i) => (
          <circle key={i} cx={x} cy={70 + Math.sin(i) * 15} r="3" fill="#f5c451" />
        ))}
        <rect x="40" y="280" width="120" height="80" fill="#3a2410" rx="4" />
        <rect x="200" y="320" width="120" height="80" fill="#3a2410" rx="4" />
        <ellipse cx="100" cy="280" rx="50" ry="8" fill="#5a4220" />
        <circle cx="100" cy="270" r="14" fill="#ff6a1a" opacity="0.6" />
      </svg>
    ),
    food: (
      <svg width="100%" height="100%" viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">
        <rect width="360" height="460" fill="#1a1612" />
        <ellipse cx="180" cy="240" rx="160" ry="160" fill="#0a0908" />
        <circle cx="180" cy="240" r="150" fill="none" stroke="#d4a548" strokeWidth="1" opacity="0.3" />
        {[
          [120, 200],
          [240, 200],
          [180, 280],
          [140, 280],
          [220, 280],
          [180, 200],
          [150, 240],
          [210, 240],
        ].map(([x, y], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="22"
            ry="14"
            fill={["#a0522d", "#7a3818", "#a0522d", "#8a4220"][i % 4]}
            transform={`rotate(${i * 30} ${x} ${y})`}
          />
        ))}
        <circle cx="180" cy="240" r="12" fill="#c97064" />
      </svg>
    ),
    grill: (
      <svg width="100%" height="100%" viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={idG} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a3818" />
            <stop offset="100%" stopColor="#2a1a0e" />
          </linearGradient>
        </defs>
        <rect width="360" height="460" fill={`url(#${idG})`} />
        {[260, 280, 300, 320, 340].map((y) => (
          <line key={y} x1="40" y1={y} x2="320" y2={y} stroke="#0a0908" strokeWidth="3" />
        ))}
        {[
          [80, 380],
          [140, 360],
          [200, 380],
          [260, 365],
          [110, 400],
          [230, 400],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="8" fill="#ff6a1a" opacity="0.6" />
        ))}
        <line x1="40" y1="200" x2="320" y2="200" stroke="#5a4220" strokeWidth="3" />
        {[80, 130, 180, 230, 280].map((x, i) => (
          <ellipse key={i} cx={x} cy="200" rx="22" ry="16" fill={i % 2 ? "#a0522d" : "#7a3818"} />
        ))}
        <ellipse cx="180" cy="100" rx="120" ry="40" fill="#fff5d0" opacity="0.1" />
      </svg>
    ),
    mezze: (
      <svg width="100%" height="100%" viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">
        <rect width="360" height="460" fill="#3a1808" />
        <ellipse cx="180" cy="380" rx="240" ry="40" fill="#000" opacity="0.4" />
        <g transform="translate(180 230)">
          <PlateMezze size={340} />
        </g>
      </svg>
    ),
    spices: (
      <svg width="100%" height="100%" viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">
        <rect width="360" height="460" fill="#2a1a0e" />
        {(
          [
            [90, 150, "#e85a1a"],
            [270, 150, "#f5c451"],
            [90, 320, "#7a3818"],
            [270, 320, "#6b7244"],
          ] as const
        ).map(([x, y, c], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx="60" ry="16" fill="#3a2410" />
            <ellipse cx={x} cy={y - 4} rx="55" ry="14" fill={c} />
            <ellipse cx={x - 15} cy={y - 8} rx="10" ry="3" fill="#fff" opacity="0.2" />
          </g>
        ))}
      </svg>
    ),
    interior: (
      <svg width="100%" height="100%" viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={idI} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a0908" />
            <stop offset="50%" stopColor="#2a1a0e" />
            <stop offset="100%" stopColor="#0a0908" />
          </linearGradient>
        </defs>
        <rect width="360" height="460" fill={`url(#${idI})`} />
        <rect x="0" y="280" width="360" height="180" fill="#1a0e08" />
        {[40, 80, 120, 160, 200, 240, 280, 320].map((x, i) => (
          <g key={i}>
            <rect x={x - 8} y="180" width="16" height="100" fill={["#3a2410", "#5a3818"][i % 2]} />
            <rect x={x - 8} y="180" width="16" height="100" fill="#d4a548" opacity="0.4" />
          </g>
        ))}
        <rect x="0" y="170" width="360" height="2" fill="#d4a548" />
        <rect x="0" y="170" width="360" height="20" fill="#d4a548" opacity="0.2" />
        {[80, 180, 280].map((x, i) => (
          <g key={i}>
            <line x1={x} y1="0" x2={x} y2="60" stroke="#3a2410" strokeWidth="1" />
            <circle cx={x} cy="70" r="14" fill="#ff6a1a" opacity="0.7" />
            <circle cx={x} cy="70" r="22" fill="#ff6a1a" opacity="0.2" />
          </g>
        ))}
      </svg>
    ),
    cocktail: (
      <svg width="100%" height="100%" viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={idC} cx="0.5" cy="0.5" r="0.7">
            <stop offset="0%" stopColor="#3a1808" />
            <stop offset="100%" stopColor="#0a0908" />
          </radialGradient>
        </defs>
        <rect width="360" height="460" fill={`url(#${idC})`} />
        <circle cx="180" cy="230" r="120" fill="#d4a548" opacity="0.15" />
        <g transform="translate(180 320)">
          <Cocktail kind="martini" color="#ff8a3d" />
        </g>
      </svg>
    ),
    pita: (
      <svg width="100%" height="100%" viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">
        <rect width="360" height="460" fill="#5a3818" />
        {(
          [
            [100, 180, -10],
            [240, 200, 15],
            [180, 320, -5],
          ] as const
        ).map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse cx="0" cy="0" rx="80" ry="60" fill="#e8c890" />
            <ellipse cx="0" cy="0" rx="80" ry="60" fill="none" stroke="#a0522d" strokeWidth="1.5" opacity="0.6" />
            <ellipse cx="-15" cy="-10" rx="20" ry="12" fill="#a0522d" opacity="0.3" />
            <ellipse cx="20" cy="15" rx="15" ry="10" fill="#a0522d" opacity="0.3" />
          </g>
        ))}
      </svg>
    ),
  };

  return (
    <div className="gallery-tile">
      {visuals[kind] ?? visuals.interior}
      {tag && <div className="tag">{tag}</div>}
      {label && <div className="label">{label}</div>}
    </div>
  );
}

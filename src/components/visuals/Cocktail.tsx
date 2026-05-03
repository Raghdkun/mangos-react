import { useId } from "react";
import type { CocktailKind } from "../../types";

type Props = { kind?: CocktailKind; color?: string };

export function Cocktail({ kind = "martini", color = "#d4a548" }: Props) {
  const uid = useId().replace(/:/g, "");
  const gid = `cgrad-${uid}`;

  if (kind === "martini") {
    return (
      <svg width="140" height="200" viewBox="-70 -100 140 200">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.95" />
            <stop offset="100%" stopColor={color} stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <path d="M -55 -50 L 0 20 L 55 -50 Z" fill={`url(#${gid})`} stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        <path d="M -55 -50 L 55 -50" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
        <ellipse cx="-15" cy="-30" rx="6" ry="3" fill="#fff" opacity="0.5" />
        <line x1="0" y1="20" x2="0" y2="80" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
        <ellipse cx="0" cy="85" rx="35" ry="4" fill="rgba(255,255,255,0.2)" />
        <circle cx="20" cy="-35" r="6" fill="#8a3a1a" />
        <line x1="20" y1="-40" x2="35" y2="-55" stroke="#8a3a1a" strokeWidth="1.5" />
      </svg>
    );
  }
  if (kind === "rocks") {
    return (
      <svg width="140" height="200" viewBox="-70 -100 140 200">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.7" />
            <stop offset="100%" stopColor={color} stopOpacity="1" />
          </linearGradient>
        </defs>
        <path d="M -42 -40 L -38 60 L 38 60 L 42 -40 Z" fill={`url(#${gid})`} stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        <ellipse cx="0" cy="-40" rx="42" ry="6" fill={color} stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
        <rect x="-15" y="-30" width="14" height="14" fill="rgba(255,255,255,0.3)" rx="2" />
        <rect x="5" y="-20" width="12" height="12" fill="rgba(255,255,255,0.4)" rx="2" />
        <ellipse cx="0" cy="65" rx="50" ry="5" fill="rgba(255,255,255,0.2)" />
      </svg>
    );
  }
  if (kind === "highball") {
    return (
      <svg width="140" height="200" viewBox="-70 -100 140 200">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.5" />
            <stop offset="100%" stopColor={color} stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path d="M -28 -70 L -26 70 L 26 70 L 28 -70 Z" fill={`url(#${gid})`} stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        <ellipse cx="0" cy="-70" rx="28" ry="4" fill={color} stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
        <circle cx="-10" cy="-40" r="3" fill="#fff" opacity="0.8" />
        <circle cx="8" cy="-20" r="2" fill="#fff" opacity="0.6" />
        <circle cx="-5" cy="20" r="2.5" fill="#fff" opacity="0.7" />
        <ellipse cx="0" cy="75" rx="40" ry="4" fill="rgba(255,255,255,0.2)" />
      </svg>
    );
  }
  // coupe
  return (
    <svg width="140" height="200" viewBox="-70 -100 140 200">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path d="M -50 -40 Q -50 10 0 18 Q 50 10 50 -40 Z" fill={`url(#${gid})`} stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
      <ellipse cx="0" cy="-40" rx="50" ry="8" fill={color} stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
      <ellipse cx="-22" cy="-30" rx="8" ry="4" fill="#fff" opacity="0.5" />
      <line x1="0" y1="18" x2="0" y2="78" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <ellipse cx="0" cy="82" rx="32" ry="4" fill="rgba(255,255,255,0.2)" />
    </svg>
  );
}

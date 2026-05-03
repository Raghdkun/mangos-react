import { useId } from "react";

type Props = { size?: number; color?: string; glow?: string };

export function Hookah({ size = 280, color = "#d4a548", glow = "#ff599e" }: Props) {
  const uid = useId().replace(/:/g, "");
  const glassId = `hkglass-${uid}`;
  const metalId = `hkmetal-${uid}`;
  const glowId = `hkglow-${uid}`;
  return (
    <svg width={size * 0.5} height={size} viewBox="-70 -200 140 400">
      <defs>
        <linearGradient id={glassId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={glow} stopOpacity="0.9" />
          <stop offset="60%" stopColor={glow} stopOpacity="0.4" />
          <stop offset="100%" stopColor={glow} stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id={metalId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff5d6" />
          <stop offset="50%" stopColor={color} />
          <stop offset="100%" stopColor="#5a4220" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <ellipse cx="0" cy="60" rx="80" ry="100" fill={glow} opacity="0.25" filter={`url(#${glowId})`} />
      <ellipse cx="0" cy="180" rx="55" ry="10" fill="#0a0908" />
      <path d="M -55 180 Q -60 100 -45 60 L 45 60 Q 60 100 55 180 Z" fill={`url(#${glassId})`} stroke={color} strokeWidth="1.5" />
      <circle cx="-15" cy="150" r="3" fill="#fff" opacity="0.6" />
      <circle cx="20" cy="120" r="2" fill="#fff" opacity="0.4" />
      <circle cx="0" cy="100" r="2.5" fill="#fff" opacity="0.5" />
      <rect x="-6" y="-80" width="12" height="140" fill={`url(#${metalId})`} />
      <ellipse cx="0" cy="-80" rx="32" ry="6" fill={color} />
      <path d="M -32 -80 L -28 -94 L 28 -94 L 32 -80 Z" fill={`url(#${metalId})`} />
      <rect x="-4" y="-160" width="8" height="80" fill={`url(#${metalId})`} />
      <ellipse cx="0" cy="-160" rx="22" ry="5" fill={color} />
      <path d="M -22 -160 L -18 -180 L 18 -180 L 22 -160 Z" fill="#3a2410" />
      <rect x="-15" y="-188" width="30" height="8" fill="#1a1612" />
      <ellipse cx="0" cy="-188" rx="14" ry="3" fill="#ff6a1a" />
      <ellipse cx="-5" cy="-189" rx="3" ry="1.5" fill="#ffeb6a" />
      <circle cx="32" cy="-50" r="6" fill={color} />
      <path d="M 32 -50 Q 60 -30 70 0 Q 75 30 60 50" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

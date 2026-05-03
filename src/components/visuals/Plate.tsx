import { useId } from "react";

type Props = { size?: number };

export function PlateMezze({ size = 320 }: Props) {
  const uid = useId().replace(/:/g, "");
  const gid = `plate-bg-${uid}`;
  return (
    <svg width={size} height={size} viewBox="-200 -200 400 400">
      <defs>
        <radialGradient id={gid} cx="0.5" cy="0.45" r="0.55">
          <stop offset="0%" stopColor="#f5ede1" />
          <stop offset="100%" stopColor="#c8b89a" />
        </radialGradient>
      </defs>
      <ellipse cx="10" cy="10" rx="180" ry="180" fill="#000" opacity="0.3" />
      <circle cx="0" cy="0" r="180" fill={`url(#${gid})`} />
      <circle cx="0" cy="0" r="170" fill="none" stroke="#a0522d" strokeWidth="1" opacity="0.4" />
      <circle cx="-80" cy="-50" r="55" fill="#e8d49a" />
      <circle cx="-80" cy="-50" r="38" fill="#d4b87a" opacity="0.6" />
      <circle cx="-90" cy="-60" r="6" fill="#6b7244" />
      <circle cx="-70" cy="-45" r="4" fill="#c97064" />
      <circle cx="-85" cy="-40" r="3" fill="#6b7244" />
      <circle cx="70" cy="-60" r="48" fill="#6b7244" />
      <circle cx="60" cy="-65" r="3" fill="#c97064" />
      <circle cx="80" cy="-55" r="3" fill="#c97064" />
      <circle cx="70" cy="-50" r="3" fill="#c97064" />
      <circle cx="65" cy="-72" r="2.5" fill="#fff5d0" />
      <circle cx="0" cy="60" r="40" fill="#3a2410" opacity="0.95" />
      <circle cx="-12" cy="55" r="9" fill="#1a0e08" />
      <circle cx="10" cy="60" r="9" fill="#5a4220" />
      <circle cx="-5" cy="70" r="9" fill="#1a0e08" />
      <circle cx="15" cy="50" r="8" fill="#3a2410" />
      <circle cx="-80" cy="80" r="14" fill="#a0522d" />
      <circle cx="-55" cy="95" r="14" fill="#8a4220" />
      <circle cx="-95" cy="105" r="14" fill="#a0522d" />
      <ellipse cx="90" cy="80" rx="55" ry="22" fill="#e8c890" transform="rotate(-15 90 80)" />
      <ellipse cx="90" cy="80" rx="55" ry="22" fill="none" stroke="#a0522d" strokeWidth="1" opacity="0.5" transform="rotate(-15 90 80)" />
      <circle cx="120" cy="-20" r="18" fill="#f5c451" />
      <circle cx="120" cy="-20" r="14" fill="#ffe28a" opacity="0.7" />
      <line x1="106" y1="-20" x2="134" y2="-20" stroke="#d4a548" strokeWidth="1" />
      <line x1="120" y1="-34" x2="120" y2="-6" stroke="#d4a548" strokeWidth="1" />
    </svg>
  );
}

export function PlateGrill({ size = 320 }: Props) {
  const uid = useId().replace(/:/g, "");
  const gid = `plate-bg2-${uid}`;
  return (
    <svg width={size} height={size} viewBox="-200 -200 400 400">
      <defs>
        <radialGradient id={gid} cx="0.5" cy="0.45" r="0.55">
          <stop offset="0%" stopColor="#1a1612" />
          <stop offset="100%" stopColor="#0a0908" />
        </radialGradient>
      </defs>
      <ellipse cx="10" cy="10" rx="180" ry="180" fill="#000" opacity="0.5" />
      <circle cx="0" cy="0" r="180" fill={`url(#${gid})`} />
      <circle cx="0" cy="0" r="170" fill="none" stroke="#d4a548" strokeWidth="1" opacity="0.3" />
      <g transform="rotate(-20)">
        <line x1="-160" y1="-20" x2="160" y2="-20" stroke="#5a4220" strokeWidth="3" />
        <ellipse cx="-100" cy="-20" rx="22" ry="16" fill="#a0522d" />
        <ellipse cx="-50" cy="-20" rx="22" ry="16" fill="#8a4220" />
        <ellipse cx="0" cy="-20" rx="22" ry="16" fill="#a0522d" />
        <ellipse cx="50" cy="-20" rx="22" ry="16" fill="#7a3818" />
        <ellipse cx="100" cy="-20" rx="22" ry="16" fill="#a0522d" />
        <ellipse cx="-100" cy="-20" rx="22" ry="16" fill="#fff5d0" opacity="0.15" />
      </g>
      <g transform="rotate(15) translate(0 30)">
        <line x1="-160" y1="0" x2="160" y2="0" stroke="#5a4220" strokeWidth="3" />
        <rect x="-110" y="-12" width="24" height="24" rx="3" fill="#c97064" />
        <rect x="-70" y="-12" width="24" height="24" rx="3" fill="#6b7244" />
        <rect x="-30" y="-12" width="24" height="24" rx="3" fill="#c97064" />
        <rect x="10" y="-12" width="24" height="24" rx="3" fill="#f5c451" />
        <rect x="50" y="-12" width="24" height="24" rx="3" fill="#c97064" />
        <rect x="90" y="-12" width="24" height="24" rx="3" fill="#6b7244" />
      </g>
      <circle cx="-140" cy="100" r="6" fill="#6b7244" />
      <circle cx="-130" cy="110" r="5" fill="#6b7244" />
      <circle cx="120" cy="120" r="6" fill="#c97064" />
    </svg>
  );
}

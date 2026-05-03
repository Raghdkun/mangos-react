type Props = { size?: number; glow?: boolean };

export function Mango3D({ size = 520, glow = true }: Props) {
  return (
    <svg width={size} height={size} viewBox="-260 -260 520 520" style={{ display: "block" }}>
      <defs>
        <radialGradient id="mango-body" cx="0.35" cy="0.3" r="0.85">
          <stop offset="0%" stopColor="#ffe28a" />
          <stop offset="35%" stopColor="#ffb84d" />
          <stop offset="70%" stopColor="#e85a1a" />
          <stop offset="100%" stopColor="#7a2308" />
        </radialGradient>
        <radialGradient id="mango-spec" cx="0.3" cy="0.25" r="0.4">
          <stop offset="0%" stopColor="#fff8d6" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff8d6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mango-shadow" cx="0.7" cy="0.7" r="0.6">
          <stop offset="0%" stopColor="#3a0f02" stopOpacity="0" />
          <stop offset="100%" stopColor="#3a0f02" stopOpacity="0.6" />
        </radialGradient>
        <filter id="mango-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="20" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {glow && (
        <ellipse cx="0" cy="0" rx="240" ry="220" fill="url(#mango-body)" opacity="0.18" filter="url(#mango-glow)" />
      )}
      <g>
        <ellipse cx="0" cy="10" rx="185" ry="200" fill="url(#mango-body)" />
        <ellipse cx="0" cy="10" rx="185" ry="200" fill="url(#mango-shadow)" />
        <ellipse cx="-50" cy="-60" rx="60" ry="90" fill="url(#mango-spec)" />
        <path d="M 10 -195 Q 0 -220 -5 -240" stroke="#3a2410" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M -5 -240 Q 5 -250 25 -245 Q 30 -235 20 -228 Q 0 -222 -5 -240 Z" fill="#5a4220" />
        <path d="M 8 -238 Q 18 -242 22 -235" stroke="#7a6230" strokeWidth="1.5" fill="none" />
        <ellipse cx="40" cy="-30" rx="25" ry="40" fill="#fff5d0" opacity="0.15" />
        <ellipse cx="-80" cy="80" rx="30" ry="50" fill="#3a0f02" opacity="0.25" />
      </g>
    </svg>
  );
}

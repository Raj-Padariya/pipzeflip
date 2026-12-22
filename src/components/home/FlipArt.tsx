// Picture for "Why PipzeFlip is called Flip": your trade on the left, the same trade flipped on the right,
// mirrored across the flip axis, with the reward flowing back to you.

const UP = "M44 196 L60 186 L74 190 L90 170 L104 176 L120 152 L136 158 L152 134";
const DOWN = "M248 134 L264 144 L278 140 L294 160 L308 154 L324 178 L340 172 L356 196";

function Side({
  x,
  label,
  side,
  tone,
  line,
  gradient,
}: {
  x: number;
  label: string;
  side: string;
  tone: string;
  line: string;
  gradient: string;
}) {
  const [ex, ey] = line.slice(line.lastIndexOf("L") + 1).split(" ").map(Number);
  return (
    <g>
      <rect x={x} y={78} width={140} height={144} rx={16} fill="rgb(255 255 255 / 0.07)" stroke="rgb(255 255 255 / 0.16)" />
      <text x={x + 16} y={100} className="font-mono" fontSize={8} letterSpacing={1.6} fill="var(--color-lilac-300)">
        {label}
      </text>
      <rect x={x + 16} y={110} width={42} height={18} rx={9} fill={tone} />
      <text x={x + 37} y={122.5} textAnchor="middle" className="font-mono" fontSize={9} fontWeight={700} fill="var(--color-ink)">
        {side}
      </text>
      <path d={`${line} L${x + 124} 206 L${x + 16} 206 Z`} fill={`url(#${gradient})`} />
      <path d={line} fill="none" stroke={tone} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle className="fa-ping" cx={ex} cy={ey} r={4} fill={tone} />
      <circle cx={ex} cy={ey} r={4} fill={tone} />
    </g>
  );
}

export default function FlipArt() {
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" aria-hidden="true">
      <defs>
        <linearGradient id="fa-up" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-mint)" stopOpacity={0.35} />
          <stop offset="1" stopColor="var(--color-mint)" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="fa-down" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-salmon)" stopOpacity={0.35} />
          <stop offset="1" stopColor="var(--color-salmon)" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="fa-glow">
          <stop offset="0" stopColor="var(--color-yellow)" stopOpacity={0.45} />
          <stop offset="1" stopColor="var(--color-yellow)" stopOpacity={0} />
        </radialGradient>
        <marker id="fa-head" viewBox="0 0 10 10" refX={6} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
          <path d="M1 1 L8 5 L1 9" fill="none" stroke="context-stroke" strokeWidth={1.6} strokeLinecap="round" />
        </marker>
      </defs>

      <circle cx={200} cy={150} r={90} fill="url(#fa-glow)" />

      {/* The flip axis. */}
      <line x1={200} y1={52} x2={200} y2={248} stroke="var(--color-yellow)" strokeOpacity={0.6} strokeDasharray="3 5" />

      {/* Your trade goes over the top to the other side; the reward comes back underneath. */}
      <path className="fa-flow" d="M98 72 C122 22 278 22 302 72" fill="none" stroke="var(--color-yellow)" strokeWidth={1.6} markerEnd="url(#fa-head)" />
      <path className="fa-flow" d="M302 228 C278 278 122 278 98 228" fill="none" stroke="var(--color-mint)" strokeWidth={1.6} markerEnd="url(#fa-head)" />
      <rect x={180} y={26} width={40} height={16} rx={8} fill="var(--color-yellow)" />
      <text x={200} y={37} textAnchor="middle" className="font-mono" fontSize={8} fontWeight={700} letterSpacing={1.2} fill="var(--color-ink)">
        FLIP
      </text>
      <rect x={172} y={258} width={56} height={16} rx={8} fill="var(--color-mint)" />
      <text x={200} y={269} textAnchor="middle" className="font-mono" fontSize={8} fontWeight={700} letterSpacing={1.2} fill="var(--color-ink)">
        REWARD
      </text>

      <Side x={28} label="YOUR TRADE" side="BUY" tone="var(--color-mint)" line={UP} gradient="fa-up" />
      <g className="fa-flip">
        <Side x={232} label="FLIPPED" side="SELL" tone="var(--color-salmon)" line={DOWN} gradient="fa-down" />
      </g>

      <g className="fa-badge">
        <circle cx={200} cy={150} r={19} fill="var(--color-yellow)" stroke="var(--color-deep)" strokeWidth={5} />
        <path
          d="M191 145 H208 M204 141 L208 145 L204 149 M209 155 H192 M196 151 L192 155 L196 159"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

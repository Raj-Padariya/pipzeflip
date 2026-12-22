const W = 1200;
const H = 520;
const AXIS = H / 2;
const SPAN = AXIS - 22;

const r = (n: number) => Math.round(n * 10) / 10;

function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A falling price series, as distances above the axis (0 to 1). */
function series(count: number, seed: number) {
  const rand = random(seed);
  const out: { open: number; close: number; high: number; low: number }[] = [];
  let price = 0.9;
  for (let i = 0; i < count; i++) {
    const open = price;
    const close = Math.min(0.95, Math.max(0.08, open - 0.022 + (rand() - 0.5) * 0.17));
    out.push({
      open,
      close,
      high: Math.min(1, Math.max(open, close) + rand() * 0.07),
      low: Math.max(0.03, Math.min(open, close) - rand() * 0.07),
    });
    price = close;
  }
  return out;
}

type Props = { className?: string; seed?: number; count?: number; delay?: number };

/**
 * Decorative chart: your trades above the axis, the same trades flipped below it.
 * Your losing candles become our winning ones.
 */
export default function MirrorChart({ className = "", seed = 7, count = 34, delay = 200 }: Props) {
  const slot = W / count;
  const body = slot * 0.42;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <line
        className="mirror-axis stroke-yellow/60"
        x1="0"
        x2={W}
        y1={AXIS}
        y2={AXIS}
        strokeWidth="1.5"
        strokeDasharray="6 8"
        vectorEffect="non-scaling-stroke"
      />
      {series(count, seed).map((c, i) => {
        const x = r(slot * i + slot / 2);
        const top = Math.max(c.open, c.close);
        const bottom = Math.min(c.open, c.close);
        const height = r(Math.max(3, (top - bottom) * SPAN));
        const down = c.close < c.open;
        const mine = down ? "fill-salmon stroke-salmon" : "fill-lilac-400 stroke-lilac-400";
        const ours = down ? "fill-mint stroke-mint" : "fill-lilac-500/60 stroke-lilac-500/60";
        return (
          <g key={i} className="candle" style={{ "--d": `${delay + i * 30}ms` }}>
            <g className={mine}>
              <line x1={x} x2={x} y1={r(AXIS - c.high * SPAN)} y2={r(AXIS - c.low * SPAN)} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <rect x={r(x - body / 2)} y={r(AXIS - top * SPAN)} width={r(body)} height={height} rx="2" stroke="none" />
            </g>
            <g className={ours}>
              <line x1={x} x2={x} y1={r(AXIS + c.low * SPAN)} y2={r(AXIS + c.high * SPAN)} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <rect x={r(x - body / 2)} y={r(AXIS + bottom * SPAN)} width={r(body)} height={height} rx="2" stroke="none" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

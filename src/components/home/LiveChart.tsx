"use client";

import { useEffect, useRef, useState } from "react";

const W = 1200;
const H = 520;
const AXIS = H / 2;
const SPAN = AXIS - 30;
const COUNT = 28;
// Leave room on the right so the newest candle and its pulse never sit on the cropped edge.
const SLOT = (W - 200) / (COUNT - 1);
const BODY = SLOT * 0.5;
const TICK = 900;

type Candle = { open: number; close: number; high: number; low: number };

/** Next candle of a wandering price kept between the axis and the top (0 to 1 above the axis). */
function next(open: number, rand: () => number): Candle {
  const move = (rand() < 0.5 ? -1 : 1) * (0.06 + rand() * 0.14);
  const close = Math.min(0.88, Math.max(0.16, open + (0.52 - open) * 0.2 + move));
  return {
    open,
    close,
    high: Math.min(1, Math.max(open, close) + 0.02 + rand() * 0.07),
    low: Math.max(0.03, Math.min(open, close) - 0.02 - rand() * 0.07),
  };
}

/** Seeded start so server and client render the same first frame. */
function start() {
  let s = 17;
  const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const out: Candle[] = [];
  let price = 0.6;
  for (let i = 0; i < COUNT; i++) {
    out.push(next(price, rand));
    price = out[i].close;
  }
  return out;
}

const y = (v: number, flip: boolean) => Math.round((flip ? AXIS + v * SPAN : AXIS - v * SPAN) * 10) / 10;

/**
 * A chart that keeps trading: a new candle prints every tick and the series glides left. Your trade sits above
 * the axis and its mirror sits below, so every red candle on top is a green one underneath.
 */
export default function LiveChart({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [candles, setCandles] = useState(start);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = window.setInterval(() => {
        setCandles((prev) => [...prev.slice(1), next(prev[prev.length - 1].close, Math.random)]);
        setTick((t) => t + 1);
      }, TICK);
    });
    io.observe(svg);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  const last = candles[candles.length - 1];
  const line = candles.map((c, i) => `${i ? "L" : "M"}${i * SLOT} ${y(c.close, false)}`).join("");
  const lastX = (COUNT - 1) * SLOT;

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <linearGradient id="live-up" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-purple)" />
          <stop offset="1" stopColor="var(--color-deep)" />
        </linearGradient>
        <linearGradient id="live-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.7" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        {/* The mirror fades away from the axis like a reflection. */}
        <linearGradient id="live-fade" x1="0" x2="0" y1={AXIS} y2={H} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="white" stopOpacity="0.7" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="live-mirror" maskUnits="userSpaceOnUse">
          <rect y={AXIS} width={W} height={AXIS} fill="url(#live-fade)" />
        </mask>
      </defs>

      <g key={tick} className="live-shift" style={{ "--slot": `${SLOT}px` }}>
        <path d={`${line}L${lastX} ${AXIS}L0 ${AXIS}Z`} fill="url(#live-area)" />
        <path d={line} fill="none" className="stroke-deep/40" strokeWidth="2" strokeLinejoin="round" />
        {[false, true].map((flip) => (
          <g key={String(flip)} mask={flip ? "url(#live-mirror)" : undefined} strokeLinecap="round">
            {candles.map((c, i) => {
              const up = c.close > c.open;
              const top = Math.min(y(c.open, flip), y(c.close, flip));
              const x = i * SLOT;
              return (
                <g
                  key={i}
                  className={i === COUNT - 1 ? "live-new" : undefined}
                  style={{ transformOrigin: `${x}px ${AXIS}px` }}
                >
                  <line x1={x} x2={x} y1={y(c.high, flip)} y2={y(c.low, flip)} className="stroke-deep" strokeWidth="2" />
                  <rect
                    x={x - BODY / 2}
                    y={top}
                    width={BODY}
                    height={Math.max(8, Math.abs(y(c.open, flip) - y(c.close, flip)))}
                    rx="4"
                    fill={flip ? "none" : up ? "url(#live-up)" : "white"}
                    className="stroke-deep"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </g>
        ))}
      </g>

      <line x1="0" x2={W} y1={AXIS} y2={AXIS} className="stroke-deep" strokeWidth="2" />
      <g className="live-price" transform={`translate(0 ${y(last.close, false)})`}>
        <line x1="0" x2={W} className="stroke-deep/50" strokeDasharray="2 8" strokeWidth="2" strokeLinecap="round" />
        <circle cx={lastX} r="12" className="live-pulse fill-purple/30" />
        <circle cx={lastX} r="5" className="fill-deep stroke-white" strokeWidth="2" />
      </g>
    </svg>
  );
}

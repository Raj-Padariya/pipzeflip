"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { ACCOUNTS, lossTargetOf, rewardOf, usd } from "@/data/site";

const SIZES = [0, 1, 6, 7];

// Balance as a share of the account size; the flip side draws the same trades mirrored.
const PATH = [1, 0.97, 0.99, 0.89, 0.92, 0.81, 0.84, 0.72, 0.76, 0.63, 0.66, 0.54, 0.58, 0.45, 0.48, 0.36, 0.39, 0.26, 0.29, 0.17, 0.19, 0.05];
const W = 320;
const H = 150;
const L = 40;
const R = 10;
const T = 10;
const B = 10;
const px = (i: number) => L + (i * (W - L - R)) / (PATH.length - 1);
const py = (f: number) => T + (1 - f) * (H - T - B);
const toD = (mirror: boolean) =>
  PATH.map((f, i) => `${i ? "L" : "M"}${px(i).toFixed(1)} ${py(mirror ? 1 - f : f).toFixed(1)}`).join("");
const DOWN = toD(false);
const UP = toD(true);
const END_X = px(PATH.length - 1);

const LOSS = { draw: 2400, hold: 1500 };
const GAIN = { delay: 750, draw: 1800, hold: 3400 };

const COINS = [
  { x: "-6%", y: "12%", s: 1 },
  { x: "102%", y: "22%", s: 0.7 },
  { x: "94%", y: "-6%", s: 0.55 },
  { x: "-3%", y: "62%", s: 0.6 },
  { x: "99%", y: "70%", s: 0.9 },
];

const short = (n: number) => (n >= 1000 ? `$${n / 1000}k` : usd(n));

/** Counts from `from` to `to` with an ease-out matching the chart line; remount (key) to replay. */
function Count({ from, to, delay, dur, prefix = "" }: { from: number; to: number; delay: number; dur: number; prefix?: string }) {
  const [v, setV] = useState(from);
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now() + (still ? 0 : delay);
    let raf = 0;
    const tick = (t: number) => {
      const p = still ? 1 : Math.min(1, Math.max(0, (t - t0) / dur));
      setV(Math.round(from + (to - from) * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from, to, delay, dur]);
  return (
    <span className="tabular-nums">
      {prefix}
      {usd(v)}
    </span>
  );
}

/** The hero's centrepiece: the account falls to the loss target, then the card flips to the reward. */
export default function HeroFlipCard() {
  const id = useId();
  const tilt = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [gold, setGold] = useState(false);
  const [auto, setAuto] = useState(true);
  const [frontRun, setFrontRun] = useState(0);
  const [backRun, setBackRun] = useState(0);
  const a = ACCOUNTS[idx];
  const left = a.size - lossTargetOf(a);
  const reward = rewardOf(a);
  const lossDelay = frontRun === 0 ? 2300 : 350;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(
      () => {
        if (gold) setFrontRun((r) => r + 1);
        else setBackRun((r) => r + 1);
        setGold(!gold);
      },
      gold ? GAIN.delay + GAIN.draw + GAIN.hold : lossDelay + LOSS.draw + LOSS.hold,
    );
    return () => clearTimeout(t);
  }, [auto, gold, frontRun, backRun, lossDelay]);

  const show = (g: boolean) => {
    setAuto(false);
    if (g) setBackRun((r) => r + 1);
    else setFrontRun((r) => r + 1);
    setGold(g);
  };
  const pick = (i: number) => {
    setIdx(i);
    if (gold) setBackRun((r) => r + 1);
    else setFrontRun((r) => r + 1);
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !tilt.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const s = tilt.current.style;
    s.setProperty("--rx", `${(0.5 - y) * 10}deg`);
    s.setProperty("--ry", `${(x - 0.5) * 14}deg`);
    s.setProperty("--mx", `${x * 100}%`);
    s.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = () => {
    for (const p of ["--rx", "--ry", "--mx", "--my"]) tilt.current?.style.removeProperty(p);
  };

  const lossVars = { "--dl": `${lossDelay}ms`, "--dur": `${LOSS.draw}ms` };
  const gainVars = { "--dl": `${GAIN.delay}ms`, "--dur": `${GAIN.draw}ms` };

  return (
    <div className="relative mx-auto w-full max-w-[29rem] animate-rise [--d:2100ms] lg:max-w-none">
      <div
        aria-hidden="true"
        className={`flip-halo pointer-events-none absolute inset-[8%] -z-10 rounded-full blur-3xl ${gold ? "bg-mint/30" : "bg-salmon/20"}`}
      />

      <div className="relative [perspective:1600px]" onPointerMove={onMove} onPointerLeave={onLeave}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] -bottom-5 h-10 rounded-[50%] bg-black/45 blur-2xl" />
        <div ref={tilt} className="fc-tilt">
        <div data-gold={gold || undefined} className="flip-card relative h-[33rem] sm:h-[34rem]">
          {/* Front: the loss plays out. */}
          <div
            aria-hidden={gold}
            className="flip-face fc-ticket fc-front absolute inset-0 flex flex-col overflow-clip px-5 pt-5 text-white sm:px-7 sm:pt-7"
          >
            <div aria-hidden="true" className="fc-glare pointer-events-none absolute inset-0" />
            <div className="relative flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-lilac-400">
                <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-salmon" />
                Your account · {usd(a.size)}
              </p>
              <span className="rounded-full bg-salmon/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-salmon ring-1 ring-inset ring-salmon/30">
                −95%
              </span>
            </div>
            <p className="relative mt-4 text-xs text-lilac-300">Balance</p>
            <p className="relative font-display text-6xl font-semibold tracking-tight sm:text-7xl">
              <Count key={`l${frontRun}`} from={a.size} to={left} delay={lossDelay} dur={LOSS.draw} />
            </p>

            <svg key={`fl${frontRun}`} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="relative mb-4 mt-auto block h-auto w-full overflow-visible" style={lossVars}>
              <defs>
                <linearGradient id={`${id}d`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#ffb4a9" stopOpacity="0.3" />
                  <stop offset="1" stopColor="#ffb4a9" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[1, 0.5, 0].map((f) => (
                <g key={f}>
                  <line x1={L} x2={W - R} y1={py(f)} y2={py(f)} stroke="rgb(255 255 255 / 0.08)" />
                  <text x="0" y={py(f) + 4} fontSize="11" fill="#bfa6dc">
                    {short(a.size * f)}
                  </text>
                </g>
              ))}
              <line x1={L} x2={W - R} y1={py(0.05)} y2={py(0.05)} stroke="#6ef0a0" strokeWidth="1.5" strokeDasharray="2 5" />
              <text x={L + 4} y={py(0.05) - 7} fontSize="10" fill="#6ef0a0">
                95% loss target
              </text>
              <path d={`${DOWN}L${END_X} ${H - B}L${L} ${H - B}Z`} fill={`url(#${id}d)`} className="fc-fade" />
              <path d={DOWN} pathLength={1} fill="none" stroke="#ffb4a9" strokeWidth="2.5" strokeLinejoin="round" className="fc-draw" />
              <circle r="5" fill="#ffb4a9" stroke="#1a041f" strokeWidth="2" className="fc-ride" style={{ offsetPath: `path("${DOWN}")` }} />
              <circle cx={END_X} cy={py(0.05)} r="12" fill="#6ef0a0" opacity="0.3" className="fc-end" />
            </svg>

            <div aria-hidden="true" className="fc-perf -mx-5 h-1 sm:-mx-7" />
            <div key={`ft${frontRun}`} className="fc-after relative flex h-[calc(6rem-0.25rem)] shrink-0 items-center pr-16" style={lossVars}>
              <p className="font-display text-lg font-semibold leading-snug sm:text-xl">
                Feels like the end.
                <span className="block text-sm font-normal text-lilac-300">
                  <span className="text-mint">{"\u2713"} Target hit.</span> Peel to see the flip side.
                </span>
              </p>
            </div>
            <button
              key={`fp${frontRun}`}
              type="button"
              tabIndex={gold ? -1 : 0}
              aria-label="See the flip side"
              onClick={() => show(true)}
              className="fc-peel absolute bottom-0 right-0 grid place-items-end p-2 font-display text-lg font-bold text-yellow"
              style={lossVars}
            >
              <span aria-hidden="true">$</span>
            </button>
          </div>

          {/* Back: the same trades mirrored, and the reward counts up. */}
          <div
            aria-hidden={!gold}
            className="flip-face fc-ticket flip-back absolute inset-0 flex flex-col overflow-clip px-5 pt-5 text-white sm:px-7 sm:pt-7"
          >
            <div aria-hidden="true" className="fc-glare pointer-events-none absolute inset-0" />
            <div aria-hidden="true" className="flip-shine pointer-events-none absolute inset-0" />
            <div className="relative flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-mint" />
                The flip side · mirrored
              </p>
              <span className="flip-stamp rounded-lg border-[3px] border-yellow px-2 py-0.5 font-display text-sm font-bold tracking-[0.15em] text-yellow">
                PAID
              </span>
            </div>
            <p className="relative mt-4 text-xs text-white/70">Your reward</p>
            <p className="relative font-display text-6xl font-bold tracking-tight text-mint sm:text-7xl">
              <Count key={`g${backRun}${idx}`} from={0} to={reward} delay={GAIN.delay} dur={GAIN.draw} prefix="+" />
            </p>
            <p className="relative mt-1 text-sm text-white/75">
              {a.rate}% of the {usd(a.size)} account
            </p>

            <svg key={`bl${backRun}`} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="relative mb-4 mt-auto block h-auto w-full overflow-visible" style={gainVars}>
              <defs>
                <linearGradient id={`${id}u`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#6ef0a0" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#6ef0a0" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[1, 0.5, 0].map((f) => (
                <line key={f} x1={L} x2={W - R} y1={py(f)} y2={py(f)} stroke="rgb(255 255 255 / 0.1)" />
              ))}
              <path d={`${UP}L${END_X} ${H - B}L${L} ${H - B}Z`} fill={`url(#${id}u)`} className="fc-fade" />
              <path d={UP} pathLength={1} fill="none" stroke="#6ef0a0" strokeWidth="3" strokeLinejoin="round" className="fc-draw drop-shadow-[0_0_8px_rgb(110_240_160/0.7)]" />
              <circle r="5.5" fill="#6ef0a0" stroke="#0b3d27" strokeWidth="2" className="fc-ride" style={{ offsetPath: `path("${UP}")` }} />
              <circle cx={END_X} cy={py(0.95)} r="13" fill="#fccc28" opacity="0.35" className="fc-end" />
            </svg>

            <div aria-hidden="true" className="fc-perf -mx-5 h-1 sm:-mx-7" />
            <div key={`bt${backRun}`} className="fc-after relative flex h-[calc(6rem-0.25rem)] shrink-0 items-center justify-between gap-4" style={gainVars}>
              <p className="font-display text-lg font-semibold leading-snug sm:text-xl">
                Bad day? Still a payday.
                <span className="block text-sm font-normal text-white/75">You hit the target, so we pay you.</span>
              </p>
              <span aria-hidden="true" className="fc-barcode h-9 w-14 shrink-0 text-white/35" />
            </div>
          </div>
        </div>
        </div>
      </div>

      {COINS.map((c, k) => (
        <span
          key={k}
          aria-hidden="true"
          data-on={gold || undefined}
          className="flip-coin absolute grid size-9 place-items-center rounded-full bg-yellow font-display text-sm font-bold text-deep ring-4 ring-yellow/30"
          style={{ left: c.x, top: c.y, "--k": k, scale: c.s }}
        >
          $
        </span>
      ))}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Card side" className="flex rounded-full bg-white/[0.06] p-1 ring-1 ring-inset ring-white/10">
          {[
            { g: false, label: "The loss" },
            { g: true, label: "The flip side" },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              aria-pressed={gold === o.g}
              onClick={() => show(o.g)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                gold === o.g ? (o.g ? "bg-mint text-ink" : "bg-salmon text-ink") : "text-lilac-300 hover:text-white"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Account size" className="flex gap-1">
          {SIZES.map((i) => (
            <button
              key={i}
              type="button"
              aria-pressed={idx === i}
              onClick={() => pick(i)}
              className={`rounded-full px-3 py-1.5 font-mono text-xs font-semibold ring-1 ring-inset transition-colors ${
                idx === i ? "bg-white text-deep ring-white" : "text-lilac-300 ring-white/15 hover:text-white hover:ring-white/40"
              }`}
            >
              {short(ACCOUNTS[i].size)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

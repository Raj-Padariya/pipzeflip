"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ACCOUNTS, netOf, rewardOf, usd } from "@/data/site";

const A = ACCOUNTS[0];
const LOSS = A.size;
const REWARD = rewardOf(A);
const EDGE = [1, 2, 3, 4, 5, 6, 7, 8];

// One loop: checkout in front → phones swap → balance drains to $0 → reward popup with fireworks → swap back.
const START = 1400;
const PAY = 2800;
const SWAP = 800;
const DRAW = 3400;
const POP = 5400;
const BACK = 800;
const DRAWN = PAY + SWAP + DRAW;
const POP_AT = DRAWN + 500;
const CYCLE = DRAWN + POP + BACK;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => (1 - Math.cos(Math.PI * v)) / 2;
// Share of the balance left: an eased drain down to a full loss.
const left = (p: number) => 1 - ease(p);

const TRADES = [
  ["09:41", "EURUSD", 0.2],
  ["10:12", "XAUUSD", 0.25],
  ["11:30", "NAS100", 0.22],
  ["14:22", "US30", 0.33],
] as const;
const CUM = TRADES.map((_, i) => TRADES.slice(0, i + 1).reduce((s, t) => s + t[2], 0));

/* Orbit ellipses in stage px; back halves sit behind the phones, front halves over them. */
const ORBIT_A = { back: "M30 420 A300 100 -28 0 1 560 120", front: "M30 420 A300 100 -28 0 0 560 120" };
const ORBIT_B = { back: "M190 470 A200 70 -12 0 1 585 386", front: "M190 470 A200 70 -12 0 0 585 386" };

const CHART_W = 200;
const CHART_H = 56;
const chartY = (v: number) => 4 + (1 - v) * (CHART_H - 8);

const COLORS = ["#a46bff", "#5f259e", "#2fd47a", "#ff7a66", "#18b8a0", "#8b4fd8"];
const BURSTS = [
  { x: 70, y: 110, d: 0 },
  { x: 250, y: 70, d: 0.3 },
  { x: 160, y: 250, d: 0.6 },
  { x: 290, y: 360, d: 0.9 },
  { x: 40, y: 420, d: 1.2 },
  { x: 480, y: 90, d: 1.5 },
  { x: 200, y: 130, d: 1.9 },
];
const CONFETTI = Array.from({ length: 22 }, (_, i) => ({
  x: `${(i * 37) % 100}%`,
  d: `${((i * 0.23) % 1.6).toFixed(2)}s`,
  t: `${(1.8 + ((i * 0.37) % 1.2)).toFixed(2)}s`,
  r: `${(i % 2 ? 1 : -1) * (360 + i * 40)}deg`,
  sx: `${(i % 3) * 14 - 14}px`,
  c: COLORS[i % COLORS.length],
}));

/* Phone slots in stage px: u = 0 is the front slot, u = 1 the back one. */
const FRONT = { x: 30, y: 24, sc: 1 };
const REAR = { x: 306, y: 74, sc: 0.9 };
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

function slot(u: number, swing: number) {
  const arc = Math.sin(Math.PI * u);
  return {
    place: {
      transform: `translate(${lerp(FRONT.x, REAR.x, u)}px, ${lerp(FRONT.y, REAR.y, u) + swing * 46 * arc}px) scale(${lerp(FRONT.sc, REAR.sc, u) - 0.06 * arc})`,
      zIndex: u < 0.5 ? 3 : 2,
    } satisfies CSSProperties,
    // Upright at rest; only a brief turn while the phones pass each other.
    tilt: {
      transform: `perspective(1600px) rotateY(${swing * 28 * arc}deg) rotateZ(${swing * -5 * arc}deg)`,
    } satisfies CSSProperties,
  };
}

/** A phone: metal sides faked by stacked layers behind a titanium frame, bezel and screen. */
function Phone({ dim, children }: { dim: number; children: ReactNode }) {
  return (
    <>
      <div className="absolute inset-3 rounded-[2.7rem] shadow-[0_50px_70px_-25px_rgb(67_24_111/0.55)] [transform:translateZ(-8px)]" />
      {EDGE.map((i) => (
        <div
          key={i}
          className="absolute inset-0 rounded-[2.7rem] bg-[linear-gradient(90deg,#4a4256,#a59db2_30%,#e6e1ec_50%,#8c8498_75%,#4a4256)]"
          style={{ transform: `translateZ(${5 - (i - 1) * 1.25}px)` }}
        />
      ))}
      <span className="absolute -left-[2px] top-[100px] h-6 w-[3px] rounded-l bg-[#8d859a]" />
      <span className="absolute -left-[2px] top-[142px] h-11 w-[3px] rounded-l bg-[#8d859a]" />
      <span className="absolute -left-[2px] top-[196px] h-11 w-[3px] rounded-l bg-[#8d859a]" />
      <span className="absolute -right-[2px] top-[160px] h-16 w-[3px] rounded-r bg-[#8d859a]" />
      <div className="absolute inset-0 rounded-[2.7rem] bg-[linear-gradient(140deg,#fdfcff,#b3acbe_28%,#f1eef5_50%,#857d92_78%,#e4e0ea)] p-[4px] [transform:translateZ(6px)]">
        <div className="relative h-full overflow-clip rounded-[2.5rem] bg-black p-[6px] ring-1 ring-white/10">
          <div className="relative h-full overflow-clip rounded-[2.2rem] bg-[radial-gradient(120%_60%_at_50%_0%,#2a1145,#140620_70%)] text-white">
            <div className="absolute inset-x-0 top-0 z-30 flex h-9 items-center justify-between px-6 text-[9px] font-semibold">
              <span>9:41</span>
              <span className="flex items-center gap-1">
                <svg viewBox="0 0 14 9" className="h-2 w-3 fill-current">
                  <rect x="0" y="6" width="2.4" height="3" rx=".6" />
                  <rect x="3.8" y="4" width="2.4" height="5" rx=".6" />
                  <rect x="7.6" y="2" width="2.4" height="7" rx=".6" />
                  <rect x="11.4" y="0" width="2.4" height="9" rx=".6" />
                </svg>
                <span className="relative h-2 w-4 rounded-[3px] border border-white/60 p-px">
                  <span className="block h-full w-3/4 rounded-[1px] bg-white" />
                </span>
              </span>
            </div>
            <span className="absolute left-1/2 top-2 z-30 flex h-[20px] w-[70px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-2">
              <span className="size-1.5 rounded-full bg-[#1d2340] ring-1 ring-[#2b3460]" />
            </span>
            {children}
            <span className="absolute bottom-1.5 left-1/2 z-30 h-1 w-20 -translate-x-1/2 rounded-full bg-white/50" />
            <span className="pointer-events-none absolute inset-0 z-30 bg-black" style={{ opacity: dim }} />
            <span className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(115deg,rgb(255_255_255/0.12),transparent_35%,transparent_70%,rgb(255_255_255/0.04))]" />
          </div>
        </div>
      </div>
    </>
  );
}

type State = { cycle: number; c: number; pay: number; p: number };

const HEADLINE = ["You", "unlocked", "a", "reward!"];

function RewardPopup() {
  const ringId = useId();
  const details = [
    { label: "Reward rate", value: `${A.rate}%`, tone: "text-white" },
    { label: "Fee paid", value: usd(A.fee), tone: "text-white" },
    { label: "You keep", value: `+${usd(netOf(A))}`, tone: "text-mint" },
  ];
  return (
    <div className="ph-sheet absolute inset-0 z-20 flex flex-col items-center overflow-clip bg-[radial-gradient(110%_50%_at_50%_24%,#5f259e,#2a1145_62%,#140620)] px-3.5 pb-6 pt-11 text-center">
      <span className="ph-rays absolute left-1/2 top-[24%] size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      {CONFETTI.map((k, i) => (
        <span
          key={i}
          className={`ph-confetti ${i % 3 === 0 ? "rounded-full [--h:6px]" : i % 3 === 1 ? "[--h:11px] [--w:3px]" : ""}`}
          style={{ "--x": k.x, "--d": k.d, "--t": k.t, "--r": k.r, "--sx": k.sx, "--c": k.c } as CSSProperties}
        />
      ))}

      {/* Ring fills, the lock springs open, shockwaves burst and a gift pops out in its place. */}
      <div className="relative grid size-28 place-items-center">
        <span className="ph-glow absolute inset-2 rounded-full bg-[#a46bff]/50 blur-xl" />
        <span className="ph-wave absolute inset-3 rounded-full border-2 border-mint" />
        <span className="ph-wave absolute inset-3 rounded-full border-2 border-[#c4a3ff] [--d:0.2s]" />
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
          <defs>
            <linearGradient id={ringId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6ef0a0" />
              <stop offset="1" stopColor="#c4a3ff" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="44" fill="none" stroke="white" strokeOpacity=".1" strokeWidth="5" />
          <circle cx="50" cy="50" r="44" pathLength={1} className="ph-ring" fill="none" stroke={`url(#${ringId})`} strokeWidth="5" strokeLinecap="round" />
        </svg>
        <span className="ph-lock absolute grid size-16 place-items-center rounded-full bg-deep text-[#c4a3ff] ring-1 ring-white/15">
          <svg viewBox="0 0 16 16" className="size-7 overflow-visible">
            <path className="ph-shackle" d="M5 7.5V5a3 3 0 0 1 6 0v2.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="2.5" y="7" width="11" height="8" rx="2" fill="currentColor" />
          </svg>
        </span>
        <span className="ph-gift absolute grid size-[4.5rem] place-items-center rounded-[1.4rem] bg-[linear-gradient(150deg,#d6bfff,#9b5cf0_50%,#6a2fc4)] ring-1 ring-white/30 shadow-[0_10px_30px_-6px_rgb(155_92_240/0.85)]">
          <svg viewBox="0 0 24 24" className="size-9 text-white" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="10" width="16" height="10" rx="1.5" />
            <rect x="3" y="7" width="18" height="3.5" rx="1" />
            <path d="M12 7v13" />
            <path className="ph-bow" d="M12 7C10 3.5 6.5 4 7.5 6.5 8 7.4 10 7 12 7Zm0 0c2-3.5 5.5-3 4.5-.5C16 7.4 14 7 12 7Z" />
          </svg>
          <span className="ph-sparkle absolute -right-2 -top-2 text-sm text-white">✦</span>
          <span className="ph-sparkle absolute -bottom-1 -left-2.5 text-[10px] text-mint [--d:0.3s]">✦</span>
        </span>
      </div>

      <p className="ph-up relative mt-3 font-mono text-[8px] font-semibold uppercase tracking-[0.25em] text-mint [--d:1.5s]">Congratulations</p>
      <p className="relative mt-1 font-display text-xl font-semibold leading-tight">
        {HEADLINE.map((w, k) => (
          <span key={w} className={`ph-word inline-block ${k === 3 ? "text-mint" : ""}`} style={{ "--d": `${1.6 + k * 0.09}s` } as CSSProperties}>
            {w}&nbsp;
          </span>
        ))}
      </p>

      <p className="ph-amount relative mt-2 font-display text-[2.8rem] font-bold leading-none tabular-nums tracking-tight text-mint" style={{ "--to": REWARD } as CSSProperties}>
        <span className="sr-only">+{usd(REWARD)}</span>
      </p>

      <ul className="relative mt-4 w-full divide-y divide-white/10 rounded-2xl bg-white/[0.06] px-3 text-[9px] ring-1 ring-white/10 backdrop-blur-sm">
        {details.map((d, k) => (
          <li key={d.label} className="ph-up flex items-center justify-between py-1.5" style={{ "--d": `${2.5 + k * 0.12}s` } as CSSProperties}>
            <span className="text-white/55">{d.label}</span>
            <span className={`font-semibold tabular-nums ${d.tone}`}>{d.value}</span>
          </li>
        ))}
      </ul>

      {/* A pointer taps Claim, and the button turns into a confirmation. */}
      <div className="ph-claim relative mt-auto grid h-9 w-full place-items-center overflow-clip rounded-full text-[10px] font-bold">
        <span className="ph-claim-a col-start-1 row-start-1 flex items-center gap-1.5 text-deep">Claim reward →</span>
        <span className="ph-claim-b col-start-1 row-start-1 flex items-center gap-1.5 text-deep">
          <svg viewBox="0 0 24 24" className="size-3.5">
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Reward claimed
        </span>
        <svg viewBox="0 0 24 24" className="ph-tap absolute right-[28%] top-3 size-5 drop-shadow-[0_4px_6px_rgb(0_0_0/0.5)]">
          <path d="M5 3l14 8-6 1.5L10 19z" fill="white" stroke="#1a041f" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function AccountScreen({ cycle, c, p }: State) {
  const live = c >= PAY;
  const f = left(p);
  const balance = Math.round(A.size * f);
  const lossPct = Math.round((1 - f) * 100);
  const unlocked = lossPct >= 100;
  const popped = c >= POP_AT;
  const lost = 1 - f;
  const fill = lossPct;

  const steps = Math.max(1, Math.round(p * 60));
  const pts = Array.from({ length: steps + 1 }, (_, i) => (i / steps) * p);
  const eq = (v: number) => Math.min(1, left(v) + 0.04 * Math.sin(v * 30) * Math.sin(Math.PI * v));
  const line = pts.map((v, i) => `${i ? "L" : "M"}${(v * CHART_W).toFixed(1)} ${chartY(eq(v)).toFixed(1)}`).join("");
  const hx = p * CHART_W;
  const hy = chartY(eq(p));

  return (
    <>
      <div
        className={`flex h-full flex-col px-4 pb-6 pt-10 text-[10px] transition-[opacity,scale,filter] duration-500 ${popped ? "scale-90 opacity-0 blur-sm" : ""}`}
      >
        <div className="flex items-center justify-between">
          <span className="text-white/70">‹</span>
          <span className="font-semibold">Your account</span>
          <span
            className={`flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8px] font-bold transition-colors duration-300 ${
              unlocked ? "bg-mint text-deep" : live ? "bg-salmon/20 text-salmon" : "bg-white/10 text-white/60"
            }`}
          >
            <span className={`size-1.5 rounded-full bg-current ${live && !unlocked ? "animate-pulse" : ""}`} />
            {unlocked ? "Target hit" : live ? "Live" : "Opening"}
          </span>
        </div>

        <div className="mt-2.5 rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
          <p className="text-white/55">Account balance</p>
          <p className="font-display text-2xl font-semibold tabular-nums tracking-tight">{usd(balance)}</p>
          <div className="mt-1.5 flex justify-between text-[9px]">
            <span className="text-white/45">of {usd(A.size)}</span>
            <span className="font-semibold tabular-nums text-salmon">{lossPct ? `-${lossPct}` : 0}% lost</span>
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-white/10">
            <div className={`loss-bar h-full rounded-full ${unlocked ? "loss-bar-done bg-mint" : "bg-salmon"}`} style={{ width: `${fill}%` }} />
          </div>
        </div>

        <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} className="mt-2.5 h-14 w-full overflow-visible">
          <defs>
            <linearGradient id="ph-eq" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#ffb4a9" stopOpacity=".35" />
              <stop offset="1" stopColor="#ffb4a9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" x2={CHART_W} y1={chartY(0)} y2={chartY(0)} stroke="#6ef0a0" strokeOpacity=".7" strokeDasharray="3 3" />
          <text x={CHART_W} y={chartY(0) - 3} textAnchor="end" fontSize="7" fill="#6ef0a0">
            -100% target
          </text>
          {live && (
            <>
              <path d={`${line} L${hx} ${CHART_H} L0 ${CHART_H}Z`} fill="url(#ph-eq)" />
              <path d={line} fill="none" stroke="#ffb4a9" strokeWidth="1.6" strokeLinejoin="round" />
              <circle cx={hx} cy={hy} r="3" fill={unlocked ? "#6ef0a0" : "#ffb4a9"} />
              <circle cx={hx} cy={hy} r="7" fill={unlocked ? "#6ef0a0" : "#ffb4a9"} opacity=".25" />
            </>
          )}
        </svg>

        <p className="mt-2 text-[8px] font-semibold uppercase tracking-widest text-white/45">Trade log</p>
        <ul className="mt-1 space-y-1 font-mono text-[9px]">
          {TRADES.map(([time, sym, v], i) => (
            <li key={time} className={`flex justify-between gap-2 ${live && CUM[i] <= lost + 0.001 ? "tl-row" : "invisible"}`}>
              <span className="text-white/40">{time}</span>
              <span className="flex-1 font-semibold">{sym}</span>
              <span className="font-semibold tabular-nums text-salmon">{usd(-Math.round(v * A.size))}</span>
            </li>
          ))}
        </ul>

        <div
          key={String(unlocked)}
          className={`vault reward-pop relative mt-auto overflow-clip rounded-2xl p-3 ${unlocked ? "vault-open glass-mint text-ink" : "bg-white/[0.06] ring-1 ring-white/10"}`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`vault-dial relative grid size-10 shrink-0 place-items-center rounded-full ${lossPct >= 80 && !unlocked ? "vault-hot" : ""}`}
              style={{ "--pct": `${unlocked ? 100 : fill}%` } as CSSProperties}
            >
              <span className="vault-ring absolute inset-0 rounded-full" />
              <span className={`relative grid size-6 place-items-center rounded-full ${unlocked ? "bg-ink text-mint" : "bg-deep text-yellow"}`}>
                <svg viewBox="0 0 16 16" className={`size-3 overflow-visible ${unlocked ? "lock-open" : ""}`}>
                  <path className="lock-shackle" d="M5 7.5V5a3 3 0 0 1 6 0v2.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <rect x="2.5" y="7" width="11" height="8" rx="2" fill="currentColor" />
                </svg>
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className={`font-mono text-[8px] font-semibold uppercase tracking-[0.2em] ${unlocked ? "text-ink/60" : "text-white/45"}`}>Reward vault</p>
              <p className="font-semibold">{unlocked ? "Unlocked!" : "Opens at -100%"}</p>
            </div>
          </div>
          <p aria-hidden="true" className={`mt-2 select-none font-display text-2xl font-bold tracking-tight ${unlocked ? "" : "vault-blur text-yellow"}`}>
            +{usd(REWARD)}
          </p>
        </div>
      </div>
      {popped && <RewardPopup key={cycle} />}
    </>
  );
}

function CheckoutScreen({ cycle, c, pay, p }: State) {
  const paying = pay >= 0.52 && pay < 0.72;
  const paid = pay >= 0.72;
  const lossPct = Math.round((1 - left(p)) * 100);
  const unlocked = lossPct >= 100;
  const steps = [
    { label: "Pay fee", value: usd(A.fee), fill: pay, on: true, tx: "text-yellow", bar: "bg-yellow" },
    { label: "Lose 100%", value: usd(-LOSS), fill: lossPct / 100, on: c >= PAY, tx: "text-salmon", bar: "bg-salmon" },
    { label: "Get paid", value: `+${usd(REWARD)}`, fill: unlocked ? 1 : 0, on: unlocked, tx: "text-mint", bar: "bg-mint" },
  ];

  return (
    <div className="flex h-full flex-col px-4 pb-6 pt-10 text-[10px]">
      <div className="flex items-center justify-between text-white/70">
        <span>‹</span>
        <span className="font-semibold text-white">Checkout</span>
        <span className="size-3" />
      </div>

      <div key={cycle} className="pay-card relative mt-3 overflow-clip rounded-2xl p-3.5 text-ink">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[7px] font-semibold uppercase tracking-[0.2em] text-ink/60">PipzeFlip checkout</span>
          <span className="pay-chip h-4 w-6 rounded" />
        </div>
        <p className="mt-3 font-mono text-[7px] uppercase tracking-[0.2em] text-ink/55">One-time fee</p>
        <p className="font-display text-3xl font-bold tracking-tight">{usd(A.fee)}</p>
        <p className="text-[9px] font-medium text-ink/65">
          {usd(A.size)} simulated account · {A.rate}% reward
        </p>
        <div className="pay-btn relative mt-3 flex h-8 items-center justify-center gap-1.5 rounded-full bg-ink text-[10px] font-semibold text-yellow">
          {paying ? (
            <>
              <span className="size-3 animate-spin rounded-full border-2 border-yellow/25 border-t-yellow" />
              Processing
            </>
          ) : (
            `Pay ${usd(A.fee)}`
          )}
        </div>
        <svg viewBox="0 0 24 24" className="pay-cursor absolute size-5 drop-shadow-[0_4px_6px_rgb(0_0_0/0.5)]">
          <path d="M5 3l14 8-6 1.5L10 19z" fill="white" stroke="#1a041f" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        {paid && (
          <div className="pay-done absolute inset-0 flex flex-col items-center justify-center gap-2 bg-yellow text-center">
            <span className="pay-seal relative grid size-11 place-items-center rounded-full bg-ink text-yellow">
              <span className="pay-ring absolute inset-0 rounded-full border-2 border-ink" />
              <svg viewBox="0 0 24 24" className="pay-tick size-6">
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="pay-done-text">
              <p className="font-display text-sm font-bold">Payment successful</p>
              <p className="text-[9px] font-medium text-ink/65">{usd(A.size)} account is open</p>
            </div>
          </div>
        )}
      </div>

      <ol className="mt-4 space-y-3">
        {steps.map((s, k) => (
          <li key={s.label} className={`transition-colors duration-300 ${s.on ? s.tx : "text-white/25"}`}>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-semibold leading-none">{`0${k + 1}`}</span>
              <span className="flex-1 font-medium opacity-80">{s.label}</span>
              <span className="font-mono font-semibold tabular-nums">{s.value}</span>
            </div>
            <span className="relative mt-1.5 block h-px bg-current opacity-30">
              <span className={`absolute -inset-y-px left-0 ${s.bar} ${s.on && s.fill < 1 ? "step-live" : ""}`} style={{ width: `${s.fill * 100}%` }} />
            </span>
          </li>
        ))}
      </ol>

      <p className="mt-auto text-center text-[9px] text-white/45">Simulated account · every trade mirrored</p>
    </div>
  );
}

export default function PhoneHeroArt() {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(-1);

  useEffect(() => {
    const el = ref.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    let acc = -START;
    let seen = true;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    io.observe(el);

    const tick = (now: number) => {
      if (still) return setT(POP_AT + 2000);
      if (seen) {
        if (last) acc += Math.min(64, now - last);
        setT(acc < 0 ? -1 : acc);
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Pointer parallax: each phone turns toward the cursor (--mx/--my, -0.5..0.5).
    let praf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(praf);
      praf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
        el.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
      });
    };
    const fine = matchMedia("(pointer: fine)").matches && !still;
    if (fine) addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(praf);
      io.disconnect();
      if (fine) removeEventListener("pointermove", move);
    };
  }, []);

  // Before the clock starts (t = -1) the checkout is keyed apart so its CSS animations replay at t = 0.
  const c = t < 0 ? 0 : t % CYCLE;
  const s: State = {
    cycle: t < 0 ? -1 : Math.floor(t / CYCLE),
    c,
    pay: t < 0 ? 0 : Math.min(1, c / PAY),
    p: clamp((c - PAY - SWAP) / DRAW),
  };
  // How far the account phone has come to the front (0 = checkout in front).
  const front = c < PAY ? 0 : c < PAY + SWAP ? ease((c - PAY) / SWAP) : c < CYCLE - BACK ? 1 : 1 - ease((c - (CYCLE - BACK)) / BACK);
  const acct = slot(1 - front, -1);
  const pay = slot(front, 1);
  const fireworks = c >= POP_AT && c < CYCLE - BACK;

  return (
    <div ref={ref} className="absolute left-0 top-0 h-[38rem] w-[36rem] origin-top-left scale-(--z)">
      <span aria-hidden="true" className="ph-water absolute -right-10 top-6 font-display text-[11rem] font-black leading-none tracking-[-0.04em]">
        FLIP
      </span>

      <svg aria-hidden="true" viewBox="0 0 576 608" className="absolute inset-0 overflow-visible">
        <path d={ORBIT_A.back} pathLength={1} className="ph-orbit fill-none stroke-deep/35 [stroke-width:1.5]" />
        <path d={ORBIT_B.back} pathLength={1} className="ph-orbit fill-none stroke-deep/35 [stroke-width:1.5] [--d:400ms]" />
      </svg>

      <div className="absolute left-0 top-0 h-[520px] w-[250px] origin-top-left" style={acct.place}>
        <div className="ph-float absolute inset-0">
          <div className="ph-par ph-out-a absolute inset-0 transform-3d [--depth:-18px]">
            <div className="ph-tilt-b absolute inset-0 transform-3d" style={acct.tilt}>
              <Phone dim={(1 - front) * 0.15}>
                <AccountScreen {...s} />
              </Phone>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute left-0 top-0 h-[520px] w-[250px] origin-top-left" style={pay.place}>
        <div className="ph-float absolute inset-0 [--b:-3s]">
          <div className="ph-par ph-out-b absolute inset-0 transform-3d [--depth:30px]">
            <div className="ph-tilt-a absolute inset-0 transform-3d" style={pay.tilt}>
              <Phone dim={front * 0.15}>
                <CheckoutScreen {...s} />
              </Phone>
            </div>
          </div>
        </div>
      </div>

      <svg aria-hidden="true" viewBox="0 0 576 608" className="pointer-events-none absolute inset-0 z-[4] overflow-visible">
        <path d={ORBIT_A.front} pathLength={1} className="ph-orbit fill-none stroke-deep/50 [stroke-width:1.5] [--d:200ms]" />
        <path d={ORBIT_B.front} pathLength={1} className="ph-orbit fill-none stroke-deep/50 [stroke-width:1.5] [--d:600ms]" />
        <circle cx="30" cy="420" r="9" className="ph-dot fill-yellow stroke-deep [stroke-width:1.5]" />
        <circle cx="560" cy="120" r="7" className="ph-dot fill-yellow stroke-deep [stroke-width:1.5] [--d:300ms]" />
      </svg>

      {fireworks && (
        <div key={s.cycle} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[6]">
          {BURSTS.map((b, k) => (
            <span key={k} className="ph-fw" style={{ left: b.x, top: b.y, "--d": `${b.d}s` } as CSSProperties}>
              {Array.from({ length: 18 }, (_, i) => (
                <i
                  key={i}
                  style={{ "--a": `${i * 20}deg`, "--r": `${62 + ((i + k) % 3) * 18}px`, "--c": COLORS[(i + k) % COLORS.length] } as CSSProperties}
                />
              ))}
            </span>
          ))}
        </div>
      )}

      <span aria-hidden="true" className="ph-badge absolute left-0 top-[300px] z-[5] rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow-[0_12px_30px_-10px_rgb(67_24_111/0.45)] ring-1 ring-deep/10 [--d:1.6s]">
        <span className="text-salmon">●</span> Loss 100%
      </span>
      <span aria-hidden="true" className="ph-badge absolute right-0 top-[30px] z-[5] rounded-full bg-yellow px-3 py-1.5 text-xs font-semibold text-ink shadow-[0_12px_30px_-10px_rgb(67_24_111/0.45)] [--b:-2s] [--d:1.9s]">
        Reward 40-61%
      </span>
      <span aria-hidden="true" className="ph-runner ph-run-a z-[5]" />
      <span aria-hidden="true" className="ph-runner ph-run-b z-[5]" />
    </div>
  );
}

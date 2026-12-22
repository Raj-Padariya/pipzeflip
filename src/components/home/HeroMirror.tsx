"use client";

import { useEffect, useState } from "react";
import HeroField from "./HeroField";
import { CardFlip, TerminalChart, TradeLog } from "./HeroVisuals";
import ButtonLink from "@/components/ui/ButtonLink";
import Kicker from "@/components/ui/Kicker";
import { ACCOUNTS, HERO, lossTargetOf, rewardOf, usd } from "@/data/site";

const SIZES = [0, 1, 6, 7];
const VISUALS = [
  ["Card flip", CardFlip],
  ["Trade log", TradeLog],
  ["Terminal", TerminalChart],
] as const;

const PAY = 4200;
const DRAW = 3600;
const HOLD = 2800;
const START = 2600;

const short = (n: number) => (n >= 1000 ? `$${n / 1000}k` : usd(n));
// Share of the balance left: an eased, steady drain with no up-and-down ticks.
const at = (p: number) => (1 + Math.cos(Math.PI * p)) / 2;

export default function HeroMirror() {
  const [opt, setOpt] = useState(0);
  const [idx, setIdx] = useState(0);
  const [p, setP] = useState(0);
  const [pay, setPay] = useState(0);
  const [auto, setAuto] = useState(true);
  const a = ACCOUNTS[idx];

  useEffect(() => {
    if (!auto) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now() + START;
    let raf = 0;
    const tick = (t: number) => {
      if (still) {
        setPay(1);
        return setP(1);
      }
      const c = Math.max(0, t - t0) % (PAY + DRAW + HOLD);
      setPay(Math.min(1, c / PAY));
      setP(Math.min(1, Math.max(0, (c - PAY) / DRAW)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [auto]);

  const f = at(p);
  const balance = Math.round(a.size * f);
  const lossPct = Math.round((1 - f) * 100);
  const unlocked = lossPct >= 95;
  const reward = rewardOf(a);
  const live = pay >= 1;
  const Visual = VISUALS[opt][1];
  const paid = pay >= 0.62;
  const paying = pay >= 0.4 && !paid;
  const steps = [
    { label: "Pay fee", value: usd(a.fee), done: pay >= 1, active: pay < 1, fill: pay, tx: "text-yellow", bar: "bg-yellow" },
    { label: "Lose 95%", value: usd(-lossTargetOf(a)), done: unlocked, active: pay >= 1 && !unlocked, fill: Math.min(1, lossPct / 95), tx: "text-salmon", bar: "bg-salmon" },
    { label: "Get paid", value: `+${usd(reward)}`, done: unlocked, active: false, fill: unlocked ? 1 : 0, tx: "text-mint", bar: "bg-mint" },
  ];

  return (
    <section className="dark-zone brand-band relative isolate overflow-clip pb-24 pt-32 text-white sm:pb-32 sm:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <HeroField level={pay < 1 ? 0 : Math.min(1, lossPct / 95)} />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(26_4_31/0.55)_0%,rgb(26_4_31/0.25)_30%,transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(26_4_31/0.4),transparent_25%,transparent_75%,rgb(26_4_31/0.6))]" />
      </div>

      <div className="shell grid w-full items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
        <Kicker tone="dark" className="animate-rise [--d:1500ms]">
          {HERO.kicker.replace(" · ", "\u00a0· ")}
        </Kicker>

        <h1 className="mt-8 font-display text-[clamp(2.6rem,min(5.4vw,9svh),5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          <span className="block animate-rise [--d:1600ms]">Lose the account.</span>
          <span aria-hidden="true" className="mirror-axis-line my-[0.14em] block h-px w-full origin-left" />
          <span className="mirror-word block text-yellow">Get paid for it.</span>
        </h1>

        <div className="mt-10 flex animate-rise flex-wrap gap-3 [--d:2300ms]">
          <ButtonLink href={HERO.primary.href}>{`Start for ${usd(a.fee)}`}</ButtonLink>
          <ButtonLink href={HERO.secondary.href} variant="ghostDark" arrow={false}>
            {HERO.secondary.label}
          </ButtonLink>
        </div>
        </div>

        <div className="animate-rise [--d:2400ms]">
        {/* Temporary switcher to compare the three concepts. */}
        <div role="group" aria-label="Hero concept" className="liquid-glass relative mb-3 flex gap-1 rounded-full p-1">
          {VISUALS.map(([label], k) => (
            <button
              key={label}
              type="button"
              aria-pressed={opt === k}
              onClick={() => setOpt(k)}
              className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${opt === k ? "bg-yellow text-ink" : "text-lilac-300 hover:text-white"}`}
            >
              Option {k + 1} · {label}
            </button>
          ))}
        </div>
        <div className="mirror-panel relative overflow-clip rounded-[2rem]">
          {/* Step one: a checkout sheet over the blurred panel, then the day plays. */}
          {pay < 1 && (
            <div aria-hidden="true" className={`pay-sheet absolute inset-0 z-10 grid place-items-center p-6 ${pay >= 0.9 ? "pay-leave" : ""}`}>
              <div className="pay-card relative w-72 max-w-full overflow-clip rounded-3xl p-5 text-ink">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-ink/60">PipzeFlip checkout</span>
                  <span className="pay-chip h-6 w-8 rounded-md" />
                </div>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55">One-time fee</p>
                <p className="font-display text-5xl font-bold tabular-nums tracking-tight">{usd(a.fee)}</p>
                <p className="mt-1 text-xs font-medium text-ink/65">
                  {short(a.size)} simulated account · {a.rate}% reward
                </p>
                <div className="pay-btn relative mt-5 flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-yellow">
                  {paying ? (
                    <>
                      <span className="size-4 animate-spin rounded-full border-2 border-yellow/25 border-t-yellow" />
                      Processing
                    </>
                  ) : (
                    `Pay ${usd(a.fee)}`
                  )}
                </div>
                <svg viewBox="0 0 24 24" className="pay-cursor absolute size-6 drop-shadow-[0_4px_6px_rgb(0_0_0/0.5)]">
                  <path d="M5 3l14 8-6 1.5L10 19z" fill="white" stroke="#1a041f" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>

                {paid && (
                  <div className="pay-done absolute inset-0 flex flex-col items-center justify-center gap-3 bg-yellow text-center">
                    <span className="pay-seal relative grid size-16 place-items-center rounded-full bg-ink text-yellow">
                      <span className="pay-ring absolute inset-0 rounded-full border-2 border-ink" />
                      <span className="pay-ring absolute inset-0 rounded-full border-2 border-ink [animation-delay:0.15s]" />
                      <svg viewBox="0 0 24 24" className="pay-tick size-8">
                        <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div className="pay-done-text">
                      <p className="font-display text-xl font-bold tracking-tight">Payment successful</p>
                      <p className="mt-0.5 text-xs font-medium text-ink/65">
                        {usd(a.fee)} paid · {short(a.size)} account is open
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          <div className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-lilac-400">One trading day · drag to replay</p>
              <div role="group" aria-label="Account size" className="flex gap-1">
                {SIZES.map((i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={idx === i}
                    onClick={() => setIdx(i)}
                    className={`rounded-full px-3 py-1.5 font-mono text-xs font-semibold ring-1 ring-inset transition-colors ${
                      idx === i ? "bg-white text-deep ring-white" : "text-lilac-300 ring-white/15 hover:text-white hover:ring-white/40"
                    }`}
                  >
                    {short(ACCOUNTS[i].size)}
                  </button>
                ))}
              </div>
            </div>

            {/* The order of play: pay the fee, lose 95%, get paid. */}
            <ol className="mt-5 grid grid-cols-3 gap-3 sm:gap-5">
              {steps.map((s, k) => (
                <li key={s.label} className={`transition-colors duration-500 ${s.done || s.active ? s.tx : "text-white/25"}`}>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-semibold leading-none tabular-nums sm:text-4xl">{`0${k + 1}`}</span>
                    <span className="min-w-0 leading-tight">
                      <span className="block truncate text-[11px] font-medium opacity-70">{s.label}</span>
                      <span className="block whitespace-nowrap font-mono text-xs font-semibold tabular-nums sm:text-sm">{s.value}</span>
                    </span>
                  </div>
                  <span aria-hidden="true" className="relative mt-3 block h-px bg-current opacity-30">
                    <span className={`absolute -inset-y-px left-0 ${s.bar} ${s.active ? "step-live" : ""}`} style={{ width: `${s.fill * 100}%` }} />
                  </span>
                </li>
              ))}
            </ol>

            <Visual key={opt} a={a} f={f} p={live ? p : 0} balance={balance} lossPct={lossPct} unlocked={unlocked} reward={reward} />

            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round(p * 1000)}
              onChange={(e) => {
                setAuto(false);
                setPay(1);
                setP(Number(e.target.value) / 1000);
              }}
              aria-label="Trading day progress"
              aria-valuetext={`Balance ${usd(balance)}, ${lossPct}% lost`}
              className="mirror-range mt-3 w-full"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-lilac-400">
              <span>Market open</span>
              <span>Target hit</span>
            </div>
          </div>

          <div className="grid gap-4 border-t border-white/10 bg-black/20 p-4 sm:grid-cols-[1fr_1.1fr] sm:p-6">
            <div className="flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs text-lilac-300">Your loss</p>
              <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-salmon sm:text-5xl">{usd(balance - a.size)}</p>
              <p className="mt-1 text-xs text-lilac-400">
                Balance <span className="font-mono text-white">{usd(balance)}</span> of {usd(a.size)}
              </p>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2 text-xs text-lilac-300">
                <span>Lost so far</span>
                <span className="font-mono tabular-nums text-white">{lossPct ? `-${lossPct}` : 0}%</span>
              </div>
              <div className="mt-2 h-2.5 rounded-full bg-white/10">
                <div
                  className={`loss-bar h-full rounded-full ${unlocked ? "loss-bar-done bg-mint" : "bg-salmon"}`}
                  style={{ width: `${Math.min(100, (lossPct / 95) * 100)}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-lilac-400">
                Target: <span className="font-mono text-salmon">{usd(-lossTargetOf(a))}</span> (-95%) of {usd(a.size)}
              </p>
            </div>
            </div>

            <div
              key={String(unlocked)}
              aria-live="polite"
              className={`vault reward-pop relative overflow-clip rounded-2xl p-4 sm:p-5 ${
                unlocked ? "vault-open glass-mint text-ink" : "liquid-glass"
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Vault dial: the ring fills toward 95%, the ticks turn like a combination lock. */}
                <div
                  aria-hidden="true"
                  className={`vault-dial relative grid size-14 shrink-0 place-items-center rounded-full ${lossPct >= 80 && !unlocked ? "vault-hot" : ""}`}
                  style={{ "--pct": `${unlocked ? 100 : Math.min(100, (lossPct / 95) * 100)}%` }}
                >
                  <span className="vault-ring absolute inset-0 rounded-full" />
                  <svg viewBox="0 0 56 56" className="vault-ticks absolute inset-0" style={{ rotate: `${unlocked ? 0 : lossPct * 7}deg` }}>
                    {Array.from({ length: 24 }, (_, k) => (
                      <line key={k} x1="28" y1="8" x2="28" y2={k % 6 ? 11 : 13} transform={`rotate(${k * 15} 28 28)`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    ))}
                  </svg>
                  <span className={`relative grid size-8 place-items-center rounded-full ${unlocked ? "bg-ink text-mint" : "bg-deep text-yellow"}`}>
                    {unlocked && <span className="lock-ring absolute inset-0 rounded-full border-2 border-ink" />}
                    <svg viewBox="0 0 16 16" className={`size-4 overflow-visible ${unlocked ? "lock-open" : ""}`}>
                      <path className="lock-shackle" d="M5 7.5V5a3 3 0 0 1 6 0v2.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      <rect x="2.5" y="7" width="11" height="8" rx="2" fill="currentColor" />
                      <circle cx="8" cy="11" r="1.3" className={unlocked ? "fill-ink" : "fill-deep"} />
                    </svg>
                  </span>
                  {unlocked &&
                    Array.from({ length: 10 }, (_, k) => (
                      <span key={k} className={`vault-spark ${k % 2 ? "bg-ink" : "bg-yellow"}`} style={{ "--a": `${k * 36}deg` }} />
                    ))}
                </div>
                <div className="min-w-0">
                  <p className={`font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${unlocked ? "text-ink/60" : "text-lilac-400"}`}>Reward vault</p>
                  <p className={`whitespace-nowrap text-sm font-semibold ${unlocked ? "text-ink" : "text-white"}`}>
                    {unlocked ? "Unlocked!" : "Opens at -95%"}
                  </p>
                </div>
              </div>

              {unlocked ? (
                <p className="vault-reveal mt-3 font-display text-4xl font-bold tabular-nums tracking-tight sm:text-5xl">+{usd(reward)}</p>
              ) : (
                <p className="relative mt-3 font-display text-4xl font-bold tabular-nums tracking-tight sm:text-5xl">
                  <span className="sr-only">Reward locked. Stop short and nothing is paid.</span>
                  <span aria-hidden="true" className="vault-blur select-none text-yellow">
                    +{usd(reward)}
                  </span>
                </p>
              )}
              <p className={`mt-1 text-sm ${unlocked ? "text-ink/75" : "text-lilac-400"}`}>
                {unlocked ? `${a.rate}% of the account, paid to you.` : "Hit -95% to open it. Stop short, $0."}
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

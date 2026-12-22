"use client";

import { useId, useState, type ReactNode } from "react";
import { ACCOUNTS, DEFAULT_ACCOUNT, LINKS, PICKER, lossTargetOf, netOf, rewardOf, rulesFor, usd } from "@/data/site";

const short = (n: number) => (n >= 1000 ? `$${n / 1000}K` : `$${n}`);
const POP = "inline-block animate-value";
// Shown on the left side of the card already.
const SHOWN = new Set(["Account balance (simulated)", "One-time fee", "Reward rate", "Reward"]);

type Props = {
  level?: 2 | 3;
  /** Section heading, shown above the size tabs. */
  head?: ReactNode;
};

function Crown() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3" fill="currentColor">
      <path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7z" />
    </svg>
  );
}

export default function AccountPicker({ level = 3, head }: Props) {
  const id = useId();
  const uid = id.replace(/\W/g, "");
  const [index, setIndex] = useState(DEFAULT_ACCOUNT);
  const a = ACCOUNTS[index];
  const reward = rewardOf(a);
  const specs = [
    ...rulesFor(a).filter((r) => !SHOWN.has(r.label)),
    { label: PICKER.payWith.label, usd: PICKER.payWith.value, pct: PICKER.payWith.value, note: "" },
    { label: PICKER.platform.label, usd: PICKER.platform.value, pct: PICKER.platform.value, note: "" },
  ];
  const H = level === 2 ? "h2" : "h3";

  return (
    <div>
      {head && <div className="mb-10">{head}</div>}

      {/* The popular (DEFAULT_ACCOUNT = 2nd) tab gets a wider column for its inline badge. */}
      <div role="radiogroup" aria-label={PICKER.sizeLabel} className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-[1fr_1.55fr_repeat(6,1fr)]">
        {ACCOUNTS.map((acc, i) => (
          <label
            key={acc.size}
            className="group relative cursor-pointer rounded-2xl bg-white px-4 py-3.5 ring-1 ring-inset ring-line transition-all duration-300 hover:-translate-y-0.5 hover:ring-purple/40 has-checked:-translate-y-1 has-checked:bg-linear-to-br has-checked:from-purple has-checked:to-deep has-checked:text-white has-checked:shadow-[0_0_0_4px_rgb(252_204_40/0.25),0_18px_40px_-10px_rgb(252_204_40/0.75)] has-checked:ring-2 has-checked:ring-yellow has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-purple"
          >
            <input type="radio" name={`${id}-size`} value={acc.size} checked={i === index} onChange={() => setIndex(i)} className="sr-only" />
            <span className="flex items-center justify-between gap-2">
              <span className="font-display text-lg font-semibold tracking-tight">{usd(acc.size)}</span>
              {i === DEFAULT_ACCOUNT && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-yellow px-2 py-0.5 text-[10.5px] font-bold text-ink shadow-[0_4px_12px_-4px_rgb(252_204_40/0.9)] max-sm:absolute max-sm:-top-2.5 max-sm:right-2">
                  <Crown />
                  Popular
                </span>
              )}
            </span>
            <span className="mt-1 block text-[12px] text-muted group-has-checked:text-lilac-200">Fee {usd(acc.fee)}</span>
            <span className="block text-[12px] font-semibold text-purple group-has-checked:text-yellow">Get {usd(rewardOf(acc))}</span>
          </label>
        ))}
      </div>

      <div className="dark-zone brand-band relative mt-5 grid overflow-clip rounded-[2rem] text-white shadow-[0_50px_90px_-40px_rgb(67_24_111/0.8)] ring-2 ring-yellow/80 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative isolate border-white/10 p-6 pb-24 sm:p-9 sm:pb-32 lg:border-r">
          <svg
            aria-hidden="true"
            viewBox="0 0 640 190"
            className="pointer-events-none absolute -bottom-7 left-3 -z-10 w-[22rem] select-none overflow-visible font-display font-bold sm:-bottom-9 sm:w-[30rem]"
          >
            <defs>
              <linearGradient id={`${uid}-g`} x1="0" x2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.5" stopColor="#fff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <mask id={`${uid}-m`} maskUnits="userSpaceOnUse" x="-200" y="0" width="1100" height="190">
                <rect className="wm-sweep" width="220" height="190" fill={`url(#${uid}-g)`} />
              </mask>
            </defs>
            <text x="0" y="160" fontSize="190" letterSpacing="-6" fill="none" stroke="rgb(252 204 40 / 0.2)" strokeWidth="2">
              {short(a.size)}
            </text>
            <text x="0" y="160" fontSize="190" letterSpacing="-6" fill="none" stroke="#fccc28" strokeWidth="2.5" mask={`url(#${uid}-m)`}>
              {short(a.size)}
            </text>
          </svg>
          <span className="inline-flex rounded-full bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
            {PICKER.asideKicker}
          </span>
          <H className="mt-4 font-display text-5xl font-semibold leading-none tracking-tight">
            <span key={a.size} className={POP}>
              {usd(a.size)}
            </span>
            <span className="sr-only"> account</span>
          </H>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-lilac-200">
            Pay {usd(a.fee)} once. Lose 95% of the account and we pay you a reward.
          </p>

          <p className="mt-6 text-sm text-lilac-200">{PICKER.rewardLabel}</p>
          <p className="font-display text-[3.4rem] font-bold leading-none tracking-tight text-yellow">
            <span key={reward} className={POP}>
              {usd(reward)}
            </span>
          </p>

          <dl className="mt-6 grid grid-cols-3 gap-2">
            {[
              { k: "You pay", v: usd(a.fee), c: "text-salmon" },
              { k: "You lose", v: usd(lossTargetOf(a)), c: "text-white" },
              { k: "You keep", v: `+${usd(netOf(a))}`, c: "text-mint" },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl bg-white/[0.06] px-3 py-3 ring-1 ring-inset ring-white/10">
                <dt className="text-[12px] text-lilac-200">{s.k}</dt>
                <dd className={`mt-0.5 font-display text-lg font-semibold ${s.c}`}>
                  <span key={s.v} className={POP}>
                    {s.v}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col border-t border-white/10 lg:border-t-0">
          <dl className="grid flex-1 grid-cols-2">
            {specs.map((r) => {
              const closes = r.note.includes("closes the account");
              return (
                <div key={r.label} className="border-b border-white/10 px-4 py-3 odd:border-r sm:px-7 sm:py-3.5">
                  <dt className="flex items-center gap-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-lilac-300 sm:text-[10.5px] sm:tracking-[0.12em]">
                    {closes && <span aria-hidden="true" className="size-1.5 rounded-full bg-salmon" />}
                    {r.label}
                  </dt>
                  <dd className={`mt-1 text-[15px] font-semibold ${closes ? "text-salmon" : "text-white"}`}>
                    <span key={r.usd} className={POP}>
                      {r.usd}
                    </span>
                    {r.pct !== r.usd && <span className="ml-1.5 text-[12px] font-medium text-lilac-300">({r.pct})</span>}
                    {closes && <span className="sr-only"> (closes the account)</span>}
                  </dd>
                </div>
              );
            })}
          </dl>
          <div className="flex flex-wrap items-center gap-3 px-6 py-6 sm:px-7">
            <a
              href={LINKS.register}
              className="buy group relative flex h-12 items-center justify-center overflow-clip rounded-full bg-yellow px-7 text-[15px] font-semibold text-ink shadow-[0_14px_30px_-14px_rgb(252_204_40/0.9)] transition-[translate] duration-300 hover:-translate-y-0.5"
            >
              <span className="flip-label">
                <span>{PICKER.buy}</span>
                <span aria-hidden="true">{PICKER.buy}</span>
              </span>
            </a>
            <a href="/rules" className="flex h-12 items-center rounded-full px-6 text-[15px] font-semibold ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/10">
              Read full rules
            </a>
            <p className="w-full text-xs text-lilac-300">
              <span className="text-salmon">●</span> Red rules close the account if broken. {PICKER.feeNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

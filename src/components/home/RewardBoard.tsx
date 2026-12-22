"use client";

import { useId, useState } from "react";
import FlapDisplay from "@/components/ui/FlapDisplay";
import { Info } from "@/components/ui/icons";
import SizeRail from "@/components/ui/SizeRail";
import { ACCOUNTS, CALCULATOR, DEFAULT_ACCOUNT, lossTargetOf, netOf, rewardOf, usd } from "@/data/site";

const REWARD_CELLS = Math.max(...ACCOUNTS.map((a) => usd(rewardOf(a)).length));

export default function RewardBoard() {
  const id = useId();
  const [index, setIndex] = useState(DEFAULT_ACCOUNT);
  const [touched, setTouched] = useState(false);
  const a = ACCOUNTS[index];

  const stats = [
    { label: CALCULATOR.rateLabel, value: `${a.rate}%` },
    { label: CALCULATOR.feeLabel, value: usd(a.fee) },
    { label: CALCULATOR.lossLabel, value: usd(lossTargetOf(a)) },
  ];

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="dark-zone relative overflow-hidden rounded-[2rem] bg-deep p-5 text-white shadow-[0_50px_100px_-40px_rgb(26_4_31/0.85)] ring-1 ring-white/10 sm:rounded-[2.5rem] sm:p-8 lg:p-10"
    >
      {["left-3 top-3", "right-3 top-3", "bottom-3 left-3", "bottom-3 right-3"].map((pos) => (
        <span key={pos} aria-hidden="true" className={`absolute ${pos} size-1.5 rounded-full bg-white/20`} />
      ))}

      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-yellow">{CALCULATOR.kicker}</p>
          <h2 id={`${id}-title`} className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {CALCULATOR.title}
          </h2>
        </div>
        <p id={`${id}-size`} className="text-sm text-lilac-300">
          {CALCULATOR.sizeLabel}
        </p>
      </div>

      <div className="mt-5">
        <SizeRail
          value={index}
          labelledBy={`${id}-size`}
          onChange={(i) => {
            setIndex(i);
            setTouched(true);
          }}
        />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div aria-live="polite" className="rounded-3xl bg-ink/55 p-6 ring-1 ring-inset ring-white/10 sm:p-8">
          <p className="text-[15px] text-lilac-300">{CALCULATOR.resultLabel}</p>
          <FlapDisplay
            count
            value={usd(rewardOf(a))}
            length={REWARD_CELLS}
            introDelay={900}
            className="mt-4 text-[clamp(2.9rem,11vw,5.75rem)] leading-none text-mint"
          />
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-lilac-200">
            {a.rate}% of the {usd(a.size)} account. The fee of {usd(a.fee)} is not refunded, so {usd(netOf(a))} more
            than you paid.
          </p>
        </div>

        <div className="flex flex-col rounded-3xl bg-white/[0.04] p-6 ring-1 ring-inset ring-white/10 sm:p-8">
          <dl className="divide-y divide-white/10">
            {stats.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0">
                <dt className="text-sm text-lilac-300">{s.label}</dt>
                <dd className="font-mono text-lg font-semibold tabular-nums">
                  <span key={s.value} className={`inline-block ${touched ? "animate-value" : ""}`}>
                    {s.value}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div aria-hidden="true" className="mt-auto pt-6">
            <div className="relative h-2.5 rounded-full bg-white/10">
              <div
                key={index}
                className="absolute inset-y-0 left-0 w-[95%] origin-left animate-grow-x rounded-full bg-linear-to-r from-salmon/70 to-yellow [--d:300ms]"
              />
              <div className="absolute -top-1.5 left-[95%] h-5.5 w-0.5 -translate-x-1/2 rounded-full bg-yellow" />
            </div>
            <p className="mt-2 text-right font-mono text-[11px] text-lilac-300">95%</p>
          </div>
        </div>
      </div>

      <p className="mt-6 flex gap-3 text-[13px] leading-relaxed text-lilac-300">
        <Info className="mt-0.5 size-4 shrink-0 text-yellow" />
        {CALCULATOR.note}
      </p>
    </section>
  );
}

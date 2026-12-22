"use client";

import { useId, useState, type PointerEvent, type ReactNode } from "react";
import FlapDisplay from "@/components/ui/FlapDisplay";
import { Building, Clock, Flag, Warning } from "@/components/ui/icons";
import {
  ACCOUNTS,
  DEFAULT_ACCOUNT,
  LINKS,
  PICKER,
  RULE_GROUPS,
  rewardOf,
  rulesFor,
  usd,
} from "@/data/site";

const FEE_CELLS = Math.max(...ACCOUNTS.map((a) => usd(a.fee).length));
// `col` is the panel's column from sm up; it staggers the scroll-in.
const PANELS = [
  { group: "deal", Icon: Flag, col: 0, className: "acct-card dark-zone text-white ring-white/10 sm:col-span-2" },
  { group: "limits", Icon: Warning, col: 0, className: "bg-white ring-line" },
  { group: "time", Icon: Clock, col: 1, className: "bg-lilac-100/70 ring-lilac-200" },
  { group: "money", Icon: Building, col: 0, className: "bg-white ring-line sm:col-span-2" },
] as const;
const MODES = [
  { id: "pct", label: "%" },
  { id: "usd", label: "$" },
] as const;
const two = (n: number) => String(n).padStart(2, "0");
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

type Props = {
  level?: 2 | 3;
  /** Section heading, shown above the size dial beside the account card. */
  head?: ReactNode;
};

export default function AccountPicker({ level = 3, head }: Props) {
  const id = useId();
  const [index, setIndex] = useState(DEFAULT_ACCOUNT);
  const [mode, setMode] = useState<"pct" | "usd">("pct");
  const [touched, setTouched] = useState(false);
  const a = ACCOUNTS[index];
  const rules = rulesFor(a);
  const H = level === 2 ? "h2" : "h3";
  const title = `PipzeFlip · ${usd(a.size)}`;
  const roll = touched ? "inline-block animate-roll" : "inline-block";

  function choose(i: number) {
    if (i === index) return;
    setIndex(i);
    setTouched(true);
  }

  // A mouse press or any drag along the dial picks the column under the pointer; taps are left to the labels.
  function pickAt(e: PointerEvent<HTMLDivElement>) {
    if (!(e.buttons & 1) || (e.type === "pointerdown" && e.pointerType !== "mouse")) return;
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.floor(((e.clientX - r.left) / r.width) * ACCOUNTS.length);
    choose(Math.min(ACCOUNTS.length - 1, Math.max(0, i)));
  }

  function tilt(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || reduced()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  }

  function untilt(e: PointerEvent<HTMLElement>) {
    for (const v of ["--rx", "--ry", "--mx", "--my"]) e.currentTarget.style.removeProperty(v);
  }

  function spotlight(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const tiles = Array.from(e.currentTarget.children as HTMLCollectionOf<HTMLElement>);
    const rects = tiles.map((t) => t.getBoundingClientRect());
    tiles.forEach((t, k) => {
      t.style.setProperty("--x", `${e.clientX - rects[k].left}px`);
      t.style.setProperty("--y", `${e.clientY - rects[k].top}px`);
    });
  }

  return (
    <div className="grid gap-y-12 lg:grid-cols-[minmax(0,1fr)_23.5rem] lg:gap-x-12 xl:gap-x-16">
      {head && <div className="lg:col-start-1">{head}</div>}

      <div className="lg:col-start-1">
        <p id={`${id}-size`} className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-purple">
          {PICKER.sizeLabel}
        </p>
        <div
          className="dial relative mt-3 touch-pan-y select-none"
          style={{ "--i": index, "--stops": ACCOUNTS.length }}
          onPointerDown={pickAt}
          onPointerMove={pickAt}
        >
          <div aria-hidden="true" className="dial-track">
            <span className="dial-fill" />
          </div>
          <div aria-hidden="true" className="dial-ruler" />
          <div role="radiogroup" aria-labelledby={`${id}-size`} className="dial-stops">
            {ACCOUNTS.map((acc, i) => (
              <label key={acc.size} className="dial-stop group cursor-pointer text-center" style={{ "--k": i }}>
                <input
                  type="radio"
                  name={`${id}-sizes`}
                  value={acc.size}
                  checked={i === index}
                  onChange={() => choose(i)}
                  className="peer sr-only"
                />
                <span aria-hidden="true" data-on={i <= index || undefined} className="dial-dot" />
                <span className="inline-block rounded-md px-0.5 font-display text-[13px] font-semibold text-ink/70 transition-colors duration-300 group-hover:text-purple peer-checked:text-purple peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-purple sm:text-[15px]">
                  <span aria-hidden="true" className="sm:hidden">
                    {acc.size >= 1000 ? `$${acc.size / 1000}k` : `$${acc.size}`}
                  </span>
                  <span className="max-sm:sr-only">{usd(acc.size)}</span>
                </span>
                <span className="mt-0.5 block text-[11px] text-muted max-sm:sr-only">Fee {usd(acc.fee)}</span>
              </label>
            ))}
          </div>
          <div aria-hidden="true" className="dial-thumb">
            <span className="dial-bubble font-display text-sm font-semibold sm:text-base">
              <span className="block overflow-clip">
                <span key={a.size} className={roll}>
                  {usd(a.size)}
                </span>
              </span>
            </span>
            {touched && <span key={index} className="dial-halo" />}
            <span className="dial-knob" />
          </div>
        </div>
      </div>

      <aside
        aria-label={PICKER.asideKicker}
        className={`card-rise lg:sticky lg:top-28 lg:col-start-2 lg:self-start ${
          head ? "lg:row-[1/span_3]" : "lg:row-[1/span_2]"
        }`}
        onPointerMove={tilt}
        onPointerLeave={untilt}
      >
        <div className="acct-tilt">
          <div className="relative isolate overflow-clip rounded-[2rem] bg-white text-ink shadow-[0_40px_80px_-36px_rgb(67_24_111/0.45)] ring-1 ring-lilac-200">
            <span aria-hidden="true" className="acct-sheen" />
            <div className="bg-linear-to-b from-lilac-100/80 to-transparent px-6 pb-4 pt-6">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-purple">
                  {PICKER.asideKicker}
                </p>
                <p className="font-mono text-[11px] tabular-nums text-muted">
                  {two(index + 1)} / {two(ACCOUNTS.length)}
                </p>
              </div>
              <p className="mt-1.5 font-display text-[1.7rem] font-semibold tracking-tight">
                <span key={title} className={roll}>
                  {title}
                </span>
              </p>
              <span aria-hidden="true" className="mt-3 flex gap-1">
                {ACCOUNTS.map((acc, i) => (
                  <span
                    key={acc.size}
                    className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                      i <= index ? "bg-purple" : "bg-lilac-200"
                    }`}
                  />
                ))}
              </span>
            </div>

            <div className="px-6">
              {/* Pay vs get: both bars share one scale, so the reward visibly outgrows the fee. */}
              <div className="meter rounded-3xl bg-paper p-4 ring-1 ring-lilac-200/80" style={{ "--fee": a.fee / Math.max(a.fee, rewardOf(a)) }}>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-ink/70">
                  <span aria-hidden="true" className="size-2 rounded-full bg-salmon" />
                  You pay once
                </p>
                <FlapDisplay
                  count
                  value={usd(a.fee)}
                  length={FEE_CELLS}
                  introDelay={400}
                  className="mt-2 text-[2rem] leading-none text-yellow [--flap-bg:var(--color-ink)]"
                />
                <span aria-hidden="true" className="meter-track mt-3">
                  <span className="meter-bar meter-pay" />
                </span>

                <div aria-hidden="true" className="meter-axis">
                  <span className="meter-badge" style={{ "--i": index }}>
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4" />
                    </svg>
                  </span>
                </div>

                <span aria-hidden="true" className="meter-track">
                  <span className="meter-bar meter-get">
                    <span key={a.size} className="meter-tag">
                      {(rewardOf(a) / a.fee).toFixed(1)}× the fee
                    </span>
                  </span>
                </span>
                <dl className="mt-3 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <dt className="flex items-center gap-1.5 text-xs font-semibold text-ink/70">
                      <span aria-hidden="true" className="size-2 rounded-full bg-purple" />
                      {PICKER.rewardLabel}
                    </dt>
                    <dd className="mt-1.5 font-display text-[2.4rem] font-semibold leading-none tracking-tight text-purple">
                      <span key={a.size} className={roll}>
                        {usd(rewardOf(a))}
                      </span>
                    </dd>
                  </div>
                  <div className="flex shrink-0 flex-col-reverse items-center gap-1">
                    <dt className="text-[11px] text-muted">{PICKER.rateLabel}</dt>
                    <dd className="relative grid size-14 place-items-center font-display text-sm font-semibold">
                      <span
                        aria-hidden="true"
                        className="rate-ring absolute inset-0 rounded-full"
                        style={{ "--ring": `${a.rate}%` }}
                      />
                      <span key={a.rate} className={roll}>
                        {a.rate}%
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
              <p className="mt-2.5 px-1 text-xs text-muted">{PICKER.feeNote}</p>

              <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {[PICKER.payWith, PICKER.platform].map((row) => (
                  <div key={row.label} className="rounded-2xl p-3 ring-1 ring-line">
                    <dt className="text-[11px] text-muted">{row.label}</dt>
                    <dd className="mt-0.5 font-semibold leading-snug">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="p-6 pt-4">
              <a
                href={LINKS.register}
                className="buy group relative flex h-13 items-center justify-center overflow-clip rounded-2xl bg-deep text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgb(67_24_111/0.9)] transition-[translate,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-purple hover:shadow-[0_20px_40px_-14px_rgb(95_37_158/1)]"
              >
                <span className="flip-label">
                  <span>{PICKER.buy}</span>
                  <span aria-hidden="true">{PICKER.buy}</span>
                </span>
              </a>
              <p className="mt-4 px-1 text-xs leading-relaxed text-muted">{PICKER.asideNote}</p>
            </div>
            <span aria-hidden="true" className="acct-beam" />
          </div>
        </div>
      </aside>

      <div className="lg:col-start-1">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-purple">
              {PICKER.rulesKicker}
            </p>
            <H className="mt-1.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              <span key={title} className={roll}>
                {title}
              </span>
            </H>
          </div>
          <div className="flex items-center gap-3">
            <span
              id={`${id}-mode`}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted"
            >
              {PICKER.toggleLabel}
            </span>
            <div
              role="radiogroup"
              aria-labelledby={`${id}-mode`}
              className="relative grid grid-cols-2 rounded-full bg-ink p-1 shadow-[0_12px_24px_-14px_rgb(26_4_31/0.8)]"
              style={mode === "pct" ? { "--i": 0, "--lag-r": "0.08s" } : { "--i": 1, "--lag-l": "0.08s" }}
            >
              <span aria-hidden="true" className="seg-knob rounded-full bg-yellow" />
              {MODES.map((m) => (
                <label key={m.id} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name={`${id}-modes`}
                    checked={mode === m.id}
                    onChange={() => {
                      setMode(m.id);
                      setTouched(true);
                    }}
                    className="peer sr-only"
                  />
                  <span className="grid h-9 w-12 place-items-center rounded-full font-mono text-[15px] font-semibold text-white/70 transition-colors duration-300 peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white">
                    {m.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="rule-grid mt-6 grid gap-3 sm:grid-cols-2" onPointerMove={spotlight}>
          {PANELS.map((p, n) => {
            const dark = p.group === "deal";
            const rows = rules.filter((r) => r.group === p.group);
            return (
              <div
                key={p.group}
                className={`rule-tile tile-in group/panel relative isolate overflow-clip rounded-3xl p-5 ring-1 ring-inset transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_50px_-32px_rgb(67_24_111/0.6)] sm:p-6 ${p.className}`}
                style={{ "--s2": p.col }}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-2 -top-5 -z-10 font-display text-[6.5rem] font-bold leading-none text-transparent transition-transform duration-700 group-hover/panel:-translate-x-2 group-hover/panel:rotate-[-6deg] ${
                    dark ? "[-webkit-text-stroke:1.5px_rgb(255_255_255/0.12)]" : "[-webkit-text-stroke:1.5px_rgb(95_37_158/0.14)]"
                  }`}
                >
                  {two(n + 1)}
                </span>
                {p.group === "limits" && (
                  <span aria-hidden="true" className="hazard hazard-move absolute inset-x-0 top-0 h-1.5" />
                )}
                <p
                  className={`flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] ${
                    dark ? "text-yellow" : "text-purple"
                  }`}
                >
                  <span
                    className={`grid size-7 place-items-center rounded-lg ${dark ? "bg-white/10" : "bg-lilac-100"}`}
                  >
                    <p.Icon className="size-4" />
                  </span>
                  {RULE_GROUPS[p.group]}
                </p>

                <div className={dark ? "mt-5 items-center gap-8 sm:grid sm:grid-cols-[10.5rem_minmax(0,1fr)]" : "mt-4"}>
                  {dark && (
                    <div aria-hidden="true" className="gauge relative mx-auto mb-6 size-42 sm:mb-0">
                      <svg viewBox="0 0 120 120" className="size-full -rotate-90">
                        <circle cx="60" cy="60" r="52" fill="none" strokeWidth="9" className="stroke-white/10" />
                        <circle
                          cx="60"
                          cy="60"
                          r="52"
                          fill="none"
                          strokeWidth="9"
                          strokeLinecap="round"
                          pathLength={100}
                          strokeDasharray="95 100"
                          className="stroke-yellow"
                        />
                        <circle cx="60" cy="60" r="38" fill="none" strokeWidth="9" className="stroke-white/10" />
                        <circle
                          cx="60"
                          cy="60"
                          r="38"
                          fill="none"
                          strokeWidth="9"
                          strokeLinecap="round"
                          pathLength={100}
                          strokeDasharray={`${a.rate} 100`}
                          className="stroke-mint transition-[stroke-dasharray] duration-900 ease-out"
                        />
                      </svg>
                      <span className="absolute inset-0 grid place-content-center text-center">
                        <span className="block overflow-clip font-display text-2xl font-semibold tracking-tight text-mint">
                          <span key={a.size} className={roll}>
                            {usd(rewardOf(a))}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] text-lilac-300">{a.rate}%</span>
                      </span>
                    </div>
                  )}

                  <dl
                    className={
                      p.group === "money"
                        ? "grid gap-x-8 gap-y-5 sm:grid-cols-2"
                        : `divide-y ${dark ? "divide-white/10" : "divide-line"}`
                    }
                  >
                    {rows.map((row, j) => {
                      const k = rules.indexOf(row);
                      const value = mode === "pct" ? row.pct : row.usd;
                      return (
                        <div
                          key={row.label}
                          className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 ${
                            p.group === "money" ? "" : "py-3.5 first:pt-0 last:pb-0"
                          }`}
                        >
                          <dt className={`flex items-center gap-2 text-[15px] font-medium ${dark ? "text-white" : "text-ink"}`}>
                            {dark && j < 2 && (
                              <span
                                aria-hidden="true"
                                className={`size-2.5 shrink-0 rounded-full ${j === 0 ? "bg-yellow" : "bg-mint"}`}
                              />
                            )}
                            {row.label}
                          </dt>
                          <dd
                            className={`text-right font-display text-xl font-semibold leading-none tracking-tight ${
                              row.accent ? (dark ? "text-mint" : "text-green") : dark ? "text-yellow" : "text-ink"
                            }`}
                          >
                            <span key={value} className={roll} style={{ "--d": `${k * 35}ms` }}>
                              {value}
                            </span>
                          </dd>
                          <dd
                            className={`col-span-2 mt-1.5 text-[13px] leading-relaxed ${
                              dark ? "text-white/60" : "text-muted"
                            }`}
                          >
                            {row.note}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

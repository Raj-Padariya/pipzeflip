"use client";

import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import Kicker from "@/components/ui/Kicker";
import { ACCOUNTS, DEFAULT_ACCOUNT, rewardOf, usd, type Account } from "@/data/site";

type Values = Record<"size" | "fee" | "daily" | "low" | "total" | "loss" | "left" | "reward", string>;
type Tone = "close" | "pass" | "block" | "info";
type Rule = {
  id: string;
  title: string;
  badge?: [Tone, string];
  key?: boolean;
  body: (v: Values) => ReactNode;
};

const money = (n: number) => usd(Math.round(n));
const valuesFor = (a: Account): Values => ({
  size: money(a.size),
  fee: money(a.fee),
  daily: money(a.size * 1.03),
  low: money(a.size * 0.6),
  total: money(a.size * 0.65),
  loss: money(a.size * 0.95),
  left: money(a.size * 0.05),
  reward: money(rewardOf(a)),
});
const short = (n: number) => (n >= 1000 ? `$${n / 1000}K` : `$${n}`);

const BADGE: Record<Tone, string> = {
  close: "bg-[#ffe4df] text-[#b42318]",
  pass: "bg-[#dcf9e8] text-[#0f6b3d]",
  block: "bg-deep text-yellow",
  info: "bg-lilac-100 text-deep",
};
const STUB: Record<Tone, string> = {
  close: "bg-[#fff3f0] text-[#b42318]",
  pass: "bg-[#ebfbf2] text-[#0f6b3d]",
  block: "bg-deep text-yellow",
  info: "bg-lilac-100 text-deep",
};

const TOPICS = [
  { href: "#min-time", stat: "3", unit: "min", title: "Minimum trade time", text: "Every trade stays open for at least 3 minutes before it can be closed", hot: true },
  { href: "#daily", stat: "3/5", unit: "%", title: "Profit limits", text: "3% daily and 5% total profit limit, both close the account" },
  { href: "#target", stat: "95", unit: "%", title: "Loss target and reward", text: "Pass at a 95% loss, reward from 40% to 61% of the account size" },
  { href: "#hedge", stat: "5", unit: "min", title: "No hedging under 5 minutes", text: "Wait 5 minutes before the opposite trade on the same instrument", hot: true },
  { href: "#paid", stat: "0", unit: "wait", title: "Instant payout", text: "Reward sent straight away when the account passes" },
  { href: "#sizes", stat: "8", unit: "sizes", title: "Account sizes and fee", text: "$500 to $10,000, fee $1 under 20% of the account size" },
];

const GLANCE: [string, string, string, Tone?][] = [
  ["Daily profit limit", "3%", "Account closes", "close"],
  ["Total profit limit", "5%, moves down with losses", "Account closes", "close"],
  ["Loss target", "95% of the account size", "Account passes", "pass"],
  ["Daily loss limit", "None", "–"],
  ["Minimum trade time", "3 minutes", "Close is blocked until 3 minutes", "block"],
  ["Opposite trade wait", "5 minutes, same instrument", "Hedge under 5 minutes not allowed", "close"],
  ["News trading", "10 min before to 10 min after red events", "Not allowed", "close"],
  ["Minimum trading days", "1", "–"],
  ["Reward", "40% to 61% of the account size", "Paid once and instantly, at the full loss target", "pass"],
];

const SUMMARY: [string, string, Tone?][] = [
  ["Equity 3% above the start of the day", "Account closes, no reward", "close"],
  ["Equity 5% of the size above the lowest point", "Account closes, no reward", "close"],
  ["Closing a trade before 3 minutes", "Not possible, the close is blocked", "block"],
  ["Opposite trade on the same instrument within 5 minutes", "Not allowed (hedging)", "close"],
  ["Trading 10 minutes before or after a red news event", "Not allowed", "close"],
  ["Closed losses reach 95% of the size", "Account passes, reward is paid instantly", "pass"],
  ["Closed losses stop below 95%", "No reward"],
];

const P = "max-w-[72ch] text-[15.5px] leading-relaxed text-ink/75";
const UL = "list-disc space-y-1.5 pl-5 text-[15.5px] leading-relaxed text-ink/75 marker:text-purple";

function Hi({ children }: { children: string }) {
  return (
    <mark key={children} className="inline-block animate-value rounded-md bg-yellow px-1.5 font-semibold text-ink">
      {children}
    </mark>
  );
}

function Example({ label = "Example", children }: { label?: string; children: ReactNode }) {
  return (
    <div className="relative mt-6 rounded-2xl border-2 border-dashed border-lilac-300 bg-lilac-50 px-4 pb-4 pt-5 sm:px-5">
      <p className="absolute -top-3 left-4 rounded-full bg-deep px-3 py-1 font-mono text-[10px] font-semibold uppercase leading-none tracking-[0.18em] text-yellow">
        {label}
      </p>
      <div className="text-[15px] leading-relaxed text-ink/80">{children}</div>
    </div>
  );
}

function Warn({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-[0.6rem_minmax(0,1fr)] overflow-clip rounded-2xl bg-[#fff1ee] ring-1 ring-inset ring-[#ffd4cc]">
      <span aria-hidden="true" className="hazard" />
      <div className="px-4 py-3">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b42318]">Hard breach</p>
        <p className="mt-0.5 text-[15px] leading-relaxed text-ink/80">{children}</p>
      </div>
    </div>
  );
}

function Result({ tone, children }: { tone?: Tone; children: string }) {
  if (!tone) return <span className="text-ink/60">{children}</span>;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold leading-tight ${BADGE[tone]}`}>
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      {children}
    </span>
  );
}

function Table({ label, head, children }: { label: string; head: string[]; children: ReactNode }) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="overflow-x-auto rounded-2xl ring-1 ring-line focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-purple"
    >
      <table className="w-full border-collapse text-left text-[14.5px]">
        <thead className="bg-deep font-mono text-[11px] uppercase tracking-[0.14em] text-lilac-300 max-sm:sr-only">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line [&_td]:max-sm:block [&_td]:max-sm:py-1 [&_td]:max-sm:before:mr-1.5 [&_td]:max-sm:before:text-[12px] [&_td]:max-sm:before:font-medium [&_td]:max-sm:before:text-muted [&_td]:max-sm:before:content-[attr(data-label)] [&_th]:max-sm:block [&_th]:max-sm:pb-1 [&_tr]:transition-colors [&_tr]:hover:bg-lilac-50 [&_tr]:max-sm:block [&_tr]:max-sm:py-2">
          {children}
        </tbody>
      </table>
    </div>
  );
}

type Step = [time: string, text: string, tone?: "bad" | "ok"];

function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-2.5">
      {steps.map(([time, text, tone]) => (
        <li key={time + text} className="flex items-start gap-3">
          <span
            className={`mt-px shrink-0 rounded-lg px-2 py-0.5 font-mono text-[13px] font-semibold ${
              tone === "bad" ? "bg-[#ffe4df] text-[#b42318]" : tone === "ok" ? "bg-[#dcf9e8] text-[#0f6b3d]" : "bg-white text-deep ring-1 ring-inset ring-lilac-200"
            }`}
          >
            {time}
          </span>
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}

function NewsWindow() {
  return (
    <div aria-hidden="true" className="mb-4 pt-6">
      <div className="relative h-3 rounded-full bg-[#dcf9e8]">
        <span className="absolute inset-y-0 left-1/4 w-1/2 bg-[repeating-linear-gradient(-45deg,#e0533f_0_6px,#f0806f_6px_12px)]" />
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-md bg-[#b42318] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white">
          14:30
        </span>
        <span className="absolute -inset-y-1 left-1/2 w-0.5 -translate-x-1/2 bg-[#b42318]" />
      </div>
      <div className="relative mt-1.5 h-4 font-mono text-[11px] text-muted">
        <span className="absolute left-0">14:10</span>
        <span className="absolute left-1/4 -translate-x-1/2 font-semibold text-[#b42318]">14:20</span>
        <span className="absolute left-3/4 -translate-x-1/2 font-semibold text-[#b42318]">14:40</span>
        <span className="absolute right-0">14:50</span>
      </div>
    </div>
  );
}

function TradeTimer() {
  const [start, setStart] = useState<number | null>(null);
  const [p, setP] = useState(0);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (start === null) return;
    const id = setInterval(() => {
      const next = Math.min(1, (Date.now() - start) / 9000);
      setP(next);
      if (next >= 1) clearInterval(id);
    }, 100);
    return () => clearInterval(id);
  }, [start]);

  function open() {
    setClosed(false);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStart(null);
      setP(1);
      return;
    }
    setP(0);
    setStart(Date.now());
  }

  const done = p >= 1;
  const sec = Math.round(p * 180);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-[12rem] flex-1">
          <span aria-hidden="true" className="relative block h-4 overflow-clip rounded-full bg-white ring-1 ring-inset ring-lilac-200">
            <span
              className={`absolute inset-y-0 left-0 rounded-full transition-colors ${done ? "bg-yellow" : "bg-[repeating-linear-gradient(-45deg,var(--color-purple)_0_8px,var(--color-deep)_8px_16px)]"}`}
              style={{ width: `${p * 100}%` }}
            />
          </span>
          <span aria-hidden="true" className="mt-1 flex justify-between font-mono text-[11px] text-muted">
            <span>0:00</span>
            <span>1:00</span>
            <span>2:00</span>
            <span className={done ? "font-semibold text-deep" : ""}>3:00</span>
          </span>
        </div>
        <button
          type="button"
          disabled={!done || closed}
          onClick={() => setClosed(true)}
          className="inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors enabled:bg-yellow enabled:text-ink enabled:hover:bg-[#ffd84f] disabled:cursor-not-allowed disabled:bg-white disabled:text-muted disabled:ring-1 disabled:ring-inset disabled:ring-lilac-200"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d={done ? "M8 11V8a4 4 0 0 1 7.5-2" : "M8 11V8a4 4 0 0 1 8 0v3"} />
          </svg>
          {closed ? "Trade closed" : done ? "Close trade" : "Close locked"}
        </button>
      </div>
      <p aria-live="polite" className="text-[13px] text-muted">
        {start === null && !done
          ? "A short demo runs 3 minutes as 9 seconds."
          : `Trade opened ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")} ago. A short demo runs 3 minutes as 9 seconds.`}
      </p>
      <button
        type="button"
        onClick={open}
        className="h-11 rounded-xl bg-deep px-4 text-sm font-semibold text-white transition-colors hover:bg-purple"
      >
        Open a demo trade
      </button>
    </div>
  );
}

const ROW_TH = "px-4 py-3 font-semibold text-ink";
const TD = "px-4 py-3 text-ink/75";

const RULES: Rule[] = [
  {
    id: "glance",
    title: "All rules at a glance",
    body: () => (
      <Table label="All rules at a glance" head={["Rule", "Limit", "If you cross it"]}>
        {GLANCE.map(([rule, limit, result, tone]) => (
          <tr key={rule}>
            <th scope="row" className={ROW_TH}>
              {rule}
            </th>
            <td data-label="Limit:" className={TD}>
              {limit}
            </td>
            <td data-label="If you cross it:" className={TD}>
              <Result tone={tone}>{result}</Result>
            </td>
          </tr>
        ))}
      </Table>
    ),
  },
  {
    id: "sizes",
    title: "Account sizes and fee",
    badge: ["info", "Not refundable"],
    body: (v) => (
      <>
        <p className={P}>
          Accounts come with a virtual balance of $500, $1,000, $1,500, $2,000, $2,500, $3,500, $5,000 or $10,000.
        </p>
        <p className={P}>
          The fee is $1 under 20% of the account size. It is charged once and never refunded, including after a breach.
        </p>
        <Example>
          {v.size} account: fee <Hi>{v.fee}</Hi>.
        </Example>
      </>
    ),
  },
  {
    id: "daily",
    title: "Daily profit limit – 3%",
    badge: ["close", "Closes the account"],
    body: (v) => (
      <>
        <p className={P}>
          If your equity rises 3% above its level at the start of the day (00:00 UTC), open trades included, the account
          is breached and closed.
        </p>
        <Example>
          {v.size} account, first day. Equity at 00:00 UTC is {v.size}. If equity reaches <Hi>{v.daily}</Hi> before the
          next reset, the account closes.
        </Example>
        <Warn>Touching the daily profit limit closes the account straight away, with no reward.</Warn>
      </>
    ),
  },
  {
    id: "total",
    title: "Total profit limit – 5%, moves down with losses",
    badge: ["close", "Closes the account"],
    body: (v) => (
      <>
        <p className={P}>
          If your equity rises above the lowest point the account has reached by 5% of the account size, open trades
          included, the account is breached and closed. The limit moves down with your losses.
        </p>
        <Example>
          {v.size} account that has fallen to {v.low}: it closes if equity reaches <Hi>{v.total}</Hi>.
        </Example>
        <Warn>Touching the total profit limit closes the account straight away, with no reward.</Warn>
      </>
    ),
  },
  {
    id: "target",
    title: "Loss target – 95%",
    badge: ["pass", "Passes the account"],
    body: (v) => (
      <>
        <p className={P}>
          The account passes and closes when your closed trades have lost 95% of the account size. Close all open trades
          first. There is no daily loss limit.
        </p>
        <Example>
          {v.size} account: it passes when closed trades have lost <Hi>{v.loss}</Hi>, leaving a balance of {v.left}.
        </Example>
      </>
    ),
  },
  {
    id: "reward",
    title: "Reward – 40% to 61% of the account size",
    badge: ["info", "Paid once"],
    body: (v) => (
      <>
        <p className={P}>
          The reward depends on the account size. It is paid once, and only when the full loss target is reached. A
          smaller loss pays nothing.
        </p>
        <Table label="Reward by account size" head={["Account size", "Reward", "Reward amount"]}>
          {ACCOUNTS.map((a) => {
            const on = money(a.size) === v.size;
            return (
              <tr key={a.size} className={on ? "bg-yellow/30 hover:bg-yellow/40!" : undefined}>
                <th scope="row" className={ROW_TH}>
                  {money(a.size)}
                </th>
                <td data-label="Reward:" className={TD}>
                  {a.rate}%
                </td>
                <td data-label="Reward amount:" className={`px-4 py-3 ${on ? "font-semibold text-deep" : "text-ink/75"}`}>
                  {money(rewardOf(a))}
                </td>
              </tr>
            );
          })}
        </Table>
      </>
    ),
  },
  {
    id: "min-time",
    title: "Minimum trade time – 3 minutes",
    badge: ["block", "Close blocked"],
    key: true,
    body: () => (
      <>
        <p className={P}>
          Every trade stays open for at least 3 minutes. You cannot close a trade until 3 minutes have passed from the
          moment it opened.
        </p>
        <ul className={UL}>
          <li>The close button unlocks 3 minutes after the trade opens.</li>
          <li>The 3 minutes are counted separately for each trade.</li>
          <li>Plan your entry knowing the trade will run for at least 3 minutes, and the profit limits still apply during that time.</li>
        </ul>
        <Example label="How it works">
          <TradeTimer />
        </Example>
      </>
    ),
  },
  {
    id: "hedge",
    title: "Opposite trade wait – 5 minutes, no hedging",
    badge: ["close", "Not allowed"],
    key: true,
    body: () => (
      <>
        <p className={P}>
          After you open a trade, wait at least 5 minutes before you open a trade in the opposite direction on the same
          instrument. This applies both ways: a sell then a buy, or a buy then a sell.
        </p>
        <p className={P}>Opening the opposite trade within 5 minutes is a hedge, and hedging under 5 minutes is not allowed.</p>
        <Example>
          <Timeline
            steps={[
              ["10:00", "You sell EURUSD."],
              ["10:03", "A buy on EURUSD is not allowed, only 3 minutes have passed.", "bad"],
              ["10:05 or later", "You can buy EURUSD.", "ok"],
              ["10:01", "A buy on GBPUSD is fine, it is a different instrument.", "ok"],
            ]}
          />
        </Example>
      </>
    ),
  },
  {
    id: "news",
    title: "News trading – 10 minutes before and after red events",
    badge: ["close", "Not allowed"],
    body: () => (
      <>
        <p className={P}>
          Trading is not allowed from 10 minutes before to 10 minutes after a high-impact (red) news event. During this
          20-minute window you cannot open or close trades.
        </p>
        <p className={P}>
          Red events are the high-impact releases marked red on the economic calendar. Check the calendar before you
          trade.
        </p>
        <Example>
          <NewsWindow />
          <Timeline
            steps={[
              ["14:30", "A red news event is at 14:30."],
              ["14:20", "From 14:20 to 14:40, trading is not allowed.", "bad"],
              ["14:40", "You can trade again from 14:40.", "ok"],
            ]}
          />
        </Example>
      </>
    ),
  },
  {
    id: "days",
    title: "Minimum trading days – 1",
    body: () => <p className={P}>You can pass on your first trading day.</p>,
  },
  {
    id: "paid",
    title: "Getting paid – instant payout",
    badge: ["pass", "Instant"],
    body: (v) => (
      <>
        <p className={P}>
          The reward is paid instantly. As soon as the account passes, the reward is sent to your saved payout method,
          with no waiting period.
        </p>
        <ul className={UL}>
          <li>Your identity check (KYC) must be approved and a payout method saved before the account passes.</li>
          <li>The payment also shows on your Rewards page.</li>
        </ul>
        <Example>
          {v.size} account passes at the 95% loss target: <Hi>{v.reward}</Hi> is sent to your payout method straight
          away.
        </Example>
      </>
    ),
  },
  {
    id: "profit",
    title: "No profit payout",
    badge: ["info", "No reward"],
    body: () => <p className={P}>Trading profit is not paid out. A profit-limit breach ends the account with no reward.</p>,
  },
  {
    id: "side",
    title: "Our side",
    body: () => (
      <p className={P}>We mirror your trades in reverse with our liquidity provider. This means PipzeFlip gains when you lose.</p>
    ),
  },
  {
    id: "summary",
    title: "Summary: what happens if a rule is broken",
    body: () => (
      <Table label="What happens if a rule is broken" head={["Event", "Result"]}>
        {SUMMARY.map(([event, result, tone]) => (
          <tr key={event}>
            <th scope="row" className={ROW_TH}>
              {event}
            </th>
            <td data-label="Result:" className={TD}>
              <Result tone={tone}>{result}</Result>
            </td>
          </tr>
        ))}
      </Table>
    ),
  },
];

const FAN = [
  { stat: "3%", label: "Daily profit limit", cls: "left-0 top-12 -rotate-[9deg] bg-white/[0.08] text-white ring-white/20" },
  { stat: "95%", label: "Loss target", cls: "left-[26%] top-0 z-10 rotate-[2deg] bg-yellow text-ink ring-yellow" },
  { stat: "3 min", label: "Minimum trade time", cls: "right-0 top-36 z-20 rotate-[8deg] bg-white text-deep ring-white" },
];

export default function RulesCenter() {
  const [index, setIndex] = useState(DEFAULT_ACCOUNT);
  const [query, setQuery] = useState("");
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [current, setCurrent] = useState(RULES[0].id);
  const cards = useRef<Record<string, HTMLElement | null>>({});
  const account = ACCOUNTS[index];
  const v = valuesFor(account);

  function search(e: ChangeEvent<HTMLInputElement>) {
    const q = e.target.value;
    setQuery(q);
    const t = q.trim().toLowerCase();
    const miss = new Set<string>();
    if (t) {
      for (const r of RULES) {
        if (!cards.current[r.id]?.textContent?.toLowerCase().includes(t)) miss.add(r.id);
      }
    }
    setHidden(miss);
  }

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const el of Object.values(cards.current)) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  const found = RULES.length - hidden.size;
  const t = query.trim();
  const at = RULES.findIndex((r) => r.id === current);

  return (
    <>
      <section className="dark-zone brand-band relative isolate overflow-hidden rounded-b-[2.5rem] pb-14 pt-32 text-white sm:rounded-b-[3.5rem] sm:pb-20 sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="grid-lines absolute inset-0" />
          <div className="glow absolute -right-48 -top-48 h-[36rem] w-[52rem]" />
        </div>
        <div className="shell">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
            <div>
              <Kicker tone="dark" className="animate-rise">
                Account rules and guidelines
              </Kicker>
              <h1 className="mt-6 animate-flip-line font-display text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.035em] [--d:100ms]">
                How can we <span className="text-yellow">help?</span>
              </h1>
              <div className="relative mt-8 max-w-xl animate-rise [--d:200ms]">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-purple" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={search}
                  placeholder="Search rules, e.g. news, hedge, 3 minutes"
                  aria-label="Search the rules"
                  autoComplete="off"
                  className="h-15 w-full rounded-2xl bg-white pl-13 pr-6 text-base text-ink shadow-[0_24px_48px_-20px_rgb(0_0_0/0.55)] ring-4 ring-white/10 placeholder:text-muted focus-visible:outline-3 focus-visible:outline-yellow"
                />
              </div>
              <p aria-live="polite" className="mt-2.5 min-h-6 pl-2 text-sm text-lilac-200">
                {t ? (found ? `${found} rule${found > 1 ? "s" : ""} found. Scroll down to read.` : "No rule matches. Try another word.") : ""}
              </p>
            </div>

            <div aria-hidden="true" className="relative hidden h-76 lg:block">
              {FAN.map((f, k) => (
                <div
                  key={f.stat}
                  style={{ "--d": `${300 + k * 120}ms` }}
                  className={`absolute w-44 animate-rise rounded-2xl p-4 shadow-[0_30px_60px_-25px_rgb(0_0_0/0.6)] ring-1 ring-inset transition-transform duration-500 hover:-translate-y-2 ${f.cls}`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-70">Rule</span>
                  <span className="mt-1 block font-display text-5xl font-semibold leading-none tracking-tight">{f.stat}</span>
                  <span className="mt-3 block border-t border-dashed border-current/30 pt-2 text-xs font-medium opacity-80">
                    {f.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((topic, k) => (
              <li key={topic.href} className="animate-rise" style={{ "--d": `${350 + k * 60}ms` }}>
                <a
                  href={topic.href}
                  className={`group relative grid h-full grid-cols-[4.75rem_minmax(0,1fr)] overflow-clip rounded-2xl ring-1 ring-inset transition-all duration-300 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-yellow ${
                    topic.hot ? "bg-white text-ink ring-yellow" : "bg-white/[0.07] text-white ring-white/15 hover:bg-white/[0.12]"
                  }`}
                >
                  <span
                    className={`flex flex-col items-center justify-center border-r-2 border-dashed px-2 text-center ${
                      topic.hot ? "border-ink/15 bg-yellow text-ink" : "border-white/15 bg-white/[0.06] text-yellow"
                    }`}
                  >
                    <span className="font-display text-[1.65rem] font-semibold leading-none tracking-tight">{topic.stat}</span>
                    <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] opacity-75">{topic.unit}</span>
                  </span>
                  <span className="p-4">
                    <span className="flex items-start justify-between gap-2 font-display text-[1.05rem] font-semibold leading-snug">
                      {topic.title}
                      <span aria-hidden="true" className={`transition-transform duration-300 group-hover:translate-x-1 ${topic.hot ? "text-purple" : "text-yellow"}`}>
                        →
                      </span>
                    </span>
                    <span className={`mt-1 block text-[13.5px] leading-relaxed ${topic.hot ? "text-muted" : "text-lilac-200"}`}>
                      {topic.text}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell grid items-start gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <article>
          <h2 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] font-semibold tracking-[-0.03em]">
            PipzeFlip account rules
          </h2>
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-mint shadow-[0_0_0_3px_rgb(110_240_160/0.3)]" />
            Last updated 17 December 2026. Applies to every PipzeFlip account bought from this date.
          </p>
          <p className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-ink/80">
            PipzeFlip accounts are simulated. You pass by reaching the 95% loss target, and the reward is paid once,
            instantly. This page explains every rule with examples.
          </p>

          <div className="dark-zone brand-band sticky top-24 z-20 mt-7 overflow-clip rounded-3xl p-3 text-white shadow-[0_24px_50px_-24px_rgb(67_24_111/0.7)] sm:top-28 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-3 max-sm:pb-2">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-lilac-300">Examples for</span>
              <span className="font-mono text-[12px] text-lilac-200">
                Fee <b className="text-white">{v.fee}</b> <span className="text-white/30">·</span> Reward{" "}
                <b className="text-yellow">{v.reward}</b> <span className="text-white/30">·</span> {account.rate}%
              </span>
            </div>
            <div role="group" aria-label="Account size for the examples" className="grid grid-cols-4 gap-1.5 rounded-2xl bg-black/20 p-1.5 sm:grid-cols-8">
              {ACCOUNTS.map((a, i) => (
                <button
                  key={a.size}
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                  className="h-10 rounded-xl text-sm font-semibold text-lilac-200 transition-all hover:bg-white/10 hover:text-white aria-pressed:bg-yellow aria-pressed:text-ink aria-pressed:shadow-[0_8px_20px_-8px_rgb(252_204_40/0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
                >
                  {short(a.size)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 space-y-5">
            {RULES.map((r, i) => {
              const tone = r.badge?.[0] ?? "info";
              return (
                <section
                  key={r.id}
                  id={r.id}
                  ref={(el) => {
                    cards.current[r.id] = el;
                  }}
                  hidden={hidden.has(r.id)}
                  aria-labelledby={`${r.id}-h`}
                  className={`relative grid scroll-mt-64 rounded-3xl bg-white sm:scroll-mt-68 sm:grid-cols-[7.5rem_minmax(0,1fr)] ${
                    r.key ? "shadow-[0_28px_60px_-34px_rgb(252_204_40/1)] ring-2 ring-yellow" : "shadow-[0_20px_50px_-40px_rgb(67_24_111/0.6)] ring-1 ring-line"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`relative rounded-t-3xl border-b-2 border-dashed border-black/10 px-5 py-4 sm:rounded-l-3xl sm:rounded-tr-none sm:border-b-0 sm:border-r-2 sm:px-5 sm:py-6 ${STUB[tone]}`}
                  >
                    <div className="flex items-baseline gap-3 sm:sticky sm:top-64 sm:flex-col sm:items-start sm:gap-0">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] opacity-60">Rule</span>
                      <span className="font-display text-[2.25rem] font-semibold leading-none tracking-[-0.05em] sm:mt-1.5 sm:text-[3.4rem]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="ml-auto font-mono text-[11px] tracking-[0.14em] opacity-50 sm:ml-0 sm:mt-2.5 sm:border-t-2 sm:border-current/20 sm:pt-2">
                        of {RULES.length}
                      </span>
                    </div>
                    {r.key && (
                      <span className="hazard absolute bottom-0 left-0 h-1.5 w-full rounded-bl-3xl max-sm:hidden" />
                    )}
                    <span className="absolute -bottom-2.5 -left-2.5 size-5 rounded-full bg-paper sm:-right-2.5 sm:-top-2.5 sm:bottom-auto sm:left-auto" />
                    <span className="absolute -bottom-2.5 -right-2.5 size-5 rounded-full bg-paper sm:-bottom-2.5 sm:-right-2.5" />
                  </div>

                  <div className="min-w-0 space-y-4 p-5 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <h3 id={`${r.id}-h`} className="min-w-0 flex-1 font-display text-xl font-semibold tracking-tight text-ink sm:text-[1.4rem]">
                        <span className="sr-only">{i + 1}. </span>
                        {r.title}
                      </h3>
                      {r.badge && (
                        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-semibold ${BADGE[r.badge[0]]}`}>
                          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                          {r.badge[1]}
                        </span>
                      )}
                    </div>
                    {r.body(v)}
                  </div>
                </section>
              );
            })}
          </div>
        </article>

        <nav aria-label="On this page" className="sticky top-28 hidden rounded-3xl bg-white p-4 text-sm ring-1 ring-line lg:block">
          <div className="flex items-center justify-between px-2">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-purple">On this page</p>
            <p aria-hidden="true" className="font-mono text-[11px] text-muted">
              {String(at + 1).padStart(2, "0")}/{RULES.length}
            </p>
          </div>
          <span aria-hidden="true" className="mx-2 mt-2.5 block h-1 overflow-clip rounded-full bg-lilac-100">
            <span className="block h-full rounded-full bg-purple transition-[width] duration-500" style={{ width: `${((at + 1) / RULES.length) * 100}%` }} />
          </span>
          <ol className="mt-3 space-y-0.5">
            {RULES.map((r, i) => (
              <li key={r.id}>
                <a
                  href={`#${r.id}`}
                  aria-current={current === r.id ? "true" : undefined}
                  className="group flex items-baseline gap-2.5 rounded-xl px-2 py-1.5 leading-snug text-muted transition-colors hover:bg-lilac-50 hover:text-purple aria-[current]:bg-deep aria-[current]:text-white"
                >
                  <span className="font-mono text-[11px] text-lilac-500 group-aria-[current]:text-yellow">{String(i + 1).padStart(2, "0")}</span>
                  <span>{r.title.split(" – ")[0]}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>
    </>
  );
}

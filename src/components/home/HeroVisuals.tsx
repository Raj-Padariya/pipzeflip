import { usd, type Account } from "@/data/site";

export type VisualProps = { a: Account; f: number; p: number; balance: number; lossPct: number; unlocked: boolean; reward: number };

const short = (n: number) => (n >= 1000 ? `$${n / 1000}k` : usd(n));

/* Option 1: the account card's balance drains; at -95% the card flips to the payout card. */
export function CardFlip({ a, balance, lossPct, unlocked, reward }: VisualProps) {
  return (
    <div className="mx-auto mt-6 w-full max-w-md [perspective:1400px]">
      <div className={`cf-card relative aspect-[1.586] w-full ${unlocked ? "cf-flipped" : ""}`}>
        <div className="cf-face cf-front absolute inset-0 flex flex-col justify-between overflow-clip rounded-[1.4rem] p-5 sm:p-6">
          <div className="flex items-start justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">PipzeFlip · {short(a.size)} account</span>
            <span className="cf-chip h-7 w-10 rounded-md" />
          </div>
          <div>
            <p className="text-xs text-white/55">Balance</p>
            <p className="font-display text-5xl font-semibold tabular-nums tracking-tight">{usd(balance)}</p>
            <p className="mt-1 font-mono text-xs tabular-nums text-salmon">{usd(balance - a.size)} lost</p>
          </div>
          <div>
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
              <span>Lose 95% to flip</span>
              <span className="tabular-nums">-{lossPct}%</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-salmon" style={{ width: `${Math.min(100, (lossPct / 95) * 100)}%` }} />
            </div>
          </div>
        </div>

        <div className="cf-face cf-back absolute inset-0 flex flex-col justify-between overflow-clip rounded-[1.4rem] p-5 text-ink sm:p-6">
          <div className="flex items-start justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/60">PipzeFlip · Payout card</span>
            <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-mint">Paid</span>
          </div>
          <div>
            <p className="text-xs font-medium text-ink/60">Your payout</p>
            <p className="font-display text-6xl font-bold tabular-nums tracking-tight">+{usd(reward)}</p>
            <p className="mt-1 text-xs font-medium text-ink/65">
              {a.rate}% of {usd(a.size)}, paid to you
            </p>
          </div>
          <p className="font-mono text-sm tracking-[0.3em] text-ink/55">•••• •••• •••• FLIP</p>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-lilac-300">
        {unlocked ? "Flipped. Your loss is now your payout." : "Lose 95% of the account and the card flips to your payout."}
      </p>
    </div>
  );
}

const TRADES = [
  ["09:41", "EURUSD", 0.08],
  ["10:12", "XAUUSD", 0.12],
  ["10:47", "GBPJPY", 0.1],
  ["11:30", "NAS100", 0.14],
  ["12:18", "USDJPY", 0.09],
  ["13:05", "XAUUSD", 0.15],
  ["14:22", "BTCUSD", 0.13],
  ["15:48", "US30", 0.19],
] as const;
const CUM = TRADES.map((_, i) => TRADES.slice(0, i + 1).reduce((s, t) => s + t[2], 0));

/* Option 2: losing trades print on a receipt; at -95% a payout cheque comes out beside it. */
export function TradeLog({ a, f, balance, unlocked, reward }: VisualProps) {
  const lost = 1 - f;
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      <div className="tl-paper relative rounded-t-xl px-4 pb-7 pt-4 font-mono text-ink">
        <div className="flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/55">
          <span>Trade log</span>
          <span>{short(a.size)} account</span>
        </div>
        <ul className="mt-3 space-y-1.5 border-y border-dashed border-ink/25 py-3 text-xs">
          {TRADES.map(([time, sym, v], i) => (
            <li key={time} className={`flex justify-between gap-2 ${CUM[i] <= lost + 0.001 ? "tl-row" : "invisible"}`}>
              <span className="text-ink/50">{time}</span>
              <span className="flex-1 font-semibold">{sym}</span>
              <span className="font-semibold tabular-nums text-[#c2332f]">{usd(-Math.round(v * a.size))}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between text-xs">
          <span className="text-ink/55">Balance</span>
          <span className="font-semibold tabular-nums">{usd(balance)}</span>
        </div>
        <div className="mt-1 flex justify-between text-sm font-bold">
          <span>Total loss</span>
          <span className="tabular-nums text-[#c2332f]">{usd(balance - a.size)}</span>
        </div>
      </div>

      <div className="tl-paper relative flex flex-col rounded-t-xl px-4 pb-7 pt-4 font-mono text-ink">
        <div className="flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/55">
          <span>Payout cheque</span>
          <span>No. 0095</span>
        </div>
        <div className="mt-3 grid flex-1 place-items-center border-y border-dashed border-ink/25 py-3">
          {unlocked ? (
            <div className="tl-cheque relative w-full">
              <p className="text-xs text-ink/50">Pay to</p>
              <p className="border-b border-ink/25 pb-1 font-display text-lg font-semibold">You</p>
              <p className="mt-3 font-display text-4xl font-bold tabular-nums tracking-tight text-[#1f9e57]">+{usd(reward)}</p>
              <span className="tl-stamp absolute right-0 top-8 rounded-md border-[3px] border-[#1f9e57] px-2 py-0.5 font-display text-lg font-black tracking-widest text-[#1f9e57]">PAID</span>
            </div>
          ) : (
            <p className="text-center text-[11px] uppercase leading-relaxed tracking-[0.2em] text-ink/40">
              Prints at -95%
            </p>
          )}
        </div>
        <div className="mt-3 flex justify-between text-xs">
          <span className="text-ink/55">Reward</span>
          <span className="font-semibold tabular-nums">{Math.round((reward / a.size) * 100)}% of {usd(a.size)}</span>
        </div>
        <div className="mt-1 flex justify-between text-sm font-bold">
          <span>Payout</span>
          <span className={`tabular-nums ${unlocked ? "text-[#1f9e57]" : "text-ink/35"}`}>{unlocked ? `+${usd(reward)}` : usd(0)}</span>
        </div>
      </div>
    </div>
  );
}

const CW = 480;
const CH = 300;
const CL = 60;
const CT = 18;
const CB = CH - 26;
const cx = (q: number) => CL + q * (CW - CL - 8);
const cy = (v: number) => CT + (1 - v) * (CB - CT);
const smooth = (q: number) => (1 + Math.cos(Math.PI * q)) / 2;
// A trader's equity curve: the steady drain with a few gentle swings on top.
const eq = (q: number) => Math.max(0, smooth(q) + 0.035 * Math.sin(q * 34) * Math.sin(Math.PI * q));

/* Option 3: a prop-firm style equity chart; the payout ticket sits in its own column. */
export function TerminalChart({ a, p, balance, lossPct, unlocked, reward }: VisualProps) {
  const steps = Math.max(1, Math.round(p * 80));
  const pts = Array.from({ length: steps + 1 }, (_, i) => (i / steps) * p);
  const line = pts.map((q, i) => `${i ? "L" : "M"}${cx(q).toFixed(1)} ${cy(eq(q)).toFixed(1)}`).join("");
  const hx = cx(p);
  const hy = cy(eq(p));
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-[1.7fr_1fr]">
      <div className="rounded-2xl bg-black/25 p-3 ring-1 ring-inset ring-white/10">
        <div className="flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="text-white/60">Equity · {short(a.size)}</span>
          <span className="tabular-nums text-salmon">{usd(balance)}</span>
        </div>
        <svg viewBox={`0 0 ${CW} ${CH}`} aria-hidden="true" className="mt-2 block h-auto w-full font-mono">
          {[1, 0.5, 0].map((v) => (
            <g key={v}>
              <line x1={CL} x2={CW - 8} y1={cy(v)} y2={cy(v)} stroke="white" strokeOpacity="0.07" />
              <text x={CL - 8} y={cy(v) + 6} fontSize="18" textAnchor="end" fill="white" fillOpacity="0.5">
                {short(a.size * v)}
              </text>
            </g>
          ))}
          <line x1={CL} x2={CW - 8} y1={cy(0.05)} y2={cy(0.05)} stroke="#ff6b6b" strokeDasharray="6 5" />
          <text x={CW - 10} y={cy(0.05) - 10} fontSize="18" textAnchor="end" fill="#ff8a80">
            Max loss -95%
          </text>
          <path d={`${line}L${hx} ${CB}L${CL} ${CB}Z`} fill="#ffb4a9" fillOpacity="0.12" />
          <path d={line} fill="none" stroke="#ffb4a9" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx={hx} cy={hy} r="5" fill="#ffb4a9" stroke="#1a041f" strokeWidth="2" />
        </svg>
        <div className="flex justify-between px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
          <span>Open</span>
          <span className="tabular-nums text-salmon">-{lossPct}%</span>
          <span>Close</span>
        </div>
      </div>

      {unlocked ? (
        <div className="tc-ticket flex flex-col justify-between rounded-2xl bg-mint p-4 text-ink shadow-[0_30px_60px_-25px_rgb(110_240_160/0.7)]">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-ink text-mint">
              <svg viewBox="0 0 12 12" className="size-3.5">
                <path d="M2.5 6.5l2.2 2.2L9.5 3.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">Payout approved</span>
          </div>
          <div>
            <p className="font-display text-4xl font-bold tabular-nums tracking-tight">+{usd(reward)}</p>
            <p className="mt-1 text-xs font-medium text-ink/65">Sent to you · {a.rate}% of {usd(a.size)}</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-between rounded-2xl border border-dashed border-white/15 p-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">Payout · pending</span>
          <div>
            <p className="font-display text-4xl font-semibold tabular-nums text-white/35">{usd(reward)}</p>
            <p className="mt-1 text-xs text-white/50">Approved when equity hits the -95% line</p>
            <div className="mt-3 h-1.5 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-mint/70" style={{ width: `${Math.min(100, (lossPct / 95) * 100)}%` }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

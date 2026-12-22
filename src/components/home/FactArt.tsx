import { ACCOUNTS, feePctOf, usd } from "@/data/site";

// Pictures for the key facts stage (KeyFacts.tsx). Pieces with xf-* classes build in on scroll, see globals.css.

const short = (n: number) => (n >= 1000 ? `$${n / 1000}k` : `$${n}`);
const TOP_RATE = Math.max(...ACCOUNTS.map((a) => a.rate));
const LIMITS = [
  { label: "Daily", pct: 3 },
  { label: "Total", pct: 5 },
];
const LIMIT_SCALE = 6;

/** The eight sizes as split-flap tiles laid on a tilted board. */
export function SizeArt() {
  return (
    <div className="relative grid h-full place-items-center [perspective:1100px]">
      <span className="absolute inset-x-[10%] top-1/2 h-1/2 -translate-y-1/4 rounded-full bg-[radial-gradient(closest-side,rgb(252_204_40/0.3),transparent)]" />
      <div className="grid w-full max-w-[30rem] grid-cols-4 gap-2.5 [transform-style:preserve-3d] [transform:rotateX(38deg)_rotateZ(-10deg)] sm:gap-3.5">
        {ACCOUNTS.map((a, k) => (
          <span
            key={a.size}
            className={`xf-tile relative grid aspect-[4/5] place-items-center rounded-xl bg-ink font-mono text-[clamp(0.85rem,4.6cqw,1.7rem)] font-semibold tracking-tight shadow-[0_7px_0_#0c0210,0_26px_30px_-12px_rgb(0_0_0/0.75)] before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:rounded-t-xl before:bg-white/6 after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-black/60 ${
              k === 0 || k === ACCOUNTS.length - 1 ? "text-yellow" : "text-white"
            }`}
            style={{ "--k": k }}
          >
            {short(a.size)}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The fee as a slice of the account: a ring for the $500 example, and a receipt of every size. */
export function FeeArt() {
  const example = ACCOUNTS[0];
  return (
    <div className="flex h-full items-center justify-center gap-5 @sm:justify-between">
      <div
        className="xf-sweep xf-ring grid size-[min(100cqw,100cqh,20rem)] shrink-0 place-items-center rounded-full shadow-[0_30px_50px_-25px_rgb(26_4_31/0.55)] @sm:size-[min(55cqw,100cqh,20rem)]"
        style={{ "--to": `${feePctOf(example)}%`, "--ring-on": "var(--color-deep)", "--ring-off": "rgb(255 255 255 / 0.6)" }}
      >
        <p className="grid aspect-square w-[68%] place-content-center rounded-full bg-white text-center">
          <span className="font-display text-[clamp(1.6rem,9cqw,3rem)] font-semibold leading-none tracking-tight text-deep">
            {feePctOf(example)}%
          </span>
          <span className="mt-2 font-mono text-[10px] text-muted sm:text-xs">
            {usd(example.fee)} for {usd(example.size)}
          </span>
        </p>
      </div>
      <ul className="hidden min-w-0 max-w-60 flex-1 rounded-2xl bg-white p-3 font-mono text-xs shadow-[0_24px_40px_-24px_rgb(26_4_31/0.5)] @sm:grid">
        {ACCOUNTS.map((a, k) => (
          <li
            key={a.size}
            className={`xf-tile flex justify-between gap-4 rounded-lg px-3 py-1.5 ${k === 0 ? "bg-deep text-white" : "text-muted"}`}
            style={{ "--k": k }}
          >
            <span>{usd(a.size)}</span>
            <span className={`font-semibold ${k === 0 ? "text-yellow" : "text-ink"}`}>{usd(a.fee)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Both profit limits as tubes on one 0-6% scale. Past a limit (the stripes) the account closes. */
export function LimitArt() {
  return (
    <div className="flex h-full justify-center gap-4 @sm:gap-8">
      <ol className="flex flex-col-reverse justify-between pb-8 font-mono text-[10px] text-lilac-500 sm:text-[11px]">
        {Array.from({ length: LIMIT_SCALE + 1 }, (_, n) => (
          <li key={n} className="-my-1.5">
            {n}%
          </li>
        ))}
      </ol>
      {LIMITS.map((limit, k) => {
        const at = (limit.pct / LIMIT_SCALE) * 100;
        return (
          <div key={limit.label} className="flex w-16 flex-col items-center gap-3 @sm:w-28">
            <div className="relative w-full flex-1 overflow-clip rounded-2xl bg-lilac-50 ring-1 ring-inset ring-line">
              <span className="hazard absolute inset-x-0 top-0" style={{ height: `${100 - at}%` }} />
              <span
                className="xf-bar absolute inset-x-0 bottom-0 bg-linear-to-t from-deep to-purple"
                style={{ height: `${at}%`, "--k": k * 3 }}
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-yellow" />
              </span>
              <span
                className="xf-tile absolute inset-x-1.5 rounded-full bg-white py-1 text-center font-display text-sm font-semibold text-purple shadow-md @md:text-base"
                style={{ bottom: `calc(${at}% - 2.5rem)`, "--k": k * 3 + 4 }}
              >
                {limit.pct}%
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{limit.label}</span>
          </div>
        );
      })}
    </div>
  );
}

/** The reward rate of each size, from 40% on $500 up to 61% on $10k. */
export function RateArt() {
  return (
    <div className="relative flex h-full gap-1.5 pt-6 @md:gap-3">
      {ACCOUNTS.map((a, k) => {
        const top = k === ACCOUNTS.length - 1;
        const height = `${(a.rate / TOP_RATE) * 88}%`;
        return (
          <div key={a.size} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <div className="relative w-full flex-1 [perspective:400px]">
              <span
                className={`xf-tile absolute inset-x-0 text-center font-mono text-[10px] font-semibold sm:text-xs ${top ? "text-yellow" : "text-mint"}`}
                style={{ bottom: `calc(${height} + 0.4rem)`, "--k": k }}
              >
                {a.rate}%
              </span>
              <span
                className={`xf-bar absolute inset-x-0 bottom-0 rounded-t-lg sm:rounded-t-xl ${
                  top
                    ? "bg-linear-to-t from-yellow/30 to-yellow shadow-[0_0_40px_rgb(252_204_40/0.45)]"
                    : "bg-linear-to-t from-mint/5 to-mint/80"
                }`}
                style={{ height, "--k": k }}
              />
            </div>
            <span className="font-mono text-[10px] text-white/50 sm:text-[11px]">{short(a.size)}</span>
          </div>
        );
      })}
    </div>
  );
}

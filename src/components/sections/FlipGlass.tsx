import type { ReactNode } from "react";
import { ACCOUNTS, rewardOf, usd } from "@/data/site";

const A = ACCOUNTS[0];
const TOP = "M14 10C14 40 34 52 38 60L42 60C46 52 66 40 66 10Z";
const BOTTOM = "M38 60C34 68 14 80 14 110L66 110C66 80 46 68 42 60Z";

const STEPS = ["Trade & lose", "Hit -100%", "We pay you"];

// Labels point at the bulbs, so they swap with the sand when the glass flips.
function Tag({ pre, post }: { pre: [string, ReactNode]; post: [string, ReactNode] }) {
  return (
    <div className="relative grid pl-5">
      <span aria-hidden="true" className="absolute left-0 top-1/2 flex w-4 -translate-y-1/2 items-center">
        <span className="size-1.5 rounded-full bg-deep/40" />
        <span className="h-px flex-1 bg-deep/25" />
      </span>
      {[pre, post].map(([label, value], k) => (
        <div key={label + k} className={`col-start-1 row-start-1 ${k ? "hg-post" : "hg-pre"}`}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-deep/55">{label}</p>
          <div className="font-display text-[1.4rem] font-bold leading-tight min-[400px]:text-[1.7rem] tabular-nums tracking-tight">{value}</div>
        </div>
      ))}
    </div>
  );
}

// An hourglass: the balance drains to zero, then the glass flips and the sand turns into the reward.
export default function FlipGlass() {
  return (
    <figure className="w-full max-w-[30rem] rounded-3xl bg-white/75 p-4 shadow-[0_20px_40px_-24px_rgb(67_24_111/0.45)] ring-1 ring-deep/10 backdrop-blur-md">
      <div className="flex items-stretch gap-3">
      <svg viewBox="0 0 80 120" aria-hidden="true" className="h-30 w-20 shrink-0 overflow-visible min-[400px]:h-36 min-[400px]:w-24">
        <defs>
          <clipPath id="hg-top">
            <path d={TOP} />
          </clipPath>
          <clipPath id="hg-bottom">
            <path d={BOTTOM} />
          </clipPath>
        </defs>
        <g className="hg-glass">
          <path d={`${TOP}${BOTTOM}`} fill="rgb(255 255 255 / 0.6)" />
          <g clipPath="url(#hg-top)">
            <rect x="10" y="20" width="60" height="40" className="hg-sand-top" />
          </g>
          <line x1="40" y1="60" x2="40" y2="108" className="hg-stream" strokeWidth="1.6" strokeDasharray="2 3" />
          <g clipPath="url(#hg-bottom)">
            <rect x="10" y="76" width="60" height="34" className="hg-sand-bottom" />
          </g>
          <path d="M14 10C14 40 34 52 38 60C34 68 14 80 14 110M66 10C66 40 46 52 42 60C46 68 66 80 66 110" fill="none" stroke="#43186f" strokeOpacity=".35" strokeWidth="1.5" />
          <rect x="6" y="3" width="68" height="8" rx="3" fill="#43186f" />
          <rect x="6" y="109" width="68" height="8" rx="3" fill="#43186f" />
        </g>
      </svg>

      <div className="flex min-w-0 flex-1 flex-col justify-between py-1.5">
        <Tag
          pre={["Your balance", <span key="b" className="hg-balance text-[#e2553f]" />]}
          post={[
            "Your reward",
            <span key="r" className="flex items-center gap-2 text-[#1f9d5c]">
              +{usd(rewardOf(A))}
              <span className="rounded-full bg-mint/30 px-2 py-0.5 font-sans text-[10px] max-[379px]:hidden font-bold uppercase tracking-wider">Paid</span>
            </span>,
          ]}
        />
        <Tag
          pre={["Lost in trades", <span key="l" className="hg-lost text-ink/45" />]}
          post={["Your balance", <span key="z" className="text-ink/30">$0</span>]}
        />
      </div>
      </div>

      <figcaption className="sr-only">
        Your {usd(A.size)} balance drains to $0 as you lose. At -100% the glass flips and the sand becomes your {usd(rewardOf(A))} reward.
      </figcaption>
      <ol aria-hidden="true" className="mt-4 grid grid-cols-3 gap-1.5">
        {STEPS.map((s, k) => (
          <li key={s} className={`hg-step hg-s${k + 1} flex items-center justify-center gap-1.5 rounded-xl px-1.5 py-1.5 text-center text-[10.5px] font-semibold leading-tight sm:justify-start sm:rounded-full sm:py-1 sm:pl-1 sm:pr-2 sm:text-left sm:text-[11px]`}>
            <span className="hg-num hidden size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold sm:grid">{k + 1}</span>
            <span className="sm:truncate">{s}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

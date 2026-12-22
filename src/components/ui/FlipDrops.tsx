import type { CSSProperties } from "react";
import { ACCOUNTS, rewardOf, usd } from "@/data/site";

// Loss chips that fall and flip over into payouts partway down.
const DROPS = [
  { x: 6, dur: 11, del: 0, s: 0.8, a: 1 },
  { x: 17, dur: 14, del: -6, s: 0.6, a: 6 },
  { x: 29, dur: 12, del: -3, s: 0.9, a: 0 },
  { x: 41, dur: 15, del: -9, s: 0.55, a: 7 },
  { x: 53, dur: 13, del: -1.5, s: 0.7, a: 6 },
  { x: 64, dur: 11.5, del: -7.5, s: 0.95, a: 1 },
  { x: 76, dur: 14.5, del: -4, s: 0.6, a: 0 },
  { x: 87, dur: 12.5, del: -10, s: 0.85, a: 7 },
  { x: 95, dur: 13.5, del: -2.5, s: 0.65, a: 1 },
];

const short = (n: number) => (n >= 1000 ? `$${n / 1000}k` : usd(n));

export default function FlipDrops() {
  return DROPS.map((d, i) => (
    <div
      key={i}
      className="mb-drop absolute inset-y-0 w-0"
      style={{ left: `${d.x}%`, "--dur": `${d.dur}s`, "--del": `${d.del}s`, "--s": d.s } as CSSProperties}
    >
      <div className="mb-chip">
        <span className="mb-face bg-salmon/15 text-salmon">{usd(-ACCOUNTS[d.a].size)}</span>
        <span className="mb-face mb-back bg-yellow/15 text-yellow">+{short(rewardOf(ACCOUNTS[d.a]))}</span>
      </div>
    </div>
  ));
}

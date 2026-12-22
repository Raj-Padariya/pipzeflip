import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ReadBeforeBuy from "@/components/sections/ReadBeforeBuy";
import { Info } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";
import { ACCOUNTS, REWARD_PAGE as PAGE, lossTargetOf, netOf, rewardOf, signedUsd, usd } from "@/data/site";

export const metadata: Metadata = { title: "Reward" };

const CARD = "overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_60px_-45px_rgb(67_24_111/0.5)] ring-1 ring-inset ring-line";
const TITLE = "border-b border-line px-6 py-6 font-display text-2xl font-semibold tracking-tight sm:px-8 sm:text-3xl";
const CELL = "px-4 first:pl-6 last:pr-6 last:text-right sm:first:pl-8 sm:last:pr-8";
const TH = `${CELL} py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted`;
const TD = `${CELL} py-5 font-mono tabular-nums`;

/** Bar showing how much of the account was lost, with a tick at the 95% target. */
function LossMeter({ loss, index }: { loss: number | null; index: number }) {
  return (
    <span aria-hidden="true" className="relative mt-3 block h-1.5 w-full max-w-60 rounded-full bg-lilac-100">
      {loss !== null && (
        <span
          className={`loss-fill absolute inset-y-0 left-0 origin-left rounded-full ${loss >= 95 ? "bg-green" : "bg-salmon"}`}
          style={{ width: `${loss}%`, "--i": index }}
        />
      )}
      <span className="absolute -inset-y-1 left-[95%] w-0.5 rounded-full bg-ink" />
    </span>
  );
}

export default function RewardPage() {
  return (
    <>
      <PageHero kicker={PAGE.kicker} title={PAGE.title} intro={PAGE.intro} />
      <div className="shell space-y-6 py-20 sm:space-y-8 sm:py-28">
        <Reveal className={`tl-card scrub-rise ${CARD}`}>
          <h2 id="reward-example-title" className={TITLE}>
            {PAGE.exampleTitle}
          </h2>
          <div role="region" aria-labelledby="reward-example-title" tabIndex={0} className="overflow-x-auto focus-visible:-outline-offset-2">
            <table aria-labelledby="reward-example-title" className="w-full min-w-[38rem] text-left">
              <thead className="bg-lilac-50">
                <tr>
                  {PAGE.exampleHead.map((head) => (
                    <th key={head} scope="col" className={TH}>
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PAGE.example.map((row, i) => {
                  const passed = row.net.startsWith("+");
                  return (
                    <tr key={row.what} className={passed ? "bg-mint/15" : undefined}>
                      <th scope="row" className={`${CELL} py-5 font-medium text-ink`}>
                        {row.what}
                        <LossMeter loss={row.loss} index={i} />
                      </th>
                      <td className={`${TD} ${passed ? "font-semibold text-green" : ""}`}>{row.reward}</td>
                      <td className={TD}>{row.fee}</td>
                      <td className={`${TD} font-semibold ${passed ? "text-green" : "text-red"}`}>{row.net}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal className={`tl-card scrub-rise ${CARD}`}>
          <h2 id="reward-sizes-title" className={TITLE}>
            {PAGE.tableTitle}
          </h2>
          <div role="region" aria-labelledby="reward-sizes-title" tabIndex={0} className="overflow-x-auto focus-visible:-outline-offset-2">
            <table aria-labelledby="reward-sizes-title" className="w-full min-w-[46rem] text-left">
              <thead className="bg-lilac-50">
                <tr>
                  {PAGE.tableHead.map((head) => (
                    <th key={head} scope="col" className={TH}>
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ACCOUNTS.map((a, i) => {
                  const net = netOf(a);
                  return (
                    <tr key={a.size} className="transition-colors duration-200 hover:bg-lilac-50">
                      <th scope="row" className={`${CELL} py-5 font-display text-lg font-semibold text-ink`}>
                        {usd(a.size)}
                      </th>
                      <td className={TD}>{usd(a.fee)}</td>
                      <td className={TD}>{usd(lossTargetOf(a))}</td>
                      <td className={TD}>
                        <span className="flex items-center gap-3">
                          <span className="w-9">{a.rate}%</span>
                          <span aria-hidden="true" className="h-1.5 w-20 overflow-hidden rounded-full bg-lilac-100">
                            <span
                              className="loss-fill block h-full origin-left rounded-full bg-purple"
                              style={{ width: `${a.rate}%`, "--i": i }}
                            />
                          </span>
                        </span>
                      </td>
                      <td className={`${TD} font-semibold text-green`}>{usd(rewardOf(a))}</td>
                      <td className={`${TD} font-semibold ${net >= 0 ? "text-green" : "text-red"}`}>{signedUsd(net)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal className="flex gap-3 rounded-2xl bg-lilac-100 p-5 text-[15px] leading-relaxed text-deep sm:p-6">
          <Info className="mt-0.5 size-5 shrink-0" />
          <p>{PAGE.note}</p>
        </Reveal>
      </div>
      <ReadBeforeBuy className="pb-24 sm:pb-32" />
    </>
  );
}

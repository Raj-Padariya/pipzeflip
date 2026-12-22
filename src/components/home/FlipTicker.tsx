import { FlipGlyph } from "@/components/ui/icons";
import { ACCOUNTS, STEPS, usd } from "@/data/site";

const COPIES = [0, 1, 2, 3];

/** Two crossing tape bands that slide in opposite directions as the page scrolls. Decorative only. */
export default function FlipTicker() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 -mb-16 mt-12 select-none overflow-x-clip py-10 sm:-mb-20 sm:mt-16 sm:py-14"
    >
      <div className="-mx-12 rotate-[5deg] bg-purple py-3 text-white sm:rotate-[2.5deg] sm:py-4">
        <div className="ticker-r flex w-max">
          {COPIES.map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {ACCOUNTS.map((a) => (
                <span
                  key={a.size}
                  className="flex items-center gap-2.5 pr-8 font-mono text-sm font-medium tabular-nums sm:pr-10 sm:text-base"
                >
                  {usd(a.size)}
                  <span className="text-lilac-400">=</span>
                  <span className="text-yellow">{a.rate}%</span>
                  <FlipGlyph className="ml-5 h-3 w-2.5 text-lilac-400 sm:ml-7" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="-mx-12 -mt-12 -rotate-5 bg-yellow py-3 text-ink shadow-[0_18px_40px_-18px_rgb(26_4_31/0.6)] sm:-mt-15 sm:-rotate-3 sm:py-4">
        <div className="ticker-l flex w-max">
          {COPIES.map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {STEPS.map((step) => (
                <span
                  key={step.title}
                  className="flex items-center gap-6 pr-6 font-display text-lg font-semibold tracking-tight sm:gap-8 sm:pr-8 sm:text-2xl"
                >
                  {step.title}
                  <FlipGlyph className="h-4 w-3.5 sm:h-5 sm:w-4" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import FlipWords from "@/components/ui/FlipWords";
import { Warning } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";

export default function ReadBeforeBuy({ className = "" }: { className?: string }) {
  const paragraphs = [
    <>
      You pay a one-time fee ($1 under 20% of the account size, for example $99 for $500) and it is{" "}
      <strong className="font-semibold text-ink">not refunded</strong>. The reward is all or nothing: you are paid only if
      you lose 95% of the account size under the rules. If you lose 94%, you get nothing.
    </>,
    <>
      This product is not designed for you to earn trading profit. The account closes if equity rises 5% of the account
      size above its lowest point, or 3% in one day, and trading profit is not paid out.
    </>,
    <>It is not a funded-trader program and not an investment. We take the opposite side of your trades.</>,
  ];

  return (
    <section className={`shell ${className}`}>
      <Reveal className="scrub-tilt overflow-clip rounded-[1.75rem] bg-caution text-caution-ink ring-1 ring-inset ring-caution-line">
        <div aria-hidden="true" className="hazard hazard-scroll h-2.5" />
        <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-14">
          <div>
            <span className="grid size-14 place-items-center rounded-2xl bg-yellow text-ink shadow-[0_12px_24px_-12px_rgb(92_66_0/0.6)]">
              <Warning className="size-7" />
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
              <FlipWords text="Read this before you buy" />
            </h2>
          </div>
          <div className="space-y-5">
            {paragraphs.map((text, i) => (
              <div key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid h-7 w-9 place-items-center rounded-lg bg-caution-strong font-mono text-xs font-semibold ring-1 ring-inset ring-caution-line"
                >
                  0{i + 1}
                </span>
                <p className="text-[15.5px] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

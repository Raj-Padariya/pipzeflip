import ButtonLink from "@/components/ui/ButtonLink";
import { ACCOUNTS, HERO, rewardOf, usd } from "@/data/site";
import HeroField from "@/components/home/HeroField";
import PhoneHeroArt from "./PhoneHeroArt";
import FlipGlass from "./FlipGlass";

const FLOW = [
  { label: "Pay", value: usd(ACCOUNTS[0].fee), tone: "bg-white/80 text-ink ring-deep/10", dot: "bg-yellow text-deep" },
  { label: "Lose", value: "100%", tone: "bg-white/80 text-ink ring-deep/10", dot: "bg-salmon text-ink" },
  { label: "Get", value: `+${usd(rewardOf(ACCOUNTS[0]))}`, tone: "bg-deep text-white ring-deep", dot: "bg-mint text-deep" },
];

export default function PhoneHero() {
  return (
    <section className="relative isolate overflow-clip bg-paper pb-4 pt-32 sm:pb-6 sm:pt-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <HeroField level={0} light />
        <div className="absolute -right-40 -top-40 size-[44rem] rounded-full bg-lilac-300/40 blur-3xl" />
        <div className="absolute -left-40 bottom-0 size-[30rem] rounded-full bg-yellow/15 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-paper" />
      </div>

      <div className="shell grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-4">
        <div className="relative min-w-0">
          {/* Frosts the dot field behind the copy; the soft mask keeps it from reading as a box. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-16 -inset-y-14 -z-10 bg-paper/60 backdrop-blur-md [mask-image:radial-gradient(closest-side,#000_65%,transparent)]"
          />
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.2em] text-deep [--d:100ms] sm:text-sm">
            {HERO.kicker.replace(" · ", "\u00a0· ")} <span className="text-yellow [text-shadow:0_0_1px_#43186f]">!</span>
          </p>

          <h1 className="mt-6 w-fit whitespace-nowrap font-display text-[clamp(1.6rem,9.4vw,2.3rem)] font-bold sm:text-[clamp(2.3rem,4.8vw,4rem)] leading-[0.98] tracking-[-0.045em]">
            <span className="block animate-rise text-ink [--d:200ms]">Lose the account.</span>
            <span aria-hidden="true" className="mirror-axis-line my-[0.14em] block h-[2px] w-full origin-left [animation-delay:500ms]" />
            <span className="mirror-word block text-purple [animation-delay:700ms]">Get paid for it.</span>
          </h1>

          <ol aria-label="How it works" className="mt-8 grid animate-rise grid-cols-3 gap-1 text-[10.5px] font-semibold [--d:560ms] min-[380px]:gap-1.5 min-[380px]:text-[11.5px] sm:flex sm:flex-wrap sm:items-center sm:text-[13px]">
            {FLOW.map((s, k) => (
              <li key={s.label} className="flex min-w-0 items-center gap-1.5">
                {k > 0 && (
                  <span aria-hidden="true" className="hidden text-deep/35 sm:inline">
                    →
                  </span>
                )}
                <span className={`flex w-full items-center justify-center gap-1 whitespace-nowrap rounded-full py-1 pl-1 pr-2 ring-1 sm:w-auto sm:gap-1.5 sm:pr-3 ${s.tone}`}>
                  <span className={`grid size-4 shrink-0 place-items-center rounded-full text-[9px] font-bold min-[380px]:size-5 min-[380px]:text-[10px] ${s.dot}`}>{k + 1}</span>
                  {s.label} <span className="tabular-nums">{s.value}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6 animate-rise [--d:640ms]">
            <FlipGlass />
          </div>

          <div className="mt-8 flex animate-rise flex-wrap gap-3 [--d:700ms]">
            <ButtonLink href={HERO.primary.href}>{`Start for ${usd(ACCOUNTS[0].fee)}`}</ButtonLink>
            <ButtonLink href={HERO.secondary.href} variant="ghostLight" arrow={false}>
              {HERO.secondary.label}
            </ButtonLink>
          </div>
        </div>

        <figure
          role="img"
          aria-label="Illustration: one phone pays the account fee; the other shows the account balance draining to $0, the trades printing, then a reward-paid popup with fireworks."
          className="relative mx-auto h-[calc(38rem*var(--z))] w-[calc(36rem*var(--z))] [--z:0.6] max-sm:hidden sm:[--z:0.85] lg:[--z:0.88] xl:[--z:1]"
        >
          <PhoneHeroArt />
        </figure>
      </div>
    </section>
  );
}

import BrandMark from "@/components/brand/BrandMark";
import StepList from "@/components/sections/StepList";
import FlipWords from "@/components/ui/FlipWords";
import Kicker from "@/components/ui/Kicker";
import Reveal from "@/components/ui/Reveal";

export default function Steps() {
  return (
    <section className="dark-zone brand-band tl-steps relative isolate overflow-clip py-24 text-white sm:py-32">
      <div aria-hidden="true" className="glow absolute -left-72 top-0 -z-10 h-[36rem] w-[52rem] opacity-70" />
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Kicker tone="dark">How it works</Kicker>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
            <FlipWords text="From pick to payout, in four steps." />
          </h2>
          <div aria-hidden="true" className="group mt-12 hidden size-36 [perspective:800px] lg:block">
            <div className="coin coin-scroll relative size-full">
              <BrandMark className="size-full" />
              <BrandMark className="size-full" light />
            </div>
          </div>
        </Reveal>
        <StepList tone="dark" />
      </div>
    </section>
  );
}

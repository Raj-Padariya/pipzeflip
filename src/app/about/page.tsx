import type { Metadata } from "next";
import BrandMark from "@/components/brand/BrandMark";
import PageHero from "@/components/sections/PageHero";
import { Building, Users } from "@/components/ui/icons";
import LitWords from "@/components/ui/LitWords";
import Reveal from "@/components/ui/Reveal";
import { ABOUT } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const [statement, group, entity] = ABOUT.paragraphs;
  const cards = [
    { Icon: Users, text: group },
    { Icon: Building, text: entity },
  ];

  return (
    <>
      <PageHero kicker={ABOUT.kicker} title={ABOUT.title} />
      <section className="shell py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <Reveal
            as="p"
            className="lit font-display text-[clamp(1.55rem,3vw,2.5rem)] font-medium leading-[1.25] tracking-[-0.02em] text-ink"
          >
            <LitWords text={statement} />
          </Reveal>
          <div aria-hidden="true" className="group relative mx-auto size-52 [perspective:900px] sm:size-64">
            <span className="absolute -bottom-8 left-1/2 h-8 w-2/3 -translate-x-1/2 rounded-[50%] bg-deep/25 blur-xl" />
            <div className="coin coin-scroll relative size-full">
              <BrandMark className="size-full" />
              <BrandMark className="size-full" light />
            </div>
          </div>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {cards.map(({ Icon, text }, i) => (
            <Reveal
              key={text}
              variant="flip"
              delay={i * 100}
              className="scrub-flip flex gap-5 rounded-[1.75rem] bg-white p-7 ring-1 ring-inset ring-line sm:p-8 md:[--s:var(--i)]"
              style={{ "--i": i }}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-deep text-yellow">
                <Icon className="size-6" />
              </span>
              <p className="text-base leading-relaxed text-ink sm:text-[17px]">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

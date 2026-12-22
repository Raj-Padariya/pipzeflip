import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import StepList from "@/components/sections/StepList";
import Reveal from "@/components/ui/Reveal";
import { HOW_IT_WORKS_PAGE as PAGE } from "@/data/site";

export const metadata: Metadata = { title: "How it works" };

export default function HowItWorksPage() {
  return (
    <>
      <PageHero kicker={PAGE.kicker} title={PAGE.title} intro={PAGE.intro} />
      <div className="shell grid gap-8 py-20 sm:py-28 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-12">
        <StepList tone="light" />
        <Reveal variant="flip" className="scrub-tilt lg:sticky lg:top-28 lg:self-start">
          <div className="dark-zone relative isolate overflow-hidden rounded-[1.75rem] bg-deep p-7 text-white sm:p-9">
            <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
            <div
              aria-hidden="true"
              className="select-none font-display text-[clamp(4.5rem,11vw,7rem)] font-bold leading-[0.9] tracking-[-0.04em]"
            >
              <span className="block text-yellow">FLIP</span>
              <span data-text="FLIP" className="reflect text-mint" />
            </div>
            <p className="mt-6 text-[15.5px] leading-relaxed text-lilac-200">
              <strong className="font-semibold text-white">{PAGE.noteLead}</strong> {PAGE.noteText}
            </p>
          </div>
        </Reveal>
      </div>
    </>
  );
}

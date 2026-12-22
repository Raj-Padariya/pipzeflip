import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";
import { TERMS } from "@/data/site";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <>
      <PageHero kicker={TERMS.kicker} title={TERMS.title} intro={TERMS.intro} />
      <section className="shell py-20 sm:py-28">
        <ul role="list" className="grid gap-4 md:grid-cols-2">
          {TERMS.items.map((item, i) => (
            <Reveal
              as="li"
              key={item}
              variant="flip"
              delay={(i % 2) * 90}
              className="scrub-flip flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-inset ring-line sm:p-7 md:last:col-span-2 md:[--s:var(--i)]"
              style={{ "--i": i % 2 }}
            >
              <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rotate-45 rounded-[2px] bg-yellow ring-2 ring-purple" />
              <p className="text-[15.5px] leading-relaxed text-ink sm:text-base">{item}</p>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}

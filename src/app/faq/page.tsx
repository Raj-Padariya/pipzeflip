import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { Plus } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";
import { FAQ } from "@/data/site";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      <PageHero kicker="FAQ" title="Frequently asked questions" />
      <section className="shell py-20 sm:py-28">
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQ.map((item, i) => (
            <Reveal
              key={item.q}
              delay={Math.min(i, 4) * 60}
              className="scrub-slide"
              style={{ "--dir": i % 2 ? -1 : 1 }}
            >
              <details className="faq rounded-2xl bg-white ring-1 ring-inset ring-line transition-shadow duration-300 open:shadow-[0_24px_50px_-30px_rgb(67_24_111/0.45)] open:ring-purple/25">
                <summary className="flex cursor-pointer items-center gap-4 rounded-2xl p-4 [perspective:500px] sm:gap-5 sm:p-5">
                  <span aria-hidden="true" className="qa size-10 shrink-0 rounded-xl font-mono text-sm font-semibold">
                    <span className="bg-lilac-100 text-purple">Q</span>
                    <span className="bg-yellow text-ink">A</span>
                  </span>
                  <span className="flex-1 font-display text-[17px] font-semibold leading-snug sm:text-lg">{item.q}</span>
                  <Plus className="faq-plus size-5 shrink-0 text-purple" />
                </summary>
                <div className="faq-answer pb-5 pl-[4.5rem] pr-5 sm:pl-20 sm:pr-6">
                  <p className="text-[15.5px] leading-relaxed text-muted">{item.a}</p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

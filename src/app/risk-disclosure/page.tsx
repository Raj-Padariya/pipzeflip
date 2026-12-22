import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";
import { RISK } from "@/data/site";

export const metadata: Metadata = { title: "Risk" };

export default function RiskPage() {
  return (
    <>
      <PageHero kicker={RISK.kicker} title={RISK.title} />
      <section className="shell py-20 sm:py-28">
        <Reveal className="mx-auto max-w-4xl overflow-clip rounded-[1.75rem] bg-white shadow-[0_30px_60px_-45px_rgb(67_24_111/0.5)] ring-1 ring-inset ring-line">
          <div aria-hidden="true" className="hazard hazard-scroll h-2.5" />
          <div className="divide-y divide-line">
            {RISK.paragraphs.map((text, i) => (
              <div
                key={text}
                className="scrub-rise grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3 px-6 py-6 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:px-9 sm:py-7"
              >
                <span aria-hidden="true" className="pt-0.5 font-mono text-sm font-semibold text-purple">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-base leading-relaxed text-ink sm:text-[17px]">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}

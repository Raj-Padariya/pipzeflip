import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";
import { RULES } from "@/data/site";

export const metadata: Metadata = { title: "Rules" };

const NOTCH = "absolute -right-2 size-4 rounded-full bg-paper";

export default function RulesPage() {
  return (
    <>
      <PageHero kicker="Rules" title="Account rules" />
      <section className="shell py-20 sm:py-28">
        <ol role="list" className="mx-auto max-w-4xl space-y-3 sm:space-y-4">
          {RULES.map((rule, i) => (
            <Reveal
              as="li"
              key={rule.lead}
              variant="flip"
              className="group scrub-drum grid grid-cols-[4.25rem_minmax(0,1fr)] overflow-hidden rounded-2xl bg-white ring-1 ring-inset ring-line sm:grid-cols-[5.5rem_minmax(0,1fr)]"
            >
              <span aria-hidden="true" className="relative flex justify-center bg-deep pt-5 sm:pt-6">
                <span className={`${NOTCH} -top-2`} />
                <span className={`${NOTCH} -bottom-2`} />
                <span className="tile-flip relative grid size-10 place-items-center rounded-lg bg-white/[0.06] font-mono text-[15px] font-semibold text-yellow ring-1 ring-inset ring-white/12 after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-black/25 sm:size-12 sm:text-base">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <p className="p-5 text-[15.5px] leading-relaxed text-muted sm:p-6 sm:text-base">
                <strong className="font-semibold text-ink">{rule.lead}</strong>
                {rule.text.startsWith(",") ? "" : " "}
                {rule.text}
              </p>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}

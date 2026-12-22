import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import { FlipGlyph } from "@/components/ui/icons";
import { CTA, KEY_FACTS } from "@/data/site";

const cut = CTA.title.lastIndexOf(" ") + 1;

/** A torn ticket: the yellow stub asks the question, the dark stub ticks off the facts. */
export default function CtaBand() {
  return (
    <section className="shell overflow-x-clip pb-20 pt-20 sm:pb-24 sm:pt-24">
      <Reveal
        variant="flip"
        className="scrub-cta relative isolate grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
      >
        <div className="cta-stub cta-half-l relative isolate overflow-clip rounded-t-[2.25rem] bg-yellow px-6 py-12 text-ink shadow-[0_50px_90px_-45px_rgb(67_24_111/0.6)] sm:rounded-t-[3rem] sm:px-12 sm:py-16 lg:rounded-tr-none lg:rounded-bl-[3rem] lg:py-20">
          <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
            {CTA.title.slice(0, cut)}
            <span className="cta-mark">{CTA.title.slice(cut)}</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/70">{CTA.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={CTA.primary.href} variant="purple">
              {CTA.primary.label}
            </ButtonLink>
            <ButtonLink href={CTA.secondary.href} variant="ghostLight" arrow={false}>
              {CTA.secondary.label}
            </ButtonLink>
          </div>
        </div>

        <div className="cta-half-r dark-zone brand-band relative flex flex-col justify-center rounded-b-[2.25rem] shadow-[0_50px_90px_-45px_rgb(67_24_111/0.8)] sm:rounded-b-[3rem] lg:rounded-bl-none lg:rounded-tr-[3rem] border-t-2 border-dashed border-yellow/40 px-6 py-10 text-white sm:px-10 lg:border-l-2 lg:border-t-0 lg:py-16">
          <span aria-hidden="true" className="cta-notch -left-3 -top-3 lg:-bottom-3 lg:top-auto lg:-left-3" />
          <span aria-hidden="true" className="cta-notch -right-3 -top-3 lg:-left-3 lg:right-auto" />
          <span
            aria-hidden="true"
            className="cta-seal absolute left-1/2 top-0 z-10 grid size-12 -translate-1/2 place-items-center rounded-full bg-yellow text-ink shadow-[0_0_0_6px_rgb(67_24_111)] lg:left-0 lg:top-1/2"
          >
            <FlipGlyph className="cta-badge h-5 w-4" />
          </span>
          <ul className="grid gap-3">
            {KEY_FACTS.map((fact, k) => (
              <li
                key={fact.label}
                className="cta-row flex items-center gap-3 rounded-2xl bg-white/[0.06] px-4 py-3 ring-1 ring-inset ring-white/10 sm:gap-4"
                style={{ "--k": k }}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 shrink-0">
                  <circle cx="12" cy="12" r="11" className="fill-yellow" />
                  <path
                    d="m7 12.5 3.2 3.2L17 9"
                    pathLength={1}
                    className="cta-tick fill-none stroke-ink"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-lilac-300 sm:tracking-[0.18em]">{fact.label}</span>
                <span className="ml-auto whitespace-nowrap font-display text-lg font-semibold tracking-[-0.02em] text-yellow min-[380px]:text-xl sm:text-2xl">
                  {fact.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

import Reveal from "@/components/ui/Reveal";
import { STEPS } from "@/data/site";
import StepArt from "./StepArt";

function Card({ index, dark }: { index: number; dark: boolean }) {
  const step = STEPS[index];
  return (
    <div
      className={`page-face relative flex gap-6 rounded-[1.75rem] p-6 sm:p-7 ${
        dark
          ? "bg-[color-mix(in_srgb,var(--color-deep),white_4%)] ring-1 ring-inset ring-white/10"
          : "bg-white shadow-[0_24px_50px_-36px_rgb(67_24_111/0.55)] ring-1 ring-inset ring-line"
      }`}
    >
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{step.title}</h3>
        <p className={`mt-2.5 text-[15.5px] leading-relaxed ${dark ? "text-lilac-300" : "text-muted"}`}>{step.text}</p>
      </div>
      <StepArt
        index={index}
        className="hidden size-[4.5rem] shrink-0 rounded-2xl bg-deep ring-1 ring-inset ring-white/10 sm:block"
      />
    </div>
  );
}

// Each card after the first is the back of a book page: the page starts folded up over the card above (its front is
// a copy of that card) and turns down onto its own spot as you scroll. The turn is CSS-only, see .page-leaf in globals.css.
export default function StepList({ tone }: { tone: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <ol role="list" className="space-y-(--step-gap) [--step-gap:1rem] sm:[--step-gap:1.25rem]">
      {STEPS.map((step, i) => (
        <Reveal
          as="li"
          key={step.title}
          variant="flip"
          className="group scrub-page relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-5"
        >
          {i < STEPS.length - 1 && (
            <span
              aria-hidden="true"
              className={`absolute -bottom-2.5 left-[calc(1.375rem-1px)] top-12.5 w-0.5 overflow-clip rounded-full sm:-bottom-3.5 sm:left-[calc(1.5rem-1px)] sm:top-13.5 ${
                dark ? "bg-white/10" : "bg-line"
              }`}
            >
              <span className={`step-fill block size-full ${dark ? "bg-yellow" : "bg-purple"}`} />
            </span>
          )}
          <span
            aria-hidden="true"
            className={`tile-flip page-tab relative grid size-11 place-items-center rounded-xl bg-deep font-mono text-base font-semibold text-yellow ring-1 ring-inset after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-black/25 sm:size-12 ${
              dark ? "ring-white/15" : "ring-deep"
            }`}
          >
            0{i + 1}
          </span>
          <div className="page-leaf relative">
            <Card index={i} dark={dark} />
            {i > 0 && (
              <div aria-hidden="true" inert className="page-back absolute inset-x-0 top-0">
                <Card index={i - 1} dark={dark} />
              </div>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

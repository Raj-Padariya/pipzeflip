import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import LitWords from "@/components/ui/LitWords";
import { ABOUT, HOW_IT_WORKS_PAGE } from "@/data/site";
import FlipArt from "./FlipArt";

function ArrowLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex min-w-56 items-center justify-between gap-10 border-b border-ink/15 pb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-purple after:transition-transform after:duration-500 after:ease-(--ease-out-expo) hover:after:scale-x-100 focus-visible:after:scale-x-100"
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-500 ease-(--ease-out-expo) group-hover:-rotate-45 group-focus-visible:-rotate-45" />
    </Link>
  );
}

/** Two editorial blocks: what PipzeFlip is, and why it is called Flip. */
export default function Statement() {
  return (
    <section className="shell pb-6 pt-24 sm:pb-8 sm:pt-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <p className="wave font-display text-[clamp(1.55rem,3.2vw,2.6rem)] font-medium leading-[1.22] tracking-[-0.025em] text-ink lg:col-span-8">
          <LitWords text={ABOUT.paragraphs[0]} />
        </p>
        <div className="lg:col-span-3 lg:col-start-10 lg:pb-3">
          <ArrowLink href="/about">{ABOUT.title}</ArrowLink>
        </div>
      </div>

      <div className="mt-20 grid items-center gap-10 sm:mt-28 lg:grid-cols-12 lg:gap-8">
        <div className="scrub-window relative aspect-[4/3] overflow-clip rounded-[2rem] bg-deep lg:col-span-6">
          <div aria-hidden="true" className="window-zoom brand-band absolute inset-0">
            <div className="grid-lines absolute inset-0" />
            <FlipArt />
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="wave font-display text-[clamp(1.35rem,2.4vw,1.95rem)] font-medium leading-[1.28] tracking-[-0.02em] text-ink">
            <LitWords text={`${HOW_IT_WORKS_PAGE.noteLead} ${HOW_IT_WORKS_PAGE.noteText}`} />
          </p>
          <div className="mt-9">
            <ArrowLink href="/how-it-works">How it works</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}

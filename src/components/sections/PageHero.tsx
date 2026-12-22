import MirrorChart from "@/components/home/MirrorChart";
import FlipDrops from "@/components/ui/FlipDrops";
import Kicker from "@/components/ui/Kicker";

const TITLE = "font-display text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]";

type Props = { kicker: string; title: string; intro?: string };

export default function PageHero({ kicker, title, intro }: Props) {
  return (
    <section className="dark-zone brand-band relative isolate overflow-hidden rounded-b-[2.5rem] pb-16 pt-36 text-white sm:rounded-b-[3.5rem] sm:pb-24 sm:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0" />
        <div className="glow absolute -right-48 -top-48 h-[36rem] w-[52rem]" />
        <FlipDrops />
        <MirrorChart
          seed={title.length * 13}
          count={22}
          className="chart-open absolute bottom-6 right-0 h-[62%] w-full opacity-40 [mask-image:linear-gradient(90deg,transparent_30%,black)] sm:w-2/3"
        />
      </div>
      <div className="hero-exit shell">
        <Kicker tone="dark" className="animate-rise">
          {kicker}
        </Kicker>
        <h1 className={`mt-6 max-w-4xl animate-flip-line [--d:100ms] ${TITLE}`}>{title}</h1>
        <span aria-hidden="true" data-text={title} className={`reflect max-w-4xl animate-fade [--d:600ms] ${TITLE}`} />
        {intro && (
          <p className="mt-3 max-w-2xl animate-rise text-lg leading-relaxed text-lilac-300 [--d:300ms]">{intro}</p>
        )}
      </div>
    </section>
  );
}

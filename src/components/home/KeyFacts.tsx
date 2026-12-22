import { FlipGlyph } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";
import { KEY_FACTS } from "@/data/site";
import { FeeArt, LimitArt, RateArt, SizeArt } from "./FactArt";

/** One picture and one colour scheme per fact, in KEY_FACTS order. */
const ART = [SizeArt, FeeArt, LimitArt, RateArt];
const THEMES = [
  {
    panel: "brand-band text-white",
    value: "text-yellow",
    meta: "text-lilac-300",
    text: "text-white/80",
    ghost: "[-webkit-text-stroke:1.5px_rgb(255_255_255/0.1)]",
    glow: "rgb(252 204 40 / 0.22)",
  },
  {
    panel: "bg-yellow text-ink",
    value: "text-deep",
    meta: "text-ink/60",
    text: "text-ink/75",
    ghost: "[-webkit-text-stroke:1.5px_rgb(26_4_31/0.1)]",
    glow: "rgb(255 255 255 / 0.55)",
  },
  {
    panel: "bg-white text-ink ring-1 ring-inset ring-line",
    value: "text-purple",
    meta: "text-lilac-500",
    text: "text-muted",
    ghost: "[-webkit-text-stroke:1.5px_rgb(95_37_158/0.1)]",
    glow: "rgb(205 185 227 / 0.45)",
  },
  {
    panel: "bg-night text-white",
    value: "text-mint",
    meta: "text-lilac-300",
    text: "text-white/75",
    ghost: "[-webkit-text-stroke:1.5px_rgb(110_240_160/0.12)]",
    glow: "rgb(110 240 160 / 0.2)",
  },
];
const num = (n: number) => String(n).padStart(2, "0");

export default function KeyFacts() {
  return (
    <div>
      {/* The list. Where scroll timelines run it is visually hidden and the stage below plays instead. */}
      <div className="xfacts-list shell mt-14 sm:mt-20">
        <ul
          role="list"
          className="grid overflow-clip rounded-[1.75rem] bg-white shadow-[0_30px_60px_-40px_rgb(67_24_111/0.5)] ring-1 ring-inset ring-line lg:grid-cols-4"
        >
          {KEY_FACTS.map((fact, i) => (
            <Reveal
              as="li"
              key={fact.value}
              variant="flip"
              delay={i * 90}
              className="stub scrub-flip p-7 sm:p-8 lg:[--s:var(--i)]"
              style={{ "--i": i }}
            >
              <span aria-hidden="true" className="font-mono text-[11px] text-lilac-500">
                0{i + 1}
              </span>
              <p className="mt-3 font-display text-[2rem] font-semibold leading-none tracking-tight text-purple xl:text-[2.35rem]">
                {fact.value}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{fact.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* The stage: an open book. Scrolling turns its pages one at a time; each spread shows a fact on the
          left and its picture on the right (top and bottom on small screens). */}
      <div aria-hidden="true" className="xfacts-stage">
        <div className="sticky top-0 flex h-svh flex-col overflow-clip pb-4 pt-20 sm:pb-6 sm:pt-24">
          <div className="shell">
            <div className="flex items-center justify-between gap-4">
              <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-purple">
                <FlipGlyph className="h-5 w-4 text-purple" />
                Key facts
              </p>
              <ol className="xf-rail flex gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] sm:gap-2">
                {KEY_FACTS.map((fact, i) => (
                  <li key={fact.value} className="xf-label rounded-full px-2.5 py-1.5 text-muted sm:px-3.5" style={{ "--i": i }}>
                    {num(i + 1)}
                    <span className="hidden sm:inline"> {fact.label}</span>
                  </li>
                ))}
              </ol>
            </div>
            <span className="mt-3 block h-0.5 overflow-clip rounded-full bg-line sm:mt-4">
              <span className="xf-progress block h-full bg-purple" />
            </span>
          </div>

          <div className="shell mt-4 min-h-0 flex-1 [perspective:2600px] sm:mt-6">
            <div className="bk mx-auto h-full max-h-[44rem]">
              <div className="bk-stack" />
              <TextPage i={0} className="bk-base bk-first" />
              <ArtPage i={KEY_FACTS.length - 1} className="bk-base bk-half" />
              {KEY_FACTS.slice(0, -1).map((fact, k) => (
                <div key={fact.value} className="bk-leaf bk-half" style={{ "--k": k }}>
                  <ArtPage i={k} className="bk-face" />
                  <TextPage i={k + 1} className="bk-face bk-back" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Left (or top) page of a spread: the fact itself. */
function TextPage({ i, className }: { i: number; className: string }) {
  const fact = KEY_FACTS[i];
  const t = THEMES[i];
  return (
    <div
      className={`bk-l isolate flex flex-col justify-between gap-3 overflow-clip p-5 @container sm:p-8 lg:p-10 ${i === 0 ? "xf-first" : ""} ${t.panel} ${className}`}
      style={{ "--i": i }}
    >
      <span
        className="absolute -left-24 -top-24 -z-10 size-[26rem] rounded-full"
        style={{ background: `radial-gradient(closest-side, ${t.glow}, transparent)` }}
      />
      <span
        className={`absolute -bottom-[0.2em] -left-[0.04em] -z-10 font-display text-[clamp(9rem,60cqw,22rem)] font-semibold leading-none tracking-[-0.06em] text-transparent ${t.ghost}`}
      >
        {num(i + 1)}
      </span>
      <p className={`font-mono text-xs uppercase tracking-[0.2em] ${t.meta}`}>
        {num(i + 1)} <span className="opacity-50">/ {num(KEY_FACTS.length)}</span> · {fact.label}
      </p>
      <div>
        <p className={`xf-tile font-display text-[clamp(2.2rem,13cqw,5.75rem)] font-semibold leading-[0.88] tracking-[-0.05em] ${t.value}`}>
          {fact.value}
        </p>
        <p className={`mt-3 max-w-sm text-pretty font-display text-[15px] font-medium leading-snug tracking-[-0.01em] sm:mt-5 sm:text-lg lg:text-xl ${t.text}`}>
          {fact.text}
        </p>
      </div>
    </div>
  );
}

/** Right (or bottom) page of a spread: the picture of the fact. */
function ArtPage({ i, className }: { i: number; className: string }) {
  const Art = ART[i];
  const t = THEMES[i];
  return (
    <div className={`bk-r isolate overflow-clip p-5 sm:p-8 lg:p-10 ${i === 0 ? "xf-first" : ""} ${t.panel} ${className}`} style={{ "--i": i }}>
      <div className="size-full [container-type:size]">
        <Art />
      </div>
    </div>
  );
}

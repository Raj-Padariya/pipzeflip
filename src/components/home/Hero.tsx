import type { ReactNode } from "react";
import BrandMark from "@/components/brand/BrandMark";
import ButtonLink from "@/components/ui/ButtonLink";
import Kicker from "@/components/ui/Kicker";
import SplitChars from "@/components/ui/SplitChars";
import { ACCOUNTS, HERO, usd } from "@/data/site";
import HeroFlipCard from "./HeroFlipCard";
import RewardBoard from "./RewardBoard";

const A = ACCOUNTS[0];

const CHIPS = [
  `${ACCOUNTS.length} account sizes, ${usd(ACCOUNTS[0].size)} to ${usd(ACCOUNTS.at(-1)!.size)}`,
  "Pass on your first trading day",
  "Every rule shown before you pay",
];

const SLATS = [0, 1, 2, 3, 4, 5];
const INTRO = Array.from("PIPZEFLIP");

/** Six horizontal slats that together show one full-screen picture, so each can flip on its own. */
function Slats({ className, children }: { className: string; children: ReactNode }) {
  return SLATS.map((i) => (
    <div
      key={i}
      aria-hidden="true"
      style={{ "--i": i, top: `calc(${i} * 100% / 6)` }}
      className={`${className} absolute inset-x-0 h-[calc(100%/6)] overflow-clip`}
    >
      <div className="absolute inset-x-0 h-svh" style={{ top: `calc(${i} * -100svh / 6)` }}>
        {children}
      </div>
    </div>
  ));
}

export default function Hero() {
  return (
    <>
      {/* On load a yellow PIPZEFLIP screen flips away slat by slat to show the hero. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] motion-reduce:hidden">
        <Slats className="hero-intro bg-yellow">
          <div className="grid-lines absolute inset-0 [--grid:rgb(26_4_31/0.08)] [mask-image:none]" />
          <div className="relative flex h-full flex-col items-center justify-center gap-6 text-deep">
            <div className="[perspective:800px]">
              <BrandMark className="intro-mark size-20 shadow-[0_20px_40px_-15px_rgb(67_24_111/0.6)] sm:size-28" />
            </div>
            <p className="flex font-display text-[clamp(3.5rem,14vw,12rem)] font-bold leading-none tracking-[-0.05em] [perspective:800px]">
              {INTRO.map((ch, i) => (
                <span key={i} className={`intro-char inline-block ${i > 4 ? "text-purple" : ""}`} style={{ "--c": i }}>
                  {ch}
                </span>
              ))}
            </p>
            <div className="h-1.5 w-[min(22rem,60vw)] overflow-clip rounded-full bg-deep/15">
              <div className="intro-bar h-full rounded-full bg-deep" />
            </div>
          </div>
        </Slats>
      </div>

      <section className="dark-zone brand-band relative isolate overflow-clip pb-36 pt-32 text-white sm:pb-48 sm:pt-40">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="grid-lines absolute inset-0" />
          <div className="absolute left-1/2 top-0 h-[36rem] w-[60rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-purple/60 blur-3xl" />
          <div className="absolute -left-32 top-1/3 size-[26rem] rounded-full bg-yellow/10 blur-3xl" />
          <div className="absolute -right-32 top-1/4 size-[26rem] rounded-full bg-yellow/10 blur-3xl" />
        </div>

        <div className="shell w-full">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <Kicker tone="dark" className="animate-rise [--d:1550ms]">
                {HERO.kicker.replace(" · ", "\u00a0· ")}
              </Kicker>

              <h1 className="mt-7 font-display text-[clamp(2.8rem,min(6.6vw,10.5svh),5.8rem)] font-semibold leading-[1] tracking-[-0.045em]">
                <span className="sr-only">Your worst trading day, flipped into a payday.</span>
                <span aria-hidden="true">
                  <span className="chars-up block [--d:1630ms]">
                    <SplitChars text="Your" />{" "}
                    <span className="relative inline-block text-salmon">
                      <SplitChars text="worst" offset={5} />
                      <svg viewBox="0 0 100 12" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-[0.08em] h-[0.16em] w-full overflow-visible">
                        <path
                          d="M2 7 Q 10 1 18 7 T 34 7 T 50 7 T 66 7 T 82 7 T 98 7"
                          pathLength={1}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                          className="hl-draw [--hd:2.5s]"
                        />
                      </svg>
                    </span>
                  </span>
                  <span className="chars-up block [--d:1700ms]">
                    <SplitChars text="trading day," offset={11} />
                  </span>
                  {/* Lands upside down, then turns the right way up: the brand in one move. */}
                  <span className="mt-[0.14em] inline-block -rotate-2 perspective-[900px]">
                    <span className="hero-flip-word inline-block rounded-[0.2em] bg-yellow px-[0.18em] pb-[0.06em] text-deep shadow-[0_30px_60px_-20px_rgb(252_204_40/0.6),inset_0_-0.06em_0_rgb(26_4_31/0.15)]">
                      flipped
                    </span>
                  </span>{" "}
                  <span className="inline-block animate-rise [--d:2250ms]">
                    into a{" "}
                    <span className="relative inline-block">
                      <span className="payday-word">payday.</span>
                      <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute -bottom-[0.12em] left-0 h-[0.22em] w-[92%] overflow-visible text-yellow">
                        <path
                          d="M3 15 C 60 4, 140 2, 197 9"
                          pathLength={1}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                          className="hl-draw [--hd:2.9s]"
                        />
                      </svg>
                      <span className="hero-spark absolute -right-[0.35em] -top-[0.2em] text-[0.4em] text-yellow">{"\u2726"}</span>
                    </span>
                  </span>
                </span>
              </h1>

              <div className="mt-10 flex animate-rise flex-wrap gap-3 [--d:2500ms]">
                <ButtonLink href={HERO.primary.href}>{`Start for ${usd(A.fee)}`}</ButtonLink>
                <ButtonLink href={HERO.secondary.href} variant="ghostDark" arrow={false}>
                  {HERO.secondary.label}
                </ButtonLink>
              </div>
              <ul className="mt-6 flex animate-rise flex-wrap gap-x-6 gap-y-2 text-xs text-lilac-300 [--d:2700ms] sm:text-sm">
                {CHIPS.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-yellow" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <HeroFlipCard />
          </div>
        </div>
      </section>

      <div className="board-tilt shell relative z-10 -mt-28 sm:-mt-40">
        <div className="animate-rise [--d:2200ms]">
          <RewardBoard />
        </div>
      </div>
    </>
  );
}

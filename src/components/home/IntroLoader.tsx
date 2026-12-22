import type { ReactNode } from "react";
import BrandMark from "@/components/brand/BrandMark";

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

/** On load a yellow PIPZEFLIP screen flips away slat by slat to show the hero. */
export default function IntroLoader() {
  return (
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
  );
}

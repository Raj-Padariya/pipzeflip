"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Lens radius in px: 6.5% of the window width, kept between 60 and 92. */
const radius = () => Math.round(Math.min(92, Math.max(60, innerWidth * 0.065)));

/**
 * A small round lens that follows the mouse over the parent element and shows `children` (a flipped copy of
 * the parent's content) inside a yellow ring. Decorative: hidden from assistive tech and from touch screens.
 */
export default function FlipLens({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lens = ref.current;
    const host = lens?.parentElement;
    if (!lens || !host || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const follow = reduced ? 1 : 0.18;
    const grow = reduced ? 1 : 0.12;

    let pointerX = 0;
    let pointerY = 0;
    let x = 0;
    let y = 0;
    let r = 0;
    let targetX = 0;
    let targetY = 0;
    let targetR = 0;
    let frame = 0;

    const draw = () => {
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      r += (targetR - r) * grow;
      const settled = Math.abs(targetX - x) < 0.1 && Math.abs(targetY - y) < 0.1 && Math.abs(targetR - r) < 0.1;
      if (settled) r = targetR;
      lens.style.setProperty("--lx", `${x.toFixed(1)}px`);
      lens.style.setProperty("--ly", `${y.toFixed(1)}px`);
      lens.style.setProperty("--lr", `${r.toFixed(1)}px`);
      lens.toggleAttribute("data-on", r > 0.5);
      frame = settled ? 0 : requestAnimationFrame(draw);
    };
    const start = () => {
      frame ||= requestAnimationFrame(draw);
    };
    const aim = () => {
      const box = host.getBoundingClientRect();
      targetX = pointerX - box.left;
      targetY = pointerY - box.top;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      aim();
      // Grow out of the pointer instead of sliding in from the last spot.
      if (r < 1) {
        x = targetX;
        y = targetY;
      }
      targetR = radius();
      start();
    };
    const onLeave = () => {
      targetR = 0;
      start();
    };
    const onScroll = () => {
      if (!targetR) return;
      aim();
      start();
    };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      lens.style.removeProperty("--lr");
      lens.removeAttribute("data-on");
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" inert className="flip-lens-wrap pointer-events-none absolute inset-0 z-[1]">
      <div className={`flip-lens absolute inset-0 ${className}`}>{children}</div>
      <span className="flip-ring" />
    </div>
  );
}

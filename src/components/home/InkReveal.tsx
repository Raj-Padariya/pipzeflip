"use client";

import { useEffect, useId, useRef } from "react";

const SIZE = 600;
const SRC = "/brand/hero-loss.jpg";

/**
 * The illustration in a purple duotone; under the pointer an ink blot spreads and shows it in full colour
 * (milenamk.art's hero brush). The blot is a circle pushed out of shape by a noise filter.
 */
export default function InkReveal({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const circle = useRef<SVGCircleElement>(null);
  const id = useId().replace(/[^\w-]/g, "");

  useEffect(() => {
    const box = ref.current;
    const dot = circle.current;
    if (!box || !dot) return;
    let r = 0;
    let x = SIZE / 2;
    let y = SIZE / 2;
    let tr = 0;
    let tx = SIZE / 2;
    let ty = SIZE / 2;
    let frame = 0;

    const draw = () => {
      r += (tr - r) * 0.12;
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      dot.setAttribute("r", r.toFixed(2));
      dot.setAttribute("cx", x.toFixed(2));
      dot.setAttribute("cy", y.toFixed(2));
      const settled = Math.abs(tr - r) < 0.05 && Math.abs(tx - x) < 0.05 && Math.abs(ty - y) < 0.05;
      frame = settled ? 0 : requestAnimationFrame(draw);
    };
    const run = () => {
      frame ||= requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      const b = box.getBoundingClientRect();
      tx = ((e.clientX - b.left) / b.width) * SIZE;
      ty = ((e.clientY - b.top) / b.height) * SIZE;
      tr = 150;
      run();
    };
    const onLeave = () => {
      tr = 0;
      run();
    };

    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="size-full">
        <defs>
          {/* Maps dark to deep purple and light to lilac. */}
          <filter id={`${id}d`} colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.263 0.851" />
              <feFuncG type="table" tableValues="0.094 0.776" />
              <feFuncB type="table" tableValues="0.435 0.937" />
            </feComponentTransfer>
          </filter>
          <filter id={`${id}f`} x="-100%" y="-100%" width="300%" height="300%" primitiveUnits="userSpaceOnUse">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.016" numOctaves={2} seed={8} result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={220} xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation={2.5} result="blurred" />
            <feComponentTransfer in="blurred">
              <feFuncA type="linear" slope={2.2} intercept={-0.6} />
            </feComponentTransfer>
          </filter>
          <mask id={`${id}m`} maskContentUnits="userSpaceOnUse">
            <circle ref={circle} cx={SIZE / 2} cy={SIZE / 2} r="0" fill="white" filter={`url(#${id}f)`} />
          </mask>
        </defs>
        <image href={SRC} width={SIZE} height={SIZE} preserveAspectRatio="xMidYMid slice" filter={`url(#${id}d)`} />
        <image href={SRC} width={SIZE} height={SIZE} preserveAspectRatio="xMidYMid slice" mask={`url(#${id}m)`} />
      </svg>
    </div>
  );
}

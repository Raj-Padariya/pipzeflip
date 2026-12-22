"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

/** Flips a cell keeps in the air; by the time one drops off the list it has landed. */
const MAX_FLIPS = 6;

type Flip = { id: number; from: string; to: string; delay: number };

function FlapCell({ char, delay, introDelay }: { char: string; delay: number; introDelay: number }) {
  // Starts from a blank flap so the first paint flips in. Quick changes overlap like a real riffle:
  // falling top flaps stack oldest in front, landing bottom flaps stack newest on top.
  const [cell, setCell] = useState<{ cur: string; flips: Flip[] }>(() => ({
    cur: char,
    flips: char === " " ? [] : [{ id: 0, from: " ", to: char, delay: introDelay + delay }],
  }));
  if (cell.cur !== char) {
    const id = (cell.flips.at(-1)?.id ?? 0) + 1;
    setCell({ cur: char, flips: [...cell.flips.slice(1 - MAX_FLIPS), { id, from: cell.cur, to: char, delay }] });
  }

  const n = cell.flips.length;
  return (
    <span className="flap-cell">
      <span className="flap-half flap-top">
        <span>{cell.cur}</span>
      </span>
      <span className="flap-half flap-bottom">
        <span>{n ? cell.flips[0].from : cell.cur}</span>
      </span>
      {cell.flips.map((f, k) => (
        <span key={f.id} style={{ "--d": `${f.delay}ms` }}>
          <span className="flap-shade flap-shade-top" style={{ zIndex: 2 * (n - k) + 1 }} />
          <span className="flap-half flap-top flap-leaf-top" style={{ zIndex: 2 * (n - k) + 2 }}>
            <span>{f.from}</span>
          </span>
          <span className="flap-shade flap-shade-bottom" style={{ zIndex: 2 * k + 1 }} />
          <span className="flap-half flap-bottom flap-leaf-bottom" style={{ zIndex: 2 * k + 2 }}>
            <span>{f.to}</span>
          </span>
        </span>
      ))}
    </span>
  );
}

// The count moves in a few timed steps so every change shows as a full flap flip.
const COUNT_STEPS = 9;
const STEP_MS = 170;
const grouped = new Intl.NumberFormat("en-US");

/**
 * Counts the number in `value` up from zero each time the element scrolls into view, then from the
 * number on screen to the new one whenever `value` changes. `shown` is null until a count starts.
 */
function useCountUp(value: string, enabled: boolean, introDelay: number) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);
  const inView = useRef(false);
  const frame = useRef(0);
  const mountedAt = useRef(0);
  const target = Number(value.replace(/\D/g, ""));

  const run = useEffectEvent((from: number, delay: number) => {
    cancelAnimationFrame(frame.current);
    const to = target;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const steps = reduce ? 1 : Math.max(1, Math.min(COUNT_STEPS, Math.abs(to - from)));
    const start = performance.now() + (reduce ? 0 : delay);
    const tick = (now: number) => {
      if (now >= start) {
        const step = Math.min(steps, Math.floor((now - start) / STEP_MS) + 1);
        const t = step / steps;
        setShown(Math.round(from + (to - from) * (1 - (1 - t) ** 2)));
        if (step === steps) return;
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  });

  const onView = useEffectEvent((entry: IntersectionObserverEntry) => {
    if (!entry.isIntersecting) {
      // Blank again off-screen so the next visit counts from zero.
      inView.current = false;
      cancelAnimationFrame(frame.current);
      setShown(null);
    } else if (!inView.current && entry.intersectionRatio >= 0.6) {
      inView.current = true;
      setShown(null);
      run(0, Math.max(0, introDelay - (performance.now() - mountedAt.current)));
    }
  });

  const onChange = useEffectEvent(() => {
    if (inView.current) run(shown ?? 0, 0);
  });

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    inView.current = false;
    mountedAt.current = performance.now();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) onView(entry);
      },
      { threshold: [0, 0.6] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [enabled]);

  useEffect(() => {
    onChange();
  }, [target]);

  return [ref, shown] as const;
}

type Props = {
  value: string;
  /** Fixed number of flaps; shorter values are padded with blank flaps on the left. */
  length: number;
  className?: string;
  /** Extra wait before the first flip (or count) after mount, in ms. */
  introDelay?: number;
  /** Count up to the number in `value` when scrolled into view and whenever it changes. */
  count?: boolean;
};

export default function FlapDisplay({ value, length, className = "", introDelay = 0, count = false }: Props) {
  const [ref, shown] = useCountUp(value, count, introDelay);
  let text = value;
  if (count) text = shown === null ? "" : value.replace(/[\d,]+/, grouped.format(shown));
  const chars = text.padStart(length, " ").split("");
  return (
    <span ref={ref} className={`inline-block ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="flap-row">
        {chars.map((char, i) => (
          <FlapCell key={i} char={char} delay={count ? (chars.length - 1 - i) * 30 : i * 45} introDelay={introDelay} />
        ))}
      </span>
    </span>
  );
}

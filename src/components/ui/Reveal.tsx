"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: "div" | "li" | "section" | "article" | "p";
  variant?: "rise" | "flip";
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

let observer: IntersectionObserver | undefined;
const onEnter = new WeakMap<Element, () => void>();

function watch(el: Element, show: () => void) {
  observer ??= new IntersectionObserver(
    (entries, io) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        onEnter.get(entry.target)?.();
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  onEnter.set(el, show);
  observer.observe(el);
  return () => {
    observer?.unobserve(el);
    onEnter.delete(el);
  };
}

/** Plays a one-time entrance when the element scrolls into view. Styles live in globals.css. */
export default function Reveal({ children, as = "div", variant = "rise", delay = 0, className, style }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (shown || !ref.current) return;
    return watch(ref.current, () => setShown(true));
  }, [shown]);

  const Tag = as as "div";
  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      data-in={shown || undefined}
      className={className}
      style={delay ? { ...style, "--delay": `${delay}ms` } : style}
    >
      {children}
    </Tag>
  );
}

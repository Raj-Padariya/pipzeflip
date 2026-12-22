import type { ReactNode } from "react";
import { FlipGlyph } from "./icons";

type Props = { children: ReactNode; tone?: "light" | "dark"; className?: string };

export default function Kicker({ children, tone = "light", className = "" }: Props) {
  const colors =
    tone === "dark" ? "bg-white/[0.06] text-yellow ring-white/15" : "bg-white text-purple ring-line";
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] ring-1 ring-inset ${colors} ${className}`}
    >
      <FlipGlyph className="h-3 w-2.5 shrink-0" />
      {children}
    </p>
  );
}

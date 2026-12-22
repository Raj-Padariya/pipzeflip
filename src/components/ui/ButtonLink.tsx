import Link from "next/link";
import { ArrowRight } from "./icons";

const VARIANTS = {
  yellow:
    "bg-yellow text-ink shadow-[0_14px_30px_-14px_rgb(252_204_40/0.9)] hover:shadow-[0_18px_40px_-14px_rgb(252_204_40/1)]",
  purple: "bg-purple text-white hover:bg-deep",
  ghostDark: "text-white ring-1 ring-inset ring-white/25 hover:bg-white/10",
  ghostLight: "bg-white/60 text-ink ring-1 ring-inset ring-ink/15 hover:bg-white",
};

type Props = {
  href: string;
  children: string;
  variant?: keyof typeof VARIANTS;
  arrow?: boolean;
  className?: string;
};

export default function ButtonLink({ href, children, variant = "yellow", arrow = true, className = "" }: Props) {
  const cls = `group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-[background-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 ${VARIANTS[variant]} ${className}`;
  const inner = (
    <>
      <span className="flip-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );

  return href.startsWith("http") ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

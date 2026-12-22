"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { LINKS, NAV } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-ink/30 backdrop-blur-sm transition-opacity duration-500 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="relative flex h-14 items-center justify-between gap-2 rounded-full sm:gap-3 bg-white pl-4 pr-2 shadow-[0_12px_40px_-14px_rgb(26_4_31/0.4)] ring-1 ring-ink/5 sm:h-16 sm:pl-6">
          <Link href="/" aria-label="PipzeFlip home" className="shrink-0 rounded-md">
            <Image
              src="/brand/pipzeflip-logo-header.png"
              alt="PipzeFlip"
              width={300}
              height={58}
              loading="eager"
              className="h-6 w-auto min-[380px]:h-8 sm:h-9"
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {NAV.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative block rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors ${
                        active ? "bg-lilac-100 text-purple" : "text-ink/75 hover:bg-lilac-50 hover:text-ink"
                      }`}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-1 mx-auto size-1 rounded-full bg-yellow"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 min-[380px]:gap-1.5">
            <a
              href={LINKS.login}
              className="hidden rounded-full px-4 py-2.5 text-[14.5px] font-semibold text-ink/80 transition-colors hover:bg-lilac-50 hover:text-ink sm:block"
            >
              Login
            </a>
            <a
              href={LINKS.register}
              className="group inline-flex h-9 items-center whitespace-nowrap rounded-full bg-purple px-3.5 text-[13.5px] min-[380px]:h-10 min-[380px]:px-4 min-[380px]:text-[14.5px] sm:px-5 font-semibold text-white transition-colors hover:bg-deep sm:h-11"
            >
              <span className="flip-label">
                <span>Sign up</span>
                <span aria-hidden="true">Sign up</span>
              </span>
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="group grid size-9 place-items-center rounded-full text-ink min-[380px]:size-10 transition-colors hover:bg-lilac-50 lg:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span className="absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 group-aria-expanded:translate-y-[5px] group-aria-expanded:rotate-45" />
                <span className="absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 group-aria-expanded:-translate-y-[5px] group-aria-expanded:-rotate-45" />
              </span>
            </button>
          </div>
          <span
            aria-hidden="true"
            className="scroll-meter pointer-events-none absolute inset-x-7 bottom-0 h-[3px] rounded-full bg-linear-to-r from-yellow via-salmon to-mint sm:inset-x-8"
          />
        </div>

        <div
          id={menuId}
          inert={!open}
          data-open={open || undefined}
          className={`group/menu fixed bottom-3 right-3 top-[4.75rem] flex w-[min(20rem,calc(100%-1.5rem))] flex-col overflow-y-auto rounded-[1.75rem] bg-white p-2.5 shadow-[0_24px_60px_-20px_rgb(26_4_31/0.5)] ring-1 ring-ink/5 transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:right-5 sm:top-[5.5rem] lg:hidden ${
            open ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-[110%] opacity-0"
          }`}
        >
          <nav aria-label="Main">
            <ul>
              {NAV.map((item, i) => {
                const active = pathname === item.href;
                return (
                  <li
                    key={item.href}
                    className="translate-x-10 opacity-0 transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-open/menu:translate-x-0 group-data-open/menu:opacity-100"
                    style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-xl font-semibold transition-colors ${
                        active ? "bg-lilac-100 text-purple" : "text-ink hover:bg-lilac-50"
                      }`}
                    >
                      {item.label}
                      <span aria-hidden="true" className={`size-2 rounded-full ${active ? "bg-yellow" : "bg-line"}`} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <a
            href={LINKS.login}
            className="mt-auto flex h-12 shrink-0 items-center justify-center rounded-2xl bg-lilac-100 font-semibold text-ink transition-colors hover:bg-lilac-200 sm:hidden"
          >
            Login
          </a>
        </div>
      </div>
    </header>
  );
}

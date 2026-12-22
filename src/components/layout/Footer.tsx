import Image from "next/image";
import Link from "next/link";
import { FOOTER_NAV, RISK_NOTICE } from "@/data/site";

const LOGO = { src: "/brand/pipzeflip-logo-white.png", width: 1200, height: 280 };

export default function Footer() {
  return (
    <footer className="dark-zone brand-band relative isolate overflow-clip text-lilac-300">
      <div className="shell pb-10 pt-20 sm:pt-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <Link href="/" aria-label="PipzeFlip home" className="w-fit rounded-md">
            <Image src="/brand/pipzeflip-logo-white.png" alt="PipzeFlip" width={189} height={44} className="h-11 w-auto" />
          </Link>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-5 sm:gap-x-10">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[15px] text-lilac-200 transition-colors hover:text-yellow">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-14 rounded-3xl bg-white/[0.04] p-6 text-sm leading-relaxed ring-1 ring-inset ring-white/10 sm:p-8">
          <strong className="font-semibold text-white">Risk notice:</strong> {RISK_NOTICE}
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>PipzeFlip is a Pipze group company.</p>
          <p>© 2026 PipzeFlip</p>
        </div>

        <div aria-hidden="true" className="tl-wordmark mt-14 select-none sm:mt-20">
          <div className="flow-root overflow-clip">
            <Image {...LOGO} alt="" className="wordmark-up -mb-[3.6%] h-auto w-full" />
          </div>
          <div className="wordmark-axis border-t-2 border-dashed border-yellow/60" />
          <div className="flow-root -scale-y-100 overflow-clip [mask-image:linear-gradient(to_top,rgb(0_0_0/0.45),transparent)]">
            <Image {...LOGO} alt="" className="wordmark-up -mb-[3.6%] h-auto w-full" />
          </div>
        </div>
      </div>
    </footer>
  );
}

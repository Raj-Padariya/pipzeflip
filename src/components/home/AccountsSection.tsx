import AccountPicker from "@/components/sections/AccountPicker";
import Kicker from "@/components/ui/Kicker";
import SplitChars from "@/components/ui/SplitChars";
import { HOME_ACCOUNTS } from "@/data/site";

export default function AccountsSection() {
  return (
    <section className="relative isolate overflow-clip pb-8 pt-16 sm:pb-10 sm:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-x-0 top-0 h-[48rem] [--grid:rgb(95_37_158/0.07)]" />
        <div className="absolute -right-48 top-0 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(95_37_158/0.16),transparent)]" />
        <div className="absolute -left-56 top-[55%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(252_204_40/0.2),transparent)]" />
      </div>
      <div className="shell">
        <AccountPicker
          head={
            <>
              <Kicker>{HOME_ACCOUNTS.kicker}</Kicker>
              <h2 className="chars-grow mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
                <span className="sr-only">{HOME_ACCOUNTS.title}</span>
                <span aria-hidden="true">
                  <SplitChars text={HOME_ACCOUNTS.title} />
                </span>
              </h2>
              <p className="mt-4 max-w-md text-lg text-muted">{HOME_ACCOUNTS.intro}</p>
            </>
          }
        />
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import AccountPicker from "@/components/sections/AccountPicker";
import PageHero from "@/components/sections/PageHero";
import ReadBeforeBuy from "@/components/sections/ReadBeforeBuy";
import { PRICING_PAGE as PAGE } from "@/data/site";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <>
      <PageHero kicker={PAGE.kicker} title={PAGE.title} intro={PAGE.intro} />
      <section className="shell py-20 sm:py-24">
        <AccountPicker level={2} />
      </section>
      <ReadBeforeBuy className="pb-24 sm:pb-32" />
    </>
  );
}

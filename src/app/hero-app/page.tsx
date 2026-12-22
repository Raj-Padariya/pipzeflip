import type { Metadata } from "next";
import AccountsSection from "@/components/home/AccountsSection";
import CtaBand from "@/components/home/CtaBand";
import FlipTicker from "@/components/home/FlipTicker";
import KeyFacts from "@/components/home/KeyFacts";
import Statement from "@/components/home/Statement";
import Steps from "@/components/home/Steps";
import PhoneHero from "@/components/sections/PhoneHero";
import ReadBeforeBuy from "@/components/sections/ReadBeforeBuy";

export const metadata: Metadata = { title: "Hero (app concept)" };

// Same sections as the home page, so the new hero can be judged in context.
export default function HeroAppPage() {
  return (
    <>
      <PhoneHero />
      <KeyFacts />
      <ReadBeforeBuy className="mt-16 sm:mt-20" />
      <Statement />
      <FlipTicker />
      <Steps />
      <AccountsSection />
      <CtaBand />
    </>
  );
}

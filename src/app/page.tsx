import type { Metadata } from "next";
import AccountsSection from "@/components/home/AccountsSection";
import CtaBand from "@/components/home/CtaBand";
import FlipTicker from "@/components/home/FlipTicker";
import IntroLoader from "@/components/home/IntroLoader";
import KeyFacts from "@/components/home/KeyFacts";
import Statement from "@/components/home/Statement";
import Steps from "@/components/home/Steps";
import PhoneHero from "@/components/sections/PhoneHero";
import ReadBeforeBuy from "@/components/sections/ReadBeforeBuy";

export const metadata: Metadata = { title: { absolute: "Home | PipzeFlip" } };

export default function Home() {
  return (
    <>
      <IntroLoader />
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

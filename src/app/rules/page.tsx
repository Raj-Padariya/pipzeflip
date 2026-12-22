import type { Metadata } from "next";
import RulesCenter from "@/components/sections/RulesCenter";

export const metadata: Metadata = { title: "Rules" };

export default function RulesPage() {
  return <RulesCenter />;
}

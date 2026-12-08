import type { Metadata } from "next";
import { SellFlow } from "@/components/sell/sell-flow";

export const metadata: Metadata = {
  title: "Sell an item",
  description: "Create a thoughtful second-hand listing in three steps.",
};

export default function SellPage() {
  return <SellFlow />;
}

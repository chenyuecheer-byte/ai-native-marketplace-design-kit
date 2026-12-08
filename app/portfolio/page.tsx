import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio/portfolio-page";

export const metadata: Metadata = {
  title: "Portfolio Case Study",
  description: "A product design case study for Sift, an AI-native marketplace design system and prototyping kit.",
};

export default function PortfolioRoute() {
  return <PortfolioPage />;
}

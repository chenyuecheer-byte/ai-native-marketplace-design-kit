import type { Metadata } from "next";
import { DesignSystemPage } from "@/components/design-system/design-system-page";

export const metadata: Metadata = {
  title: "Design System",
  description: "Sift marketplace design tokens, components, states and AI-native design infrastructure.",
};

export default function DesignSystemRoute() {
  return <DesignSystemPage />;
}

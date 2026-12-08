import type { Metadata } from "next";
import { SavedPage } from "@/components/saved/saved-page";

export const metadata: Metadata = {
  title: "Saved finds",
  description: "Your saved second-hand finds on Sift.",
};

export default function SavedRoute() {
  return <SavedPage />;
}

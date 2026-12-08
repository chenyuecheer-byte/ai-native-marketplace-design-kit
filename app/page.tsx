import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: "Sift — Good things, again.",
  description: "A Singapore marketplace for thoughtful second-hand finds.",
};

export default function Page() {
  return <HomePage />;
}

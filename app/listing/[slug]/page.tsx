import type { Metadata } from "next";
import { ListingDetail } from "@/components/listing/listing-detail";

export const metadata: Metadata = {
  title: "Listing",
  description: "View a second-hand find on Sift.",
};

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ListingDetail slug={slug} />;
}

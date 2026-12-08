import Link from "next/link";
import { PackageOpen } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { StatePanel } from "@/components/ui/state-panel";

export default function NotFound() {
  return (
    <div className="container error-page">
      <StatePanel
        icon={PackageOpen}
        tone="empty"
        title="This page has moved on"
        description="The page could not be found. Head back to Explore to find something worth keeping."
        action={<Link href="/" className={buttonClass({ variant: "primary", size: "md" })}>Back to Explore</Link>}
      />
    </div>
  );
}

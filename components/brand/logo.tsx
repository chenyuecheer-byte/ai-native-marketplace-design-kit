import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("brand", className)} aria-label="Sift home">
      <svg className="brand__mark" viewBox="0 0 38 38" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="8" fill="currentColor" />
        <rect x="12" y="12" width="24" height="24" rx="8" fill="#D7FF77" stroke="currentColor" strokeWidth="2" />
        <circle cx="24" cy="24" r="4.5" fill="currentColor" />
      </svg>
      {!compact && <span className="brand__wordmark">sift</span>}
    </Link>
  );
}

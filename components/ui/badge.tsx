import type { HTMLAttributes } from "react";
import type { Condition } from "@/lib/types";
import { cn } from "@/lib/cn";

type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger" | "info" | "ink";

export function Badge({
  children,
  tone = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span className={cn("badge", `badge--${tone}`, className)} {...props}>
      {children}
    </span>
  );
}

export function ConditionBadge({ condition, className }: { condition: Condition; className?: string }) {
  const tone = condition === "Like new" ? "success" : condition === "Good" ? "info" : "warning";
  return (
    <Badge tone={tone} className={cn("condition-badge", className)}>
      <span className="condition-badge__dot" aria-hidden="true" />
      {condition}
    </Badge>
  );
}

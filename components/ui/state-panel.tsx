import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function StatePanel({
  icon: Icon,
  title,
  description,
  action,
  tone = "default",
  className,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  tone?: "default" | "error" | "empty";
  className?: string;
}) {
  return (
    <div className={cn("state-panel", `state-panel--${tone}`, className)}>
      <div className="state-panel__icon" aria-hidden="true"><Icon size={23} strokeWidth={1.8} /></div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      {action && <div className="state-panel__action">{action}</div>}
    </div>
  );
}

"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container error-page">
      <div className="state-panel state-panel--error">
        <div className="state-panel__icon" aria-hidden="true"><AlertTriangle size={23} /></div>
        <div>
          <h3>Something interrupted the browse</h3>
          <p>This prototype hit an unexpected error. Your saved finds and locally published listings are still in this browser.</p>
        </div>
        <div className="state-panel__action"><Button onClick={reset}>Try again</Button></div>
      </div>
    </div>
  );
}

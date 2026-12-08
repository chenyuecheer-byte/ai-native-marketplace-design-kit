"use client";

import { Check, Info, X } from "lucide-react";
import { useMarketplace } from "@/components/providers/marketplace-provider";

export function ToastRegion() {
  const { toasts, dismissToast } = useMarketplace();
  return (
    <div className="toast-region" aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.tone}`}>
          <span className="toast__icon" aria-hidden="true">
            {toast.tone === "success" ? <Check size={16} /> : <Info size={16} />}
          </span>
          <p>{toast.message}</p>
          <button type="button" onClick={() => dismissToast(toast.id)} aria-label="Dismiss notification">
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}

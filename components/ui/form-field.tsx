import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type FormFieldProps = {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
};

export function FormField({ label, htmlFor, hint, error, optional, children, className }: FormFieldProps) {
  const descriptionId = error ? `${htmlFor}-error` : hint ? `${htmlFor}-hint` : undefined;
  return (
    <div className={cn("form-field", className)}>
      <div className="form-field__label-row">
        <label htmlFor={htmlFor} className="form-field__label">{label}</label>
        {optional && <span className="form-field__optional">Optional</span>}
      </div>
      {children}
      {error ? (
        <p id={descriptionId} className="form-field__error" role="alert">{error}</p>
      ) : hint ? (
        <p id={descriptionId} className="form-field__hint">{hint}</p>
      ) : null}
    </div>
  );
}

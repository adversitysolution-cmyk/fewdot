"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export function WaitlistForm({ product }: { product: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  if (state === "done")
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
        <CheckCircle2 aria-hidden className="size-7" />
        <p className="text-lg font-semibold">You&apos;re on the {product} list.</p>
        <p className="text-sm">We&apos;ll be in touch when early access opens.</p>
      </div>
    );

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const next: Record<string, string> = {};
        if (!String(f.get("name")).trim()) next.name = "Please enter your name.";
        if (!/^\S+@\S+\.\S+$/.test(String(f.get("email")))) next.email = "Please enter a valid work email.";
        setErrors(next);
        if (Object.keys(next).length) return;
        setState("sending");
        setTimeout(() => setState("done"), 700);
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <Field id="wl-name" name="name" label="Full name" autoComplete="name" error={errors.name} />
      <Field id="wl-email" name="email" type="email" label="Work email" autoComplete="email" error={errors.email} />
      <Field id="wl-company" name="company" label="Company (optional)" autoComplete="organization" className="sm:col-span-2" />
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary-strong px-6 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-70 sm:col-span-2"
      >
        {state === "sending" && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {state === "sending" ? "Sending…" : "Request early access"}
      </button>
    </form>
  );
}

export function Field({
  id,
  label,
  error,
  className,
  textarea,
  ...rest
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  textarea?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const cls =
    "w-full rounded-xl border bg-white px-4 text-[15px] text-foreground placeholder:text-slate-400 transition-colors focus:border-primary focus:outline-none focus:ring-4 focus:ring-indigo-100 " +
    (error ? "border-rose-400" : "border-border");
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      {textarea ? (
        <textarea id={id} name={rest.name} rows={5} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={cls + " py-3"} placeholder={rest.placeholder} />
      ) : (
        <input id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={cls + " min-h-12"} {...rest} />
      )}
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm text-rose-600">{error}</p>}
    </div>
  );
}

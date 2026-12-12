"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import clsx from "clsx";
import { Field } from "./WaitlistForm";

const topics = ["Studio shoot", "A Fewdot product", "Partnership", "Careers", "Something else"];

export function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  if (state === "done")
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-center justify-center gap-3 rounded-[28px] border border-emerald-200 bg-emerald-50 p-10 text-center text-emerald-900">
        <CheckCircle2 aria-hidden className="size-10" />
        <p className="text-2xl font-bold">Thanks — message received.</p>
        <p className="max-w-sm">The Fewdot team will get back to you within two working days.</p>
      </div>
    );

  return (
    <form
      noValidate
      className="grid gap-5 rounded-[28px] border border-border bg-white p-6 shadow-[0_30px_60px_-30px_rgb(30_27_75/0.2)] sm:grid-cols-2 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const next: Record<string, string> = {};
        if (!String(f.get("name")).trim()) next.name = "Please enter your name.";
        if (!/^\S+@\S+\.\S+$/.test(String(f.get("email")))) next.email = "Please enter a valid email address.";
        if (String(f.get("message")).trim().length < 10) next.message = "Tell us a little more (at least 10 characters).";
        setErrors(next);
        if (Object.keys(next).length) {
          const first = Object.keys(next)[0];
          document.getElementById(`c-${first}`)?.focus();
          return;
        }
        setState("sending");
        setTimeout(() => setState("done"), 800);
      }}
    >
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-medium">What can we help with?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <label key={t} className={clsx("inline-flex min-h-10 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary", topic === t ? "border-primary-strong bg-primary-strong text-white" : "border-border hover:border-indigo-200 hover:bg-indigo-50")}>
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <Field id="c-name" name="name" label="Full name" autoComplete="name" error={errors.name} />
      <Field id="c-email" name="email" type="email" label="Email" autoComplete="email" error={errors.email} />
      <Field id="c-company" name="company" label="Company (optional)" autoComplete="organization" />
      <Field id="c-phone" name="phone" type="tel" label="Phone (optional)" autoComplete="tel" />
      <Field id="c-message" name="message" label="Message" textarea error={errors.message} className="sm:col-span-2" placeholder="Tell us about your brand, project or question…" />
      <button type="submit" disabled={state === "sending"} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent-strong px-6 font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-70 sm:col-span-2">
        {state === "sending" && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
